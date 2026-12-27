# Fuentes · tramo 2, escritor 1 (autos eléctricos, solar para tu casa, tu casa sin red)

Abiertas y leídas el 2026-12-27.

| # | Dato | Dónde se usa | Fuente | Ubicación | Estado |
|---|---|---|---|---|---|
| 1 | Potencia de arrastre y rodadura, C_dA típico 0,8 m², C_rr 0,01, motores ~90 %, nafta ~25 %, regenerativo ~la mitad | autos, Formal | mackay | cap. A, pp. 254-262 | Leído |
| 2 | Arrastre proporcional a v² | autos, Intuición y práctica | mit-arrastre (MIT 8.01SC, cap. 8) | §8.6, ec. 8.6.1 | Leído (PDF) |
| 3 | −41 % de alcance a −7 °C (ICEV −10 %), hasta 59 % urbano y 39 % ruta a −18 °C, −38 % con bomba de calor | autos | doe-frio | Program Record 2024 | Leído (PDF) |
| 4 | Ioniq 6: 555 km, 77,4 kWh útiles, 86,3 kWh de red | autos | adac-consumo | tabla del test | Leído |
| 5 | 18 de 25 con 50 % o más sobre folleto en autopista a 0 °C | autos | adac-invierno | resumen del test | Leído |
| 6 | Pérdidas: 5-7 % en pared 11/22 kW, 12,7-24,2 % en toma | autos | adac-perdidas | Studie Teil I | Leído |
| 7 | F-150 Lightning: 10 % → 50 % 15:09, → 80 % 32:48, → 100 % 2:07:09; el BMS limita por carga y temperatura | autos | ngp-estacion | §3 y tabla 1, §4 | Leído (PDF) |
| 8 | El frenado regenerativo se limita según carga y temperatura de la batería (manual de un híbrido enchufable) | autos | hyundai-regen | Regenerative braking system limitations | Leído |
| 9 | Niveles de carga: 7,2 kW doméstico (EE.UU.), DC hasta 500 kW | autos | afdc | Charging Equipment | Leído |
| 10 | Turbina de gas 40 %, ciclo combinado 58 % (representativos) | autos, pozo a la rueda | mit-ciclo | §8.7, ec. 8.5 | Leído |
| 11 | La Matanza: junio 93,5, julio 99,4, enero 162,6, año 1583 kWh/kWp; GHI mensual | solar y proyecto | solar-atlas | API | Leído (mismo punto que solar-y-eolica) |
| 12 | Aislado con golpes de arranque de motores; respaldo solo con almacenamiento; grupo electrógeno | solar | sandia-pv | §2.1 a §2.3, fig. 2-4 | Leído (PDF) |
| 13 | Reducción de carga, cuenta mensual, días de reserva, 10 % de pérdida de los paneles | solar | nasa-manual | §4.1.2, §6.2.1, §6.2.2, §7 | Leído (PDF con OCR flojo, de 1981) |
| 14 | DoD 80 %, ida y vuelta 86 % AC-AC (LFP y NMC) | solar y proyecto | pnnl-2022 | §4.1, tablas 4.3 y 4.4 | Leído (PDF) |
| 15 | 45 W de aparatos siempre enchufados = 1,1 kWh/día; consumo de 4 a 2 kWh/día | solar | mackay | cap. 22, pp. 155-156 | Leído |
| 16 | Irradiancia horaria 2023, −34,77, −58,62 | proyecto | power | API horaria | Descargado y corrido |
| 17 | 92 % del gas extraído llega a la central (EE.UU., 2010) | autos, pozo a la rueda | netl-gas | resumen y fig. 4-3 | Leído (PDF) |
| 18 | kW y kWh, tasa C | autos | mit-evt | Energy, C- and E-rates | Leído (PDF) |
| 19 | Factor 5 para heladera a compresor al elegir inversor; arranque hasta 10 veces; vacío < 0,5 A a 12 V | solar y proyecto | samlex-300 (página del fabricante) | §2, tabla 2.1, especificaciones | Leído (PDF) |
| 20 | Vacío < 1,6 A a 12 V en 3000 W | solar | samlex-3000 (página del fabricante) | especificaciones | Leído (PDF) |

## Números propios e inventados
- Del caso (inventados): aviso de 400 km, batería de 60 kWh, 260 km en ruta, corte de 9 h, kit de 3 kW.
- Supuestos declarados: masa 1700 kg, rendimiento batería a rueda 0,85, aire 1,2 y 1,29 kg/m³, consumos auxiliares 0,4 y 2,4 kW, carga 0,87/0,93 y 0,90, red 0,90, refinado del petróleo 0,85, cargas de la casa y 20 W de inversor en vacío. El gas usa el 92 % de NETL.
- Pozo a la rueda (script): 51 kWh turbina, 35 ciclo combinado, 61 naftero; 16 a 42 % menos.
- Solar (script): 2,27 kWh/día, batería 3,04 kWh (6,1 con 2 días), 0,84 kWp en junio; casa entera 13,1 kWh, 18 kWh y 4,9 kWp.
- Tabla de alcance, cuentas de batería y de paneles: calculadas con script.
- Proyecto, comparado con el atlas: julio 2023 (NASA POWER, con el factor mensual del atlas) da 3,07 kWh/kWp·día contra 3,21; enero 5,42 contra 5,25.
- El programa se reconstruyó desde el YAML y dio la misma salida. `--sintetico` también corre.

## No abrieron (se dejaron)
La copia en samlexamerica.com del manual PST-600/1000 (404; se usaron el PST-300 y el PST-3000 del fabricante). fueleconomy.gov (503), avt.inl.gov y vms.taps.anl.gov (403), CAMMESA (503), EIA (403), el artículo de Tomaszewska sobre carga rápida (Elsevier).

## Pedidos al director
- El simulador `solar-bateria` usa una casa fija de 12,6 kWh por día y su rendimiento no baja de 0,5: no puede mostrar junio real ni los esenciales. El texto lo aclara.
