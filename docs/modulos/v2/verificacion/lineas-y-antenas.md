# Verificación: Líneas de transmisión y antenas

- **Tema:** `senales-control/lineas-y-antenas`
- **Fecha:** 2026-12-25
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO (3 graves, 4 medios, 5 menores)

**Método.** Bajé de nuevo las fuentes (incluidos los dos PDF de Ellingson) y busqué cada pasaje; no leí ninguna entera. Corrí el programa publicado (salida idéntica). Rehíce ejercicios, trivia y los números de SimSenal `linea` con un programa propio y los comparé con `calculo.ts` y `ModoLinea.tsx` de `contenido-energia` (a65a35f, solo lectura; `calculo.ts` corrido con Node). KaTeX y YAML sin errores. Sin build ni navegador.

## Afirmaciones revisadas

| # | Afirmación | Fuente y ubicación | Resultado | Nota |
|---|---|---|---|---|
| 1 | λ/100 como regla de cable "transparente" | ellingson1 §3.1 | ✅ | pasaje leído ("say λ/100") |
| 2 | Z0, no depende del largo; Z0 = √(L′/C′) | ellingson1 §3.7, §3.9 | ✅ | pasaje buscado |
| 3 | Γ, ROE de 1 a ∞, onda estacionaria, Zin | ellingson1 §3.12 a §3.15 | ✅ | pasaje leído; cuentas recalculadas |
| 4 | Abierto +1, corto −1; sentido del eco | tek-tdr | ✅ | pasaje leído |
| 5 | d = v·t/2 | tek-tdr | ❌ | H7 |
| 6 | v = 78 %; par trenzado | ti-rs485 §5 | ✅ | pasaje leído |
| 7 | 120 Ω en los dos extremos; derivación < tr/10 | ti-rs485 §6 | ✅ la regla | pasaje leído; tabla 6-1: 100 ns → 7 ft. La aplicación al caso: H1 |
| 8 | Cuarto de onda, Z1 = √(Z0·ZL) | ellingson1 §3.19 | ✅ | 100 Ω y 0,49 m recalculados |
| 9 | Fibra por reflexión total | openstax-up3 §1.4 | ✅ | pasaje buscado |
| 10 | 73 Ω, Ae ≈ 0,131 λ², 2,16 dBi | ellingson2 §10.13 | ✅ | pasaje leído; 2,165 dBi |
| 11 | Ganancia y dBi; polarizaciones alineadas; supuestos de Friis | ellingson2 §10.7, §10.14, §9.7 | ✅ | pasaje leído (r ≫ L y r ≫ λ) |
| 12 | L = 32,4 + 20 log f + 20 log d | itu-525 ec. (6) | ✅ | pasaje leído; 80,0 dB y −55,7 dBm |
| 13 | R1 = 550·√…; 60 % | itu-526 §2.1, ec. (3) | ✅ | pasaje leído (el 0,6 aparece en §2.3 y §2.5: ver H12) |
| 14 | "Desconectadas si hay tormenta"; "lejos de cables" | sin cita | ❌ | H3, H5 |
| 15 | Transmitir pide permiso u homologación | ley-27078 arts. 12 y 28 | ⚠️ | H4 |

**Números marcados dudosos.** "10 cm contra 3 m": H1. "Costa medio dB": 10·log10(1/0,889) = 0,51 dB, correcto con el generador adaptado (H9). "En recepción no se quema nada": sin cita (H5).

**Práctica y trivia.** ROE 1,5; 96 %; 113,7 dB (errores 173,7 y 73,0): bien y las tolerancias los separan. p-presupuesto: L = 109,5 dB, margen 20,4 dB, R1 = 9,7 m, 60 % = 5,8 m. El `ordenar` tiene un solo orden. En trivia no encontré segunda respuesta correcta; q-dbm, ver H10.

**Simulador.** Props `z0`, `cargaOhm` y defectos (100 MHz, 1 m, 0,66) coinciden. Carga 100: Γ 0,333, ROE 2,00, 88,89 %, 9,54 dB, λ 1,979 m, 5,05 ns, 99,78 Ω; λ/4 (0,4947 m): 25,00 Ω; con 0,49 m, 25,01 Ω. Carga 50: ROE 1,00, retorno ∞. Mi cuenta y el código coinciden.

**Choques y enlaces.** Arranca bien desde `campos-electromagneticos`; el enlace existe. `<Intuicion>` tiene simuladores y `<Analogia>`. No encontré frases calcadas (comparación leyendo, sin herramienta).

## Hallazgos abiertos

**H1 (grave): el caso se resuelve con la regla equivocada.** "Adaptar". El caso es **un cable que une dos placas** (la línea principal). La regla tr/10 de TI es para **derivaciones** que cuelgan de una línea ya terminada ("the distance between a transceiver and cable trunk"). "10 cm entran, 3 m no" hace creer que un enlace de 3 m no puede andar, cuando anda si está bien terminado (RS-485 llega a cientos de metros). Texto propuesto, desde "Las derivaciones que cuelgan…" hasta "…unos 2,3 m.":

> El cable de 3 m del caso es la línea principal: puede ser largo, siempre que esté terminado. Lo que sí tiene que ser corto son las **derivaciones** que cuelgan de esa línea hasta cada chip: menos de un décimo del tiempo de subida, $L \le \frac{t_r}{10}\,v_f\,c$<Cita f="ti-rs485" loc="§6" />. Con $t_r = 5$ ns y $v_f = 0{,}78$ son unos 12 cm. Un driver más lento, de 100 ns, aguanta derivaciones de unos 2,3 m.

**H2 (grave, riesgo de romper una placa): terminar una salida lógica común.** "Adaptar". "Lo más simple es poner en la punta una resistencia igual a Z0", justo después de un caso de "dos placas". Quien lo arme con un pin de microcontrolador pondrá 50 o 120 Ω a masa: a 5 V son 100 o 42 mA, por encima de lo que da un pin típico (20 a 40 mA; criterio de oficio, no abrí una hoja de datos). Texto propuesto, a continuación de esa frase:

> Eso vale si el que maneja la línea está hecho para esa carga, como un driver RS-485. **No cuelgues 50 o 120 Ω de un pin de microcontrolador**: a 5 V le pedirías de 40 a 100 mA y lo podés romper. Para un pin común se usa un transceptor de línea, o una resistencia **en serie** junto a la salida, y la hoja de datos manda. (Criterio de oficio.)

**H3 (grave, riesgo físico): desconectar "si hay tormenta".** `<Ojo>`. Se lee como "cuando empiece, andá y desenchufá". El Servicio Meteorológico de EE. UU. dice lo contrario (leído en https://www.weather.gov/safety/lightning-indoors): "Do not unplug equipment during a thunderstorm as there is a risk you could be struck". Texto propuesto de la última frase (junto con H5):

> Poné la antena adentro o en un balcón seguro y lejos de cualquier cable eléctrico: la distancia al cable tiene que ser al menos una vez y media el alto de la antena o del caño<Cita f="cpsc-antenas" />. Si se anuncia tormenta, desconectala **antes** de que llegue; con la tormenta encima no la toques ni desenchufes nada<Cita f="nws-rayos" />.

Fuentes nuevas (doc-oficial): `nws-rayos` (la de arriba) y `cpsc-antenas` (CPSC, 2002, leída: https://www.cpsc.gov/Newsroom/News-Releases/2002/National-Electrical-Safety-Month-CPSC-Alerts-Consumers-To-Electrocution-Hazards-From-Overhead-Power-Lines, "at least 1 1/2 times the height of the antenna or pole").

**H4 (medio): los artículos citados no dicen la regla general.** `<Ojo>`. El 12 habla de licenciatarios TIC y el 28, del carácter precario de los permisos; la homologación está en el art. 16. Texto propuesto:

> **Transmitir** pide autorización previa<Cita f="ley-19798" loc="art. 6" /> y, para usar frecuencias, autorización o permiso<Cita f="ley-27078" loc="arts. 12 y 28" />; los equipos que se venden además tienen que estar homologados<Cita f="ley-27078" loc="art. 16" />. Este tema no propone conectar nada que emita.

`ley-19798`: "Ley 19.798 (texto actualizado)", https://www.argentina.gob.ar/normativa/nacional/ley-19798-31922/actualizacion (art. 6 leído; subsiste por el art. 89 de la 27.078).

**H5 (medio): seguridad sin cita.** "Lejos de cables eléctricos / desconectadas si hay tormenta" (texto en H3) y, en "Velocidad y reflexión", "En recepción no se quema nada". Texto propuesto para la segunda: "Si la antena es solo para recibir, lo que rebota es una señal diminuta y no daña nada (criterio de oficio); en transmisión, qué hace el equipo con la onda que vuelve depende de su diseño, y algunos se protegen bajando la potencia (criterio de oficio)."

**H6 (medio): falta el factor de acortamiento.** "Antenas" y `p-dipolo-fm`. Un dipolo de exactamente λ/2 presenta unos 73 + j42 Ω (ellingson2, leído); para que quede resonante se corta algo más corto, alrededor de 0,95 (criterio de oficio). Quien lo arme cortará 1,53 m. Texto propuesto, después de "λ/2 ≈ 1,53 m":

> En la práctica se corta un poco más corto, cerca del 95 % (unos 1,45 m en total, 73 cm por brazo), porque el extremo del alambre agrega capacidad y la resonancia cae antes (criterio de oficio). Para recibir FM, unos centímetros no se notan.

**H7 (medio): la fórmula de distancia no está en la fuente citada.** "Encontrar la falla" y tarjeta `t-tdr`. Busqué en la nota de Tektronix "distance", "velocity" y "twice": muestra el eco en el tiempo y menciona que algunos instrumentos calculan la distancia, pero no da d = v·t/2. Texto propuesto: "El tiempo del eco dice **dónde** está el problema: la señal fue y volvió, así que $d = v\,t/2$ (cinemática, no hace falta fuente), y el signo y tamaño, **qué** es: …<Cita f="tek-tdr" />". Si el contrato exige fuente en la tarjeta, buscar una que la escriba.

**H8 (menor): la consigna no nombra el botón.** Texto propuesto: "Cambiá la carga hasta que toda la potencia llegue. ¿Cuánto vale? Después probá la punta abierta. Con la punta cerrada en 100 Ω, apretá «Poner el largo en λ/4»: ¿qué impedancia ve el generador?"

**H9 (menor): "medio decibel" sin su condición.** Agregar: "(con un generador de 50 Ω, que absorbe lo que vuelve)".

**H10 (menor): q-dbm.** Dos fuentes independientes no se pueden "combinar sin pérdidas" con un combinador pasivo (criterio de oficio): con uno común sale 10 dBm, una de las opciones. Texto propuesto de `pregunta`: "Dos señales independientes llegan a la vez, cada una con 10 dBm. ¿Qué potencia suman entre las dos?"

**H11 (menor): práctica.** `e-parejas-medios` cita `ellingson1`, que no cubre par trenzado ni fibra: poner `ti-rs485` (y `openstax-up3` en la explicación). En `e-orden-tdr`, primer paso: "Desconectás los equipos de las dos puntas y comprobás que el cable de datos no tenga tensión."

**H12 (menor): ubicación del 60 %.** El "0,6" está en §2.3 y §2.5 de P.526-14, no en §2.1. Cambiar `loc` a "§2.3 y §2.5" y la `ubicacion` de la fuente.

**Estado del tema: OBSERVADO** (12 abiertos).

## Respuesta del autor

Aplicados los 12, con dos diferencias en H3 y H5.

- **H1:** aplicado. **H2:** aplicado, con la cuenta (100 y 42 mA contra 40 mA de máximo absoluto, hoja del ATmega328P, abierta). Aclaro además que con resistencia en serie hay un pulso de 50 mA en líneas de 50 Ω: ahí va un driver.
- **H3 y H5:** la nota de la CPSC me devolvió 403, así que no la cito. Usé Universal Radio, "Antenna Safety Tips" (abierta): el doble de la suma de antena y mástil, que es más exigente que 1,5 veces. Tormenta: NWS (abierta); sumé puesta a tierra y descargador para antena exterior fija.
- **H4:** aplicado (19.798 art. 6; 27.078 arts. 12, 16 y 28).
- **H6 a H12:** aplicados. En H7 quité también la fuente de la tarjeta `t-tdr`. En H12, `loc` es "§2.3 y §2.5".
- Props validadas contra el `propsSimSenal` real; la consigna nombra «Poner el largo en λ/4».

## Cierre de ronda 2

Leído sobre el tema actual (commit b7e88af).

| # | Estado | Cómo se comprobó |
|---|---|---|
| H1 | Cerrado | La línea principal puede ser larga si está terminada; el límite tr/10 queda solo para derivaciones (11,7 cm con 5 ns; 2,34 m con 100 ns). |
| H2 | Cerrado | 100 mA y 41,7 mA contra 40 mA de máximo absoluto (hoja del ATmega328P, tabla 28.1, leída). Con resistencia en serie, 5/(2·Z0) = 20,8 y 50 mA; los 5 V están dichos en el párrafo que abre la cuenta, y 50 Ω se manda a driver. |
| H3 | Cerrado | «No desenchufes con la tormenta encima» coincide con NWS. Ver N2 por el «antes». |
| H4 | Cerrado | 19.798 art. 6; 27.078 arts. 12, 16 (homologación de lo que se comercializa, leído) y 28. |
| H5 | Cerrado en el texto; fuente en N1 | La frase de recepción está marcada como oficio; la distancia tiene cita. |
| H6 | Cerrado | 95 % de 1,53 m = 1,45 m, 73 cm por brazo, marcado como oficio. |
| H7 | Cerrado | «(cinemática)»; la tarjeta sin fuente es válida (el esquema la admite opcional). |
| H8 a H12 | Cerrados | Botón existente en `ModoLinea.tsx`; generador de 50 Ω dicho; `q-dbm` reescrita (13 dBm); fuentes de `e-parejas-medios` y paso sin tensión en `e-orden-tdr`; §2.3 y §2.5. |

Qué pudo romper: programa sin cambios y con la misma salida; 48 fórmulas y YAML pasan; sin fuentes sin declarar; 6 de trivia, 6 ejercicios, 3 problemas. No corrí build ni vi el simulador en pantalla.

### Nuevos, abiertos

**N1 (medio): la distancia a los cables y la puesta a tierra citan a un comercio.** Universal Radio vende equipos; no es libro, doc oficial ni curso (regla del CLAUDE.md), aunque figure como `doc-oficial`. La cifra es prudente y el texto del comercio dice eso, pero hay fuente oficial que se abre: la CPSC (HTTP 200 desde acá, pasaje leído; el 403 del autor no se repitió): «Keep the distance from an antenna or pole to the power line at least 11/2 times the height of the antenna or pole» y «Properly ground all masts in accordance with electrical codes». La ARRL, en su página de seguridad eléctrica, avisa del riesgo sin dar cifra; para OSHA no encontré una distancia para antenas de aficionado (solo búsqueda).

Actual:

> **Cables eléctricos:** poné la antena adentro o en un balcón seguro. Lejos de los tendidos quiere decir, como mínimo, el doble de la suma del largo de la antena y el del mástil, y nunca donde pueda caer sobre un cable<Cita f="universal-antenas" />.

Nuevo:

> **Cables eléctricos:** poné la antena adentro o en un balcón seguro, y lejos de los tendidos. La comisión de seguridad de productos de Estados Unidos pide como mínimo una vez y media la altura de la antena o del mástil<Cita f="cpsc-antenas" />. Con margen, tomá el doble de la suma del largo de la antena y el del mástil, y nunca la pongas donde pueda caer sobre un cable (criterio de oficio).

Actual:

> Una antena exterior fija lleva además puesta a tierra y descargador<Cita f="universal-antenas" />: que la instale alguien que sepa.

Nuevo:

> Una antena exterior fija lleva además puesta a tierra según la norma eléctrica<Cita f="cpsc-antenas" /> y descargador (criterio de oficio): que la instale alguien que sepa.

En las fuentes, reemplazar `universal-antenas` por:

```yaml
  - id: cpsc-antenas
    tipo: doc-oficial
    autor: "U.S. Consumer Product Safety Commission"
    titulo: "CPSC Alerts Consumers to Electrocution Hazards from Overhead Power Lines"
    edicion: "2002"
    url: https://www.cpsc.gov/Newsroom/News-Releases/2002/National-Electrical-Safety-Month-CPSC-Alerts-Consumers-To-Electrocution-Hazards-From-Overhead-Power-Lines
```

**N2 (menor): NWS no dice que se desconecte antes.** La página dice no desenchufar durante la tormenta y no tocar equipos ni cables; el «antes» es razonable pero no está en la cita.

Actual:

> **Tormenta:** si se anuncia una, desconectá la antena **antes** de que llegue.

Nuevo:

> **Tormenta:** si se anuncia una, desconectá la antena **antes** de que llegue (criterio de oficio).

**Estado del tema: OBSERVADO · 2 abiertos**

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
