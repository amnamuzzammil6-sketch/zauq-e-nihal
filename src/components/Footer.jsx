import { Link } from 'react-router-dom'
import { SHOP } from '../config.js'
import { CATEGORIES, HAMPER } from '../data/products.js'
import { FacebookIcon, InstagramIcon, MailIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{SHOP.name}</p>
          <p>{SHOP.tagline}.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Shop</h2>
          {CATEGORIES.map((category) => <Link key={category.slug} to={`/shop/${category.slug}`}>{category.name}</Link>)}
          <Link to={`/product/${HAMPER.id}`}>Gift hamper</Link>
          <Link to="/#how-to-order">How to order</Link>
        </nav>
        <div className="footer-contact">
          <h2>Contact</h2>
          <a href={SHOP.instagramUrl} target="_blank" rel="noreferrer"><InstagramIcon />{SHOP.instagramHandle}</a>
          <a href={SHOP.facebookUrl} target="_blank" rel="noreferrer"><FacebookIcon />{SHOP.name}</a>
          <a href={`mailto:${SHOP.email}`}><MailIcon />{SHOP.email}</a>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {SHOP.name}</p>
    </footer>
  )
}
