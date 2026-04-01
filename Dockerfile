FROM node:20-alpine3.21 AS build

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

FROM gcr.io/distroless/nodejs20-debian12:nonroot

WORKDIR /app

COPY --from=build /app /app

USER nonroot:nonroot

EXPOSE 3000

CMD ["server.js"]
