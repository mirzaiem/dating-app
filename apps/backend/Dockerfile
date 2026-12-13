FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install --only=production --ignore-scripts

COPY dist ./dist

EXPOSE 3000

CMD ["node", "dist/apps/backend/src/main.js"]
