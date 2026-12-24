# Plan · Cultura general técnica (10 temas)

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

**Ángulo.** Sobremesa bien informada. Cada hecho histórico va con fuente primaria (el artículo, el informe, el archivo) o académica (historia de la tecnología con referato o editorial universitaria). Nada de "se dice que". Lista de mitos por tema: no repetirlos, o contarlos como mito con la fuente que los desarma. Las fechas y los "primeros" se redactan con su condición ("primero que…").

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 1 | `historia-de-la-computacion` | Historia de la computación: de los engranajes a la nube | — |
| 2 | `del-transistor-al-chip` | Del transistor al chip | — |
| 3 | `historia-de-internet` | Cómo nació Internet | — |
| 4 | `turing` | Turing y los límites de lo computable | — |
| 5 | `shannon` | Shannon: cuánto pesa una noticia | 3662 |
| 6 | `matematica-que-cambio-el-mundo` | Matemática que cambió el mundo | — |
| 7 | `fallas-famosas` | Fallas famosas de ingeniería | — |
| 8 | `ordenes-de-magnitud` | Órdenes de magnitud: estimar sin miedo | — |
| 9 | `radio-satelites-y-gps` | Radio, satélites y GPS | — |
| 10 | `ciencia-argentina` | Ciencia y tecnología argentina | — |

`*` = programa sin leer: va solo por nombre.

## 1. Historia de la computación: de los engranajes a la nube

`cultura-general/historia-de-la-computacion` · orden 1 · nivel `basico`

- **Caso real:** En 1843, una mujer publica el paso a paso para que una máquina calcule números de Bernoulli. La máquina nunca se construyó.
- **No puede faltar:** Jacquard y las tarjetas; Babbage y Lovelace; Hollerith y el censo; Zuse Z3, ABC, Colossus, ENIAC: qué era cada una; programa almacenado (Manchester Baby, EDSAC); las programadoras de ENIAC; mainframe, mini, microprocesador y PC; Unix y el software libre; interfaz gráfica; celular y nube.
- **Errores típicos:** "ENIAC fue la primera computadora" sin aclarar en qué; "el bug nació con la polilla de Hopper" (la palabra ya se usaba); "Lovelace inventó la programación" o "no hizo nada", los dos extremos; "nadie necesitará más de 640 KB" atribuido a Gates; "Edison, Jobs o X lo inventó solo".
- **Materias:** `materias: []`.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimLineaTiempo.
- **Fuentes candidatas:**
  - Menabrea y Lovelace, *Sketch of the Analytical Engine*, 1843
  - Ceruzzi, *A History of Modern Computing*, MIT Press
  - Haigh, Priestley y Rope, *ENIAC in Action*, MIT Press, 2016
  - Computer History Museum, archivo (Baby, Hopper)

## 2. Del transistor al chip

`cultura-general/del-transistor-al-chip` · orden 2 · nivel `intermedio`

- **Caso real:** En diciembre de 1947, el primer transistor era un pedazo de germanio con un clip. Hoy un chip del tamaño de una uña lleva miles de millones.
- **No puede faltar:** válvula y relé; Bardeen, Brattain y Shockley; planar, Kilby y Noyce; MOSFET (Atalla y Kahng); fotolitografía explicada como fotografía al revés; ley de Moore: 1965, revisión de 1975 y qué es (una observación); escalado de Dennard y por qué los GHz se frenaron; "nm" como nombre comercial; oblea, rendimiento y costo; quién fabrica qué.
- **Errores típicos:** "Moore dijo cada 18 meses"; "la ley de Moore es una ley física"; leer "3 nm" como tamaño de algo; "un solo inventor del chip"; "los GHz se frenaron porque se acabó Moore".
- **Materias:** `materias: []`.
- **Prerrequisitos:** `electronica/transistores-como-llave`.
- **Simulador:** SimSemiconductor `mosfet` ; SimLineaTiempo ; SimEscala (de la oblea al átomo).
- **Fuentes candidatas:**
  - Moore, "Cramming More Components onto Integrated Circuits", 1965 (reimpresión DOI 10.1109/N-SSC.2006.4785860)
  - Dennard y otros, 1974, DOI 10.1109/JSSC.1974.1050511
  - Riordan y Hoddeson, *Crystal Fire*
  - Nobel Prize, discursos de Bardeen y de Kilby

## 3. Cómo nació Internet

`cultura-general/historia-de-internet` · orden 3 · nivel `basico`

- **Caso real:** 29 de octubre de 1969. Desde Los Ángeles quieren escribir "login" en una máquina de Stanford. Llegan dos letras y se cae el sistema.
- **No puede faltar:** conmutación de paquetes: Baran, Davies y Kleinrock; ARPANET; correo; TCP/IP (Cerf y Kahn) y el cambio del 1/1/1983; DNS; la web de Berners-Lee en el CERN; red comercial; cables submarinos; quién gobierna qué (IETF, ICANN, registros); llegada a la Argentina y NIC Argentina.
- **Errores típicos:** "se creó para resistir una guerra nuclear" (el estudio de Baran existió; el motivo de ARPANET fue compartir recursos); confundir web con Internet; "un solo padre"; "los satélites llevan casi todo el tráfico".
- **Materias:** `materias: []`.
- **Prerrequisitos:** `redes-seguridad/tcp-ip`.
- **Simulador:** SimLineaTiempo ; SimGrafo `red-ciudad` modo `recorrido` (una red mallada).
- **Fuentes candidatas:**
  - Leiner y otros, "A Brief History of the Internet", *ACM SIGCOMM CCR*, 2009, DOI 10.1145/1629607.1629613
  - Cerf y Kahn, 1974, DOI 10.1109/TCOM.1974.1092259
  - Abbate, *Inventing the Internet*, MIT Press
  - CERN, propuesta de Berners-Lee de 1989
- **De reserva:** NIC Argentina, historia institucional.

## 4. Turing y los límites de lo computable

`cultura-general/turing` · orden 4 · nivel `intermedio`

- **Caso real:** Querés un programa que revise a otros y avise cuáles se van a colgar. En 1936, antes de que existieran las computadoras, alguien demostró que no se puede hacer para todos.
- **No puede faltar:** qué es calcular; la máquina de Turing; máquina universal: el programa como dato; problema de la parada con la demostración por contradicción en criollo; tesis de Church-Turing; qué significa en la práctica (antivirus, verificadores); Bletchley Park y el trabajo polaco previo; el juego de la imitación de 1950; la condena y el indulto.
- **Errores típicos:** "Turing descifró Enigma solo" (Rejewski y sus colegas la habían quebrado en los años 30); "la máquina de Turing era un aparato"; "indecidible es muy difícil"; "un programa pasó el test de Turing" sin mirar condiciones; la manzana y el logo de Apple.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `informatica/automatas-y-gramaticas`.
- **Simulador:** SimLogica `contador` (máquina con estados finitos: qué le falta para ser de Turing) ; SimLineaTiempo.
- **Fuentes candidatas:**
  - Turing, "On Computable Numbers", 1936, DOI 10.1112/plms/s2-42.1.230
  - Turing, "Computing Machinery and Intelligence", 1950, DOI 10.1093/mind/LIX.236.433
  - Hodges, *Alan Turing: The Enigma*
  - MIT OCW 18.404J, clases de indecidibilidad
- **De reserva:** Rejewski, "How Polish Mathematicians Deciphered the Enigma", 1981.

## 5. Shannon: cuánto pesa una noticia

`cultura-general/shannon` · orden 5 · nivel `intermedio`

- **Caso real:** "Mañana sale el sol" no te dice nada. "Mañana no sale el sol" te cambia la vida. Shannon le puso un número a esa diferencia.
- **No puede faltar:** información como sorpresa, −log₂ p; bit; entropía con una cuenta de moneda cargada; redundancia del idioma; compresión sin pérdida, Huffman y su límite; ruido y códigos que corrigen: repetición, paridad y Hamming(7,4); capacidad (remite al tema de señales); la tesis de 1937 que unió Boole y relés; dónde se usa hoy.
- **Errores típicos:** "información es significado"; "un archivo se puede comprimir siempre un poco más"; confundir bit de información con dígito binario; "Shannon inventó la palabra bit" (él se la atribuye a Tukey).
- **Materias:** 3662 Matemática Aplicada.
- **Prerrequisitos:** `matematica-fisica/senales-frecuencia-ruido`, `probabilidad-estadistica/variables-y-distribuciones`.
- **Simulador:** SimBits `trama` (paridad) ; SimDistribucion `binomial` (error de un código de repetición).
- **Fuentes candidatas:**
  - Shannon, "A Mathematical Theory of Communication", 1948, DOI 10.1002/j.1538-7305.1948.tb01338.x
  - MacKay, *Information Theory, Inference, and Learning Algorithms* (libre), cap. 1, 2 y 4
  - Hamming, 1950, DOI 10.1002/j.1538-7305.1950.tb00463.x
  - MIT OCW 6.050J *Information and Entropy*

## 6. Matemática que cambió el mundo

`cultura-general/matematica-que-cambio-el-mundo` · orden 6 · nivel `intermedio`

- **Caso real:** Un teorema del siglo XVIII sobre restos de divisiones no servía para nada. Hoy protege cada compra que hacés con el celular.
- **No puede faltar:** cinco historias cortas: el cero y la notación posicional; logaritmos y navegación; cálculo (Newton y Leibniz); Fourier y la FFT, con el rastro de Gauss; teoría de números de Fermat y Euler a RSA; un cierre sobre Noether y las simetrías o sobre Bayes; idea común: la aplicación llegó décadas o siglos después.
- **Errores típicos:** "Newton o Leibniz" como si uno hubiera copiado; "la FFT nació en 1965" sin Gauss; "Hardy tenía razón, los primos no sirven"; "la proporción áurea está en todos lados"; atribuir el teorema a Pitágoras como descubrimiento original.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `matematica-fisica/derivadas-y-gradiente`.
- **Simulador:** SimCripto `rsa` ; SimFuncion `senal` (Fourier).
- **Fuentes candidatas:**
  - Cooley y Tukey, 1965, DOI 10.1090/S0025-5718-1965-0178586-1
  - Heideman, Johnson y Burrus, "Gauss and the History of the FFT", 1984, DOI 10.1109/MASSP.1984.1162257
  - Rivest, Shamir y Adleman, 1978, DOI 10.1145/359340.359342
  - MacTutor, Universidad de St Andrews
- **De reserva:** Katz, *A History of Mathematics*.

## 7. Fallas famosas de ingeniería

`cultura-general/fallas-famosas` · orden 7 · nivel `intermedio`

- **Caso real:** 4 de junio de 1996. Un cohete de cientos de millones de dólares explota unos 40 segundos después de despegar. El código que falló ni siquiera hacía falta en ese momento.
- **No puede faltar:** Ariane 5: conversión de 64 bits flotantes a entero de 16 y código heredado; Therac-25: condición de carrera y trabas de hardware quitadas; Mars Climate Orbiter: unidades; Patriot en Dhahran: 0,1 en binario acumulado; Tacoma Narrows: flameo aeroelástico; Challenger: juntas, frío y presión para lanzar; patrón común: suposiciones que cambian, señales ignoradas, varias barreras que caen juntas.
- **Errores típicos:** "Tacoma se cayó por resonancia como la copa y la soprano" (Billah y Scanlan lo discuten); "fue un solo error de una persona"; "Ariane explotó por un bug" sin contar la reutilización; contar víctimas como anécdota.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `informatica/sistemas-de-numeracion`.
- **Simulador:** SimBits `entero` (desborde) y `flotante` (0,1) ; SimLineaTiempo.
- **Fuentes candidatas:**
  - Lions y otros, *Ariane 5 Flight 501 Failure: Report by the Inquiry Board*, 1996
  - Leveson y Turner, "An Investigation of the Therac-25 Accidents", 1993, DOI 10.1109/MC.1993.274940
  - GAO/IMTEC-92-26 (Patriot)
  - Billah y Scanlan, 1991, DOI 10.1119/1.16590
- **De reserva:** NASA, informes de Mars Climate Orbiter (1999) y de la Comisión Rogers (1986).

## 8. Órdenes de magnitud: estimar sin miedo

`cultura-general/ordenes-de-magnitud` · orden 8 · nivel `basico`

- **Caso real:** "¿Cuántos afinadores de piano hay en Buenos Aires?" Nadie lo sabe y en dos minutos podés acertar el orden. La misma cuenta te dice si un presupuesto de servidores es un disparate.
- **No puede faltar:** notación científica; prefijos SI de quecto a quetta y binarios (KiB); escala logarítmica; estimación de Fermi paso a paso; cifras significativas; análisis dimensional; una regla de números para tener a mano (luz, sonido, consumo de una casa, latencias, tamaños), cada uno con fuente; millón contra billón y el billion inglés.
- **Errores típicos:** traducir billion como billón; confundir MB con MiB y Mb; dar diez decimales a una estimación; comparar magnitudes sin mirar unidades.
- **Materias:** `materias: []`.
- **Candidatas:** 3628 Física I. Solo si `unlam-planes.md` lo respalda; si no, se omiten.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimEscala.
- **Fuentes candidatas:**
  - BIPM, *The International System of Units*, 9.ª ed., con los prefijos de 2022
  - OpenStax *University Physics* vol. 1, cap. 1 (unidades y estimación)
  - MIT OCW 6.055J *The Art of Approximation* (Mahajan)
  - IEC 80000-13 citada por NIST (prefijos binarios)

## 9. Radio, satélites y GPS

`cultura-general/radio-satelites-y-gps` · orden 9 · nivel `intermedio`

- **Caso real:** Tu celular no le manda nada al satélite para saber dónde está. Solo escucha. Y para no errarle, los relojes de allá arriba salen de fábrica a otro ritmo.
- **No puede faltar:** onda electromagnética, frecuencia y longitud; modular AM, FM y digital; antena; órbita baja, media y geoestacionaria con su latencia; GNSS: medir tiempo, cuatro satélites para cuatro incógnitas; corrección relativista neta de unos 38 µs por día (+45 −7); ionosfera, rebotes y asistencia; Maxwell, Hertz, Marconi, Lamarr en su justa medida.
- **Errores típicos:** "el GPS te rastrea" (el receptor es pasivo; rastrea el teléfono); "tres satélites alcanzan" sin aclarar el reloj; "Marconi inventó la radio solo"; "Lamarr inventó el wifi"; "sin relatividad erraría 10 km por día" sin matiz: buena parte del error común lo absorbe el reloj del receptor.
- **Materias:** `materias: []`.
- **Prerrequisitos:** `matematica-fisica/campos-electromagneticos`, `matematica-fisica/senales-frecuencia-ruido`.
- **Simulador:** SimEscala (alturas y longitudes de onda) ; SimFuncion `senal`.
- **Fuentes candidatas:**
  - Ashby, "Relativity in the Global Positioning System", *Living Reviews in Relativity* 6, 2003, DOI 10.12942/lrr-2003-1
  - GPS.gov, documentación técnica (IS-GPS-200)
  - OpenStax *University Physics* vol. 2, cap. 16
  - Misra y Enge, *Global Positioning System*

## 10. Ciencia y tecnología argentina

`cultura-general/ciencia-argentina` · orden 10 · nivel `basico`

- **Caso real:** En 1961, en la Facultad de Ciencias Exactas de la UBA, una máquina de casi 18 metros empieza a resolver problemas. Le dicen Clementina.
- **No puede faltar:** Houssay, Leloir y Milstein: qué descubrió cada uno; Sadosky, Clementina y el Instituto de Cálculo; la Noche de los Bastones Largos; CNEA, Atucha y Embalse; INVAP: reactores (OPAL) y satélites; SAOCOM y ARSAT; el sistema científico y universitario; software argentino con hechos medibles; cierre con lugares para visitar.
- **Errores típicos:** "Clementina fue la primera computadora de Latinoamérica" sin fuente que lo sostenga; "Milstein se hizo rico con los monoclonales" (no se patentaron); atribuir a la Argentina inventos de disputa abierta sin decirlo; contar el proyecto Huemul como logro; nacionalismo o derrotismo en vez de datos.
- **Materias:** `materias: []`.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimLineaTiempo.
- **Fuentes candidatas:**
  - Nobel Prize, páginas y discursos de Houssay (1947), Leloir (1970) y Milstein (1984)
  - Köhler y Milstein, *Nature* 256, 1975, DOI 10.1038/256495a0
  - publicaciones académicas sobre Clementina (Jacovkis; Aguirre y Carnota)
  - CNEA, CONAE, ARSAT e INVAP, páginas institucionales
- **De reserva:** Hurtado, *La ciencia argentina*.
- **Ojo:** El largo de la máquina y la fecha de puesta en marcha se confirman en fuente académica antes de publicarlos.
