import Link from "next/link";
import type { CardProduct } from "@/lib/catalog";
import ProductArt from "./ProductArt";
import PriceTag from "./PriceTag";
import Rating from "./Rating";
import AddButton from "./AddButton";

export default function ProductCard({ product }: { product: CardProduct }) {
  const href = `/p/${product.slug}/`;
  return (
    <article className="group relative flex flex-col bg-card p-3">
      <Link href={href} prefetch={false} className="block rounded-[4px] bg-raised/70 text-ink-2 focus-visible:outline-offset-[-2px]" tabIndex={-1} aria-hidden>
        <ProductArt kind={product.kind} tone={product.tone} className="mx-auto aspect-square w-[64%] py-3" />
      </Link>
      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[12px] text-ink-3">{product.brand}</p>
        <h3 className="mt-0.5 text-[14px] leading-5 font-medium">
          <Link href={href} prefetch={false} className="hover:underline underline-offset-2">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1">
          <Rating rating={product.rating} reviews={product.reviews} />
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <PriceTag price={product.price} was={product.was} />
          <span className="hidden font-mono text-[12px] text-ink-3 sm:inline">{product.sku}</span>
        </div>
        <p className={`mt-2 text-[12px] ${product.stock === 0 ? "text-bad" : "text-ink-2"}`}>
          {product.stock === 0 ? "Out of stock" : product.stock < 6 ? `Only ${product.stock} left` : "In stock"}
        </p>
        <AddButton product={product} className="mt-2 w-full" />
      </div>
    </article>
  );
}

/** Cards in a grid ruled with hairlines, like shelf labels. */
export function ProductGrid({ products }: { products: CardProduct[] }) {
  return (
    <ul className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.slug} className="flex border-r border-b border-line bg-card [&>article]:flex-1">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
