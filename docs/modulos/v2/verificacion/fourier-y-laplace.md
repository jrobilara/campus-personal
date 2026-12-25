# Verificación F4: Fourier y Laplace: cambiar de idioma para que sea fácil

- **Tema:** `senales-control/fourier-y-laplace`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (primera ronda)

**Método.** Copias originales en `~/.cache/campus-borradores/fuentes-senales/`: Smith cap. 11; MIT 2.14 §1.3; Swarthmore; ABB; SBOA580 (p. 3 vista como imagen); NOAA; Åström §8.2 y §8.4; RES.6-007 lect. 9 y 20 y Osgood por fragmentos. Series, THD, Gibbs, RC, RLC, Bode y práctica recalculados con script propio. KaTeX 64/64. `SimSenal espectro` terminado (`contenido-energia`, a65a35f/384c4ba) corrido en solo lectura: 95,96/99,19 %, 1,1823/1,1791, 48,34 y 12,12 %, coinciden. `SimTransitorio filtro` leído en esa rama.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Sobrepico ≈9 %, no baja, se angosta; punto medio en el salto | smith-dsp, osgood | cap. 11; cap. 1 | ✅ | pasaje leído. Osgood imprime 1,089490 para el salto de −1 a 1; lo correcto es 1,179, que es lo que dice el tema |
| 2 | Coeficientes y paso a la transformada | osgood | cap. 1 y §2.1 | ✅ | fragmentos buscados; fórmulas comprobadas por cuenta |
| 3 | Convolución ↔ producto | mit-6007 | lect. 9 | ⚠️ | correcto; ver H2 |
| 4 | Armónicos en múltiplos enteros; THD+N | ti-thd | intro y ec. 1 | ✅ | La ecuación 1 sí tiene raíz. El texto avisa que la versión sin ruido es la de «acá»: no choca (H5) |
| 5 | Núcleo a 100 Hz y múltiplos | abb-ruido | Core noise | ✅ | pasaje leído. Los 100/200/300 Hz como una sola causa están bien corregidos |
| 6 | 37 constituyentes de marea | noaa-mareas | página | ✅ | |
| 7 | sX − x(0); teorema del valor final | swarthmore | secciones citadas | ✅ | pasaje leído |
| 8 | Laplace, región de convergencia, H = transformada de h | mit-6007 | lect. 20 | ✅ | fragmentos |
| 9 | Polos y ceros; Bode | astrom | §8.2 y §8.4 | ✅ | existen y dicen eso |
| 10 | Estable ⇔ polos con parte real negativa | mit-214 | §1.3 | ✅ | pasaje leído |
| 11 | 1,273/0,424/0,255/0,182; potencias, picos y THD; 0,94 y 1,33; 3,90 y 3,16 V; polos del RLC; tabla de Bode | cuenta | tema | ✅ | script |
| 12 | Ejercicios (0,509; 5 %; 9,06 V; parejas; orden; falso), tarjetas y 6 trivias | cuenta | `practica.yaml` | ✅ | tolerancias no aceptan el error típico |
| 13 | Consigna del filtro | simulador | Intuición | ❌ | Ver H1 |

**Estado del tema: OBSERVADO** (6 abiertos: 3 medios, 3 menores).

## Hallazgos abiertos

**H1 (medio): la consigna da 17 dB y el texto de abajo dice 20.** `tema.mdx`, `<SimTransitorio>` y el párrafo siguiente. De f_c a 10 f_c el simulador pasa de −3,01 a −20,04 dB: «bajó» 17 dB. `capacitores-rc-y-rl` ya lo advierte («de f_c a 10 f_c son unos 17 dB»).
Texto propuesto para la consigna: «Poné la frecuencia en diez veces la de corte (unos 15 915 Hz) y anotá la ganancia en dB. Después en cien veces (unos 159 155 Hz): ¿cuántos dB más perdiste?»

**H2 (medio): con muestras finitas, multiplicar DFT no es la suma de ecos.** `tema.mdx`, «De la serie a la transformada»: «(Con muestras finitas es la DFT, que está en…)». El producto de dos DFT da la convolución **circular**: la cola del final reaparece al principio. Alguien que programa lo va a intentar con `ifft(fft(x)*fft(h))`.
Texto propuesto: «(Con muestras finitas se usa la DFT, que está en […]. Ojo: multiplicar dos DFT da una convolución *circular*, donde la cola del final reaparece al principio; para obtener la suma de ecos hay que completar antes las dos señales con ceros hasta L + M − 1 muestras.)» Esto es de oficio: el escritor tiene que citarlo (Smith, cap. 18, «FFT Convolution»; no lo abrí).

**H3 (medio): el problema del RLC no se puede comprobar con el simulador de alterna.** `practica.yaml`, `p-rlc-polos`: «comprobalo con un simulador de circuitos o con el simulador de alterna del campus». `SimAlterna` muestra régimen senoidal permanente; no muestra si la respuesta natural oscila.
Texto propuesto: «…y después comprobalo aplicando un escalón en un simulador de circuitos (análisis transitorio).»

**H4 (menor): «9 armónicos» son cinco senoides.** `tema.mdx`, «Con 9 armónicos ya juntás el 95,96 %…».
Texto propuesto: «Sumando hasta el armónico 9 (cinco senoides) ya juntás el 95,96 % de la potencia, y hasta el 49, el 99,19 %.»

**H5 (menor): la THD sin ruido queda sin fuente, y el campus ya tiene una.** `tema.mdx`, «Distorsión armónica total». `energia/trifasica-y-factor-de-potencia` la define igual con `mit-6334-fp` (ecs. 3.13 a 3.15).
Texto propuesto: «La que usamos acá, y en el simulador, es la THD sin ruido: la raíz de la suma de los cuadrados de los armónicos sobre la fundamental.» y sumar la cita a ese curso (abrirlo antes).

**H6 (menor): módulo de la transformada y distancia al transformador.** (a) «su módulo es la amplitud y su ángulo la fase» → «su módulo dice cuánta amplitud hay por cada hertz (es una densidad) y su ángulo, la fase.» (b) En el caso, tras «Lo grabás con el celular» agregar «, desde afuera del recinto o la reja, sin abrir nada ni acercarte a los bornes».

**Sin comprobar:** el esquema y el build; los simuladores en pantalla; Osgood y las lectures 9 y 20 enteras; Smith cap. 18 (lo propongo, no lo abrí).

## Respuesta del autor (2026-12-25)

- H1: aplicado, consigna propuesta.
- H2: aplicado. Cita a Smith cap. 9, «Convolution via the Frequency Domain» (https://www.dspguide.com/ch9/3.htm), abierta: explica la convolución circular y el relleno.
- H3 y H4: aplicados.
- H5: aplicado. Nueva fuente `mit-6334` (MIT 6.334, cap. 3, ec. 3.14, PDF abierto); `e-thd-medida` pasa a citarla.
- H6: aplicados (a) y (b).

## Cierre de ronda 2 (2026-12-25)

Comprobado sobre el tema (c8a0aca), no sobre la respuesta.
- H1: cerrado. −20,04 y −40,00 dB: la diferencia da los 20 dB que dice el párrafo.
- H2: cerrado. Smith cap. 9, «Convolution via the Frequency Domain» (leído en vivo), explica la convolución circular y completar con ceros para que entren N + M − 1 puntos.
- H3 y H4: cerrados.
- H5: cerrado. MIT 6.334, cap. 3, ec. 3.14 (PDF bajado y la página vista): raíz de la suma de los cuadrados de los armónicos sobre la fundamental. `e-thd-medida` sigue dando 5 %.
- H6: cerrado.
Vuelto a calcular: KaTeX 65/65, fuentes declaradas y usadas. No encontré nada roto por el arreglo.

**Estado del tema: APROBADO** (0 abiertos).
