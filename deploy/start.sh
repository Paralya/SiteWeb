#!/bin/sh
# Serves /site, and publishes each push to main within five minutes. A build that fails leaves the site as it is.

while sleep 300; do
	git fetch --quiet origin main
	[ "$(git rev-parse HEAD)" = "$(git rev-parse FETCH_HEAD)" ] && continue

	git reset --quiet --hard FETCH_HEAD
	bun install --frozen-lockfile && bun run build && rm -rf /site.old && mv /site /site.old && mv dist /site
done &

exec caddy run --config deploy/Caddyfile
