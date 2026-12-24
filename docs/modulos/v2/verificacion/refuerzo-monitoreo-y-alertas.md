# Verificación F4: Monitoreo y alertas (refuerzo v2)

- **Tema:** `servidores/monitoreo-y-alertas`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Alcance:** solo lo agregado desde `3fd6e9d` (Profundizar, 2 ejercicios, 5 de trivia). `git diff --numstat`: 0 líneas borradas, lo de v1 no cambió.
- **Veredicto:** APROBADO (2 rondas)

**Método.** Fuentes bajadas y leídas como texto (curl, pdftotext) o man pages locales; cuentas recalculadas con Python. Las respuestas estaban a la vista en el diff, así que no fue una resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué leí |
|---|---|---|---|---|
| 1 | USE para recursos, RED para servicios | grafana-metodos | ✅ | pasaje leído en el original |
| 2 | Velocidad 1 = 30 días; 10 (1 % de error) = 3 días | SRE Workbook, Table 5-4 | ✅ | pasaje leído en el original (tabla completa) |
| 3 | 2 %/1 h/14,4, 5 %/6 h/6, 10 %/3 días/1 y sus avisos; cuentas | Table 5-6 | ✅ | pasaje leído en el original; recalculado |
| 4 | Alertar apenas se pasa 0,1 % avisa de sucesos que no amenazan el SLO | Workbook, primer enfoque | ⚠️ | pasaje leído en el original; ver H1 |
| 5 | Cuatro señales y emparejado | sre-monitoring | ✅ | pasaje leído en el original; métricas de ejemplo propias, sin ambigüedad |
| 6 | Promedio 1.090 ms | sre-monitoring | ✅ | fragmento buscado en el original; recalculado |
| 7 | us, sy, id, wa | vmstat(8) | ✅ | pasaje leído en el original (man local) |
| 8 | Sin avisos cuando no hay nada que hacer; pocas alertas | prom-practices | ✅ | pasaje leído en el original (lo primero está en la introducción, lo segundo en "What to alert on") |
| 9 | `e-agotamiento-presupuesto` = 3 días | Table 5-4 | ✅ | recalculado |

## Hallazgos abiertos
**H1 (menor): Ubicación de una cita.** `tema.mdx`: la frase de la baja precisión sale del primer enfoque del capítulo (Table 5-1), y la única cita del párrafo apunta a Table 5-6. Agregar `loc="Table 5-1"` a esa frase.

Estado del tema: OBSERVADO · 1 abiertos

## Cierre de ronda 2
Revisado solo lo cambiado en `d1adf2b`, más la prueba de pasos vecinos en los `ordenar`.

- H1 cerrado: la frase de baja precisión cita Table 5-1 (pasaje leído en el original) y `ubicacion` la incluye.
- El tema no tiene ejercicios `ordenar`.

Estado del tema: APROBADO · 0 abiertos
