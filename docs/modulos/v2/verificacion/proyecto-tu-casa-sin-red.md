# Verificación: Tu casa sin red: una simulación hora por hora

- **Proyecto:** `proyectos/tu-casa-sin-red`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Armé `casa.py` extrayendo por script los bloques de los pasos, en orden (122 líneas), y lo corrí con `--sintetico` y con la descarga real de NASA POWER 2023. Comparé la salida con la publicada con `diff`. Importé sus funciones para probar variantes (consumo del inversor, prioridad de la casa sobre el auto). No probé otro año ni otro lugar, ni Windows.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | El programa se arma desde los pasos y corre | pasos | | ✅ sin errores, también `--sintetico` | |
| 2 | Salida publicada (`s-correr` y `s-resto`) | NASA POWER 2023 | | ✅ idéntica, salvo una línea en blanco | |
| 3 | 8760 h, 1,78 kWh/día, julio 3,07, enero 5,42 | script | | ✅ | atlas 3,21 y 5,25 |
| 4 | 2 kWh duran unas 20 h: cubre 12 h y no 24 h | script | | ✅ 20,0 h | cambia con el inversor: H1 |
| 5 | Sentido físico: más batería o panel nunca empeora; el auto vacía la batería | script | | ✅ | |
| 6 | DoD 0,8 y 0,93 por sentido | pnnl | tablas 4.3 y 4.4 | ✅ pasaje leído | |
| 7 | Simulación de cortes hora por hora | manual (NASA) | §6.2.1, §7 | la fuente describe otro método | H4 |
| 8 | Seguridad: medidor comercial, sin tablero, sin conectar a la casa | lectura | | ✅ con reparo | H7 |
| 9 | Costo 0 USD, medidor opcional; 5 a 8 h; `mediano` | | | ✅ coherente | horas no medidas |
| 10 | «Está listo cuando» comprobable | lectura | | parcial | H2 |

## Hallazgos de la primera vuelta (historia; su estado está abajo)

**H1 (grave): la casa simulada no tiene el consumo propio del inversor, y la conclusión cambia.** Con 0,02 kW más en cada hora (fuente y supuesto: H1 del informe de `solar-para-tu-casa`): 2,26 kWh/día en vez de 1,78; **3 kWh sin paneles pasan de aguantar el 100 % de los cortes de 24 h al 0 %**; 1 kWp con 2 kWh sin red pasa de 190 a 614 h sin luz; 1 kWh sin paneles, de 37,5 % a 0 % en cortes de 12 h. Es justo el número que la persona lleva al instalador. Corrección en `consumo()`: `inversor = 0.02  # kW encendido, sin nada enchufado: poné el dato del tuyo` y `total = heladera + router + luces + equipos + inversor`; volver a publicar las dos salidas, el `s-control` (2,26 kWh/día, unas 16 h) y la frase de la columna de 2 kWh.

**H2 (medio): los pasos no llegan a los kW ni al pico.** `s-conclusion` y «está listo cuando» piden «el pico del inversor» y «en kWh, kWp y kW», y ningún paso calcula potencia simultánea ni arranque (la heladera entra como 1 kWh repartido en 24 h). Corrección, paso nuevo antes de `s-conclusion`: «Sumá los W de todo lo que puede estar prendido junto; para la heladera a compresor contá 5 veces sus W de funcionamiento (tabla 2.1 del manual Samlex) y anotá los kW continuos que vas a pedir y el pico».

**H3 (menor): «horas sin luz» con el auto** cuenta también las horas en que solo faltó para cargar el auto (4 kWp y 20 kWh: 84 h; dando prioridad a la casa, 74). Cambiar el título por «horas en las que no alcanzó (casa o auto)».

**H4 (menor): `s-cortes` cita el manual de NASA** para un método que no está ahí (el manual calcula por mes y con probabilidad de falta). Sacar `fuente: manual` de ese paso o decir en el detalle que el método es propio.

**H5 (menor): «las tres tablas»** (`s-main-2` y «está listo cuando») y el programa imprime cuatro. Decir «las cuatro tablas».

**H6 (menor): `s-tuyo` no dice de dónde sacar las dos listas** de otro punto. Agregar: «abrí `https://api.globalsolaratlas.info/data/lta?loc=LAT,LON` y copiá de `monthly` las listas `PVOUT_csi` (es `ATLAS_PV`) y `GHI`».

**H7 (menor): seguridad.** «No conectes… a la instalación de tu casa» deja la puerta abierta a armar un banco propio. Cambiar por: «no conectes ni armes paneles, baterías ni inversores a partir de esto: es para decidir qué pedir».

## Segunda vuelta (2026-12-27): control de `4ca57de`

Leí el diff completo del tema, la práctica, el proyecto y `FUENTES-tramo2-1.md`, también lo que cambió sin pedido. Sin builds ni app. Las filas de la tabla de arriba describen la primera versión.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 inversor | cerrado | Armé otra vez `casa.py` desde los pasos y lo corrí con la descarga real de 2023: las cuatro tablas son idénticas a las publicadas (`diff` sin líneas en blanco); `--sintetico` corre. `s-resto` y `s-control` coinciden con la salida (16 h: 15,8) |
| H2 kW y pico | cerrado, con resto en N1 | Paso `s-potencia` con fuente `samlex` |
| H3 «horas sin luz» | cerrado | Título nuevo en programa y salida |
| H4 cita NASA | cerrado | Sin `fuente`, «método propio»; no queda referencia a `manual` |
| H5 cuatro tablas | cerrado | Título y «está listo cuando» |
| H6 listas del atlas | cerrado | La respuesta de la API que bajé tiene `monthly` con `PVOUT_csi` y `GHI` |
| H7 seguridad | cerrado, con resto en N2 | Texto nuevo |

Ninguna fuente es OpenStax.

## Hallazgos nuevos

**N1 (menor): `s-potencia` pide «el pico» y no dice cómo sacarlo.** Explica los continuos (con la heladera a 5 veces) y menciona que el arranque puede llegar a 10. Agregar: «Para el pico, tomá el peor caso: 10 veces los W de la heladera más todo lo demás que esté prendido». (Mi corrección de H2 tampoco lo decía.)

**N2 (menor): la primera frase de seguridad repite.** «Es una simulación para decidir: … a partir de esto: es para decidir qué pedir.» Corrección: «Es una simulación para decidir qué pedir: no conectes ni armes paneles, baterías ni inversores a partir de esto.»

## Cierre (2026-12-27): `ee2d7f2`

Leí el diff: N1 y N2 cerrados, con los textos propuestos. El YAML se lee bien y el programa no cambió.

Estado del tema: APROBADO · 0 abiertos
