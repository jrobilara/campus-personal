# FUENTES — Matemática y física aplicadas (ampliación, escritor b)
- Fecha: 2026-12-25 · Temas 8, 10 y 11

## autovalores
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Subespacio, independencia, base y dimensión. | Formal, tarjetas, q-dimension-plano | ila | §2.5, §2.6, §2.7 | Páginas leídas. |
| 2 | Autovalor 0 = no invertible; autovalores distintos, autovectores independientes. | Ojo, Formal, t-autovalor-cero | ila | §5.1 | Leída. |
| 3 | Polinomio característico 2×2. | Formal, q-traza-det | ila | §5.2 | Leída; script. |
| 4 | Semejanza, invariantes y potencias. | Formal, t-potencias | ila | §5.3 | Leída; A^n comprobada n = 1..7 con fracciones. |
| 5 | Teorema de diagonalización, multiplicidades, cizalla. | Formal, e-orden, q-diagonalizable | ila | §5.4 | Leída; script. |
| 6 | Complejos como rotación con escala. | Formal | ila | §5.5 | Leída. |
| 7 | Simétricas: reales y ortogonales. | Formal, t-simetrica | ocw-simetricas | resumen 3.1 | Texto del PDF. |
| 8 | Proyección, distancia, ecuaciones normales, base ortogonal, Gram-Schmidt, mínimos cuadrados. | Formal, ejercicios | ila | §6.3, §6.4, §6.5 | Leídas; ortogonalidad por script. |
| 9 | Matriz de enlaces, (12,4,9,6), mezcla m = 0,15, método de las potencias, 0,368/0,142/0,288/0,202. | Caso, Formal | bryan | §2.1, §3.1, §4, ejemplo 1 | Texto del PDF; código ejecutado; 204 arranques. |
| 10 | PCA por covarianza. | Profundizar, q-pca-direccion | ocw-pca | diapositivas finales | Texto del PDF. |

Verificación de cada par A·v = λ·v con script. Inventado: los datos de mínimos cuadrados y de PCA, las matrices y vectores de los ejercicios. La web de cuatro páginas es la figura 2.1 del artículo. Que la web del caso sea "de un buscador" es ilustrativo.
No usé MML (el PDF supera el límite de descarga de la herramienta).

## metodos-numericos
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Error absoluto y relativo; épsilon de máquina 2^-52. | Intuición, Formal, q-relativo | fnc | §1.1 (fncbook.com/floating-point/) | Página leída. |
| 2 | Bisección: hipótesis y largo (b−a)/2^n; Newton, orden 2; secante, 1,618; falla de arctan. | Formal, ejercicios | ocw-raices | §4.1 | Texto del PDF; órdenes medidos. |
| 3 | Newton como promedio para raíces, criterio de corte relativo, necesidad de arrancar cerca, secante sin derivada. | Formal | moler | §4.2 y §4.4 (zeros.pdf) | Texto del PDF. |
| 4 | Cancelación y fórmula cuadrática. | Formal, q-raiz-chica | goldberg | "Cancellation" | Página leída; script. |
| 5 | Diferencias O(h) y O(h²). | Formal | ocw-interp | §3.3 | Texto del PDF. |
| 6 | Redondeo ~1/h y paso óptimo ε^(1/(m+1)). | Formal, t-paso-optimo, e-elegir-paso | fnc | §5.5 (fncbook.com/fd-converge/) | Página leída; medido. |
| 7 | Trapecios O(h²), Simpson O(h⁴). | Formal, t-simpson | ocw-interp | §3.2 | Texto del PDF; medido. |
| 8 | Euler proporcional a h; RK4 de orden 4. | Formal | moler | §7.4 (odes.pdf) | Texto del PDF; medido. |
| 9 | Polinomio interpolador único; Runge; tramos. | Profundizar | moler, ocw-interp | moler §3.1 (interp.pdf); ocw-interp §3.1 y §3.4 | Texto del PDF; medido. |
| 10 | Número de condición. | Profundizar, t-condicion | moler | §2.9 (lu.pdf) | Texto del PDF; script. |

Los PDF de Moler son uno por capítulo, todos en mathworks.com/content/dam/mathworks/mathworks-dot-com/moler/ (zeros, interp, odes, lu); la fuente del frontmatter apunta al de raíces. Todas las tablas y números salen de scripts propios (Python puro): paso óptimo sobre 401 puntos con semilla 3 y tres funciones.
Inventado: el caso del microcontrolador y los ejemplos.
Prerrequisito `informatica/sistemas-de-numeracion`: está en la rama `contenido/informatica`, no en esta; el build estricto va a marcarlo hasta integrar.

## optimizacion
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Criterio de D, extremos en región cerrada y acotada. | Formal, q-discriminante, e-orden-hessiano | openstax-calc3 | §4.7 | Página leída; ejemplo con script. |
| 2 | Teorema de Lagrange con gradiente de g no nulo; se comparan candidatos. | Formal | openstax-calc3 | §4.8 (la sección no interpreta λ) | Página leída; barrido del círculo. |
| 3 | Multiplicador como sensibilidad. | Formal, t-multiplicador | boyd | §5.6.3 | Texto del PDF. El signo del texto es para ∇f = λ∇g; Boyd usa otra convención (minimizar con desigualdades). |
| 4 | Convexidad, hessiano, local = global, PL como caso convexo, dualidad débil. | Formal, q-local-convexa | boyd | §3.1.1, §3.1.4, §4.2.2, §4.3, §5.2.2 | §3.1.4 y §4.2.2 leídas en el texto; las demás por índice y pasaje. |
| 5 | Vértices y simplex. | Formal, t-vertice | amp | cap. 2 | Texto del PDF. |
| 6 | Precio sombra y rangos. | Formal, t-precio-sombra | amp | cap. 3, §3.2 | Definición leída; números recalculados. |
| 7 | Entera: redondear falla; ramificar y acotar. | Formal, q-entera-relajada | amp | cap. 9 (tabla 9.1 y §9.5) | Texto del PDF; enumeración. |

Los capítulos de AMP son PDF en web.mit.edu/15.053/www/AMP-Chapter-02.pdf, -03 y -09; los autores completos (nombres de pila) no figuran en la página.
El ejemplo entero (5x+8y) es el de la tabla 9.1 de AMP. Inventado: el taller, la mochila, las cuentas de los ejercicios. Genético: 300 semillas con `evolucionar` del propio simulador. Descenso: trayectorias con script.
El escritor no abrió 15.053 (OCW) ni Hillier.
