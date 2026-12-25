# Verificación F4: Una pila con limones, medida en serio

- **Proyecto:** `src/content/proyectos/pila-de-limones.yaml`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Leídos: resumen de Cady (OpenAlex), ficha ERIC EJ563251 (API de ERIC), OpenStax §17.2, 17.3, 17.5 y 17.6 (texto de la página, fragmentos buscados), y como contraste la práctica ExpEYES del IUAC y el tutorial de SparkFun. Cuentas de divisor con r = 1,7 kΩ. No se abrió Goodisman (queda como «para ver más»). Rosenberg et al. 2018 (pedocs, abierto) no respondió: no se usa. No se armó la pila.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | La pila de limón es una celda zinc-protones | cady | resumen | ✅ | pasaje leído; habla de «zinc/proton cell» |
| 2 | Moneda y clavo galvanizado dan ~1 V | swartling | ficha ERIC | ✅ | pasaje leído |
| 3 | Zn-Cu 1,10 V (0,34 y −0,76) | openstax-173 | tabla 17.1 | ✅ | fragmento buscado |
| 4 | 0,9 a 1 V medidos | ExpEYES | «Voltage of a lemon cell» | ✅ | pasaje leído: 0,9 V, y 0,33 V con 1 kΩ |
| 5 | La tensión no depende del tamaño | openstax-173 | — | ❌ | no está; H3 |
| 6 | r de miles de ohm | — | — | ⚠️ | sin cita; ExpEYES da ~1,7 kΩ; H4 |
| 7 | LED rojo ~1,8 V; 3 o 4 limones | — | — | ⚠️ | cuenta de oficio plausible (~0,25 mA); sin cita; H4 |
| 8 | Celdas en serie suman | openstax-175 | pilas secas | ✅ | fragmento buscado |
| 9 | Ánodo de sacrificio, termotanques, tanques enterrados | openstax-176 | protección catódica | ✅ | fragmento buscado |
| 10 | r = R (V₀/V − 1); máximo V₀²/4r | cálculo | — | ✅ | recalculado; unos 0,12 mW por celda |
| 11 | No comer la fruta usada | oficio | — | ✅ | correcto |

## Hallazgos abiertos

**H1 (medio): el alambre del experimento de corrosión es de cobre.** `s-clavos`: «atado con alambre» y el único alambre de la lista es el de cobre. Mete un tercer metal en agua salada: cambia el resultado, y si el contacto hierro-zinc se corta, el cobre acelera la herrumbre. Texto: «…en agua con sal **junto a un clavo galvanizado**, tocándose metal con metal y atados con una gomita o un hilo (no con el alambre de cobre: sería un tercer metal).» Sumar «gomitas o hilo» a materiales.

**H2 (medio): con 1 MΩ y 100 kΩ la resistencia interna es puro ruido.** `s-interna`. Con r ≈ 1,7 kΩ y V₀ = 0,9 V, la caída con 1 MΩ es 1,5 mV y con 100 kΩ 15 mV, menos que la deriva de la pila: `r` puede dar cualquier cosa, hasta negativa. Texto: «Calculá $r$ con 10 kΩ, 4,7 kΩ y 1 kΩ (con las grandes la caída es tan chica que la cuenta solo mide ruido); medí $V_0$ sin carga justo antes de cada una. Esperá miles de ohm…».

**H3 (medio): la cita de `s-geometria` no habla de eso.** OpenStax §17.3 no dice que la tensión no dependa del tamaño. Sacar `fuente: openstax-173` del paso y redactar como algo a comprobar: «La idea a poner a prueba: la tensión sin carga depende sobre todo de qué materiales usás y casi nada del tamaño.» (o citar un texto universitario que lo diga, abierto y leído).

**H4 (medio): las cifras de corriente y resistencia no tienen fuente.** `s-carga`, `s-interna`, `s-led`. Sumar la fuente `{ id: expeyes, tipo: doc-oficial, autor: "IUAC (ExpEYES)", titulo: "Voltage of a lemon cell", url: https://iuac.res.in/phoenix/expeyes17/schoolMenu/2.15.html }` y ponerla en `s-carga` y `s-interna` con: «Como referencia, en una medición publicada la celda pasó de casi 0,9 V a 0,33 V con 1 kΩ: unos 1,7 kΩ de resistencia interna.» Para los 1,8 V del LED, citar la hoja de datos de un LED rojo.

**H5 (menor): `s-interna` cambia dos cosas a la vez**, contra lo que pide `s-geometria`. «Acercá los electrodos, sin cambiar cuánto se hunden, y repetí con 10 kΩ.»

**H6 (menor): falta el número de la celda zinc-H⁺.** `s-celda` contrasta solo con 1,10 V; la tabla para zinc contra H⁺ da 0,76 V y el lector mide más. Agregar: «(Para zinc contra H⁺ la tabla da 0,76 V, en condiciones estándar; en el limón hay muy poco zinc disuelto y por eso puede medir más.)» Explicación de oficio (Nernst): verificarla antes de publicarla.

**H7 (menor): el compost.** La `seguridad` dice que zinc y cobre pasan a la pulpa y `s-informe` manda los limones al compost. Dejar: «tirá los limones usados a la basura, sin los metales».

**H8 (menor): `alimentacion: pilas`** se muestra como «Pilas», y la seguridad prohíbe conectarlas. Poner `manual` («Manual (la generás vos)»).

**Estado del tema: OBSERVADO** (8 abiertos).

## Respuesta del autor

Aplicados los 8. Sin armar la pila.

- **H1, H2, H3, H5, H7, H8:** como se propuso.
- **H4:** ExpEYES abierta y citada en `s-carga` y `s-interna`; LED con la hoja del TLDR5800 (1,8 V a 20 mA, aclarado en el texto).
- **H6:** puesto el 0,76 V de tabla, sin la explicación por Nernst, que no comprobé: el texto solo dice que el limón no está en condiciones estándar.

## Cierre de ronda 2 (2026-12-25, `45fe5e2`)

Leído el YAML completo; topes y `esquemaProyecto` en orden.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO | gomita o hilo, con la razón escrita; en materiales |
| H2 | CERRADO | r con 10, 4,7 y 1 kΩ: caídas de unos 130, 240 y 570 mV con r = 1,7 kΩ |
| H3 | CERRADO | sin cita y redactado como idea a comprobar |
| H4 | CERRADO | ExpEYES releída (placas de cobre y zinc, casi 0,9 V y 0,33 V con 1 kΩ); LED: 1,8 V típ. a 20 mA leído en la hoja TLDR5800 de `https://www.vishay.com/docs/83004/tldr5800.pdf` |
| H5 | CERRADO | una variable por vez |
| H6 | CERRADO | 0,76 V, sin explicación no comprobada |
| H7 | CERRADO | a la basura |
| H8 | CERRADO | `manual` |

Sugerencia que no bloquea: la `url` de `led-rojo` (farnell.com) no respondió desde acá en dos intentos; la del fabricante, de arriba, sí.

**Estado del tema: APROBADO** (0 abiertos).
