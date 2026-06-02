import Link from "next/link";
import { AnniversaryView } from "@/components/AnniversaryView";
import { getPageBySlug } from "@/lib/pages.server";
import { DEFAULT_SLUG } from "@/lib/pages";

export default async function Home() {
  const data = await getPageBySlug(DEFAULT_SLUG);

  if (!data) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-6xl">💌</p>
        <h1 className="text-2xl font-semibold text-primary">
          Nothing here yet
        </h1>
        <p className="max-w-sm text-secondary">
          Sign in to the builder to create your anniversary page.
        </p>
        <Link
          href="/admin"
          className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-white"
        >
          Open the builder
        </Link>
      </main>
    );
  }

  return <AnniversaryView page={data.page} media={data.media} />;
}
