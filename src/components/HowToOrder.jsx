import { SHOP } from '../config.js'

export default function HowToOrder() {
  return (
    <section className="section how" id="how-to-order">
      <h2>How to order</h2>
      <ol>
        <li><h3>Fill your bag</h3><p>Choose the pieces you like and add them to your bag.</p></li>
        <li><h3>Open the chat</h3><p>Pick Instagram or Facebook. Your order is copied for you.</p></li>
        <li><h3>Paste and send</h3><p>Add your address. We confirm size, stock and delivery in the chat.</p></li>
      </ol>
      <p className="how-note">Orders are taken only on{' '}
        <a href={SHOP.instagramUrl} target="_blank" rel="noreferrer">Instagram</a> and{' '}
        <a href={SHOP.facebookUrl} target="_blank" rel="noreferrer">Facebook</a>.
      </p>
    </section>
  )
}
