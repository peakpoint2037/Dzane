import Image from "next/image";
import Link from "next/link";
import studioPhoto from "../../public/images/hero-shop.webp";

export default function StudioIntro() {
  return (
    <section aria-labelledby="studio-intro-heading" className="mx-auto max-w-[90rem] px-4 pt-4 sm:px-7 sm:pt-7">
      <div className="grid overflow-hidden rounded-xl border border-[#e8d4c0] bg-[#fff8ed] md:grid-cols-[1fr_1.06fr]">
        <div className="flex flex-col justify-center px-6 py-9 sm:px-10 lg:px-[12%] lg:py-14">
          <p className="font-serif text-lg font-semibold text-[#511228] sm:text-xl">DZANE Stitching Studio</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#78253d]">Premium Ladies Wear</p>
          <h1 id="studio-intro-heading" className="mt-5 font-serif text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.99] tracking-tight text-[#4d1327]">
            Tailored Grace,<br /> Timeless Fit
          </h1>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="/custom-stitching" className="rounded-full bg-[#741c35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#8f2a46]">
              Explore Custom Stitching <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link href="/shop/readymade-wear" className="py-2 text-sm font-semibold text-[#681c35] underline underline-offset-4 hover:text-[#a03151]">
              Shop Premium Ladies Wear
            </Link>
          </div>
        </div>
        <div className="relative aspect-[16/10] bg-[#e9c9bf] md:aspect-auto">
          <Image
            src={studioPhoto}
            alt="Inside the DZANE stitching studio"
            fill
            preload
            sizes="(min-width: 768px) 52vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
