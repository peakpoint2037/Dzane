import Header from "@/components/Header";
import ReviewsSection from "@/components/ReviewsSection";

export const metadata = {
  title: "Lovely Words | DZANE",
  description: "Customer reviews and style stories from the DZANE Stitching Studio.",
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
