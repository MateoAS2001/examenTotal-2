# ===== ETAPA 1: BUILD =====
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# ===== ETAPA 2: NGINX =====
FROM nginx:alpine

COPY --from=build /app/dist/support-ticket-frontend /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
