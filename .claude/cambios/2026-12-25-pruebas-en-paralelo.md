---
estado: propuesto
clase: 2
toca: [workflow-deploy]
origen: "sesión directora de la v2, 2026-12-25: las pruebas del navegador en fila demoraban cada publicación"
cicatriz: no
chico: sí
chico-por: "un solo archivo, sin quitar ninguna prueba"
urgente: no
---

## Caso de origen
Con 14 áreas, las pruebas del navegador corrían en fila en GitHub y cada publicación esperaba a todas.
## Regla
Los chequeos y las pruebas del navegador corren a la vez, las del navegador en cuatro partes. `build` espera a todos: si falla uno, no se publica nada.
## Dónde vive
`.github/workflows/deploy.yml` (trabajos `chequeos`, `e2e` y `build`), commit 30a5ac3.
## Medición
El 2026-12-25, con las cuatro partes, publicar llevó unos 5 minutos de punta a punta.
