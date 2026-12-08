import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { alternateLinks } from './src/lib/locale';

const DEFAULT_SITE = 'https://srimahabodhi.com';
const configuredSite = process.env.SITE_URL?.trim();
const site = (configuredSite ? configuredSite.replace(/\/$/, '') : DEFAULT_SITE);

export default defineConfig({
  site,
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !/\/404(?:\.html)?\/?$/.test(new URL(page).pathname),
      serialize(item) {
        const url = new URL(item.url);
        const path = url.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
        return { ...item, links: alternateLinks(path, new URL(site)).map(({ language, href }) => ({ lang: language, url: href })) };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
