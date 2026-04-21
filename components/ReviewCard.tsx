import Link from 'next/link'
import { Review } from '@/lib/reviews'

interface ReviewCardProps {
  review: Review
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Link href={`/reviews/${review.slug}`}>
      <article className="bg-white rounded-lg shadow hover:shadow-lg transition h-full flex flex-col">
        <div className="bg-gray-200 h-48 rounded-t-lg flex items-center justify-center text-gray-500">
          {review.image ? (
            <img src={review.image} alt={review.title} className="w-full h-full object-cover rounded-t-lg" />
          ) : (
            <span>Product Image</span>
          )}
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded capitalize">
              {review.category}
            </span>
            <span className="text-sm text-yellow-500">
              {'⭐'.repeat(Math.round(review.rating))}
            </span>
          </div>
          <h3 className="font-bold text-lg mb-2 text-gray-800 line-clamp-2">{review.title}</h3>
          <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-2">{review.excerpt}</p>
          <div className="flex items-center justify-between mt-auto">
            <span className="text-lg font-bold text-green-600">{review.price}</span>
            <span className="text-sm text-blue-600 hover:text-blue-800 font-semibold">
              Read Review →
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
