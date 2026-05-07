import React from 'react'
import { Star } from 'lucide-react'

export default function StarRating({ rating, reviews, size = 16 }) {
  const fullStars = Math.floor(rating)
  const hasHalf = rating - fullStars >= 0.5
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0)

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`f${i}`} size={size} className="fill-ajko-purple text-ajko-purple" />
        ))}
        {hasHalf && (
          <svg width={size} height={size} viewBox="0 0 24 24" className="text-ajko-purple">
            <defs>
              <linearGradient id="halfStar">
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <path fill="url(#halfStar)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}
        {[...Array(Math.max(0, emptyStars))].map((_, i) => (
          <Star key={`e${i}`} size={size} className="text-ajko-border" />
        ))}
      </div>
      {reviews && (
        <span className="text-sm text-ajko-muted ml-1">
          {rating} <span className="text-ajko-muted/60">({reviews} reviews)</span>
        </span>
      )}
    </div>
  )
}
