import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import OffersSection from "@/components/OffersSection";
import CategorySection from "@/components/CategorySection";
import FeaturedVideoSection from "@/components/FeaturedVideoSection";
// import VisitStudioSection from "@/components/VisitStudioSection";
import TrustBar from "@/components/TrustBar";
import ReviewsSection from "@/components/ReviewsSection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedVideoSection
          id="meera-medallion-video"
          title="Meera Medallion, in Motion"
          source="/videos/dzane-meera-medallion.mp4"
          poster="/images/dzane-meera-medallion-poster.webp"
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
        <CategorySection />
        {/* <VisitStudioSection /> */}
        <TrustBar />
        <OffersSection />
        <ReviewsSection />
      </main>
    </>
  );
}
