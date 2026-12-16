import Image from "next/image";
import Link from "next/link";
import saleModel from "../../public/images/season-sale-model-cutout.webp";
import salePhoto from "../../public/images/christmas-gift-editorial.webp";
import { christmasDiscount, christmasSaleDescription, isChristmasSaleActive, seasonSaleName } from "@/data/saleSkus";
import { whatsappContacts } from "@/data/contacts";

export default function ChristmasHero() {
  return (
    <div className="mx-auto max-w-[90rem] md:px-7 md:pt-7">
      <section aria-labelledby="season-heading" className="grid overflow-hidden bg-cream text-ink md:grid-cols-[0.9fr_1.1fr] md:rounded-xl">
        <div className="px-5 pb-4 pt-6 text-center sm:px-10 md:self-center md:py-16 md:text-left">
          <h1 id="season-heading" className="font-serif text-balance text-[clamp(2rem,9vw,2.5rem)] leading-none tracking-tight sm:text-5xl lg:text-6xl">
            {isChristmasSaleActive ? seasonSaleName : "Find Your Next Favourite"}
          </h1>
          <p className="mx-auto mt-3 max-w-xs text-balance text-sm leading-relaxed sm:max-w-md sm:text-base md:mx-0">
            {isChristmasSaleActive ? `Christmas and New Year offers. ${christmasSaleDescription}` : "Explore sarees, ready-to-wear and fabrics for custom stitching."}
          </p>
          <Link
            href={isChristmasSaleActive ? "/shop/sale" : "/shop"}
            className="mt-4 inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 md:w-auto rounded-full bg-[var(--cherry)] px-6 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
          >
            {isChristmasSaleActive ? "Shop the Sale" : "Explore the Shop"} <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="relative h-[clamp(13rem,56vw,18rem)] overflow-hidden sm:h-96 md:h-auto md:min-h-[29rem] [mask-image:linear-gradient(to_bottom,black_92%,transparent)]">
          <Image
            src={saleModel}
            alt="Ivory outfit with an embroidered dupatta"
            fill
            preload
            sizes="(min-width: 768px) 55vw, 100vw"
            className="h-[185%]! max-w-none object-contain object-top"
          />
        </div>
      </section>
    </div>
  );
}

export function ChristmasSaleBanner() {
  if (!isChristmasSaleActive) return null;

  return (
    <section aria-labelledby="christmas-sale-heading" className="mx-3 overflow-hidden rounded-2xl bg-[#f8e7eb] text-ink sm:mx-7 md:mx-0 md:rounded-none">
      <div className="mx-auto grid max-w-[90rem] md:grid-cols-[1.05fr_0.95fr]">
        <div className="relative aspect-[5/3] md:aspect-auto">
          <Image src={salePhoto} alt="" fill sizes="(min-width: 768px) 53vw, 100vw" className="object-cover object-right" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[var(--cherry)]/40 to-transparent md:bg-linear-to-l" />
        </div>
        <div className="px-5 py-7 text-center sm:px-12 md:py-10 md:text-left lg:px-[12%] lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">{seasonSaleName}</p>
          <h2 id="christmas-sale-heading" className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
            Selected sarees, <em className="block font-normal text-gold">{christmasDiscount}% off.</em>
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink/80 md:mx-0">Save on selected sarees and order through WhatsApp.</p>
          <Link href="/shop/sale" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[var(--cherry)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--cherry)]">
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
    <section aria-labelledby="christmas-help-heading" className="bg-cream px-6 py-11 text-center text-ink sm:py-14">
      <h2 id="christmas-help-heading" className="font-serif text-3xl sm:text-4xl">Find a gift that feels like them</h2>
      <p className="mt-3 text-sm text-ink/80">We can help you choose a style, fabric, or fit.</p>
      <a
        href={`https://wa.me/${whatsappContacts[0].phone}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block rounded-full bg-[var(--cherry)] px-6 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
      >
        Ask DZANE on WhatsApp
      </a>
    </section>
  );
}
