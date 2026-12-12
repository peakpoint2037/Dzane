import Link from "next/link";
import Header from "@/components/Header";
import { collectionNames } from "@/data/categories";
import ProductBrowser from "@/components/ProductBrowser";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappContacts } from "@/data/contacts";
import { fetchAvailableProducts } from "@/lib/products";

// Backend can cold-start slowly on Render's free tier — give it room
// to wake up before Vercel kills the request.
export const maxDuration = 30;

export const metadata = {
  title: `${collectionNames.nighties} | DZANE`,
  description: "Finished nighties by Nakshatra, ready to wear — no stitching wait.",
};

const stitchingContact = whatsappContacts.find(
  (c) => c.role === "Stitching & Tailoring",
);

export default async function ReadyMadeNightiesPage() {
  const items = await fetchAvailableProducts("ready-made-nighties");

  return (
    <>
      <Header />
      <main className="flex-1 bg-cream">
        <section className="mx-auto max-w-5xl px-6 pt-10">
          <Link
            href="/shop/nighties-loungewear"
            className="inline-flex items-center gap-1 text-xs font-medium text-ink/50 hover:text-gold"
          >
            &larr; {collectionNames.lounge}
          </Link>
        </section>

        <section className="py-8">
          <div className="mx-auto max-w-5xl px-6">
            <h1 className="text-center font-serif text-2xl text-ink sm:text-3xl">
              {collectionNames.nighties}
            </h1>
            <p className="mx-auto mt-2 max-w-md text-center text-sm text-ink/60">
              Finished nighties by Nakshatra, ready to wear — no stitching
              wait.
            </p>

            {items.length > 0 ? (
              <div className="mt-8">
                <ProductBrowser products={items} dense />
              </div>
            ) : (
              <p className="mt-8 rounded-md border border-ink/10 bg-cream px-5 py-6 text-center text-sm text-ink/70">
                Check back for available nighties, or contact us on WhatsApp for a stock update.
              </p>
            )}

            {stitchingContact && (
              <div className="mt-8 text-center">
                <a
                  href={`https://wa.me/${stitchingContact.phone}?text=${encodeURIComponent(
                    "Hi DZANE! I'd like to know more about your ready made Nakshatra nighties.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-olive px-8 py-3 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-olive-light"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask About {collectionNames.nighties}
                </a>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
