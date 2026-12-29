# dpointeck.dev

Personal site and journal of Daniel Pointecker, a software developer from
Austria: www.daniel-pointecker.net. A static Astro site without a client
framework, built with pnpm. See README.md for the commands, posts and deployment.

## Structure

- `_posts/*.md`: journal posts. `src/content.config.ts` defines their
  frontmatter, and `src/posts.ts` returns the published ones.
- `src/pages/[...locale]/`: pages in English (`/about`) and German (`/de/about`),
  both in the same file. `src/i18n.ts` holds the shared labels. Posts exist only
  in English. Change both languages together.
- `src/layouts/Layout.astro`: head, header, footer, analytics (Fathom).
- `src/styles/global.css`: all styles, plain CSS.
- `src/projects.ts`: the projects on the start page and `/projects`.
- `src/pixelate.ts`, `src/components/PixelImage.astro`: the pixels that images
  start as, in posts and on pages.
- `src/components/Daniel.astro`: Daniel behind his notebook on the start page.
- `src/components/Sundial.astro`: the logo as a sundial on the about page.
  `sundial/` holds the 3D scene of its shadows, see README.md.
- `src/data/uses.yml`: the lists on the uses page.
- `server/Caddyfile`, `deploy.sh`: hosting.

## Styling

- Every page opens with a `Band` that holds its `h1`: yellow in light mode,
  green in dark mode. `Pattern` scatters the logo's triangles in it, by the path
  of the page, and links between posts show the triangles of their post.
- Colors are `light-dark()` variables on `:root`.
- Fonts are Greycliff for text and Codesaver for code and dates.
- Keep existing URLs working. They have no trailing slash.

## Checks

Run `pnpm build`, `pnpm lint` and `pnpm format:check` after changes.
Leave published posts as they are when formatting.
