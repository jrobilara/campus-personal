# Verificación: Energía solar y eólica

- **Tema:** `energia/solar-y-eolica`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO

**Método.** PDF (Sandia, IREC, ECE 333, CAMMESA): guardados por WebFetch y leídos con `pdftotext`. Web (PVEducation, InfoLEG, atlas): citas cortas o datos devueltos por WebFetch. Números recalculados con script. Sin build ni pantalla. Texto copiado: sin comparación sistemática.

## Afirmaciones revisadas
| # | Afirmación | Fuente / ubicación | Lectura | Res. | Nota |
|---|---|---|---|---|---|
| 1 | 1000 W/m², 25 °C, AM1,5 | pveducation, Module Measurement | fragmento | ✅ | |
| 2 | Horas solares pico | pveducation, Average Solar Radiation | fragmento | ✅ | El `loc` dice "Peak sun hours": es un concepto dentro de esa página |
| 3 | −0,4 a −0,5 %/°C; 3,37 kW | Effect of Temperature | fragmento; script | ✅ | |
| 4 | Curva I-V, MPP | IV Curve | fragmento | ✅ | |
| 5 | Media celda tapada → módulo a la mitad; bypass | Shading | fragmento | ✅ | |
| 6 | MPPT, en fase con la red | sandia §2.1 | pasaje leído | ✅ | Sin almacenamiento no alimenta en un corte ✓ |
| 7 | Anti-isla; grupo mal enchufado puede matar al operario | irec cap. 3 | pasaje leído | ✅ | La llave de transferencia va sin cita; es correcta (oficio). Ver H4 |
| 8 | P ∝ v³; Betz 59,3 %; real < 50 % | ece333 clase 6 | pasaje leído | ✅ | |
| 9 | No sirve el cubo de la media; Rayleigh | ece333 clase 7 | fragmento | ✅ | 896 / 512, 43 %, 1,75 y 6/π ✓ por script |
| 10 | 1583; julio 99,4; enero 162,6; 12,8 y 21 kWh/día | solar-atlas | datos de la API; script | ✅ | "Datos 1.7": no verificado |
| 11 | Balance neto, autorización, adhesión | ley-27424 arts. 3, 8, 12, 40 | fragmento | ⚠️ | Ver H1, H2 |
| 12 | Eólica 18 632, solar 5 106 GWh | cammesa-2025 | pasaje leído | ✅ | FP 47 / 27 % "aproximado" ✓; apoyado en se-trim, que este tema no lista |
| 13 | 800 W → 600 W; 2,46 / 1,46 / 1,11 / 19,7 MW | cálculo | script | ✅ | |
| 14 | Ejercicios (9,6 kWh; 1,39 MW; errores comunes; ordenar; emparejar; folleto) y 6 trivias | — | resueltos, script | ✅ | Ninguna opción incorrecta defendible |
| 15 | Simulador solar-bateria | CONTRATO-V2 §9 | contrato | ✅ | Pendiente ver en pantalla. Ver H3 |

## Hallazgos abiertos
**H1 (medio): "Las provincias tienen que adherir".** `tema.mdx`, ley 27.424. El art. 40 dice "Invítase a las provincias y a la Ciudad Autónoma de Buenos Aires a adherir". Se lee como obligación. Corrección: "La ley invita a las provincias a adherir".

**H2 (medio): el balance neto parece un cambio 1 a 1.** "Se compensa en la factura lo que tomás con lo que entregás". El art. 12 valoriza lo inyectado a una tarifa de inyección referida al precio estacional mayorista, distinta de la que pagás por consumir. Quien calcule el repago creyendo 1 a 1 se equivoca. Corrección: decirlo en una línea.

**H3 (medio): tener batería no garantiza luz en un corte.** El "Ojo" dice "sin batería no te da luz", y el simulador habla de "autonomía" (autoconsumo). Falta aclarar que para tener respaldo hace falta además un inversor con modo isla/respaldo y la desconexión de la red (de oficio; Sandia §2 distingue el circuito de cargas críticas).

**H4 (menor): avisos incompletos.** Los dos avisos (grupo electrógeno, cables de paneles) son correctos. Sumaría: no desenchufar conectores de paneles con el sistema generando (arco de continua) y que el grupo nunca va en lugar cerrado (monóxido). De oficio.

**Estado del tema: OBSERVADO · 4 abiertos**

## Cierre de ronda 2 (2026-12-24, `git show aa174fe`)

Solo lo cambiado. Sandia §2.2: pasaje leído con `pdftotext`. CPSC y art. 12 a: citas cortas de WebFetch.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO | "La ley invita a las provincias y a la Ciudad de Buenos Aires" |
| H2 | CERRADO | Dice "No es un kWh por otro". Art. 12 a: tarifa acorde al precio estacional. La tarjeta `t-balance-neto` tampoco sugiere 1 a 1 |
| H3 | CERRADO | Sandia §2.2: con almacenamiento se pueden alimentar cargas críticas en un corte. "Inversor para funcionar aislado" es redacción propia, rotulada en FUENTES |
| H4 | CERRADO | CPSC: gas sin color ni olor, nunca adentro ni en garaje. El arco va sin cita, es correcto y figura en FUENTES como de oficio |

**H5 (menor): el frontmatter de `sandia-pv` quedó viejo.** El texto ya cita §2.2. En `tema.mdx`, reemplazar la línea `ubicacion` de esa fuente por:

> `ubicacion: "§2.1 (conectado a red sin almacenamiento) y §2.2 (con almacenamiento)"`

**Estado del tema: OBSERVADO · 1 abierto**

## Cierre final (2026-12-24, director)
Aplicada la corrección exacta de la ronda 2. Sin otros cambios.

Estado del tema: APROBADO · 0 abiertos
