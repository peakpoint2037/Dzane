import CollectionBanner from "@/components/CollectionBanner";
import FabricPhotoNote from "@/components/FabricPhotoNote";
import { collectionNames } from "@/data/categories";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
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
        <CollectionBanner
          title={collectionNames.christmas}
          image={verandaPortrait}
          imageAlt="Ivory festive outfit on a Kerala veranda decorated with Christmas lights and a star lantern"
          imagePosition="object-[center_46%] sm:object-[center_44%]"
        >
          Festive sarees and fabrics for Christmas and New Year.
        </CollectionBanner>

        <section aria-label="Year-End Favourites products" className="mx-auto max-w-7xl px-3 py-8 sm:px-8 sm:py-12">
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
