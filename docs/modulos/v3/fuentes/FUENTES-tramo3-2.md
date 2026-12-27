# Fuentes · tramo 3 · escritor 2 (consultadas el 2026-12-27)

| Fuente | Dónde se leyó | Para qué | Usada en |
|---|---|---|---|
| Hyndman y Athanasopoulos, *Forecasting: Principles and Practice*, 3.ª ed. web | otexts.com/fpp3: §1.1, §5.2, §5.5, §5.8, §5.9, §5.10 | referencia tonta, intervalos, cobertura, horizonte, Winkler | `pronosticar-con-margen`, `clima-y-demanda` |
| Green y Armstrong, "Simple versus complex forecasting", J. Business Research 68, 2015 | PDF del Working Paper 224 de los autores | la complejidad no mejoró la exactitud en lo revisado | `pronosticar-con-margen` |
| Blázquez-García y otros, ACM Computing Surveys 54(3), 2021 | arxiv.org/abs/2002.04236, §2 (volumen y número, en Crossref) | punto, tramo, local y global | `detectar-lo-raro` |
| Leys y otros, J. Exp. Soc. Psych. 49(4), 764-766, 2013 | PDF del repositorio de la ULB | media y desvío contra mediana y MAD | `detectar-lo-raro` |
| NIST/SEMATECH e-Handbook §1.3.5.17 | itl.nist.gov, eda35h | z, techo de z, z modificado 3,5, no borrar sin más | `detectar-lo-raro`, `termometro-con-registro` |
| NIST §6.3.2 y §6.3.2.2 | itl.nist.gov, pmc32 y pmc322 | rango móvil, WECO, 371 y 91,75 puntos | `detectar-lo-raro` |

No abrió: Chandola y otros, "Anomaly detection: a survey" (el repositorio respondió 403; se usó Blázquez-García).

## Números inventados y cómo se calcularon
- Consumo de luz: 48 meses inventados, escritos en el código del tema. El salto del año 5 es una continuación aparte, publicada en el tema: mismo generador (nivel, estación, ruido del 7 %, semilla 99) más 60 kWh.
- Agua (el generador está publicado en el tema): 30 días por hora generados con semilla 3; duchas y lavarropas al azar, pérdida de 12 L/h desde el día 21.
- Simuladores: lecturas calculadas con `series.ts` y `datasets.ts` del repo.
- `clima-y-demanda`: `margen.py` corrido sobre el `clima.py` publicado con datos inventados (semillas 1, 2 y 3). No se bajó la planilla de CAMMESA.
- `termometro-con-registro`: `raros.py` corrido sobre un `datos.csv` inventado; no se probó con la placa.
