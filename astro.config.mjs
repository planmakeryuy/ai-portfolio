import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://planmakeryuy.github.io',
  base: '/ai-portfolio',
  vite: {
    plugins: [tailwindcss()],
  },
});
