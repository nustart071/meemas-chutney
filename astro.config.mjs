import { defineConfig } from 'astro/config';

// When you buy a domain: set `site` to it, delete `base`,
// and add the domain under the repo's Settings > Pages.
export default defineConfig({
  site: 'https://nustart071.github.io',
  base: '/meemas-chutney',
  devToolbar: { enabled: false },
});
