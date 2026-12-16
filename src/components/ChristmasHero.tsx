import Image from "next/image";
import Link from "next/link";
import servicePortrait from "../../public/images/christmas-service-portrait.webp";
import salePhoto from "../../public/images/christmas-gift-editorial.webp";
import { christmasDiscount, isChristmasSaleActive } from "@/data/saleSkus";
import { whatsappContacts } from "@/data/contacts";

export default function ChristmasHero() {
  return (
    <div className="mx-auto max-w-[90rem] md:px-7 md:pt-7">
      <section
        aria-labelledby="christmas-heading"
        className="christmas-hero relative isolate overflow-hidden bg-[#911331] md:rounded-xl text-[#ffffff]"
      >
        <div className="relative aspect-[6/5] max-h-[23rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_53%,transparent)] md:absolute md:max-h-none md:inset-y-0 md:right-0 md:w-[67%] md:aspect-auto md:[mask-image:linear-gradient(to_right,transparent,black_54%)]">
          <Image
            src={servicePortrait}
            alt="Ivory outfit with an embroidered dupatta"
            fill
            preload
            sizes="(min-width: 1440px) 950px, (min-width: 768px) 67vw, 100vw"
            className="object-cover object-[center_64%]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#dc9f49]/30 mix-blend-multiply" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#d53754]/35 via-transparent to-[#ed5267]/20" />
        </div>
        <div className="relative -mt-10 px-5 pb-8 text-center sm:px-10 md:mt-0 md:flex md:text-left md:min-h-[27rem] md:items-center md:py-14 lg:px-[7%]">
          <div className="mx-auto max-w-xl md:mx-0 md:w-[55%]">
            <h1 id="christmas-heading" className="font-serif text-balance text-[clamp(2.1rem,9vw,3.5rem)] leading-[1.02] tracking-tight md:text-[clamp(2.7rem,5.1vw,4.6rem)]">
              Make your Christmas look <em className="font-normal text-[#ffd9e1]">your own.</em>
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#ffffff]/90 sm:text-base md:mx-0">
              Choose a festive fabric you love and let us stitch it to your fit. Explore ready-to-wear favourites for your celebrations and elegant sarees for Christmas Day.
            </p>
            <p className="mt-4 flex items-center justify-center gap-2 text-[#ffd9e1] md:mt-5 md:justify-start">
              <span aria-hidden="true">&#10022;</span>
              <span className="christmas-caption font-serif text-[clamp(1.02rem,4.6vw,1.25rem)] font-semibold italic sm:text-2xl">
                Tailored Grace, Timeless Fit
              </span>
              <span aria-hidden="true">&#10022;</span>
            </p>
            <Link href="/shop/christmas-edit" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-full bg-[#ffffff] px-5 py-3 text-sm font-semibold text-[#84102f] hover:bg-[#fff0f3] md:mt-6 md:w-auto md:bg-[#a61237] md:text-white md:hover:bg-[#84102f]">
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
    <section aria-labelledby="christmas-sale-heading" className="mx-3 overflow-hidden rounded-2xl bg-[#a61237] text-[#ffffff] sm:mx-7 md:mx-0 md:rounded-none">
      <div className="mx-auto grid max-w-[90rem] md:grid-cols-[1.05fr_0.95fr]">
        <div className="relative aspect-[5/3] md:aspect-auto">
          <Image src={salePhoto} alt="" fill sizes="(min-width: 768px) 53vw, 100vw" className="object-cover object-right" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#a61237]/40 to-transparent md:bg-linear-to-l" />
        </div>
        <div className="px-5 py-7 text-center sm:px-12 md:py-10 md:text-left lg:px-[12%] lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd9e1]">Christmas Sweet Deals</p>
          <h2 id="christmas-sale-heading" className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
            Holiday dressing, <em className="block font-normal text-[#ffd9e1]">{christmasDiscount}% off.</em>
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#ffffff]/90 md:mx-0">Save on selected sarees and order through WhatsApp.</p>
          <Link href="/shop/sale" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#a61237] px-5 py-3 text-sm font-semibold text-white hover:bg-[#84102f]">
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
    <section aria-labelledby="christmas-help-heading" className="bg-[#a61237] px-6 py-11 text-center text-[#ffffff] sm:py-14">
      <h2 id="christmas-help-heading" className="font-serif text-3xl sm:text-4xl">Find a gift that feels like them</h2>
      <p className="mt-3 text-sm text-[#ffffff]/90">We can help you choose a style, fabric, or fit.</p>
      <a
        href={`https://wa.me/${whatsappContacts[0].phone}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block rounded-full bg-[#ffffff] px-6 py-3 text-sm font-semibold text-[#84102f] hover:bg-[#fff0f3]"
      >
        Ask DZANE on WhatsApp
      </a>
    </section>
  );
}
