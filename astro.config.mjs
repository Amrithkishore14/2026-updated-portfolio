import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://amrithkishore.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
