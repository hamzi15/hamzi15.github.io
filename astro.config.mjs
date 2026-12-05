import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hamzi15.github.io',
  redirects: {
    '/portfolio': '/',
  },
  output: 'static',
  integrations: [react()],
});
