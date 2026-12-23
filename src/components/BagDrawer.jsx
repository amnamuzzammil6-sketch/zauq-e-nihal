import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SHOP } from '../config.js'
import { useBag } from '../context/BagContext.jsx'
import { copyText, orderMessage } from '../lib/order.js'
import { formatPrice } from '../lib/price.js'
import { CloseIcon, FacebookIcon, InstagramIcon } from './Icons.jsx'

export default function BagDrawer() {
  const { lines, total, isOpen, closeBag, setQuantity } = useBag()
  const dialog = useRef(null)
  const [status, setStatus] = useState('')
  const message = orderMessage(lines, total)

  useEffect(() => {
    if (isOpen && !dialog.current.open) dialog.current.showModal()
    if (!isOpen && dialog.current.open) dialog.current.close()
  }, [isOpen])

  useEffect(() => setStatus(''), [lines])

  const copyOrder = () =>
    setStatus(copyText(message) ? 'Order copied. Paste it into the chat and send.' : 'Copying was blocked. Copy the message below yourself.')

  return (
    <dialog ref={dialog} className="bag" aria-labelledby="bag-title" onClose={closeBag} onClick={(event) => event.target === dialog.current && closeBag()}>
      <div className="bag-panel">
        <div className="bag-head">
          <h2 id="bag-title">Your bag</h2>
          <button className="icon-button" onClick={closeBag} aria-label="Close bag"><CloseIcon /></button>
        </div>

        {lines.length === 0 ? (
          <div className="bag-empty">
            <p>Your bag is empty. Add something small and lovely.</p>
            <Link className="button" to="/shop/baby-boy" onClick={closeBag}>Shop baby boy</Link>
            <Link className="button" to="/shop/baby-girl" onClick={closeBag}>Shop baby girl</Link>
          </div>
        ) : (
          <>
            <ul className="bag-lines">
              {lines.map((line) => (
                <li key={line.key}>
                  <img src={(line.product.colours.find((item) => item.name === line.colour) ?? line.product.colours[0]).image} alt="" width="84" height="105" />
                  <div>
                    <Link to={`/product/${line.id}`} onClick={closeBag}>{line.product.name}</Link>
                    <p>{[line.product.colours.length > 1 && line.colour, line.size].filter(Boolean).join(', ')}</p>
                    <div className="bag-line-foot">
                      <div className="stepper">
                        <button onClick={() => setQuantity(line.key, line.quantity - 1)} aria-label={line.quantity === 1 ? `Remove ${line.product.name}` : `One less ${line.product.name}`}>−</button>
                        <span aria-label="Quantity">{line.quantity}</span>
                        <button onClick={() => setQuantity(line.key, line.quantity + 1)} aria-label={`One more ${line.product.name}`}>+</button>
                      </div>
                      <strong>{formatPrice(line.lineTotal)}</strong>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="bag-foot">
              <p className="bag-total"><span>Total</span><strong>{formatPrice(total)}</strong></p>
              <p className="bag-help">Choose where to order. We copy your order, you paste it into the chat. Delivery is confirmed there.</p>
              <a className="button" href={SHOP.instagramChatUrl} target="_blank" rel="noreferrer" onClick={copyOrder}><InstagramIcon />Order on Instagram</a>
              <a className="button button-blue" href={SHOP.facebookChatUrl} target="_blank" rel="noreferrer" onClick={copyOrder}><FacebookIcon />Order on Facebook</a>
              <p className="bag-status" role="status">{status}</p>
              <details>
                <summary>See the order message</summary>
                <pre tabIndex="0">{message}</pre>
              </details>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
