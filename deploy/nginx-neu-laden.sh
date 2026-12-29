#!/bin/sh
# Läuft neben nginx: lädt eine geänderte Konfiguration ohne Unterbrechung nach.
stand() { cat /etc/nginx/conf.d/*.conf | md5sum; }
alt=$(stand)
while sleep 10; do
  neu=$(stand)
  [ "$neu" = "$alt" ] && continue
  if nginx -t -q; then nginx -s reload; alt=$neu; fi
done
