import type { MetadataRoute } from "next";
import { categories, pageCount, products } from "@/lib/catalog";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/store/"].map((path) => ({ url: `${site.url}${path}`, priority: path === "/" ? 1 : 0.5 }));
  const cats = categories.flatMap((c) =>
    Array.from({ length: pageCount(c.slug) }, (_, i) => ({
      url: `${site.url}/c/${c.slug}/${i > 0 ? `page/${i + 1}/` : ""}`,
      priority: i === 0 ? 0.8 : 0.4,
    })),
  );
  const items = products.map((p) => ({ url: `${site.url}/p/${p.slug}/`, priority: 0.6 }));
  return [...pages, ...cats, ...items];
}
