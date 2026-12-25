# Revisión de cierre del código de la v2 (2026-12-25)

Rango: `755ff4f` (cierre de v1) → `main` (`65373ae`), sin `src/content`. Rama `app/revision-final`, sin push.
Revisor que no escribió el código.

## Hallazgos confirmados

| # | Gravedad | Qué pasaba | Cómo se confirmó | Estado |
|---|---|---|---|---|
| 1 | Medio | Ejercicio numérico: quien escribe los miles como el sitio ("20.473") recibía "No da": se leía 20,473. "1.133,33" se rechazaba como no numérico. | Prueba de unidad en rojo (`tests/correccion.test.ts`). | Arreglado (`7cb25df`) |
| 2 | Medio | Ajustes: "Deshacer la importación" queda visible para siempre y un solo clic volvía al progreso viejo, borrando todo lo estudiado desde que se importó, sin vuelta atrás. Viene de la v1. | Lectura de `importar.ts` y Playwright en rojo (no pedía confirmación). | Arreglado (`d0d3cf5`) |
| 3 | Medio | Buscar en un celular angosto: con "http", "script" o "PATH" la página se ensanchaba hasta 789 px a 320 px de pantalla. | Playwright en rojo (`e2e/busqueda.spec.ts`). | Arreglado (`560ca69`) |
| 4 | Menor | Opción múltiple y V/F: después de "Probar de nuevo" el foco del teclado caía al principio de la página. | Sonda de Playwright (opción múltiple; V/F no se probó). | Arreglado, una línea (`79436a4`) |
| 5 | Menor | Una página de servidores repite el id `sm-sombra` (dos simuladores de estados). No se ve ningún efecto. | Barrido de las 172 páginas. | Sin arreglar |

La regla del #1: se prueban las dos lecturas y vale la que dé bien; "1.500" sigue siendo correcto para una respuesta 1,5.

## Sospechas (leídas en el código, no corridas)

- Desafío del día: salir antes de la última pregunta y volver a jugar permite contar el intento ya habiendo visto respuestas.
- El menú del desafío abierto de un día para otro muestra "Hoy ya lo hiciste" hasta que algo lo vuelva a dibujar.
- Con un catálogo viejo en caché, un import de un equipo más nuevo marcaría temas nuevos como huérfanos, y "Limpiar" los borraría.
- Casos de guardia: si el guardado falla solo queda en la consola.
- La actualización automática del service worker recarga la página y cortaría una ronda de trivia en curso.

## Qué se corrió

- `npm test`: 633 en verde, 3 salteadas. `astro check`: 0 errores. Build: 173 páginas; precache de 482 entradas (21,8 MB).
- Playwright, con `--workers=2`: búsqueda, progreso, ajustes, práctica, ejercicios v2, progreso v2, avisos y móvil: 134 en verde; sin conexión, desafío y simulacro: 15 en verde.
- Sondas propias: 172 páginas a 320 px sin desborde ni errores de consola; contraste sin fallos en claro y oscuro en portada, áreas nuevas, desafío, proyectos, materias, progreso y ajustes; búsqueda con HTML sin inyección.
- Progreso: sin errores encontrados en la migración v1→v2, el import inválido o de versión futura y la escritura de las acciones contra el esquema (lectura de código y pruebas existentes).

## Qué no se miró

- La suite completa de Playwright (no se corrieron, entre otras, las de cada simulador).
- Las cuentas de los simuladores: solo se leyeron bits, memoria, criptografía, línea de tiempo, movimiento y el kit común.
- Celular real, lector de pantalla real, almacenamiento lleno de verdad y la actualización del service worker entre dos versiones.
- `scripts` y `.github` más allá del diff de `deploy.yml`; el contenido (`src/content`).
