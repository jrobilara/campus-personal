# Verificación del refuerzo: SQL analítico

- **Tema:** `analisis-datos/sql-analitico`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor (refuerzo v2)
- **Veredicto:** APROBADO (ronda 2; el detalle de la ronda 1 queda abajo)
- **Alcance:** solo lo agregado desde `3fd6e9d`: un Profundizar, 2 ejercicios y 5 trivias. `git diff --numstat` da cero líneas borradas y la comparación por id de `practica.yaml` no muestra ningún ítem de v1 cambiado. Sin builds ni Playwright.

**Método.** Documentación actual de PostgreSQL en crudo y la consulta publicada ejecutada en un PostgreSQL 17.12 descartable (sin red). Los originales se bajaron con `curl` y se leyeron como texto (PDF con `pdftotext`). Los números se rehicieron con Python.

## Afirmaciones

| Ítem | Afirmación | Fuente y ubicación | Qué leí | Resultado |
|---|---|---|---|---|
| Profundizar | `generate_series` con fechas e intervalo | pg-series, tabla | pasaje leído en el original | ✅ |
| Profundizar | 700 con calendario, 1066,67 sin él | tabla del tema | ejecutado | ✅ |
| e-orden-logico-consulta | Orden lógico | pg-select Description; ventanas, §7.2.5 | pasaje leído en el original | ✅ |
| e-parejas-funciones-ventana | row_number, rank, dense_rank, lag, ntile | pg-funciones | pasaje leído en el original | ✅ |
| q-count-columna-nulos | count(*) y count(col) | pg-agregados §9.21 | fragmento buscado | ✅ contenido; ❌ hallazgo 1 |
| q-promedio-con-dia-faltante / q-serie | 450; 1,4,7,10 | pg-series | ejecutado | ✅ |
| q-where-antes-de-ventana | WHERE antes de la ventana | pg-ventana §3.5 | pasaje leído en el original | ✅ |
| q-limit-sin-order | Sin ORDER BY no hay orden | pg-select | pasaje leído en el original | ✅ |

## Cálculos y respuestas

count(*) 10 y count(descuento) 7; avg(300, 600) = 450; generate_series(1,10,3) = 4 filas. Las opciones incorrectas no se sostienen.

## Hallazgos abiertos

1. **[medio]** `pg-agregados` cita «§9.21» (en `tema.mdx` y en `q-count-columna-nulos`) con la URL `/current/`, que hoy sirve PostgreSQL 19, donde las funciones de agregación son la §9.22 (la de ventana pasó a 9.23 y apunta a «Section 9.22» para los agregados). Arreglo: fijar la URL en `/docs/18/` o citar por el nombre de la sección.

## Notas que no bloquean

- La `pg-funciones §9.22` de v1, que usa también `e-parejas-funciones-ventana`, tiene el mismo corrimiento (hoy 9.23): es de v1, queda para el director.
- `e-parejas-funciones-ventana`: «solo cambian ante empates» debería decir «solo se diferencian cuando hay empates».

Estado al cierre de la ronda 1: OBSERVADO · 1 abierto

## Cierre de ronda 2

Solo lo cambiado en `fbe60ee`. Sin builds ni Playwright.

- Hallazgo 1, cerrado: en `/docs/18/` (páginas bajadas) los agregados son la §9.21 y las funciones de ventana la §9.22. Las de `generate_series` y `SELECT` dicen lo mismo que leí antes.
- De v1 solo cambió la URL de `pg-funciones` (comparé todas las fuentes de los 8 temas contra `3fd6e9d`; es la única línea borrada).
- `e-parejas-funciones-ventana`: redacción corregida.

Estado del tema: APROBADO · 0 abiertos
