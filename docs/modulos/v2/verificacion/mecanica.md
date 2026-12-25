# Verificación F4: Mecánica: Newton, energía y movimiento

- **Tema:** `matematica-fisica/mecanica` (commit 5d6453d)
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** OpenStax University Physics vol. 1 y NIST por WebFetch, pidiendo cita literal corta de cada sección (no leí las páginas enteras). Cuentas y unidades rehechas con script, incluido un proyectil con aire integrado aparte. Consignas contra `SimMovimiento.tsx`, `movimiento/calculo.ts` y `props.ts`. YAML leído con el paquete `yaml`: ningún campo cortado. Sin builds ni Playwright.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Incertidumbre por rango o desvío; 2,01 ± 0,04 s, 1,7 % | openstax-up1 | §1.6 | ⚠️ | fragmento; cuenta con redondeo mezclado. H5 |
| 2 | g estándar 9,80665 m/s² | nist-g | gn | ✅ | fragmento: "9.806 65", exacto |
| 3 | g = 9,81 en el tema; la fuente usa 9,8 | openstax-up1 | §3.5 | ⚠️ | no está dicho. H3 |
| 4 | Tres ecuaciones; 7 m/s² | openstax-up1 | §3.4 | ⚠️ | la fuente dice "dry concrete", no asfalto. H1 |
| 5 | 19,8 m, 79,4 m, factor 4 | — | — | ✅ | recalculado; presentado como ejemplo y sin reacción, dicho |
| 6 | Velocidad cero con aceleración no nula | openstax-up1 | §3.3 | ⚠️ | está en §3.5, no en §3.3. H2 |
| 7 | Caída libre sin aire | openstax-up1 | §3.5 | ✅ | fragmento |
| 8 | Ejes independientes, alcance, complementarios; 40,8 m | openstax-up1 | §4.3 | ✅ | fragmento; script |
| 9 | Primera ley y marco inercial | openstax-up1 | §5.2 | ✅ | fragmento |
| 10 | Tercera ley; peso y normal no son par | openstax-up1 | §5.5 | ✅ | fragmento (ejemplo con la fuerza de una balanza) |
| 11 | Centrífuga ficticia | openstax-up1 | §6.3 | ✅ | fragmento |
| 12 | Diagrama de cuerpo libre: solo fuerzas sobre el cuerpo | openstax-up1 | §5.7 | ✅ | fragmento; el del simulador (peso, N, roce) coincide |
| 13 | fs ≤ μsN, fk = μkN, a = g(sen θ − μk cos θ) | openstax-up1 | §6.2 | ✅ | fragmento; "resbala si tan θ > μs" no está literal, sale de la desigualdad |
| 14 | Trabajo-energía; mgh y ½kx²; potencia y watt | openstax-up1 | §7.3, §8.1, §7.4 | ✅ | fragmentos |
| 15 | K+U se conserva si las no conservativas no trabajan; Δ = Wnc | openstax-up1 | §8.3 | ✅ | fragmento |
| 16 | p se conserva (masa fija, fuerza neta nula); elástico e inelástico | openstax-up1 | §9.3, §9.4 | ✅ | fragmentos |
| 17 | Choque: 9 m/s, 135 → 81 kJ | — | — | ✅ | script |
| 18 | τ = rF sen θ; Στ = Iα; 6 N·m | openstax-up1 | §10.6, §10.7 | ✅ | fragmentos; script |
| 19 | T = 2π√(m/k) sin amplitud; c² = 4mk crítico | openstax-up1 | §15.1, §15.5 | ✅ | fragmentos (el de §15.5 llegó sin la raíz: b = √(4mk)) |
| 20 | Cilindro: ⅔ g sen θ = 3,27 contra 4,91; estático sin trabajo | openstax-up1 | §11.1 | ✅ | fragmento; script |
| 21 | Proyectil: con aire 30° y 60° no empatan (24,2 y 21,8 m a 20 m/s) | — | — | ✅ | la consigna se contesta |
| 22 | Plano: 3,21 m/s² a 30°; 11° quieto y 12° se mueve; la masa no cambia a | — | — | ✅ | componente leído; tan 11° = 0,194 y tan 12° = 0,213 |
| 23 | Oscilador: 1,26 s → 2,51 s; c = 10 crítico | — | — | ✅ | la consigna no pregunta nada (H6) |
| 24 | e-frenada 44,6; e-rampa 2,78; e-choque 3 y sus errores comunes | — | — | ✅ | resueltos con script |
| 25 | `ordenar` de la rampa | — | — | ✅ | probados los 4 intercambios vecinos: cada paso usa el anterior |
| 26 | `emparejar` de conservación y 5 trivias | — | — | ✅ | sin segunda respuesta defendible |
| 27 | Problemas: balcón (1,01 s; 8,1 m; 12,7 m/s), resorte (22 y 20 cm) | — | — | ✅ | resolubles |
| 28 | Práctica en casa p-medir-g | — | — | ⚠️ | H4 |

**Estado del tema: OBSERVADO** (6 abiertos: 0 graves, 4 medios, 2 menores).

## Hallazgos abiertos

**H1 (medio): "asfalto seco" no es lo que dice la fuente.** §3.4: "On dry concrete … 7.00 m/s2" y en hormigón mojado 5,00. Mojado, de 120 km/h son 111 m y no 79.
- Actual: `El cálculo supone que los frenos quitan 7 m/s cada segundo (un valor de libro para asfalto seco) en los dos casos<Cita f="openstax-up1" loc="§3.4" />, y no cuenta lo que avanzás antes de reaccionar.`
- Nuevo: `El cálculo supone que los frenos quitan 7 m/s cada segundo (el ejemplo de un libro para hormigón seco, no un dato de tu auto; mojado, el mismo ejemplo usa 5) en los dos casos<Cita f="openstax-up1" loc="§3.4" />, y no cuenta lo que avanzás antes de reaccionar.`
- `FUENTES-matematica-fisica-a.md`, fila 3 de mecánica: "asfalto seco" → "hormigón seco".

**H2 (medio): sección mal citada.** El pasaje ("acceleration is 9.8 m/s2 everywhere, even when the velocity is zero at the top") está en §3.5; en §3.3 no lo encontré.
- Actual: `La aceleración mide cómo **cambia** la velocidad, no cuánto vale<Cita f="openstax-up1" loc="§3.3" />.`
- Nuevo: `La aceleración mide cómo **cambia** la velocidad, no cuánto vale<Cita f="openstax-up1" loc="§3.5" />.`
- La fila 4 de FUENTES ya nombra las dos secciones.

**H3 (medio): no se avisa que el libro usa 9,8.**
- Actual: `Acá usamos $g = 9{,}81$ m/s², como el simulador.`
- Nuevo: `Acá usamos $g = 9{,}81$ m/s², como el simulador; el libro citado redondea a 9,8, así que sus resultados pueden diferir en la última cifra.`

**H4 (medio): la práctica de g no sale como promete a mano.** Desde 2 m la caída dura 0,64 s; el error al apretar el cronómetro (de oficio: del orden de 0,1 a 0,2 s) domina, es en parte sistemático y la dispersión de diez medidas no lo muestra. g puede salir muy lejos.
- Actual: `enunciado: Soltá un objeto compacto desde 2 m, cronometralo diez veces con el celular y calculá g con su incertidumbre. Explicá la diferencia con 9,81 m/s².`
- Nuevo: `enunciado: Soltá un objeto compacto desde 2 m y filmalo en cámara lenta diez veces. Contá los cuadros desde que lo soltás hasta que toca el piso, sacá el tiempo con los cuadros por segundo reales de la grabación y calculá g con su incertidumbre. Explicá la diferencia con 9,81 m/s².`

**H5 (menor): 1,7 % sale de 0,035, no del 0,04 que se informa.**
- Actual: `promedio y medio rango, un error del 1,7 %.`
- Nuevo: `promedio y medio rango (0,035 s, redondeado a 0,04), o sea cerca del 2 %.`

**H6 (menor): la consigna del oscilador no pregunta nada.**
- Actual: `consigna="Poné el amortiguamiento en 0 y anotá el período; pasá la masa de 1 a 4 kg. Volvé a 1 kg y subí el amortiguamiento hasta 10."`
- Nuevo: `consigna="Con amortiguamiento 0 anotá el período y pasá la masa de 1 a 4 kg: ¿cuánto cambia? Volvé a 1 kg y subí el amortiguamiento hasta 10: ¿sigue oscilando?"`

## Cierre de ronda 2 (2026-12-24, `git diff 60633d1..aafebdd`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (aafebdd) | "hormigón seco; mojado … 5", igual que §3.4 (fragmento de ronda 1). Seco: 19,8 y 79,4 m; mojado: 27,8 y 111,1 m; el factor 4 vale en cada piso. No queda "asfalto" en el tema, la práctica ni el registro |
| H2 | CERRADO (aafebdd) | Cita §3.5 |
| H3 | CERRADO (aafebdd) | Dice que el libro redondea a 9,8 |
| H4 | CERRADO (aafebdd) | Péndulo: §15.4 (fragmento) da T = 2π√(L/g) para menos de 15°, con L hasta la masa. "Del nudo de arriba hasta su centro" y "menos de 10°" bien; a 10° el sesgo es 0,04 m/s². Queda H7 |
| H5 | CERRADO (aafebdd) | "0,035 s, redondeado a 0,04 … cerca del 2 %" |
| H6 | CERRADO (aafebdd) | La consigna pregunta y se contesta (1,26 → 2,51 s; con c = 10 no oscila); ≤ 240 caracteres |

**H7 (medio, nuevo): con el método de la sección citada no da ±0,1, y no dice qué es T.** Recalculado: t = 40,12 s; en cuadratura ±0,109 m/s². Pero §1.6 manda sumar porcentajes ("the percent uncertainty … is the sum of the percent uncertainties"): 0,5 % + 2 × 0,50 % = 1,5 %, o sea ±0,15. Además se cronometran 20 oscilaciones y la fórmula usa T: quien ponga el tiempo total obtiene g 400 veces menor.
- Actual: `Calculá g = 4π²L/T², estimá su incertidumbre y compará con 9,81 m/s² (con 5 mm de error en L y 0,2 s en el cronómetro, esperá cerca de ±0,1).`
- Nuevo: `Calculá T (ese tiempo dividido 20) y g = 4π²L/T². Para la incertidumbre sumá el porcentaje de L y dos veces el del tiempo (con 5 mm en L y 0,2 s en el cronómetro da cerca de ±0,15 m/s²) y compará con 9,81 m/s².`

YAML releído con script: sin errores ni campos cortados. Sin builds.

Estado del tema: OBSERVADO · 1 abierto (H7)

## Cierre final (2026-12-24, director)
H7: aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
