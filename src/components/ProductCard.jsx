import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DISCOUNT_PERCENT } from '../config.js'
import Price from './Price.jsx'

export default function ProductCard({ product }) {
  const [colour, setColour] = useState(product.colours[0])
  const link = `/product/${product.id}?colour=${encodeURIComponent(colour.name)}`
  return (
    <article className="card">
      <div className="card-image">
        <img src={colour.image} alt="" loading="lazy" width="800" height="1000" />
        {!product.fixedPrice && <span className="badge">{DISCOUNT_PERCENT}% off</span>}
      </div>
      {product.colours.length > 1 && (
        <div className="dots" role="group" aria-label={`Colours of ${product.name}`}>
          {product.colours.map((item) => (
            <button key={item.name} type="button" onClick={() => setColour(item)} aria-label={item.name} aria-pressed={item === colour} title={item.name}>
              <span style={{ background: item.dot }} />
            </button>
          ))}
        </div>
      )}
      <h3><Link to={link}>{product.name}</Link></h3>
      <Price product={product} />
    </article>
  )
}
