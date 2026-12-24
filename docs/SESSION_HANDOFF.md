# Handoff — campus-personal

> Foto de dónde quedamos. `/cierre` lo SOBREESCRIBE ENTERO: acá no se apila historia (eso es el CHANGELOG). Tope 5.000 bytes, secciones fijas y en este orden. Si no entra: el detalle va al CHANGELOG, las trampas a `referencia/trampas.md` y los pendientes al TODO.

## Estado
- Rama · entorno: main · local; el sitio está publicado en GitHub Pages (`https://jrobilara.github.io/campus-personal/`)
- Accesos temporales a producción: ninguno
- Producción: v1 TERMINADA y publicada (módulo `COMPLETO 2026-11-12`). 24 temas en 6 áreas, verificados. Chequeo completo verde: astro check 0 errores, 381 unit, 174 e2e. Probado en vivo: portada, temas, "varianza", offline y export/import.

## Próximo paso
v2 EN OBRA (`docs/modulos/v2/SPEC.md` y `SPEC-2.md`). La base (paquete A) está construida: áreas nuevas ocultas, progreso v2, materias, cobertura, ejercicios nuevos y simuladores en "en construcción". Sigue: el resto de los paquetes, el anexo de props de `SimSenal` y `SimControl`, y escribir y verificar los temas por tramos según `docs/modulos/v2/diseno/CONTRATO-V2.md`; un área se ve recién al sumarla en `src/content/cobertura.yaml`. Sin push todavía.

## Bloqueos
- ninguno

## Te espera
- Decidir el precache del HTML: pasarlo a runtime caching bajaría a la mitad la primera instalación del service worker, pero se pierde el offline de los temas no visitados (está en el TODO).
- Vetar o ajustar la lista de temas de v1 (SPEC-0, "Temas de v1"), sigue abierto en el TODO.

## En curso
- nada: v1 cerrada. El SPEC de v1 quedó `COMPLETO`; `ready --pendientes` no lista nada.

## Contexto
- Metodología: director que no construye, Opus medio planifica y Sonnet alto ejecuta; el verificador es siempre distinto del autor; cero hallazgos abiertos para dar un tema por terminado.
- Repo público `jrobilara/campus-personal`; `gh` autenticado con `repo` y `workflow`. Push a `main` despliega solo.
- Un proceso pesado por vez (build y Playwright juntos dan exit 137). Node 24 con nvm.
- Trampas del stack: `docs/modulos/v1/investigacion/stack-verificado.md` y `docs/referencia/trampas.md`.
