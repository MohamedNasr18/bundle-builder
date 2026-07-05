export function getLineTotal(product, variantId, quantity) {
  return product.price * quantity
}

export function getLineCompareAtTotal(product, variantId, quantity) {
  const unitPrice = product.compareAtPrice || product.price
  return unitPrice * quantity
}

export function getCartSubtotal(selectedLines) {
  return selectedLines.reduce((sum, line) => sum + line.price * line.quantity, 0)
}

export function getCartCompareAtTotal(selectedLines) {
  return selectedLines.reduce((sum, line) => {
    const unitPrice = line.compareAtPrice || line.price
    return sum + unitPrice * line.quantity
  }, 0)
}

export function getSavings(compareAtTotal, total) {
  return compareAtTotal - total
}

export function formatPrice(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) return ''
  return `$${amount.toFixed(2)}`
}