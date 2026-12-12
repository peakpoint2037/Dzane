import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";

export const metadata = {
  title: "The Christmas Edit | DZANE",
  description: "Explore festive sarees and loungewear in The Christmas Edit by DZANE.",
};

const christmasCollections = [
  {
    title: "Christmas Sarees",
    href: "/shop/sarees",
    image: "/images/christmas-edit-sarees.webp",
    alt: "Red saree with a gold border beside a lit Christmas tree in a Kerala courtyard",
    action: "Browse sarees",
  },
  {
    title: "Christmas Loungewear",
    href: "/shop/nighties-loungewear",
    image: "/images/christmas-edit-loungewear.webp",
    alt: "Red loungewear with embroidered trim on a veranda decorated for Christmas",
    action: "Browse loungewear",
  },
];

export default function ChristmasEditPage() {
  return (
    <>
      <Header />
      <main className="christmas-home flex-1">
        <div className="mx-auto max-w-7xl px-3 py-3 sm:px-8 sm:py-6">
          <section
            aria-labelledby="christmas-edit-heading"
            className="rounded-2xl bg-[#5c1023] bg-[radial-gradient(ellipse_at_top,#91304b,transparent_70%)] px-6 py-10 text-center text-[#fff6e6] sm:px-10 sm:py-15"
          >
            <p aria-hidden="true" className="text-base tracking-[0.35em] text-[#e8c690]">
              &#10022; &#10022; &#10022;
            </p>
            <h1 id="christmas-edit-heading" className="mt-3 font-serif text-4xl tracking-tight sm:text-6xl">
              The Christmas Edit
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#fff6e6]/90 sm:text-base">
              Festive sarees for celebrations and loungewear for slow Christmas mornings.
            </p>
          </section>
        </div>
        <section aria-label="Christmas collections" className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-3 pb-10 sm:gap-6 sm:px-8 sm:pb-14">
          {christmasCollections.map((collection) => (
            <Link
              key={collection.href}
              href={collection.href}
              className="group overflow-hidden rounded-xl border border-[#dbcbb3] bg-[#fff9ed] transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#711a32]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#eddfc8]">
                <Image
                  src={collection.image}
                  alt={collection.alt}
                  fill
                  sizes="(min-width: 1024px) 480px, 48vw"
                  className="object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                />
              </div>
              <div className="px-3 py-4 sm:px-6 sm:py-5">
                <h2 className="font-serif text-base leading-tight text-[#521025] sm:text-2xl">{collection.title}</h2>
                <p className="mt-2 text-xs font-semibold text-[#711a32] group-hover:underline sm:text-sm">
                  {collection.action} <span aria-hidden="true">&rarr;</span>
                </p>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </>
  );
}
