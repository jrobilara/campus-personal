# Fuentes · proyectos de cultura general

Leídas el 2026-12-25 con WebFetch (resume: se pidió el pasaje). Paráfrasis propia.

## escala-en-tu-cuadra
| Fuente | Qué se tomó |
|---|---|
| nssdc.gsfc.nasa.gov/planetary/factsheet/ (act. 13-11-2026) | diámetros y distancias medias de planetas y Plutón |
| …/sunfact.html | radio volumétrico medio 695.700 km |
| …/earthfact.html | radio de la Tierra (ya citada por el tema ordenes-de-magnitud; no releída) |
| imagine.gsfc.nasa.gov/features/cosmic/nearest_star_info.html | Próxima: 40.208.000.000.000 km |
| computerhistory.org (Jacquard, ENIAC, 4004, timeline 2007) | 1801; construida 1943-45 y 18.000 válvulas; 1971; iPhone 2007 |
| psychclassics.yorku.ca/Lovelace (primeros 100.000 caracteres) | Scientific Memoirs, 1843 |
| census.gov (Hollerith) | censo de 1890 |
| curation.cs.manchester.ac.uk (Baby) | 21-6-1948 |
| lk.cs.ucla.edu | 29-10-1969 |
| rfc-editor.org/rfc/rfc801.txt | plan: cambio a TCP/IP el 1-1-1983 |
| w3.org/History/1989/proposal.html | marzo de 1989 |

El tamaño de la pelota de fútbol (unos 22 cm) no tiene fuente: el texto manda medirla.

## seguir-un-satelite
| Fuente | Qué se tomó |
|---|---|
| celestrak.org/usage-policy.php | una descarga por actualización, GP cada 2 h, 403 |
| celestrak.org/NORAD/documentation/gp-data-formats.php | OMM/JSON/CSV; TLE no admite más de 5 cifras |
| celestrak.org/NORAD/elements/gp.php (25544 y 43641) | datos de prueba, época 24-12-2026 |
| celestrak.org/NORAD/documentation/spacetrk.pdf (pdftotext) | §6 SGP4 y §13 caso 88888 |
| openstax.org …/13-4-satellite-orbits-and-energy | período de órbita circular |
| aa.usno.navy.mil/faq/GAST y /sun_approx | hora sideral y posición del Sol |
| heavens-above.com PassSummary (Plaza de Mayo, pública; tz=UCT) | predicción publicada: 25 a 28-12-2026. Ojo: con `tz=UCTm3` el sitio mostró UTC+3 |
| argentina.gob.ar …/conae/…/saocom | radar, humedad del suelo |
| developer.android.com GnssStatus; github.com/barbeau/gpstest | estado de satélites en Android; GPSTest, Apache-2.0 |
| gps.gov/gps-accuracy | 4,9 m a cielo abierto y causas de error |

**Comprobación propia (no publicada):** SGP4 de órbita baja transcripto en el scratch; contra el caso 88888 difiere 11 m como máximo. Con él se midieron los errores del paso `s-error`.
**Sin probar:** ver un paso en el cielo, la app de GNSS y un GPX real (se usó uno sintético). Los SVG se validaron como XML, no se miraron.
No se usan cifras de los temas radio-satelites-y-gps ni ciencia-argentina.

## autopsia-de-una-falla
| Fuente | Qué se tomó |
|---|---|
| gao.gov/assets/imtec-92-26.pdf (pdftotext del OCR) | décimas enteras y registros de 24 bits; 100 h; datos israelíes del 11-2; aviso sin cifra; arreglo el 26-2; diseño para pocas horas; 28 muertos; apéndice II |
| esamultimedia.esa.int/docs/esa-x-1819eng.pdf (escaneo, leído como imagen: págs. 3 a 5 y 13) | conversión 64→16 bits, error de operando, BH, 7 variables y 4 protegidas, apagado especificado, R1 a R7 |
| w3.ual.es/~plopez/docencia/itis/patriot.htm (Skeel, SIAM News) | 23 bits y conversiones mezcladas. **No es un informe oficial**: el proyecto lo rotula «de un tercero», igual que el tema fallas-famosas |
| sre.google/sre-book/postmortem-culture/ | post-mortem sin culpables |
| docs.python.org ctypes | enteros sin control de desborde |
| docs.python.org unittest | herramienta de las pruebas (no releída) |

Los perfiles `ANTERIOR` y `NUEVA` de las pruebas son inventados.

## museo-interactivo
| Fuente | Qué se tomó |
|---|---|
| plato.stanford.edu/entries/turing-machine/ (primeros 100.000 caracteres) | definición de la máquina y problema de la parada |
| courses.cs.vt.edu/cs2506/…/L22.ErrorCodes.pdf (pdftotext) | Hamming (7,4), paridades en 1, 2 y 4. Reemplaza a MacKay, cuyo PDF excede el límite de lectura |
| computationstructures.org/lectures/cmos | NAND CMOS |
| rfc-editor.org/rfc/rfc791.txt §1.4 | cada datagrama es independiente |
| w3.org/WAI/WCAG22/Understanding/keyboard y status-messages | 2.1.1 y 4.1.3 |
| developer.mozilla.org …/Guide/Modules | servir por HTTP |
| docs.python.org/3/library/http.server | `--bind 127.0.0.1` |
| commons.wikimedia.org …/Reusing_content_outside_Wikimedia | licencia y atribución |
| docs.github.com/en/pages …/creating-a-github-pages-site | sitio público; repositorio público en plan gratuito; hasta 10 min |

De la sala argentina solo se nombra Clementina (sin fechas ni cifras). Probado con Node y un DOM simulado; **no se vio en un navegador**, ni con lector de pantalla, ni se publicó.
