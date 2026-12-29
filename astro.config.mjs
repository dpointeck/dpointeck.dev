import { satteri } from '@astrojs/markdown-satteri'
import { defineConfig } from 'astro/config'
import { pixelate } from './src/pixelate.ts'

export default defineConfig({
  site: 'https://www.daniel-pointecker.net',
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({ hastPlugins: [pixelate] }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
      langAlias: { Dockerfile: 'docker' },
    },
  },
})
