import { Link } from 'react-router-dom'
import usePageTitle from '../lib/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="section page not-found">
      <img src="/brand/penguin.webp" alt="" width="220" height="220" />
      <h1>This page isn’t here</h1>
      <p>The product may have been removed, or the link has a typo.</p>
      <Link className="button" to="/">Go to the home page</Link>
    </section>
  )
}
