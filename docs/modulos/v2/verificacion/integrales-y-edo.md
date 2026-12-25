# Verificación F4: Integrales y ecuaciones diferenciales

- **Tema:** `matematica-fisica/integrales-y-edo` (commit 350734f)
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** OpenStax Calculus vol. 1, 2 y 3 por WebFetch, con cita literal corta de cada sección (no leí las páginas enteras). Primitivas derivadas numéricamente, soluciones sustituidas en su ecuación, áreas por Simpson, Euler ejecutado (420,8; 441,8; a 0,01 min da 416,11). Consignas contra `SimDistribucion.tsx`, su `modelo.ts`, `transitorio/ModoTau.tsx` y `calculo.ts`. YAML leído con el paquete `yaml`: ningún campo cortado. Sin builds ni Playwright.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Integral como límite; área con signo, total, promedio | openstax-calc1 | §5.2 | ✅ | fragmento |
| 2 | q = 12 − 3t: neto 18, circulado 30 (24 y 6), promedio 3 | — | — | ✅ | script |
| 3 | Teorema fundamental, f continua | openstax-calc1 | §5.3 | ✅ | fragmento |
| 4 | F + C en un intervalo; ln abs x, x ≠ 0 | openstax-calc1 | §4.10 | ✅ | fragmento |
| 5 | Sustitución (e^{x²}) y cambio de límites | openstax-calc1 | §5.5 | ✅ | fragmento; derivada |
| 6 | Partes; (x − 1)eˣ | openstax-calc2 | §3.1 | ✅ | fragmento; derivada |
| 7 | "cubren casi todo lo de parcial" | sin cita | — | ⚠️ | H3 |
| 8 | Entre curvas 1/6 + 5/6; discos 8π | openstax-calc1 | §6.1, §6.2 | ✅ | fragmentos; script |
| 9 | Impropia; 1/x² converge, 1/x diverge | openstax-calc2 | §3.7 | ✅ | fragmento |
| 10 | Cola exponencial e⁻² como probabilidad | sin cita | — | ⚠️ | H1 |
| 11 | Área normal entre dos valores = probabilidad | sin cita | — | ⚠️ | H1 |
| 12 | Doble como volumen, Fubini; da 4 | openstax-calc3 | §5.1 | ✅ | fragmento; a mano |
| 13 | Separables y soluciones constantes | openstax-calc2 | §4.3 | ✅ | fragmento |
| 14 | y' = y²: y = 0 se pierde; 1/(1−x), x < 1 | — | — | ✅ | sustituida; dominio bien |
| 15 | Factor integrante | openstax-calc2 | §4.5 | ✅ | fragmento |
| 16 | Tanque: 600 − 500e^{−t/20}; 416,1; nunca pasa 600 | — | — | ✅ | sustituida; t ≥ 0 |
| 17 | Euler y campo de pendientes (+25, 0, −10) | openstax-calc2 | §4.2 | ✅ | fragmento; código ejecutado |
| 18 | Enfriamiento, k < 0 | openstax-calc2 | §4.3 | ✅ | fragmento |
| 19 | Capacitor y enlace al tema RC | — | — | ✅ | coincide con `capacitores-rc-y-rl`; la ruta usa el formato de otros temas (sin build) |
| 20 | SimDistribucion: −1 a 1 → 68 %; −2 a 2 → 95 % | — | — | ✅ | componente leído; la consigna se contesta |
| 21 | SimTransitorio: 36,8, 13,5 y 5,0 %; se divide por e | — | — | ✅ | componente leído; τ = 4,7 s |
| 22 | Ejercicios: 5 (13 y 9); 1 (−0,67 y 0,67); 144,8 (126,4 y 200); dominio | — | — | ✅ | resueltos; sin segunda opción defendible |
| 23 | `ordenar` del factor integrante | — | — | ✅ | 2V' = 60 − V/10 → V' + V/20 = 30; probados los 4 intercambios vecinos, ninguno se sostiene |
| 24 | `emparejar`, 9 tarjetas, 5 trivias | — | — | ✅ | revisadas; sin segunda respuesta |
| 25 | p-cafe (42,9 °C; 34,8 min), p-euler, p-caudal | — | — | ✅ | resolubles |
| 26 | Notación contra `derivadas-y-gradiente` | — | — | ✅ | sin choques en lo que comparé (f', primitivas, misma fuente) |

**Estado del tema: OBSERVADO** (3 abiertos: 0 graves, 1 medio, 2 menores).

## Hallazgos abiertos

**H1 (medio): probabilidad como área sin cita.** El registro de fuentes la apoya en `variables-y-distribuciones`, pero ahí no encontré que se diga "área" (busqué "área" y "densidad": solo aparece la fórmula de la densidad). Fuentes abiertas: la §3.7 que el tema ya cita trae un ejemplo con "P(x>a) = ∫ₐ^∞ λe^(−λx) dx"; para la normal, OpenStax Introductory Statistics 2e §5.1: "PROBABILITY = AREA" (leídas por fragmento).
- Actual: `En una distribución de probabilidad, el área entre dos valores es la probabilidad de caer ahí.`
- Nuevo: `En una distribución de probabilidad continua, el área bajo la densidad entre dos valores es la probabilidad de caer ahí<Cita f="openstax-stats" loc="§5.1" />.`
- Sumar al frontmatter: `- id: openstax-stats` / `tipo: libro` / `autor: OpenStax (Illowsky, Dean y otros)` / `titulo: Introductory Statistics 2e` / `edicion: OpenStax (versión web libre)` / `editorial: OpenStax` / `ubicacion: "§5.1"` / `url: https://openstax.org/books/introductory-statistics-2e/pages/5-1-continuous-probability-functions`. Autor y edición: confirmarlos en la portada (no la abrí).
- Actual: `La cola de una exponencial, $\int_{10}^{\infty} 0{,}2\,e^{-0{,}2t} dt = e^{-2} \approx 0{,}135$, es la probabilidad de esperar más de 10.`
- Nuevo: `La cola de una exponencial, $\int_{10}^{\infty} 0{,}2\,e^{-0{,}2t} dt = e^{-2} \approx 0{,}135$, es la probabilidad de esperar más de 10 minutos si la tasa es 0,2 por minuto<Cita f="openstax-calc2" loc="§3.7" />.`

**H2 (menor): registro de fuentes.** En `FUENTES-matematica-fisica-a.md`, "Para el verificador: la frase de la probabilidad como área … se apoya en el tema variables-y-distribuciones" → reemplazar por las dos fuentes de H1.

**H3 (menor): "casi todo" promete de más.** De oficio: Análisis II también toma fracciones simples y sustitución trigonométrica.
- Actual: `Dos técnicas cubren casi todo lo de parcial:`
- Nuevo: `Las dos técnicas de base (quedan afuera otras, como las fracciones simples):`

## Cierre de ronda 2 (2026-12-24, `git diff 60633d1..aafebdd`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (aafebdd) | Área normal citada a `openstax-stats` §5.1 (fragmento: "PROBABILITY = AREA"); prefacio: Illowsky y Dean, 2023 (fragmento), coincide con el frontmatter. La cola exponencial dice minutos y tasa, y cita calc2 §3.7 (su ejemplo trae esa integral) |
| H2 | CERRADO (aafebdd) | El registro de fuentes nombra las dos |
| H3 | CERRADO (aafebdd) | "Las dos técnicas de base (quedan afuera otras…)" |

YAML releído con script: sin errores. Hallazgos nuevos: ninguno. Sin builds.

Estado del tema: APROBADO · 0 abiertos
