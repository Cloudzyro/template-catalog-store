"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { checkoutHref, useCart } from "./CartProvider";
import { CloseIcon, MinusIcon, PlusIcon } from "./Icons";
import ProductArt from "./ProductArt";
import { formatPrice } from "@/lib/format";
import { site } from "@/data/site";

export default function CartDrawer() {
  const { items, isOpen, close, setQuantity, subtotal, count } = useCart();
  const panel = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    lastFocus.current = document.activeElement as HTMLElement;
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panel.current) {
        const focusable = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [isOpen, close]);

  const toFree = Math.max(0, site.freeDeliveryOver - subtotal);
  const href = checkoutHref(items, site.checkoutUrl);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={close}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Basket"
        className={`absolute top-0 right-0 flex h-full w-full max-w-[420px] flex-col bg-card shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-[transform,visibility] duration-300 ease-[var(--ease-out)] ${
          isOpen ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
        inert={!isOpen}
      >
        <div className="flex h-14 items-center justify-between border-b border-line px-4">
          <h2 className="text-[16px] font-medium">
            Cart <span className="font-mono text-[13px] text-ink-3 tnum">{count} {count === 1 ? "item" : "items"}</span>
          </h2>
          <button type="button" onClick={close} className="grid size-9 place-items-center rounded-[6px] text-ink-2 hover:bg-raised" aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start gap-3 p-4">
            <p className="text-[15px]">Your basket is empty</p>
            <p className="text-[14px] text-ink-2">Search for a part or browse a department to add something.</p>
            <button type="button" onClick={close} className="btn btn-secondary">
              Keep shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-3 px-4 py-3">
                  <span className="grid size-14 shrink-0 place-items-center rounded-[4px] bg-raised text-ink-2">
                    <ProductArt kind={item.kind} tone={item.tone} className="size-10" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link href={`/p/${item.slug}/`} onClick={close} className="block text-[14px] leading-5 hover:underline">
                      {item.name}
                    </Link>
                    <p className="text-[12px] text-ink-3">
                      {item.brand} <span className="font-mono">{item.sku}</span>
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-[6px] border border-line-strong">
                        <button type="button" className="grid size-8 place-items-center text-ink-2 hover:bg-raised" onClick={() => setQuantity(item.slug, item.quantity - 1)} aria-label={`One fewer ${item.name}`}>
                          <MinusIcon />
                        </button>
                        <span className="w-8 text-center font-mono text-[13px] tnum" aria-label="Quantity">
                          {item.quantity}
                        </span>
                        <button type="button" className="grid size-8 place-items-center text-ink-2 hover:bg-raised" onClick={() => setQuantity(item.slug, item.quantity + 1)} aria-label={`One more ${item.name}`}>
                          <PlusIcon />
                        </button>
                      </div>
                      <span className="font-mono text-[14px] tnum">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-[14px] text-ink-2">Subtotal</span>
                <span className="font-mono text-[18px] tnum">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-[13px] text-ink-3">
                {toFree > 0
                  ? `${formatPrice(toFree)} more for free local delivery. Collection is always free.`
                  : "Free local delivery on this order. Collection is always free."}
              </p>
              <a href={href} onClick={close} className="btn btn-primary mt-4 w-full">
                Check out
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
