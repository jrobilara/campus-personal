# v3: criterios de aceptación, contrastados con el repo

2026-12-27 · hecho por la sesión que dirigió (conteos con git y lectura de las pruebas). No reemplaza los informes de cada pieza, que hizo otro agente.

| # | Criterio (resumido) | Estado | Evidencia |
|---|---|---|---|
| 1 | Lo de antes sigue igual y, sin elegir áreas, la cola del repaso es idéntica | Cumplido | `tests/areas.test.ts` la compara con la cola vieja; pruebas de antes en verde |
| 2 | Primero y Pausa | Cumplido | `tests/areas.test.ts`, `e2e/areas.spec.ts` |
| 3 | El progreso v1 y v2 se conserva; un archivo inválido avisa y no toca nada | Cumplido | `tests/progreso-v3.test.ts`, `e2e/progreso*.spec.ts` |
| 4 | Lo anotado sigue al recargar, exportar e importar | Cumplido | `e2e/{cuaderno,inventar,problemas}.spec.ts` |
| 5 | La guía frena con 220 V, litio suelto o más de 12 V | Cumplido | `tests/inventar.test.ts`, `e2e/inventar.spec.ts` |
| 6 | 24 problemas, 19 temas y 8 proyectos, cada uno con informe de otro agente y 0 abiertos | Cumplido | Contado con git: 24, 19 y 8; 24 informes de problemas y 27 de temas y proyectos nuevos, todos `APROBADO · 0 abiertos` |
| 7 | Pantallas nuevas sin red, con teclado y a 390 px | Cumplido | Las mismas pruebas del navegador, a 320 o 390 px (la herramienta, a 360) |
| 8 | La herramienta analiza lo válido, dice qué línea falla y no saca datos | Cumplido | `tests/herramienta-analizar.test.ts`, `e2e/herramienta-analizar.spec.ts` y `herramienta-analizar.md` |

**Sin probar:** celular de verdad, Firefox, Safari y lector de pantalla; proyectos sin armar; la herramienta, solo con archivos inventados.
