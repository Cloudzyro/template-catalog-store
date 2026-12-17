import type { Metadata } from "next";
import { site } from "@/data/site";
import { departments } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop info",
  description: `Opening hours, click and collect, delivery and returns at ${site.name}, ${site.address.street}, ${site.address.city}.`,
};

export default function StorePage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6">
      <h1 className="text-[32px] leading-[1.15] font-medium tracking-[-0.02em]">Shop info</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-8">
          {site.services.map((s) => (
            <section key={s.title}>
              <h2 className="text-[20px] font-medium">{s.title}</h2>
              <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.7] text-ink-2">{s.text}</p>
            </section>
          ))}
          <section>
            <h2 className="text-[20px] font-medium">Where things are</h2>
            <ol className="mt-3 max-w-[480px] divide-y divide-line border-y border-line text-[15px]">
              {departments.map((d) => (
                <li key={d.slug} className="flex items-center gap-3 py-2">
                  <span className="tag w-8 justify-center text-[13px]">{d.aisle}</span>
                  {d.name}
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="self-start rounded-[8px] border border-line bg-card p-5">
          <h2 className="text-[16px] font-medium">Visit</h2>
          <address className="mt-2 text-[15px] leading-[1.6] not-italic">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region} {site.address.postal}
          </address>
          <dl className="mt-4 border-t border-line pt-3 text-[14px]">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 py-1">
                <dt className="text-ink-2">{h.days}</dt>
                <dd className="tnum">{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 border-t border-line pt-3 text-[14px]">
            <a className="link" href={`tel:${site.phone.replace(/[^0-9]/g, "")}`}>{site.phone}</a>
            <br />
            <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </aside>
      </div>
    </div>
  );
}
