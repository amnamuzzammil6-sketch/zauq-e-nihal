import { DISCOUNT_PERCENT } from '../config.js'
import { discountAmount, formatPrice, originalPrice, salePrice } from '../lib/price.js'

export default function Price({ product, large = false }) {
  if (product.fixedPrice) {
    return <p className={large ? 'price price-large' : 'price'}><strong>{formatPrice(product.basePrice)}</strong></p>
  }
  return (
    <p className={large ? 'price price-large' : 'price'}>
      <span className="sr-only">Sale price </span>
      <strong>{formatPrice(salePrice(product))}</strong>
      <span className="sr-only">, original price </span>
      <s>{formatPrice(originalPrice(product))}</s>
      <span className="price-off">Save {formatPrice(discountAmount(product))}{large && ` (${DISCOUNT_PERCENT}% off)`}</span>
    </p>
  )
}