# DevStore

**English** · [Português](./README.pt-BR.md) · [Live demo](https://paulfms.github.io/projeto-devstore-fullstack/)

## About

DevStore is a small apparel storefront built with Next.js and TypeScript. The home page features three items from a five-product catalog. Search for `java` to find a hoodie outside the featured selection, open its product page, select a size, and choose **Adicionar ao carrinho**. Open **Cart** to see quantities and remove a size. Adding the same size twice increases its quantity. Other sizes appear on separate rows, while the header counts distinct products.

The project demonstrates how one storefront can run with a Node.js API or as a static site on GitHub Pages. Both versions use the same catalog. React keeps the cart in memory as you navigate, so refreshing the page starts a new cart.

## Screenshots across devices

**Desktop · Featured storefront**

![Desktop storefront with one large featured hoodie and two smaller product cards](./docs/screenshots/desktop-storefront.jpg)

| Tablet · Search results for “moletom” | Mobile · Product details after adding a hoodie |
| --- | --- |
| ![Tablet layout with four matching hoodies in a two-column grid](./docs/screenshots/tablet-search.jpg) | ![Mobile product page for Moletom Java 2023 with the price, add-to-cart button and cart count of one](./docs/screenshots/mobile-product.jpg) |

## Technologies and structure

Next.js App Router generates a page for each product slug. React handles the search form and cart interactions, TypeScript defines the product and cart models, and Tailwind CSS adapts the layouts to different screen sizes.

| Location | Responsibility |
| --- | --- |
| [Store routes](./src/app/%28store%29) | Featured storefront, product details and search results. The search term lives in the URL, so a results page can be shared. |
| [Catalog](./public/api/products/catalog.json) and [data access](./src/data) | Product IDs, slugs, prices, descriptions and image paths. Both builds read these same five records. |
| [Product API](./src/app/api/products) | The Node.js app exposes the full catalog, featured items, search and lookup by slug under `/api/products`. On Pages, the browser reads the static catalog and filters by product title. |
| [Components](./src/components) and [cart context](./src/contexts/cart-context.tsx) | The header contains the search form and cart counter. The add-to-cart button updates a context shared across store routes. |
| [Cypress tests](./cypress/e2e) and [GitHub Actions](./.github/workflows) | End-to-end tests cover search, size selection and cart behavior. CI runs lint, builds the server app and exercises it with Cypress. A separate workflow publishes the static export on pushes to `main`. |

## How to test locally

Use Git and Node.js 24 with Corepack. Corepack selects the pnpm version pinned in the project. The catalog is included in the repository, so you can start the app without setting up a database or API credentials.

```sh
git clone https://github.com/paulfms/projeto-devstore-fullstack.git
cd projeto-devstore-fullstack
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Open the storefront and search for `java`. To inspect the server response for the same query, open the local search endpoint. [Local storefront](http://localhost:3000/) · [Local search API](http://localhost:3000/api/products/search?q=java)

**Run the same checks as CI.** Stop the development server with Ctrl+C, then run these commands from the project directory.

```sh
corepack pnpm lint
corepack pnpm build
corepack pnpm start
```

Leave the production server running on port 3000. In a second terminal in the project directory, run the browser tests.

```sh
corepack pnpm exec cypress run
```

To generate the GitHub Pages version locally on macOS or Linux, run `corepack pnpm build:pages` after stopping the server. The generated site is in `out/` and uses the `/projeto-devstore-fullstack/` URL prefix.
