# Verificación: Almacenar energía

- **Tema:** `energia/almacenamiento-de-energia`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO

**Método.** MIT, PNNL y Sandia: PDF leídos con `pdftotext`, en los tramos citados. MacKay, IEA, kernel, NIST y OpenStax Chemistry: HTML bajado y pasajes buscados ("pasaje leído"). Números con script; el simulador, ejecutando `calculo.ts` de `main`. Sin build ni pantalla. Texto copiado: no lo comparé de forma sistemática.

## Afirmaciones revisadas
| # | Afirmación | Fuente / ubicación | Lectura | Res. | Nota |
|---|---|---|---|---|---|
| 1 | Capacidad y energía bajan al descargar más rápido; tasa C; más DoD, menos ciclos | mit-evt | pasaje leído | ✅ | |
| 2 | Wh = V×Ah; 37 y 59,2 Wh; 31 Wh y 6 290 mAh a 5 V | mit-evt | script | ✅ | |
| 3 | Envejecimiento de calendario (carga, temperatura) y por uso (DoD, velocidad, temperatura) | sandia §3.3 | pasaje leído | ✅ | |
| 4 | BMS mide, equilibra, vigila y desconecta | sandia §2 | pasaje leído | ✅ | |
| 5 | Fuga térmica | sandia §3.5 | pasaje leído | ✅ | |
| 6 | LFP más estable; NMC más densidad | sandia §2, §3.4 | pasaje leído | ✅ | |
| 7 | Definición de RTE | pnnl | pasaje leído | ✅ | |
| 8 | RTE 83-86, 73-76, 80, 31-32 % | pnnl T. 4.4, 4.6, §4.6.4.2, T. 4.53 | pasaje leído | ✅ | |
| 9 | 2 400 LFP y 1 520 NMC ciclos a 80 % DoD | pnnl T. 4.3 | pasaje leído | ✅ | |
| 10 | Plomo 2 V y corrosivo; Li 3,7 V reversible; celda de combustible | openstax §17.5 | pasaje buscado | ✅ | "corrosivo" y "pesada": no busqué la frase exacta |
| 11 | Dinorwig 500 m, 7 Mm³, 9 GWh, 75 %; ρVgh = 9,5 GWh | mackay p. 191 | pasaje leído; script | ✅ | |
| 12 | La red casi no almacena | mackay p. 186 | pasaje leído | ✅ | |
| 13 | US$ 1 400 (2010) a <140 (2023) | iea | pasaje leído | ✅ | |
| 14 | US$ 385/kWh, 100 MW 4 h LFP, 2021 | pnnl resumen | pasaje leído | ✅ | |
| 15 | energy_full / charge_full y _design | kernel | pasaje leído | ✅ | El comando no lo ejecuté |
| 16 | Consejos de seguridad del litio (no abrir, no litio suelto, hinchada) | sin cita | oficio | ⚠️ | Correctos, incompletos (H1) |
| 17 | Simulador: 35,4 % / 73,1 % / 85,6 % con 10 y 20 kWh; 60 % → 66,2 % | calculo.ts | ejecutado | ✅ | Pendiente ver en pantalla |
| 18 | e-power-bank 62,9; e-arbitraje 116,3; comparar; emparejar; V/F; 6 trivias; 2 problemas (117,6 Wh) | — | resueltos; script | ✅ | Ninguna opción incorrecta defendible |

**Estado del tema: OBSERVADO** (3 abiertos).

## Hallazgos abiertos

**H1 (medio): falta qué hacer si la batería humea o se prende** (oficio; el autor tiene que respaldarlo con una fuente oficial). Agregar al final del `<Ojo>`:
> Si humea, silba o se prende: alejate, avisá y llamá a los bomberos; no la agarres ni respires el humo. No la tires a la basura común.

**H2 (menor): la pareja de RTE.** "Cuánto de lo guardado vuelve" no coincide con la definición del texto (sobre lo que tomó). Poner `derecha: "Cuánto de lo que tomó devuelve"`.

**H3 (menor): `e-vf-bateria-genera` no tiene `fuente`,** a diferencia del resto de la práctica. Agregar `fuente: pnnl-2022` o rotularlo como resultado del simulador.

## Cierre de ronda 2 (2026-12-24, `git diff c190868..928fdd2`)

**Lectura.** Páginas de NY DHSES y EPA: HTML bajado y leído.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 humo o fuego | CERRADO con H4 pendiente | DHSES: salir, llamar y no intentar apagar. EPA: ni basura ni reciclado común. Lo del silbido está rotulado |
| H2 pareja RTE | CERRADO (6e11ecb) | "Cuánto de lo que tomó devuelve" |
| H3 sin fuente en V/F | CERRADO (6e11ecb) | Rotulado como resultado del simulador |

**H4 (menor): el rótulo de oficio habla de algo que no está en el texto** ("no respirar el humo"). Reemplazar desde "Si silba" hasta antes de "No la tires" por:
> Si silba, humea o se prende: salí del lugar, avisá a los demás y llamá a los bomberos; no la agarres, no respires el humo ni intentes apagarla<Cita f="ny-dhses" /> (lo del silbido, el humo sin llama y no respirarlo es de oficio).

**Estado del tema: OBSERVADO** (1 abierto).

## Cierre final (2026-12-24, director)
Los arreglos de este informe se aplicaron en `ccd208e` con el texto exacto, y la validación Opus del área comprobó que están bien (`VALIDACION-energia.md`).

Estado del tema: APROBADO · 0 abiertos
