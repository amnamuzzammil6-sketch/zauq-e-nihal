import { MARKUP, DISCOUNT_PERCENT } from '../config.js'

// Products with fixedPrice (the hamper) sell at exactly basePrice, with no markup and no discount.
export const originalPrice = (product) => product.basePrice + (product.fixedPrice ? 0 : MARKUP)

export const salePrice = (product) =>
  product.fixedPrice ? product.basePrice : Math.round((originalPrice(product) * (100 - DISCOUNT_PERCENT)) / 100)

export const formatPrice = (amount) => `Rs. ${amount.toLocaleString('en-US')}`
