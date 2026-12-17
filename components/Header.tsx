"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import { CartIcon } from "./Icons";
import Logo from "./Logo";
import SearchBox from "./SearchBox";
import { site } from "@/data/site";

type Dept = { slug: string; name: string };

export default function Header({ departments }: { departments: Dept[] }) {
  const { count, open } = useCart();
  const pathname = usePathname();
  return (
    <header className="border-b border-line bg-card">
      <div className="bg-board text-board-ink">
        <div className="mx-auto flex h-8 max-w-[1400px] items-center justify-between gap-4 px-4 text-[12px] sm:px-6">
          <p className="truncate">{site.todayLine}</p>
          <p className="hidden shrink-0 text-board-ink/80 md:block">
            {site.address.street}, {site.address.city}
            <span className="mx-2 text-board-ink/40" aria-hidden>|</span>
            <a href={`tel:${site.phone.replace(/[^0-9]/g, "")}`} className="hover:underline">
              {site.phone}
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Logo />
        <SearchBox className="order-3 w-full md:order-none md:w-auto md:flex-1 md:max-w-[560px]" />
        <nav aria-label="Store" className="ml-auto flex items-center gap-1">
          <Link href="/store/" className="hidden h-10 items-center rounded-[6px] px-3 text-[14px] text-ink-2 hover:bg-raised hover:text-ink sm:flex">
            Shop info
          </Link>
          <button type="button" onClick={open} className="btn btn-secondary h-10 px-3" aria-label={`Basket, ${count} ${count === 1 ? "item" : "items"}`}>
            <CartIcon />
            <span className="hidden sm:inline">Basket</span>
            <span className="min-w-5 rounded-[4px] bg-raised px-1 font-mono text-[12px] tnum">{count}</span>
          </button>
        </nav>
      </div>
      <nav aria-label="Departments" className="border-t border-line">
        <ul className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-3 [scrollbar-width:none] sm:px-5">
          {departments.map((d) => {
            const current = pathname?.startsWith(`/c/${d.slug}/`);
            return (
              <li key={d.slug} className="shrink-0">
                <Link
                  href={`/c/${d.slug}/`}
                  aria-current={current ? "page" : undefined}
                  className={`flex h-10 items-center border-b-2 px-2 text-[14px] ${
                    current ? "border-accent text-ink" : "border-transparent text-ink-2 hover:text-ink"
                  }`}
                >
                  {d.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
