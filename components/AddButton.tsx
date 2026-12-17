"use client";

import type { CardProduct } from "@/lib/catalog";
import { useCart } from "./CartProvider";

export default function AddButton({ product, className = "" }: { product: CardProduct; className?: string }) {
  const { add } = useCart();
  if (product.stock === 0) {
    return (
      <button type="button" className={`btn btn-secondary h-8 px-3 text-[13px] ${className}`} disabled>
        Out of stock
      </button>
    );
  }
  return (
    <button
      type="button"
      className={`btn btn-secondary h-8 px-3 text-[13px] ${className}`}
      onClick={() =>
        add({
          slug: product.slug,
          sku: product.sku,
          name: product.name,
          brand: product.brand,
          price: product.price,
          kind: product.kind,
          tone: product.tone,
        })
      }
      aria-label={`Add ${product.brand} ${product.name} to basket`}
    >
      Add to basket
    </button>
  );
}
