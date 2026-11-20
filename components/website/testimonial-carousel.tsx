"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

type Testimonial = {
  id: string;
  customerName: string;
  customerRole: string | null;
  companyName: string | null;
  message: string;
  rating: number | null;
  photoUrl: string | null;
};

function ReviewCard({
  testimonial,
  active = false,
}: {
  testimonial: Testimonial;
  active?: boolean;
}) {
  const rating = Math.min(5, Math.max(0, testimonial.rating ?? 5));
  const customerDetails = [
    testimonial.customerRole,
    testimonial.companyName,
  ]
    .filter(Boolean)
    .join(" • ");

  return (
    <article
      className={`flex flex-col rounded-[28px] border border-slate-700 bg-slate-800 p-6 shadow-xl shadow-black/10 sm:p-8 ${
        active ? "min-h-[390px] sm:min-h-[450px]" : "min-h-[330px]"
      }`}
    >
      <div className="flex items-center justify-between">
        <div
          role="img"
          aria-label={`${rating} out of 5 stars`}
          className="flex gap-1 text-blue-400"
        >
          {Array.from({ length: rating }, (_, index) => (
            <Star key={index} size={17} fill="currentColor" aria-hidden="true" />
          ))}
        </div>
        <span
          aria-hidden="true"
          className="text-5xl font-black leading-none text-blue-300/70"
        >
          “
        </span>
      </div>

      <p
        className={`mt-5 text-slate-100 ${
          active
            ? "text-lg leading-8 sm:text-xl"
            : "line-clamp-4 text-base leading-7"
        }`}
      >
        “{testimonial.message}”
      </p>

      <div className="mt-auto flex items-center gap-4 border-t border-slate-700 pt-6">
        {testimonial.photoUrl ? (
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-slate-700">
            <Image
              src={testimonial.photoUrl}
              alt=""
              fill
              sizes="56px"
              unoptimized
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 font-extrabold text-white">
            {testimonial.customerName.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="truncate font-extrabold text-white">
            {testimonial.customerName}
          </h3>
          <p className="mt-1 truncate text-sm text-slate-400">
            {customerDetails || "Customer"}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const count = testimonials.length;
  const previousIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  useEffect(() => {
    if (count < 2 || isHovered || isFocused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % count);
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, [count, isFocused, isHovered]);

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + count) % count);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % count);
  }

  return (
    <div
      aria-label="Customer reviews"
      aria-roledescription="carousel"
      className="relative mx-auto mt-12 max-w-[1480px] px-10 sm:px-14"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsFocused(false);
        }
      }}
    >
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Show previous review"
            className="absolute left-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-white transition hover:border-blue-400 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Show next review"
            className="absolute right-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-white transition hover:border-blue-400 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-10">
        {count > 1 && (
          <div
            aria-hidden="true"
            className="hidden -rotate-3 opacity-35 transition-opacity duration-300 md:block"
          >
            <ReviewCard testimonial={testimonials[previousIndex]} />
          </div>
        )}

        <div
          aria-live={isHovered || isFocused ? "polite" : "off"}
          aria-atomic="true"
          className="testimonial-review-enter"
          key={testimonials[activeIndex].id}
        >
          <ReviewCard
            testimonial={testimonials[activeIndex]}
            active
          />
        </div>

        {count > 1 && (
          <div
            aria-hidden="true"
            className="hidden rotate-3 opacity-35 transition-opacity duration-300 md:block"
          >
            <ReviewCard testimonial={testimonials[nextIndex]} />
          </div>
        )}
      </div>

      {count > 1 && (
        <div className="mt-10 flex justify-center gap-3">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show review ${index + 1} of ${count}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-3 rounded-full transition-all ${
                index === activeIndex
                  ? "w-9 bg-blue-500"
                  : "w-3 bg-blue-500/40 hover:bg-blue-400"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
