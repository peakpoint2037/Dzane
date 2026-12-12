import Image from "next/image";
import Link from "next/link";
import christmasPhoto from "../../public/images/christmas-velvet-gifts.webp";
import salePhoto from "../../public/images/christmas-gift-editorial.webp";
import { christmasDiscount } from "@/data/saleSkus";
import { whatsappContacts } from "@/data/contacts";

export default function ChristmasHero() {
  return (
    <div className="mx-auto max-w-[90rem] px-4 pt-4 sm:px-7 sm:pt-7">
      <section
        aria-labelledby="christmas-heading"
        className="christmas-hero relative isolate overflow-hidden rounded-xl bg-[#360913] text-[#fff6e6]"
      >
        <div className="christmas-hero-photo relative aspect-[16/9] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:w-[73%] md:aspect-auto">
          <Image
            src={christmasPhoto}
            alt="Wrapped Christmas gifts with burgundy velvet ribbons"
            fill
            preload
            sizes="(min-width: 768px) 73vw, 100vw"
            className="object-cover object-[70%_center]"
          />
        </div>
        <div className="relative px-6 pb-9 pt-1 sm:px-10 md:flex md:min-h-[27rem] md:items-center md:py-14 lg:px-[7%]">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#e5c48f]">Christmas at DZANE</p>
            <h1 id="christmas-heading" className="font-serif text-[clamp(2.7rem,6vw,5.7rem)] leading-[0.98] tracking-tight">
              Make it a Christmas <em className="block font-normal text-[#e8c690]">to remember.</em>
            </h1>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#fff6e6]/90 sm:text-base">
              Festive sarees, beautiful fabrics and thoughtful gifts for the people you love.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-2 text-[#e9bd76]">
              <span aria-hidden="true">&#10022;</span>
              <span className="christmas-caption font-serif text-xl font-semibold italic sm:text-2xl">
                Tailored Grace, Timeless Fit
              </span>
              <span aria-hidden="true">&#10022;</span>
            </p>
            <Link href="#collection" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#9b243d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#ac3350]">
              Discover the collection <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ChristmasSaleBanner() {
  return (
    <section aria-labelledby="christmas-sale-heading" className="bg-[#5c1023] text-[#fff6e6]">
      <div className="mx-auto grid max-w-[90rem] md:grid-cols-[1.05fr_0.95fr]">
        <div className="relative aspect-[2/1] md:aspect-auto">
          <Image src={salePhoto} alt="" fill sizes="(min-width: 768px) 53vw, 100vw" className="object-cover object-right" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#5c1023]/40 to-transparent md:bg-linear-to-l" />
        </div>
        <div className="px-6 py-10 sm:px-12 lg:px-[12%] lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e8c690]">Christmas Sweet Deals</p>
          <h2 id="christmas-sale-heading" className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
            Holiday dressing, <em className="block font-normal text-[#e8c690]">{christmasDiscount}% off.</em>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#fff6e6]/90">Save on in-stock styles and order through WhatsApp.</p>
          <Link href="/shop/sale" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#9b243d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#ac3350]">
            Shop the sale <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ChristmasGiftHelp() {
  const message = encodeURIComponent("Hi DZANE! Can you help me choose a Christmas gift?");
  return (
    <section aria-labelledby="christmas-help-heading" className="bg-[#5c1023] px-6 py-11 text-center text-[#fff6e6] sm:py-14">
      <h2 id="christmas-help-heading" className="font-serif text-3xl sm:text-4xl">Find a gift that feels like them</h2>
      <p className="mt-3 text-sm text-[#fff6e6]/90">We?ll help you choose a style, fabric, or fit.</p>
      <a
        href={`https://wa.me/${whatsappContacts[0].phone}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block rounded-full bg-[#f2dbb6] px-6 py-3 text-sm font-semibold text-[#531123] hover:bg-[#fff0d5]"
      >
        Ask DZANE on WhatsApp
      </a>
    </section>
  );
}
