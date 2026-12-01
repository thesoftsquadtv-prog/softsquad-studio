#!/bin/bash
# cmget.sh outdir "File_name.webm" ...  — patient Commons downloader (transcoded 1080p/720p/480p, then original — originals are throttled far harder than transcodes), long backoff on 429
out=$1; shift
for f in "$@"; do
  f=${f// /_}; h=$(printf %s "$f" | md5sum | cut -c1-2)
  base="https://upload.wikimedia.org/wikipedia/commons"
  ok=0
  for try in $(seq 1 12); do
    for u in "$base/transcoded/${h:0:1}/$h/$f/$f.1080p.vp9.webm" "$base/transcoded/${h:0:1}/$h/$f/$f.720p.vp9.webm" "$base/transcoded/${h:0:1}/$h/$f/$f.480p.vp9.webm" "$base/${h:0:1}/$h/$f"; do
      c=$(curl -sS -o "$out/$f.part" -w "%{http_code}" -A "IntoTheWildHours/1.0 (wildlife documentary edit)" "$u")
      if [ "$c" = 200 ]; then mv "$out/$f.part" "$out/$f"; echo "OK $f <- $u"; ok=1; break 2; fi
      echo "$c $u" >&2
      [ "$c" = 404 ] && continue
      sleep $((20 + try * 15))
    done
  done
  [ $ok = 0 ] && echo "FAIL $f"
  sleep 20
done
