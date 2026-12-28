# Zwei Stufen: bauen (node), ausliefern (nginx). Muster wie app-template.
# Kontext ist die Repo-Wurzel, weil die Website aus content/ und protokolle/ gebaut wird.
FROM node:22-alpine AS build
WORKDIR /src/site
COPY site/package.json site/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY site/ ./
COPY content/ ../content/
COPY protokolle/ ../protokolle/
RUN npm run build

FROM nginx:alpine
COPY --from=build /src/site/dist /usr/share/nginx/html
COPY deploy/nginx-container.conf /etc/nginx/conf.d/default.conf
HEALTHCHECK --interval=30s --timeout=5s --retries=3 --start-period=10s \
  CMD wget -q -O /dev/null http://127.0.0.1/index.html || exit 1
