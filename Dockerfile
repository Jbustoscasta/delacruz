FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY index.html admin.html ./
COPY assets ./assets
COPY server ./server
RUN mkdir -p /data/delacruz && chown -R node:node /data/delacruz /app
USER node
ENV NODE_ENV=production PORT=8080 DATA_DIR=/data/delacruz
EXPOSE 8080
CMD ["node", "server/app.mjs"]
