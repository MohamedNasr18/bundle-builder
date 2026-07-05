import React from 'react'

export default function VariantSelector({ variants, activeVariantId, onSelect }) {
  if (!variants || variants.length === 0) return null

  return (
    <div className="flex gap-2 flex-nowrap">
      {variants.map((variant) => (
        <button
  key={variant.id}
  onClick={() => onSelect(variant.id)}
  className={`flex items-center gap-1 justify-center rounded-[2px] border-[0.5px] text-xs ${
    variant.id === activeVariantId
      ? 'border-green-500 bg-green-50'
      : 'border-gray-300 bg-white'
  }`}
  style={{ width: '65px', height: '26px', paddingTop: '1px', paddingBottom: '1px', paddingLeft: '3px', paddingRight: '3px' }}
>
  <img
  src={`/images/variants/${variant.swatchImage}`}
  alt={variant.label}
  className="w-4 h-4 object-contain flex-shrink-0"
/>
  <span className="truncate">{variant.label}</span>
</button>
      ))}
    </div>
  )
}