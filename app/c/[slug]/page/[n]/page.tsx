import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, pageCount } from "@/lib/catalog";
import CategoryView from "@/components/CategoryView";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.flatMap((c) =>
    Array.from({ length: pageCount(c.slug) - 1 }, (_, i) => ({ slug: c.slug, n: String(i + 2) })),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; n: string }> }): Promise<Metadata> {
  const { slug, n } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return {
    title: `${c.name}, page ${n}`,
    description: `Page ${n} of ${c.name.toLowerCase()} at the store.`,
    alternates: { canonical: `/c/${slug}/page/${n}/` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string; n: string }> }) {
  const { slug, n } = await params;
  const page = Number(n);
  if (!getCategory(slug) || !(page >= 2 && page <= pageCount(slug))) notFound();
  return <CategoryView slug={slug} page={page} />;
}
