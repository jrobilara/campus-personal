#!/bin/bash
# uso: e2e.sh <carpeta de salida>; build con ejemplo, un servidor y las pruebas en dos mitades simultáneas.
# Cada proceso va en su propio grupo (setsid) para que, si se corta por memoria, no quede nada vivo.
O=$1; mkdir -p $O; source ~/.nvm/nvm.sh >/dev/null; nvm use 24 >/dev/null; export CAMPUS_ESTRICTO=1
exec 9>/tmp/campus-pesado.lock; flock 9
CAMPUS_INCLUIR_EJEMPLO=1 npm run build >$O/build-e2e.log 2>&1 9>&- || { echo "build con ejemplo falló"; exit 1; }
PW=node_modules/.bin/playwright; AS=node_modules/.bin/astro
setsid node $AS preview --port 4321 --ignore-lock >$O/prev.log 2>&1 9>&- & P=$!
for i in $(seq 60); do curl -sf http://localhost:4321/campus-personal/ >/dev/null && break; sleep 0.5; done
export E2E_BASE_URL=http://localhost:4321/campus-personal/; T0=$SECONDS
for k in 1 2; do setsid node $PW test --shard=$k/2 --workers=2 --reporter=line --output=$O/res$k >$O/e2e$k.log 2>&1 9>&- & eval "Q$k=$!"; done
fin() { kill -- -$P -$Q1 -$Q2 2>/dev/null; }; trap fin EXIT
( B=0; while sleep 3; do M=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo); if [ $M -lt 600 ]; then B=$((B+1)); else B=0; fi; [ $B -ge 2 ] && { echo "CORTADO por memoria: $M MB libres"; kill -- -$Q1 -$Q2; break; }; done ) 9>&- & G=$!
wait $Q1; R1=$?; wait $Q2; R2=$?; kill $G 2>/dev/null
echo "mitades: $R1 $R2 en $((SECONDS-T0)) s"; for k in 1 2; do grep -E "^\s+[0-9]+ (passed|failed|flaky|skipped|did not run)" $O/e2e$k.log; grep -E "^\s+[0-9]+\) " $O/e2e$k.log | sort -u; done
[ $R1 = 0 ] && [ $R2 = 0 ]
