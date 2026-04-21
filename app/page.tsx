import Link from "next/link";
import { getAllReviews } from "@/lib/reviews";
import ReviewCard from "@/components/ReviewCard";
import NewsletterForm from "@/components/NewsletterForm";

export default async function Home() {
  const reviews = await getAllReviews();
  const featured = reviews.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Expert Product Reviews You Can Trust
          </h1>
          <p className="text-xl mb-8 text-blue-100">
            Honest recommendations to save you time and money
          </p>
          <Link
            href="/reviews"
            className="inline-block bg-green-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-600 transition"
          >
            Browse All Reviews
          </Link>
        </div>
      </section>

      {/* Featured Reviews */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Latest Reviews</h2>
        {featured.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {featured.map((review) => (
              <ReviewCard key={review.slug} review={review} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">
            No reviews yet. Check back soon!
          </p>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-blue-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Join Our Community</h2>
          <p className="text-gray-700 mb-6">
            Get weekly product recommendations and buying guides delivered to your inbox
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">About US Top Picks</h3>
            <p className="text-gray-700 mb-4">
              We believe you deserve honest product reviews. That's why we test every product ourselves before recommending it.
            </p>
            <p className="text-gray-700">
              Our goal is simple: help you make smarter purchasing decisions without the corporate fluff.
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg p-8">
            <h4 className="text-xl font-bold mb-4">Our Promise</h4>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Honest, unbiased reviews</li>
              <li>✓ Real-world testing</li>
              <li>✓ No clickbait or hype</li>
              <li>✓ Clear affiliate disclosures</li>
              <li>✓ Expert recommendations</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
