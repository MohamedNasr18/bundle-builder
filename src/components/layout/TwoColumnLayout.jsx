import React from 'react'
import Accordion from '../builder/Accordion'
import ReviewPanel from '../review/ReviewPanel'

export default function TwoColumnLayout() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      <h1 className="lg:hidden text-2xl font-bold text-center mb-6">Let's get started!</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">
        <div>
          <Accordion />
        </div>
        <div>
          <ReviewPanel />
        </div>
      </div>
    </div>
  )
}