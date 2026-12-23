# Zauq-e-Nihal

Online store built with React and Vite. Orders are placed on Instagram or Facebook.

## Run it in VS Code

You need [Node.js](https://nodejs.org) 22.12 or newer and [Git](https://git-scm.com).

1. Unzip the folder. In VS Code choose **File > Open Folder** and pick the folder that contains `package.json`.
2. Open **Terminal > New Terminal** and run:

```bash
npm install
npm run dev
```

3. Open http://localhost:5173

## Change things

| What | Where |
| --- | --- |
| Facebook link, Instagram, email | `src/config.js` |
| Markup (400) and discount (20%) | `src/config.js` |
| Products, names, prices, photos | `src/data/products.js` |
| Photos and video | `public/products`, `public/brand` |
| Colours and fonts | top of `src/styles.css` |

To use your own photo, put it in `public/products` and change the file name in
`src/data/products.js`. Portrait photos (4:5) fit best.

Each colour is one line in `src/data/products.js`. Delete the line if you do not stock
that colour, or mark it as sold out like this:

```js
['Maroon', '#5e1626', 'king-maroon.webp', 'sold out'],
```

## Push to GitHub

Create an empty repository named `zauq-e-nihal` at https://github.com/new (no README).
Then run these in the VS Code terminal, with your own username in the last block:

```bash
git init -b main

git add package.json package-lock.json vite.config.js vercel.json index.html .gitignore
git commit -m "Set up React and Vite"

git add public
git commit -m "Add logo, slider video and product images"

git add src/config.js src/data src/lib src/context
git commit -m "Add products, pricing and shopping bag"

git add src/components src/pages src/App.jsx src/main.jsx src/styles.css
git commit -m "Build store pages, slider and ordering"

git add .
git commit -m "Add setup guide"
```

```bash
git remote add origin https://github.com/YOUR-USERNAME/zauq-e-nihal.git
git push -u origin main
```

If Git asks who you are, run these once and repeat the commit:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## Deploy on Vercel

1. Go to https://vercel.com/new and sign in with GitHub.
2. Import `zauq-e-nihal`. Vercel detects Vite, so leave the settings as they are.
3. Press **Deploy**.

After that, every push updates the website:

```bash
git add .
git commit -m "Update products"
git push
```
