import { useEffect } from 'react'
import { SHOP } from '../config.js'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SHOP.name}` : `${SHOP.name} | Baby clothing and essentials`
  }, [title])
}
