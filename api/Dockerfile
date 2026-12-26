# Build from the repository root, so the storefront in web/ can go into the image:
#   docker build --file api/Dockerfile .
#
# Stage 1: install production dependencies with npm.
FROM node:22-alpine AS deps
WORKDIR /app
COPY api/package*.json ./
RUN npm ci --omit=dev

# Stage 2: runtime image. npm and yarn are removed because the app never runs them,
# which removes the vulnerable packages bundled inside npm from the image.
FROM node:22-alpine
# Apply Alpine security fixes at build time, so a fixed package (for example BusyBox
# CVE-2026-124747) is picked up before the node:22-alpine tag itself is rebuilt.
RUN apk upgrade --no-cache
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
    /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /opt/yarn*
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY api/package*.json api/server.js api/migrate.js ./
COPY api/src ./src
# The storefront, served by the API where there is no nginx in front (the Azure copy).
COPY web ./web
ENV NODE_ENV=production PORT=8080 WEB_DIR=/app/web
EXPOSE 8080
USER node
CMD ["node", "server.js"]
