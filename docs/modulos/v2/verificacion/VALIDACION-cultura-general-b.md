# Validación final de cultura general, parte b (2 temas)

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno de los temas)
- **Commit mirado:** 8a2a317
- **Veredicto:** APROBADA CON ARREGLOS (lista cerrada: D1 a D8; 0 graves, 2 medios, 3 menores; D2, D4 y D7 solo agregan la fuente que piden D1, D3 y D6)

Las cuentas y las claves de los ejercicios están bien. Los dos medios son de ciencia argentina: repite sin corregir que el RA-1 fue el primer reactor de la región, y cuenta la CNEA de los setenta sin decir que hubo trabajadores secuestrados y desaparecidos.

| Tema | Veredicto |
|---|---|
| Radio, satélites y GPS | aprobado con D6 y D8 (menores), más la fuente D7 |
| Ciencia y tecnología argentina | aprobado con D1 y D3 (medios) y D5 (menor), más las fuentes D2 y D4 |

## Qué miré de verdad

- **Los 2 temas enteros**, con tarjetas, ejercicios, problemas y trivia, y los dos informes del contraste.
- **Órbitas y retardo:** 7,67 km/s, 92,6 min y 1,33 ms; 3,87 km/s, 11 h 58,7 min y 67,4 ms; 3,07 km/s, 23 h 56 min y 119,4 ms; ida y vuelta, 477 ms. Coincide.
- **Relojes:** −7,2 y +45,7 µs por día, neto 38,5; por c, 11,5 km. Coincide.
- **El recuadro de los 11 km:** la conclusión es correcta con la condición que pone (relojes puestos en hora a la vez y con igual adelanto). Lo probé con una simulación propia de 500 geometrías de cuatro satélites, con órbitas circulares, sin ruido ni rotación de la Tierra: tras un día el receptor carga 11,5 km en su incógnita de reloj y el punto se corre 0,12 m de mediana y 0,83 m en el percentil 90. Faltan dos pasos para poder seguirlo (D8).
- **Cuatro satélites:** cuatro incógnitas y cuatro ecuaciones, con la hora del receptor como incógnita. Bien.
- **Historia de la radio:** no dice «primero» de nadie y separa teoría, laboratorio, sistema y circuitos. El fallo de 1943 está bien acotado.
- **Ejercicios:** 477 ms, 11,55 km, 5120 bytes y 18,4 %. En los dos `ordenar`, ningún par vecino se puede cambiar. En la trivia no encontré una segunda respuesta defendible.
- **Tono:** sobrio. Los datos que cambian (centrales, RA-10, CAREM, ARSAT, CONICET, I+D) llevan fecha.
- **Interés:** radio se ordena alrededor de «sacar una posición de un reloj»; ciencia argentina, alrededor de la cadena que se arma y se corta. No son listas de fechas.

### Citas contrastadas

Página o PDF original pasado a texto, buscando el pasaje puntual.

| Tema | Pasajes confirmados |
|---|---|
| radio | Patente de Lamarr (88 filas, siete condensadores en el emisor), discurso del Nobel 1909 (Marconi en 1895, Hertz), fallo de 1943 (763.772, reivindicación 16, la original fuera de discusión), GPS.gov (4,9 m a cielo abierto), Navipedia (pseudodistancia y cuatro satélites) |
| ciencia argentina | CNEA 2023 (Huemul, RA-1, centrales, exportaciones, RA-10 para 2025), Houssay (1943 y 1955), Milstein (renuncia y vuelta a Cambridge), EXACTAmente 35 (77,4 % y 1378 en total), La Ménsula 13 (18 metros, 68 kW, 152.099 libras, fechas), Marks (NRDC), RA-10 (96 % y 2027), CONAE (SAC-B y SAOCOM), Cancillería (2651 y 2150) |

No vi frases calcadas en estos pasajes. La única cita que dice algo falso es la nota de la CNEA sobre el RA-1 (D1).

### Contradicciones entre temas

Ninguna. Energía cuenta la parada de Atucha I desde septiembre de 2024 por extensión de vida, igual que acá. Historia de internet dice que casi todo cruza por cable submarino, y radio no lo contradice. Campos, mecánica y señales no tratan el GPS ni sus órbitas.

### Enlaces internos

Uno, a campos electromagnéticos, con la forma correcta.

## Arreglos

Cada texto actual aparece una sola vez en su archivo. Rutas desde `src/content/temas/`.

### D1 · MEDIO · `cultura-general/ciencia-argentina/tema.mdx`, «Energía nuclear»
La nota de la CNEA lo dice, pero no es así: el IEA-R1 de San Pablo llegó a la criticidad el 16 de septiembre de 1957, antes que el RA-1 (1958). «Presentado como» insinúa la duda sin resolverla.

- **Actual:** «Después vinieron el reactor RA-1 (1958), presentado como el primero de la región, y las centrales»
- **Nuevo:** «Después vinieron el reactor RA-1 (1958), que suele presentarse como el primero de la región aunque el IEA-R1 de San Pablo había arrancado en septiembre de 1957<Cita f="iea-r1" />, y las centrales»

### D2 · MEDIO · `cultura-general/ciencia-argentina/tema.mdx`, fuentes
La fuente que usa D1.

- **Actual:** «  - id: nasa-centrales»
- **Nuevo:** «  - id: iea-r1
    tipo: articulo
    autor: R. N. Saxena
    titulo: "The IEA-R1 research reactor: 50 years of operating experience and utilization for research, teaching and radioisotopes production"
    edicion: "OIEA, International Conference on Research Reactors, 2007"
    url: https://www-pub.iaea.org/MTCD/Publications/PDF/P1360_ICRR_2007_CD/Papers/R.N.%20Saxena.pdf
  - id: nasa-centrales»

### D3 · MEDIO · `cultura-general/ciencia-argentina/tema.mdx`, «Energía nuclear»
El tema cuenta el corte de 1966 y pasa de Atucha I (1974) a INVAP (1976) y Embalse (1984) sin nombrar la dictadura, que golpeó al mismo organismo. Es una omisión que cambia la historia. Las cifras son de la nota del CONICET sobre la reparación de legajos. La página de derechos humanos de la CNEA también habla de 32 trabajadores, pero los cuenta a todos como desaparecidos; uso el desglose de la nota.

- **Actual:** «Hay reactores de investigación exportados a Argelia, Perú, Egipto y Australia<Cita f="cnea" />.»
- **Nuevo:** «Esa historia tiene una parte oscura. Durante la dictadura que empezó en 1976 fueron secuestradas 32 personas que trabajaban en la CNEA: 20 siguen desaparecidas y 2 fueron asesinadas. Otras 370 renunciaron por la persecución<Cita f="cnea-legajos" />.

Hay reactores de investigación exportados a Argelia, Perú, Egipto y Australia<Cita f="cnea" />.»

### D4 · MEDIO · `cultura-general/ciencia-argentina/tema.mdx`, fuentes
La fuente que usa D3.

- **Actual:** «  - id: oiea-smr»
- **Nuevo:** «  - id: cnea-legajos
    tipo: doc-oficial
    autor: CONICET
    titulo: "Franchi participó del acto de reparación de legajos de trabajadores y trabajadoras víctimas del terrorismo de Estado de la Comisión Nacional de Energía Atómica"
    url: https://www.conicet.gov.ar/franchi-participo-del-acto-de-reparacion-de-legajos-de-trabajadores-y-trabajadoras-victimas-del-terrorismo-de-estado-de-la-comision-nacional-de-energia-atomica/
  - id: oiea-smr»

### D5 · MENOR · `cultura-general/ciencia-argentina/tema.mdx`, «Clementina y la noche que cambió todo»
Dice que renunciaron y no qué pasó después. El dossier ya citado cuenta que el área de química inorgánica quedó diezmada por el exilio de sus científicos.

- **Actual:** «y casi todo el Instituto de Cálculo<Cita f="jacovkis" />.»
- **Nuevo:** «y casi todo el Instituto de Cálculo<Cita f="jacovkis" />. Parte de esos científicos se fue del país; la química inorgánica, por ejemplo, quedó diezmada<Cita f="dalmas" />.»

### D6 · MENOR · `cultura-general/radio-satelites-y-gps/tema.mdx`, «Cuatro satélites»
Falta BeiDou, que es global desde 2020. La lista sale de un artículo de 2003.

- **Actual:** «existen también Galileo, europeo, y GLONASS, ruso<Cita f="ashby" />.»
- **Nuevo:** «existen también Galileo, europeo, GLONASS, ruso, y BeiDou, chino<Cita f="gps-otros" />.»

### D7 · MENOR · `cultura-general/radio-satelites-y-gps/tema.mdx`, fuentes
La fuente que usa D6.

- **Actual:** «  - id: gps-precision»
- **Nuevo:** «  - id: gps-otros
    tipo: doc-oficial
    autor: GPS.gov
    titulo: "Other Global Navigation Satellite Systems (GNSS)"
    url: https://www.gps.gov/other-global-navigation-satellite-systems-gnss
  - id: gps-precision»

### D8 · MENOR · `cultura-general/radio-satelites-y-gps/tema.mdx`, «Sin relatividad erraría 11 km por día»
No se dice por qué el satélite queda mal ubicado (el receptor busca su posición con la hora corrida) ni que ese resto crece cada día. Sin eso, los 15 cm parecen el error final y fijo.

- **Actual:** «Lo que queda es que ubica cada satélite 38,5 µs corrido en su órbita, unos 15 cm (3,9 km/s × 38,5 µs) tras un día.»
- **Nuevo:** «Lo que queda es más chico: como busca dónde estaba cada satélite con una hora corrida, lo ubica 38,5 µs más adelante en su órbita. Son unos 15 cm por satélite tras un día (3,9 km/s × 38,5 µs), y crece con cada día sin corregir.»

## Lo que no comprobé

- Ashby: PMC pidió una verificación de navegador y no insistí. Lo contrasté con mis cuentas y con lo que leyó el verificador.
- No abrí IS-GPS-200N, ETSI, OpenStax, el catálogo del OIEA, Serquis y Seinhart, el artículo de Aquarius, la serie de I+D, ANSTO, ARSAT ni INVAP: quedan con lo que leyó el verificador.
- Los simuladores en pantalla y el sitio armado: no corrí builds.

## Cierre (2026-12-25, director)

D1 a D8: aplicados con el texto exacto. Las cifras de D3 y la fecha de D1, comprobadas además en sus fuentes por el director.

Al armar el sitio faltaba la analogía obligatoria (regla I8) en ciencia argentina: la escribió el director. No afirma ningún hecho nuevo.

Estado: APROBADA · 0 abiertos
