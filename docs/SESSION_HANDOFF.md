# Handoff — campus-personal

> Foto de dónde quedamos. `/cierre` lo SOBREESCRIBE ENTERO: acá no se apila historia (eso es el CHANGELOG). Tope 5.000 bytes, secciones fijas y en este orden. Si no entra: el detalle va al CHANGELOG, las trampas a `referencia/trampas.md` y los pendientes al TODO.

## Estado
- Rama · entorno: `app/v3-tramo1`, en su worktree · local
- Accesos temporales a producción: ninguno
- Producción: v2 (14 áreas, 114 temas, 54 proyectos). La etapa 1 de v3 está construida, revisada y sin publicar hasta que Juan diga.

## Próximo paso
Con el OK de Juan, llevar `app/v3-tramo1` a `main`, publicar y probar el sitio en vivo. Después, tramo 2 de `docs/modulos/v3/README.md`: 9 temas de energía y electrónica con sus proyectos.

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
