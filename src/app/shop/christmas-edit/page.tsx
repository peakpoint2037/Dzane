import FabricPhotoNote from "@/components/FabricPhotoNote";
import Image from "next/image";
import Link from "next/link";
import { collectionNames } from "@/data/categories";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import { christmasSaleDescription, isChristmasSaleActive, seasonSaleName } from "@/data/saleSkus";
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
          className="relative isolate flex w-full flex-col overflow-hidden bg-linear-to-br from-[#faf7f2] via-[#faf7f2] to-[#f8e7eb] md:min-h-[clamp(26rem,43vw,42rem)] md:justify-center"
        >
          <div className="relative aspect-[6/5] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:absolute md:inset-y-0 md:right-0 md:w-[64%] md:aspect-auto md:[mask-image:linear-gradient(to_right,transparent,black_36%)]">
            <Image
              src={verandaPortrait}
              alt="Ivory festive outfit on a Kerala veranda decorated with Christmas lights and a star lantern"
              fill
              preload
              sizes="(min-width: 768px) 64vw, 100vw"
              className="object-cover object-[center_46%] sm:object-[center_44%]"
            />
          </div>
          <div className="relative -mt-10 px-5 pb-8 text-center md:mt-0 md:px-0 md:py-12 md:text-left">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
              <div className="mx-auto max-w-sm md:mx-0 md:max-w-[40%]">
                <h1 id="christmas-edit-heading" className="font-serif text-3xl leading-none text-[var(--cherry)] sm:text-5xl">
                  {collectionNames.christmas}
                </h1>
                {isChristmasSaleActive && (
                  <>
                    <p className="mt-3 text-sm font-medium text-[#4d2330] sm:text-base">
                      Christmas and New Year offers. {christmasSaleDescription}
                    </p>
                    <Link href="/shop/sale" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--cherry)] px-5 py-2 text-sm font-semibold text-white">
                      {seasonSaleName} <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="christmas-sarees-heading" className="mx-auto max-w-7xl px-3 py-8 sm:px-8 sm:py-12">
          <h2 id="christmas-sarees-heading" className="mb-5 text-center font-serif text-2xl text-[var(--cherry)] sm:text-3xl">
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
