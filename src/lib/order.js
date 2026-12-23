import { SHOP } from '../config.js'
import { formatPrice } from './price.js'

export function orderMessage(lines, total) {
  const items = lines.map((line, i) => {
    const details = [line.product.colours.length > 1 && `Colour: ${line.colour}`, line.size && `Size: ${line.size}`].filter(Boolean)
    const extra = details.length ? ` (${details.join(', ')})` : ''
    return `${i + 1}. ${line.product.name}${extra} x ${line.quantity} = ${formatPrice(line.lineTotal)}`
  })
  return [
    `Assalam o Alaikum ${SHOP.name}, I would like to order:`,
    '',
    ...items,
    '',
    `Total: ${formatPrice(total)}`,
    '',
    'Name:',
    'Phone:',
    'Delivery address:',
  ].join('\n')
}

// Copies straight away, so it finishes before the chat opens in a new tab.
export function copyText(text) {
  const box = document.createElement('textarea')
  box.value = text
  box.setAttribute('readonly', '')
  box.style.cssText = 'position:fixed;top:0;opacity:0'
  // Inside an open dialog, only elements in that dialog can be selected.
  ;(document.querySelector('dialog[open]') ?? document.body).appendChild(box)
  box.select()
  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }
  box.remove()
  return copied
}
