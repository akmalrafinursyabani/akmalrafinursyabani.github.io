import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://akmalrafinursyabani.github.io',
  output: 'static',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      wrap: true,
    },
  },
});
