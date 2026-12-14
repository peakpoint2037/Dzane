import Image from "next/image";
import Link from "next/link";
import christmasPhoto from "../../public/images/christmas-velvet-gifts.webp";
import servicePortrait from "../../public/images/christmas-service-portrait.webp";
import salePhoto from "../../public/images/christmas-gift-editorial.webp";
import { christmasDiscount, isChristmasSaleActive } from "@/data/saleSkus";
import { whatsappContacts } from "@/data/contacts";

export default function ChristmasHero() {
  return (
    <div className="mx-auto max-w-[90rem] px-3 pt-3 sm:px-7 sm:pt-7">
      <section
        aria-labelledby="christmas-heading"
        className="christmas-hero relative isolate overflow-hidden rounded-2xl bg-[#360913] md:rounded-xl text-[#fff6e6]"
      >
        <div className="christmas-hero-photo relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] md:absolute md:inset-y-0 md:right-0 md:w-[73%] md:aspect-auto">
          <Image
            src={christmasPhoto}
            alt="Wrapped Christmas gifts with burgundy velvet ribbons"
            fill
            sizes="(min-width: 768px) 73vw, 100vw"
            className="object-cover object-[82%_center] md:object-[70%_center]"
          />
          <figure className="absolute inset-y-3 left-1/2 z-10 flex w-[52%] -translate-x-1/2 flex-col overflow-hidden rounded-t-[44%] rounded-b-xl border border-[#e8c690]/75 bg-[#3d1020] shadow-2xl md:inset-y-5 md:right-[11%] md:left-auto md:w-[43%] md:translate-x-0">
            <div className="relative min-h-0 flex-1">
              <Image
                src={servicePortrait}
                alt="Ivory outfit with an embroidered dupatta, styled for Christmas service"
                fill
                preload
                sizes="(min-width: 1440px) 450px, (min-width: 768px) 32vw, 52vw"
                className="object-cover object-[center_78%]"
              />
            </div>
            <figcaption className="px-2 py-2 text-center font-serif text-xs italic text-[#f3d4a0] sm:text-sm">
              For Christmas service
            </figcaption>
          </figure>
        </div>
        <div className="relative -mt-1 px-5 pb-7 text-center sm:px-10 md:mt-0 md:flex md:text-left md:min-h-[27rem] md:items-center md:py-14 lg:px-[7%]">
          <div className="max-w-xl md:w-[55%]">
            <h1 id="christmas-heading" className="font-serif text-balance text-[clamp(2.1rem,9vw,3.5rem)] leading-[1.02] tracking-tight md:text-[clamp(2.7rem,5.1vw,4.6rem)]">
              Make your Christmas look <em className="font-normal text-[#e8c690]">your own.</em>
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#fff6e6]/90 sm:text-base md:mx-0">
              Choose a festive fabric you love and let us stitch it to your fit. Explore ready-to-wear favourites for your celebrations and elegant sarees for Christmas Day.
            </p>
            <p className="mt-4 flex items-center justify-center gap-2 text-[#e9bd76] md:mt-5 md:justify-start">
              <span aria-hidden="true">&#10022;</span>
              <span className="christmas-caption font-serif text-[clamp(1.02rem,4.6vw,1.25rem)] font-semibold italic sm:text-2xl">
                Tailored Grace, Timeless Fit
              </span>
              <span aria-hidden="true">&#10022;</span>
            </p>
            <Link href="/shop/christmas-edit" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-full bg-[#f2dbb6] px-5 py-3 text-sm font-semibold text-[#531123] hover:bg-[#fff0d5] md:mt-6 md:w-auto md:bg-[#9b243d] md:text-white md:hover:bg-[#ac3350]">
              Find Your Christmas Look <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ChristmasSaleBanner() {
  if (!isChristmasSaleActive) return null;

  return (
    <section aria-labelledby="christmas-sale-heading" className="mx-3 overflow-hidden rounded-2xl bg-[#5c1023] text-[#fff6e6] sm:mx-7 md:mx-0 md:rounded-none">
      <div className="mx-auto grid max-w-[90rem] md:grid-cols-[1.05fr_0.95fr]">
        <div className="relative aspect-[5/3] md:aspect-auto">
          <Image src={salePhoto} alt="" fill sizes="(min-width: 768px) 53vw, 100vw" className="object-cover object-right" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#5c1023]/40 to-transparent md:bg-linear-to-l" />
        </div>
        <div className="px-5 py-7 text-center sm:px-12 md:py-10 md:text-left lg:px-[12%] lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e8c690]">Christmas Sweet Deals</p>
          <h2 id="christmas-sale-heading" className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
            Holiday dressing, <em className="block font-normal text-[#e8c690]">{christmasDiscount}% off.</em>
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#fff6e6]/90 md:mx-0">Save on selected sarees and order through WhatsApp.</p>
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
      <p className="mt-3 text-sm text-[#fff6e6]/90">We can help you choose a style, fabric, or fit.</p>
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
