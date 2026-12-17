# Pennock & Sons: Next.js catalog store template

A static Next.js store for a large catalog: 308 products in nested departments, faceted filters, paginated category pages, fast search and a basket, with no server. The demo is a fictional hardware shop in Otley, West Yorkshire, priced in pounds including VAT.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-catalog-store)

## What's included

- Home page with a shop directory (every department and its aisle), department and subcategory links, this week's markdowns and click and collect, delivery and returns
- 6 departments and 18 subcategories, each with its own page, paginated at 24 items per page as real static pages (`/c/tools/`, `/c/tools/page/2/`)
- Filters for price, brand, customer rating and stock, plus sorting. They load a small JSON file for that category only when someone uses them (3 KB gzipped for the largest), so category pages stay light. Filtered views are kept in the address, so links can be shared
- Search in the header with suggestions as you type, and a search page. Both use a compact index of the whole catalog (7 KB gzipped), fetched the first time someone searches
- A page for every product with specs, stock on the shelf, quantity and related items, plus Product structured data
- A cart saved in the browser's localStorage, in an accessible slide-over (Escape closes it, focus stays inside)
- Checkout through a hosted cart of your choice, or an order request page that sends the cart to a form service (or your email app)
- Shop info page, 404 page, sitemap with every category page and product, robots.txt, Open Graph tags and favicon
- Light and dark colour schemes, responsive down to 360px (filters move into a drawer on small screens), reduced motion respected
- Product pictures are line drawings made in code, so there are no photos to license

Page weight: a category page's HTML is about 12 KB gzipped; the first visit loads about 215 KB gzipped in total, most of it the shared React and Next.js runtime and the font, which are cached after that.

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static site in out/
pnpm generate   # rebuild data/catalog.json from the generator script
```

## Make it yours

- **Products and categories:** `data/catalog.json` holds the departments, subcategories, brands and products. It's made by `scripts/generate-catalog.mjs`, which builds a believable sample catalog from a seed, so it comes out the same every time. To change the sample, edit the lists at the top of the script and run `pnpm generate`. To use your real products, write `data/catalog.json` yourself (for example exported from a spreadsheet or your inventory system) in the same shape: `categories` (slug, name, parent, aisle, description), `brands` and `products` (slug, sku, name, brand, price, was, rating, reviews, stock, department, category, kind, tone, blurb, specs, rank). Pages, filters, search, the sitemap and the JSON files for filters all update on the next build.
- **Shop details:** `data/site.ts` holds the shop name, address, hours, hero text, click and collect, delivery and returns. Prices are formatted as pounds in `lib/format.ts`; change the locale and currency there for another country.
- **Checkout:** this template doesn't take card details. Either:
  - set `NEXT_PUBLIC_CHECKOUT_URL` to a hosted cart or checkout address. Put `{items}` where the cart should go and it's replaced with `SKU:quantity` pairs separated by commas (for example `https://shop.example.com/cart/{items}`); without `{items}`, they're added as `?items=`. Map the SKUs to your products in that system.
  - or leave it empty, and Check out opens the order request page, which sends the order to your form endpoint below so you can confirm stock and take payment at pickup or delivery.
- **Order form:** set `NEXT_PUBLIC_FORM_ENDPOINT` to an endpoint from Formspree, Basin, a Supabase function or similar. It receives `name`, `email`, `phone`, `fulfillment`, `address`, `notes` and `order` (the cart written out) as form data. With no endpoint set, the page says so and opens the visitor's email app with the order filled in, addressed to the email in `data/site.ts`.
- **Site address:** set `NEXT_PUBLIC_SITE_URL` (for example `https://shop.example.com`) so the sitemap and social previews use your domain.
- **Colours and fonts:** colours are CSS variables at the top of `app/globals.css` (light and dark), including the yellow shelf tag used for prices. Fonts are IBM Plex Sans and IBM Plex Mono, self-hosted with Fontsource and imported in `app/layout.tsx`.
- **Product pictures:** `components/ProductArt.tsx` draws each product `kind`. To use photos, swap it for an `<img>` with your files in `public/`.
- **Page size:** `PAGE_SIZE` in `lib/catalog.ts` (24 by default).
- **Social preview image:** replace `public/og.png` (1200 x 630).

Environment variables are read at build time. Locally, put them in `.env.local`:

```bash
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-id
NEXT_PUBLIC_CHECKOUT_URL=https://shop.example.com/cart/{items}
NEXT_PUBLIC_SITE_URL=https://shop.example.com
```

## Deploy

Click the Deploy button above, or push your own copy to GitHub and connect it in the Cloudzyro console. Add the environment variables in your site's settings. The build command is `pnpm build` and the output folder is `out/`, a plain static site.

## Stack

- Next.js 16 with static export (`output: "export"`), including static JSON routes for filters and search
- React 19
- Tailwind CSS 4
- TypeScript
- IBM Plex Sans and IBM Plex Mono (Fontsource)

MIT licensed. See [LICENSE](./LICENSE).
