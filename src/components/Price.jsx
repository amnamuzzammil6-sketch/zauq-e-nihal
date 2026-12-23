import { DISCOUNT_PERCENT } from '../config.js'
import { formatPrice, originalPrice, salePrice } from '../lib/price.js'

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
      {large && <span className="price-off">{DISCOUNT_PERCENT}% off</span>}
    </p>
  )
}
