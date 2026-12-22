"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";

const photos = [
  { name: "rust-kurta", position: "81%" },
  { name: "ivory-dupatta", position: "79%" },
  { name: "seated-red", position: "83%" },
  { name: "black-saree", position: "84%" },
  { name: "blush-dress", position: "79%" },
  { name: "rust-brown-smile", position: "81%" },
  { name: "lemon-yellow", position: "80%" },
];

const snowflakes = [
  { left: 5, top: 18, size: 14, duration: 12, delay: -7 },
  { left: 12, top: 58, size: 21, duration: 16, delay: -10 },
  { left: 20, top: 33, size: 10, duration: 10, delay: -4 },
  { left: 29, top: 21, size: 17, duration: 14, delay: -8 },
  { left: 36, top: 66, size: 11, duration: 12, delay: -3 },
  { left: 43, top: 44, size: 16, duration: 13, delay: -11 },
  { left: 50, top: 24, size: 12, duration: 11, delay: -5 },
  { left: 58, top: 60, size: 20, duration: 16, delay: -8 },
  { left: 68, top: 76, size: 12, duration: 13, delay: -9 },
  { left: 86, top: 65, size: 17, duration: 15, delay: -6 },
  { left: 92, top: 22, size: 12, duration: 11, delay: -4 },
  { left: 97, top: 46, size: 16, duration: 14, delay: -12 },
];

export function HomeEditorialHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setTimeout(() => {
      setCurrent((index) => (index + 1) % photos.length);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [current]);

  return (
    <section aria-labelledby="home-editorial-heading" className="relative isolate flex min-h-lvh flex-col overflow-hidden bg-[#f6e7d5] pt-[var(--home-header-height,89px)] md:min-h-svh md:pt-[var(--home-header-height,101px)]">
      <div className="pointer-events-none absolute inset-0">
        {photos.map(({ name, position }, index) => (
          <Image
            key={name}
            src={`/images/home-wallpaper-${name}-hd.webp`}
            alt=""
            fill
            preload={index === 0}
            style={{ objectPosition: `${position} 20%` }}
            className={`object-cover contrast-[1.04] transition-opacity md:contrast-100 duration-700 motion-reduce:transition-none ${index === current ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#281713]/95 via-transparent via-47% to-transparent md:bg-linear-to-r md:from-[#f6e7d5]/85 md:via-[#f6e7d5]/35 md:via-45% md:to-transparent" />
        <div aria-hidden="true" className="absolute inset-0 hidden md:block bg-[radial-gradient(ellipse_at_12%_12%,#ffd48c45,transparent_45%),radial-gradient(ellipse_at_90%_92%,#9e24432e,transparent_42%)]" />
        <div aria-hidden="true" className="absolute inset-0">
          {snowflakes.map(({ left, top, size, duration, delay }) => (
            <span
              key={left}
              className="year-end-flake text-[length:calc(var(--flake-size)*0.55)] drop-shadow-[0_1px_2px_#45291c] md:text-[length:var(--flake-size)]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                "--flake-size": `${size}px`,
                animationDuration: `${duration}s`,
                animationDelay: `${delay}s`,
              } as CSSProperties}
            >
              &#10052;&#65038;
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[var(--home-header-height,89px)] bg-linear-to-b from-[#f6e7d5] via-[#f6e7d5]/45 to-transparent md:hidden" />
      </div>

      <div className="relative mt-auto px-5 pb-[calc(5rem+100lvh-100svh)] pt-24 text-left text-white md:px-[7vw] md:pb-[clamp(4rem,12vh,8rem)] md:pt-14 md:text-[#382724]">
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
