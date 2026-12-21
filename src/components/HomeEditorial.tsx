import Image from "next/image";
import Link from "next/link";
import blackSaree from "../../public/images/saree-stories-black-gold.webp";
import verandaPortrait from "../../public/images/year-end-veranda.webp";
import blushDress from "../../public/images/ready-to-charm-blush.webp";
import { fetchProduct } from "@/lib/products";
import ProductGrid from "./ProductGrid";

const featuredIds = [
  "7a58902a-7a33-4e28-b8cb-06bc74dc76c4", // Ruby Reverie
  "885d9ab4-0b3d-41ec-b607-40c9af0e78f1", // Ivory Holly
  "1417bd3e-b346-4d2e-88a3-203799391adb", // Emerald Madhavi
  "504cadb0-8379-4b36-a79a-45c52b303feb", // Rust Grid
  "2941b855-46be-4a40-9449-a72ecea7906d", // Garden Whisper
];

export function HomeEditorialHero() {
  return (
    <section aria-labelledby="home-editorial-heading" className="year-end-hero mx-auto flex max-w-[100rem] flex-col bg-[#FAF6F0]">
      <div className="flex min-h-[16rem] flex-1 flex-col md:relative md:block md:min-h-[min(42rem,70svh)]">
        <div className="relative min-h-[16rem] flex-1 overflow-hidden md:absolute md:inset-0 md:grid md:grid-cols-[1fr_1.32fr_1fr]">
          <div className="relative hidden overflow-hidden bg-[#d3b69e] md:block">
            <Image src={blackSaree} alt="Black saree with gold stripes" fill sizes="30vw" className="object-cover object-[center_24%]" />
          </div>
          <div className="absolute inset-0 overflow-hidden bg-[#574833] md:relative">
            <Image
              src={verandaPortrait}
              alt="Red festive outfit and green dupatta on a Kerala veranda"
              fill
              preload
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[center_42%]"
            />
          </div>
          <div className="relative hidden overflow-hidden bg-[#e6c8af] md:block">
            <Image src={blushDress} alt="Blush dress on a sunlit daybed" fill sizes="30vw" className="object-cover object-[center_14%]" />
          </div>
        </div>

        <div className="px-5 py-6 text-center md:absolute md:inset-x-0 md:bottom-0 md:bg-linear-to-t md:from-black/85 md:via-black/50 md:to-transparent md:px-8 md:pb-9 md:pt-20 md:text-white">
          <h1 id="home-editorial-heading" className="font-serif text-[clamp(2rem,7vw,4rem)] leading-tight text-[#6f1428] md:text-white">
            Dress for the occasion
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed md:text-base">
            Festive sarees, ready-to-wear favourites and fabrics to make your own.
          </p>
          <Link href="/shop/christmas-edit" className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--cherry)] px-6 text-sm font-semibold text-white hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[var(--cherry)] focus-visible:ring-offset-2 md:bg-[#FAF6F0] md:text-[#6f1428]">
            Shop Year-End Favourites <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export async function HomeEditorialPicks() {
  const results = await Promise.all(featuredIds.map(fetchProduct));
  const products = results.flatMap((product) => {
    if (!product?.inStock) return [];
    const { images, ...card } = product;
    return [{ ...card, primaryImageUrl: card.primaryImageUrl ?? images.find((image) => image.isPrimary)?.imageUrl ?? images[0]?.imageUrl ?? null }];
  });
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="home-picks-heading" className="mx-auto max-w-7xl px-4 pb-2 pt-9 sm:px-8 sm:pt-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2 sm:mb-7">
        <h2 id="home-picks-heading" className="font-serif text-3xl leading-tight text-[#6f1428] sm:text-4xl">Pieces to celebrate in</h2>
        <Link href="/shop/christmas-edit" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#6f1428] underline underline-offset-4">
          View the collection <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
      <ProductGrid products={products} dense />
    </section>
  );
}
