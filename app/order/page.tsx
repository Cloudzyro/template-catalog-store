import type { Metadata } from "next";
import OrderForm from "@/components/OrderForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Order request",
  description: `Send your cart to ${site.name} for pickup at the counter or delivery in town.`,
  robots: { index: false },
};

export default function OrderPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6">
      <h1 className="text-[32px] leading-[1.15] font-medium tracking-[-0.02em]">Order request</h1>
      <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.6] text-ink-2">
        Send us your cart and we&apos;ll confirm stock and a pickup time by email. You pay at the counter when you collect, or
        when it&apos;s delivered.
      </p>
      <OrderForm />
    </div>
  );
}
