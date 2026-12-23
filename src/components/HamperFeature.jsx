import { Link } from 'react-router-dom'
import { useBag } from '../context/BagContext.jsx'
import { HAMPER, HAMPER_ITEMS } from '../data/products.js'
import Price from './Price.jsx'

export default function HamperFeature() {
  const { addToBag } = useBag()
  return (
    <section className="hamper" id="hamper">
      <div className="hamper-inner">
        <img src="/products/hamper-pink.webp" alt="Pink gift hamper with a teddy bear, towels, booties and bath bottles" loading="lazy" />
        <div>
          <h2>{HAMPER.name}</h2>
          <p className="lead">Everything below, personalised with the baby’s name and arranged in a reusable pink bucket.</p>
          <ul className="hamper-list">
            {HAMPER_ITEMS.map(([item]) => <li key={item}>{item}</li>)}
          </ul>
          <Price product={HAMPER} large />
          <div className="button-row">
            <button className="button" onClick={() => addToBag({ id: HAMPER.id, colour: HAMPER.colours[0].name })}>Add hamper to bag</button>
            <Link className="button button-quiet" to={`/product/${HAMPER.id}`}>Hamper details</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
