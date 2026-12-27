# Meema's Chutney

Website for Meema's Chutney, built with [Astro](https://astro.build) and hosted on GitHub Pages.
Every push to `main` publishes the site: https://nustart071.github.io/meemas-chutney/

## Changing the site

Flavors, market dates and social links are all in `src/data/site.ts`.
Set `sampleMenu` to `false` there once the menu is final.

## Orders

The order form on the page sends to a Google Form. Requests appear under that form's
**Responses** tab. No payment is taken. If you delete and re-create a question in the
Google Form, update its ID in `src/data/site.ts`.

## Running it on your computer

    npm install
    npm run dev
