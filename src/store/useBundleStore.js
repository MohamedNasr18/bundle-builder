import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useBundleStore = create(
  persist(
    (set, get) => ({
      openSteps: { cameras: true },
      activeVariant: {},
      quantities: {},

      toggleStep: (stepId) =>
  set((state) => ({
    openSteps: { ...state.openSteps, [stepId]: !state.openSteps[stepId] }
  })),

openStep: (stepId) =>
  set((state) => ({
    openSteps: { ...state.openSteps, [stepId]: true }
  })),

      setActiveVariant: (productId, variantId) =>
        set((state) => ({
          activeVariant: { ...state.activeVariant, [productId]: variantId }
        })),

      incrementQuantity: (productId, variantId) =>
        set((state) => {
          const key = `${productId}:${variantId}`
          return {
            quantities: {
              ...state.quantities,
              [key]: (state.quantities[key] || 0) + 1
            }
          }
        }),

      decrementQuantity: (productId, variantId) =>
        set((state) => {
          const key = `${productId}:${variantId}`
          const current = state.quantities[key] || 0
          return {
            quantities: {
              ...state.quantities,
              [key]: Math.max(0, current - 1)
            }
          }
        }),

      setQuantity: (productId, variantId, value) =>
        set((state) => ({
          quantities: {
            ...state.quantities,
            [`${productId}:${variantId}`]: Math.max(0, value)
          }
        }))
    }),
    { name: 'bundle-builder-storage' }
  )
)

export default useBundleStore