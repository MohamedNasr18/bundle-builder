import React from 'react'
import ProductCard from '../product/ProductCard'

export default function AccordionStep({ step, products, selectedCount, isOpen, onToggle, onNext, nextLabel }) {
  return (
    <div className={`rounded-xl mb-4 overflow-hidden ${isOpen ? 'bg-[#EDF4FF]' : 'bg-white border border-gray-200'}`}>
      <button
  onClick={onToggle}
  className="w-full flex items-center justify-between py-3 px-3 md:py-4 md:px-5"
>
        <div className="flex items-center gap-3">
          <span className="w-6 h-6 flex items-center justify-center bg-white rounded-md text-xs">
            {step.stepNumber}
          </span>
          <span className="font-semibold text-gray-900">{step.title}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-brand">
          {isOpen ? `${selectedCount} selected` : ''}
          <span>{isOpen ? '▲' : '▼'}</span>
        </div>
      </button>

      {isOpen && (
        <div className="px-3 pb-4 md:px-5 md:pb-6">
        <div className="grid grid-cols-1 sm:[grid-template-columns:repeat(auto-fit,minmax(260px,1fr))] gap-4 items-stretch">
              {products.map((product) => (
  <div key={product.id} className="w-full h-full">
    <ProductCard product={product} />
  </div>
))}
          </div>

          {onNext && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={onNext}
                className="px-6 py-2 border border-brand text-brand rounded-md font-medium hover:bg-white"
              >
                Next: {nextLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}