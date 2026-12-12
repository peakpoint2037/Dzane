import CategorySection from "@/components/CategorySection";
import Header from "@/components/Header";

export const metadata = {
  title: "The Christmas Edit | DZANE",
  description: "Explore festive sarees, ready-to-wear styles, and fabrics to tailor for Christmas.",
};

export default function ChristmasEditPage() {
  return (
    <>
      <Header />
      <main className="christmas-home flex-1">
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-8 sm:pt-6">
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
              Shop festive sarees, ready-to-wear styles, and fabrics we can tailor to your fit.
            </p>
          </section>
        </div>
        <CategorySection />
      </main>
    </>
  );
}
