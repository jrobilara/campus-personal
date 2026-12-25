# Verificación F4: Autovalores, bases y proyecciones

- **Tema:** `matematica-fisica/autovalores` (commit 45bfcbb)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bryan y Leise y el resumen 3.1 de MIT: texto del PDF (`pdftotext`). Diapositivas de PCA: texto del PDF, pasajes de covarianza y componentes. ILA: fragmentos citados por WebFetch de cada sección (no leí las secciones enteras). Cuentas rehechas en Python con fracciones: A·v = λ·v, A^n (n = 1..7), proyección, mínimos cuadrados, (12,4,9,6), 0,368/0,142/0,288/0,202 y 204 repartos iniciales. `SimTransformacion2D.tsx` y `matriz.ts` leídos. YAML leído con el paquete `yaml`: ningún campo cortado. Sin builds ni Playwright.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Subespacio, independencia, base, dimensión | ila | §2.5 a §2.7 | ✅ | fragmentos |
| 2 | Plano x+y+z=0, base y dimensión 2 | — | — | ✅ | a mano |
| 3 | Semejanza: polinomio, traza, det; A^n = PD^nP⁻¹ | ila | §5.3 | ✅ | fragmento |
| 4 | Polinomio 2×2; ejemplo λ = 4 y 1; P, P⁻¹, A⁵ | ila | §5.2 | ✅ | fragmento; script |
| 5 | Diagonalización y multiplicidades; tabla | ila | §5.4 | ✅ | fragmento |
| 6 | Autovalor 0 ⇔ no invertible; λ distintos, independientes | ila | §5.1 | ✅ | fragmento |
| 7 | Complejos: rotación con escala | ila | §5.5 | ✅ | fragmento |
| 8 | Simétricas reales | ocw-simetricas | resumen 3.1 | ✅ | pasaje leído en el original |
| 9 | Proyección, distancia, ecuaciones normales, fórmula sobre recta | ila | §6.3 | ✅ | fragmento; script |
| 10 | Atajo solo con base ortogonal; Gram-Schmidt | ila | §6.4 | ✅ | fragmento; (1,5; 4,5; 3) recalculado |
| 11 | Mínimos cuadrados; o = 0,5, m = 1,4, restos | ila | §6.5 | ✅ | fragmento; script |
| 12 | Web de cuatro páginas, Ax = x, (12,4,9,6) | bryan | §2.1 | ✅ | pasaje leído en el original |
| 13 | M = (1−m)A + mS, m = 0,15, sin páginas sin salida | bryan | §3.1 | ✅ | pasaje leído en el original |
| 14 | Método de las potencias y \|λ\| < 1 | bryan | §4 | ✅ | pasaje leído; código rehecho |
| 15 | Matriz de intercambio: salta para siempre | — | — | ✅ | a mano |
| 16 | PCA, Σ = ZZ^T/m, proyecciones; 90 % | ocw-pca | diapositivas finales | ✅ | pasaje leído; script |
| 17 | Consignas de los dos simuladores (c = ±0,1 incluido) | — | — | ✅ | componente leído |
| 18 | `ordenar`: cinco intercambios vecinos | — | — | ✅ | ninguno se sostiene |
| 19 | `emparejar`, ejercicios, trivia, problemas, tarjetas | — | — | ✅ | sin segunda respuesta |
| 20 | Notación contra `vectores-y-matrices` | — | — | ✅ | usa x en vez de v; mismo concepto |
| 21 | Metadatos de Bryan (SIAM Review 48(3), 2006) | — | — | ✅ | búsqueda web, fragmento |

**Estado del tema: OBSERVADO** (1 abierto: 0 graves, 0 medios, 1 menor).

## Hallazgos abiertos
**H1 (menor): "Acá supone" se lee como un dedazo.** `tema.mdx`, "PageRank: el autovector de autovalor 1".
- Actual: `Acá supone que ninguna página se queda sin enlaces salientes.`
- Nuevo: `El artículo supone además que ninguna página se queda sin enlaces salientes.`

## Cierre de ronda 2
Revisado `f2a7437` (una línea en `tema.mdx`). H1 cerrado: la oración nueva coincide con Bryan y Leise §3.1 (pasaje leído en ronda 1: solo consideran webs sin páginas sin salida). Nada más depende de ese cambio.

**Estado del tema: APROBADO · 0 abiertos**
