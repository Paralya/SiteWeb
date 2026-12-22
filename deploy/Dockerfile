FROM oven/bun:1

RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=caddy:2 /usr/bin/caddy /usr/bin/caddy

WORKDIR /app
COPY . .
RUN bun install --frozen-lockfile && bun run build && mv dist /site

CMD ["sh", "deploy/start.sh"]
