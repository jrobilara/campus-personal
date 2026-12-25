# v2: criterios de aceptación, contrastados con el repo

2026-12-25 · rama `publica/senales` (`282ce82`) · hecho por un agente que no escribió nada de la v2.

**Cómo se miró.** Conteos con un script propio sobre `src/content/` (YAML y MDX, sin el ejemplo); lectura de reglas y pruebas; y el sitio ya armado de `contenido-energia/dist` (armado dos minutos antes del último commit). **No se corrieron** builds, Vitest ni Playwright, y no se abrió el sitio publicado. "Cumplido (leído)" quiere decir que el código y la prueba que lo cuida están, pero nadie la corrió en esta pasada. `origin/main` todavía tiene 13 áreas, 103 temas y 47 proyectos.

## Criterios de `SPEC.md`

| # | Criterio (resumido) | Estado | Evidencia | Qué falta |
|---|---|---|---|---|
| 1 | Publicado: 13 áreas (14 con SPEC-2), ≥99 temas (≥110); `/materias/` con ≥1 tema por materia de Informática con programa publicado | **Parcial** | Script: 14 áreas visibles, 114 temas; `dist` los muestra. Las 30 materias exigidas (programa leído) tienen tema | Publicar. Sin tema: 3623, 3624, 3635, 3652 y 3676, cuyos programas no se leyeron (`diseno/PROGRAMAS-FALTANTES.md`); otras 16 sin leer se vinculan solo por nombre |
| 2 | Tema nuevo: mínimos de v1, ≥1 fuente académica, informe de otro agente con 0 abiertos | Cumplido | 90 temas nuevos: 0 por debajo de los mínimos, 0 sin fuente académica, 90 informes cuya última línea dice APROBADO y 0 abiertos. Cuidan: I17 y `tests/publicacion.test.ts` | — (que el verificador fue otro agente y que la marca "académica" es cierta lo dicen los informes; no se rehízo) |
| 3 | Todos con ≥5 trivia con explicación y fuente; el build estricto falla si no; lo agregado a v1, verificado | Cumplido | 640 preguntas, de 5 a 7 por tema, todas con explicación, fuente y ≥2 dificultades por tema. I18 (`tests/contenido-v2.test.ts`). 24 informes `refuerzo-*.md` aprobados | — |
| 4 | El progreso v1 (guardado o importado) se conserva; un JSON inválido avisa y no toca nada | Cumplido (leído) | `src/progreso/{importar,migrar}.ts`; `tests/progreso-v2.test.ts` y `e2e/progreso-v2.spec.ts` | Probarlo con el progreso real del dueño tras publicar |
| 5 | Simulacro: puntaje por área, temas a repasar y queda guardado | Cumplido (leído) | `src/desafio/simulacro.ts`, `src/islas/desafio/Simulacro.tsx`; `e2e/simulacro.spec.ts` | — |
| 6 | ≥39 proyectos, tres magnitudes en cada área, todo tema en ≥1; el build estricto falla si no | Cumplido | 54 proyectos (16 chicos, 24 medianos, 14 grandes); las 14 áreas tienen las tres; 0 temas sin proyecto. I21 e I22 | — |
| 7 | Sin red, instalado: portada, un tema, trivia y un proyecto | Cumplido (leído) | `e2e/offline.spec.ts`, `e2e/desafio.spec.ts`, `e2e/proyectos.spec.ts`; `sw.js` guarda 523 archivos (24,5 MB sin comprimir), de a 8 | Probarlo en vivo |
| 8 | Pruebas de v1 en verde con el chequeo completo y nada desborda a 390 px | **Parcial** | Pruebas de ancho presentes (`e2e/movil.spec.ts` a 360 px, y por pantalla a 390 px). El TABLERO anota 376 de 377 e2e en una tanda anterior | Correr el chequeo completo sobre el commit que se publica |

## Criterios de `SPEC-2.md`

| # | Criterio | Estado | Evidencia | Qué falta |
|---|---|---|---|---|
| 1 | `/materias/` muestra Electrónica con sus temas y "solo por nombre"; correlativas de Informática según el PDF | Cumplido | 37 materias, 33 con tema (las 4 sin tema: Representación, dos Inglés y Proyecto Final); las correlativas de las 67 materias de Informática coinciden con `diseno/PLANES-ADJUNTOS.md` (comparadas por script) | — |
| 2 | Portada publicada: área nueva con 6 temas; Electrónica con 17 | **Parcial** | `dist`: 6 y 17 | Publicar |
| 3 | Los 11 temas cumplen 2 y 3 y están en ≥1 proyecto | Cumplido | Dentro de los conteos de arriba | — |
| 4 | Chequeo completo en verde | **Parcial** | No corrido en esta pasada | Correrlo antes de publicar |

## AGREGA y MODIFICA

| Renglón | Estado | Evidencia | Qué falta |
|---|---|---|---|
| 7 áreas, 60 temas | Cumplido | electrónica 13 (+4 de SPEC-2), energía 9, informática 9, redes 7, IA 6, software y gestión 6, cultura 10 | — |
| 19 temas en las áreas de v1 | Cumplido | datos +3, arquitecturas +2, servidores +2, matemática +7 (+1 de SPEC-2), probabilidad +3, soporte +2 | — |
| Los 24 de v1 más hondos | Cumplido | Los 24 suman ≥1 `<Profundizar>` (24 bloques), ≥2 ejercicios (48) y ≥5 trivia (120); no falta ningún id de v1 | — |
| Materias por año; Licenciatura "solo por nombre" | Cumplido | `src/pages/materias/index.astro`, `dist/materias/`. 11 materias de la Licenciatura sin temas, y lo dicen | — |
| Ponete a prueba: desafío del día, trivia, simulacro | Cumplido (leído) | 5 preguntas fijas por día, áreas, 10 o 20, reloj de 20 s opcional, simulacro sin corrección hasta entregar; `e2e/desafio.spec.ts`, `simulacro.spec.ts` | — |
| Trivia por tema | Cumplido | Ver criterio 3 | — |
| Ordenar y emparejar | Cumplido | 102 y 101 ejercicios | — |
| Proyectos con horas, costo, dificultad, temas, materias, materiales, pasos con casillas, "listo cuando" y cómo seguir; cada tema muestra los suyos | Cumplido (leído) | 54 páginas en `dist`; ninguno sin materiales, pasos, "listo cuando" o "seguir"; `e2e/proyectos.spec.ts` | — |
| Simuladores nuevos (≤15, +2 de SPEC-2) | Cumplido | 17 nuevos; 29 en total, los 29 usados en 210 lugares | Falta una pasada visual (ver TODO) |
| Pantallas según `prototipo/index.html` | **No comprobado** | No se comparó | Mirarlas contra el prototipo |
| SPEC-2: área Señales (6), 4 de Electrónica, química, `SimSenal`, `SimControl` | Cumplido | Carpetas y `src/simuladores/` | — |
| SPEC-2: ≥3 proyectos del área nueva, uno por magnitud | Cumplido | 3, uno de cada una | — |
| SPEC-2: carrera Electrónica "solo por nombre" y correlativas en las dos ingenierías | **Parcial** | Carrera cargada; correlativas solo en Informática | El plan de Electrónica que trajo el dueño no trae correlativas: no hay de dónde sacarlas |
| Progreso `version: 2` con migración al importar y al leer | Cumplido (leído) | Ver criterio 4 | — |
| `materias` puede ir vacío | Cumplido | 12 temas sin materia | — |
| Portada, menú, progreso y buscador muestran lo nuevo | Cumplido (leído) | Portada y menú vistos en `dist`; `e2e/progreso-v2`, `simulacro` y `proyectos` | — |
| NORTE y guía al día | Cumplido | NORTE no dice nada falso; la guía se actualizó en este cierre | — |

## Conteos

14 áreas · 114 temas (24 de v1 + 90 nuevos) · 1.064 tarjetas · 645 ejercicios (262 numéricos, 103 de opción múltiple, 102 de ordenar, 101 de emparejar, 77 de verdadero o falso) · 640 preguntas de trivia · 274 problemas · 45 casos de guardia · 54 proyectos (24 de software, 15 de hardware, 11 de datos, 4 de simulación) · 29 simuladores · 1.129 fuentes citadas en los temas (16 "para ver más") · informes: 90 de temas nuevos, 24 de refuerzo, 54 de proyectos y 24 validaciones.
