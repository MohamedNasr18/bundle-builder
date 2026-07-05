import React from 'react'

export default function QuantityStepper({ quantity, onIncrement, onDecrement, min = 0 }) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onDecrement}
        disabled={quantity <= min}
        className="w-7 h-7 flex items-center justify-center rounded-md bg-gray-100 text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-200"
      >
        −
      </button>
      <span className="w-4 text-center font-medium">{quantity}</span>
      <button
        onClick={onIncrement}
        className="w-7 h-7 flex items-center justify-center rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200"
      >
        +
      </button>
    </div>
  )
}