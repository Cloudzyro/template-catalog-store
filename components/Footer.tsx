import Link from "next/link";
import { site } from "@/data/site";
import { departments } from "@/lib/catalog";
import { Mark } from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-card">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <Mark className="size-6" />
            <span className="font-medium">{site.name}</span>
          </div>
          <address className="mt-3 text-[14px] text-ink-2 not-italic">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region} {site.address.postal}
            <br />
            <a className="link" href={`tel:${site.phone.replace(/[^0-9]/g, "")}`}>{site.phone}</a>
            <span className="mx-2 text-ink-3" aria-hidden>|</span>
            <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
          </address>
        </div>
        <div>
          <h2 className="text-[13px] text-ink-3">Departments</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[14px] md:grid-cols-1">
            {departments.map((d) => (
              <li key={d.slug}>
                <Link href={`/c/${d.slug}/`} className="hover:underline">{d.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[13px] text-ink-3">Hours</h2>
          <dl className="mt-2 text-[14px]">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 py-0.5">
                <dt className="text-ink-2">{h.days}</dt>
                <dd className="tnum">{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[14px]">
            <Link href="/store/" className="link">Collection, delivery and returns</Link>
          </p>
        </div>
      </div>
      <p className="mx-auto max-w-[1400px] px-4 pb-8 text-[12px] text-ink-3 sm:px-6">{site.footerNote}</p>
    </footer>
  );
}
