# FUENTES · Energía (letra c: temas 7, 8 y 9)
- Escritor: v2-energia-c · Fecha: 2026-12-24

## almacenamiento-de-energia
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | Wh = V × Ah; capacidad y energía bajan al descargar más rápido; tasa C; DoD y ciclos | Intuición; Formal; t-mah-a-wh, t-tasa-c, t-dod; e-power-bank, e-comparar-banco; q-balde, q-wh-power-bank, q-profundidad | mit-evt | C- and E-rates; Capacity; Energy; Depth of Discharge; Cycle Life |
| 2 | Envejecimiento de calendario y por uso (temperatura, carga, profundidad) | Formal; t-calendario; q-porcentaje-cien | sandia-litio | §3.3 |
| 3 | BMS mide, equilibra, vigila temperatura, desconecta; fuga térmica | Formal; t-bms; e-parejas-almacenar | sandia-litio | §2 (módulos y BMS) y §3.5 |
| 4 | LFP más estable térmicamente; NMC más densidad de energía | Formal; t-lfp-nmc | sandia-litio | §2 y §3.4 |
| 5 | Definición de RTE y pérdidas | Intuición; Formal; t-rte; e-arbitraje | pnnl-2022 | RTE Losses (definiciones) |
| 6 | RTE: LFP/NMC 82,6-86 %; plomo 4 h 73-76 %; PSH 80 %; H2 31-32 % | tabla; q-hidrogeno | pnnl-2022 | Tablas 4.4, 4.6, 4.53 y §4.6.4.2 |
| 7 | 2 400 (LFP) y 1 520 (NMC) ciclos a 80 % DoD | Formal | pnnl-2022 | Tabla 4.3 |
| 8 | Plomo-ácido, ion-litio 3,7 V, celda de combustible | Formal | openstax-quim | §17.5 |
| 9 | Dinorwig: 500 m, 7 millones de m³, 9 GWh, 75 % | Formal | mackay | cap. 26, p. 191 |
| 10 | Red casi sin almacenamiento | Formal | mackay | cap. 26, p. 186 |
| 11 | US$ 1 400 (2010) a menos de 140 (2023) | Formal | iea-baterias | resumen ejecutivo |
| 12 | US$ 385/kWh instalado, 100 MW 4 h LFP, datos 2021 | Formal; q-pack-vs-instalado | pnnl-2022 | resumen ejecutivo |
| 13 | ENERGY_FULL / charge_full | Formal; p-salud-notebook | kernel-bateria | clase power_supply |

Números ilustrativos: notebook (4 h, 2 h 24 min, 50/30 Wh), banco de 85 % de conversión, 100 pesos el kWh, 20 W de router. Simulador: cifras recalculadas replicando `red-electrica/calculo.ts`.
No abiertas: la ficha de Río Grande (no se usó); FAA y NREL respondieron 403 y se reemplazaron por MIT EVT y PNNL.

## instalacion-y-protecciones
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | Interruptor en serie con el vivo; detector de fuga compara ida y vuelta; puesta a tierra | Intuición; Formal; t-diferencial, t-paralelo; q-que-mira-diferencial | openstax-sistemas | §23.8 |
| 2 | Tabla de efectos (1 mA, 10-20 mA, 100-300 mA), 60 Hz, 1 s, hombre adulto; mujeres 60-80 %; piel seca/mojada | Formal; e-vf-termica-descarga; q-no-soltar | openstax-riesgo | §20.6, Tabla 20.3 y nota |
| 3 | Diferencial ≤30 mA en iluminación y tomas hasta 32 A; 300 ms a IΔn y 40 ms a 5×IΔn; prueba mensual; verde-amarillo; TT, 20 A y térmica que no dispara | Formal; t-30ma, t-color-tierra, t-boton, t-tierra; q-boton-prueba, q-tierra-falta | srt-900 | secciones de ECT TT, conductor de protección, diferenciales y Art. 4 |
| 4 | Térmica bimetálica y magnética; curvas B 3-5, C 5-10, D 10-20 | Formal; t-termica, t-dos-mecanismos; q-curva-c | abb-curvas | Understanding trip curves / Trip curve origins |
| 5 | AEA 90364-7-770 ed. 2026; 771 ed. 2006 | Formal "La norma" | aea-770, aea-tienda | ficha y tienda |

Sin confirmar: fecha de entrada en vigencia de la edición 2026 (la ficha solo da fecha de entrega; el índice en PDF respondió 403). El texto de la AEA es pago y no se le atribuye ningún valor (los 30 mA salen de la guía de la SRT). electrical-installation.org respondió 403.
"El diferencial no protege si tocás vivo y neutro a la vez" y "sin tierra el diferencial corta recién con la persona en contacto" son deducciones del principio de funcionamiento.
Ilustrativos: caso (2 500 W, 2 000 W, 16 A), aparatos del numérico.
