# Verificación F4: Troubleshooting metódico (refuerzo v2)

- **Tema:** `soporte/troubleshooting-metodico`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Alcance:** solo lo agregado desde `3fd6e9d` (Profundizar, 2 ejercicios, 5 de trivia). `git diff --numstat`: 0 líneas borradas, lo de v1 no cambió.
- **Veredicto:** APROBADO (2 rondas)

**Método.** Fuentes bajadas y leídas como texto (curl, pdftotext) o man pages locales; cuentas recalculadas con Python. Las respuestas estaban a la vista en el diff, así que no fue una resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué leí |
|---|---|---|---|---|
| 1 | Cambios sistemáticos y documentados | SRE cap. 12, Test and Treat | ✅ | pasaje leído en el original |
| 2 | Marcar despliegues sobre el gráfico; lo último tocado | What touched it last | ✅ | pasaje leído en el original |
| 3 | Correlación no es causa | Common Pitfalls | ✅ | pasaje leído en el original |
| 4 | Delta debugging reduce a un caso mínimo | Zeller y Hildebrandt, resumen y §I | ✅ | fragmento buscado en el original |
| 5 | P(A y B) = P(A)P(B) si son independientes | OpenStax §3.2 | ✅ | pasaje leído en el original |
| 6 | 0,9^10 = 0,349; n = 29; 0,9^28 = 0,052 | — | ✅ | recalculado |
| 7 | De lo cercano a lo lejano para aislar la falla | ping(8) | ✅ | pasaje leído en el original (man local) |
| 8 | `e-orden-de-abajo-hacia-arriba` y 5 trivias | — | ✅ | sin segundo orden ni opción incorrecta defendible |
| 9 | `ip route show` muestra la ruta por defecto | iproute2-route | ✅ | comando corrido en esta PC; man no releído |

## Hallazgos abiertos
Ninguno.

Estado del tema: APROBADO · 0 abiertos

## Cierre de ronda 2
Revisado solo lo cambiado en `d1adf2b`, más la prueba de pasos vecinos en los `ordenar`.

- Sin cambios en el commit `d1adf2b`.
- `e-orden-de-abajo-hacia-arriba`: cambié cada par vecino; "capa más baja" y "lo más cercano" descartan todos.

Estado del tema: APROBADO · 0 abiertos
