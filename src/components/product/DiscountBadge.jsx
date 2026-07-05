import React from 'react'

export default function DiscountBadge({ text }) {
  if (!text) return null

  return (
    <span className="absolute top-3 left-3 bg-brand text-white text-xs font-semibold px-3 py-1 rounded-full">
      {text}
    </span>
  )
}