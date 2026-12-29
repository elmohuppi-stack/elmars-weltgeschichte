#!/bin/sh
# Legt die neue Fassung neben die laufende und schaltet den Verweis `aktuell` atomar um.
set -eu
name=$(date -u +%Y%m%dT%H%M%S)-$$
mkdir -p /srv/fassungen
cp -a /dist "/srv/fassungen/$name"
test -s "/srv/fassungen/$name/index.html"
ln -sfn "fassungen/$name" /srv/aktuell.neu
mv -T /srv/aktuell.neu /srv/aktuell
# Die beiden neuesten behalten (laufende Anfragen an die vorige), ältere löschen.
ls -1 /srv/fassungen | sort -r | tail -n +3 | while read -r alt; do rm -rf "/srv/fassungen/$alt"; done
echo "veröffentlicht: $name"
