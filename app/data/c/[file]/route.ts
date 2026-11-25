import { categories, productsIn, toCard } from "@/lib/catalog";

// Every category gets a small static JSON file (out/data/c/<slug>.json) that the
// filters and sort load only when someone uses them.
export const dynamic = "force-static";

export function generateStaticParams() {
  return categories.map((c) => ({ file: `${c.slug}.json` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const slug = file.replace(/\.json$/, "");
  return Response.json(productsIn(slug).map(toCard));
}
