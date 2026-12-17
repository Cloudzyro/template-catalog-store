"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import { MinusIcon, PlusIcon } from "./Icons";

type Item = { slug: string; sku: string; name: string; brand: string; price: number; kind: string; tone: string; stock: number };

export default function BuyBox({ product }: { product: Item }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const max = Math.max(1, Math.min(99, product.stock));
  const { stock, ...item } = product;
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <div className="flex h-11 items-center rounded-[6px] border border-line-strong bg-card">
        <button type="button" className="grid h-full w-10 place-items-center text-ink-2 hover:bg-raised disabled:opacity-40" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1 || stock === 0} aria-label="One fewer">
          <MinusIcon />
        </button>
        <label className="sr-only" htmlFor="qty">Quantity</label>
        <input
          id="qty"
          inputMode="numeric"
          value={qty}
          onChange={(e) => setQty(Math.min(max, Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1)))}
          className="h-full w-12 bg-transparent text-center font-mono text-[15px] tnum"
          disabled={stock === 0}
        />
        <button type="button" className="grid h-full w-10 place-items-center text-ink-2 hover:bg-raised disabled:opacity-40" onClick={() => setQty((q) => Math.min(max, q + 1))} disabled={qty >= max || stock === 0} aria-label="One more">
          <PlusIcon />
        </button>
      </div>
      <button type="button" className="btn btn-primary h-11 min-w-48 flex-1 sm:flex-none" disabled={stock === 0} onClick={() => add(item, qty)}>
        {stock === 0 ? "Out of stock" : "Add to basket"}
      </button>
    </div>
  );
}
