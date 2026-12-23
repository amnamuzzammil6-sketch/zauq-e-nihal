import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { DISCOUNT_PERCENT, SHOP } from '../config.js'
import { HAMPER } from '../data/products.js'
import Price from './Price.jsx'
import { NextIcon, PauseIcon, PlayIcon, PrevIcon } from './Icons.jsx'

const SECONDS = [7, 20, 8] // how long each slide stays; the video is 20 seconds long
const NAMES = ['Welcome', 'Winter sets video', 'Gift hamper']

export default function Hero() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const video = useRef(null)
  const go = (index) => setActive((index + SECONDS.length) % SECONDS.length)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => go(active + 1), SECONDS[active] * 1000)
    return () => clearTimeout(timer)
  }, [active, playing])

  useEffect(() => {
    if (active === 1) video.current.currentTime = 0
  }, [active])

  useEffect(() => {
    if (active === 1 && playing) video.current.play().catch(() => {})
    else video.current.pause()
  }, [active, playing])

  const slide = (index, name) => ({
    className: `slide ${name}${active === index ? ' slide-active' : ''}`,
    inert: active !== index,
    role: 'group',
    'aria-label': `${index + 1} of ${SECONDS.length}: ${NAMES[index]}`,
  })

  return (
    <section className="hero" aria-label="Featured">
      <div className="slides">
        <div {...slide(0, 'slide-banner')}>
          <img className="banner-wide" src="/brand/banner.webp" alt={`${SHOP.name}. ${SHOP.tagline}.`} width="1600" height="594" />
          <img className="banner-penguin" src="/brand/penguin.webp" alt="" width="900" height="900" />
          <div className="banner-copy">
            <h1>{SHOP.tagline}</h1>
            <p>Clothing and essentials for babies and their mothers.</p>
          </div>
          <div className="button-row">
            <Link className="button" to="/shop/baby-boy">Shop baby boy</Link>
            <Link className="button" to="/shop/baby-girl">Shop baby girl</Link>
          </div>
        </div>

        <div {...slide(1, 'slide-video')}>
          <div className="slide-copy">
            <h2>Wrapped up for winter</h2>
            <p>Quilted sets and soft knits for the cold months, now {DISCOUNT_PERCENT}% off.</p>
            <Link className="button" to="/product/quilted-winter-set">See the quilted set</Link>
          </div>
          <div className="video-stage">
            <img src="/products/quilted-mint.webp" alt="" />
            <video ref={video} src="/brand/slider.mp4" poster="/brand/slider-poster.jpg" muted loop playsInline preload="metadata" aria-label="Babies wearing Zauq-e-Nihal winter outfits" />
            <img src="/products/pompom-brown.webp" alt="" />
          </div>
        </div>

        <div {...slide(2, 'slide-hamper')}>
          <img src="/products/hamper-pink.webp" alt="Pink gift hamper with a teddy bear, towels, booties and bath bottles" />
          <div className="slide-copy">
            <h2>A gift hamper for her first days</h2>
            <p>Sixteen gifts, arranged and wrapped ready to give.</p>
            <Price product={HAMPER} large />
            <Link className="button" to={`/product/${HAMPER.id}`}>See what’s inside</Link>
          </div>
        </div>
      </div>

      <div className="hero-controls">
        <button className="icon-button" onClick={() => go(active - 1)} aria-label="Previous slide"><PrevIcon /></button>
        {NAMES.map((name, index) => (
          <button key={name} className="dot" onClick={() => go(index)} aria-label={`Show slide: ${name}`} aria-current={active === index} />
        ))}
        <button className="icon-button" onClick={() => go(active + 1)} aria-label="Next slide"><NextIcon /></button>
        <button className="icon-button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slider' : 'Play slider'}>{playing ? <PauseIcon /> : <PlayIcon />}</button>
      </div>
    </section>
  )
}
