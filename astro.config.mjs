import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://mediresthospital.com',
  base: process.env.BASE_PATH || '/',
  vite: { plugins: [tailwindcss()] },
});
