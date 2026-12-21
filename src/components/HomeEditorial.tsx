"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const photos = [
  { name: "red-floral", position: "86%" },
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
    <section aria-labelledby="home-editorial-heading" className="year-end-hero flex flex-col bg-[#f6e7d5]" style={{ minHeight: "100svh" }}>
      <div className="relative flex flex-1 flex-col md:justify-center">
        <div className="relative -mt-[var(--home-header-height,89px)] min-h-[calc(16rem+var(--home-header-height,89px))] flex-1 overflow-hidden md:absolute md:inset-x-0 md:bottom-0 md:top-[calc(-1*var(--home-header-height,101px))] md:mt-0">
          {photos.map(({ name, position }, index) => (
            <Image
              key={name}
              src={`/images/home-wallpaper-${name}.webp`}
              alt=""
              fill
              preload={index === 0}
              sizes="100vw"
              style={{ objectPosition: `${position} 20%` }}
              className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${index === current ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-r from-[#f6e7d5]/80 via-[#f6e7d5]/15 to-transparent md:block" />
        </div>

        <div className="relative px-5 pb-5 pt-5 text-center text-[#382724] md:px-[8vw] md:pb-20 md:pt-10 md:text-left">
          <h1 id="home-editorial-heading" className="font-serif text-[clamp(2rem,5vw,5.5rem)] leading-[1.05] text-[#6f1428] md:max-w-[10ch]">
            Dress for the occasion
          </h1>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed md:mx-0 md:mt-5 md:text-base">
            Festive sarees, ready-to-wear favourites and fabrics to make your own.
          </p>
          <Link href="/shop/christmas-edit" className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--cherry)] px-6 text-sm font-semibold text-white hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[var(--cherry)] focus-visible:ring-offset-2 md:mt-6">
            Shop Year-End Favourites <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
