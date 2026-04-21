import { getAllReviews, getReviewBySlug } from "@/lib/reviews";
import { notFound } from "next/navigation";
import CTAButton from "@/components/CTAButton";
import Link from "next/link";

export async function generateStaticParams() {
  const reviews = await getAllReviews();
  return reviews.map((review) => ({
    slug: review.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const review = await getReviewBySlug(params.slug);
  if (!review) {
    return {};
  }
  return {
    title: review.title,
    description: review.excerpt,
    keywords: [review.brand, review.category, "review"],
  };
}

export default async function ReviewPage({ params }: { params: { slug: string } }) {
  const review = await getReviewBySlug(params.slug);

  if (!review) {
    notFound();
  }

  return (
    <article className="max-w-2xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-8">
        <Link href="/reviews" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
          ← Back to Reviews
        </Link>
        <div className="mb-4 flex items-center gap-4">
          <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded capitalize">
            {review.category}
          </span>
          <span className="text-sm text-yellow-500">
            {"⭐".repeat(Math.round(review.rating))}
          </span>
        </div>
        <h1 className="text-4xl font-bold mb-4">{review.title}</h1>
        <p className="text-gray-600 text-lg mb-4">{review.excerpt}</p>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>Updated: {new Date(review.date).toLocaleDateString()}</span>
          <span>•</span>
          <span>Price: {review.price}</span>
        </div>
      </div>

      {/* Product Image */}
      {review.image && (
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src={review.image}
            alt={review.title}
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="prose prose-sm max-w-none mb-8">
        <div dangerouslySetInnerHTML={{ __html: review.content || "" }} />
      </div>

      {/* CTA */}
      <CTAButton
        productUrl={`https://amazon.com/s?k=${encodeURIComponent(review.brand)}`}
        productName={review.title}
      />

      {/* Affiliate Disclosure */}
      <div className="border-t border-b py-6 my-8 text-sm text-gray-600">
        <p>
          <strong>Affiliate Disclosure:</strong> As an Amazon Associate, we earn from qualifying purchases. This review is based on our hands-on testing and research. We only recommend products we genuinely believe in.
        </p>
      </div>

      {/* Back Link */}
      <div className="text-center mt-12">
        <Link
          href="/reviews"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          View More Reviews
        </Link>
      </div>
    </article>
  );
}
