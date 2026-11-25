import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryPath, getCategory, getProduct, products, productsIn, toCard } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductArt from "@/components/ProductArt";
import PriceTag from "@/components/PriceTag";
import Rating from "@/components/Rating";
import BuyBox from "@/components/BuyBox";
import { ProductGrid } from "@/components/ProductCard";
import { site } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.brand} ${p.name}`,
    description: `${p.blurb} ${formatPrice(p.price)} at ${site.name}.`,
    alternates: { canonical: `/p/${slug}/` },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const category = getCategory(p.category)!;
  const dept = getCategory(p.department)!;
  const related = productsIn(p.category)
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price))
    .slice(0, 4)
    .map(toCard);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.brand} ${p.name}`,
    sku: p.sku,
    brand: { "@type": "Brand", name: p.brand },
    description: p.blurb,
    aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews },
    offers: {
      "@type": "Offer",
      price: p.price.toFixed(2),
      priceCurrency: "USD",
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${site.url}/p/${p.slug}/`,
    },
  };

  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-6 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          ...categoryPath(p.category).map((c) => ({ name: c.name, href: `/c/${c.slug}/` })),
          { name: p.name, href: `/p/${p.slug}/` },
        ]}
      />
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
        <div className="rounded-[12px] border border-line bg-card p-5 sm:p-6">
          <div className="grid aspect-[4/3] place-items-center rounded-[8px] bg-raised/70 text-ink-2">
            <ProductArt kind={p.kind} tone={p.tone} className="w-[46%]" label={`Drawing of ${p.name.toLowerCase()}`} />
          </div>
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[12px] text-ink-3">
            <div className="flex gap-2"><dt>SKU</dt><dd className="text-ink-2">{p.sku}</dd></div>
            <div className="flex gap-2"><dt>Aisle</dt><dd className="text-ink-2">{dept.aisle}, {category.name.toLowerCase()}</dd></div>
          </dl>
          <section aria-labelledby="about" className="mt-6 border-t border-line pt-5">
            <h2 id="about" className="text-[18px] font-medium">About this item</h2>
            <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.7] text-ink-2">{p.blurb}</p>
          </section>
        </div>
        <div>
          <p className="text-[14px] text-ink-2">{p.brand}</p>
          <h1 className="mt-1 text-[30px] leading-[1.15] font-medium tracking-[-0.02em] sm:text-[34px]">{p.name}</h1>
          <div className="mt-2">
            <Rating rating={p.rating} reviews={p.reviews} />
          </div>
          <div className="mt-5">
            <PriceTag price={p.price} was={p.was} size="lg" />
            {p.was && <p className="mt-2 text-[13px] text-ink-2">Marked down from {formatPrice(p.was)} this week</p>}
          </div>
          <p className={`mt-4 text-[14px] ${p.stock === 0 ? "text-bad" : "text-ink"}`}>
            {p.stock === 0 ? (
              "Out of stock at the store. Ask at the counter about a special order."
            ) : (
              <>
                <span className="mr-2 inline-block size-2 rounded-full bg-good align-middle" aria-hidden />
                {p.stock} on the shelf in aisle {dept.aisle}
              </>
            )}
          </p>
          <BuyBox
            product={{ slug: p.slug, sku: p.sku, name: p.name, brand: p.brand, price: p.price, kind: p.kind, tone: p.tone, stock: p.stock }}
          />
          <p className="mt-4 text-[14px] leading-[1.6] text-ink-2">
            Order by 2 pm for pickup today. Free delivery in town on orders over ${site.freeDeliveryOver}.{" "}
            <Link href="/store/" className="link">Details</Link>
          </p>
          <section aria-labelledby="specs" className="mt-8">
            <h2 id="specs" className="text-[18px] font-medium">Specifications</h2>
            <dl className="mt-3 divide-y divide-line border-y border-line text-[14px]">
              {Object.entries(p.specs).map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-2">
                  <dt className="text-ink-2">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="related" className="text-[20px] font-medium">More in {category.name.toLowerCase()}</h2>
            <Link href={`/c/${category.slug}/`} className="link text-[14px]">All {productsIn(category.slug).length} items</Link>
          </div>
          <div className="mt-4">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
