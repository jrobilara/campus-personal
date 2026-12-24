# Verificación del refuerzo: Elegir el gráfico

- **Tema:** `analisis-datos/elegir-el-grafico`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor (refuerzo v2)
- **Veredicto:** APROBADO (ronda 2; el detalle de la ronda 1 queda abajo)
- **Alcance:** solo lo agregado desde `3fd6e9d`: un Profundizar, 2 ejercicios y 5 trivias. `git diff --numstat` da cero líneas borradas y la comparación por id de `practica.yaml` no muestra ningún ítem de v1 cambiado. Sin builds ni Playwright.

**Método.** Wilke caps. 3, 4, 5, 10, 13, 17 y 19 y el PDF de Few en sus originales. Los originales se bajaron con `curl` y se leyeron como texto (PDF con `pdftotext`). Los números se rehicieron con Python.

## Afirmaciones

| Ítem | Afirmación | Fuente y ubicación | Qué leí | Resultado |
|---|---|---|---|---|
| Profundizar / q-paleta-sin-orden | Paletas cualitativa, secuencial, divergente | wilke cap. 4 | fragmento buscado (párrafos completos) | ✅ |
| Profundizar / e-paleta | 8 % y 0,5 %; rojo-verde; más de unas 8 categorías; arcoíris | wilke cap. 19 | fragmento buscado (párrafos completos) | ✅ |
| Profundizar / q-recta-en-log | Eje log: paso multiplicativo, razones, sin cero | wilke §3.2 | fragmento buscado (párrafos completos) | ✅ («recta = mismo factor» es consecuencia directa) |
| Profundizar / q-cruce-en-doble-eje | El cruce no significa nada; dos gráficos o índice | few pp. 5-6 | pasaje leído en el original | ✅ |
| e-parejas-pregunta-grafico | Líneas, dispersión, histograma, barras | wilke cap. 5 | fragmento buscado | ✅ |
| q-area-rellena-desde-cero | El área rellena arranca en cero | wilke §13.1 | fragmento buscado (párrafo completo) | ✅ |
| q-torta-ocho-parejas | Con partes parecidas, barras | wilke §10.2 | pasaje leído en el original | ✅ |

## Cálculos y respuestas

Sin cuentas. Probé defender cada opción incorrecta de las 5 trivias y de los 2 ejercicios: ninguna se sostiene. Las parejas tienen una sola asignación razonable.

## Hallazgos abiertos

Ninguno.

## Notas que no bloquean

- Profundizar: «cuando quien lo lee espera una escala común» se entendería mejor como «espera una escala lineal».

Estado al cierre de la ronda 1: APROBADO · 0 abiertos

## Cierre de ronda 2

Solo lo cambiado en `fbe60ee`. Sin builds ni Playwright.

- Nota de la ronda 1 atendida: «escala lineal». Es el único cambio del tema (diff leído). Sigue bien.

Estado del tema: APROBADO · 0 abiertos
