# Build stage
FROM node:20 AS builder

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies including dev for build
RUN npm install
RUN npx prisma generate

COPY . .

# Build typescript
RUN npm run build

# Production stage
FROM node:20

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

# Install only production dependencies
RUN npm install --only=production
RUN npx prisma generate

# Copy built files
COPY --from=builder /app/dist ./dist
# Copy source uploads folder if needed (better to assume volume)
# COPY uploads ./uploads

# Create uploads directory
RUN mkdir -p uploads/videos uploads/thumbnails uploads/avatars

EXPOSE 3001

CMD ["node", "dist/server.js"]
