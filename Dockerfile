FROM node:24-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src
COPY public ./public

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV DB_PATH=/app/data/resumepulse.db

RUN mkdir -p /app/data
EXPOSE 3000

CMD ["node", "src/server.js"]
