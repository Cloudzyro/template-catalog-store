import Link from "next/link";
import { categoryPath, childrenOf, getCategory, PAGE_SIZE, productsIn, toCard } from "@/lib/catalog";
import { facetsFor } from "@/lib/facets";
import CategoryBrowser from "./CategoryBrowser";
import Breadcrumbs from "./Breadcrumbs";

export default function CategoryView({ slug, page }: { slug: string; page: number }) {
  const category = getCategory(slug)!;
  const all = productsIn(slug).map(toCard);
  const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const initial = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const dept = category.parent ? getCategory(category.parent)! : category;
  const subs = childrenOf(dept.slug);
  const path = categoryPath(slug);

  const nav = (
    <nav aria-label={`${dept.name} categories`}>
      <p className="mb-2 text-[13px] text-ink-3">{dept.name}</p>
      <ul className="space-y-0.5 text-[14px]">
        <li>
          <Link
            href={`/c/${dept.slug}/`}
            aria-current={slug === dept.slug ? "page" : undefined}
            className={`flex h-8 items-center justify-between rounded-[6px] px-2 ${slug === dept.slug ? "bg-raised font-medium" : "text-ink-2 hover:bg-raised hover:text-ink"}`}
          >
            All {dept.name.toLowerCase()}
            <span className="font-mono text-[12px] text-ink-3 tnum">{productsIn(dept.slug).length}</span>
          </Link>
        </li>
        {subs.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/c/${c.slug}/`}
              aria-current={slug === c.slug ? "page" : undefined}
              className={`flex h-8 items-center justify-between rounded-[6px] px-2 ${slug === c.slug ? "bg-raised font-medium" : "text-ink-2 hover:bg-raised hover:text-ink"}`}
            >
              {c.name}
              <span className="font-mono text-[12px] text-ink-3 tnum">{productsIn(c.slug).length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-6 sm:px-6">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, ...path.map((c) => ({ name: c.name, href: `/c/${c.slug}/` }))]} />
      <div className="mt-4 mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h1 className="text-[32px] leading-[1.15] font-medium tracking-[-0.02em]">{category.name}</h1>
          <p className="mt-1 text-[14px] text-ink-2">
            {dept.description}
            <span className="ml-2 font-mono text-[12px] text-ink-3">Aisle {dept.aisle}</span>
          </p>
        </div>
        {page > 1 && <p className="font-mono text-[13px] text-ink-3 tnum">Page {page} of {pages}</p>}
      </div>
      {!category.parent && (
        <ul className="mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {subs.map((c) => (
            <li key={c.slug} className="shrink-0">
              <Link href={`/c/${c.slug}/`} className="flex h-9 items-center rounded-[6px] border border-line-strong bg-card px-3 text-[14px]">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <CategoryBrowser
        key={`${slug}-${page}`}
        slug={slug}
        initial={initial}
        page={page}
        pages={pages}
        total={all.length}
        pageSize={PAGE_SIZE}
        facets={facetsFor(all)}
        nav={nav}
      />
    </div>
  );
}
