import React from 'react'
import QuantityStepper from '../product/QuantityStepper'
import PriceDisplay from '../product/PriceDisplay'

export default function ReviewLineItem({ thumbnail, name, quantity, price, compareAtPrice, priceLabel, onIncrement, onDecrement, showThumbnailContainer = true }) {
  const interactive = !!(onIncrement && onDecrement)

  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        {showThumbnailContainer ? (
          <div className="w-10 h-10 flex items-center justify-center bg-white rounded-lg flex-shrink-0">
            <img src={`/images/${thumbnail}`} alt={name} className="w-7 h-7 object-contain" />
          </div>
        ) : (
          <img src={`/images/${thumbnail}`} alt={name} className="w-8 h-8 object-contain flex-shrink-0" />
        )}
       {name === 'Cam Unlimited' ? (
  <span style={{ fontSize: '16px', fontWeight: 400, lineHeight: '100%', letterSpacing: '-0.2%' }}>
    <span className="text-gray-900">Cam</span>{' '}
    <span className="text-brand">Unlimited</span>
    </span>
       ) : (
      <span className="text-sm text-gray-800">{name}</span>
         )}
      </div>
      <div className="flex items-center gap-4">
        {interactive && (
  <QuantityStepper quantity={quantity} onIncrement={onIncrement} onDecrement={onDecrement} />
)}
        <PriceDisplay price={price} compareAtPrice={compareAtPrice} priceLabel={priceLabel} variant="review" />
      </div>
    </div>
  )
}