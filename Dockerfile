# Zwei Stufen: bauen (node), veröffentlichen (alpine). Ausgeliefert wird von einem nginx, der beim
# Deploy weiterläuft (docker-compose.yml); so gibt es keine Lücke und kein 502.
# Kontext ist die Repo-Wurzel, weil die Website aus content/ und protokolle/ gebaut wird.
FROM node:22-alpine AS build
WORKDIR /src/site
COPY site/package.json site/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY site/ ./
COPY content/ ../content/
COPY protokolle/ ../protokolle/
RUN npm run build

# Liefert selbst nichts aus: legt die Seiten ins Volume, aus dem nginx liest, und endet.
FROM alpine:3.22
COPY --from=build /src/site/dist /dist
COPY deploy/veroeffentlichen.sh /veroeffentlichen.sh
CMD ["sh", "/veroeffentlichen.sh"]
