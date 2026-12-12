import Image from "next/image";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import { christmasDiscount, isChristmasSaleActive } from "@/data/saleSkus";
import { fetchChristmasEditProducts } from "@/lib/products";
import celebrationPhoto from "../../../../public/images/christmas-gift-editorial.webp";
import verandaPortrait from "../../../../public/images/christmas-edit-veranda-portrait.webp";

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
            className="grid overflow-hidden rounded-2xl bg-[#441224] text-[#fff6e6] md:min-h-[27rem] md:grid-cols-[1.05fr_0.95fr]"
          >
            <div className="relative isolate flex flex-col items-center justify-center overflow-hidden px-6 py-10 text-center sm:px-10 md:py-16">
              <Image
                src={celebrationPhoto}
                alt=""
                fill
                sizes="(min-width: 768px) 53vw, 96vw"
                className="-z-20 object-cover object-[70%_center]"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#2f0b17]/65" />
              <p aria-hidden="true" className="text-base tracking-[0.35em] text-[#e8c690]">
                &#10022; &#10022; &#10022;
              </p>
              <h1 id="christmas-edit-heading" className="mt-3 font-serif text-4xl tracking-tight sm:text-6xl">
                The Christmas Edit
              </h1>
              {isChristmasSaleActive && (
                <p className="mt-4 rounded-full border border-[#e8c690]/65 bg-[#551226] px-4 py-2 text-sm font-semibold text-[#ffe5b2] sm:text-base">
                  {christmasDiscount}% off selected sarees
                </p>
              )}
            </div>
            <div className="relative aspect-[3/4] overflow-hidden bg-[#ead7bd] md:aspect-auto">
              <Image
                src={verandaPortrait}
                alt="Ivory festive outfit on a Kerala veranda decorated with Christmas lights and a star lantern"
                fill
                preload
                sizes="(min-width: 1280px) 580px, (min-width: 768px) 47vw, 96vw"
                className="object-cover object-[center_33%] md:object-[center_52%]"
              />
            </div>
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
