import Image from "next/image";
import { reviews } from "@/data/reviews";
import { StarIcon } from "./icons";
import type { Review } from "@/data/reviews";

type PhotoReview = Review & { photo: string };

function ReviewCard({ review }: { review: PhotoReview }) {
  return (
    <div className="flex w-80 shrink-0 flex-col gap-3 overflow-hidden rounded-md border border-ink/10 bg-white shadow-sm">
      <div className="relative aspect-[2/3] w-full bg-lavender">
        <Image
          src={review.photo}
          alt={`${review.name} wearing DZANE`}
          fill
          quality={90}
          sizes="320px"
          className={review.kind === "studio-story" ? "object-cover object-[50%_20%]" : "object-cover object-top"}
        />
      </div>
      <div className="flex flex-col gap-3 px-5 pb-5 pt-1 first:pt-5">
        <div>
          <p className="text-sm font-semibold text-ink">{review.name}</p>
          {review.location && <p className="text-xs text-ink/50">{review.location}</p>}
        </div>
        {review.rating !== undefined && <div className="flex items-center gap-0.5 text-gold">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon
              key={i}
              className={`h-3.5 w-3.5 ${i < (review.rating ?? 0) ? "text-gold" : "text-ink/15"}`}
            />
          ))}
        </div>}
        <p className="text-sm leading-relaxed text-ink/70">
          {review.kind === "studio-story" ? review.comment : <> &ldquo;{review.comment}&rdquo;</>}
        </p>
        <p className="text-[11px] font-medium uppercase tracking-wide text-ink/40">
          {review.kind === "studio-story" ? "DZANE Customer Story" : "Verified Purchase"} &middot; {review.product}
        </p>
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  const photoReviews = reviews.filter(
    (review): review is PhotoReview => Boolean(review.photo?.trim()),
  );
  const track = [...photoReviews, ...photoReviews];

  return (
    <section
      className="border-t border-ink/10 bg-lavender/40 py-14"
      aria-labelledby="customer-reviews"
    >
      <h2
        id="customer-reviews"
        className="px-6 text-center font-serif text-3xl text-ink"
      >
        Loved by Our Customers
      </h2>
      <p className="mx-auto mt-2 max-w-md px-6 text-center text-sm text-ink/60">
        Customer stories and reviews from women who&apos;ve worn DZANE.
      </p>

      <div className="mt-10 overflow-hidden">
        <div className="animate-marquee flex w-max gap-5 px-6">
          {track.map((review, i) => (
            <ReviewCard key={`${review.name}-${i}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
