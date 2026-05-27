# --- Dev ---
FROM node:22-alpine AS dev
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
EXPOSE 3001
CMD ["npx", "tsx", "watch", "src/index.ts"]

# --- Build ---
FROM node:22-alpine AS build
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npx tsc

# --- Prod ---
FROM node:22-alpine AS prod
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package.json package-lock.json* ./
RUN npm install --omit=dev
COPY --from=build /app/dist ./dist
COPY src/db/schema.sql ./dist/db/schema.sql
RUN mkdir -p /app/data
EXPOSE 3001
CMD ["node", "dist/index.js"]
