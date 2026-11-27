
# Stage 1: Build React application
FROM node:22-alpine AS build

WORKDIR /app

# Backend URL for React
ARG VITE_BACK_END_URL=http://localhost:8080
ARG VITE_STRIPE_PUBLISHABLE_KEY=""

ENV VITE_BACK_END_URL=$VITE_BACK_END_URL
ENV VITE_STRIPE_PUBLISHABLE_KEY=$VITE_STRIPE_PUBLISHABLE_KEY

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy frontend source code
COPY . .

# Build production files
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy React build files to Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Expose Nginx port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
