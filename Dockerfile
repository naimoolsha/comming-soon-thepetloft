# -----------------------------------------------------------------------------
# Stage 1: build the Vite app
# -----------------------------------------------------------------------------
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* .npmrc* ./
RUN npm ci 2>/dev/null || npm install

COPY . .
# Set for production so og:image etc. use absolute URLs (e.g. WhatsApp previews)
ARG VITE_SITE_ORIGIN
ENV VITE_SITE_ORIGIN=${VITE_SITE_ORIGIN}
RUN npm run build

# -----------------------------------------------------------------------------
# Stage 2: serve static files with nginx
# -----------------------------------------------------------------------------
FROM nginx:alpine

# Remove default static content
RUN rm -rf /usr/share/nginx/html/*

# Copy built assets from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Custom nginx config for SPA (all routes → index.html)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
