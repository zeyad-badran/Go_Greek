# Go Greek Yogurt website (demo)

- **First time:** `npm install`, then `npm run build`
- **See it:** `npm run serve`, then open http://localhost:4321
- **Change words, prices, stores, flavors:** edit `data/content.mjs`, then `npm run build`
- **Check it:** `npm run build`, `node build.mjs --ordering`, then `npm run check`
- **The finished site** is the `dist` folder. Any static host can serve it.

## Turning on orders
Set `ordering: true` in `data/content.mjs` and rebuild. "Add to bag" buttons and the bag appear.
The bag hands visitors to `orderUrl`. It does not send the items or take payment yet: that needs the client's ordering provider.

## Nutrition
Replace `nutrition: N` on a product, for example:
`nutrition: { '10 oz': { calories: 0, protein: 0, sugar: 0, fat: 0 } }`

## Prices by country
Each price has a slot for US, SA, KW, AE, JO and GB. `null` shows "Price in store".

## Confirm with Go Greek before launch
1. Permission for the logo, photos and policy text: granted, as reported by the project owner on 2026-12-22. Keep a written copy on file.
2. Nutrition, allergens and the halal certificate
3. Prices outside the US, and US prices (from the Beverly Hills and Santa Monica menu)
4. Store hours and phone numbers, including which stores are open
5. Native-speaker review of the Arabic
6. Photos of Althea and YoGo Greek Experience
7. Remove the `noindex` tag in `build.mjs` so search engines can list the site
