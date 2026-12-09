FROM node:24-bookworm-slim

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg openssl \
    && rm -rf /var/lib/apt/lists/*

RUN corepack enable && corepack prepare pnpm@9.0.0 --activate

COPY . .

RUN pnpm install --frozen-lockfile
RUN DATABASE_URL=postgresql://build:build@127.0.0.1:5432/build?schema=public pnpm --filter @repo/database db:generate
RUN pnpm --filter @repo/database build
RUN pnpm --filter api build

EXPOSE 8080

CMD ["pnpm", "--filter", "api", "start:prod"]
