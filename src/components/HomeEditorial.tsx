"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const photos = [
  { name: "ivory-dupatta", position: "79%" },
  { name: "seated-red", position: "83%" },
  { name: "rust-kurta", position: "81%" },
  { name: "black-saree", position: "84%" },
  { name: "blush-dress", position: "79%" },
  { name: "crimson-churidar", position: "71%" },
];

export function HomeEditorialHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setTimeout(() => {
      setCurrent((index) => (index + 1) % photos.length);
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [current]);

  return (
    <section aria-labelledby="home-editorial-heading" className="year-end-hero relative isolate flex flex-col overflow-hidden bg-[#f6e7d5]" style={{ minHeight: "100svh" }}>
      <div className="pointer-events-none absolute inset-0">
        {photos.map(({ name, position }, index) => (
          <Image
            key={name}
            src={`/images/home-wallpaper-${name}.webp`}
            alt=""
            fill
            preload={index === 0}
            quality={90}
            sizes="(width < 48rem) min(1672px, max(100vw, 177.7svh)), 100vw"
            style={{ objectPosition: `${position} 20%` }}
            className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${index === current ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#281713]/95 via-[#281713]/10 via-55% to-transparent md:bg-linear-to-r md:from-[#f6e7d5]/85 md:via-[#f6e7d5]/35 md:via-45% md:to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(var(--home-header-height,89px)+1.5rem)] bg-linear-to-b from-[#f6e7d5] via-[#f6e7d5]/70 to-transparent md:hidden" />
      </div>

      <div className="relative mt-auto px-5 pb-20 pt-24 text-left text-white md:px-[7vw] md:pb-[clamp(4rem,12vh,8rem)] md:pt-14 md:text-[#382724]">
        <h1 id="home-editorial-heading" className="max-w-[13ch] font-serif text-[clamp(2.5rem,10vw,3.75rem)] leading-[0.98] tracking-tight text-[#fff8ef] md:max-w-[12ch] md:text-[clamp(3.75rem,6.2vw,7rem)] md:text-[#6f1428]">
          A Little Festive Magic
        </h1>
        <p className="mt-3 max-w-[32ch] text-sm leading-relaxed md:mt-5 md:text-[clamp(1rem,1.3vw,1.25rem)]">
          Festive sarees, ready-to-wear favourites and fabrics to make your own.
        </p>
        <Link href="/shop/christmas-edit" className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--cherry)] px-6 text-sm font-semibold text-white hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[var(--cherry)] focus-visible:ring-offset-2 md:mt-6">
          Shop Year-End Favourites <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
