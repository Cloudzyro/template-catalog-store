import { formatPrice } from "@/lib/format";

export default function PriceTag({ price, was, size = "sm" }: { price: number; was?: number | null; size?: "sm" | "lg" }) {
  return (
    <span className={`tag ${size === "lg" ? "text-[22px] px-[10px] py-[4px]" : "text-[14px]"}`}>
      <span>{formatPrice(price)}</span>
      {was ? (
        <s className={size === "lg" ? "text-[14px]" : "text-[12px]"}>
          <span className="sr-only">was </span>
          {formatPrice(was)}
        </s>
      ) : null}
    </span>
  );
}
