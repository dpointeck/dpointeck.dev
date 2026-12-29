import type { satteri } from '@astrojs/markdown-satteri'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

type Plugin = NonNullable<
  NonNullable<Parameters<typeof satteri>[0]>['hastPlugins']
>[number]

/**
 * Puts a tiny version of each local image in a post behind the image itself.
 * The browser scales it up to big pixels, and the image fades in over them, see
 * `.pixels` in global.css and the script in journal/[slug].astro.
 */
export const pixelate: Plugin = {
  name: 'pixelate',
  element: {
    filter: ['img'],
    async visit(node, ctx) {
      const src = decodeURI(String(node.properties.src))
      if (!ctx.data.astro?.localImagePaths.has(src) || src.endsWith('.svg'))
        return

      const image = sharp(fileURLToPath(new URL(src, ctx.fileURL))).autoOrient()
      const { width, height } = (await image.metadata()).autoOrient

      // Twice the width of the text, for sharp screens. Astro scales it down.
      ctx.setProperty(node, 'width', Math.min(width, 1280))

      // The pixels would shine through transparent images.
      if (!(await image.stats()).isOpaque) return

      const tiny = await image
        .resize(12, Math.max(1, Math.round((12 * height) / width)), {
          fit: 'fill',
        })
        .png()
        .toBuffer()
      ctx.wrapNode(node, {
        type: 'element',
        tagName: 'span',
        properties: {
          className: ['pixels'],
          style: `background-image: url(data:image/png;base64,${tiny.toString('base64')})`,
        },
        children: [],
      })
    },
  },
}
