import Header from "@/components/Header";
import ReviewsSection from "@/components/ReviewsSection";

export const metadata = {
  title: "Lovely Words | DZANE",
  description: "A photo gallery of pieces tailored at DZANE and looks from our collection.",
};

export default function ReviewsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <ReviewsSection />
      </main>
    </>
  );
}
