import { StarIcon } from "./Icons";

export default function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-[13px] text-ink-2 tnum">
      <StarIcon className="size-[13px] text-ink-2" />
      <span>
        {rating.toFixed(1)}
        <span className="sr-only"> out of 5 stars from</span>
      </span>
      <span className="text-ink-3">({reviews.toLocaleString("en-US")})</span>
    </span>
  );
}
