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
