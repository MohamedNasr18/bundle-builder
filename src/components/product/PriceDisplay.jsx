import React from 'react'
import { formatPrice } from '../../utils/pricing'

export default function PriceDisplay({ price, compareAtPrice, priceLabel, variant = 'card' }) {
  const priceColorClass = variant === 'review' ? 'text-brand' : 'text-[#575757]'

  return (
    <div className="flex flex-col items-end">
      {compareAtPrice && (!price || compareAtPrice > price) && (
        <span className={`line-through text-sm ${variant === 'review' ? 'text-[#6F7882]' : 'text-red-500'}`}>
          {formatPrice(compareAtPrice)}
         </span>
      )}
      <span className={`font-semibold text-lg ${priceColorClass}`}>
        {priceLabel ? priceLabel : formatPrice(price)}
      </span>
    </div>
  )
}