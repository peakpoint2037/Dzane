import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";

const featuredCategories = categories.filter((category) => category.href !== "/custom-stitching");

export default function CategorySection() {
  return (
    <section id="collection" className="scroll-mt-36 bg-cream pt-8 sm:scroll-mt-28 sm:pt-13" aria-labelledby="shop-by-category">
      <div className="mx-auto max-w-7xl px-3 pb-8 sm:px-8 sm:pb-10">
        <h2 id="shop-by-category" className="sr-only">Shop by Collection</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-3">
          {featuredCategories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-[#dbcbb3] bg-[#fff9ed] transition-shadow hover:shadow-md"
            >
              <div
                className={
                  category.image
                    ? "relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] bg-cream"
                    : `relative flex aspect-[4/5] items-center justify-center bg-gradient-to-br ${category.gradient}`
                }
              >
                {category.image ? (
                  <Image
                    src={category.image}
                    alt=""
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
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-2 bg-linear-to-t from-black/95 via-black/80 to-transparent px-3 pb-3 pt-9 sm:static sm:flex-1 sm:bg-none sm:p-4">
                <h3 className="font-serif text-base font-medium leading-snug text-white sm:font-normal sm:text-ink">
                  {category.title}
                </h3>
                <span aria-hidden="true" className="hidden min-h-9 w-full items-center justify-center rounded-full sm:mt-1 sm:inline-flex bg-[var(--cherry)] px-2 py-2 text-center text-xs font-medium text-white transition-shadow group-hover:shadow-md">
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
