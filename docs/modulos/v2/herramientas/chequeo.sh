#!/bin/bash
# uso: chequeo.sh <prefijo>: tipos, unidad y build normal (candado); después enlaces
S=/tmp/claude-1000/s/700706948819/scratchpad; P=$S/$1; export CAMPUS_ESTRICTO=1
exec 9>/tmp/campus-pesado.lock; flock 9
npx astro check >$P-check.log 2>&1 & a=$!; npx vitest run >$P-unit.log 2>&1 & b=$!
wait $a; echo check $?; wait $b; echo unit $?; grep -E "Tests |FAIL|AssertionError" $P-unit.log | head -20
npm run build >$P-build.log 2>&1; echo build $?; grep -iE "error" $P-build.log | head -5
python3 -I $S/enlaces.py dist | tail -4
