import Image from "next/image";
import { whatsappContacts } from "@/data/contacts";
import Header from "@/components/Header";
import ComingSoon from "@/components/ComingSoon";
import ProductBrowser from "@/components/ProductBrowser";
import { christmasDiscount, getSalePrice, isChristmasSaleActive } from "@/data/saleSkus";
import { fetchChristmasEditProducts } from "@/lib/products";
import sweetDealsPhoto from "../../../../public/images/sweet-deals-christmas-portrait.webp";

export const maxDuration = 30;

export const metadata = {
  title: isChristmasSaleActive ? "Christmas Sale | DZANE" : "Offers | DZANE",
  description: isChristmasSaleActive
    ? `Save ${christmasDiscount}% on selected DZANE sarees this Christmas.`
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
      <main className="flex-1 bg-[#fff2ef]">
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-8 sm:pt-6">
          <section
            aria-labelledby="sale-heading"
            className="grid overflow-hidden rounded-2xl bg-[#5c1023] text-[#fff5df] md:min-h-80 md:grid-cols-2"
          >
            <div className="flex flex-col items-center justify-center px-5 py-9 text-center sm:px-10">
              <h1 id="sale-heading" className="font-serif text-4xl sm:text-5xl">Christmas Sale</h1>
              <p className="mt-3 text-sm text-[#ffce79]">{christmasDiscount}% off selected sarees. Order via WhatsApp.</p>
            </div>
            <div className="relative aspect-[5/4] overflow-hidden bg-[#19372a] md:aspect-auto">
              <Image
                src={sweetDealsPhoto}
                alt="Red floral outfit in a Kerala garden decorated for Christmas"
                fill
                preload
                sizes="(min-width: 1280px) 608px, (min-width: 768px) 50vw, 96vw"
                className="object-cover object-[center_36%]"
              />
            </div>
          </section>
        </div>
        <section aria-label="Christmas sale products" className="mx-auto max-w-7xl px-6 py-8">
          {saleItems.length > 0 ? (
            <ProductBrowser products={saleItems} dense />
          ) : (
            <div className="py-10 text-center">
              <p className="text-ink">Ask us which pieces are available in the Christmas Sale.</p>
              <a
                href={`https://wa.me/${whatsappContacts[0].phone}?text=${encodeURIComponent("Hi DZANE! Which items are available in the Christmas Sale?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex rounded-full bg-[#74182d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9e2945]"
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
