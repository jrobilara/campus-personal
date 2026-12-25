# FUENTES: señales (b) · modulación, líneas y antenas, química para electrónica

- Fecha de lectura: 2026-12-25. Es un mapa: **abrí la sección antes de citarla**. «Leída» = se vio el pasaje (`pdftotext` o texto de la página, con búsqueda dentro). Copias en `/home/juan/.cache/campus-borradores/fuentes-senales/<carpeta>/t.txt`.

## modulacion-y-comunicaciones

| id · carpeta | Autor, título, año · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| mit602-mod · m602c14, m602c15, m602c05 | MIT OCW 6.02, *Draft Lecture Notes*, 2012 · https://ocw.mit.edu/courses/6-02-introduction-to-eecs-ii-digital-communication-systems-fall-2012/pages/readings/ | cap. 14 (§14.1-14.3), 15 (intro), 5 (intro) | Por qué se modula (antena ≈ un cuarto de longitud de onda, compartir el medio); heterodino y AM; TDMA y FDM; códigos correctores | leída |
| pauly-am-fm · e6, ee179 | J. M. Pauly, Stanford EE179, 2021 · https://web.stanford.edu/class/ee179/lectures/notes06.pdf · notes09.pdf | L6 (AM, receptores, envolvente); L9 (FM y Carson) | AM = (A + m(t))cos; índice μ<1 para detectar por envolvente; superheterodino y frecuencia intermedia; regla de Carson | leída |
| pauly-digital · e17, e10, e19 | ídem · notes17.pdf · https://web.stanford.edu/~pauly/ee179/notes/Lecture_10.pdf · notes19.pdf | L17 M-ario; L10 OFDM; L19 radar y CDMA | Varios bits por símbolo (Gray); constelación y ruido; OFDM con subportadoras ortogonales (WiFi, LTE); CDMA con códigos ortogonales | leída |
| pysdr-dig · psdrm, psdrc | M. Lichtman, *PySDR*, © 2026 · https://pysdr.org/content/digital_modulation.html · https://pysdr.org/content/channel_coding.html | Digital Modulation; Channel Coding | ASK/PSK/QAM/FSK; 1000BASE-T: 2 bits por símbolo de 8 ns; 16 niveles = 4 bits; QPSK vs 16QAM con ruido; redundancia y tasa de código, Hamming | leída |
| carson-limite · sfu | SFU ENSC 327, notas 10, 2018 · https://coursys.sfu.ca/2018sp-ensc-327-d1/pages/Notes10_pdf/view | Carson's Rule | B = 2(Δf + W); es aproximación, y para 1 ≤ β ≤ 20 se queda corta | leída |
| fm-captura · mont | Montana State EE446, *FM and PM* · https://www.montana.edu/aolson/ee446/FMnotes.pdf | AM vs FM | FM rechaza ruido de amplitud (limitador); efecto captura | leída |
| fcc-73 · cfr | 47 CFR § 73.1570 (copia de Cornell LII) · https://www.law.cornell.edu/cfr/text/47/73.1570 | (b) | FM comercial: 100 % = ±75 kHz; AM: ≤100 % en picos negativos y 125 % en positivos. **Norma de EE. UU.** | leída |

**Casos reales:** licuadora/ruido eléctrico en AM y FM (fm-captura); Ethernet de 1000BASE-T con 4 niveles (pysdr-dig); WiFi y LTE con OFDM (pauly-digital).
**Valores:** Δf = 75 kHz; con audio de 15 kHz, Carson ≈ 180 kHz (cuenta propia, coincide con el ejemplo de las láminas de Villanova ECE3770, https://www.ece.villanova.edu/~mvaezi/ece3770/files/ECE3770_slides8.pdf).
**Error común:** baudios ≠ bits/s (pysdr-dig); Carson no es límite exacto (carson-limite).
**Sin respaldo o a corregir:**
- **Eb/N0 y tasa de error:** ninguna fuente leída da la curva ni la fórmula (PySDR solo nombra Eb/N0). Buscar antes de escribir números.
- «La portadora no lleva información» y «FM llega más lejos porque es FM»: deducciones, sin frase específica.
- Argentina: la norma local de FM (ENACOM) no se localizó; no presentar 75 kHz como norma argentina.
- Carson 1922, Haykin y Proakis: de pago, no leídos.

## lineas-y-antenas

| id · carpeta | Autor, título, año · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| ellingson1 · ell | S. W. Ellingson, *Electromagnetics* vol. 1, VT Publishing, 2018, CC BY-SA · https://doi.org/10.21061/electromagnetics-vol-1 | §3.1, 3.7, 3.12-3.14, 3.19 | Cable «transparente» si ≪ λ (≈λ/100); ejemplo 3 cm vs 3 m a 10 MHz; Z0; Γ; onda estacionaria y ROE; cuarto de onda | leída |
| ellingson2 · ell2 | ídem vol. 2 · https://vtechworks.lib.vt.edu/items/a8b62b35-3d88-4136-92be-f309749b1c67 | §9.7, 10.7, 10.8, 10.13, 10.14 | Dipolo de media onda; directividad y ganancia en dBi; área efectiva ≈0,131 λ²; Friis (espacio libre, polarizaciones alineadas, adaptado) y pérdida de trayecto | leída |
| ti-rs485 · slla | TI, *The RS-485 Design Guide*, SLLA272D, rev. 2021 · https://www.ti.com/lit/pdf/slla272 | §6 y tablas | Terminar siempre; derivaciones < 1/10 del tiempo de subida (L ≤ tr·v·c/10); 120 Ω; par trenzado, v ≈ 78 %; 1200 m a 100 kbps | leída |
| tek-tdr · tek | Tektronix, *TDR Impedance Measurements: A Foundation for Signal Integrity*, © 2008 · https://download.tek.com/document/55W_14601_2.pdf | coeficiente de reflexión; abierto y corto | ρ = reflejado/incidente; corto −1, abierto +1; reflectometría | leída |
| itu525 · p525 | UIT-R P.525-5 (11/2024) · https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.525-5-202411-I!!PDF-E.pdf | ec. (6) | L = 32,4 + 20 log f(MHz) + 20 log d(km) | leída |
| itu526 · p526b | UIT-R P.526-14 (01/2018) · https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.526-14-201801-I!!PDF-E.pdf (puede haber una posterior: mirar en itu.int) | §2.1, ec. (3) | R1 = 550·√(d1·d2/((d1+d2)·f)) m (d en km, f en MHz); despeje ≥ 0,6·R1 | leída |
| pysdr-link · psdrl | PySDR, *Link Budgets* · https://pysdr.org/content/link_budgets.html | FSPL y presupuesto de enlace | Presupuesto en dB; fuera del espacio libre hacen falta otros modelos | leída |

Fibra: OpenStax *University Physics* vol. 3 §1.4, https://openstax.org/books/university-physics-volume-3/pages/1-4-total-internal-reflection (leída: fibra por reflexión total).

**Casos reales:** bus RS-485 sin terminar (ti-rs485); medir dónde falla un cable con TDR (tek-tdr); enlace ADS-B a 30 km (pysdr-link).
**Valores (cuentas propias):** λ/2 a 98 MHz = 1,53 m; FSPL a 2,4 GHz y 100 m = 80,0 dB; R1 a mitad de 1 km en 2,4 GHz = 5,6 m; dipolo λ/2: 10·log(4π·0,131) = 2,16 dBi.
**Error común:** medir 50 Ω con multímetro: ellingson1 §3.7 (Z0 es relación V/I de la onda). Friis pegado a la antena: ellingson2 (campo lejano, §9).
**Sin respaldo o a corregir:**
- «Más ROE siempre quema el equipo» y «sumar dBm como watts»: sin fuente específica.
- El caso de 10 cm vs 3 m: depende del **tiempo de subida**; con flancos lentos 3 m andan bien. Decirlo.
- Friis 1946 y Pozar: no leídos. MIT 6.013: no se abrió.

## quimica-para-electronica (área matematica-fisica)

| id · carpeta | Autor, título · URL | Sección | Respalda | Estado |
|---|---|---|---|---|
| os-enlace · ox72, ox73, ox105 | OpenStax, *Chemistry 2e* · https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding (y 7-3-lewis-symbols-and-structures, 10-5-the-solid-state-of-matter) | 7.1, 7.3, 10.5 | Iónico no conduce sólido y sí fundido o disuelto; metálico = «mar» de electrones; covalente | leída |
| os-celda · ox172, ox173, ox175 | ídem · 17-2-galvanic-cells, 17-3-electrode-and-cell-potentials, 17-5-batteries-and-fuel-cells | 17.2, 17.3, 17.5 | Ánodo oxida, cátodo reduce; potenciales estándar; pila seca ≈1,5 V en todos los tamaños, más grande = más carga; alcalina con KOH; ion-litio | leída |
| os-corr · ox176, ox177 | ídem · 17-6-corrosion, 17-7-electrolysis | 17.6, 17.7 | Corrosión, pátina de la Estatua de la Libertad, galvanizado, ánodo de sacrificio; electrólisis y galvanoplastia | leída |
| nasa-galv · nasag | NASA KSC, *Forms of Corrosion* · https://public.ksc.nasa.gov/corrosion/forms-of-corrosion/ | Galvanic Corrosion | Hacen falta dos metales distintos en contacto **y** electrolito; ejemplo aluminio con acero | leída |
| nasa-flux · nstd | NASA-STD-8739.3 (dic. 1997, cambios posteriores; puede estar reemplazada) · https://nepp.nasa.gov/docuploads/06AA01BA-FC7E-4094-AE829CE371A7B05D/NASA-STD-8739.3.pdf | glosario «Flux» | El flux quita óxido superficial y favorece la capa intermetálica | leída |
| indium-101 · indium | Indium Corporation, *Soldering 101* (reimpresión) · https://assets.testequity.com/te1/Documents/ARTICLE_LIBRARY/Indium%20-%20Soldering%20101.pdf | tipos de flux | No-clean: residuo no conductor ni corrosivo, se puede dejar; RMA: conviene limpiar; soluble en agua: hay que limpiar | leída |
| energizer · ener | Energizer, *Alkaline Manganese Dioxide Handbook*, © 2018 · https://data.energizer.com/pdfs/alkaline_appman.pdf | pp. 3 y advertencias | Toda alcalina genera H₂; derrame por abuso: cargarla, cortocircuito, mezclar nuevas y viejas, ciclos de temperatura | leída |

Normativa: Ley 26.184 (sanc. 29-11-2006, BO 26-12-2006), texto original, https://www.argentina.gob.ar/normativa/nacional/ley-26184-123408/texto (leída, carpeta leyt): máximos en pilas primarias de 0,0005 % Hg, 0,015 % Cd, 0,200 % Pb. Guía: P. Cruz y otros, *Guía de gestión integral de pilas y baterías en desuso*, INTI, 1.ª ed. 2022, https://www.inti.gob.ar/assets/uploads/files/ambiente/Guia-de-gestion-integral-PILAS-y-BATERIAS-EN-DESUSO.pdf (leída §5.6: la disposición final solo en sitios habilitados; rellenos de seguridad).

**Casos reales:** Estatua de la Libertad (os-corr); pala de helicóptero de aluminio con contrapeso de acero (nasa-galv); linterna con pilas derramadas (energizer).
**Valores:** 1,5 V (os-celda); Cu²⁺/Cu +0,34 V (17.3); límites de la ley 26.184.
**Error común:** «pila más grande, más tensión»: os-celda 17.5. «Ánodo siempre negativo»: comparar 17.2 con 17.7.
**Sin respaldo o a corregir:**
- **Costra blanca:** solo una wiki de curso de UBC (débil; https://wiki.ubc.ca/Course:SPPH381B/TermProject/Alkaline_battery-_Samin/Air_transport/Leaks_of_corrosive_liquid_or_other_material_that_can_injure_people_or_damage_property_(like_zinc,_manganese_dioxide_and_potassium_hydroxide)): KOH que forma carbonato de potasio.
- **Resorte verde:** sin fuente. No afirmar de qué es el compuesto ni el metal del resorte.
- La ley 26.184 **no** dice que esté prohibido tirar pilas a la basura: regula contenido de metales. Los puntos de entrega dependen de cada municipio (CABA respondió 403).
- InfoLEG respondió 403 (se usó argentina.gob.ar). Atkins y MIT 3.091: no abiertos. Falta una fuente para estaño-cobre (nombre del intermetálico) y para el limón.
