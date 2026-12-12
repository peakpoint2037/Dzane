import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";

const featuredCategories = categories.filter((category) => category.href !== "/custom-stitching");

export default function CategorySection() {
  return (
    <section id="collection" className="scroll-mt-28 bg-cream pt-10 sm:pt-13" aria-labelledby="shop-by-category">
      <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
        <h2 id="shop-by-category" className="text-center font-serif text-3xl text-[#1b372c] sm:text-5xl">
          Christmas Favourites
        </h2>
        <p className="mx-auto mb-7 mt-3 max-w-md text-center text-sm text-ink/75">Explore festive favourites from the DZANE collection.</p>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featuredCategories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="group block overflow-hidden rounded-lg border border-[#dbcbb3] bg-[#fff9ed] transition-shadow hover:shadow-md"
            >
              <div
                className={
                  category.image
                    ? "relative aspect-[5/4] overflow-hidden bg-cream"
                    : `relative flex aspect-[4/5] items-center justify-center bg-gradient-to-br ${category.gradient}`
                }
              >
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    quality={90}
                    sizes="(min-width: 1024px) 23vw, 47vw"
                    className={`object-cover ${category.imageFocus ?? "object-top"}`}
                    style={
                      category.imageScale
                        ? {
                            transform: `scale(${category.imageScale})`,
                            transformOrigin: "top center",
                          }
                        : undefined
                    }
                  />
                ) : (
                  <span className="px-4 text-center text-xs text-ink/30">
                    Image
                  </span>
                )}
              </div>
              <div className="p-3 sm:p-4">
                <h3 className="font-serif text-base leading-snug text-ink">
                  {category.title}
                </h3>
                <span className="mt-3 inline-flex w-full justify-center rounded-sm bg-[#1b412f] px-2 py-2 text-center text-xs font-medium text-white group-hover:bg-[#2a513e]">
                  {category.cta} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
