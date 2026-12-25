# Verificación F4: Métodos numéricos

- **Tema:** `matematica-fisica/metodos-numericos` (commit 9da6cd3)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** OCW 18.330 cap. 4 (entero) y cap. 3 (pasajes de §3.1 a §3.4) y los cuatro PDF de Moler (pasajes): texto del PDF. FNC y Goldberg: fragmentos por WebFetch (de Goldberg solo los primeros 100.000 caracteres). Volví a medir en Python: órdenes de Newton y secante, paso óptimo (401 puntos, semilla 3, tres funciones), tabla de e^x, trapecios, Simpson, Euler, RK4, Runge y Chebyshev, casos que fallan y los tres problemas. Componentes `SimFuncion` (tangente) y `SimBits` (flotante) leídos. YAML sin campos cortados. Sin builds ni Playwright.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Raíz de 2 por promedios, cinco vueltas | — | — | ✅ | script |
| 2 | Error absoluto, relativo, ε = 2⁻⁵² | fnc | §1.1 | ✅ | fragmento (la fuente dice "accuracy") |
| 3 | Simulador: 0,1 contra 1000000,1 | — | — | ✅ | componente leído; botón existe; razones correctas |
| 4 | Newton en x³−3x: 1,78; 1,73; 4,23 | — | — | ✅ | script; componente leído |
| 5 | Bisección y largo (b−a)/2ⁿ; Newton; órdenes 2 y 1,618 | ocw-raices | §4.1 | ✅ | pasaje leído en el original |
| 6 | Promedio de Newton; criterio relativo; arrancar cerca | moler | §4.2 | ✅ | pasaje leído en el original |
| 7 | Secante: dos arranques, una evaluación | moler / ocw-raices | §4.4 / §4.1 | ✅ | pasaje leído |
| 8 | Errores y órdenes medidos en x³−x−2 | — | — | ✅ | script |
| 9 | Fallas: (x−1)², 1/x, x³−2x+2, raíz doble | — | — | ✅ | script |
| 10 | arctan 1,3 converge, 1,4 escapa | ocw-raices | §4.1 | ⚠️ | la fuente solo dice "lejos"; H3 |
| 11 | Cancelación | goldberg | Cancellation | ✅ | fragmento |
| 12 | x₂ = c/(a x₁); 25 % de error | goldberg | Cancellation | ⚠️ | número bien; la fuente racionaliza, H4 |
| 13 | Diferencias O(h) y O(h²) | ocw-interp | §3.3 | ✅ | pasaje leído |
| 14 | Redondeo ~1/h; h ≈ ε^(1/(p+1)) | fnc | §5.5 | ✅ | fragmento; medido |
| 15 | Trapecios h², Simpson h⁴ | ocw-interp | §3.2 | ⚠️ | pasaje leído; falta "función suave", H5 |
| 16 | Euler proporcional a h; RK4 orden 4 | moler | §7.4 | ✅ | pasaje leído |
| 17 | Tabla de factores; 441,8 y 416,05 | — | — | ✅ | script; coincide con `integrales-y-edo` |
| 18 | y' = −15y: −32 y 4,9 | — | — | ⚠️ | falta y(0) = 1, H2 |
| 19 | Polinomio único; Runge; tramos | moler, ocw-interp | §3.1, §3.4 | ✅ | pasajes leídos; 0,44 / 1,9 / 60 / 0,015 medidos |
| 20 | κ acota la amplificación; ejemplo 2×2 | moler | §2.9 | ✅ | pasaje leído; a mano |
| 21 | `ordenar` de bisección | — | — | ❌ | H1 |
| 22 | `emparejar`, numéricos, opción múltiple, trivia, tarjetas | — | — | ✅ | resueltos con script; sin segunda respuesta |
| 23 | p-paso-medido, p-newton-falla, p-runge-propio | — | — | ✅ | seguidos al pie: muestran lo que prometen |
| 24 | Coherencia con `sistemas-de-numeracion` (32 y 64 bits, ε) | — | — | ✅ | rama `contenido/informatica` |

**Estado del tema: OBSERVADO** (6 abiertos: 0 graves, 1 medio, 5 menores).

## Hallazgos abiertos
**H1 (medio): el `ordenar` de bisección admite dos órdenes.** `practica.yaml`, `e-orden-biseccion`. Calcular m no depende de comprobar los signos: "calcular m → comprobar signos → evaluar f(m)" también funciona y se marcaría mal.
- Actual: `- Calcular el punto medio m del intervalo.`
- Nuevo: `- Ya confirmado el cambio de signo, calcular el punto medio m del intervalo.`

**H2 (menor): falta la condición inicial.** `tema.mdx`, `<Ojo>` de Euler.
- Actual: `En $y' = -15y$ con $h = 0{,}2$ cada paso multiplica por $-2$`
- Nuevo: `En $y' = -15y$ con $y(0) = 1$ y $h = 0{,}2$ cada paso multiplica por $-2$`

**H3 (menor): la cita no trae los valores 1,3 y 1,4.** "Cuándo fallan".
- Actual: `Con $\arctan x$, desde 1,3 converge y desde 1,4 se escapa<Cita f="ocw-raices" loc="§4.1" />.`
- Nuevo: `Con $\arctan x$ diverge si arranca lejos<Cita f="ocw-raices" loc="§4.1" />: medido, desde 1,3 converge y desde 1,4 se escapa.`

**H4 (menor): la fuente usa otra forma de la fórmula.** "Restar números casi iguales". Goldberg racionaliza el numerador (equivale a c/(a x₁)), no usa el producto de las raíces.
- Actual: `Calculando la grande y después $x_2 = c/(a\,x_1)$ sale $10^{-8}$<Cita f="goldberg" loc="Cancellation" />.`
- Nuevo: `Calculando la grande y después $x_2 = c/(a\,x_1)$ (el producto de las raíces es $c/a$) sale $10^{-8}$. Es equivalente a racionalizar la fórmula<Cita f="goldberg" loc="Cancellation" />.`

**H5 (menor): los órdenes de trapecios y Simpson piden función suave.** "Integrar y simular" y `t-simpson`.
- Actual: `**Trapecios** une puntos vecinos con rectas; su error va como $h^2$.`
- Nuevo: `**Trapecios** une puntos vecinos con rectas; con una función suave, su error va como $h^2$.`
- Actual (`t-simpson`, frente): `¿Cómo depende del paso $h$ el error de Simpson compuesto?`
- Nuevo: `Con una función suave, ¿cómo depende del paso $h$ el error de Simpson compuesto?`

**H6 (menor): ubicaciones del frontmatter.** El tema cita §3.4 de `ocw-interp`, y el enlace de `moler` abre solo el cap. 4.
- Actual (`ocw-interp`): `ubicacion: "§3.1 a §3.3"`
- Nuevo: `ubicacion: "§3.1 a §3.4"`
- Actual (`moler`): `ubicacion: "cap. 2 (§2.9), cap. 3 (§3.1), cap. 4 (§4.1 a §4.4) y cap. 7 (§7.4)"`
- Nuevo: `ubicacion: "cap. 2 (§2.9), cap. 3 (§3.1), cap. 4 (§4.1 a §4.4) y cap. 7 (§7.4); un PDF por capítulo, el enlace abre el cap. 4"`

## Cierre de ronda 2
Revisado `f2a7437`. Sin builds. H2 a H6 cerrados (texto aplicado; y(0) = 1 da −32 y 4,9; las ubicaciones coinciden con lo citado).

**H1: el segundo orden ya no vale, pero la frase delata la respuesta.** Cambios de pares vecinos con la redacción nueva: 1↔2 queda descartado solo por "Ya confirmado el cambio de signo", que señala al paso 1 sin saber nada de bisección; 2↔3, 3↔4 y 4↔5 no se pueden hacer (usan m, f(m) o el intervalo nuevo). Propuesta (menor): sacar la comprobación de los pasos y ponerla en el enunciado. Quedan 4 pasos (el esquema pide de 3 a 7).
- Actual (`enunciado`): `El intervalo inicial mide más que la tolerancia y ya sabés que $f$ es continua. Ordená lo que hace la bisección desde el principio hasta decidir si sigue.`
- Nuevo: `El intervalo inicial mide más que la tolerancia, $f$ es continua y ya comprobaste que $f(a)$ y $f(b)$ tienen signos opuestos. Ordená una vuelta de bisección, hasta decidir si sigue.`
- Actual (`pasos`, borrar la línea): `- Comprobar que f(a) y f(b) tienen signos opuestos.`
- Actual: `- "Ya confirmado el cambio de signo, calcular el punto medio m del intervalo."`
- Nuevo: `- Calcular el punto medio m del intervalo.`
- Actual: `- Medir el intervalo nuevo y, si todavía no es más corto que la tolerancia, repetir desde el punto medio.`
- Nuevo: `- Medir el intervalo nuevo y, si todavía no es más corto que la tolerancia, hacer otra vuelta.`
- Actual (`explicacion`): `Sin cambio de signo no hay nada que partir, y no se puede elegir extremo antes de evaluar en m. (Si f(m) fuera exactamente 0, ya tenés la raíz y se corta.)`
- Nuevo: `No se puede elegir qué extremo reemplazar antes de evaluar en m, ni medir el intervalo nuevo antes de reemplazar. (Si f(m) fuera exactamente 0, ya tenés la raíz y se corta.)`

**Estado del tema: OBSERVADO** (1 abierto: 0 graves, 0 medios, 1 menor).

## Cierre final (2026-12-25, director)
H1: aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
