import React from 'react'
import { formatPrice } from '../../utils/pricing'

export default function TotalsSummary({ compareAtTotal, total, savingsText, financingText }) {
  return (
    <div className="py-4 border-t border-gray-200">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs bg-brand text-white px-2 py-1 rounded-md">
          {financingText}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-gray-400 line-through">{formatPrice(compareAtTotal)}</span>
        <span className="text-2xl font-bold text-brand">{formatPrice(total)}</span>
      </div>
      <p className="text-green-600 text-sm mt-1">{savingsText}</p>
    </div>
  )
}