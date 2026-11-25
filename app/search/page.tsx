import type { Metadata } from "next";
import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  description: "Search every item in the store by name, brand, department or SKU.",
  robots: { index: false },
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6">
      <Suspense fallback={<h1 className="text-[32px] font-medium">Search</h1>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
