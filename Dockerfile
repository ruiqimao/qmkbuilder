FROM node:12.18.1-alpine

# NOTE: The AVR toolchain (make, gcc-avr, avr-libc) has been removed along with
# the server-side firmware compilation service, which was shut down permanently
# for security reasons. The site is now a static-only archive: the Express
# server only serves static files.

COPY src/package.json /src/package.json
WORKDIR /src

RUN npm install

COPY src /src
RUN npm run deploy

EXPOSE 80

ENV PORT 80
ENV STATIC /src/static

ENTRYPOINT ["node", "/src/server/index.js"]