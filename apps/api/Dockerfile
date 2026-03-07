FROM node:20-alpine AS base
WORKDIR /app

# Production deps only (for runner)
FROM base AS deps
COPY package.json ./
RUN npm install --omit=dev

# Full deps including dev (for TypeScript build)
FROM base AS builder-deps
COPY package.json ./
RUN npm install

# Generate Prisma client and build
FROM base AS builder
COPY --from=builder-deps /app/node_modules ./node_modules
COPY package.json tsconfig.json ./
COPY prisma ./prisma/
RUN npx prisma generate
COPY src ./src/
RUN npm run build

# Production image
FROM base AS runner
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/dist ./dist
COPY package.json prisma ./
EXPOSE 3000
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/src/server.js"]
