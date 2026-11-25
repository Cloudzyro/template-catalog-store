import { getCategory, products } from "@/lib/catalog";

// A compact index for the search box: [slug, name, brand, category, price, sku, kind, tone].
export const dynamic = "force-static";

export function GET() {
  const rows = products.map((p) => [p.slug, p.name, p.brand, getCategory(p.category)?.name ?? "", p.price, p.sku, p.kind, p.tone]);
  return Response.json(rows);
}
