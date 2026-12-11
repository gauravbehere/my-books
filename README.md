# Books by Gaurav Behere

A mobile-first author catalogue and purchase-link hub for Instagram, LinkedIn, YouTube and future books. No dependencies, build step, database or analytics tracker.

## Deploy on GitHub Pages

1. Extract the ZIP into the root of your new public repository. Keep `index.html`, `styles.css`, `books.js`, `app.js`, `.nojekyll`, `README.md` and `assets/` together.
2. Commit and push to `main` (or your chosen publishing branch).
3. In GitHub, open **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. Open the Pages URL shown by GitHub, normally `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`. Verify on a phone before sharing. Do not upload manuscripts, ISBN certificates, credentials or other private files.

[Official GitHub Pages setup documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Update Pothi after approval

Open `books.js`, find `prototype-is-not-product` and replace `pothiUrl: ''` with the actual public product URL copied from Pothi. Until then the page shows an honest pending message, not a fake purchase button. The listing should be public, not an author dashboard link.

## Add future books

Copy a book object in `window.BOOKS`, set a unique URL-safe `id`, title, subtitle, description and theme, and add its cover to `assets/`. Set `status: 'coming-soon'` until the book is actually published. Once live, set `status: 'published'`, insert the relevant Kindle and paperback ASINs and Pothi URL. Leave missing ASINs blank; unavailable formats are hidden. `overrides` can replace URLs or disable a format using `false` (e.g. `overrides: { UK: { paperback: false } }`). Only publish links that you have tested.

## Marketplace maintenance

`MARKETS` controls the regional selector. Amazon URLs are constructed from supplied ASINs; not every local listing has been verified. Test all country/format combinations and remove unsupported options or use overrides. India has no direct KDP print marketplace; local paperbacks are routed to Pothi when available, and the international paperback is labelled accordingly. Amazon has announced a transition of Indian Kindle purchasing to Amazon.com starting December 1, 2026; verify the India links and retire the Amazon.in Kindle option when no longer supported. [Amazon announcement](https://kdp.amazon.com/en_US/help/topic/GK7ZLSRK7P8B9TV7).

## Campaign links

After deployment, replace the example host and repository below with your actual Pages URL:

- All books: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`
- First book, India: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?market=IN#prototype-is-not-product`
- First book, US: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?market=US#prototype-is-not-product`
- Second book: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/#code-is-no-longer-the-skill`
- Third book: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/#a-degree-is-not-a-career`

Create a memorable short link using your preferred URL shortener after testing the destination. For paid Instagram campaigns consider using the actual HTTPS Pages URL (or a branded custom domain) rather than an opaque shortener; verify Meta's destination checks. Use the short URL in your bio and spoken/offline promotions. Keep it permanent and change links in this repository, not the ads. Optional `utm_source`, `utm_medium`, `utm_campaign` parameters can distinguish campaigns if analytics is added later; they do not measure purchases by themselves. No tracking is implemented. Retailer purchase conversion cannot be inferred from page visits.

## Local preview

Open `index.html` directly or run `python -m http.server 8000` from the repository root and visit `http://localhost:8000`. Clipboard support is most reliable over HTTPS or localhost.

## Files

- `index.html`: semantic page shell and SEO metadata
- `styles.css`: responsive navy and gold design
- `books.js`: editable catalogue and marketplaces
- `app.js`: render, region selection and sharing
- `assets/`: original book covers (optimised WebP) and favicon
- `.nojekyll`: serve static files directly

For richer social sharing previews, add absolute `og:image` and `og:url` metadata once the actual deployment URL is known. No account credentials, payments or affiliate tracking are included. All book artwork remains the author's material.
