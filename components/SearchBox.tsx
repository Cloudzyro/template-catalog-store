"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { loadIndex, searchIndex, type IndexRow } from "@/lib/search";
import { formatPrice } from "@/lib/format";
import { SearchIcon } from "./Icons";
import ProductArt from "./ProductArt";

export default function SearchBox({ className = "", size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const router = useRouter();
  const id = useId();
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<IndexRow[] | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrap = useRef<HTMLDivElement>(null);

  const ensureIndex = () => {
    if (!rows) loadIndex().then(setRows).catch(() => setRows([]));
  };

  const results = rows && query.trim() ? searchIndex(rows, query, 6) : [];

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (active >= 0 && results[active]) return go(`/p/${results[active][0]}/`);
    if (query.trim()) go(`/search/?q=${encodeURIComponent(query.trim())}`);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(-1, a - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  };

  const showList = open && query.trim().length > 0;
  const tall = size === "lg";

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <form role="search" onSubmit={onSubmit} action="/search/">
        <label htmlFor={`${id}-q`} className="sr-only">
          Search the catalog
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3">
            <SearchIcon />
          </span>
          <input
            id={`${id}-q`}
            name="q"
            type="search"
            autoComplete="off"
            placeholder="Search"
            value={query}
            onFocus={() => {
              ensureIndex();
              setOpen(true);
            }}
            onChange={(e) => {
              ensureIndex();
              setQuery(e.target.value);
              setActive(-1);
              setOpen(true);
            }}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-expanded={showList}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `${id}-opt-${active}` : undefined}
            className={`field pl-10 ${tall ? "h-12 text-[16px]" : "h-10"} bg-paper`}
          />
        </div>
      </form>
      {showList && (
        <div className="absolute top-full right-0 left-0 z-40 mt-1 overflow-hidden rounded-[8px] border border-line-strong bg-card shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
          {rows === null ? (
            <p className="px-3 py-3 text-[13px] text-ink-3">Loading the catalog</p>
          ) : results.length === 0 ? (
            <p className="px-3 py-3 text-[13px] text-ink-3">No matches for &ldquo;{query.trim()}&rdquo;</p>
          ) : (
            <ul id={`${id}-list`} role="listbox" aria-label="Suggestions">
              {results.map((r, i) => (
                <li
                  key={r[0]}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => go(`/p/${r[0]}/`)}
                  className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${i === active ? "bg-raised" : "hover:bg-raised"}`}
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-[4px] bg-raised text-ink-2">
                    <ProductArt kind={r[6]} tone={r[7]} className="size-7" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px]">{r[1]}</span>
                    <span className="block truncate text-[12px] text-ink-3">
                      {r[2]} in {r[3]}
                    </span>
                  </span>
                  <span className="font-mono text-[13px] tnum">{formatPrice(r[4])}</span>
                </li>
              ))}
            </ul>
          )}
          {rows && results.length > 0 && (
            <button
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => go(`/search/?q=${encodeURIComponent(query.trim())}`)}
              className="block w-full border-t border-line px-3 py-2 text-left text-[13px] text-accent-text hover:bg-raised"
            >
              See all results for &ldquo;{query.trim()}&rdquo;
            </button>
          )}
        </div>
      )}
    </div>
  );
}
