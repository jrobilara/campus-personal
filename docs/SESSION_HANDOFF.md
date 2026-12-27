# Handoff — campus-personal

> Foto de dónde quedamos. `/cierre` lo SOBREESCRIBE ENTERO: acá no se apila historia (eso es el CHANGELOG). Tope 5.000 bytes, secciones fijas y en este orden. Si no entra: el detalle va al CHANGELOG, las trampas a `referencia/trampas.md` y los pendientes al TODO.

## Estado
- Rama · entorno: main · local; el sitio está publicado en GitHub Pages (`https://jrobilara.github.io/campus-personal/`)
- Accesos temporales a producción: ninguno
- Producción: v3, etapa 1, con el OK de Juan del 2026-12-27 ("Sí, publicala y seguí con la segunda etapa"). 14 áreas, 114 temas, 54 proyectos y 8 problemas reales.

## Próximo paso
Publicar la etapa 2 de v3 (rama `contenido/v3-tramo2`): 9 temas y 6 proyectos aprobados, con 0 hallazgos abiertos. Chequeo completo en verde (`a75e09e`); espera el OK de Juan para publicar. Después, etapa 3: 10 temas de análisis y programación, 2 proyectos y 16 problemas.

## Bloqueos
- ninguno

## Te espera
- Bajar los programas que la universidad no deja leer a un programa: lista con enlaces en `docs/modulos/v2/diseno/PROGRAMAS-FALTANTES.md`. Con eso se cubren las 5 materias de Informática que hoy no tienen tema.
- Decir si el plan de Electrónica adjunto es el vigente y si hay correlativas (no las trae).
- Mirar el campus en el celular y decir qué temas sobran o faltan.

## En curso
- v3: módulo dirigido por la sesión del Arquitecto con subagentes Sonnet (`docs/modulos/v3/README.md`).

## Contexto
- Metodología: una sesión dirige; Sonnet escribe y contrasta (nunca el mismo agente), Opus planifica y valida; cero hallazgos abiertos para publicar.
- Repo público `jrobilara/campus-personal`; `gh` autenticado con `repo` y `workflow`. Push a `main` despliega solo, en unos 5 minutos.
- Un proceso pesado por vez: la PC no tiene swap. Node 24 con nvm. Vitest y build de publicación con `CAMPUS_ESTRICTO=1`.
- Ningún proyecto de hardware se armó de verdad; cada uno lo avisa en su página.
- Trampas del stack: `docs/modulos/v1/investigacion/stack-verificado.md` y `docs/referencia/trampas.md`.
