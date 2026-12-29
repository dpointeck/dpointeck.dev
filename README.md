# dpointeck.dev

Personal site and journal of Daniel Pointecker at
[www.daniel-pointecker.net](https://www.daniel-pointecker.net). A static
[Astro](https://astro.build) site, served by Caddy on our own server.

## Development

Needs [Bun](https://bun.sh) and Node.js 22.23.4 or newer.

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # checks types and builds into dist/
bun run preview  # serves dist/
bun run lint
bun run format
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

## Deployment

`./deploy.sh` builds the site and copies it to `/var/www/daniel-pointecker` on
`dpointeck.com` over SSH. The first setup on the server is described at the top
of the script, and `server/Caddyfile` holds the Caddy configuration. Nothing is
deployed when you push.
