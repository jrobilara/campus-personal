# Verificación F4: Prioridad y SLA (refuerzo v2)

- **Tema:** `soporte/prioridad-y-sla`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Alcance:** solo lo agregado desde `3fd6e9d` (Profundizar, 2 ejercicios, 5 de trivia). `git diff --numstat`: 0 líneas borradas, lo de v1 no cambió.
- **Veredicto:** APROBADO (2 rondas)

**Método.** Fuentes bajadas y leídas como texto (curl, pdftotext) o man pages locales; cuentas recalculadas con Python. Las respuestas estaban a la vista en el diff, así que no fue una resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué leí |
|---|---|---|---|---|
| 1 | Hambruna y subida periódica de prioridad | OSTEP cap. 8 §8.2 y §8.3 | ✅ | pasaje leído en el original |
| 2 | Traslado a tickets | Profundizar | ✅ | el tema dice "es una analogía, no una norma": claro |
| 3 | L = λW; exacta con sistema vacío al inicio y al final | Little 2011 §1 y §2.1 | ✅ | fragmento buscado en el original |
| 4 | "Buena aproximación cuando la cola está estable" | Little §2.1 | ❌ | busqué "approx" en todo el paper; ver H2 |
| 5 | Cómo bajar el tiempo en cola | Profundizar | ❌ | Ver H1 |
| 6 | 4 días (errores 0,25 y 3600); 60 tickets; 7,2 h | Little; SRE Table 1-1 | ✅ | recalculado; fila 99 % leída |
| 7 | SLI, SLO | SRE cap. 4 | ✅ | fragmento buscado en el original |
| 8 | Impacto alto con urgencia baja | atlassian-impacto-urgencia | ✅ | pasaje leído en el original |
| 9 | `e-orden-cinco-tickets`: P1 a P5 sin empates | matriz del tema | ✅ | contrastado con la tabla |
| 10 | v1 `e-quien-va-primero`: "también se puede ajustar a mano" | atlassian-matriz | ✅ | pasaje leído en el original: "You can manually assign priority levels, create an impact urgency priority matrix, or use Automation…". Respaldado; no hace falta corregir |

## Hallazgos abiertos
**H1 (medio): "O que entren menos" no se sigue de la fórmula.** `tema.mdx`: pide "menos tickets abiertos para el mismo ritmo de llegada" y ofrece "que entren menos", que cambia ese ritmo; con L igual, menos llegadas **suben** W. Propuesta: "Para bajarlo, con el mismo ritmo de llegada, hay que achicar la cola: cerrar durante un tiempo más de lo que entra."

**H2 (medio): La cita no respalda la aproximación.** §2.1 da la forma exacta con sistema vacío; no habla de "buena aproximación" con cola estable (§2.2 extiende el teorema a colas que no se vacían, con W medido dentro del período). Propuesta: "…y §2.2 la extiende a colas que nunca se vacían, contando solo el tiempo dentro del período" (`loc="§2.1 y §2.2"`), o sacar la frase de la cita.

**H3 (menor): "Recién a fin de año" depende de la fecha.** `e-orden-cinco-tickets`: leído en diciembre es la semana que viene y deja de ser urgencia baja. Propuesta: "fallará recién dentro de varios meses".

Estado del tema: OBSERVADO · 3 abiertos

## Cierre de ronda 2
Revisado solo lo cambiado en `d1adf2b`, más la prueba de pasos vecinos en los `ordenar`.

- H1 cerrado: "cerrar durante un tiempo más de lo que entra" respeta el mismo ritmo de llegada.
- H2 cerrado: §2.2 (teorema LL.2, pasaje leído en el original) vale exacto aunque la cola nunca se vacíe, con W medido dentro del período, que es lo que dice el tema.
- H3 cerrado: "dentro de varios meses".
- `e-orden-cinco-tickets`: cambié cada par vecino; la matriz fija P1 a P5.

Estado del tema: APROBADO · 0 abiertos
