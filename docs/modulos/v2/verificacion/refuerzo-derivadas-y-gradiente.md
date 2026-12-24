# Verificación F4 (refuerzo v2): Derivadas y gradiente

- **Tema:** `matematica-fisica/derivadas-y-gradiente`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 0 graves, 0 medios, 2 menores)

**Método.** Solo lo agregado desde `3fd6e9d` (un Profundizar, 2 ejercicios, 5 de trivia). PDF leídos con `pdftotext` desde los archivos que deja WebFetch; páginas web, con cita literal corta pedida a WebFetch. Cuentas y respuestas recalculadas con Python. `git diff --numstat` de `src/content/temas`: 0 líneas borradas, así que no se cambió ni renombró nada de v1; sin ids repetidos. Sin build. El refuerzo no agrega simuladores.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Polinomio de Taylor con derivadas en a y factoriales | openstax-calc2 | §6.3, definición | ✅ |  |
| 2 | Resto = término n+1 en un punto intermedio | openstax-calc2 | §6.3, teorema 6.7 | ✅ |  |
| 3 | \|sen x − x\| ≤ \|x\|³/6; 0,00017 en x = 0,1 | openstax-calc2 / propia | teorema 6.7 | ✅ | Error real 0,0001666 |
| 4 | Cadena con dos variables intermedias; ejemplo da 20 | openstax-calc3 | §4.5, teorema 4.8 | ✅ | También derivando 4t³+4t² |
| 5 | e-parejas-derivadas-basicas: 4 parejas y 2 distractores | openstax-calc1 | §3.5 (t. 3.8), §3.9 (t. 3.14, 3.15) | ✅ | Pareja única; x³ es la regla de la potencia. Ver H2 |
| 6 | e-taylor-exponencial = 1,22; errores 1,2 y 1,24 | openstax-calc2 | §6.3 | ✅ | Error real 0,0014 |
| 7 | q-derivada-cero-sin-extremo: x³ | openstax-calc1 | §4.3 | ✅ | La página usa x³ como ejemplo |
| 8 | q-direccion: (−1, 0) | openstax-calc3 | §4.6, teorema 4.13 | ✅ |  |
| 9 | q-continua-no-derivable: \|x\| | openstax-calc1 | §3.2, teorema 3.1 | ✅ |  |
| 10 | q-taylor orden 1: 1 + x | openstax-calc2 | §6.3 | ✅ |  |
| 11 | q-error-seno: se divide por 8 | openstax-calc2 | teorema 6.7 | ✅ | Cociente calculado 7,99 |

**Estado del tema: OBSERVADO** (2 abiertos).

## Hallazgos abiertos

### H1 (menor) — Profundizar, primer párrafo
- **Qué pasa:** «copia cada vez mejor a la función cerca de ese punto» vale cuando el resto tiende a cero, no para toda función derivable muchas veces (ej.: e^(−1/x²) en 0).
- **Arreglo sugerido:** Agregar «en las funciones de todos los días» o atarlo a la cota del resto.

### H2 (menor) — `tema.mdx` → frontmatter de `openstax-calc1` y `openstax-calc3`
- **Qué pasa:** `openstax-calc1` dice §3.1 con URL de 3-1, pero el ejercicio nuevo sale de §3.3, §3.5 y §3.9; `openstax-calc3` no lista §4.5, citada en el texto.
- **Arreglo sugerido:** Sumar esas secciones a `ubicacion`.
