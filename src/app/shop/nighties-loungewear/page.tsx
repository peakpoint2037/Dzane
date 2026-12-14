import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { collectionNames } from "@/data/categories";

export const metadata = {
  title: `${collectionNames.lounge} | DZANE`,
  description:
    "Choose fabric stitched to your size, or ready-made nighties by Nakshatra.",
};

const options = [
  {
    title: collectionNames.nightyFabrics,
    description:
      "Pick our fabric at one flat rate and we'll stitch it to your size.",
    href: "/shop/nighties-loungewear/fabrics",
    image: "/images/nighty-fabrics-sage.webp",
  },
  {
    title: collectionNames.nighties,
    description:
      "Finished nighties by Nakshatra, ready to wear — no stitching wait.",
    href: "/shop/nighties-loungewear/ready-made",
    image: "/images/nakshatra-nighties-ivory.webp",
  },
];

export default function NightiesHubPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-cream">
        <section aria-labelledby="cozy-lounge-heading" className="relative aspect-[4/3] min-h-64 w-full overflow-hidden bg-[#f4e4d6] sm:aspect-[16/7]">
          <Image
            src="/images/cozy-lounge-sage.webp"
            alt="Sage green lounge dress on a veranda decorated for Christmas"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[center_8%]"
          />
          <div className="absolute inset-0 flex items-center bg-linear-to-r from-[#fff5e8]/95 via-[#fff5e8]/60 to-transparent sm:via-[#fff5e8]/35">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
              <h1 id="cozy-lounge-heading" className="max-w-[48%] font-serif text-3xl leading-none text-[#521025] sm:max-w-sm sm:text-5xl">
                {collectionNames.lounge}
              </h1>
            </div>
          </div>
        </section>

        <section aria-label="Cozy Lounge collections" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">

          <div className="mx-auto grid max-w-2xl gap-6 sm:grid-cols-2">
            {options.map((option) => (
              <Link
                key={option.href}
                href={option.href}
                className="group block overflow-hidden rounded-md border border-ink/10 bg-white/40 transition-shadow hover:shadow-md"
              >
                <div
                  className={
                    option.image
                      ? "relative aspect-[4/5] bg-lavender"
                      : "relative flex aspect-[4/5] items-center justify-center bg-lavender"
                  }
                >
                  {option.image ? (
                    <Image
                      src={option.image}
                      alt={option.title}
                      fill
                      quality={90}
                      sizes="(min-width: 640px) 45vw, 90vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span className="px-4 text-center text-xs text-ink/30">
                      Photo coming soon
                    </span>
                  )}
                </div>
                <div className="p-6 text-center">
                  <h2 className="font-serif text-xl text-ink">
                    {option.title}
                  </h2>
                  <p className="mt-1 text-sm text-ink/60">
                    {option.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gold transition-transform group-hover:translate-x-0.5">
                    Shop Now →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
