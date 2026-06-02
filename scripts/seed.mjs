// Seed script — uses the SUPABASE secret key (service role) over HTTPS.
// Run AFTER the schema exists:  node --env-file=.env.local scripts/seed.mjs
//
// - Upserts the public "home" page (theme + sample background video).
// - Replaces its sample gallery media.
// - Creates a CONFIRMED admin user from ADMIN_USERNAME/ADMIN_PASSWORD
//   (username is mapped to a synthetic email) and assigns page ownership.
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY in env.");
  process.exit(1);
}

// Must match AUTH_EMAIL_DOMAIN in lib/auth.ts
const AUTH_EMAIL_DOMAIN = "anniversary.app";
const usernameToEmail = (u) => `${u.trim().toLowerCase()}@${AUTH_EMAIL_DOMAIN}`;

const supabase = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const THEME = {
  background: "#fff5f7",
  primary: "#d6336c",
  secondary: "#8a5a6d",
  videoUrl:
    "https://videos.pexels.com/video-files/4763824/4763824-uhd_2560_1440_24fps.mp4",
  scrollbar: "#d6336c",
  selectionBg: "#d6336c",
  selectionText: "#fff5f7",
};
const CAPTIONS = ["Us", "That trip", "Your smile", "Coffee dates", "Sunset", "Forever"];

const CONTENT = {
  music: {
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    title: "Our song",
  },
  counter: { sinceDate: "2023-05-30", label: "Days together" },
  story: [
    { date: "May 2023", title: "We met", text: "A rainy afternoon and one shared umbrella." },
    { date: "Dec 2023", title: "First trip", text: "We got lost, then found our favorite little town." },
    { date: "May 2024", title: "One year", text: "Still laughing at the very same jokes." },
  ],
  reasons: [
    "You make ordinary days feel like celebrations.",
    "Your laugh is my favorite sound.",
    "You believe in me, even when I don't.",
    "Everything is simply better with you in it.",
  ],
  letter: {
    title: "To my love",
    body:
      "Thank you for every quiet morning and every loud, happy night.\n" +
      "You turned my favorite days into a life I never want to leave.\n\n" +
      "Here's to all the ones still ahead.",
    signature: "Yours, always",
  },
  parallax: {
    imageUrl: "https://picsum.photos/seed/loveparallax/1920/1280",
    caption: "And every day, I'd choose you again.",
  },
  finale: {
    message: "Here's to forever",
    date: "Happy anniversary, my love",
  },
};

async function ensureAdminUser() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) return null;

  const email = usernameToEmail(username);
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (!error) {
    console.log("✓ admin user created:", username, `(${email})`);
    return data.user.id;
  }
  // Already exists? Find it and make sure the password is set + confirmed.
  const { data: list } = await supabase.auth.admin.listUsers({ perPage: 200 });
  const existing = list?.users.find((u) => u.email === email);
  if (existing) {
    await supabase.auth.admin.updateUserById(existing.id, {
      password,
      email_confirm: true,
    });
    console.log("✓ admin user updated:", username, `(${email})`);
    return existing.id;
  }
  console.warn("! admin user:", error.message);
  return null;
}

async function main() {
  const ownerId = await ensureAdminUser();

  // Upsert the home page (assign owner if we have one).
  const { data: page, error: pageErr } = await supabase
    .from("pages")
    .upsert(
      {
        slug: "home",
        owner_id: ownerId,
        title: "Our Anniversary",
        theme: THEME,
        hero_title: "Happy Anniversary",
        hero_message:
          "A year of you is a year of my favorite days, stitched together.",
        content: CONTENT,
      },
      { onConflict: "slug" },
    )
    .select()
    .single();
  if (pageErr) throw pageErr;
  console.log("✓ page:", page.slug, ownerId ? "(owned)" : "(public/unowned)");

  // Replace sample external media.
  await supabase
    .from("media_items")
    .delete()
    .eq("page_id", page.id)
    .eq("source", "external");

  const rows = CAPTIONS.map((caption, i) => ({
    page_id: page.id,
    media_type: "image",
    source: "external",
    url: `https://picsum.photos/seed/love${i + 1}/800/800`,
    caption,
    position: i + 1,
  }));
  const { error: mediaErr } = await supabase.from("media_items").insert(rows);
  if (mediaErr) throw mediaErr;
  console.log(`✓ media: ${rows.length} items`);

  console.log("\nDone. Visit / to see the page; sign in at /admin/login.");
}

main().catch((e) => {
  console.error("Seed failed:", e.message ?? e);
  process.exit(1);
});
