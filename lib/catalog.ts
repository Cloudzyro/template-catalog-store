import catalog from "@/data/catalog.json";

export type Category = {
  slug: string;
  name: string;
  parent: string | null;
  aisle: number;
  description: string | null;
};

export type Product = {
  id: number;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  was: number | null;
  rating: number;
  reviews: number;
  stock: number;
  department: string;
  category: string;
  kind: string;
  tone: string;
  blurb: string;
  specs: Record<string, string>;
  rank: number;
};

/** The small version of a product that listing pages, filters and search need. */
export type CardProduct = Pick<
  Product,
  "slug" | "sku" | "name" | "brand" | "price" | "was" | "rating" | "reviews" | "stock" | "kind" | "tone" | "rank"
>;

export const PAGE_SIZE = 24;

export const categories = catalog.categories as unknown as Category[];
export const products = catalog.products as unknown as Product[];
export const brands = catalog.brands as string[];

export const departments = categories.filter((c) => c.parent === null);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function childrenOf(slug: string) {
  return categories.filter((c) => c.parent === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** Products in a department or subcategory, in the store's featured order. */
export function productsIn(slug: string) {
  return products
    .filter((p) => p.category === slug || p.department === slug)
    .sort((a, b) => a.rank - b.rank);
}

export function pageCount(slug: string) {
  return Math.max(1, Math.ceil(productsIn(slug).length / PAGE_SIZE));
}

export function toCard(p: Product): CardProduct {
  return {
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    brand: p.brand,
    price: p.price,
    was: p.was,
    rating: p.rating,
    reviews: p.reviews,
    stock: p.stock,
    kind: p.kind,
    tone: p.tone,
    rank: p.rank,
  };
}

export function categoryPath(slug: string): Category[] {
  const path: Category[] = [];
  let current = getCategory(slug);
  while (current) {
    path.unshift(current);
    current = current.parent ? getCategory(current.parent) : undefined;
  }
  return path;
}

export function categoryHref(slug: string, page = 1) {
  return page > 1 ? `/c/${slug}/page/${page}/` : `/c/${slug}/`;
}
