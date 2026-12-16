import Link from "next/link";
import CustomStitchingSection from "@/components/CustomStitchingSection";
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
        <CategorySection />
        <CustomStitchingSection />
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
        <ChristmasGiftHelp />
      </main>
    </>
  );
}
