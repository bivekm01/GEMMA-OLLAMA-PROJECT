FROM node:18 AS build

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy source code
COPY . .

# Pass backend URL at build time
ARG VITE_BACKEND_URL
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

# Build the Vite application
RUN npm run build

# Use Nginx to serve the static files
FROM nginx:alpine

# Copy built assets
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx config template
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Start nginx and dynamically replace the port with Cloud Run's $PORT and inject runtime environment variables
CMD sed -i -e 's/$PORT/'"$PORT"'/g' /etc/nginx/conf.d/default.conf && \
    if [ -n "$VITE_BACKEND_URL" ]; then sed -i -e "s|%%VITE_BACKEND_URL%%|$VITE_BACKEND_URL|g" /usr/share/nginx/html/index.html; fi && \
    nginx -g 'daemon off;'
