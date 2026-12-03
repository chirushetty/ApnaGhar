# ApnaGhar web — build context: apna-ghar-frontend/
#   docker build -t apnaghar-web --build-arg NEXT_PUBLIC_API_BASE_URL=http://localhost:5105 ./apna-ghar-frontend
#   docker run -p 3000:3000 apnaghar-web
# NEXT_PUBLIC_* values are inlined at BUILD time, so the API URL is a build arg, not a runtime env var.

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:22-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_API_BASE_URL=http://localhost:5105
ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL
RUN npm run build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
# `output: "standalone"` in next.config.mjs produces a self-contained server.js with only the needed node_modules.
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
