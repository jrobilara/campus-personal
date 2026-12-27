# Verificación: Frío y calor: heladera, aire y bomba de calor

- **Tema:** `energia/frio-y-calor`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** No abrí ninguna de las seis fuentes de OpenStax (sus páginas piden no usarlo en IA generativa sin permiso). Abrí psu-eer, ar-aire y la guía (PDF pasado a texto) y, como reemplazos, MIT 16.Unified, NIST y apuntes de Purdue. Recalculé todos los números con Python. No corrí build ni el simulador en pantalla; leí `ModoTau.tsx`.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Primera ley, ΔU = Q − W con W hecho por el sistema; Qh = Qc + W | os-primera, os-heladeras | §3.3, §4.3 | no abiertas; signo ✅ contra MIT node15 (pasaje pedido) | H2 |
| 2 | Clausius | os-segunda | §4.4 | no abierta; ✅ contra MIT node37 | H2 |
| 3 | Carnot en kelvin, T/(Th − Tc), mayor que 1 | os-carnot | §4.5 | no abierta; ✅ contra MIT node25; 273,15 ✅ NIST | H2, H3 |
| 4 | Ciclo de cuatro piezas, capilar en la heladera, bomba de calor peor con frío | os-bombas | §15.5 | no abierta; ✅ contra Purdue §3.8.3 (texto leído) | H2 |
| 5 | COP real de 2 a 4 | os-bombas | §15.5 | sin verificar | H2 |
| 6 | UA·ΔT, k = 0,035 | os-conduccion | §1.6 | no abierta; conducción ✅ MIT node117; k ver H2 | |
| 7 | EER = BTU/h por watt | psu-eer | 10.6 | ✅ fórmula pedida a WebFetch | marca académica correcta |
| 8 | 24 °C en verano; inverter varía la velocidad y evita arranques | ar-aire | página | ✅ cita literal pedida | |
| 9 | Hasta 60 % con split inverter en calefacción; no guardar tibio; burlete | ar-guia | climatización, heladera | ✅ pasaje leído | |
| 10 | 3000/900 = 3,33; EER 11,4; 6,5 y 5,3; 7/43 = 0,16; 2,8 W/K, 73 W, 49 W; un tercio | script | | ✅ | |
| 11 | e-cop 3,25 (4,25; 0,31); e-afuera 3400 (1800); e-carnot 4,4 (−0,3; 5,4) | script | | ✅ | |
| 12 | Ordenar, V/F y 6 de trivia | resueltos antes de mirar | | ✅ una sola correcta | H6 |
| 13 | SimTransitorio rc: τ = 1 s, con R doble 2 s | `props.ts`, `ModoTau.tsx` | | ✅ la consigna se contesta | H4 |
| 14 | «La tenés en el problema de la heladera sin luz» | `heladera-sin-luz.yaml` | entero | ❌ | H1 |
| 15 | `materias: []` | `unlam-planes.md` | Física I y II | ✅ no listan termodinámica | |

## Hallazgos de la primera vuelta

**H1 (grave): manda a una regla de comida que no existe.** «No dejes enfriar de más la comida sobre la mesada: es una regla de seguridad de alimentos, que la tenés en el problema de la heladera sin luz.» Ese problema no dice nada sobre comida caliente ni mesada. Y «de más» sin un número permite dejar un guiso toda la tarde afuera, sobre todo después de leer que no se guarde tibio. **Corrección:** «Eso no quiere decir dejar la comida afuera: las sobras van a la heladera antes de las 2 horas; en porciones chicas y playas pueden entrar todavía calientes (CDC).» Fuente nueva leída: https://www.cdc.gov/food-safety/prevention/index.html.

**H2 (medio): reemplazar las seis fuentes de OpenStax** (frontmatter, citas, tarjetas, ejercicios, trivia y problemas `p-etiqueta` y `p-carnot-planilla`, con sus ubicaciones y URL). Abiertas por mí:
- `os-primera` → MIT 16.Unified, Thermodynamics and Propulsion, https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node15.html (ΔE = Q − W y signos).
- `os-segunda` → …/notes/node37.html (enunciado de Clausius).
- `os-carnot` y `os-heladeras` → …/notes/node25.html (ciclo invertido, COP, temperaturas absolutas, heladera y bomba de calor).
- `os-bombas` → además, Wassgren, Purdue ME 200, §3.8.3, https://engineering.purdue.edu/~wassgren/teaching/ME20000/NotesAndReading/Lec35_Reading_Wassgren.pdf (evaporador, compresor, condensador, válvula o capilar; el COP de bomba de calor cae con la fuente fría). node25 no habla de evaporar ni condensar: esa parte sale de Purdue.
- `os-conduccion` → …/notes/node117.html (placa plana); para k, NIST, https://trc.nist.gov/cryogenics/materials/Polyurethane/polyurethanerev.html: con sus coeficientes a 290 K, poliuretano de 64 kg/m³ da 0,026 W/m·K (de 0,022 a 0,039 según gas y densidad). Usar k = 0,026: UA = 2,1 W/K, entran unos 54 W y con COP 1,5 son unos 36 W.
- «COP de 2 a 4»: no conseguí fuente que abra (energy.gov dio 404 y las páginas de calefacción de Penn State piden clave). Borrar la oración «Los equipos reales andan, según ese libro…».
- Todas las de MIT y Purdue: `curso-abierto`, `academica: true`.

**H3 (medio): el tope de Carnot queda mal explicado.** «Los dos T son las del fluido que intercambia, no solo las de la pieza.» El máximo de Carnot entre la pieza y la calle usa sus temperaturas (24 y 34 °C: 29,7); con las del fluido (7 y 50 °C: 6,5) se obtiene el tope de un ciclo que trabaja con esos saltos. **Corrección:** «Entre una pieza a 24 °C y una calle a 34 °C el máximo teórico es 297/10 ≈ 30. Pero para que el calor cruce los serpentines, el fluido tiene que estar más frío que la pieza y más caliente que la calle. Con evaporador a 7 °C y condensador a 50 °C, el tope baja a 280,15/43 = 6,5.»

**H4 (medio): la analogía del capacitor asigna mal las variables.** «La tensión es la diferencia de temperatura», pero la curva de carga sube y la diferencia con la cocina baja. **Corrección:** «la tensión de la fuente es la temperatura de la cocina, la tensión del capacitor es la de adentro y lo que falta para llegar (fuente menos capacitor) es la diferencia; la resistencia es la aislación y la capacidad, la inercia térmica. El cero del gráfico es la temperatura fría de arranque.» Sumar que vale con el compresor parado.

**H5 (menor): el inverter y los 18 °C.** El texto acota bien a velocidad fija, pero no dice qué pasa con inverter, y «no puede ir más fuerte» es del compresor (el ventilador sí cambia). **Corrección:** «Con compresor de velocidad fija… Un inverter puede ir más rápido cuando está lejos del valor pedido; aun así, pedir 18 en vez de 24 no asegura llegar antes a 24, y si no lo subís sigue enfriando hasta 18.» Ajustar igual el dorso de `t-18`. (Oficio.)

**H6 (menor): dos redacciones de trivia.** `q-donde-gasta`: «el compresor que más electricidad gasta» sugiere varios; poner «¿dónde está el compresor, que es lo que más gasta?». `q-cero`: 27 °C son 300,15 K; poner «¿Cuántos kelvin son, aproximadamente, 27 °C?».

**No comprobado.** OpenStax; la pantalla del simulador; las fechas de edición de ar-aire.


## Segunda vuelta (2026-12-27, sobre `d1e4188` y `951eddc`)

La tabla y el texto de arriba describen la versión anterior; el estado de cada hallazgo es el de acá.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 regla de comida | cerrado | CDC abierta: 2 horas y porciones chicas; título, sección y fecha coinciden |
| H2 OpenStax y k | cerrado | `grep` sin OpenStax; MIT 15, 37, 25 y 117 y Purdue §3.8.3 contra cada frase (ver N1); NIST recalculado a 290 K: 0,022 (freón 32), 0,039 (CO₂), 0,035 (helio), 0,026 (freón 64); UA 2,08, 54 W, 36 W; «COP 2 a 4» borrado |
| H3 Carnot | cerrado | 297,15/10 = 29,7; 280,15/43 = 6,5; 280,15/53 = 5,3 |
| H4 analogía | cerrado | contra `ModoTau.tsx` y las props: la curva es la del capacitor desde 0, τ = 1 s y 2 s con R doble |
| H5 inverter | cerrado | diff, rotulado como oficio; `t-18` ajustada |
| H6 trivia | cerrado | diff |

## Hallazgos de la segunda vuelta

**N1 (menor): el COP de calor queda citado a una página que no lo define.** La oración «El COP es lo que sacás sobre lo que pagás» y sus dos fórmulas citan solo `mit-ciclo`; node25 define el de frío (calor sacado sobre trabajo), no Q_h/W. Purdue sí (ec. 3.195). **Corrección:** sumar `<Cita f="purdue-ciclo" />` después de `mit-ciclo` en esa oración.

**N2 (menor): con calor el plazo es una hora.** La página de CDC citada dice 1 hora si la comida está a más de 32 °C (90 °F), y el caso del tema es un día de 34 °C. Faltaba también en mi corrección. **Corrección:** «…antes de las 2 horas (1 hora si hace más de 32 °C)».


## Vuelta de cierre (2026-12-27, sobre `90cac59`)

| Hallazgo de la segunda vuelta | Estado | Cómo lo comprobé |
|---|---|---|
| N1 COP de calor | cerrado | diff: suma `purdue-ciclo` |
| N2 1 hora con más de 32 °C | cerrado | diff; la página del CDC lo dice (cita pedida hoy) |

No abrí hallazgos nuevos.

Estado del tema: APROBADO · 0 abiertos
