FROM ghcr.io/cirruslabs/flutter:latest AS builder
COPY --from=hairyhenderson/gomplate:stable /gomplate /bin/gomplate
WORKDIR /app
COPY ./pubspec.* ./
COPY ./assets ./assets
COPY ./lib ./lib
COPY ./web ./web
COPY ./docker/flutter_bootstrap.js ./web/flutter_bootstrap.js
RUN flutter config --enable-web
RUN flutter pub get
RUN flutter build web --release --base-href "/platform/admin-tool/"
RUN MODE=embedded gomplate -f ./build/web/flutter_bootstrap.js -o ./build/web/flutter_bootstrap_embedded.js
RUN MODE='' gomplate -f ./build/web/flutter_bootstrap.js -o ./build/web/flutter_bootstrap.js

FROM scratch AS build-out
COPY --from=builder /app/build/web /

FROM nginx:1.25-alpine AS build
COPY --from=builder /app/build/web /usr/share/nginx/html