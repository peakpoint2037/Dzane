import Image from "next/image";
import Header from "@/components/Header";
import { collectionNames } from "@/data/categories";
import ProductBrowser from "@/components/ProductBrowser";
import { NeedleIcon, WhatsAppIcon } from "@/components/icons";
import { whatsappContacts } from "@/data/contacts";
import { blouseStitchingPrices } from "@/data/stitching";
import { fetchProducts } from "@/lib/products";

// Backend can cold-start slowly on Render's free tier — give it room
// to wake up before Vercel kills the request.
export const maxDuration = 30;

export const metadata = {
  title: `${collectionNames.sarees} | DZANE`,
  description:
    "Shop ready-made sarees. Blouse stitching is priced separately.",
};

const gallery = [
  {
    src: "/images/category-sarees-v3.webp",
    alt: "Woman wearing a plum saree from DZANE",
  },
];

const stitchingContact = whatsappContacts.find(
  (c) => c.role === "Stitching & Tailoring",
);
const ordersContact = whatsappContacts.find(
  (c) => c.role === "Orders, Payments & Support",
);

export default async function SareesPage() {
  const { items } = await fetchProducts({ category: "sarees", limit: 100 });

  return (
    <>
      <Header />
      <main className="flex-1 bg-cream">
        <section className="relative aspect-[4/3] w-full overflow-hidden bg-lavender sm:aspect-[16/7]">
          <Image
            src="/images/saree-stories-emerald.webp"
            alt="Emerald saree with a gold border beside a lit Christmas tree in a Kerala courtyard"
            fill
            preload
            quality={90}
            sizes="100vw"
            className="object-cover object-[center_20%]"
          />
          <div className="absolute inset-0 flex items-center bg-gradient-to-r from-cream/90 via-cream/40 to-transparent">
            <div className="mx-auto w-full max-w-7xl px-6">
              <h1 className="max-w-md font-serif text-3xl text-ink sm:text-4xl">
                {collectionNames.sarees}
              </h1>
              <p className="mt-2 max-w-sm text-sm text-ink/70 sm:text-base">
                Ready-made sarees for everyday wear and special occasions.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
          <h2 className="text-center font-serif text-2xl text-ink">
            Shop {collectionNames.sarees}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-center text-sm text-ink/65">
            Listed prices are for sarees only. Blouse stitching is charged separately.
          </p>
          {items.length > 0 ? (
            <div className="mt-8">
              <ProductBrowser products={items} />
            </div>
          ) : (
            <div className="mx-auto mt-8 grid max-w-xs grid-cols-1 gap-4">
              {gallery.map((photo) => (
                <div
                  key={photo.src}
                  className="relative aspect-[4/5] overflow-hidden rounded-md bg-lavender"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={90}
                    sizes="(min-width: 640px) 320px, 90vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          )}
          {ordersContact && (
            <div className="mt-6 text-center">
              <a
                href={`https://wa.me/${ordersContact.phone}?text=${encodeURIComponent(
                  "Hi DZANE! I'd like to see saree options and prices.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-olive px-8 py-3 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-olive-light"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Browse Sarees &amp; Order
              </a>
            </div>
          )}
        </section>

        <section className="border-t border-ink/10 bg-lavender/30 py-14">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
              <NeedleIcon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-serif text-2xl text-ink">
              Blouse Stitching Prices
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
              We can stitch a blouse to your measurements for a separate charge.
              Bring your own fabric or ask us about matching options.
            </p>
            <dl className="mx-auto mt-5 grid max-w-md gap-3 sm:grid-cols-2">
              {blouseStitchingPrices.map(({ item, price }) => (
                <div key={item} className="rounded-md border border-ink/10 bg-white/70 px-4 py-3">
                  <dt className="text-sm text-ink/70">{item}</dt>
                  <dd className="mt-1 font-serif text-lg text-ink">{price}</dd>
                </div>
              ))}
            </dl>
            {stitchingContact && (
              <a
                href={`https://wa.me/${stitchingContact.phone}?text=${encodeURIComponent(
                  "Hi DZANE! Could you quote the stitching price for a blouse made to my measurements?",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/30 px-8 py-3 text-xs font-semibold uppercase tracking-widest text-ink transition-colors hover:border-ink"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                Ask for a Stitching Quote
              </a>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
