import Link from "next/link";
import SearchBox from "@/components/SearchBox";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-16 sm:px-6">
      <p className="font-mono text-[13px] text-ink-3">404</p>
      <h1 className="mt-2 text-[32px] leading-[1.15] font-medium tracking-[-0.02em]">That shelf is empty</h1>
      <p className="mt-2 text-[15px] text-ink-2">The page moved or never existed. Search for the item, or go back to the departments.</p>
      <SearchBox className="mt-6 max-w-[520px]" />
      <Link href="/" className="btn btn-secondary mt-6">Home</Link>
    </div>
  );
}
