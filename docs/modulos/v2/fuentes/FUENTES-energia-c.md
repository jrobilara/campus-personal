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
| 14 | Fuego en batería de litio: salir, llamar, no apagarla | Ojo | ny-dhses | página |
| 15 | No van a la basura ni al reciclado común | Ojo | epa-litio | página |

Oficio: el silbido como aviso y no respirar el humo.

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
| 6 | Ante una descarga: no tocar, cortar si es posible, emergencias, atención médica; agua y llave general; matriculado antes de reponer | Formal | cdc-electricidad | página completa |
| 7 | Manos secas; no sumar consumos altos en un adaptador | Formal | enre-consejos | consejos |
| 8 | No usar agua en fuego eléctrico | Formal | sinae-incendios | página |
| 10 | 911 (central de emergencias) y 107 (SAME: Ciudad de Buenos Aires y localidades de la provincia) | Ojo de emergencia | ar-emergencias | lista de números |
| 9 | A 1,13 In no dispara y a 1,45 In dispara dentro de 1 h | Intuición | se-60898 | FAQ FA369327 |

Oficio: horno, pava y estufas directo a la pared; llamar a la distribuidora si no se llega a la llave. La página oficial de electrocución de argentina.gob.ar respondió 403 y no se usó.
Sin confirmar: fecha de entrada en vigencia de la edición 2026 (la ficha solo da fecha de entrega; el índice en PDF respondió 403). El texto de la AEA es pago y no se le atribuye ningún valor (los 30 mA salen de la guía de la SRT). electrical-installation.org respondió 403.
"El diferencial no protege si tocás vivo y neutro a la vez" y "sin tierra el diferencial corta recién con la persona en contacto" son deducciones del principio de funcionamiento.
Ilustrativos: caso (2 500 W, 2 000 W, 16 A), aparatos del numérico.

## energia-centro-de-datos
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | Camino de la energía; UPS: transferencia, almacenamiento, acondicionamiento; grupo 10-15 s; doble conversión, hasta 15 % de pérdida, 96-98 % | Intuición; Formal; t-camino, t-grupo-segundos, t-doble-conversion; e-orden-corte; q-hueco-grupo | barroso | §4.2 y §4.2.1 |
| 2 | N+1, 2N, entradas A/B; tiers y disponibilidad; más del 70 % error humano | Formal; t-2n; e-tablero-compartido | barroso | §4.1.1 y §4.2.2 |
| 3 | PUE, sus límites, 1,12 y 1,06 | Formula; t-pue, t-pue-poca-carga; e-pue; q-pue-total | barroso | §5.1.1 y §5.1.2 |
| 4 | PUE promedio EE.UU. 1,55 (2018) a 1,45 (2024), modelado; ocioso 20 % (IA) y piso de 30 % (convencional); IA de 8 GPU pasa 4 kW hacia 2026 (proyección) | Formal; t-ocioso | lbnl-2025 | §3.5 y 3.6, §3.4.2, Figura 8 |
| 5 | 485 TWh (2025) y 950 TWh (2030) | Formal | iea-2026 | resumen ejecutivo |
| 6 | Máximos en W y VA | Formal; t-va-w; q-sobrecarga-ups; p-inventario-ups | watts-va | White Paper 26 |
| 7 | VFD, VI, VFI; versión 2.0 vigente desde 2019 | Formal | energystar-ups | §1 y fecha de vigencia |
| 8 | Plomo-ácido a flote en UPS: unos 5 años a 25 °C | Formal | pnnl-ups | §4.2.4.1 |
| 9 | Menos capacidad a más corriente | Formal | mit-evt | Capacity |
| 10 | NUT: apagado con OB LB, secundarias antes; prueba | Formal; caso; p-ensayo-nut | nut | Configuration notes |
| 11 | 1 BTU/h = 0,2930711 W | Formal; t-btu; e-btu | nist-811 | B.9 |
| 12 | Pasillos, placas frías | Formal | barroso | §4.5.1 y §4.5.6 |
| 13 | UPS alimenta solo IT en el caso estudiado; 30 °C en 5 minutos al fallar la refrigeración | Formal | energystar-sala, ashrae-tc99 | "Utility Shut-down Flow"; apartado de fallas de HVAC |
| 14 | Orden de arranque: base, capa intermedia, web | Formal | microsoft-asr | Model apps |

Oficio (sin fuente): el orden de apagado inverso al de arranque. Retiradas por no leerse en copia publicable: 36 %, 10,2 kW, 750 W a 1 kW y 0,34 kg/kWh (la copia de LBNL 2024 que había leído estaba marcada como embargada).

Cuentas propias: disponibilidad en serie (0,999^5 = 99,50 %) y en paralelo; q-disponibilidad-serie es aritmética. Ilustrativos: 8 kW, 12 kW, 400 W, US$ 0,10, UPS 1 500 VA/900 W, los 14 y 6 minutos del caso. La secuencia "primeros segundos" y "vuelve la red" es descripción general, sin cita.
La copia UCLA del white paper de Schneider es una **copia**, no el original; se usó porque se.com y apc.com respondieron 404/403; eaton.com respondió 403. El sitio de Springer (503) y OAPEN no abrieron: Barroso se leyó de la copia de la Universidad de Wisconsin.
