import { notFound } from "next/navigation";
import { AnniversaryView } from "@/components/AnniversaryView";
import { getPageBySlug } from "@/lib/pages.server";

// Shareable public page by slug, e.g. /p/home. Next 16: params is a Promise.
export default async function PublicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getPageBySlug(slug);
  if (!data) notFound();

  return <AnniversaryView page={data.page} media={data.media} />;
}
