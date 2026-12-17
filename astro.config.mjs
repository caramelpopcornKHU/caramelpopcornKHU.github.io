import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages 사용자 사이트: https://<username>.github.io (레포 이름 caramelpopcornKHU.github.io)
export default defineConfig({
  site: 'https://caramelpopcornkhu.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
