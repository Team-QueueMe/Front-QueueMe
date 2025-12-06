# -----1. Build stage-----
FROM node:22 AS build
WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./
COPY package-lock.json ./

# Install dependencies
RUN yarn install

# Copy rest of the source code
COPY . .

# Build Vite project
RUN yarn build
# Output will be /app/dist

# -----2. Run stage (Nginx)-----
FROM nginx:stable

# Copy build output to nginx web root
COPY --from=build /app/dist /usr/share/nginx/html

# Optional: Custom Nginx config (uncomment if you need SPA routing)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
