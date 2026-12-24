import { MARKUP, DISCOUNT_PERCENT } from '../config.js'

// Final price = Temu price (basePrice) + MARKUP.
// Original price is worked back from it, so that DISCOUNT_PERCENT off is exact.
// The hamper (fixedPrice) sells at exactly basePrice.
export const salePrice = (product) => product.basePrice + (product.fixedPrice ? 0 : MARKUP)

export const originalPrice = (product) =>
  product.fixedPrice ? product.basePrice : Math.round((salePrice(product) * 100) / (100 - DISCOUNT_PERCENT))

export const discountAmount = (product) => originalPrice(product) - salePrice(product)

export const formatPrice = (amount) => `Rs. ${amount.toLocaleString('en-US')}`