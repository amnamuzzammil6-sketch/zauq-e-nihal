import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import HamperFeature from '../components/HamperFeature.jsx'
import HowToOrder from '../components/HowToOrder.jsx'
import ProductRow from '../components/ProductRow.jsx'
import { CATEGORIES } from '../data/products.js'
import usePageTitle from '../lib/usePageTitle.js'

export default function Home() {
  usePageTitle()
  const [boy, girl, essentials, bathing, mother] = CATEGORIES
  return (
    <>
      <Hero />
      <nav className="tiles" aria-label="Categories">
        {CATEGORIES.map((category) => (
          <Link key={category.slug} to={`/shop/${category.slug}`}>
            <img src={category.image} alt="" width="600" height="600" />
            <span>{category.name}</span>
          </Link>
        ))}
      </nav>
      <ProductRow category={boy} />
      <ProductRow category={girl} />
      <HamperFeature />
      <ProductRow category={essentials} />
      <ProductRow category={bathing} />
      <ProductRow category={mother} />
      <HowToOrder />
    </>
  )
}
