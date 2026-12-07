# syntax=docker/dockerfile:1

# Build stage: bundle the frontend with browserify.
#
# NOTE: Node.js is only used at build time now. The Express server that used
# to serve the site (and the AVR toolchain for server-side compilation) has
# been removed; the site is a static archive served by nginx.
FROM node:12.18.1-alpine AS build

COPY package.json /src/package.json
WORKDIR /src

RUN npm install

COPY . /src

# The frontend requires src/const/local.json (gitignored dev config); create a
# default if the build context doesn't have one.
RUN test -f src/const/local.json || printf '{\n\t"PRESETS": "/presets/"\n}\n' > src/const/local.json

RUN npm run deploy

# Serve stage: nginx serves the bundled static output on port 80.
FROM nginx:stable-alpine

COPY --from=build /src/static /usr/share/nginx/html
