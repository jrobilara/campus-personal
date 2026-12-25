# Fuentes · proyectos de analisis-datos y probabilidad-estadistica

Consultadas el 2026-12-25.

## tu-luz-en-graficos
| Afirmación | Fuente y sección |
|---|---|
| Gráfico estacional: los datos contra la estación en que se observaron | Hyndman y Athanasopoulos, FPP3 §2.4 |
| Parte de la variación mensual es de calendario; se corrige promediando por día | FPP3 §3.1, Calendar adjustments |
| Las barras en escala lineal arrancan en cero | Wilke, *Fundamentals of Data Visualization*, §17.1 |

## clima-y-demanda
| Afirmación | Fuente y sección |
|---|---|
| Demanda media diaria por región, tipo de día y temperatura media de referencia GBA | CAMMESA, «Base Demanda Diaria 2017 2026» (archivo del 18/12/2026) |
| Línea de base: ingenuo estacional | FPP3 §5.2 |
| Medir con datos no usados al ajustar | FPP3 §5.8, Training and test sets |
| Variables 0/1 para tipo de día y feriados | FPP3 §7.4 |
| Regresión lineal por tramos (quiebres) | FPP3 §7.7 |
| Correlación no es causa; confusores | FPP3 §7.8 |

Datos: columnas de «Datos Región»: AÑO, MES, Fecha, Tipo día, nueve regiones, DEMANDA TOTAL, TEMPERATURA REFERENCIA MEDIA GBA °C. El sitio no declara licencia (se dice en el proyecto; no se redistribuye). Noviembre 2026 viene sin temperatura y en otra unidad. La versión CC BY de datos.energia.gob.ar es mensual y no sirve para esto.

## mini-warehouse-abierto
| Afirmación | Fuente y sección |
|---|---|
| Conjunto de solicitudes ciudadanas, recursos anuales, licencia CC-BY-2.5-AR | BA Data, «Sistema Único de Atención Ciudadana / BA Colaborativa» |
| Cuatro pasos del diseño dimensional (grano antes que dimensiones) | Kimball Group, Four-Step Dimensional Design Process |
| `WHERE true` en `INSERT ... SELECT ... ON CONFLICT` | SQLite, UPSERT §2.2 |
| Funciones de ventana, partición y marco | SQLite, Window Functions §2.1 y §2.2 |
| `SCAN` contra `SEARCH` | SQLite, EXPLAIN QUERY PLAN §1.1 |

Columnas: nro_solicitud, periodo, categoria, prestacion, tipo, fecha_ingreso, hora_ingreso, comuna, barrio, calle, altura, esquina_proxima, canal, long, lat, genero, estado_general (2024 suma lat_wgs84 y long_wgs84). 2024 usa `;` y d/m/aaaa; 2025, `,` y aaaa-mm-dd. datos.transporte.gob.ar (SUBE) se descartó: certificado vencido.

## mate-a-ciegas
| Afirmación | Fuente y sección |
|---|---|
| Sacar sin reposición de dos grupos es hipergeométrico | OpenStax, *Introductory Statistics* §4.5 |
| Cegamiento y doble ciego | OpenStax §1.4 |
| Región de rechazo, errores, significancia y potencia | MIT OCW 18.05 (2022), Reading 17b, §3, §4.2, §4.3 |
| Bebidas a más de 65 °C: grupo 2A | IARC, gacetilla del 15/6/2016 (OPS) |

Sin datos externos: los genera el experimento. Fisher (*The Design of Experiments*) no se cita: no hay copia abierta que haya leído.

## la-fila-del-super
| Afirmación | Fuente y sección |
|---|---|
| M/M/1, M/M/c (Erlang C) y M/G/1 (Pollaczek–Khinchine) en régimen | Adan y Resing, *Queueing Systems* (2015), cap. 4, §5.2 y §7.6 (URL nueva: iadan.win.tue.nl) |
| Poisson: media λ, desvío √λ | NIST e-Handbook §1.3.6.6.19 |
| Supuestos del ANOVA de una vía | OpenStax, *Introductory Statistics* §13.1 |

Datos: los mide el lector (solo horas). El juego de prueba es inventado.

## filtro-de-spam-propio
| Afirmación | Fuente y sección |
|---|---|
| Colección de 5.574 SMS etiquetados, CC BY 4.0 | UCI, SMS Spam Collection (formato: etiqueta, tabulador, texto) |
| Bayes ingenuo, suavizado, logaritmos, precisión y exhaustividad | Jurafsky y Martin, SLP3 (19/8/2026), ap. B §B.1, §B.2, §B.7 |
| Bootstrap apareado entre dos clasificadores | SLP3 cap. 4 §4.11 |
| Umbral según costos y cambio de proporción base | Elkan, *The Foundations of Cost-Sensitive Learning* (IJCAI 2001), §1 y §3 |

Los temas `ia/aprender-de-datos` e `ia/evaluacion-y-sobreajuste` del plan no existen en la rama: no se listan (tampoco en `clima-y-demanda`).
