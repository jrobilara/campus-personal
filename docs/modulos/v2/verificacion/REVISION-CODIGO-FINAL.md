# Revisión de cierre del código de la v2 (2026-12-25)

Rango: `755ff4f` (cierre de v1) → `main` (`65373ae`), sin `src/content`. Rama `app/revision-final`, sin push.
Revisor que no escribió el código.

## Hallazgos confirmados

| # | Gravedad | Qué pasaba | Cómo se confirmó | Estado |
|---|---|---|---|---|
| 1 | Medio | Ejercicio numérico: quien escribe los miles como el sitio ("20.473") recibía "No da": se leía 20,473. "1.133,33" se rechazaba como no numérico. | Prueba de unidad en rojo (`tests/correccion.test.ts`). | Arreglado (`7cb25df`) |
| 2 | Medio | Ajustes: "Deshacer la importación" queda visible para siempre y un solo clic volvía al progreso viejo, borrando todo lo estudiado desde que se importó, sin vuelta atrás. Viene de la v1. | Lectura de `importar.ts` y Playwright en rojo (no pedía confirmación). | Arreglado (`d0d3cf5`) |
| 3 | Medio | Buscar en un celular angosto: con "http", "script" o "PATH" la página se ensanchaba hasta 789 px a 320 px de pantalla. | Playwright en rojo (`e2e/busqueda.spec.ts`). | Arreglado (`560ca69`) |
| 4 | Menor | Opción múltiple y V/F: después de "Probar de nuevo" el foco del teclado caía al principio de la página. | Sonda de Playwright (opción múltiple; V/F, en la segunda pasada). | Arreglado, una línea (`79436a4`) |
| 5 | Menor | Una página de servidores repite el id `sm-sombra` (dos simuladores de estados). No se ve ningún efecto. | Barrido de las 172 páginas. | Arreglado después (`ccffceb`) |

La regla del #1: se prueban las dos lecturas y vale la que dé bien; "1.500" sigue siendo correcto para una respuesta 1,5.

## Las sospechas, segunda pasada

| Sospecha | ¿Se confirmó? Con qué | Qué se hizo |
|---|---|---|
| «Limpiar huérfanos» con una copia vieja borra temas nuevos | Sí: Playwright con un catálogo recortado, en rojo. | Antes de borrar pide `catalogo.json` sin caché y solo borra lo que no conocen ni la copia ni la publicada; sin internet no borra. Sin cambio de formato (`0465ba5`). |
| La actualización recarga con una ronda en curso | Sí: dos `dist` distintos sobre un mismo servidor; se recargaban trivia, desafío, simulacro y repaso. | La recarga espera (`src/lib/recarga.ts`): en el desafío hasta volver al menú, en el repaso hasta cambiar de página (`e0fcacf`). Repetido con dos `dist`: ninguna se corta, sin nada empezado recarga sola y hubo 0 pedidos fallidos. |
| Caso de guardia que no se guarda | Sí: Playwright con la escritura de IndexedDB rota, en rojo. | El mismo aviso de los ejercicios (`3be74e0`). |
| «Hoy ya lo hiciste» después de medianoche | Sí: Playwright con el reloj cambiado, en rojo. | El reloj de las islas también mira al volver a la pestaña (`7babc58`). |
| Desafío abandonado y rejugado | Sí: se salió en la 4.ª, se rejugó con las respuestas vistas y quedó anotado 5 de 5. | **No se cambió la regla**: `SPEC.md` y `CONTRATO-V2.md` no la definen (`PROGRESO-V2.md` dice «primer intento» sin decir si uno sin terminar cuenta). |

Recomendación para el desafío: que al volver a entrar se **retome** donde quedó, con las respuestas ya dadas fijas (guardadas junto a los ids en `campus:desafio`). No castiga a quien se fue sin querer, no deja rehacer lo visto y no toca el formato del progreso.

Además: el id `sm-sombra` ya no se repite (`ccffceb`), y el foco tras «Probar de nuevo» quedó probado también en verdadero/falso.

`main` avanzó mientras tanto: `git merge-tree` no muestra conflictos, pero las dos cosas juntas no se probaron.

## Qué se corrió

- Segunda pasada: `npm test` 634 en verde y 3 salteadas, `astro check` 0 errores, y 163 pruebas de Playwright en verde (actualización, ajustes, práctica, desafío, simulacro, repaso, progreso, sin conexión, máquina de estados y móvil).
- Primera pasada: `npm test`: 633 en verde, 3 salteadas. `astro check`: 0 errores. Build: 173 páginas; precache de 482 entradas (21,8 MB).
- Playwright, con `--workers=2`: búsqueda, progreso, ajustes, práctica, ejercicios v2, progreso v2, avisos y móvil: 134 en verde; sin conexión, desafío y simulacro: 15 en verde.
- Sondas propias: 172 páginas a 320 px sin desborde ni errores de consola; contraste sin fallos en claro y oscuro en portada, áreas nuevas, desafío, proyectos, materias, progreso y ajustes; búsqueda con HTML sin inyección.
- Progreso: sin errores encontrados en la migración v1→v2, el import inválido o de versión futura y la escritura de las acciones contra el esquema (lectura de código y pruebas existentes).

## Qué no se miró

- La suite completa de Playwright (no se corrieron, entre otras, las de cada simulador).
- Las cuentas de los simuladores: solo se leyeron bits, memoria, criptografía, línea de tiempo, movimiento y el kit común.
- Celular real, lector de pantalla real, almacenamiento lleno de verdad y la actualización sobre GitHub Pages (se probó con un servidor local).
- `scripts` y `.github` más allá del diff de `deploy.yml`; el contenido (`src/content`).
