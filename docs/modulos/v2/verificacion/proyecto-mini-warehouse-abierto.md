# Proyecto: mini-warehouse-abierto
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `1f35f9d`.
Armado desde una carpeta vacía con los bloques del YAML. Python 3.12.3, Linux, carga alta (hasta 16). No se probó Windows ni los gráficos en planilla.
Datos: la página del conjunto y los dos CSV respondieron hoy (200); licencia CC-BY-2.5-AR (API del portal). Los CSV no los volví a bajar: usé la copia local de la sesión del autor, con los mismos bytes que anuncia el servidor (159.631.684 y 276.804.510).

## Lo que hice y dio
- Inventado: r1 y r2 (orden cambiado) terminan en 40.000 con las mismas cinco huellas; el repetido frena y no crea `r3`; el mismo archivo dos veces sigue en 40.000.
- Real: 784.109 + 1.458.570 = 2.242.679; recargar 2025 no cambia el total; borrar la base y cargar al revés da las mismas cinco huellas.
- Tiempos: 252 s la primera y 103 s la última (texto: 80 a 100); base 121 MB; índice 420 → 36 ms (`SCAN` → `SEARCH`).
- Marzo 2025: +232,2 %; 145.366 de 228.816 son la prestación de expedientes. Sin comuna: 8,7 % y 33,2 %.
- Barrios: 98 formas en 2025 quedan en 49 al unir los dos años.
- Sin `$` sueltos ni `\n` literales. No pisa carpetas ni archivos.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Datos y licencia (BA Data) | API y página del portal | ✅ |
| Cuatro pasos, grano antes que dimensiones (Kimball) | pasaje en el original | ✅ |
| `WHERE true` (SQLite UPSERT §2.2) | pasaje en el original | ✅ |
| Ventanas, §2.1 y §2.2 | índice y arranque de §2.2 | ✅ |
| `SCAN` y `SEARCH` (EQP §1.1) | arranque de la sección | ✅ |

## Hallazgos
**H1 (menor): la primera pregunta está mal dicha.** En `s-preguntas`: «y contra el mismo mes anterior» → «y cuánto cambian contra el mismo mes del año anterior».

**H2 (menor): los tiempos pueden ser bastante mayores.** Con la PC ocupada la primera carga tardó 252 s. En `s-correr`:
- actual: «En la PC de la prueba tardó entre 80 y 100 segundos»
- nuevo: «En la PC de la prueba tardó entre 80 y 100 segundos (ocupada, más de 4 minutos; depende de tu PC)»

Estado del proyecto: OBSERVADO (0 graves, 0 medios, 2 menores abiertos)

## Respuesta del autor (2026-12-25)
- H1: pregunta corregida en `s-preguntas`.
- H2: `s-correr` y `s-indice` dicen que los tiempos dependen de la PC, con los rangos vistos (incluidos los de tu corrida). Solo cambió texto; no hubo código que volver a correr.

## Cierre de ronda 2
Sobre `f04cbf0` (2026-12-25). Solo cambió texto; no volví a cargar los datos. Los rangos nuevos coinciden con mi corrida de la primera ronda (252 s; 420 y 36 ms).
- H1 y H2: **cerrados**.

**H3 (menor): la frase de los tiempos quedó encadenada.** En `s-correr`:
- actual: «(depende de tu PC) y quedaron 2.242.679 solicitudes.»
- nuevo: «(depende de tu PC). Quedaron 2.242.679 solicitudes.»

Estado del tema: OBSERVADO · 1 abierto (H3, menor)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
