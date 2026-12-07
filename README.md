# Афиget' — bakery menu

A static React + TypeScript + Vite menu for a home bakery in Ho Chi Minh City.
Customers save a cart in their browser and prepare an order to send via Instagram
or through a contact listed in the Telegram channel. There is no backend.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000/`. Run `npm run build` for a TypeScript check and production build, and `npm run preview` to inspect that build locally.

## Update the menu

Edit [the catalog](src/data/products.ts) to update products, package sizes and
prices. Each product has one or more variants, with stable IDs, RU/EN labels and
integer VND prices per package. Saved carts store the product ID, variant ID and
package quantity, and use the current catalog prices on reload.

To replace a placeholder, put the original photo in `public/products/` and set
the product's `image` to its file name. Products without an image use the
built-in Afiget’ placeholder.

## Orders

Checkout copies the order before opening Instagram or the Telegram channel.
If clipboard access fails, customers can copy the same text manually. Opening
either destination leaves the cart intact. In Instagram, customers send the
order in a direct message. In Telegram, they look for an ordering contact in
the channel. Both destinations are set in [contacts.ts](src/config/contacts.ts).

## Deploy to GitHub Pages

The workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on pushes to `main`: `npm ci` → `npm run build` → deploy `dist/`. It reads the GitHub Pages base path automatically, so product photos and assets work under `https://USERNAME.github.io/REPOSITORY/` as well as a root Pages site.

In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**, then push to `main`. Later menu or photo updates are simply edit → commit → push. The site has one public route, so refreshing it needs no routing fallback.
