# Verificación: Modulación: mandar información por el aire o por un cable

- **Tema:** `senales-control/modulacion-y-comunicaciones`
- **Fecha:** 2026-12-25
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO (0 graves, 3 medios, 2 menores)

**Método.** Bajé de nuevo las fuentes (PDF con `pdftotext`, páginas como texto) y busqué en cada una el pasaje; no leí ninguna entera salvo donde lo dice la fila. Corrí el programa publicado (salida idéntica). Rehíce ejercicios, trivia y los números de SimSenal `modulacion` con un programa propio (Bessel por integral) y los comparé con `calculo.ts` y `ModoModulacion.tsx` de `contenido-energia` (commit a65a35f, solo lectura; `calculo.ts` corrido con Node). Fórmulas con KaTeX y YAML parseado: sin errores, sin ids de fuente sin declarar. Sin build ni navegador: el simulador no lo vi dibujado.

## Afirmaciones revisadas

| # | Afirmación | Fuente y ubicación | Resultado | Nota |
|---|---|---|---|---|
| 1 | Antena ≈ λ/4; compartir el medio; tabla 60 km / 300 m / 3 m | mit-602 §14.1 | ✅ | pasaje leído; tabla recalculada |
| 2 | La FM rechaza ruido de amplitud; limitador; efecto captura | montana-fm, "AM vs FM" | ✅ | pasaje leído |
| 3 | AM: índice, envolvente, sobremodulación, m²/(2+m²), 11,1 % y 33,3 % | pauly L6 | ✅ | pasaje leído; la fórmula con tono es deducción y da bien |
| 4 | Superheterodino | pauly L6; mit-602 §14.2 | ✅ | pasaje leído |
| 5 | FM de ancho infinito; regla de Carson; se queda corta para β 1 a 20 | pauly L9; sfu-carson | ✅ | pasaje leído ("1 ≤ β ≤ 20 … under-estimation") |
| 6 | J₀ es la portadora; J₀ = 0 en β ≈ 2,405 | sfu-carson | ✅ | pasaje leído; cero recalculado |
| 7 | 75 kHz = 100 % (norma de EE. UU.) | cfr § 73.1570 (b)(2) | ✅ | pasaje leído |
| 8 | ASK, FSK, PSK, QAM; log₂M; 16QAM contra QPSK | pysdr-dig | ✅ | pasaje leído |
| 9 | 1000BASE-T: 8 ns, 2 bits, "cada par que los lleve" | pysdr-dig | ⚠️ | H1 |
| 10 | Código Gray | pauly L17 | ✅ | pasaje leído |
| 11 | BPSK: pe = Q(√(2Eb/N0)); 0,07865 / 0,01250 / 0,00077 | johnson-ber §6.17 | ✅ | pasaje leído: da Q(√(2α²Eb/N0)); la forma con erfc es identidad conocida (oficio). La página define Q con un 1/2π mal escrito (es 1/√(2π)); el tema no lo copia |
| 12 | FDM, TDMA, CDMA sincronizado | mit-602 cap. 15 y §15.3; pauly L19 | ✅ | pasaje leído |
| 13 | OFDM; 802.11a: 20 MHz, 64, 48, 64QAM, 3/4, 54 Mbit/s | pauly L10 | ⚠️ | pasaje leído; H4 (los 4 µs no figuran) |
| 14 | Repetición ×3, tasa 1/3, distancia mínima; Hamming(7,4) | mit-602 §5.2, §5.3; pysdr-cod | ✅ | pasaje buscado; 0,0298 % recalculado |
| 15 | Transmitir pide autorización | ley-27078 arts. 12 y 28 | ⚠️ | H3 |
| 16 | WiFi y control remoto "sin trámite", bandas "reservadas"; "en casi todos los países" | sin cita | ❌ | H2 |

**Práctica y trivia.** e-carson 120, e-bits 14 400, e-indice-am 0,5: bien, y las tolerancias no aceptan los errores típicos. El `ordenar` tiene un solo orden y los `emparejar` una sola pareja. No encontré segunda respuesta defendible en las 7 de trivia. p-repeticion (≈0,0003), p-am-python y p-ber son coherentes.

**Simulador.** Props `tipo`, `indice`, `portadoraKhz`, `moduladoraKhz` coinciden con `propsSimSenal`. AM 0,5: 10 kHz, lateral 0,250, 11,11 %, no; AM 1,5: sí. FM β = 2: 30 kHz, 10 kHz, J₀ 0,2239, J₁ 0,5767; β = 2,4048: J₀ 0,0000. Mi cuenta y el código coinciden. La consigna se puede contestar; ver H5.

**Choques y enlaces.** Coherente con `senales-frecuencia-ruido` y `radio-satelites-y-gps`. El enlace a radio existe en `main` y `publica/proyectos-finales`, pero no en esta rama: entra bien solo al integrar. No encontré frases calcadas (las fuentes están en inglés; comparé leyendo, sin herramienta).

## Hallazgos abiertos

**H1 (medio): Ethernet queda a medias y confunde.** `tema.mdx`, "Símbolos y bits". Los 8 ns y 2 bits de datos por par están bien, pero 1000BASE-T usa los **cuatro pares a la vez y en los dos sentidos**, con **5 niveles** (PAM-5), no 4. PySDR dice "4-level": está simplificado. "En cada par de hilos que los lleve" sugiere que puede ser uno solo. Fuente leída: IEEE 802.3ab, presentación de noviembre de 1997, https://www.ieee802.org/3/ab/public/nov97/geoff1.pdf ("PAM 5 coding on each pair", "One byte per BAUD over four pair", "Full-duplex on each pair"). Texto propuesto:

> Con 1000 baudios y 16 símbolos salen 4000 bit/s. Ejemplo real: en Ethernet 1000BASE-T un símbolo dura 8 ns (125 millones por segundo) y lleva 2 bits de datos en cada par: 250 Mbit/s. Usa los cuatro pares a la vez, en los dos sentidos, y así llega a 1000 Mbit/s. Cada par maneja 5 niveles de tensión: el que sobra sirve para corregir errores<Cita f="ieee-8023ab" />.

**H2 (medio): afirmaciones legales sin cita.** `<Ojo>` "Recibir sí, transmitir con permiso". "Lo que no necesita trámite propio … usa bandas y potencias reservadas" y "en casi todos los países hay reglas parecidas" no tienen fuente; además las bandas de WiFi son de uso compartido, no reservadas (no abrí la resolución de ENACOM: no la cito). Texto propuesto, desde "y en casi todos":

> Que un equipo comprado, como el router WiFi, no te pida ningún trámite no significa que puedas emitir lo que quieras. No armes ni modifiques un transmisor sin averiguar antes en ENACOM en qué banda, con qué potencia y con qué permiso.

**H3 (medio): los artículos citados no dicen la regla general.** Mismo `<Ojo>`. El art. 12 de la ley 27.078 habla de los licenciatarios de servicios TIC y el art. 28, del carácter precario de los permisos. La regla general está en la ley 19.798, art. 6 (leído): "Se requerirá autorización previa para la instalación y utilización de medios o sistemas de telecomunicaciones, salvo los alámbricos que estén destinados al uso dentro de los bienes del dominio privado", y la 27.078, art. 89, la mantiene en lo que no se oponga. Texto propuesto:

> **Transmitir** es otra cosa: en Argentina, instalar y usar un sistema de telecomunicaciones que no sea por cable dentro de tu propiedad pide autorización previa<Cita f="ley-19798" loc="art. 6" />, y el uso de frecuencias, autorización o permiso<Cita f="ley-27078" loc="arts. 12 y 28" />.

Fuente nueva `ley-19798` (doc-oficial, "Ley 19.798, Nacional de Telecomunicaciones (texto actualizado)", https://www.argentina.gob.ar/normativa/nacional/ley-19798-31922/actualizacion).

**H4 (menor): los 4 µs no están en la lámina.** "Compartir el medio". La L10 da 20 MHz, 64 subportadoras y prefijo de 16; no escribe 312,5 kHz ni 4 µs. Texto propuesto, en lugar de "un símbolo de 4 µs (incluido su prefijo de guarda)": "un símbolo de 80 muestras a 20 MHz (64 más 16 de prefijo de guarda), o sea 4 µs,".

**H5 (menor): la consigna no nombra el botón.** El simulador tiene "Ir al primer cero de J₀". Texto propuesto de `consigna`: "Con AM, subí el índice de 0,5 a 1,5 y mirá cuándo se rompe el dibujo. Después pasá a FM, buscá cerca de 2,4 dónde desaparece la portadora y comprobalo con el botón «Ir al primer cero de J₀»."

**Estado del tema: OBSERVADO** (5 abiertos).

## Respuesta del autor

Aplicados los 5. Abrí la presentación 802.3ab (PAM de 5 niveles, cuatro pares) y el art. 6 de la ley 19.798 antes de citarlos.

- **H1:** aplicado; "el quinto nivel da margen para corregir errores".
- **H2 y H3:** aplicados; la regla general se cita con la ley 19.798, art. 6, con su excepción de lo cableado dentro de la propiedad.
- **H4 y H5:** aplicados. La consigna nombra «Ir al primer cero de J₀». Las props se validaron contra el `propsSimSenal` real de `contenido-energia`.

## Cierre de ronda 2

Leído sobre el tema actual (commit bbed389).

| # | Estado | Cómo se comprobó |
|---|---|---|
| H1 | Cerrado | El texto dice cuatro pares, dos sentidos y 5 niveles. Presentación 802.3ab releída en el archivo: PAM de 5 niveles, cuatro pares, full-duplex, y la redundancia se usa para corregir errores. PySDR: 2 bits y 8 ns. |
| H2 | Cerrado | Ya no están «bandas reservadas» ni «en casi todos los países». |
| H3 | Cerrado | Regla general con la ley 19.798, art. 6, con su excepción; frecuencias con la 27.078, arts. 12 y 28. |
| H4 | Cerrado | 80 muestras a 20 MHz = 4 µs. |
| H5 | Cerrado | La consigna nombra el botón, que existe con ese texto en `ModoModulacion.tsx`. |

Qué pudo romper: el programa publicado no cambió y da la misma salida; las 41 fórmulas y el YAML pasan; no hay fuentes sin declarar; 7 preguntas de trivia, 6 ejercicios y 3 problemas. No corrí build ni vi el simulador en pantalla.

**Estado del tema: APROBADO · 0 abiertos**
