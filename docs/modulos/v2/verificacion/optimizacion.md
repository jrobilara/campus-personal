# Verificación F4: Optimización

- **Tema:** `matematica-fisica/optimizacion` (commit 99a6783)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Boyd y los caps. 2, 3 y 9 de Bradley, Hax y Magnanti: texto del PDF, pasajes citados. OpenStax vol. 3 (§4.7, §4.8, prefacio): fragmentos por WebFetch. Script: hessiano, Lagrange, los cuatro vértices, precios sombra, dual, enumeración entera, ejercicios, la lata. El genético se corrió con el código de `aprendizaje/calculo.ts` y el descenso con la misma regla que `funcion/descenso.ts`. YAML sin campos cortados. Sin builds ni Playwright.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Caso: 100, 90, mezcla 110 | — | — | ✅ | script |
| 2 | Doble pozo: 0,15 → global; 0,2 → local; cima ≈ 0,17 | — | — | ✅ | script; componente leído |
| 3 | "Termina donde lo dejó su punto de partida" | — | — | ❌ | H1 |
| 4 | Genético: semilla 42, mutación 0 → 16 de 20 en la generación 100; 2 % llega | — | — | ✅ | código corrido |
| 5 | 300 semillas: 2 % las 300, mediana 15; 0 %, 26 | — | — | ✅ | semillas 1..300 dan 26 (0..299, 27) |
| 6 | Criterio de D y bordes | openstax-calc3 | §4.7 | ✅ | fragmento |
| 7 | x³+y³−3xy: silla, mínimo local, no global | — | — | ✅ | a mano |
| 8 | Lagrange con ∇g ≠ 0; comparar candidatos | openstax-calc3 | §4.8 | ⚠️ | fragmento; H3 |
| 9 | λ como sensibilidad; signo y √(5c) | boyd | §5.6.3 | ⚠️ | pasaje leído; signo bien para ∇f = λ∇g; H4 |
| 10 | Vértices, único o no | — | — | ✅ | recorridos todos |
| 11 | Simplex pasa a un vértice que no empeora | amp | cap. 2 | ✅ | pasaje leído |
| 12 | Precio sombra, 2 y 0,5, rango 30 a 60 | amp | §3.2 | ✅ | definición leída; script |
| 13 | Dual: cota 40a+60b, a = 2, b = 0,5 | boyd | §5.2.2 | ✅ | pasaje leído (dualidad débil general) |
| 14 | Tabla entera 41,25 / (2,4) / 34 / 40 | amp | cap. 9, tabla 9.1 | ✅ | pasaje leído; enumeración |
| 15 | Ramificar y acotar | amp | §9.5 | ✅ | pasaje leído |
| 16 | Convexa: cuerda; hessiano; local = global; PL | boyd | §3.1.1, §3.1.4, §4.2.2, §4.3 | ✅ | pasajes leídos; pide función y conjunto convexos |
| 17 | OpenStax: Strang y Herman, 2016 | — | prefacio | ✅ | fragmento: 30 de marzo de 2016 |
| 18 | Libro de Bradley, Hax y Magnanti, Addison-Wesley 1977 | — | AMP.htm | ✅ | fragmento; nombres de pila por búsqueda web |
| 19 | `ordenar` del hessiano; `emparejar` | — | — | ✅ | intercambios vecinos no valen |
| 20 | Ejercicios (36, 2, 25, 40), trivia, tarjetas | — | — | ✅ | resueltos; sin segunda respuesta |
| 21 | p-descenso-partidas | boyd | §1.4.1 | ✅ | 22 y 19, frontera entre 0,1 y 0,2; con 0,15 no todos llegan |
| 22 | p-lata | — | — | ✅ | r ≈ 5,42; h ≈ 10,84 |
| 23 | p-tu-lp | — | — | ❌ | H2 |

**Estado del tema: OBSERVADO** (5 abiertos: 0 graves, 2 medios, 3 menores).

## Hallazgos abiertos
**H1 (medio): conclusión general sacada de dos puntos y una sola tasa.** `tema.mdx`, "Intuición". Con tasa 0,15, partiendo de −2 (del lado del pozo global) se termina en el pozo local (1,131), y otros arranques quedan oscilando entre −1,085 y −1,445.
- Actual: `El que baja mirando solo la pendiente termina donde lo dejó su punto de partida.`
- Nuevo: `Con pasos chicos, el que baja mirando solo la pendiente termina en el pozo que le tocó por su punto de partida; con pasos grandes puede saltar la cima o quedarse rebotando.`

**H2 (medio): la comprobación de `p-tu-lp` falla aunque esté todo bien.** Si el cruce no es entero, probar solo puntos enteros da otro óptimo y otro precio sombra (es justo lo que muestra "Enteros: redondear falla").
- Actual: `Comprobalo en Python probando todos los puntos enteros.`
- Nuevo: `Comprobá los vértices en Python: resolvé cada cruce de dos rectas, descartá los que no cumplen y compará. Después probá todos los puntos enteros: si el vértice no es entero, el mejor entero puede dar menos.`

**H3 (menor): Lagrange sin las dos advertencias.**
- Actual: `El sistema da candidatos: cuál es máximo y cuál mínimo se decide comparando $f$<Cita f="openstax-calc3" loc="§4.8" />.`
- Nuevo: `El sistema da candidatos: cuál es máximo y cuál mínimo se decide comparando $f$<Cita f="openstax-calc3" loc="§4.8" />. Eso supone que los extremos existen (lo asegura una curva cerrada y acotada); los puntos con $\nabla g = 0$ se miran aparte.`

**H4 (menor): λ como sensibilidad pide que el óptimo sea derivable.** Boyd lo dice así en §5.6.3.
- Actual: `**Qué significa $\lambda$:** cuánto cambia el valor óptimo por unidad que aflojás la restricción<Cita f="boyd" loc="§5.6.3" />.`
- Nuevo: `**Qué significa $\lambda$:** cuando el valor óptimo varía de forma suave (derivable), cuánto cambia por unidad que aflojás la restricción<Cita f="boyd" loc="§5.6.3" />.`

**H5 (menor): falta §1.4.1 en la ubicación de `boyd`** (la usa `p-descenso-partidas`).
- Actual: `ubicacion: "§3.1, §4.2, §4.3, §5.2 y §5.6"`
- Nuevo: `ubicacion: "§1.4, §3.1, §4.2, §4.3, §5.2 y §5.6"`

## Cierre de ronda 2
Revisado `f2a7437`. Sin builds ni navegador.
- **H1 cerrado.** Con `trayectoria` de `funcion/descenso.ts`: 800 tasas de 0,0001 a 0,08 y 81 puntos de −2 a 2, 20.000 pasos, sin excepciones (hasta 0,15 global, desde 0,2 local); repetido con un script propio en Python (80 tasas), igual. Con 0,15 y −2 termina en el local, también con los 50 pasos del simulador y los dos valores vecinos del control logarítmico (0,1497 y 0,1508). El control de x₀ va de −2,4 a 2,3.
- **H2 cerrado.** Resuelto solo con el enunciado: óptimos 48 (6; 6), 49 (5; 8) y 50 (7; 5), enteros en los tres; precios sombra 1 (lugares) y 2 (energía). Coincide la enumeración de pares enteros.
- **H3, H4 y H5 cerrados.** Texto aplicado; las advertencias coinciden con los pasajes leídos en ronda 1.

**Estado del tema: APROBADO · 0 abiertos**
