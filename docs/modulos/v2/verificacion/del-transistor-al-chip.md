# Verificación F4: Del transistor al chip

- **Tema:** `cultura-general/del-transistor-al-chip` (commit b3076e0)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Fuentes bajadas con `curl`, pasajes buscados en el texto. Dennard se leyó en la copia de un curso de Auburn (IEEE Xplore no entrega el texto). Recalculé con Python/a mano (yield 90,5 % y 67,0 %; MOSFET 9,6 y 359 mW; 706 y 176 chips por oblea; 8/0,5431 = 14,7). Leí `ModoMosfet.tsx`, `calculo.ts`, `props.ts`, `SimEscala.tsx`, `SimLineaTiempo.tsx` y busqué contradicciones en `electronica/`. No vi el simulador en pantalla.

## Afirmaciones revisadas
| # | Afirmación | Fuente y segunda fuente | Cómo | Resultado |
|---|---|---|---|---|
| 1 | Relés, válvulas; Fleming 1904, De Forest 1906 | chm-valvulas | pasaje leído | ✅ |
| 2 | 16/12/1947, germanio, oro, cuña de plástico, amplifica | chm-1947 | pasaje leído | ✅ |
| 3 | «Primer amplificador de estado sólido que funciona» | chm-1947 dice «semiconductor amplifier» | pasaje leído | ❌ H2 |
| 4 | Nobel 1956 a los tres; Shockley organizó el grupo | nobel-1956; chm-1947 | pasaje leído | ✅ |
| 5 | Fotolitografía 1955, Andrus y Bond, pasos | chm-foto | pasaje leído | ✅ (H6) |
| 6 | Kilby 12/9/1958; planar de Hoerni; patente de Noyce julio 1959 | chm-kilby, chm-planar, chm-noyce | pasaje leído | ✅ |
| 7 | La patente de Noyce «se apoya» en el circuito de Kilby | chm-noyce contra relato de la invención (Wikipedia, que cita a Kaplan 2010, p. 266) | pasaje leído | ❌ H1 |
| 8 | MOSFET de Atalla y Kahng, Lilienfeld, estados de superficie, >99 % | chm-mos | pasaje leído | ✅ |
| 9 | Moore 1965: doble por año, diez años; 18 meses desmentido y atribuido a House | moore65, p. 2 y entrevista | pasaje leído | ✅ |
| 10 | 1975: cada dos años hacia fin de década | moore75 | pasaje leído | ✅ |
| 11 | Dennard: κ, 1/κ², densidad constante, subumbral no escala, 0,5 µm | dennard, resumen, tabla I, texto | pasaje leído | ✅ cifras / ⚠️ H4 |
| 12 | P ∝ fCV² | mit6004 §8.1 (0,5·f·C·V²) | pasaje leído | ✅ |
| 13 | Muro de potencia, fuga, más núcleos | berkeley §2 | pasaje leído | ✅ (H5) |
| 14 | 100 M/mm² en «7 nm»; 70 nm en «130»; 26 y 8 nm en «22» | spectrum-nodo | pasaje leído | ✅ |
| 15 | Y = e^(-AD), supuestos | mit-yield, diapositiva 16 | pasaje leído | ✅ |
| 16 | <10 nm en Corea y Taiwán 2022; >40 % afuera en 2032 | sia | pasaje leído | ✅ |
| 17 | EUV 13,5 nm exclusiva según ASML; 300 mm; red 0,5431 nm | asml-euv, asml-duv, nist-si | pasaje leído | ✅ |
| 18 | `e-orden-litografia`: un solo orden | chm-foto | intercambié cada par: cada paso necesita el anterior | ✅ |
| 19 | `e-aportes`, `e-yield`, `e-dennard`, `e-moore-vf`, 6 trivias | resueltos aparte | a mano | ✅ sin segunda respuesta |
| 20 | `p-obleas`, `p-leer-moore` (apartado «Heat problem» existe) | script; moore65 | ejecutado / pasaje leído | ✅ |
| 21 | Consigna del MOSFET | `ModoMosfet.tsx` | código leído | ⚠️ H3 |

## Hallazgos abiertos

**H1 (grave): Noyce no partió del circuito de Kilby.** Fue coinvención independiente: Noyce anotó su idea en enero de 1959, antes de que TI presentara la de Kilby (marzo de 1959). La línea de tiempo y su consigna enseñan lo contrario. La frase de CHM («manufacturing Jack Kilby's solid circuits») dice para qué servía, no de dónde salió.
- Actual (evento `noyce`): `conecta: ["planar", "kilby"]`. Nuevo: `conecta: ["planar"]`.
- Actual `detalle`: `"Las partes se conectan con líneas de aluminio depositadas sobre el óxido, sin hilos sueltos."` Nuevo: `"Llegó a la idea por su lado, sin partir del circuito de Kilby: las partes se conectan con líneas de aluminio sobre el óxido, sin hilos sueltos."`
- Actual consigna: `"Recorré la línea y fijate en «Se apoya en»: ¿de qué dos cosas depende el circuito integrado de Noyce?"` Nuevo: `"Recorré la línea y fijate en «Se apoya en»: ¿qué invento de 1959 usa la patente de Noyce para conectar las piezas sin hilos sueltos?"`
- Formal, actual: `Noyce resolvió cómo conectarlo para fabricarlo en serie` Nuevo: `Noyce, por su lado, llegó a un diseño con las conexiones integradas que sí se podía fabricar en serie`

**H2 (medio): «primero» sin su condición.** Hubo amplificadores sin válvulas anteriores (de oficio: los de cristal de Losev en los años 20 y los magnéticos; sin verificar). La fuente dice «primer amplificador semiconductor».
- Actual: `Es el primer amplificador de estado sólido que funciona.`
- Nuevo: `El Computer History Museum lo presenta como el primer amplificador semiconductor que funcionó.`

**H3 (medio): el MOSFET del simulador no es «un chip».** Los chips actuales no usan 5 V, y en CMOS una llave quieta, en 0 o en 1, casi no gasta (lo dice `electronica/transistores-como-llave`). Acá gasta 10 mW cerrada porque hay una resistencia de carga.
- Actual consigna: `"Poné la tensión de puerta en 0 V y después en 5 V: son el cero y el uno de un chip. Dejala en 2,5 V…"` Nuevo: `"Poné la tensión de puerta en 0 V y después en 5 V: en este circuito son el cero y el uno. Dejala en 2,5 V y mirá el calor: ¿por qué un circuito digital no quiere quedarse a mitad de camino?"`
- Actual: `Los valores son de un transistor de juguete, pero la forma vale: el calor es el límite que vuelve una y otra vez.` Nuevo: `Los valores son de un circuito de juguete con una resistencia de carga. Un chip real usa menos tensión y pares de transistores que quietos casi no gastan, pero la idea vale: quedarse a mitad de camino calienta.`

**H4 (medio): «una cosa no escala» es falso.** El mismo artículo dice (tabla II) que las interconexiones tampoco escalan bien.
- Actual: `El mismo artículo avisa que una cosa no escala: la corriente que se filtra con la llave «apagada»`
- Nuevo: `El mismo artículo avisa que no todo escala: entre otras cosas, ni las conexiones entre transistores ni la corriente que se filtra con la llave «apagada»`

**H5 (medio): falta el eslabón del freno de los GHz.** Se muestra P ∝ f·C·V² y que Dennard bajaba V, pero nunca se dice que V dejó de bajar; sin eso no se entiende por qué la fuga frena la frecuencia. El texto propuesto es de oficio: el corrector tiene que respaldarlo con una fuente.
- Actual: `Con transistores cada vez más chicos esa **fuga** (*leakage*) pasó a pesar mucho,`
- Nuevo: `Para que la **fuga** (*leakage*) no se disparara, la tensión casi dejó de bajar; sin esa baja, cada salto de frecuencia se paga en calor. La fuga pasó a pesar mucho,`

**H6 (menor): falta sacar la resina antes de dopar.** En difusión a alta temperatura la resina no puede quedar.
- Formal, actual: `4. Por esas ventanas se introducen impurezas que forman las zonas n y p` Nuevo: `4. Se saca la resina que queda y, por esas ventanas, se introducen impurezas que forman las zonas n y p` (el ejercicio puede quedar igual).

## Respuesta del autor (ronda 1)
- H1: corregido como coinvención independiente en línea, consigna, evento y Formal. Matiz: el texto de divulgación del Nobel 2000 (fuente nueva `nobel-2000`) dice que trabajaron cada uno por su lado, pero que Noyce conocía el trabajo de Kilby al presentar su patente; por eso no escribí «sin partir del circuito de Kilby» y lo cuento así.
- H2, H3, H4, H6: corregidos.
- H5: explicado con Horowitz y otros (IEDM 2005), §I y §II, leído: tensión umbral limitada por la fuga, Vdd casi quieta desde 130 nm, potencia por área en alza. `e-moore-vf` cita la misma fuente.
- `ordenar` `e-orden-litografia`: intercambié 1-2, 2-3, 3-4, 4-5 y 5-6: en cada caso el segundo paso necesita lo que deja el primero.

Estado del tema: OBSERVADO · 6 abiertos

## Cierre de ronda 2 (2026-12-25, commit 6890be4)

| Hallazgo | Qué comprobé | Cómo | Resultado |
|---|---|---|---|
| H1 Kilby y Noyce | La página del Nobel 2000 dice: trabajaron por separado, Kilby presentó antes la patente y Noyce conocía ese trabajo al presentar la suya. El Formal dice justo eso; el autor tiene razón en no escribir «sin partir del circuito de Kilby». La línea ya no conecta con Kilby y la consigna se contesta («proceso planar») | pasaje leído en el original | cerrado |
| H2 «primer» | Atribuido a CHM y «semiconductor» | diff | cerrado |
| H3 MOSFET | Consigna (189 caracteres) y texto dicen que es un circuito de juguete | diff, script | cerrado |
| H4 «no escala» | Interconexiones y fuga, «entre otras cosas» | diff; Dennard tabla II (ronda 1) | cerrado |
| H5 freno de los GHz | §I y §II: no todas las tensiones escalan; la fuga depende de Vth; desde 130 nm Vdd baja poco o nada; la frecuencia creció más que la velocidad de las compuertas y la densidad de potencia subió. El texto y `e-moore-vf` coinciden | PDF leído en §I y §II | cerrado |
| H6 resina | Agregado en Formal; `e-orden-litografia` sigue valiendo | diff | cerrado |
| `ordenar` | `e-orden-litografia`: cambié cada par vecino; cada paso necesita el anterior | a mano | ✅ |

Sugerencia que no abre hallazgo: en el artículo la suba de 30 veces en potencia por área es anterior al freno de Vdd; «Ya antes, la frecuencia había subido…» lo dice mejor que «Mientras tanto».

Estado del tema: APROBADO · 0 abiertos
