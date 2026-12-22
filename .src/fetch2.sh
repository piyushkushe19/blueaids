#!/bin/bash
cd "$(dirname "$0")"
good() { [ -f "$1" ] && [ $(wc -c < "$1") -gt 2000 ] && ! grep -q "One moment, please" "$1"; }
while read ts url name; do
  f="p2/$name.html"
  good "$f" && continue
  for i in 1 2 3 4; do
    curl -sS -m 90 -L "https://web.archive.org/web/${ts}id_/${url}" -o "$f" 2>/dev/null
    if good "$f"; then echo "OK $name"; break; fi
    sleep $((i*6))
  done
  sleep 1
done < best.txt
echo DONE
