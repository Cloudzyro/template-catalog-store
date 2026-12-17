"use client";

// Posts the order to NEXT_PUBLIC_FORM_ENDPOINT (Formspree, Basin, a Supabase function or similar).
// With no endpoint set, it opens the visitor's email app with the order written out.

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import ProductArt from "./ProductArt";
import { formatPrice } from "@/lib/format";
import { site } from "@/data/site";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export default function OrderForm() {
  const { items, subtotal, clear } = useCart();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed" | "mailed">("idle");

  const lines = items.map((i) => `${i.quantity} x ${i.brand} ${i.name} (${i.sku}) ${formatPrice(i.price * i.quantity)}`);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set("order", `${lines.join("\n")}\nSubtotal: ${formatPrice(subtotal)}`);
    if (!endpoint) {
      const body = [...data.entries()].filter(([k]) => !k.startsWith("_")).map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Order request")}&body=${encodeURIComponent(body)}`;
      setStatus("mailed");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      clear();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className="mt-8 max-w-[560px] rounded-[8px] border border-line bg-card p-6">
        <p className="text-[16px] font-medium">Order sent</p>
        <p className="mt-2 text-[14px] text-ink-2">We&apos;ll email you within the hour (during opening hours) to confirm a collection time.</p>
        <Link href="/" className="btn btn-secondary mt-4">Back to the shop</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mt-8 max-w-[560px] rounded-[8px] border border-line bg-card p-6">
        <p className="text-[16px] font-medium">Your basket is empty</p>
        <p className="mt-2 text-[14px] text-ink-2">Add items from any department, then come back here to send the order.</p>
        <Link href="/" className="btn btn-secondary mt-4">Browse departments</Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
      <form onSubmit={onSubmit} className="order-2 space-y-4 lg:order-1">
        {!endpoint && (
          <p className="rounded-[8px] border border-line bg-card p-4 text-[14px] text-ink-2" role="note">
            This form isn&apos;t connected to an inbox yet, so sending it opens your email app with the order filled in. You can also
            call us at {site.phone}.
          </p>
        )}
        <input type="hidden" name="_subject" value="Order request" />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-[14px]">
            <span className="mb-1 block text-ink-2">Name</span>
            <input className="field" name="name" autoComplete="name" required />
          </label>
          <label className="block text-[14px]">
            <span className="mb-1 block text-ink-2">Email</span>
            <input className="field" name="email" type="email" autoComplete="email" required />
          </label>
          <label className="block text-[14px]">
            <span className="mb-1 block text-ink-2">Phone</span>
            <input className="field" name="phone" type="tel" autoComplete="tel" />
          </label>
          <label className="block text-[14px]">
            <span className="mb-1 block text-ink-2">Collection or delivery</span>
            <select className="field" name="fulfillment" defaultValue="Pickup at the counter">
              <option>Collect from the counter</option>
              <option>Local delivery</option>
            </select>
          </label>
        </div>
        <label className="block text-[14px]">
          <span className="mb-1 block text-ink-2">Delivery address, if delivering</span>
          <input className="field" name="address" autoComplete="street-address" />
        </label>
        <label className="block text-[14px]">
          <span className="mb-1 block text-ink-2">Notes for the counter</span>
          <textarea className="field" name="notes" rows={4} />
        </label>
        <button type="submit" className="btn btn-primary h-11 px-6" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send order request"}
        </button>
        <p role="status" aria-live="polite" className="text-[14px] text-ink-2">
          {status === "failed" && (
            <>
              That didn&apos;t send. Please email <a className="link" href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}.
            </>
          )}
          {status === "mailed" && "Your email app should open with the order filled in."}
        </p>
      </form>
      <aside className="order-1 rounded-[8px] border border-line bg-card lg:order-2 lg:self-start" aria-label="Your order">
        <ul className="divide-y divide-line">
          {items.map((i) => (
            <li key={i.slug} className="flex items-center gap-3 px-4 py-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-[4px] bg-raised text-ink-2">
                <ProductArt kind={i.kind} tone={i.tone} className="size-7" />
              </span>
              <span className="min-w-0 flex-1 text-[14px]">
                <span className="block truncate">{i.name}</span>
                <span className="block font-mono text-[12px] text-ink-3">{i.quantity} x {formatPrice(i.price)}</span>
              </span>
              <span className="font-mono text-[14px] tnum">{formatPrice(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-baseline justify-between border-t border-line px-4 py-3">
          <span className="text-[14px] text-ink-2">Subtotal</span>
          <span className="font-mono text-[18px] tnum">{formatPrice(subtotal)}</span>
        </div>
      </aside>
    </div>
  );
}
