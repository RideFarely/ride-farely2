# Step 1 — Use official Node.js image
FROM node:20-alpine AS builder

# Step 2 — Set working directory
WORKDIR /app

# Step 3 — Install dependencies
COPY package*.json ./
RUN npm install

# Step 4 — Copy project files
COPY . .

# Step 5 — Build the project (Next.js or Vite, etc.)
RUN npm run build

# Step 6 — Production environment
FROM node:20-alpine AS runner
WORKDIR /app

# Copy built files from builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

# Environment variable for Next.js
ENV NODE_ENV production

# Start the app
CMD ["npm", "start"]

# Expose port
EXPOSE 3000