"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { usernameToEmail } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signIn() {
    setError(null);
    if (!username.trim() || !password) {
      setError("Enter your username and password.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: usernameToEmail(username),
      password,
    });
    setBusy(false);
    if (error) return setError("Wrong username or password.");
    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[oklch(0.98_0.012_350)] px-6">
      <div className="w-full max-w-sm rounded-3xl border border-primary/10 bg-white p-7 shadow-[0_20px_60px_-20px_oklch(0.6_0.15_350_/_0.35)]">
        <h1 className="font-serif text-2xl text-primary">Builder</h1>
        <p className="mb-6 mt-1 text-sm text-secondary">
          Sign in to shape your page.
        </p>

        <label className="mb-1 block text-xs font-medium text-secondary">
          Username
        </label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          className="mb-4 w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm text-neutral-800 outline-none transition focus:border-primary"
        />

        <label className="mb-1 block text-xs font-medium text-secondary">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          onKeyDown={(e) => e.key === "Enter" && signIn()}
          className="mb-6 w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm text-neutral-800 outline-none transition focus:border-primary"
        />

        <button
          onClick={signIn}
          disabled={busy}
          className="w-full rounded-xl bg-primary py-2.5 text-sm font-medium text-white transition hover:brightness-95 disabled:opacity-50"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>

        {error && <p className="mt-4 text-center text-xs text-red-500">{error}</p>}
      </div>
    </main>
  );
}
