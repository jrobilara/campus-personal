# Verificación: Química para electrónica: enlaces, pilas y corrosión

- **Tema:** `matematica-fisica/quimica-para-electronica`
- **Fecha:** 2026-12-25
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO (3 graves, 4 medios, 2 menores)

**Método.** Bajé de nuevo las fuentes del tema (OpenStax, NASA, NIST, Indium, HSE, Energizer, ley 26.184, guía del INTI) y busqué cada pasaje; no leí ninguna entera salvo la FAQ de Energizer. Para los hallazgos abrí además Goodisman (2001) y la FAQ de Duracell. Rehíce ejercicios, trivia y cuentas. KaTeX y YAML sin errores. Sin build. El tema no publica programas.

## Afirmaciones revisadas

| # | Afirmación | Fuente y ubicación | Resultado | Nota |
|---|---|---|---|---|
| 1 | Resistividades del SimEscala (8 valores) | openstax-up2, tabla 9.1 | ✅ | comparadas una por una |
| 2 | Enlaces iónico, metálico, covalente; grafito conduce | openstax-quim §7.1, §10.5 | ✅ | pasaje leído |
| 3 | Celda galvánica, ánodo, cátodo; electrólisis | §17.2, §17.7 | ✅ | pasaje leído |
| 4 | Potenciales estándar (7 valores) y 1,10 V | §17.3 | ✅ | tabla comparada |
| 5 | Pila de limón: "el jugo es el electrolito", 1,10 V "suele dar menos" | §17.2 / sin cita | ❌ | H1 |
| 6 | 1,5 V en todos los tamaños; alcalina KOH, derrama; ion-litio 3,7 V | §17.5 | ✅ | pasaje leído |
| 7 | Derrame cáustico; factores de riesgo; no recargar | energizer-faq 3 y 13 | ✅ | leída entera; falta protección y limpieza, H3 |
| 8 | Hidrógeno en caja estanca | energizer-manual | ✅ | pasaje leído |
| 9 | Litio: cargador propio; hinchada se deja de usar | sin cita | ❌ | H2, H7 |
| 10 | Herrumbre, pátina, galvanizado, ánodo de sacrificio | §17.6 | ✅ | pasaje leído |
| 11 | Galvánica: contacto y electrolito; aluminio con acero | nasa-galv | ✅ | pasaje leído; "más abajo en la tabla", H4 |
| 12 | Flux e intermetálico; Cu₆Sn₅, Cu₃Sn; 1 a 5 µm | nasa-flux (glosario); nist | ✅ | pasaje leído |
| 13 | No-clean, RMA, soluble en agua | indium-flux | ✅ | pasaje leído |
| 14 | Humo de resina y asma; ventilación | hse-humo | ✅ | pasaje buscado |
| 15 | "Lavate las manos" | hse-humo | ❌ | H5 |
| 16 | Ley 26.184: límites, no prohíbe tirar | arts. 1 y 2 | ✅ | pasaje leído (texto original) |
| 17 | INTI: disposición final solo en sitios habilitados | §5.6 | ✅ | pasaje leído |

**Práctica y trivia.** 2,71 V; 0,237 g; 0,672 Ω; 820 mAh por gramo de zinc; 99 mg de cobre; p-limon-interna (60 µA, 5 kΩ): bien, y las tolerancias no aceptan los errores típicos. El `ordenar` tiene un solo orden y el `emparejar` una sola pareja por elemento. No encontré segunda respuesta defendible en trivia.

**Choques y enlaces.** Coherente con `almacenamiento-de-energia` salvo H2 y H7; frente a `del-esquema-a-la-placa` falta lo de H5. `<Intuicion>` tiene simulador y `<Analogia>`; la consigna se contesta con la escala. Enlace interno correcto. No encontré frases calcadas (comparación leyendo).

## Hallazgos abiertos

**H1 (grave): la pila de limón no es la celda zinc–cobre de la tabla.** `<Intuicion>` y "De dónde sale la tensión". En el jugo no hay Cu²⁺: el cátodo no reduce cobre sino los H⁺ del ácido, así que el jugo también es reactivo y el 1,10 V no se aplica (la diferencia no es por "condiciones no estándar"). Fuente leída: J. Goodisman, "Observations on Lemon Cells", *J. Chem. Educ.* 78(4), 2001, http://surface.syr.edu/che/2: "there is only one solution, which contains neither Zn2+ nor Cu2+, and the measured potential is not the difference of the Zn2+/Zn and Cu2+/Cu reduction potentials"; la reacción que propone es Zn + 2H⁺ → Zn²⁺ + H₂. Texto propuesto en `<Intuicion>`, en lugar de "La energía no está en el limón…":

> En una pila de limón, lo que se gasta para dar energía es el zinc; el jugo conduce y además pone los iones H⁺ del ácido, que son los que reciben los electrones sobre el cobre<Cita f="goodisman" />.

En `<Formal>`, en lugar de "Con zinc y cobre: … suele dar menos.":

> Con zinc y cobre, cada uno en una solución con sus iones: $0{,}34 - (-0{,}76) = 1{,}10$ V. La pila de limón es otra celda: en el jugo no hay iones de cobre, la reacción es $\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2$ y el cobre solo hace de contacto. Por eso no le corresponde ese 1,10 V; en la práctica suele dar cerca de 0,9 V<Cita f="goodisman" />.

Revisar `p-tabla-pares`: "Compará la tensión de zinc y cobre con la de un limón con esos metales y explicá por qué no es la misma celda." (fuente `goodisman`).

**H2 (grave, riesgo de incendio o explosión): "las de litio se cargan".** `<Ojo>`. Hay pilas de litio **no recargables** (botón CR2032, AA de litio). "Las de litio se cargan solo con el cargador hecho para ellas" invita a cargarlas. La FAQ de Energizer, preg. 3: "Only batteries that are labeled as rechargeable are capable of being safely recharged". Texto propuesto del `<Ojo>` (cierra también H7):

> No abras ni puentees ninguna pila o batería, y no recargues la que no diga «recargable»: aumenta mucho el riesgo de derrame y rotura<Cita f="energizer-faq" loc="pregunta 3" />. Ojo: hay pilas de litio que **no** se recargan, como las de botón. Una batería de litio recargable va solo con su cargador; si está hinchada, golpeada o caliente, no la cargues ni la pinches. Qué hacer si humea está en [almacenamiento de energía](/campus-personal/energia/almacenamiento-de-energia/).

**H3 (grave, riesgo químico): no dice cómo limpiar el derrame ni con qué protección.** "Pila alcalina". El caso abre una linterna con costra; el tema solo dice "no lo toques". Faltan guantes, anteojos, cómo limpiar y los ojos. Energizer preg. 13: enjuagar 15 minutos y consultar. Duracell FAQ (leída, https://duracell.com/faq): ambiente ventilado, guantes y anteojos, cepillo o hisopo, vinagre o limón diluido al 50 %, y secar antes de poner pilas. Texto propuesto, en lugar de "Es muy cáustico: … consultá":

> Es muy cáustico. Si cae en la piel, enjuagá con mucha agua durante 15 minutos y consultá a un médico<Cita f="energizer-faq" loc="pregunta 13" />; en los ojos, lo mismo y sin demora (criterio de oficio). Para limpiar el aparato: lugar ventilado, guantes y anteojos; sacá las pilas sin rasparlas, limpiá los contactos con un hisopo o cepillo de dientes apenas mojado en vinagre rebajado a la mitad con agua, y dejá secar del todo antes de poner pilas nuevas<Cita f="duracell-faq" />. No soples el polvo ni te toques la cara; el hisopo y el cepillo van a la basura (criterio de oficio).

**H4 (medio): la tabla de E° no ordena la corrosión real.** "Corrosión". "El más activo (más abajo en la tabla)" usa potenciales estándar; en la práctica manda la **serie galvánica** del ambiente, que no coincide: en agua de mar el zinc es más activo que las aleaciones de aluminio, al revés que en la tabla (nasa-galv, "Galvanic Series In Sea Water"). Texto propuesto:

> El más "activo" hace de ánodo y se come. Cuál es se mira en la **serie galvánica** del ambiente, medida con los metales reales, que no siempre coincide con la tabla de arriba: en agua de mar el zinc queda más activo que el aluminio<Cita f="nasa-galv" />.

**H5 (medio): cita que no respalda y soldadura incompleta.** "Soldar". HSE no dice "lavate las manos" (busqué "wash", "hands", "hygiene"). Además faltan quemaduras, ojos y plomo, que `del-esquema-a-la-placa` sí advierte. Texto propuesto, en lugar de "…, y lavate las manos al terminar.":

> <Cita f="hse-humo" />. Lo demás (anteojos, quemaduras, estaño con plomo y lavarse las manos) está en [del esquema a la placa](/campus-personal/electronica/del-esquema-a-la-placa/): leelo antes de soldar.

Comprobar que ese tema esté en la rama al integrar (vive en `contenido/electronica`); su fuente para el lavado es `mit-ehs` §3.3.

**H6 (medio): juntar pilas usadas sin tapar los bornes.** "Qué hacer con las pilas gastadas". Sueltas, con metal u otras pilas, hacen cortocircuito y se calientan (energizer-faq preg. 8, leída). Texto propuesto, después de "Juntalas aparte": "en un frasco o caja de plástico, sin metales adentro y con cinta en los bornes de las de 9 V y las de litio<Cita f="energizer-faq" loc="pregunta 8" />, lejos del alcance de chicos (las de botón son peligrosas si se tragan, criterio de oficio)".

**H7 (medio): advertencia sobre litio sin cita.** `<Ojo>`, segunda frase. Queda resuelto con el texto de H2 si el enlace a `almacenamiento-de-energia` (que cita Sandia, EPA y bomberos) se acepta como respaldo; si no, citar `sandia-litio` §3.5 de ese tema.

**H8 (menor): la costra.** "Lo más probable es que la costra…" es una suposición sin fuente. Texto propuesto: "La costra blanca de una linterna guardada así suele ser resto de ese electrolito ya seco (criterio de oficio); tratala como si fuera el líquido."

**H9 (menor): la FAQ de pilas primarias como respaldo de "no abrir".** La preg. 3 habla de recargar; para no abrir ni romper, el manual de Energizer dice "Don't crush, puncture, take apart batteries". Sumar `<Cita f="energizer-manual" />` a la frase del `<Ojo>`.

## Fuentes nuevas que piden los textos

- `goodisman`: artículo, J. Goodisman, "Observations on Lemon Cells", *J. Chem. Educ.* 78(4), 2001, http://surface.syr.edu/che/2 (leí la copia con ese encabezado en https://docs.backyardbrains.com/assets/files/Observations_Lemon_Cells-18881e961676995ecc9586b31db86e82.pdf).
- `duracell-faq`: doc-oficial, Duracell, "FAQ", https://duracell.com/faq ("How do I clean up after a battery leak?").

**Estado del tema: OBSERVADO** (9 abiertos).

## Respuesta del autor

Aplicados los 9.

- **H1:** aplicado (Goodisman abierto); corregidas la intuición, la cuenta, `p-tabla-pares`, `p-limon-interna` y el enunciado de `e-orden-celda`. Ninguna trivia dependía.
- **H2, H7 y H9:** `<Ojo>` rehecho; suma la U.S. Fire Administration para batería hinchada o humeante y el manual de Energizer para no abrir.
- **H3:** aplicado con Duracell; los ojos ahora tienen cita (la misma FAQ).
- **H4 y H8:** aplicados.
- **H5:** en vez de solo enlazar, plomo, lavado, anteojos y quemaduras van en el tema, citados a MIT EHS-0167 §3.3 (abierto), y además el enlace.
- **H6:** aplicado; para la cinta cito EPA, "Used Household Batteries" (abierta), y Energizer preg. 8 para el cortocircuito.

## Cierre de ronda 2

Leído sobre el tema actual (commit d452c6e).

| # | Estado | Cómo se comprobó |
|---|---|---|
| H1 | Cerrado | Intuición, cuenta, `p-tabla-pares`, `p-limon-interna` y `e-orden-celda` dicen lo mismo: en el limón reacciona H⁺ y da cerca de 0,9 V (Goodisman). El ejemplo de la práctica da 60 µA y 5 kΩ. Ninguna trivia dependía. |
| H2 | Cerrado | No recargar lo que no diga «recargable» y cargador aprobado: Energizer preg. 3, releída. |
| H3 | Cerrado | 15 minutos en piel (Energizer 13); ojos y limpieza con vinagre al 50 % (FAQ de Duracell, releída). Lo demás está marcado como oficio. |
| H4 | Cerrado | Serie galvánica separada de la tabla estándar. |
| H5 | Cerrado | Plomo, lavado, papel húmedo, anteojos, punta, pinzas, soporte y espera: MIT EHS-0167 §3.3, releído. El enlace a `del-esquema-a-la-placa` existe en esta rama y en `contenido-electronica`. |
| H6 | Cerrado | Cinta o bolsa (EPA, «Handling precautions») y cortocircuito (Energizer 8). |
| H7 | Cerrado | El `<Ojo>` tiene citas y el enlace existe; ver N1 por lo que quedó corto. |
| H8 y H9 | Cerrados | La costra está marcada como oficio; no abrir ni perforar, con el manual de Energizer. |

Qué pudo romper: 15 fórmulas y YAML pasan; sin fuentes sin declarar; 7 de trivia, 6 ejercicios, 3 problemas. No corrí build.

### Nuevo, abierto

**N1 (medio): con una batería que humea, el tema solo dice «dejá de usarla».** Además el arreglo sacó «golpeada» y «caliente», que estaban antes. El tema enlazado dice que si silba, humea o se prende hay que salir y llamar a los bomberos, pero lo presenta acá como algo para cuando «se prende».

Actual:

> Si humea, silba, está perforada o hinchada, dejá de usarla<Cita f="usfa-litio" />; qué hacer si se prende está en [almacenamiento de energía](/campus-personal/energia/almacenamiento-de-energia/).

Nuevo:

> Si está hinchada o perforada, dejá de usarla<Cita f="usfa-litio" />; lo mismo si se golpeó o se calienta (criterio de oficio). Si silba, humea o se prende, salí del lugar, avisá y llamá a los bomberos, sin agarrarla (criterio de oficio; el detalle está en [almacenamiento de energía](/campus-personal/energia/almacenamiento-de-energia/)).

**Estado del tema: OBSERVADO · 1 abierto**

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
