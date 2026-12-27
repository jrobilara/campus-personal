# Handoff — campus-personal

> Foto de dónde quedamos. `/cierre` lo SOBREESCRIBE ENTERO: acá no se apila historia (eso es el CHANGELOG). Tope 5.000 bytes, secciones fijas y en este orden. Si no entra: el detalle va al CHANGELOG, las trampas a `referencia/trampas.md` y los pendientes al TODO.

## Estado
- Rama · entorno: main · local; el sitio está publicado en GitHub Pages (`https://jrobilara.github.io/campus-personal/`)
- Accesos temporales a producción: ninguno
- Producción: v3 completo, con el OK de Juan del 2026-12-27 ("Publica todo no te detengas"). 14 áreas, 133 temas, 62 proyectos y 24 problemas reales. La herramienta de análisis va en el repo, no en el sitio.

## Próximo paso
No hay módulo abierto. Lo primero a decidir con Juan: si se cambia OpenStax por otra fuente en los 27 temas y 9 proyectos publicados que lo citan (`docs/TODO.md`; recomendado: sí, como trabajo aparte).

## Bloqueos
- ninguno

## Te espera
- Bajar los programas que la universidad no deja leer a un programa: lista con enlaces en `docs/modulos/v2/diseno/PROGRAMAS-FALTANTES.md`. Con eso se confirman las materias que hoy están unidas solo por el nombre; dos no tienen tema (3624 y 3676).
- Decir si el plan de Electrónica adjunto es el vigente y si hay correlativas (no las trae).
- Mirar el campus en el celular y decir qué temas sobran o faltan.

## En curso
- nada

## Contexto
- Metodología: una sesión dirige; Sonnet escribe y contrasta (nunca el mismo agente), Opus planifica y valida; cero hallazgos abiertos para publicar.
- Repo público `jrobilara/campus-personal`; `gh` autenticado con `repo` y `workflow`. Push a `main` despliega solo, en unos 5 minutos.
- Un proceso pesado por vez: la PC no tiene swap. Node 24 con nvm. Vitest y build de publicación con `CAMPUS_ESTRICTO=1`.
- Ningún proyecto de hardware se armó de verdad; cada uno lo avisa en su página.
- Trampas del stack: `docs/modulos/v1/investigacion/stack-verificado.md` y `docs/referencia/trampas.md`.
