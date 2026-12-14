import Link from "next/link";
import TailoringWhatsApp from "@/components/TailoringWhatsApp";
import Header from "@/components/Header";
import { collectionNames } from "@/data/categories";
import ChristmasHero, { ChristmasGiftHelp, ChristmasSaleBanner } from "@/components/ChristmasHero";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import OffersSection from "@/components/OffersSection";
import CategorySection from "@/components/CategorySection";
import FeaturedVideoSection from "@/components/FeaturedVideoSection";
import TrustBar from "@/components/TrustBar";

export default function Home() {
  return (
    <>
      <Header />
      <main className="christmas-home flex-1">
        <ChristmasHero />
        <section aria-labelledby="home-tailoring-heading" className="mx-auto max-w-[90rem] px-3 pt-4 sm:px-7 sm:pt-6">
          <div className="flex flex-col gap-4 rounded-2xl border border-[#e5ceb5] bg-[#fff8ec] p-4 sm:p-6 md:flex-row md:items-center md:justify-between md:gap-6">
            <div>
              <h2 id="home-tailoring-heading" className="font-serif text-2xl text-[#521025] sm:text-3xl">Custom Stitching</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#574038]">
                Bring your own fabric or choose ours, and we&apos;ll stitch it to your measurements.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <TailoringWhatsApp />
              <Link
                href="/custom-stitching"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#a9747d] px-4 py-2.5 text-center text-sm font-semibold text-[#62172d] hover:bg-[#f5dfd7] sm:w-auto"
              >
                Explore the Stitching Studio
              </Link>
            </div>
          </div>
        </section>
        <CategorySection />
        <ChristmasSaleBanner />
        <TrustBar />
        <FeaturedVideoSection
          id="plum-floral-video"
          title="Plum Floral, in Motion"
          source="/videos/dzane-plum-floral.mp4"
          poster="/images/dzane-plum-floral-poster.webp"
          href="/shop/readymade-wear"
          linkLabel={`Shop ${collectionNames.readyToWear}`}
        />
        <FeaturedVideoSection
          id="lemon-blossom-video"
          title="Meet Lemon Blossom 🌼"
          source="/videos/dzane-lemon-blossom.mp4"
          poster="/images/dzane-lemon-blossom-poster.webp"
          href="/shop/churidars#churidar-fabric-collection"
          linkLabel={`Shop ${collectionNames.fabrics}`}
        >
          <p>A little sunshine, a touch of floral grace.</p>
          <p>Beautiful fabrics to choose from, thoughtfully stitched to perfection at DZANE. 🪡</p>
          <p>Explore {collectionNames.fabrics} and bring your outfit to life with our custom stitching.</p>
        </FeaturedVideoSection>
        <HowWeWorkSection />
        <OffersSection />
        <section id="customer-reviews" className="mx-auto max-w-6xl px-4 py-6 text-center">
          <Link href="/reviews" className="inline-flex min-h-11 items-center rounded-full border border-[#a9747d] bg-[#fff8ec] px-5 text-sm font-semibold text-[#62172d] hover:bg-[#f5dfd7]">
            Read Lovely Words from our customers <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </section>
        <ChristmasGiftHelp />
      </main>
    </>
  );
}
