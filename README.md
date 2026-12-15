# Umini Mart

1. Extract the zip and open the folder in a terminal.
2. `npm install`
3. `npm run dev` then open http://localhost:5175/

Build for production: `npm run build` (output in `dist/`).

Notes
- Product photos load live from loremflickr.com (needs internet). To use your own photos, edit the `images` array in `src/data/products.js`.
- Accounts, cart, wishlist and orders are saved in the browser (localStorage). Payment is "Pay on delivery / pickup"; card/transfer is shown as "coming soon".

Using your own photos: put images in a `public/images` folder and edit the `images` list in `src/data/products.js`, e.g. `images: ["/images/fridge-1.jpg"]`.

Prices are in US dollars. Product pictures are drawn in the app (src/components/ProductArt.jsx). To show real photos, add files named like `public/images/products/1-1.jpg` (product id, then picture number 1 to 3); they replace the drawings automatically.
