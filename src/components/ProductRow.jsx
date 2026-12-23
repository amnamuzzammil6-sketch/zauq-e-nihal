import { Link } from 'react-router-dom'
import { byCategory } from '../data/products.js'
import ProductCard from './ProductCard.jsx'

export default function ProductRow({ category }) {
  const products = byCategory(category.slug)
  return (
    <section className="section" id={category.slug}>
      <div className="section-head">
        <div>
          <h2>{category.name}</h2>
          <p>{category.text}</p>
        </div>
        <Link className="text-link" to={`/shop/${category.slug}`}>See all {products.length}<span className="sr-only"> in {category.name}</span></Link>
      </div>
      <div className="grid">
        {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}
