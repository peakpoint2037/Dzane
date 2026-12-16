import Image from "next/image";
import Link from "next/link";
import { collectionNames } from "@/data/categories";
import sleighIllustration from "../../public/images/year-end-santa-sleigh.webp";
import saleModel from "../../public/images/season-sale-model-cutout.webp";
import salePhoto from "../../public/images/christmas-gift-editorial.webp";
import { isChristmasSaleActive, saleName } from "@/data/saleSkus";
import { whatsappContacts } from "@/data/contacts";

const snowflakes = [[4,15,14], [11,62,10], [17,36,19], [26,74,13], [34,19,9], [42,87,10], [53,48,14], [61,15,9], [73,86,16], [81,54,12], [90,24,19], [95,70,10]];

export default function ChristmasHero() {
  return (
    <div className="mx-auto max-w-[90rem] md:px-7 md:pt-7">
      <section aria-labelledby="season-heading" className="year-end-hero relative isolate flex flex-col overflow-hidden text-white md:grid md:grid-cols-[0.9fr_1.1fr] md:rounded-xl">
        <input id="pause-holiday-motion" type="checkbox" className="peer sr-only" />
        <label htmlFor="pause-holiday-motion" className="absolute bottom-2 left-2 z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/15 text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-checked:[&>span:first-child]:hidden peer-checked:[&>span:nth-child(2)]:block motion-reduce:hidden">
          <span aria-hidden="true">&#x2161;</span>
          <span aria-hidden="true" className="hidden">&#x25B8;</span>
          <span className="sr-only">Pause holiday animations</span>
        </label>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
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
        <div className="relative z-10 px-5 pb-3 pt-6 text-center sm:px-10 md:self-center md:py-16 md:text-left">
          <h1 id="season-heading" className="font-serif text-balance text-[clamp(2rem,9vw,2.5rem)] leading-none tracking-tight sm:text-5xl lg:text-6xl">
            {collectionNames.christmas}
          </h1>
          <p className="mx-auto mt-3 max-w-xs text-balance text-sm leading-relaxed sm:max-w-md sm:text-base md:mx-0">
            Explore festive sarees and fabrics for Christmas gatherings and New Year celebrations.
          </p>
          <Link
            href="/shop/christmas-edit"
            className="mt-4 inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 md:w-auto rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--cherry)] hover:bg-lavender"
          >
            Explore the Collection <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="year-end-portrait relative min-h-52 flex-1 overflow-hidden md:min-h-[29rem]">
          <Image
            src={saleModel}
            alt="Ivory outfit with an embroidered dupatta"
            fill
            preload
            sizes="(min-width: 768px) 55vw, 100vw"
            className="h-[185%]! max-w-none object-contain object-top [mask-image:linear-gradient(to_bottom,black_38%,transparent_54%)]"
          />
          <Image
            src={sleighIllustration}
            alt=""
            sizes="(min-width: 768px) 185px, 115px"
            className="year-end-sleigh pointer-events-none absolute left-full top-[12%] w-[7.2rem] md:top-[20%] md:w-[11.5rem]"
          />
        </div>
        <a
          href="#collection"
          className="relative z-10 mx-auto inline-flex min-h-14 items-center gap-2 px-3 pb-1 text-center text-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline-2 md:hidden"
        >
          Scroll for regular collections <span aria-hidden="true">&darr;</span>
        </a>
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
