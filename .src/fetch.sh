#!/bin/bash
cd "$(dirname "$0")"
while read ts url name; do
  f="pages/$name.html"
  if [ -f "$f" ] && [ $(wc -c < "$f") -gt 2000 ]; then continue; fi
  for i in 1 2 3 4; do
    curl -sS -m 90 -L "https://web.archive.org/web/${ts}id_/${url}" -o "$f" 2>/dev/null
    if [ -f "$f" ] && [ $(wc -c < "$f") -gt 2000 ]; then echo "OK $name"; break; fi
    sleep $((i*8))
  done
  sleep 1.5
done < ordered.txt
echo DONE
