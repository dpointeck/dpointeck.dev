# dpointeck.dev

Personal site and journal of Daniel Pointecker at
[www.daniel-pointecker.net](https://www.daniel-pointecker.net). A static
[Astro](https://astro.build) site, served by Caddy on our own server.

## Development

Needs Node.js 22.23.4 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # checks types and builds into dist/
pnpm preview  # serves dist/
pnpm lint
pnpm format
```

## Posts

Add a Markdown file to `_posts/`. `slug` becomes the URL, `/journal/<slug>`.
With `published: false` the post is left out of the build.

```yaml
---
slug: my-post
title: 'My Post Title'
date: 2024-01-15
metadesc: 'SEO description'
published: true
---
```

Put images next to the posts and link them relatively, such as
`![A mountain](./images/mountain.jpg)` for `_posts/images/mountain.jpg`. The
build converts them to WebP, limits their width and shows them as big pixels
until they have loaded. Images from other sites and from `public/` stay as they
are.

## Sundial

The logo on the about page is a sundial on a south wall in Schärding. Its
shadows come from `sundial/sundial.blood`, a scene for
[Bloodshot](https://github.com/anomalyco/bloodshot), and are part of the repo as
images in `src/images/sundial/`. Only a change to the scene needs a new render,
which takes about half an hour on two CPU cores. In a checkout of Bloodshot,
after its [setup](https://github.com/anomalyco/bloodshot/blob/main/docs/setup.md):

```bash
cp <this repo>/sundial/sundial.blood src/examples/flagship/
./scripts/bloodshot build sundial
./target/sundial --size 560x448 --scale 1 --negative --stills target/frames \
  --at "$(seq -s, -f 'f%g' 0 259)"
uv run <this repo>/sundial/sheets.py target/frames
```

## Deployment

`./deploy.sh` builds the site and copies it to `/var/www/daniel-pointecker` on
`dpointeck.com` over SSH. The first setup on the server is described at the top
of the script, and `server/Caddyfile` holds the Caddy configuration. Nothing is
deployed when you push.
