import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { DISCOUNT_PERCENT, SHOP } from '../config.js'
import { CATEGORIES, HAMPER } from '../data/products.js'
import { useBag } from '../context/BagContext.jsx'
import { BagIcon, CloseIcon, FacebookIcon, InstagramIcon, MenuIcon } from './Icons.jsx'

export default function Header() {
  const { count, openBag } = useBag()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location])

  return (
    <>
      <p className="notice">{DISCOUNT_PERCENT}% off clothing and essentials. Order on Instagram or Facebook.</p>
      <header className="header">
        <div className="header-inner">
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
          <Link to="/" className="logo" aria-label={`${SHOP.name} home`}>
            <img src="/brand/penguin.webp" alt="" width="56" height="56" />
            <span>{SHOP.name}</span>
          </Link>
          <nav id="site-nav" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Shop">
            {CATEGORIES.map((category) => (
              <NavLink key={category.slug} to={`/shop/${category.slug}`}>{category.name}</NavLink>
            ))}
            <NavLink to={`/product/${HAMPER.id}`}>Gift hamper</NavLink>
          </nav>
          <div className="header-actions">
            <a className="icon-button social-top" href={SHOP.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a className="icon-button social-top" href={SHOP.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <button className="icon-button bag-button" onClick={openBag} aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`}>
              <BagIcon />
              {count > 0 && <span className="bag-count">{count}</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
