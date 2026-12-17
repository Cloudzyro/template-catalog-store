# Unslop pass

Done with the unslop skill (unslop by Damir Sokolovsky, @heydamir, CC BY 4.0) on November 25, 2026, after the first build.

## Audit

Slop level: light. The template was built against the skill's tokens from the start (sentence case, weights 400 and 500, one accent, no gradients, glows, pills or looping motion), so the first render showed craft bugs more than slop. Signs found:

- Search icon sitting on top of the placeholder in every search field, and the mobile Filters button showing on desktop: component styles in `app/globals.css` were unlayered, so they beat Tailwind's padding and `lg:hidden` utilities
- A violet product tone (`#6b5aa0`) in the tools palette of `scripts/generate-catalog.mjs`, off-world for a hardware store
- The closed cart drawer's shadow bleeding in from the right edge of every page (`components/CartDrawer.tsx`)
- Product page: a tall, empty drawing panel next to a short buy column, leaving a dead band, with About and Specifications pushed below the fold (`app/p/[slug]/page.tsx`)
- Mixed money formats: "$75.00" in the delivery note next to "$75" elsewhere
- SKUs wrapping under sale prices on 2-column mobile cards
- Two search fields stacked on the first mobile screen (header and hero)
- Every product link prefetching its page as soon as it scrolled into view (about 26 KB each on a 24-item page)

## Direction

- Product: an independent Yorkshire hardware shop's full catalogue online, for people who know what part they need and want it at the counter today
- Character: plain, dense, dependable
- World: store aisles, shelf labels and the directory board by the door
- Moments: the store directory board in the hero (dark sign, one row per aisle, live counts); the product drawings in their tones on the shelf grid
- Signature: the yellow shelf price tag in mono, used for every price and aisle number and nowhere else

## Changes

- Spacing: component classes moved into `@layer components`, so field padding and responsive utilities apply; search icons sit in their own 40px column
- Color: cool graphite ramp kept for every surface, one work-green accent for actions; violet tone replaced with a warm ochre, and a muted rust in the home palette
- Copy: one money format ("$75"), short labels ("Search", "Sort", "Filters"), no claims beyond the sample data
- Layout: product page rebalanced, About sits under the drawing and Specifications under the buy box, so both columns end together; hero search hidden on phones where the header search already sits full width
- Details: cart drawer is invisible when closed (no shadow leak), SKUs hidden on narrow cards, product links don't prefetch
- Motion: only the drawer slide and a small press scale, both on one ease-out curve, off with reduced motion

screenshot-2: Tools category page, filtered to in stock and sorted by top rated, with the sidebar filters
screenshot-3: Product page for a cordless drill driver, with the shelf tag, stock, buy box and specifications

UK rewrite (17 December 2026): Pennock & Sons, a hardware shop on Kirkgate in Otley; pounds including VAT, metric sizes (mm, litres, kg), UK product names (spanner, secateurs, plasterboard, taps), click and collect, basket, UK phone and postcode.
