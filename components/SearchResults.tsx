"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { loadIndex, searchIndex, type IndexRow } from "@/lib/search";
import { formatPrice } from "@/lib/format";
import ProductArt from "./ProductArt";
import { SearchIcon } from "./Icons";

const STEP = 30;

export default function SearchResults() {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("q") ?? "";
  const [draft, setDraft] = useState(q);
  const [rows, setRows] = useState<IndexRow[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [limit, setLimit] = useState(STEP);

  useEffect(() => setDraft(q), [q]);
  useEffect(() => setLimit(STEP), [q]);
  useEffect(() => {
    loadIndex().then(setRows).catch(() => setFailed(true));
  }, []);

  const results = rows ? searchIndex(rows, q) : [];

  return (
    <>
      <h1 className="text-[32px] leading-[1.15] font-medium tracking-[-0.02em]">
        {q ? <>Results for &ldquo;{q}&rdquo;</> : "Search"}
      </h1>
      <form
        role="search"
        className="relative mt-4 max-w-[560px]"
        onSubmit={(e) => {
          e.preventDefault();
          router.replace(`/search/?q=${encodeURIComponent(draft.trim())}`);
        }}
      >
        <label htmlFor="search-page-q" className="sr-only">Search the catalog</label>
        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3"><SearchIcon /></span>
        <input id="search-page-q" type="search" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Search" className="field h-12 pl-10 text-[16px]" />
      </form>
      <p className="mt-4 text-[14px] text-ink-2 tnum" aria-live="polite">
        {failed
          ? "Search couldn't load. Check your connection and try again."
          : !rows
            ? "Loading the catalog"
            : !q
              ? "Search by name, brand, department or SKU."
              : `${results.length} ${results.length === 1 ? "item" : "items"}`}
      </p>
      {rows && q && results.length === 0 && (
        <p className="mt-2 text-[14px] text-ink-2">
          Try a shorter word, a brand, or <Link href="/" className="link">browse the departments</Link>.
        </p>
      )}
      {results.length > 0 && (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {results.slice(0, limit).map((r) => (
            <li key={r[0]}>
              <Link href={`/p/${r[0]}/`} prefetch={false} className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-4 py-3 hover:bg-card">
                <span className="grid size-12 place-items-center rounded-[4px] bg-raised text-ink-2">
                  <ProductArt kind={r[6]} tone={r[7]} className="size-9" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[15px]">{r[1]}</span>
                  <span className="block truncate text-[13px] text-ink-3">
                    {r[2]} in {r[3]} <span className="font-mono">{r[5]}</span>
                  </span>
                </span>
                <span className="tag text-[14px]">{formatPrice(r[4])}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {results.length > limit && (
        <button type="button" className="btn btn-secondary mt-4" onClick={() => setLimit((l) => l + STEP)}>
          Show {Math.min(STEP, results.length - limit)} more
        </button>
      )}
    </>
  );
}
