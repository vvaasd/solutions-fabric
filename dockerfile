# -----------------------------
# 1) Build stage
# -----------------------------
FROM node:22-alpine AS builder

ARG GOOGLE_SHEETS_URL
ARG SITE_URL

RUN corepack enable
WORKDIR /app

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

ENV GOOGLE_SHEETS_URL=$GOOGLE_SHEETS_URL
ENV SITE_URL=$SITE_URL

RUN pnpm run build

# -----------------------------
# 2) Production server (Node.js)
# -----------------------------
FROM node:22-alpine AS runtime

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

ENV HOST=0.0.0.0
ENV PORT=80
ENV NODE_ENV=production

EXPOSE 80

CMD ["node", "./dist/server/entry.mjs"]
