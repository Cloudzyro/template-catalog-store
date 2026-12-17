import type { CardProduct } from "./catalog";

export const PRICE_BUCKETS = [
  { id: "0-10", label: "Under £10", min: 0, max: 10 },
  { id: "10-25", label: "£10 to £25", min: 10, max: 25 },
  { id: "25-50", label: "£25 to £50", min: 25, max: 50 },
  { id: "50-100", label: "£50 to £100", min: 50, max: 100 },
  { id: "100-", label: "£100 and over", min: 100, max: Infinity },
] as const;

export const RATINGS = [4.5, 4, 3.5] as const;

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
  { id: "rating", label: "Top rated" },
  { id: "reviews", label: "Most reviewed" },
] as const;

export type Facets = {
  brands: [string, number][];
  prices: { id: string; label: string; count: number }[];
  ratings: { min: number; count: number }[];
  inStock: number;
};

export type Filters = {
  brands: string[];
  price: string | null;
  rating: number | null;
  inStock: boolean;
  sort: string;
};

export const NO_FILTERS: Filters = { brands: [], price: null, rating: null, inStock: false, sort: "featured" };

export function facetsFor(list: CardProduct[]): Facets {
  const brandCounts = new Map<string, number>();
  for (const p of list) brandCounts.set(p.brand, (brandCounts.get(p.brand) ?? 0) + 1);
  return {
    brands: [...brandCounts.entries()].sort((a, b) => a[0].localeCompare(b[0])),
    prices: PRICE_BUCKETS.map((b) => ({
      id: b.id,
      label: b.label,
      count: list.filter((p) => p.price >= b.min && p.price < b.max).length,
    })).filter((b) => b.count > 0),
    ratings: RATINGS.map((min) => ({ min, count: list.filter((p) => p.rating >= min).length })),
    inStock: list.filter((p) => p.stock > 0).length,
  };
}

export function applyFilters(list: CardProduct[], f: Filters) {
  const bucket = PRICE_BUCKETS.find((b) => b.id === f.price);
  const out = list.filter(
    (p) =>
      (f.brands.length === 0 || f.brands.includes(p.brand)) &&
      (!bucket || (p.price >= bucket.min && p.price < bucket.max)) &&
      (f.rating === null || p.rating >= f.rating) &&
      (!f.inStock || p.stock > 0),
  );
  const sorters: Record<string, (a: CardProduct, b: CardProduct) => number> = {
    featured: (a, b) => a.rank - b.rank,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    reviews: (a, b) => b.reviews - a.reviews,
  };
  return out.sort(sorters[f.sort] ?? sorters.featured);
}

export function isActive(f: Filters) {
  return f.brands.length > 0 || f.price !== null || f.rating !== null || f.inStock || f.sort !== "featured";
}

export function toQuery(f: Filters, page: number) {
  const q = new URLSearchParams();
  for (const b of f.brands) q.append("brand", b);
  if (f.price) q.set("price", f.price);
  if (f.rating !== null) q.set("rating", String(f.rating));
  if (f.inStock) q.set("stock", "1");
  if (f.sort !== "featured") q.set("sort", f.sort);
  if (page > 1) q.set("page", String(page));
  return q.toString();
}

export function fromQuery(search: string): { filters: Filters; page: number } {
  const q = new URLSearchParams(search);
  const rating = q.get("rating");
  return {
    filters: {
      brands: q.getAll("brand"),
      price: PRICE_BUCKETS.some((b) => b.id === q.get("price")) ? q.get("price") : null,
      rating: rating && !Number.isNaN(Number(rating)) ? Number(rating) : null,
      inStock: q.get("stock") === "1",
      sort: SORTS.some((s) => s.id === q.get("sort")) ? (q.get("sort") as string) : "featured",
    },
    page: Math.max(1, Number(q.get("page")) || 1),
  };
}
