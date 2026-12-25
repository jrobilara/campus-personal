# Herramientas del director (v2)

Las que se usaron para integrar y publicar la v2. No corren en el build ni en GitHub: son un punto de partida para la skill que está en `docs/TODO.md`. Traen rutas de una carpeta temporal (`S=…`) y puertos fijos: ajustalos antes de usarlas.

- `chequeo.sh <prefijo>`: tipos, unidad estricta, build y enlaces.
- `e2e.sh <carpeta>`: build con el tema de ejemplo y las pruebas del navegador en dos mitades, con corte si falta memoria (~14 min).
- `publicado.sh <commit> <páginas,…> <palabra> <páginas sin conexión,…>`: espera la publicación y prueba el sitio en vivo (usa `vivo2.mjs`).
- `aplicarb.py <informe> <cantidad> <nota>`: aplica los cambios «Actual / Nuevo» de una validación, cada uno una sola vez, y cierra el informe.
- `caps.mjs <carpeta> <área> <proyectos…>`: capturas de los simuladores en celular y PC, y aviso de desbordes y errores.
- `enlaces.py <dist>`: enlaces internos rotos.
