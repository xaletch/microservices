FROM node:26.7-alpine AS build

WORKDIR /app

RUN apk add --no-cache openssl && npm install -g corepack && corepack enable

COPY package.json yarn.lock .yarnrc.yml ./

RUN --mount=type=cache,target=/root/.yarn/berry/cache \
    yarn install --immutable

COPY . .
RUN POSTGRES_DATABASE_URL=postgres://x:x@localhost:5432/x \
    yarn prisma generate --config prisma7.config.ts
RUN yarn build

FROM build AS migrate
CMD ["yarn", "db:migrate:deploy"]

FROM node:26.7-alpine AS deps

WORKDIR /app

RUN npm install -g corepack && corepack enable

COPY package.json yarn.lock .yarnrc.yml ./

RUN --mount=type=cache,target=/root/.yarn/berry/cache \
    yarn workspaces focus --production

FROM node:26.7-alpine AS production
ENV NODE_ENV=production

WORKDIR /app

COPY --chown=node:node package.json ./
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist

USER node
EXPOSE 50052

CMD ["node", "dist/main.js"]