import Link from "next/link";
import { childrenOf, departments, products, productsIn, toCard } from "@/lib/catalog";
import { ProductGrid } from "@/components/ProductCard";
import SearchBox from "@/components/SearchBox";
import { site } from "@/data/site";

export default function Home() {
  const onSale = products
    .filter((p) => p.was && p.stock > 0)
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 8)
    .map(toCard);

  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1fr] lg:py-16">
          <div>
            <h1 className="max-w-[18ch] text-[36px] leading-[1.08] font-medium tracking-[-0.02em] sm:text-[52px]">
              {site.hero.title}
            </h1>
            <p className="mt-5 max-w-[36rem] text-[18px] leading-[1.6] text-ink-2">{site.hero.text}</p>
            <SearchBox size="lg" className="mt-8 hidden max-w-[520px] md:block" />
            <p className="mt-3 text-[14px] text-ink-3">
              {products.length} items in {departments.length} departments.{" "}
              <Link href="/store/" className="link">How click and collect works</Link>
            </p>
          </div>
          <AisleBoard />
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pt-14 sm:px-6" aria-labelledby="departments">
        <h2 id="departments" className="text-[24px] font-medium tracking-[-0.01em]">Departments</h2>
        <div className="mt-5 divide-y divide-line border-y border-line">
          {departments.map((d) => (
            <div key={d.slug} className="grid gap-3 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-8">
              <div>
                <h3 className="text-[18px] font-medium">
                  <Link href={`/c/${d.slug}/`} className="hover:underline underline-offset-4">{d.name}</Link>
                  <span className="ml-2 font-mono text-[12px] text-ink-3 tnum">Aisle {d.aisle}</span>
                </h3>
                <p className="mt-1 text-[14px] text-ink-2">{d.description}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2">
                {childrenOf(d.slug).map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/c/${c.slug}/`}
                      className="flex h-9 items-center gap-2 rounded-[6px] border border-line-strong bg-card px-3 text-[14px] hover:bg-raised"
                    >
                      {c.name}
                      <span className="font-mono text-[12px] text-ink-3 tnum">{productsIn(c.slug).length}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pt-14 sm:px-6" aria-labelledby="sale">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="sale" className="text-[24px] font-medium tracking-[-0.01em]">Marked down this week</h2>
          <p className="text-[14px] text-ink-3">Prices on the yellow tags, the old price beside them</p>
        </div>
        <div className="mt-5">
          <ProductGrid products={onSale} />
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pt-14 sm:px-6" aria-labelledby="services">
        <h2 id="services" className="sr-only">Collection, delivery and returns</h2>
        <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-3">
          {site.services.map((s) => (
            <div key={s.title}>
              <h3 className="text-[16px] font-medium">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-ink-2">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/** The store directory sign: every aisle, what's on it, and how many items. */
function AisleBoard() {
  return (
    <figure className="rounded-[12px] bg-board p-5 text-board-ink shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:p-6">
      <figcaption className="flex items-baseline justify-between border-b border-white/10 pb-3">
        <span className="text-[15px] font-medium">Shop directory</span>
        <span className="font-mono text-[12px] text-board-ink/60">{site.address.street}</span>
      </figcaption>
      <ol className="mt-2">
        {departments.map((d) => (
          <li key={d.slug}>
            <Link
              href={`/c/${d.slug}/`}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[6px] px-2 py-3 hover:bg-white/5"
            >
              <span className="tag w-10 justify-center text-[15px]" aria-hidden>
                {d.aisle}
              </span>
              <span className="min-w-0">
                <span className="block text-[16px]">
                  <span className="sr-only">Aisle {d.aisle}, </span>
                  {d.name}
                </span>
                <span className="block truncate text-[13px] text-board-ink/60">
                  {childrenOf(d.slug).map((c) => c.name).join(", ")}
                </span>
              </span>
              <span className="font-mono text-[13px] text-board-ink/70 tnum">{productsIn(d.slug).length}</span>
            </Link>
          </li>
        ))}
      </ol>
    </figure>
  );
}
