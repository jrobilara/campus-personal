# FUENTES — Cultura general (letra b: temas 4, 5, 6 y 7)
- Escritor: v2-cultura-b · Fecha: 2026-12-25
- Lectura: cada página, PDF o diapositiva bajado con curl (User-Agent genérico) y leído como texto. Cuentas y código con Python 3.12.3.

## turing
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Artículo recibido y leído en 1936; no hay procedimiento general para "circle-free"; máquina universal | Caso, Intuición, t-universal, simulador | turing36 | introducción, §6-§8 | PDF leído (copia de la Univ. de Virginia) |
| 2 | La máquina modela a una persona que calcula | Intuición, t-maquina-turing | sep-maquinas / turing36 | §3.1 / §9 | Leída |
| 3 | Problema de la parada, distinto del original; nombre y forma posteriores; Church en paralelo; Entscheidungsproblem | Formal | sep-maquinas | §2.4 a §2.4.3 | Leída |
| 4 | Contradicción por diagonal; reducción; ciclo en memoria finita | Formal, Profundizar, e-orden-parada, t-finita, e-estados-10 | mit-toc | clases 8, 9 y 10 | Leídas las diapositivas (pptx) |
| 5 | Tesis de Church-Turing: enunciado, no demostrable, versiones infladas | Formal, t-church-turing | sep-tesis / sep-maquinas | introducción / §3 | Leída |
| 6 | Collatz sin demostrar | Formal, p-collatz | lagarias | introducción | PDF leído (sin marca académica) |
| 7 | Primera lectura polaca fines de 1932; bomba 1938; entrega en julio de 1939 | Formal, simulador, t-polacos, q-polonia | aw-enigma | PDF completo | Leído |
| 8 | Bombe: cribs, letra nunca a sí misma, Welchman, BTM, marzo 1940, WRNS y RAF | Formal, simulador, q-bombe, t-bombe | tnmoc-bombe | toda la página | Leída |
| 9 | Reunión de París de enero de 1940 | Formal | gchq | ficha de Turing | Leída |
| 10 | Colossus atacaba Lorenz | Formal, q-polonia | tnmoc-colossus | página | Leída |
| 11 | Juego de 1950 y predicción (50 años, 5 minutos, 70 %) | Formal, q-test | turing50 | §1 y §6 | PDF leído (copia de UMBC) |
| 12 | Condena 1952, castración química, pérdida de habilitación, indulto 2013 | Formal, simulador | perdon | nota de prensa | Leída |
| 13 | Estrógeno, fecha de muerte, "lo más probable" suicidio, otras hipótesis | Formal | sep-vida | resumen biográfico | Leída |
| 14 | Suicidio según el gobierno; ley de 2017 | Formal, simulador | ley-turing | nota de prensa | Leída |

- Cifras propias: el programa de diez estados, los "revisores" y 27 → 111 pasos con máximo 9232, corridos en Python 3.12.3.
- No se mencionan la manzana ni el logo de Apple: no abrí una fuente que desarme ese mito.
- NSA ("Solving Enigma") rechazó el acceso (403); no se usó.

## shannon
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Significado fuera; mensaje elegido entre posibles; "bit" sugerida por Tukey | Intuición, Formal, t-significado, q-tukey | shannon48 | introducción | PDF leído |
| 2 | Entropía; redundancia ~50 % (hasta 8 letras, inglés) | Formal, t-supuestos | shannon48 | §6 teorema 2, §7 | Leída |
| 3 | ~1 bit por letra y 75 % con contextos de hasta 100 | Formal | shannon51 | introducción | PDF leído (copia de Princeton) |
| 4 | Teorema sin ruido; teorema del canal; sin receta y con demora | Formal, t-capacidad, e-vf-teorema, q-sobre-capacidad | shannon48 | §9, §13, §14 | Leída |
| 5 | Sorpresa, repetición, Hamming(7,4), Huffman en [H, H+1), sin pérdida agranda algunos, C = 1 − H2(f) | todo el tema | mackay | cap. 1, 4 (§4.2), 5 y 9 | PDF del libro leído en esas partes |
| 6 | Paridad detecta un error; códigos correctores | t-paridad, q-dos-paridad, Formal | hamming | §1 a §3 | PDF leído (copia de un curso de Yale; se cita el DOI) |
| 7 | Tesis de 1937: relés y cálculo de proposiciones | Profundizar | tesis | portada e índice, introducción | PDF leído (OCR flojo). dspace.mit.edu respondió 429 |
| 8 | DEFLATE = LZ77 + Huffman | Formal | rfc1951 | abstract | Leída |

- Números propios (Python 3.12.3): entropías, tabla de Huffman por bloques, 0,028 y 0,0086, simulación con semillas 1 a 5, prueba de Hamming con las 16 palabras, zlib con semilla 7.
- «Mañana sale el sol» y las probabilidades 1 en 1000 son ilustrativas.

## matematica-que-cambio-el-mundo
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Posición sin cero >1000 años, marca hacia 400 a. C. solo entre cifras, Brahmagupta, mayas | Formal, t-cero, q-india | mt-cero | artículo | Leída |
| 2 | Napier 1614 y su motivo; Briggs base 10; Kepler | Formal, t-logaritmo, q-log | mt-napier, mt-briggs | artículos | Leídas |
| 3 | Wright tradujo a Napier (1616) y enseñaba navegación | Formal | dnb-wright | entrada | Leída |
| 4 | Newton 1665-66, Leibniz 1675 y 1684, disputa y comisión, independencia | Formal, t-newton-leibniz | mt-calculo, mt-leibniz, mt-newton | artículos | Leídas |
| 5 | Fourier 1807 y 1822, objeciones | Formal, t-fourier | mt-fourier | artículo | Leída |
| 6 | Gauss ~1805, publicado 1866; Cooley y Tukey 1965; N² y N log N | Formal, e-fft, e-vf, q-gauss | heideman | introducción y §Gauss | PDF leído (copia en la Univ. de Washington) |
| 7 | RSA: pasos, teorema de Euler y Fermat, seguridad | Caso, Formal, ejercicios | rsa78 | §I, II, V a IX | PDF leído (MIT) |
| 8 | Ellis y Cocks, 1973, clasificado | Formal | gchq-ellis | ficha | Leída. La ficha habla de Ellis con Cocks; otras fuentes reparten distinto el crédito |
| 9 | Relleno en la práctica | Ojo | rfc8017 | §7 y §8 | Resumen e índice |
| 10 | Noether: simetría y conservación; traslación y cantidad de movimiento | Formal, t-noether, q-noether, p-pared | mt-noether, mit-mecanica | artículo; §1.3 | Leídas |

- Cuentas propias (Python 3.12.3): logaritmos, derivada, rectángulos, DFT de 8 muestras, RSA con 33 y 55, resorte.
- No abiertas: el artículo de Cooley y Tukey en la AMS (403; se cuenta vía Heideman), Feynman Lectures (403) y las notas de Cambridge (certificado).
- El plan daba a elegir entre Noether y Bayes: fue Noether (Bayes ya tiene tema en Probabilidad). No se repiten los mitos de Hardy ni de la proporción áurea.

## fallas-famosas

| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Vuelo 501: 4/6/1996, explota a unos 40 s; conversión de 64 a 16 bits en código de alineación heredado; fallan respaldo y activa | caso real, Ariane | ariane | Foreword; §2.1; §3.1 e-p | PDF oficial de ESA, escaneado, leído página por página |
| 2 | 7 variables con riesgo, 4 protegidas; tope de carga del 80 %; trayectoria fuera de requisitos; sin prueba | Ariane, organización | ariane | §2.2 y §2.3 | ídem |
| 3 | Carrera en la edición (8 s), contador de un byte, trabas físicas del Therac-20, seis accidentes 1985-87 | Therac | leveson | partes I, II, III | reimpresión HTML en MIT 6.033 |
| 4 | Más de 100 h encendida, 0,3433 s, 687 m, 28 muertos, parche el 26/2 | Patriot | gao | Results in Brief; Appendix II | copia en NYU, cotejada con la de globalsecurity.org |
| 5 | Factor 4,45; 226, 57 y 80 km; causas contribuyentes | MCO | mco | §2, §4, §5 | PDF de NASA LLIS |
| 6 | Flameo torsional autoexcitado; 42 mph, 1 Hz contra 0,2 Hz | Tacoma | billah | §III y §IV | copia escaneada del artículo, leída |
| 7 | Cumplía la teoría aceptada; "blind spot"; sin acuerdo total | Tacoma | wsdot | Blind spot; Why did… | página leída |
| 8 | Sello de junta, 36 °F, 15 °F menos, 53 °F, exenciones, siete muertos | Challenger | rogers | cap. III, IV y V | páginas de NASA leídas |

Notas:
- La pérdida por décima (recorte de 0,1 a 23 bits) es reconstrucción propia: el GAO habla de registros de 24 bits y no la escribe. Reproduce su tabla salvo la fila de 8 h.
- Fila de 8 h: las dos copias dicen 0,0025 s; las columnas restadas dan 0,0275. Se usa como problema, sin atribuir el origen del error.
- El "patrón" de tres puntos es síntesis propia.
- No abiertas: PDF del GAO en gao.gov (403) y en DTIC (403), reemplazado por las copias; copia de Lions de la Universidad de Minnesota (error de certificado), reemplazada por ESA.
- Sin montos de ningún accidente.

## Correcciones tras la verificación (2026-12-25)

| Afirmación | Fuente (id) | Ubicación | Cómo se verificó |
|---|---|---|---|
| Disculpa de 2009 (turing) | disculpa | nota completa | página de la Universidad de Manchester leída |
| Turbo 1993; LDPC 1962 y 1995 (shannon) | mackay | §11.5 | texto leído |
| Condición de acción en Noether (matemática) | noether18 | resumen y §1 | traducción en arXiv leída |
| Cocks describió el método (matemática) | schneier | ensayo | página leída |
| Recorte a 23 bits y conversiones mezcladas (fallas) | skeel | artículo | reproducción en la Universidad de Almería; reemplaza la nota de "reconstrucción propia" |
