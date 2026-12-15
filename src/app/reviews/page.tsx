import Header from "@/components/Header";
import ReviewsSection from "@/components/ReviewsSection";

export const metadata = {
  title: "Styled in DZANE",
  description: "See how our customers wear DZANE, from pieces tailored in our studio to ready-to-wear favourites.",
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
