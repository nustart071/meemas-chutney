# Meema's Chutney

Website for Meema's Chutney, built with [Astro](https://astro.build) and hosted on GitHub Pages.
Every push to `main` publishes the site: https://nustart071.github.io/meemas-chutney/

## Changing the site

Flavors, market dates and social links are all in `src/data/site.ts`.
Once sizes and prices are set, update `menuNote` there.

## Orders

The order form sends to a Cloudflare Worker (`worker/`), which checks for bots and saves to a private Google Form. Requests appear under that form's
**Responses** tab. No payment is taken. If you delete and re-create a question in the
Google Form, its ID changes and the Worker's `ORDER_FORM` secret must be updated.

## Running it on your computer

    npm install
    npm run dev
