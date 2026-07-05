import React from 'react'
import useBundleStore from '../../store/useBundleStore'
import AccordionStep from './AccordionStep'
import productsData from '../../data/products.json'

export default function Accordion() {
  const openSteps = useBundleStore((state) => state.openSteps)
const toggleStep = useBundleStore((state) => state.toggleStep)
const openStep = useBundleStore((state) => state.openStep)
  const quantities = useBundleStore((state) => state.quantities)

  const { steps, products } = productsData
  const productsById = Object.fromEntries(products.map((p) => [p.id, p]))

  const getSelectedCount = (step) => {
    let count = 0
    step.productIds.forEach((productId) => {
      const product = productsById[productId]
      const variantIds = product.variants?.length
        ? product.variants.map((v) => v.id)
        : ['default']
      const hasAny = variantIds.some((vId) => (quantities[`${productId}:${vId}`] || 0) > 0)
      if (hasAny) count += 1
    })
    return count
  }

  return (
    <div>
      {steps.map((step, index) => {
        const stepProducts = step.productIds.map((id) => productsById[id])
        const nextStep = steps[index + 1]
        return (
          <AccordionStep
            key={step.id}
            step={step}
            products={stepProducts}
            selectedCount={getSelectedCount(step)}
            isOpen={!!openSteps[step.id]}
            onToggle={() => toggleStep(step.id)}
            onNext={nextStep ? () => openStep(nextStep.id) : null}
            nextLabel={nextStep?.title.replace('Choose ', '').replace('Add ', '')}
          />
        )
      })}
    </div>
  )
}