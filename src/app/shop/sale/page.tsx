import { whatsappContacts } from "@/data/contacts";
import Header from "@/components/Header";
import ComingSoon from "@/components/ComingSoon";
import ProductBrowser from "@/components/ProductBrowser";
import { christmasDiscount, getSalePrice, isChristmasSaleActive } from "@/data/saleSkus";
import { fetchProducts } from "@/lib/products";

export const maxDuration = 30;

export const metadata = {
  title: isChristmasSaleActive ? "Christmas Sale | DZANE" : "Offers | DZANE",
  description: isChristmasSaleActive
    ? `Save ${christmasDiscount}% on in-stock DZANE pieces this Christmas.`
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

  const { items, pagination } = await fetchProducts({ limit: 100 });
  const remainingPages = await Promise.all(
    Array.from({ length: Math.max(0, pagination.totalPages - 1) }, (_, index) =>
      fetchProducts({ limit: 100, page: index + 2 }),
    ),
  );
  const saleItems = [...items, ...remainingPages.flatMap((page) => page.items)].filter(
    (product) => getSalePrice(product) !== null,
  );

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#fff2ef]">
        <div className="bg-[#74182d] px-6 py-12 text-center text-[#fff5df]">
          <h1 className="font-serif text-4xl sm:text-5xl">Christmas Sale</h1>
          <p className="mt-3 text-sm text-[#ffce79]">{christmasDiscount}% off in-stock pieces. Order via WhatsApp.</p>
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
