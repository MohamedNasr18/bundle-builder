import React from 'react'
import useBundleStore from '../../store/useBundleStore'
import DiscountBadge from './DiscountBadge'
import VariantSelector from './VariantSelector'
import QuantityStepper from './QuantityStepper'
import PriceDisplay from './PriceDisplay'

export default function ProductCard({ product }) {
  const activeVariant = useBundleStore((state) => state.activeVariant[product.id])
  const quantities = useBundleStore((state) => state.quantities)
  const setActiveVariant = useBundleStore((state) => state.setActiveVariant)
  const incrementQuantity = useBundleStore((state) => state.incrementQuantity)
  const decrementQuantity = useBundleStore((state) => state.decrementQuantity)

  const hasVariants = product.variants && product.variants.length > 0
  const variantId = hasVariants ? activeVariant : 'default'
  const key = `${product.id}:${variantId}`
  const quantity = quantities[key] || 0

  const isSelected = quantity > 0

 return (
  <div
    className={`bg-white rounded-xl border p-3 flex flex-col sm:flex-row gap-3 sm:gap-4 h-full ${
      isSelected ? 'border-purple-500' : 'border-gray-200'
    }`}
  >
    <div className="flex-shrink-0 w-full sm:w-28 h-auto sm:h-full flex flex-row sm:flex-col items-center justify-center sm:justify-center gap-2">
      <div className="h-6 flex items-center">
        {product.badge && (
          <span className="bg-purple-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </div>
      <img
        src={`/images/${product.image}`}
        alt={product.title}
        className="h-16 sm:h-20 object-contain"
      />
    </div>

    <div className="flex flex-col gap-2 flex-1 min-w-0 justify-center">
      <div>
        <h3 className="font-semibold text-gray-900">{product.title}</h3>
        <p className="text-sm text-gray-500">
          {product.description}{' '}
          <a href={product.learnMoreUrl} className="text-purple-600 underline">
            Learn More
          </a>
        </p>
      </div>

      {hasVariants && (
        <VariantSelector
          variants={product.variants}
          activeVariantId={activeVariant}
          onSelect={(id) => setActiveVariant(product.id, id)}
        />
      )}

      <div className="flex items-center justify-between">
        <QuantityStepper
          quantity={quantity}
          onIncrement={() => incrementQuantity(product.id, variantId)}
          onDecrement={() => decrementQuantity(product.id, variantId)}
        />
        <PriceDisplay price={product.price} compareAtPrice={product.compareAtPrice} />
      </div>
    </div>
  </div>
)
}