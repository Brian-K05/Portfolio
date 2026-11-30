// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://brian-k05.github.io/Portfolio/
export default defineConfig({
  site: 'https://brian-k05.github.io',
  base: '/Portfolio',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false }
});
