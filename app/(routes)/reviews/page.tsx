import { getAllReviews } from "@/lib/reviews";
import ReviewCard from "@/components/ReviewCard";

export const metadata = {
  title: "All Product Reviews - US Top Picks",
  description: "Browse all our expert product reviews and buying guides",
};

export default async function ReviewsPage() {
  const reviews = await getAllReviews();

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Product Reviews</h1>
        <p className="text-gray-600 text-lg">
          Honest, in-depth reviews of the products we love and recommend
        </p>
      </div>

      {reviews.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.slug} review={review} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">
            No reviews published yet. Check back soon!
          </p>
        </div>
      )}
    </div>
  );
}
