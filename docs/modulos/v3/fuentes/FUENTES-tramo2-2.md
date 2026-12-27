# Fuentes · tramo 2, escritor 2 (estaciones y protecciones, frío y calor, dos proyectos)

Abiertas y leídas el 2026-12-27 (PDF bajado y pasado a texto, o página bajada). Los ids son los del frontmatter.

## energia/estaciones-y-protecciones y apagon-en-miniatura

| id | Fuente | Sección leída | Sostiene | Académica |
|---|---|---|---|---|
| utah-protecciones | Stolp, U. of Utah, ECE 3600 Protection, rev. 4/12/2023 | entero | equipos de estación, relés, selectividad, recierre | sí (apunte universitario) |
| openstax-trafos | OpenStax University Physics 2, §15.6 | transmisión en alta tensión | I²R | libro |
| unt-sep | UNT, apunte "Argentina, varios" (2014) | características del sistema | 500 y 132 kV, 220/380 V | sí (apunte de cátedra) |
| red-ideal-edesur | Red Ideal EDESUR (2016), argentina.gob.ar | figura y §4 | 13,2 kV y 380 V | no |
| enre-sub4 | Subanexo 4 EDENOR (2025) | §3 | definición de SAIFI y SAIDI, cortes > 3 min | no |
| enre-sem59 | Informe ENRE, sep 2025 a feb 2026 | §2, §5 | valores de EDENOR y EDESUR | no |
| doe-flisr | DOE, FLISR (dic. 2014) | resumen y §1.2 | enlace, cifras abr 2013 a mar 2014 | no |
| enre-seguridad, enre-consejos, cdc-electricidad | argentina.gob.ar y CDC | cables caídos | seguridad | no |

## energia/frio-y-calor

| id | Fuente | Sección leída | Sostiene | Académica |
|---|---|---|---|---|
| os-bombas | OpenStax College Physics 2e, §15.5 | entera | ciclo, bomba de calor, COP 2 a 4 | libro |
| os-primera, os-heladeras, os-segunda, os-carnot, os-conduccion | OpenStax University Physics 2, §3.3, 4.3, 4.4, 4.5 y 1.6 (Tabla 1.5) | las citadas | leyes, COP, Carnot, UA·ΔT | libro |
| psu-eer | Penn State EGEE 102, 10.6 | EER | definición | sí |
| ar-aire | Secretaría de Energía, "Aire acondicionado" (2017) | consejos | 24 °C, inverter | no |
| ar-guia | Guía residencial enereficiente (junio 2024) | heladera, equipos | burlete, hasta 60 % | no |

## la-heladera-por-dentro

ds18b20 (hoja: patas, 3,0 a 5,5 V), micropython (quickref RP2, ds18x20), mpremote (`run`), cdc-comida, anmat y enre-consejos (mismas URL que ya usa el repo; las tres últimas no se volvieron a abrir en esta pasada), ar-guia.

## Números y código

- Casos inventados y marcados en el texto: la rama y los horarios; 3000 W con 900 W; evaporador 7 °C y condensador 50/60 °C; heladera de 4 m² con 5 cm; la red de 1100 usuarios, sus fallas y sus tiempos; el registro de temperatura simulado.
- El Python de los dos proyectos se ejecutó, y se volvió a ejecutar extraído del YAML: la salida publicada es la que dio.
- `medir.py` corre en la placa: **no se ejecutó**. Se comparó con la documentación de MicroPython.
- El armado de la heladera (cinta plana por el burlete) **no se probó en hardware**.

## No abrieron

- energy.gov/energysaver (404 en las páginas probadas), leaflet de EMSD Hong Kong (404), tablas IEC 255 de Schneider (403), OSHA 4479 (devolvió HTML, no el PDF), Informe Anual 2025 de CAMMESA (503 y HTML).

## Pedidos al director

- Las páginas de OpenStax llevan un aviso que no permite usar el libro en sistemas de IA generativa sin permiso de OpenStax. El campus ya lo cita en varios temas: que lo decida el dueño.
