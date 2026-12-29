#!/bin/sh
# Builds and publishes www.daniel-pointecker.net.
#
# Once, on the server:
#   sudo install -d -o "$USER" -g "$USER" /var/www/daniel-pointecker
# Then run this script, put server/Caddyfile into /etc/caddy/Caddyfile in place
# of the old daniel-pointecker.net sites and reload Caddy.
set -eu
cd "$(dirname "$0")"
HOST=${HOST:-dpointeck.com}
DIR=/var/www/daniel-pointecker

bun install --frozen-lockfile
bun run build
ssh "$HOST" "test -w $DIR" || { echo "The server isn't set up yet, see the top of deploy.sh." >&2; exit 1; }

# The new assets first and the old ones last, so that no visitor gets a page without its styles.
rsync -a dist/_astro "$HOST:$DIR/"
rsync -a --delete-after dist/ "$HOST:$DIR/"
echo "Published."
