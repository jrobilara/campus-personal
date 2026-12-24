# Verificación F4: Comunicación, base de conocimiento y post-mortem (refuerzo v2)

- **Tema:** `soporte/comunicacion-kb-postmortem`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Alcance:** solo lo agregado desde `3fd6e9d` (Profundizar, 2 ejercicios, 5 de trivia). `git diff --numstat`: 0 líneas borradas, lo de v1 no cambió.
- **Veredicto:** APROBADO (2 rondas)

**Método.** Fuentes bajadas y leídas como texto (curl, pdftotext) o man pages locales; cuentas recalculadas con Python. Las respuestas estaban a la vista en el diff, así que no fue una resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué leí |
|---|---|---|---|---|
| 1 | Sesgo de retrospectiva, principal obstáculo; varios factores juntos | Cook, puntos 3, 7 y 8 | ✅ | pasaje leído en el original |
| 2 | Contar hacia adelante; error humano como síntoma; "cómo"/"qué" antes que "por qué"/"quién" | pagerduty-blameless | ✅ | pasaje leído en el original |
| 3 | Línea de tiempo primero; acciones revisadas en la reunión (15-30 min) | pagerduty-postmortem | ✅ | pasaje leído en el original (la URL de v1 redirige a docs.pagerduty.com) |
| 4 | `e-orden-postmortem`: orden único | enunciado | ✅ | cada paso consume el anterior |
| 5 | `e-reescribir-frases`: sin parejas alternativas | Workbook cap. 10 | ✅ | fragmento buscado en el original; frases inventadas |
| 6 | Palabras del usuario al capturar | KCS v6, Práctica 1 | ✅ | pasaje leído en el original |
| 7 | "Sin adverbios como recién o apenas" | criterio del tema | ❌ | Ver H1 |

## Hallazgos abiertos
**H1 (medio): El consejo nuevo contradice el ejemplo "bueno" de arriba.** `tema.mdx`: el Profundizar pide escribir sin "recién" ni "apenas", y la tabla anterior (v1) da como buena reescritura "La alerta de falla de entrega saltaba **recién** a los 25 minutos; bajarla a 5." Propuesta (toca una línea de v1, decide el director): "saltaba a los 25 minutos".

Estado del tema: OBSERVADO · 1 abiertos

## Cierre de ronda 2
Revisado solo lo cambiado en `d1adf2b`, más la prueba de pasos vecinos en los `ordenar`.

- H1 cerrado: se quitó la regla de los adverbios; la tabla de v1 ya no contradice nada.
- `e-orden-postmortem`: cambié cada par vecino; cada paso usa el anterior. 4-5 no sirve porque se revisa el borrador "completo", acciones incluidas.

Estado del tema: APROBADO · 0 abiertos
