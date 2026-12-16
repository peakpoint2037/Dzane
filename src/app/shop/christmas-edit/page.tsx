import FabricPhotoNote from "@/components/FabricPhotoNote";
import Image from "next/image";
import { collectionNames } from "@/data/categories";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import { christmasSaleDescription, isChristmasSaleActive } from "@/data/saleSkus";
import { fetchChristmasEditProducts } from "@/lib/products";
import verandaPortrait from "../../../../public/images/christmas-edit-veranda-portrait.webp";

export const maxDuration = 30;

export const metadata = {
  title: `${collectionNames.christmas} | DZANE`,
  description: "Explore festive sarees and churidar fabrics from DZANE.",
};

export default async function ChristmasEditPage() {
  const products = await fetchChristmasEditProducts();

  return (
    <>
      <Header />
      <main className="christmas-home flex-1">
        <section
          aria-labelledby="christmas-edit-heading"
          className="relative aspect-[4/3] min-h-64 w-full overflow-hidden bg-[#f4e4d6] sm:aspect-[16/7]"
        >
          <Image
            src={verandaPortrait}
            alt="Ivory festive outfit on a Kerala veranda decorated with Christmas lights and a star lantern"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[center_46%] sm:object-[center_44%]"
          />
          <div className="absolute inset-0 flex items-center bg-linear-to-r from-[#fff5e8]/95 via-[#fff5e8]/60 to-transparent sm:via-[#fff5e8]/35">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
              <div className="max-w-[52%] sm:max-w-sm">
                <h1 id="christmas-edit-heading" className="font-serif text-3xl leading-none text-[#521025] sm:text-5xl">
                  {collectionNames.christmas}
                </h1>
                {isChristmasSaleActive && (
                  <p className="mt-3 text-sm font-medium text-[#421d28] sm:text-base">
                    {christmasSaleDescription}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="christmas-sarees-heading" className="mx-auto max-w-7xl px-3 py-8 sm:px-8 sm:py-12">
          <h2 id="christmas-sarees-heading" className="mb-5 text-center font-serif text-2xl text-[#521025] sm:text-3xl">
            Sarees &amp; Churidar Fabrics
          </h2>
          {products.some(({ categorySlug }) => categorySlug === "churidar-fabric") && <FabricPhotoNote />}
          {products.length > 0 ? (
            <ProductGrid products={products} dense />
          ) : (
            <p className="p-5 text-center text-sm text-ink/75">
              We couldn&apos;t load the collection right now. Please check back shortly.
            </p>
          )}
        </section>
      </main>
    </>
  );
}
