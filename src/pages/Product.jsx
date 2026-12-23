import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Price from '../components/Price.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { useBag } from '../context/BagContext.jsx'
import { byCategory, CATEGORIES, findProduct, HAMPER_ITEMS, HAMPER_PACKAGING } from '../data/products.js'
import { formatPrice } from '../lib/price.js'
import usePageTitle from '../lib/usePageTitle.js'
import NotFound from './NotFound.jsx'

export default function Product() {
  const { id } = useParams()
  const [search] = useSearchParams()
  const product = findProduct(id)
  usePageTitle(product?.name)
  return product ? <ProductView key={id} product={product} startColour={search.get('colour')} /> : <NotFound />
}

function ProductView({ product, startColour }) {
  const { addToBag } = useBag()
  const { colours, photos, sizes } = product
  const available = colours.filter((item) => !item.soldOut)
  const [colour, setColour] = useState(available.find((item) => item.name === startColour) ?? available[0])
  const [image, setImage] = useState(colour?.image ?? colours[0].image)
  const [size, setSize] = useState('')

  const category = CATEGORIES.find((item) => item.slug === product.categories[0])
  const related = category ? byCategory(category.slug).filter((item) => item.id !== product.id).slice(0, 4) : []
  const gallery = [colour?.image ?? colours[0].image, ...photos]

  function pickColour(item) {
    setColour(item)
    setImage(item.image)
  }

  function submit(event) {
    event.preventDefault()
    addToBag({ id: product.id, colour: colour.name, size })
  }

  return (
    <>
      <div className="product">
        <div className="gallery">
          <img className="gallery-main" src={image} alt={colours.length > 1 ? `${product.name} in ${colour?.name}` : product.name} width="800" height="1000" />
          {gallery.length > 1 && (
            <div className="thumbs">
              {gallery.map((src, index) => (
                <button key={src} type="button" onClick={() => setImage(src)} aria-label={`Show photo ${index + 1}`} aria-current={src === image}>
                  <img src={src} alt="" width="76" height="95" />
                </button>
              ))}
            </div>
          )}
        </div>

        <form className="product-info" onSubmit={submit}>
          {category && <Link className="text-link" to={`/shop/${category.slug}`}>{category.name}</Link>}
          <h1>{product.name}</h1>
          <Price product={product} large />
          <p className="lead">{product.description}</p>

          {colours.length > 1 && (
            <fieldset>
              <legend>Colour: <span>{colour?.name ?? 'sold out'}</span></legend>
              <div className="colour-choices">
                {colours.map((item) => (
                  <label key={item.name}>
                    <input type="radio" name="colour" checked={colour === item} disabled={item.soldOut} onChange={() => pickColour(item)} />
                    <span className="colour-card">
                      <img src={item.image} alt="" width="84" height="105" />
                      {item.name}
                      {item.soldOut && <small>Sold out</small>}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {sizes && (
            <fieldset>
              <legend>Size</legend>
              <div className="choices">
                {sizes.map((item) => (
                  <label key={item}>
                    <input type="radio" name="size" required checked={size === item} onChange={() => setSize(item)} />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
              <small className="hint">Not sure? Pick the closest size and we help you in chat.</small>
            </fieldset>
          )}

          <button className="button button-wide" disabled={!colour}>{colour ? 'Add to bag' : 'Sold out'}</button>
          <p className="product-note">You place the order on Instagram or Facebook after adding to your bag.</p>

          {product.isHamper && <HamperPrices />}
        </form>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head"><h2>More in {category.name}</h2></div>
          <div className="grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </section>
      )}
    </>
  )
}

const add = (rows) => rows.reduce((sum, [, price]) => sum + price, 0)

function HamperPrices() {
  const groups = [
    ['Inside the hamper', HAMPER_ITEMS, 'Gift items subtotal'],
    ['Packaging', HAMPER_PACKAGING, 'Premium packaging'],
  ]
  return (
    <div className="hamper-prices">
      {groups.map(([title, rows, totalLabel]) => (
        <table key={title}>
          <caption>{title}</caption>
          <thead className="sr-only"><tr><th>Item</th><th>Price</th></tr></thead>
          <tbody>{rows.map(([item, price]) => <tr key={item}><td>{item}</td><td>{formatPrice(price)}</td></tr>)}</tbody>
          <tfoot><tr><td>{totalLabel}</td><td>{formatPrice(add(rows))}</td></tr></tfoot>
        </table>
      ))}
      <p className="hamper-total"><span>Grand total</span><strong>{formatPrice(add(HAMPER_ITEMS) + add(HAMPER_PACKAGING))}</strong></p>
    </div>
  )
}
