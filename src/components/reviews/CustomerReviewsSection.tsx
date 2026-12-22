"use client";

import Link from "next/link";
import { useState } from "react";

interface CustomerReview {
  id: string;
  quote: string;
  author: string;
  rating: number;
}

const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    quote:
      "\"Bought our M18 drill kits and also got two older saws overhauled at their workshop. Honest pricing and 48-hour turnaround!\"",
    author: "- JASON S.",
    rating: 5,
  },
  {
    id: "rev-2",
    quote:
      "\"Price was fantastic, ordering easy, and our torque wrench calibration certificate arrived right on schedule. Best sales & service team!\"",
    author: "- MARK K.",
    rating: 5,
  },
  {
    id: "rev-3",
    quote:
      "\"Faza Tools had the exact cordless framing kit in stock and delivered right on schedule. Great support team!\"",
    author: "- RAHUL V.",
    rating: 5,
  },
  {
    id: "rev-4",
    quote:
      "\"Best pricing on genuine Milwaukee and DEWALT tools. Packaging was solid and everything arrived ready for the jobsite.\"",
    author: "- ARJUN M.",
    rating: 5,
  },
];

function GoldStar({ fill = "full" }: { fill?: "full" | "partial" }) {
  if (fill === "partial") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <defs>
          <linearGradient id="partialStar">
            <stop offset="70%" stopColor="#fbbc04" />
            <stop offset="70%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <path
          d="M12 2.5L14.9 8.5L21.5 9.4L16.7 14L17.9 20.5L12 17.4L6.1 20.5L7.3 14L2.5 9.4L9.1 8.5L12 2.5Z"
          fill="url(#partialStar)"
          stroke="#fbbc04"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="#fbbc04" className="h-6 w-6" aria-hidden="true">
      <path d="M12 2.5L14.9 8.5L21.5 9.4L16.7 14L17.9 20.5L12 17.4L6.1 20.5L7.3 14L2.5 9.4L9.1 8.5L12 2.5Z" />
    </svg>
  );
}

function SmallGoldStar() {
  return (
    <svg viewBox="0 0 20 20" fill="#fbbc04" className="h-4 w-4" aria-hidden="true">
      <path d="M10 2L12.4 7L17.9 7.8L13.9 11.7L14.9 17.1L10 14.5L5.1 17.1L6.1 11.7L2.1 7.8L7.6 7L10 2Z" />
    </svg>
  );
}

export function CustomerReviewsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) =>
      (prev - 1 + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length
    );
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % CUSTOMER_REVIEWS.length);
  };

  const visibleReviews = [
    CUSTOMER_REVIEWS[startIndex],
    CUSTOMER_REVIEWS[(startIndex + 1) % CUSTOMER_REVIEWS.length],
  ];

  return (
    <section
      aria-label="Customer Reviews"
      className="w-full bg-[#1e1e1e] py-8 text-white"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[310px_1fr] xl:grid-cols-[340px_1fr]">
          {/* Left Google Rating Summary */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="font-heading text-[20px] lg:text-[25px] leading-[33px] font-bold uppercase tracking-[0.015em] text-white">
              SHOP &amp; SERVICE WITH CONFIDENCE AT FAZA TOOLS
            </h2>

            <div className="mt-2 flex items-center gap-3">
              <span className="font-heading text-[60px] font-bold leading-[50px] text-white">
                4.7
              </span>
              <div className="flex items-center gap-1" aria-label="4.7 out of 5 stars">
                <GoldStar />
                <GoldStar />
                <GoldStar />
                <GoldStar />
                <GoldStar fill="partial" />
              </div>
            </div>

            <div className="mt-1 text-[24px] font-semibold leading-tight tracking-tight text-white">
              Google
            </div>
            <div className="text-[13px] font-medium text-white/85">
              Customer Review Rating
            </div>

            <Link
              href="/reviews"
              className="font-heading mt-4 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#d50019] px-5 py-2 text-[14px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#b50015]"
            >
              <span>SEE ALL REVIEWS</span>
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#d50019]">
                <svg viewBox="0 0 12 12" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
                  <path
                    d="M2.5 6H9.5M6.8 3.2L9.6 6L6.8 8.8"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>

          {/* Right Carousel */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="inline-flex h-9 w-7 shrink-0 items-center justify-center text-[#d50019] transition-transform hover:scale-110"
            >
              <svg viewBox="0 0 14 24" fill="none" className="h-5 w-3.5" aria-hidden="true">
                <path
                  d="M11 2L2 12L11 22"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="mobile-rail reviews-grid grid min-w-0 flex-1 grid-cols-1 gap-4 md:grid-cols-2">
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex min-h-[196px] max-lg:px-3 flex-col justify-between rounded-[8px] border border-white/55 bg-[#222222] px-6 py-5"
                >
                  <p className="lg:mt-6 text-[17px] font-medium leading-5 text-white">
                    {review.quote}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <span className="font-heading text-[15px] font-extrabold uppercase tracking-[0.02em] text-white">
                      {review.author}
                    </span>

                    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <SmallGoldStar key={idx} />
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="inline-flex h-9 w-7 shrink-0 items-center justify-center text-[#d50019] transition-transform hover:scale-110"
            >
              <svg viewBox="0 0 14 24" fill="none" className="h-5 w-3.5" aria-hidden="true">
                <path
                  d="M3 2L12 12L3 22"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
