import Image from "next/image";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import { christmasDiscount, isChristmasSaleActive } from "@/data/saleSkus";
import { fetchChristmasEditProducts } from "@/lib/products";
import celebrationPhoto from "../../../../public/images/christmas-gift-editorial.webp";

export const maxDuration = 30;

export const metadata = {
  title: "The Christmas Edit | DZANE",
  description: "Explore selected sarees in The Christmas Edit by DZANE.",
};

export default async function ChristmasEditPage() {
  const products = await fetchChristmasEditProducts();

  return (
    <>
      <Header />
      <main className="christmas-home flex-1">
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-8 sm:pt-6">
          <section
            aria-labelledby="christmas-edit-heading"
            className="relative isolate overflow-hidden rounded-2xl bg-[#441224] px-6 py-12 text-center text-[#fff6e6] sm:px-10 sm:py-20"
          >
            <Image src={celebrationPhoto} alt="" fill preload sizes="(min-width: 1280px) 1216px, 96vw" className="-z-20 object-cover object-[70%_center]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#2f0b17]/65" />
            <p aria-hidden="true" className="text-base tracking-[0.35em] text-[#e8c690]">
              &#10022; &#10022; &#10022;
            </p>
            <h1 id="christmas-edit-heading" className="mt-3 font-serif text-4xl tracking-tight sm:text-6xl">
              The Christmas Edit
            </h1>
            {isChristmasSaleActive && (
              <p className="mx-auto mt-4 inline-block rounded-full border border-[#e8c690]/65 bg-[#551226] px-4 py-2 text-sm font-semibold text-[#ffe5b2] sm:text-base">
                {christmasDiscount}% off selected sarees
              </p>
            )}
          </section>
        </div>

        <section aria-labelledby="christmas-sarees-heading" className="mx-auto max-w-7xl px-3 py-8 sm:px-8 sm:py-12">
          <h2 id="christmas-sarees-heading" className="mb-5 text-center font-serif text-2xl text-[#521025] sm:text-3xl">
            Sarees for Christmas
          </h2>
          {products.length > 0 ? (
            <ProductGrid products={products} dense />
          ) : (
            <p className="p-5 text-center text-sm text-ink/75">
              We couldn&apos;t load the sarees right now. Please check back shortly.
            </p>
          )}
        </section>
      </main>
    </>
  );
}
