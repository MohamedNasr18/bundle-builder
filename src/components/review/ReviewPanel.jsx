import React from 'react'
import useBundleStore from '../../store/useBundleStore'
import productsData from '../../data/products.json'
import ReviewCategoryGroup from './ReviewCategoryGroup'
import CheckoutActions from './CheckoutActions'
import { getCartSubtotal, getCartCompareAtTotal } from '../../utils/pricing'
import PriceDisplay from '../product/PriceDisplay'
import { formatPrice } from '../../utils/pricing'

export default function ReviewPanel() {
  const quantities = useBundleStore((state) => state.quantities)
  const incrementQuantity = useBundleStore((state) => state.incrementQuantity)
  const decrementQuantity = useBundleStore((state) => state.decrementQuantity)

  const { products, prepopulatedReviewItems, summary } = productsData
  const productsById = Object.fromEntries(products.map((p) => [p.id, p]))

  const liveLines = []
  products.forEach((product) => {
    const variantIds = product.variants?.length ? product.variants.map((v) => v.id) : ['default']
    variantIds.forEach((variantId) => {
      const qty = quantities[`${product.id}:${variantId}`] || 0
      if (qty > 0) {
        const variantLabel = product.variants?.find((v) => v.id === variantId)?.label
        const displayName = variantLabel ? `${product.title} — ${variantLabel}` : product.title
        const variantObj = product.variants?.find((v) => v.id === variantId)
        const thumbnailImage = variantObj?.swatchImage ? `variants/${variantObj.swatchImage}` : product.image

        liveLines.push({
          key: `${product.id}:${variantId}`,
          category: product.category || 'Cameras',
          name: displayName,
          thumbnail: thumbnailImage,
          quantity: qty,
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          onIncrement: () => incrementQuantity(product.id, variantId),
          onDecrement: () => decrementQuantity(product.id, variantId)
        })
      }
    })
  })

  const staticLines = prepopulatedReviewItems.map((item, index) => ({
    key: `static-${index}`,
    category: item.category,
    name: item.name,
    thumbnail: item.thumbnail,
    quantity: item.quantity,
    price: item.price,
    compareAtPrice: item.compareAtPrice,
    priceLabel: item.priceLabel,
    showThumbnailContainer: item.productId !== 'cam-unlimited'
  }))

  const allLines = [...liveLines, ...staticLines]
  const categories = ['Cameras', 'Sensors', 'Accessories', 'Plan']

  const linesByCategory = categories.map((category) => ({
    title: category,
    items: allLines.filter((line) => line.category === category)
  }))

  const liveSubtotal = getCartSubtotal(liveLines)
  const liveCompareAtSubtotal = getCartCompareAtTotal(liveLines)

  return (
    <div className="bg-[#EDF4FF] rounded-xl p-6">
      <span className="text-xs font-semibold text-[#484848] uppercase tracking-wide">REVIEW</span>
      <h2 className="text-xl font-bold mb-1">Your security system</h2>
      <p className="text-sm text-gray-500 mb-4">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      {linesByCategory.map((group) => (
        <ReviewCategoryGroup key={group.title} title={group.title} items={group.items} />
      ))}

      <div className="flex items-center gap-3 py-3 border-b border-gray-200">
        <div className="w-12 h-12 flex items-center justify-center bg-white rounded-lg">
          <img src={`/images/${summary.shipping.icon}`} alt={summary.shipping.label} className="w-8 h-8 object-contain" />
        </div>
        <span className="text-gray-900">{summary.shipping.label}</span>
        <div className="ml-auto">
          <PriceDisplay
            price={summary.shipping.price}
            compareAtPrice={summary.shipping.compareAtPrice}
            priceLabel={summary.shipping.priceLabel}
            variant="review"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 py-5">
  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
    <img
      src={`/images/${summary.guaranteeBadgeImage}`}
      alt={summary.guaranteeBadgeText}
      className="w-14 h-14 sm:w-24 sm:h-24 object-contain flex-shrink-0"
    />
    <div className="min-w-0">
      <p className="font-semibold text-gray-900 text-sm sm:text-base">{summary.guaranteeHeading}</p>
      <p className="text-xs sm:text-sm text-gray-500 mt-1">{summary.guaranteeBody}</p>
    </div>
  </div>

  <div className="text-right flex-shrink-0">
    <span className="inline-block text-xs sm:text-sm bg-brand text-white px-2 sm:px-4 py-1 sm:py-2 rounded-full whitespace-nowrap mb-2">
      {summary.financingText}
    </span>
    <div className="flex items-center gap-2 flex-wrap justify-end">
      <span className="text-[#6F7882] line-through text-sm sm:text-lg">{formatPrice(summary.compareAtTotal)}</span>
      <span className="text-xl sm:text-3xl font-bold text-brand">{formatPrice(summary.total)}</span>
    </div>
  </div>
</div>

      <p className="text-emerald-600 text-center font-medium py-3">{summary.savingsText}</p>

      <CheckoutActions />
    </div>
  )
}