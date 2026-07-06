#!/usr/bin/env bash
# One-time fetch of the real FoodBank.co assets from the live Tilda CDN into
# this project, so the app doesn't depend on a third party's hosting.
# Safe to re-run (idempotent, overwrites).
set -euo pipefail

cd "$(dirname "$0")/.."

UA="Mozilla/5.0"
IMG_DIR="src/assets/images"

mkdir -p "$IMG_DIR/hero" "$IMG_DIR/showcase" "$IMG_DIR/people" "$IMG_DIR/logo" "$IMG_DIR/icons" public

fetch() {
  local url="$1" out="$2"
  echo "fetching $out"
  curl -sf -A "$UA" "$url" -o "$out"
}

fetch "https://static.tildacdn.one/tild3836-3432-4431-a361-346131386563/foodbank-landing-des.jpg" "$IMG_DIR/hero/hero-desktop.jpg"
fetch "https://static.tildacdn.one/tild6331-3363-4639-a534-656135336135/foodbank-landing-mob.jpg" "$IMG_DIR/hero/hero-mobile.jpg"

fetch "https://static.tildacdn.one/tild3364-6331-4435-b166-303164383431/foodbank-bali-logo-w.svg" "$IMG_DIR/logo/logo-white.svg"
fetch "https://static.tildacdn.one/tild3936-3238-4464-a363-633164626336/foodbank-bali-logo-b.svg" "$IMG_DIR/logo/logo-black.svg"

fetch "https://static.tildacdn.one/tild3563-3561-4732-a466-313062383837/1.jpg" "$IMG_DIR/showcase/1.jpg"
fetch "https://static.tildacdn.one/tild3965-6338-4230-b132-323733653232/2.jpg" "$IMG_DIR/showcase/2.jpg"
fetch "https://static.tildacdn.one/tild6361-3434-4234-b932-646532333338/3.jpg" "$IMG_DIR/showcase/3.jpg"
fetch "https://static.tildacdn.one/tild3737-3534-4032-a537-383161653937/4.jpg" "$IMG_DIR/showcase/4.jpg"
fetch "https://static.tildacdn.one/tild6634-3837-4334-b836-343232386366/5.jpg" "$IMG_DIR/showcase/5.jpg"
fetch "https://static.tildacdn.one/tild3962-3230-4437-b331-626638613863/6.jpg" "$IMG_DIR/showcase/6.jpg"
fetch "https://static.tildacdn.one/tild6166-3263-4937-a133-363563343062/7.jpg" "$IMG_DIR/showcase/7.jpg"
fetch "https://static.tildacdn.one/tild3533-3763-4430-b066-376338316335/8.jpg" "$IMG_DIR/showcase/8.jpg"
fetch "https://static.tildacdn.one/tild3066-6438-4038-a365-393333653062/9.jpg" "$IMG_DIR/showcase/9.jpg"
fetch "https://static.tildacdn.one/tild3437-6135-4665-a362-613263656365/10.jpg" "$IMG_DIR/showcase/10.jpg"
fetch "https://static.tildacdn.one/tild3838-3837-4633-b964-316137613030/11.jpg" "$IMG_DIR/showcase/11.jpg"
fetch "https://static.tildacdn.one/tild6265-6132-4564-a137-373638396139/12.jpg" "$IMG_DIR/showcase/12.jpg"

fetch "https://static.tildacdn.one/tild3162-3337-4563-b335-333833343864/max-bratsun.jpg" "$IMG_DIR/people/max-bratsun.jpg"
fetch "https://static.tildacdn.one/tild3335-3439-4237-b961-363164386632/gerda-mi.jpg" "$IMG_DIR/people/gerda-mi.jpg"
fetch "https://static.tildacdn.one/tild3366-6132-4635-b065-313464613335/jil.jpg" "$IMG_DIR/people/jil.jpg"

fetch "https://static.tildacdn.one/tild3866-6231-4134-b333-316530376131/paypal-w-cards-white.svg" "$IMG_DIR/icons/paypal-w-cards-white.svg"

fetch "https://static.tildacdn.one/tild6639-3662-4663-b539-613435363233/favicon.ico" "public/favicon.ico"

echo "Done."
