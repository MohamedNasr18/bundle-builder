import React from 'react'
import ReviewLineItem from './ReviewLineItem'

export default function ReviewCategoryGroup({ title, items }) {
  if (!items || items.length === 0) return null

  return (
    <div className="border-b border-gray-200 py-2">
      <p className="text-xs uppercase text-gray-400 mb-1">{title}</p>
      {items.map((item) => (
       <ReviewLineItem
  key={item.key}
  thumbnail={item.thumbnail}
  name={item.name}
  quantity={item.quantity}
  price={item.price}
  compareAtPrice={item.compareAtPrice}
  priceLabel={item.priceLabel}
  showThumbnailContainer={item.showThumbnailContainer !== false}
  onIncrement={item.onIncrement}
  onDecrement={item.onDecrement}
/>
      ))}
    </div>
  )
}