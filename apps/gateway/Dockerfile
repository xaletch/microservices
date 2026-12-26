FROM node:26.7-alpine AS build

WORKDIR /app

RUN npm install -g corepack && corepack enable

COPY package.json yarn.lock .yarnrc.yml ./

RUN --mount=type=cache,target=/root/.yarn/berry/cache \
    yarn install --immutable

COPY . .

RUN yarn build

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
EXPOSE 8080

CMD ["node", "dist/main.js"]