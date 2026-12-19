#!/bin/sh
# Separate Veröffentlichung ohne Entwicklungsunterlagen oder Git-Historie.
set -eu
cd "$(dirname "$0")/.."
dest=${1:?Bitte neues Zielverzeichnis angeben}
node --check spiel/spiel.js
node --check spiel/abenteuer.js
mkdir -- "$dest"
mkdir "$dest/release"
cp release/previews.py "$dest/release/"
mkdir -p "$dest/.github/workflows" "$dest/spiel"
cp .github/workflows/pages.yml "$dest/.github/workflows/"
for f in index.html stil.css spiel.js abenteuer.js hof.webp stube.webp hofgang.webp museum.webp karte.webp tuer.webp gang.webp zeichen.webp gabel.webp keller.webp wand.webp truhe.webp fund.webp ende.webp; do
    test -s "spiel/$f"
    cp "spiel/$f" "$dest/spiel/"
done
