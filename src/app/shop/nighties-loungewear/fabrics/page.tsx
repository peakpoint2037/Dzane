import Link from "next/link";
import Header from "@/components/Header";
import { collectionNames } from "@/data/categories";
import ProductBrowser from "@/components/ProductBrowser";
import { NeedleIcon, ScissorsIcon, TagIcon, WhatsAppIcon } from "@/components/icons";
import { whatsappContacts } from "@/data/contacts";
import { fetchAvailableProducts } from "@/lib/products";

// Backend can cold-start slowly on Render's free tier — give it room
// to wake up before Vercel kills the request.
export const maxDuration = 30;

export const metadata = {
  title: `${collectionNames.nightyFabrics} | DZANE`,
  description: "Shop nighty fabric at one flat rate, stitched to your size.",
};

const stitchingContact = whatsappContacts.find(
  (c) => c.role === "Stitching & Tailoring",
);

export default async function NightyFabricsPage() {
  const items = await fetchAvailableProducts("nighty-fabric");

  return (
    <>
      <Header />
      <main className="flex-1 bg-cream-dark">
        <section className="mx-auto max-w-5xl px-6 pt-10">
          <Link
            href="/shop/nighties-loungewear"
            className="inline-flex items-center gap-1 text-xs font-medium text-ink/50 hover:text-gold"
          >
            &larr; {collectionNames.lounge}
          </Link>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-8">
          <div className="flex items-center justify-center gap-2">
            <TagIcon className="h-5 w-5 text-gold" />
            <h1 className="font-serif text-2xl text-ink sm:text-3xl">
              {collectionNames.nightyFabrics}
            </h1>
          </div>
          <p className="mx-auto mt-2 max-w-md text-center text-sm text-ink/60">
            One flat rate on all nighty fabric.
          </p>

          {items.length > 0 ? (
            <div className="mt-8">
              <ProductBrowser products={items} dense />
            </div>
          ) : (
            <p className="mt-8 rounded-md border border-ink/10 bg-cream px-5 py-6 text-center text-sm text-ink/70">
              Check back for available fabrics, or ask us on WhatsApp about our current selection.
            </p>
          )}

          {stitchingContact && (
            <div className="mt-6 text-center">
              <a
                href={`https://wa.me/${stitchingContact.phone}?text=${encodeURIComponent(
                  items.length > 0
                    ? "Hi DZANE! I'd like to order a nighty fabric with stitching."
                    : "Hi DZANE! Which nighty fabrics are currently available?",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-olive px-8 py-3 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-olive-light"
              >
                <ScissorsIcon className="h-4 w-4" />
                {items.length > 0 ? "Order a Nighty" : `Ask About ${collectionNames.nightyFabrics}`}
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
                  "Hi DZANE! I have my own fabric and would like it stitched into a nighty.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-sm border border-ink/30 px-8 py-3 text-xs font-semibold uppercase tracking-widest text-ink transition-colors hover:border-ink"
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
