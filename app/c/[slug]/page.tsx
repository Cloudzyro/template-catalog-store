import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, productsIn } from "@/lib/catalog";
import CategoryView from "@/components/CategoryView";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  const parent = c.parent ? getCategory(c.parent) : null;
  return {
    title: c.name,
    description: `Shop ${productsIn(slug).length} items in ${c.name.toLowerCase()}${parent ? ` (${parent.name.toLowerCase()})` : ""}, with prices, ratings and stock at the store.`,
    alternates: { canonical: `/c/${slug}/` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getCategory(slug)) notFound();
  return <CategoryView slug={slug} page={1} />;
}
