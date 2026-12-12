import Header from "@/components/Header";
import StudioIntro from "@/components/StudioIntro";
import ChristmasHero, { ChristmasGiftHelp, ChristmasSaleBanner } from "@/components/ChristmasHero";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import OffersSection from "@/components/OffersSection";
import CategorySection from "@/components/CategorySection";
import FeaturedVideoSection from "@/components/FeaturedVideoSection";
import TrustBar from "@/components/TrustBar";
import ReviewsSection from "@/components/ReviewsSection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="christmas-home flex-1">
        <StudioIntro />
        <ChristmasHero />
        <CategorySection />
        <ChristmasSaleBanner />
        <TrustBar />
        <FeaturedVideoSection
          id="plum-floral-video"
          title="Plum Floral, in Motion"
          source="/videos/dzane-plum-floral.mp4"
          poster="/images/dzane-plum-floral-poster.webp"
          href="/shop/readymade-wear"
          linkLabel="Shop Readymade Wear"
        />
        <FeaturedVideoSection
          id="lemon-blossom-video"
          title="Meet Lemon Blossom 🌼"
          source="/videos/dzane-lemon-blossom.mp4"
          poster="/images/dzane-lemon-blossom-poster.webp"
          href="/shop/churidars#churidar-fabric-collection"
          linkLabel="Shop Churidar Fabrics"
        >
          <p>A little sunshine, a touch of floral grace.</p>
          <p>Beautiful fabrics to choose from, thoughtfully stitched to perfection at DZANE. 🪡</p>
          <p>Discover our Churidar Fabric Collection and bring your dream outfit to life with our custom stitching.</p>
        </FeaturedVideoSection>
        <HowWeWorkSection />
        <OffersSection />
        <ReviewsSection />
        <ChristmasGiftHelp />
      </main>
    </>
  );
}
