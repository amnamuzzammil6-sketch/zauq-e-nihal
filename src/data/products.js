// Every product on the website lives in this file.
//
// To add one: put its photos in public/products, copy a block below and edit it.
//   id          unique, lowercase, used in the web address
//   categories  any of: baby-boy, baby-girl, essentials, bathing, mother-care
//   basePrice   your price BEFORE the markup and discount set in src/config.js
//   fixedPrice  true sells at exactly basePrice, with no markup and no discount
//   colours     [name, dot colour, photo]. Delete a line if you do not stock that colour,
//               or add 'sold out' as a fourth value to show it crossed out.
//   sizes       choices the customer must pick from
//   photos      extra photos shown after the colour photos

export const CATEGORIES = [
  { slug: 'baby-boy', name: 'Baby boy', text: 'Rompers, dungarees and warm sets for little princes.', image: '/products/king-navy.webp' },
  { slug: 'baby-girl', name: 'Baby girl', text: 'Bows, ruffles and knits, from everyday to party wear.', image: '/products/frock-pink.webp' },
  { slug: 'essentials', name: 'Essentials', text: 'The small things a newborn needs every day.', image: '/products/booties-pink.webp' },
  { slug: 'bathing', name: 'Bathing essentials', text: 'Everything for bath time and after.', image: '/products/bathset-blue.webp' },
  { slug: 'mother-care', name: 'Mother care', text: 'Comfort for mothers, at home and out.', image: '/products/bag-sand.webp' },
]

const CLOTHES = ['0 to 3 months', '3 to 6 months', '6 to 9 months', '9 to 12 months', '12 to 18 months']
const SMALL = ['Newborn', '0 to 6 months', '6 to 12 months']

const LIST = [
  // Baby boy and shared clothing
  { id: 'king-has-arrived-romper', name: 'The King Has Arrived romper', categories: ['baby-boy'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Navy', '#1b2452', 'king-navy.webp'],
      ['Maroon', '#5e1626', 'king-maroon.webp'],
      ['Bottle green', '#17402f', 'king-green.webp'],
      ['Black', '#232325', 'king-black.webp'],
    ],
    photos: ['king-romper-1.webp'],
    description: 'A long-sleeved romper with a crowned lion print. Snap buttons run from neck to ankle, so changes are quick.' },

  { id: 'little-bear-dungaree', name: 'Little bear dungaree set', categories: ['baby-boy'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Grey', '#b3a698', 'bear-grey.webp'],
      ['Sage', '#a3b093', 'bear-sage.webp'],
      ['Dusty blue', '#93a9ba', 'bear-blue.webp'],
      ['Sand', '#cfb48c', 'bear-sand.webp'],
    ],
    photos: ['bear-dungaree-1.webp'],
    description: 'Ribbed dungarees with a bear face and little ears on the straps, paired with a brown long-sleeved top.' },

  { id: 'dino-fleece-set', name: 'Dino fleece set', categories: ['baby-boy'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Cream and green', '#6f9a7f', 'dino-1.webp'],
    ],
    photos: ['dino-set-1.webp'],
    description: 'A fluffy cream and green pullover with a dinosaur that wraps around the sleeve, and matching green trousers.' },

  { id: 'striped-teddy-dungaree', name: 'Striped teddy dungaree set', categories: ['baby-boy'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Black', '#1d1d1f', 'striped-1.webp'],
    ],
    description: 'Black ribbed dungarees with a teddy badge over a black and white striped top. Snaps along the inner leg.' },

  { id: 'colour-block-set', name: 'Colour-block ribbed set', categories: ['baby-boy'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Brown and cream', '#4a2621', 'block-brown.webp'],
    ],
    photos: ['colour-block-1.webp'],
    description: 'A brown and cream ribbed sweatshirt with matching brown trousers and soft cuffs.' },

  { id: 'quilted-winter-set', name: 'Quilted winter set', categories: ['baby-boy', 'baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Mint', '#b5dac6', 'quilted-mint.webp'],
      ['Sky', '#b9d2ea', 'quilted-sky.webp'],
      ['Peach', '#f3c3a5', 'quilted-peach.webp'],
      ['Lilac', '#cdbbdf', 'quilted-lilac.webp'],
    ],
    description: 'A diamond-quilted jacket with front snaps and matching trousers.' },

  { id: 'teddy-hooded-romper', name: 'Teddy hooded romper', categories: ['baby-boy', 'baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Brown', '#a65f2f', 'teddyromper-brown.webp'],
      ['Cream', '#dcc9ad', 'teddyromper-cream.webp'],
      ['Grey', '#a3a1a0', 'teddyromper-grey.webp'],
      ['Pink', '#dba3ac', 'teddyromper-pink.webp'],
    ],
    description: 'A thick, fluffy romper with a front zip and a bear-face hood, ears included.' },

  { id: 'christmas-hooded-romper', name: 'Merry Christmas hooded set', categories: ['baby-boy', 'baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Red', '#c4161c', 'christmas-1.webp'],
    ],
    description: 'Festive red with a Christmas tree print and a fluffy white trim around the hood.' },

  { id: 'pink-satin-frock', name: 'Satin party frock', categories: ['baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Pink', '#f0aab4', 'frock-pink.webp'],
      ['Ivory', '#e9dfcf', 'frock-ivory.webp'],
      ['Lilac', '#c3aede', 'frock-lilac.webp'],
      ['Sky', '#a9c8e4', 'frock-sky.webp'],
      ['Red', '#b3202f', 'frock-red.webp'],
    ],
    photos: ['satin-frock-1.webp'],
    description: 'A full pleated satin skirt, a pearl-beaded collar, and a large bow at the front and back.' },

  { id: 'pink-bow-romper', name: 'Ruffle bow knit romper', categories: ['baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Pink', '#f0a5b2', 'bowromper-pink.webp'],
      ['Lilac', '#bda5d3', 'bowromper-lilac.webp'],
      ['Mint', '#a5ccb6', 'bowromper-mint.webp'],
      ['Sky', '#a3c3dd', 'bowromper-sky.webp'],
    ],
    photos: ['bow-romper-2.webp'],
    description: 'A knitted romper with a ruffled yoke, a cream bow and button front.' },

  { id: 'lilac-bow-knit-set', name: 'Striped bow knit set', categories: ['baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Lilac', '#a679d0', 'bowknit-lilac.webp'],
      ['Magenta', '#a92468', 'bowknit-magenta.webp'],
      ['Sky', '#6fa3cf', 'bowknit-sky.webp'],
      ['Sage', '#8dab88', 'bowknit-sage.webp'],
    ],
    description: 'A striped jumper with knitted bows and a frilled neck, with matching trousers.' },

  { id: 'pompom-collar-romper', name: 'Pom-pom collar romper', categories: ['baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Brown collar', '#6e443a', 'pompom-brown.webp'],
      ['Rose collar', '#b87680', 'pompom-rose.webp'],
      ['Sage collar', '#7f9070', 'pompom-sage.webp'],
      ['Navy collar', '#3d4d66', 'pompom-navy.webp'],
    ],
    description: 'A cream knitted romper with a cable-knit collar, white pom-poms and buttons along the leg.' },

  { id: 'button-front-set', name: 'Button-front set with cap', categories: ['baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Rose', '#cf9095', 'button-rose.webp'],
      ['Yellow', '#efe19b', 'button-yellow.webp'],
      ['Tan', '#c99257', 'button-tan.webp'],
    ],
    photos: ['button-set-1.webp'],
    description: 'A long-sleeved snap-front top, matching trousers and a cap, with a small embroidered detail.' },

  { id: 'cable-knit-dress', name: 'Cable-knit collar dress', categories: ['baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Blush', '#ecc9c2', 'knitdress-1.webp'],
    ],
    description: 'A blush knitted dress with a round collar, a tie with little pom-poms and a ribbed frill hem.' },

  { id: 'fluffy-jacket', name: 'Fluffy snap jacket', categories: ['baby-girl'], basePrice: 5000,
    sizes: CLOTHES,
    colours: [
      ['Soft grey', '#cfcdcf', 'fluffy-1.webp'],
    ],
    description: 'A soft grey fluffy jacket with front snaps, easy to layer over a bodysuit.' },

  // Essentials
  { id: 'baby-booties', name: 'Knit booties', categories: ['essentials'], basePrice: 800,
    sizes: SMALL,
    colours: [
      ['Pink', '#eab4bf', 'booties-pink.webp'],
      ['Blue', '#a9c6da', 'booties-blue.webp'],
      ['Cream', '#f3e6d2', 'booties-cream.webp'],
      ['Sage', '#a9bfa4', 'booties-sage.webp'],
    ],
    description: 'One pair of soft booties for little feet, with a ribbed cuff and bow.' },

  { id: 'cotton-cap', name: 'Cotton cap', categories: ['essentials'], basePrice: 500,
    sizes: SMALL,
    colours: [
      ['Pink', '#eab4bf', 'cap-pink.webp'],
      ['Blue', '#a9c6da', 'cap-blue.webp'],
      ['Cream', '#f3e6d2', 'cap-cream.webp'],
      ['Sage', '#a9bfa4', 'cap-sage.webp'],
    ],
    description: 'A warm cap with a turned cuff and a soft pom-pom.' },

  { id: 'cotton-bibs', name: 'Cotton bibs, pack of 2', categories: ['essentials'], basePrice: 600,
    colours: [
      ['Pink', '#eab4bf', 'bibs-pink.webp'],
      ['Blue', '#a9c6da', 'bibs-blue.webp'],
      ['Sage', '#a9bfa4', 'bibs-sage.webp'],
    ],
    description: 'Two cotton bibs for feeds and dribbles, one with a heart and one plain.' },

  { id: 'soft-mittens', name: 'Soft mittens', categories: ['essentials'], basePrice: 500,
    sizes: SMALL,
    colours: [
      ['Pink', '#eab4bf', 'mittens-pink.webp'],
      ['Blue', '#a9c6da', 'mittens-blue.webp'],
      ['Cream', '#f3e6d2', 'mittens-cream.webp'],
    ],
    description: 'One pair of soft mittens that help prevent scratches.' },

  { id: 'baby-socks', name: 'Baby socks', categories: ['essentials'], basePrice: 500,
    sizes: SMALL,
    colours: [
      ['Pink', '#eab4bf', 'socks-pink.webp'],
      ['Blue', '#a9c6da', 'socks-blue.webp'],
      ['Cream', '#f3e6d2', 'socks-cream.webp'],
      ['Grey', '#b9bdc1', 'socks-grey.webp'],
    ],
    description: 'One pair of soft socks with a ribbed cuff.' },

  { id: 'soft-headbands', name: 'Soft headbands, pack of 2', categories: ['essentials'], basePrice: 700,
    colours: [
      ['Pink and cream', '#eab4bf', 'headbands-pink-cream.webp'],
      ['Lilac and white', '#c9b6dc', 'headbands-lilac-white.webp'],
      ['Red and beige', '#b8404d', 'headbands-red-beige.webp'],
    ],
    description: 'Two soft stretch headbands with bows.' },

  { id: 'baby-blankets', name: 'Knit baby blanket', categories: ['essentials'], basePrice: 2500,
    colours: [
      ['Pinks', '#eab4bf', 'blanket-pink.webp'],
      ['Blues', '#a9c6da', 'blanket-blue.webp'],
      ['Neutrals', '#d9bf9d', 'blanket-neutral.webp'],
    ],
    description: 'A soft knitted blanket for the cot, pram or cuddles. Tell us in chat which shade in the photo you prefer.' },

  { id: 'feeding-bottles', name: 'Feeding bottles, pack of 2', categories: ['essentials'], basePrice: 1500,
    colours: [
      ['Pink', '#eab4bf', 'fbottle-pink.webp'],
      ['Blue', '#a9c6da', 'fbottle-blue.webp'],
      ['Sage', '#a9bfa4', 'fbottle-sage.webp'],
    ],
    description: 'One large and one small bottle with measuring marks.' },

  { id: 'bunny-rattle', name: 'Bunny ring rattle', categories: ['essentials'], basePrice: 800,
    colours: [
      ['Pink', '#eab4bf', 'rattle-pink.webp'],
      ['Blue', '#a9c6da', 'rattle-blue.webp'],
      ['Sage', '#a9bfa4', 'rattle-sage.webp'],
    ],
    description: 'An easy-to-hold ring with beads and a knitted bunny.' },

  { id: 'small-teddy', name: 'Small teddy bear', categories: ['essentials'], basePrice: 1000,
    colours: [
      ['Honey', '#d3a878', 'teddy-honey.webp'],
      ['Cream', '#f3e6d2', 'teddy-cream.webp'],
      ['Chocolate', '#84583c', 'teddy-chocolate.webp'],
      ['Pink', '#efbcc7', 'teddy-pink.webp'],
    ],
    description: 'A small, huggable teddy bear with a satin bow.' },

  { id: 'photo-frame', name: 'Baby photo frame', categories: ['essentials'], basePrice: 1200,
    colours: [
      ['Oak', '#d9b48a', 'frame-oak.webp'],
      ['White', '#fbfaf6', 'frame-white.webp'],
      ['Walnut', '#6f4a33', 'frame-walnut.webp'],
    ],
    description: 'A frame for the first photo at home.' },

  { id: 'diapers', name: 'Pampers diapers', categories: ['essentials'], basePrice: 1500,
    sizes: ['Newborn', 'Size 2', 'Size 3', 'Size 4', 'Size 5'],
    colours: [
      ['White', '#ffffff', 'diapers-white.webp'],
    ],
    description: 'One pack of Pampers in the size you choose.' },

  // Bathing essentials
  { id: 'baby-bath-gift-set', name: 'Johnson’s 4-piece baby gift set', categories: ['bathing'], basePrice: 4000,
    colours: [
      ['Standard', '#a9c8dc', 'bathset-blue.webp'],
    ],
    description: 'A four-piece Johnson’s set for bath time and after.' },

  { id: 'hooded-towel', name: 'Hooded baby towel', categories: ['bathing'], basePrice: 2000,
    colours: [
      ['Pink', '#eab4bf', 'towel-pink.webp'],
      ['Blue', '#a9c6da', 'towel-blue.webp'],
      ['Cream', '#f3e6d2', 'towel-cream.webp'],
      ['Grey', '#b9bdc1', 'towel-grey.webp'],
    ],
    description: 'A fluffy towel with a teddy hood, to wrap baby up straight from the bath.' },

  { id: 'grooming-kit', name: 'Baby grooming kit', categories: ['bathing'], basePrice: 2000,
    colours: [
      ['Pink', '#eab4bf', 'grooming-pink.webp'],
      ['Blue', '#a9c6da', 'grooming-blue.webp'],
      ['Sage', '#a9bfa4', 'grooming-sage.webp'],
    ],
    description: 'The basics for brushing hair, trimming tiny nails and clearing little noses.' },

  { id: 'bath-ducks', name: 'Bath ducks, set of 3', categories: ['bathing'], basePrice: 800,
    colours: [
      ['Yellow', '#f6c93f', 'ducks-yellow.webp'],
      ['Pink', '#f0a3b4', 'ducks-pink.webp'],
      ['Blue', '#93c0dd', 'ducks-blue.webp'],
    ],
    description: 'One big duck and two little ones to float at bath time.' },

  { id: 'baby-wipes', name: 'Baby wipes', categories: ['bathing'], basePrice: 1000,
    colours: [
      ['Standard', '#8fbcd8', 'wipes-blue.webp'],
    ],
    description: 'Baby wipes for changes and quick clean-ups.' },

  // Mother care. These are starter products: replace them with your real stock
  { id: 'nursing-pillow', name: 'Nursing pillow', categories: ['mother-care'], basePrice: 5000,
    colours: [
      ['Blush', '#f3cfd4', 'npillow-blush.webp'],
      ['Blue', '#c0d5e2', 'npillow-blue.webp'],
      ['Grey', '#cfd1d2', 'npillow-grey.webp'],
      ['Cream', '#f3e6d2', 'npillow-cream.webp'],
    ],
    description: 'A curved pillow that supports baby at feeding height.' },

  { id: 'diaper-bag', name: 'Diaper bag', categories: ['mother-care'], basePrice: 5000,
    colours: [
      ['Sand', '#dccbb2', 'bag-sand.webp'],
      ['Navy', '#34465c', 'bag-navy.webp'],
      ['Blush', '#e4b7b9', 'bag-blush.webp'],
      ['Black', '#2c2c2e', 'bag-black.webp'],
    ],
    description: 'A roomy bag for diapers, bottles and a change of clothes, with side and front pockets.' },

  { id: 'nursing-cover', name: 'Nursing cover', categories: ['mother-care'], basePrice: 5000,
    colours: [
      ['Blush', '#f3cfd4', 'ncover-blush.webp'],
      ['Sage', '#c0cfba', 'ncover-sage.webp'],
      ['Cream', '#f3e6d2', 'ncover-cream.webp'],
    ],
    description: 'A light, breathable cover for feeding in private when you are out.' },

  { id: 'mothers-tumbler', name: 'Mother’s tumbler', categories: ['mother-care'], basePrice: 2500,
    colours: [
      ['Blush', '#ecb9bf', 'tumbler-blush.webp'],
      ['Sage', '#a9bfa4', 'tumbler-sage.webp'],
      ['Cream', '#f3e6d2', 'tumbler-cream.webp'],
    ],
    description: 'A large tumbler with a handle and straw, for long feeds and busy days.' },

  // Hamper deal: sold at exactly this price
  { id: 'premium-baby-girl-hamper', name: 'Premium baby girl gift hamper', categories: ['hamper'], basePrice: 23750, fixedPrice: true, isHamper: true,
    colours: [
      ['Pink', '#eea9b8', 'hamper-pink.webp'],
    ],
    description: 'Sixteen gifts for a new baby girl, arranged in a reusable pink bucket and wrapped ready to give. Tell us the names for the cards and tag in chat.' },
]

// Turns the short lists above into the shape the website uses.
export const PRODUCTS = LIST.map((product) => ({
  ...product,
  colours: product.colours.map(([name, dot, photo, status]) => ({ name, dot, image: `/products/${photo}`, soldOut: status === 'sold out' })),
  photos: (product.photos ?? []).map((photo) => `/products/${photo}`),
}))

export const HAMPER_ITEMS = [
  ['Pink baby girl frock', 4000],
  ['Socks, 1 pair', 500],
  ['Soft mittens, 1 pair', 500],
  ['Cotton cap', 500],
  ['Baby booties, 1 pair', 800],
  ['Cotton bibs, 2 pieces', 600],
  ['Soft headbands, 2 pieces', 700],
  ['Johnson’s 4-piece baby gift set', 4000],
  ['Baby grooming kit', 2000],
  ['Hooded baby towel', 2000],
  ['Baby wipes', 1000],
  ['Pampers', 1500],
  ['Baby photo frame', 1200],
  ['Personalised name card', 600],
  ['Small teddy bear', 1000],
  ['Greeting card for the parents', 350],
]

export const HAMPER_PACKAGING = [
  ['Premium reusable pink bucket', 900],
  ['Transparent gift wrapping', 150],
  ['Satin ribbon and decorative bow', 200],
  ['Pink tissue paper and filler', 150],
  ['Personalised outer name tag', 100],
  ['Professional decoration and arrangement', 1000],
]

export const HAMPER = PRODUCTS.find((x) => x.isHamper)

// Products made only for this category come first, shared ones after.
export const byCategory = (slug) =>
  PRODUCTS.filter((x) => x.categories.includes(slug)).sort((a, b) => a.categories.length - b.categories.length)

export const findProduct = (id) => PRODUCTS.find((x) => x.id === id)
