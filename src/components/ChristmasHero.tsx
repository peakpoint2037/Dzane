import Image from "next/image";
import Link from "next/link";
import { collectionNames } from "@/data/categories";
import verandaPortrait from "../../public/images/year-end-veranda.webp";
import salePhoto from "../../public/images/christmas-service-portrait.webp";
import { isChristmasSaleActive, saleName } from "@/data/saleSkus";
import { whatsappContacts } from "@/data/contacts";

const snowflakes = [[4,15,14], [11,62,10], [17,36,19], [26,74,13], [34,19,9], [42,87,10], [53,48,14], [61,15,9], [73,86,16], [81,54,12], [90,24,19], [95,70,10]];

export default function ChristmasHero() {
  return (
    <div className="mx-auto max-w-[100rem]">
      <section aria-labelledby="season-heading" className="year-end-hero relative isolate flex flex-col overflow-hidden bg-linear-to-br from-[#fff8ec] to-[#f8ebd7] text-ink md:grid md:grid-cols-[0.8fr_1.2fr]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          {snowflakes.map(([left, top, size], index) => (
            <span
              key={left}
              className="year-end-flake"
              style={{ left: `${left}%`, top: `${top}%`, fontSize: size, animationDelay: `-${index * 0.79}s`, animationDuration: `${8 + (index % 5)}s` }}
            >
              {index % 2 === 0 ? "\u2744\uFE0E" : "\u2745\uFE0E"}
            </span>
          ))}
        </div>
        <div className="relative min-h-[19rem] flex-1 overflow-hidden md:col-start-2 md:row-start-1 md:min-h-[34rem]">
          <Image
            src={verandaPortrait}
            alt="Model in a red kurta and green dupatta beside a lit Christmas tree on a Kerala veranda"
            fill
            preload
            sizes="(min-width: 1600px) 960px, (min-width: 768px) 60vw, 100vw"
            className="year-end-photo object-cover object-[center_48%] md:object-[center_46%]"
          />
        </div>
        <div className="year-end-copy relative z-20 px-6 pb-6 pt-3 text-center sm:px-10 md:col-start-1 md:row-start-1 md:self-center md:py-12 md:text-left lg:pl-[12%]">
          <h1 id="season-heading" className="font-serif text-[calc(clamp(1.15rem,7vw,2.5rem)+2px)] whitespace-nowrap md:text-balance md:whitespace-normal font-medium leading-[0.96] tracking-tight text-[#6f1428] md:text-[clamp(3.3rem,6.1vw,6.25rem)]">
            {collectionNames.christmas}
          </h1>
          <p className="mx-auto mt-5 max-w-xs text-balance md:mt-3 text-sm leading-relaxed sm:max-w-md sm:text-base md:mx-0">
            Explore festive sarees and fabrics for Christmas gatherings and New Year celebrations.
          </p>
          <Link
            href="/shop/christmas-edit"
            className="mt-4 inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 md:w-auto rounded-full bg-[var(--cherry)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-white hover:brightness-110"
          >
            Explore the Collection <span aria-hidden="true">&rarr;</span>
          </Link>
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
        <div className="relative aspect-[5/4] md:aspect-auto md:min-h-96">
          <Image src={salePhoto} alt="Model wearing an ivory embroidered dupatta on a Kerala veranda" fill sizes="(min-width: 768px) 53vw, 100vw" className="object-cover object-[center_55%] md:object-[center_57%]" />
        </div>
        <div className="px-5 py-7 text-center sm:px-12 md:py-10 md:text-left lg:px-[12%] lg:py-16">
          <h2 id="christmas-sale-heading" className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
            {saleName}
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink/80 md:mx-0">Browse current offers and order through WhatsApp.</p>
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
