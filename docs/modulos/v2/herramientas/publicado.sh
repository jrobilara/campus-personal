#!/bin/bash
# uso: publicado.sh <sha> <páginas> <palabra> <sin conexión>: espera el deploy de ese commit y prueba el sitio
source ~/.nvm/nvm.sh >/dev/null; nvm use 24 >/dev/null; S=$(dirname $0); T0=$SECONDS
ID=$(gh run list -R jrobilara/campus-personal --commit $1 --limit 1 --json databaseId -q '.[0].databaseId'); gh run watch $ID -R jrobilara/campus-personal --exit-status >/dev/null 2>&1; W=$?; echo "workflow $W ($((SECONDS-T0)) s)"; [ $W = 0 ] || exit 1
T0=$SECONDS; cp $S/vivo2.mjs ./.vivo-tmp.mjs; timeout 400 node ./.vivo-tmp.mjs "$2" "$3" "$4"; V=$?; rm -f ./.vivo-tmp.mjs; echo "vivo $V ($((SECONDS-T0)) s)"; exit $V
