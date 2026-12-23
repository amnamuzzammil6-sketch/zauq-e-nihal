import { useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { byCategory, CATEGORIES } from '../data/products.js'
import usePageTitle from '../lib/usePageTitle.js'
import NotFound from './NotFound.jsx'

export default function Category() {
  const { slug } = useParams()
  const category = CATEGORIES.find((item) => item.slug === slug)
  usePageTitle(category?.name)
  if (!category) return <NotFound />
  return (
    <section className="section page">
      <div className="page-head">
        <h1>{category.name}</h1>
        <p>{category.text}</p>
      </div>
      <div className="grid">
        {byCategory(slug).map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}
