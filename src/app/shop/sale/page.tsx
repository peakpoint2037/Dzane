import CollectionBanner from "@/components/CollectionBanner";
import FabricPhotoNote from "@/components/FabricPhotoNote";
import { whatsappContacts } from "@/data/contacts";
import Header from "@/components/Header";
import ComingSoon from "@/components/ComingSoon";
import ProductBrowser from "@/components/ProductBrowser";
import { getSalePrice, isChristmasSaleActive, saleFeaturedProductIds, saleName } from "@/data/saleSkus";
import { fetchChristmasEditProducts } from "@/lib/products";
import sweetDealsPhoto from "../../../../public/images/sweet-deals-christmas-portrait.webp";

export const maxDuration = 30;

export const metadata = {
  title: isChristmasSaleActive ? `${saleName} | DZANE` : "Offers | DZANE",
  description: isChristmasSaleActive
    ? "Browse current offers and featured picks on selected DZANE pieces."
    : "Check back for future DZANE offers.",
};

export default async function SalePage() {
  if (!isChristmasSaleActive) {
    return (
      <ComingSoon
        heading="New offers"
        description="Check back for our next offers."
        waMessage="Hi DZANE! I'd like to know about upcoming offers."
        ctaLabel="Ask on WhatsApp"
      />
    );
  }

  const saleItems = (await fetchChristmasEditProducts()).filter(
    (product) => product.inStock && (getSalePrice(product) !== null || saleFeaturedProductIds.includes(product.id)),
  );

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#faf7f2]">
        <CollectionBanner
          title={saleName}
          image={sweetDealsPhoto}
          imageAlt="Red floral outfit in a Kerala garden decorated for Christmas"
          imagePosition="object-[center_22%]"
        >
          Browse current offers and featured picks. Order through WhatsApp.
        </CollectionBanner>
        <section aria-label={saleName} className="mx-auto max-w-7xl px-6 py-8">
          {saleItems.some(({ categorySlug }) => categorySlug === "churidar-fabric") && <FabricPhotoNote />}
          {saleItems.length > 0 ? (
            <ProductBrowser products={saleItems} dense />
          ) : (
            <div className="py-10 text-center">
              <p className="text-ink">Ask us which pieces are currently on sale.</p>
              <a
                href={`https://wa.me/${whatsappContacts[0].phone}?text=${encodeURIComponent("Hi DZANE! Which items are currently on sale?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex rounded-full bg-[var(--cherry)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--cherry)]"
              >
                Ask on WhatsApp
              </a>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
