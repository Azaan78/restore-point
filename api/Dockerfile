# Stage 1: install production dependencies with npm.
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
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
COPY package*.json server.js migrate.js ./
COPY src ./src
ENV NODE_ENV=production PORT=8080
EXPOSE 8080
USER node
CMD ["node", "server.js"]
