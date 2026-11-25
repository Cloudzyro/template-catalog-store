import Link from "next/link";
import { site } from "@/data/site";

export function Mark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="var(--accent)" />
      <path d="M5 23l7-10 5 6 4-5 6 9" fill="none" stroke="var(--accent-ink)" strokeWidth="2.25" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 rounded-[6px]">
      <Mark />
      <span className="text-[17px] leading-none font-medium tracking-[-0.01em]">
        {site.name}
      </span>
    </Link>
  );
}
