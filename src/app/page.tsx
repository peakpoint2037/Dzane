import YearEndOfferPopup from "@/components/YearEndOfferPopup";
import Link from "next/link";
import { Suspense } from "react";
import TailoringWhatsApp from "@/components/TailoringWhatsApp";
import Header from "@/components/Header";
import { collectionNames } from "@/data/categories";
import { ChristmasSaleBanner } from "@/components/ChristmasHero";
import { HomeEditorialHero, HomeEditorialPicks } from "@/components/HomeEditorial";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import OffersSection from "@/components/OffersSection";
import CategorySection from "@/components/CategorySection";
import FeaturedVideoSection from "@/components/FeaturedVideoSection";
import TrustBar from "@/components/TrustBar";
import { HeartIcon, NeedleIcon } from "@/components/icons";

export const maxDuration = 30;

export default function Home() {
  return (
    <>
      <Header />
      <YearEndOfferPopup />
      <main className="christmas-home flex-1">
        <HomeEditorialHero />
        <Suspense fallback={null}>
          <HomeEditorialPicks />
        </Suspense>
        <CategorySection />
        <section aria-labelledby="home-tailoring-heading" className="mx-auto mb-5 sm:mb-8 max-w-[90rem] px-4 pt-2 sm:px-7 sm:pt-6">
          <div className="flex flex-col gap-2.5 rounded-xl sm:gap-4 sm:rounded-2xl border border-[var(--cherry)]/15 bg-[#f8e7eb]/55 p-3 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="flex items-start gap-2.5 sm:items-center sm:gap-4">
              <span aria-hidden="true" className="relative grid size-9 shrink-0 place-items-center rounded-full bg-white text-[var(--cherry)] sm:size-14">
                <HeartIcon className="size-4 sm:size-6" />
                <NeedleIcon className="absolute -bottom-0.5 -right-0.5 size-4 rounded-full bg-[#f8e7eb] p-0.5 sm:size-5" />
              </span>
              <div>
                <h2 id="home-tailoring-heading" className="font-serif text-lg leading-tight text-[var(--cherry)] sm:text-3xl">Custom Stitching, Made with Love</h2>
                <p className="mt-0.5 text-xs leading-snug text-ink/80 sm:mt-1 sm:text-sm sm:leading-relaxed">
                  <span className="sm:hidden">Your fabric or ours, stitched to fit.</span>
                  <span className="hidden sm:inline">Bring your own fabric or choose ours. We&apos;ll stitch it to your measurements.</span>
                </p>
              </div>
            </div>
            <div className="lg:shrink-0">
              <TailoringWhatsApp concierge />
            </div>
          </div>
        </section>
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
          <Link href="/reviews" className="inline-flex min-h-11 items-center rounded-full bg-[var(--cherry)] px-5 text-sm font-semibold text-white hover:bg-gold-dark">
            Explore Styled in DZANE <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </section>
      </main>
    </>
  );
}
