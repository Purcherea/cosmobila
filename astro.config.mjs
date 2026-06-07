import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// IMPORTANT: înlocuiește cu domeniul real de pe RoTLD (vezi și public/CNAME).
const SITE = 'https://cosmobila.ro';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // Domeniu custom prin CNAME => base rămâne '/'.
  base: '/',
  trailingSlash: 'ignore',
  integrations: [tailwind()],
  build: {
    inlineStylesheets: 'auto',
  },
});
