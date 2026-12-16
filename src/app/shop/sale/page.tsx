import FabricPhotoNote from "@/components/FabricPhotoNote";
import Image from "next/image";
import { whatsappContacts } from "@/data/contacts";
import Header from "@/components/Header";
import ComingSoon from "@/components/ComingSoon";
import ProductBrowser from "@/components/ProductBrowser";
import { christmasSaleDescription, getSalePrice, isChristmasSaleActive, seasonSaleName } from "@/data/saleSkus";
import { fetchChristmasEditProducts } from "@/lib/products";
import sweetDealsPhoto from "../../../../public/images/sweet-deals-christmas-portrait.webp";

export const maxDuration = 30;

export const metadata = {
  title: isChristmasSaleActive ? `${seasonSaleName} | DZANE` : "Offers | DZANE",
  description: isChristmasSaleActive
    ? christmasSaleDescription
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
    (product) => getSalePrice(product) !== null,
  );

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#faf7f2]">
        <section
          aria-labelledby="sale-heading"
          className="relative aspect-[4/3] min-h-64 w-full overflow-hidden bg-[#f8e7eb] sm:aspect-[16/7]"
        >
          <Image
            src={sweetDealsPhoto}
            alt="Red floral outfit in a Kerala garden decorated for Christmas"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[center_22%]"
          />
          <div className="absolute inset-0 flex items-center bg-linear-to-r from-[#faf7f2]/95 via-[#faf7f2]/60 to-transparent sm:via-[#faf7f2]/35">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
              <div className="max-w-[52%] sm:max-w-sm">
                <h1 id="sale-heading" className="font-serif text-3xl leading-none text-[var(--cherry)] sm:text-5xl">{seasonSaleName}</h1>
                <p className="mt-3 text-sm font-medium text-[#421d28] sm:text-base">
                  Christmas and New Year offers. {christmasSaleDescription} Order via WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section aria-label={seasonSaleName} className="mx-auto max-w-7xl px-6 py-8">
          {saleItems.some(({ categorySlug }) => categorySlug === "churidar-fabric") && <FabricPhotoNote />}
          {saleItems.length > 0 ? (
            <ProductBrowser products={saleItems} dense />
          ) : (
            <div className="py-10 text-center">
              <p className="text-ink">Ask us which pieces are available in {seasonSaleName}.</p>
              <a
                href={`https://wa.me/${whatsappContacts[0].phone}?text=${encodeURIComponent(`Hi DZANE! Which items are available in ${seasonSaleName}?`)}`}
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
