# Verificación F4: Lógica, conjuntos e inducción

- **Tema:** `matematica-fisica/logica-e-induccion` (commits 2aa5ba8 y abd73f9)
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** PDF de MIT OCW 6.042J (versión del 8/9/2010, confirmada en la portada) pasado a texto con `pdftotext`; leí los pasajes citados. OpenStax Contemporary Mathematics §2.4, §2.5 y §2.6 por WebFetch (cita literal corta, no la página entera). Tablas, negación de cuantificadores (todas las relaciones de hasta 3×2 y 2×3), Euclides, bucle y sumas rehechos con script. YAML leído con el paquete `yaml`: ningún mapa en llaves con claves de más ni campo cortado, y ningún ` #`. Simulador contra `ModoCompuertas.tsx`. Sin builds ni Playwright.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Proposición: verdadera o falsa | mcs | cap. 1 | ✅ | pasaje leído en el original |
| 2 | Tablas de no, y, o, XOR, →, ↔; "o" inclusivo | mcs | §1.1, §1.1.1-1.1.3 | ✅ | leído; tabla regenerada |
| 3 | Implicación falsa solo con V→F; promesa | openstax-cm | §2.4 | ✅ | fragmento pedido |
| 4 | Contrarrecíproca sí, recíproca no; doble implicación | mcs | §1.1.5 | ✅ | leído; script |
| 5 | Inversa equivale a recíproca | openstax-cm | §2.5 | ✅ | fragmento pedido; script |
| 6 | Leyes de De Morgan y ¬(A→B) ≡ A∧¬B | sin cita | — | ⚠️ | correctas (script), sin cita. H2 |
| 7 | ∀, ∃, negación, orden de cuantificadores | mcs | §1.3.3, .4, .6, .8 | ✅ | leído; script |
| 8 | Unión, intersección, diferencia; ejemplo X, Y | mcs | §2.6 | ✅ | leído; recalculado |
| 9 | Propiedades, equivalencia (mod 5), orden parcial, "divide a" | mcs | §7.3-7.5 | ✅ | leído |
| 10 | Contrarrecíproca y absurdo como métodos | mcs | §2.3, §2.5 | ✅ | leído |
| 11 | Inducción: base y paso | mcs | §3.2 | ✅ | leído (el libro arranca en 0 y admite arrancar en 1) |
| 12 | Inducción buena (potencias de 2) | — | — | ✅ | completa: base, hipótesis, paso; script |
| 13 | Inducción mala (n²+1) | — | — | ✅ | el paso vale y la base da 1 = 2, como dice |
| 14 | Invariante; `suma_impares(10)` = 100 | mcs | §3.3 | ⚠️ | ejecutado; falta la precondición. H3 |
| 15 | a∣b, congruencia, Euclides; cadena mcd(1386,1001)=77 | mcs | §4.1, §4.2.3, §4.5 | ✅ | leído; script |
| 16 | Falsa prueba: falla solo de 1 a 2 | mcs | §3.2.6 | ⚠️ | el libro lo dice de caballos. H1 |
| 17 | Simulador: NAND con A=1, B=0 da 1; NOR cambia las dos filas mixtas | — | — | ✅ | leído el componente; la consigna se contesta |
| 18 | Ejercicios (2310 y 1078 → 154; 2 y 77), emparejar, V/F, 6 trivias | — | — | ✅ | resueltos; sin segunda pareja. Trivia: ver H4 |
| 19 | `ordenar` del paso inductivo | — | — | ✅ | probados los 4 intercambios vecinos: ninguno se sostiene |
| 20 | Problemas: §1.2, §3.2.6, §3.3.1 existen y tratan eso | mcs | — | ✅ | §1.2 y §3.3.1 leídos |
| 21 | Notación contra `electronica/logica-digital` | — | — | ✅ | coincide (A·B, A+B, barra, ⊕) |

**Estado del tema: OBSERVADO** (4 abiertos: 0 graves, 2 medios, 2 menores).

## Hallazgos abiertos

**H1 (medio): se cuentan números, se preguntan caballos.** `tema.mdx`, `Profundizar`. La trivia `q-caballos-eslabon` y el problema `p-caballos` hablan de caballos que el tema nunca presenta. Además "un conjunto de n números, todos iguales" no se puede plantear: un conjunto no repite elementos.
- Actual: `"Teorema": en todo conjunto de $n$ números, todos son iguales. Base: con un número, obvio. Paso: en $n+1$ números, los primeros $n$ son iguales entre sí y los últimos $n$ también; como comparten los del medio, son todos iguales<Cita f="mcs" loc="§3.2.6" />.`
- Nuevo: `"Teorema": en todo grupo de $n$ caballos, todos son del mismo color. Base: con un caballo, obvio. Paso: en un grupo de $n+1$, los primeros $n$ son del mismo color y los últimos $n$ también; como comparten los del medio, son todos del mismo color<Cita f="mcs" loc="§3.2.6" />.`

**H2 (medio): De Morgan y la negación de la implicación sin cita.** El libro `mcs` leído no nombra "De Morgan". OpenStax §2.6 trae las dos cosas ("~(p∧q) ≡ ~p∨~q", "~(p∨q) ≡ ~p∧~q", "~(p→q) ≡ p∧~q").
- Actual: `Las **leyes de De Morgan** dicen cómo negar: se niega cada parte y se cambia el conectivo.`
- Nuevo: `Las **leyes de De Morgan** dicen cómo negar: se niega cada parte y se cambia el conectivo<Cita f="openstax-cm" loc="§2.6" />.`
- Actual: `La negación de una implicación no es otra implicación.`
- Nuevo: `La negación de una implicación no es otra implicación<Cita f="openstax-cm" loc="§2.6" />.`
- Frontmatter, `openstax-cm`: `ubicacion: cap. 2, §2.4 y §2.5` → `ubicacion: cap. 2, §2.4 a §2.6`. A la tarjeta `t-negar-implicacion`, sumar `fuente: openstax-cm`.

**H3 (menor): el invariante supone n entero no negativo.** Con `n = -1` devuelve 0 y con `n = 2.5` devuelve 9, así que "al salir, i = n" no vale.
- Actual: `Antes de entrar, $s = 0 = 0^2$.`
- Nuevo: `Para $n$ entero y no negativo: antes de entrar, $s = 0 = 0^2$.`

**H4 (menor): puerto "cerrado" no es lo mismo que "no abierto".** `q-negacion-existe`. Lo que sigue es de oficio: un escáner de puertos distingue además "filtrado".
- Actual: `- { texto: Todos los puertos están cerrados, correcta: true }`
- Nuevo: `- { texto: Ningún puerto está abierto, correcta: true }`
- Actual: `- { texto: Ningún puerto está cerrado }`
- Nuevo: `- { texto: Ningún puerto está cerrado }` (queda igual, sigue siendo incorrecta)
- Actual: `explicacion: Al negar, "existe" pasa a "para todo" y la propiedad se niega. Que haya un puerto cerrado no impide que otro siga abierto.`
- Nuevo: `explicacion: Al negar, "existe" pasa a "para todo" y la propiedad se niega, o sea que todo puerto está no abierto. Que haya un puerto sin abrir no impide que otro siga abierto.`

## Cierre de ronda 2 (2026-12-24, `git diff 60633d1..aafebdd`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (aafebdd) | El tema, `p-caballos` y `q-caballos-eslabon` hablan de caballos. Con n = 1 los dos grupos no comparten ninguno: falla el paso de 1 a 2, como en §3.2.6 (leído en ronda 1) |
| H2 | CERRADO (aafebdd) | Citas a OpenStax Contemporary Mathematics §2.6 (fragmento pedido en ronda 1: las dos leyes y ¬(p→q) ≡ p∧¬q); `ubicacion` y `fuente` de la tarjeta al día |
| H3 | CERRADO (aafebdd) | "Para n entero y no negativo" |
| H4 | CERRADO (aafebdd) | Correcta: "Ningún puerto está abierto"; los otros tres distractores siguen siendo incorrectos; explicación coherente |

YAML releído con script: sin errores ni campos cortados. Hallazgos nuevos: ninguno. Sin builds.

Estado del tema: APROBADO · 0 abiertos
