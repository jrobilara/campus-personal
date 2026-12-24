# Plan · Electricidad y energía (9 temas)

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

**Ángulo.** El que paga la factura, sufre el corte y quiere saber qué pasa detrás. Es teoría, datos y simulación: nada invita a tocar 220 V. Los datos argentinos cambian todos los meses: cada cifra lleva fecha y período. La regulación también se movió entre 2024 y 2026: confirmar el nombre y las funciones vigentes de CAMMESA, del ente regulador y de la Secretaría antes de escribirlas.

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 1 | `como-se-genera` | Cómo se genera la electricidad | 3634 |
| 2 | `solar-y-eolica` | Energía solar y eólica | — |
| 3 | `transformadores-motores-generadores` | Transformadores, motores y generadores | 3634 |
| 4 | `trifasica-y-factor-de-potencia` | Trifásica y factor de potencia | 3634 |
| 5 | `red-electrica-argentina` | La red y el sistema eléctrico argentino | — |
| 6 | `frecuencia-y-apagones` | Frecuencia, equilibrio y apagones | — |
| 7 | `almacenamiento-de-energia` | Almacenar energía: baterías, bombeo y lo demás | — |
| 8 | `instalacion-y-protecciones` | La instalación de tu casa y sus protecciones | — |
| 9 | `energia-centro-de-datos` | La energía de un centro de datos | — |

`*` = programa sin leer: va solo por nombre.

## 1. Cómo se genera la electricidad

`energia/como-se-genera` · orden 1 · nivel `basico`

- **Caso real:** Una represa, una central nuclear y una de gas parecen tres mundos. Las tres hacen lo mismo en el último paso: girar un imán cerca de una bobina.
- **No puede faltar:** inducción de Faraday como corazón del generador; turbina, generador y red; potencia (MW) contra energía (MWh); factor de planta; ciclo Rankine, Brayton y ciclo combinado; límite de Carnot; hidráulica P = ρgQHη; nuclear como fuente de calor; las que no giran (solar fotovoltaica); emisiones por ciclo de vida.
- **Errores típicos:** confundir MW con MWh; creer que el vapor que sale de la torre de enfriamiento es humo; comparar centrales solo por potencia instalada; aplicar Carnot a la hidráulica o a la fotovoltaica.
- **Materias:** 3634 Física II.
- **Prerrequisitos:** `electronica/ohm-y-kirchhoff`. Se agrega recién cuando se publique su tramo: `matematica-fisica/campos-electromagneticos` (tramo 3).
- **Simulador:** SimRedElectrica `balance`; SimAlterna `trifasica` como cierre.
- **Fuentes candidatas:**
  - OpenStax *University Physics* vol. 2, cap. 13 (inducción) y cap. 4 (segunda ley, Carnot)
  - MIT OCW 6.061 *Introduction to Electric Power Systems*
  - IPCC AR6 WG III, anexo III (emisiones por tecnología)
  - CAMMESA, informe anual más reciente

## 2. Energía solar y eólica

`energia/solar-y-eolica` · orden 2 · nivel `intermedio`

- **Caso real:** Un techo en La Matanza con ocho paneles. El folleto promete 4 kW. Un mediodía nublado de julio el inversor marca 600 W. ¿Te estafaron?
- **No puede faltar:** irradiancia y condiciones estándar (1000 W/m², 25 °C); horas solares pico y energía diaria; curva I-V, punto de máxima potencia y MPPT; pérdida por temperatura y sombra; inversor; eólica P = ½ρAv³C_p y límite de Betz (59,3 %); por qué el doble de viento da ocho veces la potencia disponible; factor de planta; variabilidad y complementariedad; generación distribuida (ley 27.424).
- **Errores típicos:** leer kW pico como kW constantes; "el panel rinde más con más calor"; usar la velocidad media del viento dentro del cubo como si fuera el promedio del cubo; decir que un sistema conectado a red te da luz en un corte (sin batería ni modo isla, no).
- **Materias:** `materias: []`.
- **Prerrequisitos:** `energia/como-se-genera`.
- **Simulador:** SimRedElectrica `solar-bateria`.
- **Fuentes candidatas:**
  - MacKay, *Sustainable Energy — Without the Hot Air* (libre), capítulos de viento y sol
  - Honsberg y Bowden, *PVEducation* (universitario)
  - Global Solar Atlas o el atlas solar argentino (Grossi Gallegos y Righini) para irradiación
  - InfoLEG, ley 27.424

## 3. Transformadores, motores y generadores

`energia/transformadores-motores-generadores` · orden 3 · nivel `intermedio`

- **Caso real:** El cargador viejo pesa medio kilo y zumba. El nuevo pesa 50 gramos y entrega más potencia. Los dos tienen un transformador; cambió la frecuencia.
- **No puede faltar:** flujo e inducción mutua; relación de espiras V₂/V₁ = N₂/N₁ y conservación de potencia; por qué no anda en continua; pérdidas en el cobre y en el hierro; por qué se transporta en alta tensión (pérdidas I²R); motor de continua, de inducción y sin escobillas; deslizamiento; corriente de arranque; un motor girado desde afuera es un generador.
- **Errores típicos:** "el transformador crea energía"; aplicar la relación de espiras a la potencia; conectar mentalmente un transformador a una batería y esperar salida sostenida; decir que un motor consume lo mismo al arrancar que en marcha.
- **Materias:** 3634 Física II.
- **Prerrequisitos:** `energia/como-se-genera`, `electronica/alterna-y-rlc`.
- **Simulador:** SimRedElectrica `transporte`; SimTransitorio `rl` (corriente al arrancar, con la salvedad).
- **Fuentes candidatas:**
  - OpenStax *University Physics* vol. 2, §15.6 (transformadores) y cap. 13
  - MIT OCW 6.061, notas de transformadores y máquinas
  - MIT OCW 6.685 *Electric Machines*
  - Chapman, *Electric Machinery Fundamentals*

## 4. Trifásica y factor de potencia

`energia/trifasica-y-factor-de-potencia` · orden 4 · nivel `intermedio`

- **Caso real:** Un taller recibe una factura con recargo aunque no consumió más que el mes pasado. El recargo dice "cos φ". Sumaron tres motores y ningún capacitor.
- **No puede faltar:** tres tensiones a 120°; estrella y triángulo; tensión de línea y de fase (√3: 220 V → ≈380 V); potencia constante en trifásica equilibrada; neutro y desbalance; potencia activa (W), reactiva (var) y aparente (VA); cos φ y triángulo de potencias; corrección con capacitores; armónicos y por qué el factor de potencia no siempre es cos φ.
- **Errores típicos:** sumar VA de cargas distintas como si fueran W; "la reactiva es energía perdida" (va y viene, pero carga los cables); creer que mejorar el cos φ baja siempre la factura residencial; confundir trifásica con "tres veces 220 V sumados".
- **Materias:** 3634 Física II.
- **Prerrequisitos:** `electronica/alterna-y-rlc`.
- **Simulador:** SimAlterna `trifasica` y `potencia`.
- **Fuentes candidatas:**
  - Fiore, *AC Electrical Circuit Analysis* (potencia y sistemas polifásicos)
  - MIT OCW 6.061, notas de polifásicos
  - OpenStax *University Physics* vol. 2, §15.4
  - cuadro tarifario vigente de una distribuidora (EDENOR o EDESUR)

## 5. La red y el sistema eléctrico argentino

`energia/red-electrica-argentina` · orden 5 · nivel `intermedio`

- **Caso real:** Son las 15:00 de un martes de febrero, 37 grados. En una sala de control, alguien decide qué central prende para que tu aire acondicionado siga andando.
- **No puede faltar:** generación, transporte (500 kV y 132 kV), distribución y usuario; el SADI; despacho por costo y restricciones; curva de carga diaria y pico; matriz de generación con período y fuente; quién hace qué (CAMMESA, Transener, distribuidoras, ente regulador, Secretaría); por qué se malla la red; pérdidas técnicas y no técnicas; energía contra potencia contratada; importación y exportación.
- **Errores típicos:** usar porcentajes de potencia instalada como si fueran de energía generada; mezclar "renovables" de la ley (hidro ≤50 MW) con todas las hidráulicas; llamar "CAMMESA" a la dueña de las líneas; citar una nota de prensa por un dato que publica CAMMESA.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `energia/como-se-genera`, `energia/transformadores-motores-generadores`.
- **Simulador:** SimRedElectrica `transporte` y `balance`.
- **Fuentes candidatas:**
  - CAMMESA, informe anual e informes mensuales
  - Secretaría de Energía, datos abiertos (datos.energia.gob.ar)
  - InfoLEG, ley 24.065 y sus reformas, ley 27.191
  - Transener, descripción del sistema de transporte
- **Ojo:** Un informe de 2025 puede dar "cerca de 40 % renovable" y otro "menos de 20 %": cambia si se cuentan las hidráulicas grandes. Explicarlo es parte del tema.

## 6. Frecuencia, equilibrio y apagones

`energia/frecuencia-y-apagones` · orden 6 · nivel `avanzado`

- **Caso real:** Domingo 16 de junio de 2019, poco después de las 7 de la mañana. En menos de un minuto, casi toda la Argentina y Uruguay se quedan sin luz. No faltaba generación.
- **No puede faltar:** generación = demanda en cada instante; 50 Hz como termómetro; inercia de las máquinas; regulación primaria y secundaria; reserva; corte automático por subfrecuencia; falla en cascada; criterio N-1; control de tensión y reactiva; arranque en negro y por qué volver tarda horas; qué aportan inversores y baterías.
- **Errores típicos:** "se cortó porque se consumió demasiado" en todo apagón; tratar frecuencia y tensión como lo mismo; atribuir una causa única; repetir la hipótesis de ciberataque sin informe que la respalde; culpar a una tecnología antes de leer el informe final.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `energia/red-electrica-argentina`, `energia/trifasica-y-factor-de-potencia`.
- **Simulador:** SimRedElectrica `balance`.
- **Fuentes candidatas:**
  - Informe oficial del evento del 16/6/2019 (Secretaría de Energía, CAMMESA) y resoluciones del ENRE sobre Transener
  - ENTSO-E, informe del panel de expertos sobre el apagón ibérico del 28/4/2025 (usar la versión final si está)
  - US-Canada Power System Outage Task Force, informe final 2004 (apagón de 2003)
  - Kundur, *Power System Stability and Control*, capítulo de control de frecuencia
- **Ojo:** Caso de guardia recomendado (sala de control). La hora y la secuencia exactas salen del informe oficial, no de prensa.

## 7. Almacenar energía: baterías, bombeo y lo demás

`energia/almacenamiento-de-energia` · orden 7 · nivel `intermedio`

- **Caso real:** La notebook dice "100 %" y dura 50 minutos. Hace tres años duraba cuatro horas. La batería está llena: lo que se achicó es el balde.
- **No puede faltar:** energía (Wh) y potencia (W): el balde y la canilla; Ah × V = Wh; tasa C; profundidad de descarga, ciclos y envejecimiento; eficiencia de ida y vuelta; plomo-ácido, ion-litio (LFP y NMC), bombeo hidráulico, térmico, hidrógeno; arbitraje, reserva y respaldo; UPS; por qué el litio necesita un sistema de gestión y no se manipula suelto.
- **Errores típicos:** comparar baterías en mAh con tensiones distintas; olvidar pérdidas del conversor en un power bank; decir "10 kWh" y pensar "10 kW"; creer que el almacenamiento genera energía.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `energia/solar-y-eolica`, `electronica/ohm-y-kirchhoff`.
- **Simulador:** SimRedElectrica `solar-bateria`.
- **Fuentes candidatas:**
  - OpenStax *Chemistry 2e*, cap. 17 (electroquímica y baterías)
  - MIT OCW 10.626 *Electrochemical Energy Systems*
  - IEA, *Batteries and Secure Energy Transitions* (2024)
  - MacKay, cap. 26 (fluctuaciones y almacenamiento)
- **De reserva:** ficha pública del complejo Río Grande (bombeo, Córdoba).

## 8. La instalación de tu casa y sus protecciones

`energia/instalacion-y-protecciones` · orden 8 · nivel `basico`

- **Caso real:** Salta la térmica cada vez que prendés el horno y la pava. Tu cuñado propone poner una más grande. Es la peor idea disponible.
- **No puede faltar:** circuito domiciliario: medidor, tablero, circuitos, tierra; térmica (sobrecarga y cortocircuito) contra diferencial (fuga); curva de disparo; la térmica protege el cable; diferencial de 30 mA; efectos de la corriente en el cuerpo por magnitud y tiempo; sección de cable; zapatillas y sobrecarga; colores normalizados; qué hace un matriculado y cuándo llamarlo.
- **Errores típicos:** "la térmica me protege de una patada"; subir el amperaje de la térmica sin cambiar el cable; creer que sin tierra el diferencial no sirve de nada o que con tierra sobra; "220 V mata, 12 V no" sin hablar de corriente, tiempo y resistencia de la piel.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `electronica/ohm-y-kirchhoff`.
- **Simulador:** SimAlterna `potencia` (de kW a amperes, con factor de potencia 1, contra el límite de la llave) ; SimCircuito `serie-paralelo` en paralelo (más cargas, más corriente; el simulador llega a 24 V y el texto lo aclara).
- **Fuentes candidatas:**
  - AEA 90364, parte 7, sección 770/771 (reglamentación argentina de viviendas)
  - ENRE, guías de seguridad en la vía pública y en el hogar
  - IEC 60479-1 (efectos de la corriente), citada por un curso o manual que la explique
  - OpenStax *College Physics 2e*, §20.6 (riesgos eléctricos)
- **Ojo:** Sin instrucciones de obra: se explica para entender y para hablar con el electricista. El único gesto que se enseña es el botón de prueba del diferencial.

## 9. La energía de un centro de datos

`energia/energia-centro-de-datos` · orden 9 · nivel `intermedio`

- **Caso real:** Un rack consume como varias casas y todo lo que entra como electricidad sale como calor. El que diseña la sala piensa primero en el aire y después en los servidores.
- **No puede faltar:** camino de la energía: red, transformador, UPS, generador, distribución, fuente; PUE y sus límites; redundancia N, N+1 y 2N; UPS: autonomía según carga; todo watt es calor (BTU/h); pasillo frío y caliente, refrigeración líquida; consumo ocioso y proporcionalidad; costo anual de un servidor; carbono por ubicación y horario; el efecto de la IA en la densidad.
- **Errores típicos:** creer que un PUE bajo implica poco consumo total; dimensionar la UPS en W cuando limita en VA; sumar redundancias que comparten el mismo tablero; repetir cifras de "energía por consulta de IA" sin fecha ni método.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `energia/trifasica-y-factor-de-potencia`, `energia/almacenamiento-de-energia`, `servidores/monitoreo-y-alertas`.
- **Simulador:** SimAlterna `potencia`; SimFlujo `cadena` (disponibilidad de la cadena eléctrica).
- **Fuentes candidatas:**
  - Barroso, Hölzle y Ranganathan, *The Datacenter as a Computer*, 3.ª ed. (acceso abierto), capítulos de infraestructura y eficiencia
  - Lawrence Berkeley National Laboratory, *United States Data Center Energy Usage Report* (2024)
  - IEA, *Energy and AI* (2025)
  - ISO/IEC 30134-2 (PUE), citada por la fuente que la explique
