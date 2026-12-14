import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import { collectionNames } from "@/data/categories";
import StitchingGuide from "@/components/StitchingGuide";
import TailoringWhatsApp from "@/components/TailoringWhatsApp";
import {
  TagIcon,
  ShieldIcon,
  ScissorsIcon,
  NeedleIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { whatsappContacts } from "@/data/contacts";
import { blouseStitchingPrices } from "@/data/stitching";

export const metadata = {
  title: "Custom Stitching | DZANE",
  description:
    "Hand-finished custom stitching from DZANE — choose one of our fabrics, or bring your own and we'll stitch it to your measurements.",
};

const steps = [
  {
    icon: TagIcon,
    title: "Pick a Fabric or Bring Your Own",
    description:
      "Choose a churidar or nighty fabric from our collection, or bring your own fabric — we'll stitch either.",
  },
  {
    icon: ShieldIcon,
    title: "Share Your Measurements",
    description:
      "Send your measurements over WhatsApp, or visit our studio and we'll take them for you.",
  },
  {
    icon: ScissorsIcon,
    title: "We Cut & Stitch by Hand",
    description:
      "Every piece is cut and stitched by hand in our studio — nothing rushed, nothing machine-templated.",
  },
];

const stitchingPrices = [
  { item: "Churidar", price: "₹500 onwards" },
  ...blouseStitchingPrices,
  { item: "Nighty", price: "₹100 onwards" },
];

const stitchedCategories = [
  {
    title: collectionNames.fabrics,
    href: "/shop/churidars",
    description: "Choose a fabric and have it stitched to your size.",
  },
  {
    title: collectionNames.lounge,
    href: "/shop/nighties-loungewear",
    description: "Choose a fabric and have it stitched to your size.",
  },
  {
    title: collectionNames.sarees,
    href: "/shop/sarees",
    description: "Shop ready-made sarees. Blouse stitching is priced separately.",
  },
];

export default function CustomStitchingPage() {
  const stitchingContact = whatsappContacts.find(
    (c) => c.role === "Stitching & Tailoring"
  );

  return (
    <>
      <Header />
      <main className="flex-1 bg-cream">
        <section className="relative aspect-[4/3] w-full overflow-hidden bg-lavender sm:aspect-[16/7]">
          <Image
            src="/images/hero-banner-beige.webp"
            alt="Custom stitching at DZANE"
            fill
            preload
            quality={90}
            sizes="100vw"
            className="object-cover object-[75%_center]"
          />
          <div className="absolute inset-0 flex items-center bg-gradient-to-r from-cream/90 via-cream/40 to-transparent">
            <div className="mx-auto w-full max-w-7xl px-6">
              <h1 className="max-w-md font-serif text-3xl text-ink sm:text-4xl">
                Custom Stitching
              </h1>
              <p className="mt-2 max-w-sm text-sm text-ink/70 sm:text-base">
                Twenty years of hand-finished tailoring — stitched to your
                measurements, not off a rack.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="tailoring-contact-heading" className="mx-auto max-w-5xl px-4 pt-5 sm:px-6 sm:pt-8">
          <div className="flex flex-col gap-4 rounded-xl border border-[#e5ceb5] bg-[#fff8ec] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 id="tailoring-contact-heading" className="font-serif text-xl text-[#521025] sm:text-2xl">Talk to Our Tailors</h2>
              <p className="mt-1 text-sm text-ink/70">Ask about stitching, measurements, or bringing your own fabric.</p>
            </div>
            <div className="shrink-0">
              <TailoringWhatsApp />
            </div>
          </div>
        </section>

        <StitchingGuide />

        <section className="mx-auto max-w-5xl px-6 py-14">
          <h2 className="text-center font-serif text-2xl text-ink">
            How It Works
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {steps.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-md border border-ink/10 bg-white p-6 text-center"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-lg text-ink">{title}</h3>
                <p className="mt-2 text-sm text-ink/60">{description}</p>
              </div>
            ))}
          </div>

          {stitchingContact && (
            <div className="mt-8 text-center">
              <a
                href={`https://wa.me/${stitchingContact.phone}?text=${encodeURIComponent(
                  "Hi DZANE! I have my own fabric and would like it custom stitched."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-olive px-8 py-3 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-olive-light"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Bring Your Own Fabric — Chat With Our Tailors
              </a>
            </div>
          )}
        </section>

        <section className="border-t border-ink/10 bg-lavender/30 py-14">
          <div className="mx-auto max-w-5xl px-6">
            <div className="flex items-center justify-center gap-2">
              <TagIcon className="h-5 w-5 text-gold" />
              <h2 className="font-serif text-2xl text-ink">
                Stitching Charges
              </h2>
            </div>
            <p className="mx-auto mt-2 max-w-md text-center text-sm text-ink/60">
              Stitching only &mdash; fabric is priced separately. Message us
              for an exact quote.
            </p>

            <div className="mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stitchingPrices.map((item) => (
                <div
                  key={item.item}
                  className="rounded-md border border-ink/10 bg-white p-5 text-center"
                >
                  <p className="font-serif text-lg text-ink">{item.item}</p>
                  <p className="mt-1 font-serif text-xl text-gold">
                    {item.price}
                  </p>
                </div>
              ))}
            </div>

            {stitchingContact && (
              <div className="mt-6 text-center">
                <a
                  href={`https://wa.me/${stitchingContact.phone}?text=${encodeURIComponent(
                    "Hi DZANE! I'd like more details on stitching charges."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-olive px-8 py-3 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-olive-light"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask Our Stitching &amp; Tailoring Team
                </a>
              </div>
            )}
          </div>
        </section>

        <section className="border-t border-ink/10 bg-cream py-14">
          <div className="mx-auto max-w-5xl px-6">
            <div className="flex items-center justify-center gap-2">
              <NeedleIcon className="h-5 w-5 text-gold" />
              <h2 className="font-serif text-2xl text-ink">
                Where We Stitch
              </h2>
            </div>
            <p className="mx-auto mt-2 max-w-md text-center text-sm text-ink/60">
              Fabric + stitching is available on these categories today.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {stitchedCategories.map((category) => (
                <Link
                  key={category.href}
                  href={category.href}
                  className="group block rounded-md border border-ink/10 bg-white p-6 text-center transition-shadow hover:shadow-md"
                >
                  <h3 className="font-serif text-lg text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink/60">
                    {category.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gold transition-transform group-hover:translate-x-0.5">
                    Shop Now →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
