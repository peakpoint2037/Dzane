import Image from "next/image";
import Link from "next/link";
import blackSaree from "../../public/images/saree-stories-black-gold.webp";
import verandaPortrait from "../../public/images/year-end-veranda.webp";
import blushDress from "../../public/images/ready-to-charm-blush.webp";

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
