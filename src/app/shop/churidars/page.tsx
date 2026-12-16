import CollectionBanner from "@/components/CollectionBanner";
import FabricPhotoNote from "@/components/FabricPhotoNote";
import Image from "next/image";
import Header from "@/components/Header";
import { collectionNames } from "@/data/categories";
import ProductBrowser from "@/components/ProductBrowser";
import { NeedleIcon, ScissorsIcon, WhatsAppIcon } from "@/components/icons";
import { whatsappContacts } from "@/data/contacts";
import { fetchCatalogProducts } from "@/lib/products";

// Backend can cold-start slowly on Render's free tier — give it room
// to wake up before Vercel kills the request.
export const maxDuration = 30;

export const metadata = {
  title: `${collectionNames.fabrics} | DZANE`,
  description:
    "Choose a churidar fabric and get it stitched to your size, or bring your own fabric to us.",
};

const gallery = [
  {
    src: "/images/hero-banner-yellow.webp",
    alt: "Woman wearing a pastel yellow embroidered churidar set from DZANE",
  },
  {
    src: "/images/hero-banner-rust.webp",
    alt: "Woman wearing a rust polka dot kurta from DZANE",
  },
  {
    src: "/images/hero-banner-red.webp",
    alt: "Woman wearing a red embroidered kurta from DZANE",
  },
];

const stitchingContact = whatsappContacts.find(
  (c) => c.role === "Stitching & Tailoring",
);

export default async function ChuridarsPage() {
  const items = await fetchCatalogProducts({
    category: "churidar-fabric",
  });

  return (
    <>
      <Header />
      <main className="flex-1 bg-cream">
        <CollectionBanner
          title={collectionNames.fabrics}
          image="/images/fabric-finds-cranberry-portrait.webp"
          imageAlt="Model wearing a cranberry outfit with gold floral embroidery"
          imagePosition="object-[center_12%]"
        >
          Pick a fabric and we&apos;ll stitch it to your
                size, or bring your own fabric to us.
        </CollectionBanner>

        <section id="churidar-fabric-collection" aria-label="Fabric Finds products" className="mx-auto max-w-5xl scroll-mt-28 px-6 py-14">
          <p className="mx-auto mt-2 max-w-md text-center text-sm text-ink/70">
            Fabric prices are shown per item. Stitching is charged separately based on the design.
          </p>
          <FabricPhotoNote />
          {items.length > 0 ? (
            <div className="mt-8">
              <ProductBrowser products={items} />
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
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
                    sizes="(min-width: 640px) 33vw, 90vw"
                    className="object-cover object-[75%_center]"
                  />
                </div>
              ))}
            </div>
          )}
          {stitchingContact && (
            <div className="mt-6 text-center">
              <a
                href={`https://wa.me/${stitchingContact.phone}?text=${encodeURIComponent(
                  "Hi DZANE! I'd like to order a churidar — please share fabric options and stitching charges.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-olive px-8 py-3 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-olive-light"
              >
                <ScissorsIcon className="h-4 w-4" />
                Choose Fabric &amp; Get Stitching Quote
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
              Already Have Fabric?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
              Bring or send us your own fabric and we&apos;ll stitch it to
              your measurements for a stitching charge alone.
            </p>
            {stitchingContact && (
              <a
                href={`https://wa.me/${stitchingContact.phone}?text=${encodeURIComponent(
                  "Hi DZANE! I have my own fabric and would like it stitched into a churidar.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/30 px-8 py-3 text-xs font-semibold uppercase tracking-widest text-ink transition-colors hover:border-ink"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                Chat With Our Tailors
              </a>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
