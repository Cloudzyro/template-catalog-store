"use client";

// The product list on a category page. With no filters it shows the page the server
// rendered, with real links between pages. Once someone filters or sorts, it loads the
// category's small JSON file (/data/c/<slug>.json) once and does the rest in the browser.

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CardProduct } from "@/lib/catalog";
import { applyFilters, fromQuery, isActive, NO_FILTERS, SORTS, toQuery, type Facets, type Filters } from "@/lib/facets";
import { ProductGrid } from "./ProductCard";
import { CloseIcon, FilterIcon } from "./Icons";

type Props = {
  slug: string;
  initial: CardProduct[];
  page: number;
  pages: number;
  total: number;
  pageSize: number;
  facets: Facets;
  nav: React.ReactNode;
};

const cache = new Map<string, Promise<CardProduct[]>>();
function loadCategory(slug: string) {
  if (!cache.has(slug)) {
    cache.set(
      slug,
      fetch(`/data/c/${slug}.json`).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      }),
    );
  }
  return cache.get(slug)!;
}

const hrefFor = (slug: string, page: number) => (page > 1 ? `/c/${slug}/page/${page}/` : `/c/${slug}/`);

export default function CategoryBrowser({ slug, initial, page, pages, total, pageSize, facets, nav }: Props) {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [clientPage, setClientPage] = useState(1);
  const [all, setAll] = useState<CardProduct[] | null>(null);
  const [error, setError] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const active = isActive(filters);

  // Pick up filters from the address (shared links, back button).
  useEffect(() => {
    const parsed = fromQuery(window.location.search);
    if (isActive(parsed.filters)) {
      setFilters(parsed.filters);
      setClientPage(parsed.page);
    }
  }, []);

  useEffect(() => {
    if (!active || all) return;
    loadCategory(slug)
      .then(setAll)
      .catch(() => setError(true));
  }, [active, all, slug]);

  const update = useCallback(
    (next: Filters) => {
      setFilters(next);
      setClientPage(1);
      const query = toQuery(next, 1);
      const base = isActive(next) ? `/c/${slug}/` : hrefFor(slug, page);
      window.history.replaceState(null, "", query ? `${base}?${query}` : base);
    },
    [slug, page],
  );

  const goToClientPage = (n: number) => {
    setClientPage(n);
    window.history.replaceState(null, "", `/c/${slug}/?${toQuery(filters, n)}`);
    top.current?.scrollIntoView({ block: "start" });
  };

  const filtered = active && all ? applyFilters(all, filters) : null;
  const clientPages = filtered ? Math.max(1, Math.ceil(filtered.length / pageSize)) : 1;
  const shown = filtered ? filtered.slice((clientPage - 1) * pageSize, clientPage * pageSize) : initial;
  const count = filtered ? filtered.length : total;
  const from = filtered ? (clientPage - 1) * pageSize + 1 : (page - 1) * pageSize + 1;
  const to = from + shown.length - 1;

  const filterPanel = (group: string) => <FilterPanel group={group} facets={facets} filters={filters} onChange={update} />;

  return (
    <div className="grid gap-8 lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="hidden lg:block">
        {nav}
        <div className="mt-8">{filterPanel("side")}</div>
      </aside>

      <div ref={top} className="scroll-mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
          <p className="text-[14px] text-ink-2 tnum" aria-live="polite">
            {active && !all && !error
              ? "Filtering"
              : count === 0
                ? "No items match"
                : `Showing ${from} to ${to} of ${count.toLocaleString("en-GB")} items`}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-secondary h-9 px-3 lg:hidden" onClick={() => setDrawer(true)}>
              <FilterIcon />
              Filters
            </button>
            <label className="flex items-center gap-2 text-[14px] text-ink-2">
              <span className="hidden sm:inline">Sort</span>
              <select
                className="field h-9 w-auto pr-8"
                value={filters.sort}
                onChange={(e) => update({ ...filters, sort: e.target.value })}
                aria-label="Sort by"
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <ActiveFilters filters={filters} onChange={update} />

        <div className="mt-4">
          {error ? (
            <p className="rounded-[8px] border border-line bg-card p-6 text-[14px] text-ink-2">
              The filters couldn&apos;t load. Check your connection and try again, or browse the pages without filters.
            </p>
          ) : active && !all ? (
            <div className="h-96 rounded-[8px] border border-line bg-card" aria-hidden />
          ) : shown.length === 0 ? (
            <div className="rounded-[8px] border border-line bg-card p-6">
              <p className="text-[15px]">Nothing matches those filters</p>
              <button type="button" className="btn btn-secondary mt-3" onClick={() => update(NO_FILTERS)}>
                Clear filters
              </button>
            </div>
          ) : (
            <ProductGrid products={shown} />
          )}
        </div>

        {filtered ? (
          clientPages > 1 && (
            <Pager count={clientPages} current={clientPage} render={(n, label, current) => (
              <button type="button" onClick={() => goToClientPage(n)} aria-current={current ? "page" : undefined} className={pagerClass(current)}>
                {label}
              </button>
            )} />
          )
        ) : (
          pages > 1 && (
            <Pager count={pages} current={page} render={(n, label, current) => (
              <Link href={hrefFor(slug, n)} aria-current={current ? "page" : undefined} className={pagerClass(current)}>
                {label}
              </Link>
            )} />
          )
        )}
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 left-0 flex w-full max-w-[340px] flex-col bg-card">
            <div className="flex h-14 items-center justify-between border-b border-line px-4">
              <h2 className="text-[16px] font-medium">Filters</h2>
              <button type="button" className="grid size-9 place-items-center rounded-[6px] hover:bg-raised" onClick={() => setDrawer(false)} aria-label="Close filters" autoFocus>
                <CloseIcon />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {nav}
              <div className="mt-6">{filterPanel("drawer")}</div>
            </div>
            <div className="border-t border-line p-4">
              <button type="button" className="btn btn-primary w-full" onClick={() => setDrawer(false)}>
                {active && !all ? "Show items" : `Show ${count.toLocaleString("en-GB")} items`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function pagerClass(current: boolean) {
  return `grid h-9 min-w-9 place-items-center rounded-[6px] px-3 font-mono text-[13px] tnum ${
    current ? "bg-ink text-paper" : "border border-line-strong bg-card hover:bg-raised"
  }`;
}

function Pager({ count, current, render }: { count: number; current: number; render: (n: number, label: string, current: boolean) => React.ReactNode }) {
  return (
    <nav aria-label="Pages" className="mt-6 flex flex-wrap items-center gap-2">
      {current > 1 && render(current - 1, "Previous", false)}
      {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
        <span key={n}>{render(n, String(n), n === current)}</span>
      ))}
      {current < count && render(current + 1, "Next", false)}
    </nav>
  );
}

function ActiveFilters({ filters, onChange }: { filters: Filters; onChange: (f: Filters) => void }) {
  const chips: { label: string; next: Filters }[] = [
    ...filters.brands.map((b) => ({ label: b, next: { ...filters, brands: filters.brands.filter((x) => x !== b) } })),
    ...(filters.price ? [{ label: priceLabel(filters.price), next: { ...filters, price: null } }] : []),
    ...(filters.rating !== null ? [{ label: `${filters.rating} and up`, next: { ...filters, rating: null } }] : []),
    ...(filters.inStock ? [{ label: "In stock", next: { ...filters, inStock: false } }] : []),
  ];
  if (chips.length === 0) return null;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {chips.map((c) => (
        <button
          key={c.label}
          type="button"
          onClick={() => onChange(c.next)}
          className="flex h-8 items-center gap-1 rounded-[6px] bg-raised pr-2 pl-3 text-[13px] hover:bg-line-strong"
          aria-label={`Remove filter ${c.label}`}
        >
          {c.label}
          <CloseIcon className="size-[14px] text-ink-3" />
        </button>
      ))}
      <button type="button" onClick={() => onChange({ ...NO_FILTERS, sort: filters.sort })} className="link text-[13px]">
        Clear all
      </button>
    </div>
  );
}

function priceLabel(id: string) {
  return { "0-10": "Under £10", "10-25": "£10 to £25", "25-50": "£25 to £50", "50-100": "£50 to £100", "100-": "£100 and over" }[id] ?? id;
}

function FilterPanel({ group, facets, filters, onChange }: { group: string; facets: Facets; filters: Filters; onChange: (f: Filters) => void }) {
  const toggleBrand = (b: string) =>
    onChange({ ...filters, brands: filters.brands.includes(b) ? filters.brands.filter((x) => x !== b) : [...filters.brands, b] });

  return (
    <div className="space-y-6 text-[14px]">
      <fieldset>
        <legend className="mb-2 text-[13px] text-ink-3">Availability</legend>
        <label className="flex h-8 cursor-pointer items-center gap-2">
          <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={filters.inStock} onChange={(e) => onChange({ ...filters, inStock: e.target.checked })} />
          <span className="flex-1">In stock</span>
          <span className="font-mono text-[12px] text-ink-3 tnum">{facets.inStock}</span>
        </label>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-[13px] text-ink-3">Price</legend>
        {facets.prices.map((p) => (
          <label key={p.id} className="flex h-8 cursor-pointer items-center gap-2">
            <input
              type="radio"
              name={`${group}-price`}
              className="size-4 accent-[var(--accent)]"
              checked={filters.price === p.id}
              onChange={() => onChange({ ...filters, price: p.id })}
              onClick={() => filters.price === p.id && onChange({ ...filters, price: null })}
            />
            <span className="flex-1">{p.label}</span>
            <span className="font-mono text-[12px] text-ink-3 tnum">{p.count}</span>
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-[13px] text-ink-3">Brand</legend>
        {facets.brands.map(([b, n]) => (
          <label key={b} className="flex h-8 cursor-pointer items-center gap-2">
            <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={filters.brands.includes(b)} onChange={() => toggleBrand(b)} />
            <span className="flex-1">{b}</span>
            <span className="font-mono text-[12px] text-ink-3 tnum">{n}</span>
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-[13px] text-ink-3">Customer rating</legend>
        {facets.ratings.map((r) => (
          <label key={r.min} className="flex h-8 cursor-pointer items-center gap-2">
            <input
              type="radio"
              name={`${group}-rating`}
              className="size-4 accent-[var(--accent)]"
              checked={filters.rating === r.min}
              onChange={() => onChange({ ...filters, rating: r.min })}
              onClick={() => filters.rating === r.min && onChange({ ...filters, rating: null })}
            />
            <span className="flex-1">{r.min} and up</span>
            <span className="font-mono text-[12px] text-ink-3 tnum">{r.count}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
