import React, { useState } from 'react'

export default function CheckoutActions() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleCheckout = () => {
    alert('Checkout is not implemented in this prototype.')
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handleCheckout}
        className="w-full bg-brand text-white font-semibold py-3 rounded-md hover:bg-purple-800"
      >
        Checkout
      </button>
      <button onClick={handleSave} className="text-sm text-gray-600 underline">
        {saved ? 'Saved!' : 'Save my system for later'}
      </button>
    </div>
  )
}