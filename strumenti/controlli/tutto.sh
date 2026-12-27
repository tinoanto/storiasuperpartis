#!/usr/bin/env bash
# Tutti i controlli: tipi, test, build, poi il sito nel browser. Circa 40 secondi. Non fa commit.
# Schermate e registri vanno in $USCITA (predefinita: una cartella temporanea). Richiede Playwright con Chromium.
cd "$(dirname "$0")/../.." || exit 1
export USCITA="${USCITA:-$(mktemp -d)}"; U=$USCITA; echo "uscita in $U"
npx tsc --noEmit -p . > "$U/tipi" 2>&1 & A=$!; npx vitest run > "$U/test" 2>&1 & B=$!; npx vite build > "$U/build" 2>&1 & C=$!
wait $A; a=$?; wait $B; b=$?; wait $C; c=$?; echo "tsc $a vitest $b build $c"; grep Tests "$U/test"
if [ "$a$b$c" != 000 ]; then cat "$U/tipi" "$U/build"; grep -v node_modules "$U/test" | head -70; exit 1; fi
node_modules/.bin/vite preview --port 4173 --strictPort > "$U/server" 2>&1 & P=$!
trap 'kill $P 2>/dev/null' EXIT
i=0; until curl -s -m 2 -o /dev/null --noproxy '*' localhost:4173; do sleep .2; i=$((i+1)); [ $i -gt 75 ] && { echo 'server non partito'; cat "$U/server"; exit 1; }; done
J=; for f in navigazione schede epoche barre; do (timeout 60 node strumenti/controlli/$f.cjs; echo "$f uscita $?") > "$U/$f.log" 2>&1 & J="$J $!"; done; wait $J
cat "$U"/{navigazione,schede,epoche,barre}.log
! grep -qE 'overflow(-x)? [1-9]|uscita [1-9]|^ERR|incomplete \[[^]]' "$U"/*.log
