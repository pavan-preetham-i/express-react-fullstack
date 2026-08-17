FROM node:18-bullseye

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

RUN npm run build

ENV NODE_ENV=production
ENV USE_MEMORY_DB=true

EXPOSE 7777

CMD ["npm", "start"]
