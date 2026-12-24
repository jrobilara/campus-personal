# Verificación F4: Frecuencia, equilibrio y apagones

- **Tema:** `energia/frecuencia-y-apagones`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Estudio FIUBA (§4, §5.1, §8.1, §9, §15.4), nota del ENRE, NERC 2021, ENTSO-E 2026 (resumen y árbol de causas), Res. 137/92. Cuentas y modelo de balance rehechos con script.
Marcas de lectura: **P** = pasaje leído en el original; **F** = fragmento buscado; **NV** = no verificado. Los PDF y páginas largas se leyeron como texto extraído (WebFetch rechazó por tamaño el de FIUBA y el anual de CAMMESA). Simuladores en construcción y prerrequisitos ausentes: pendientes, no hallazgos.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Leído | Resultado | Nota |
|---|---|---|---|---|---|---|
| 1 | El tema dice que la fuente es un estudio de la FIUBA para el ENRE (no CAMMESA ni Secretaría) | fiuba-2019 | tema y práctica | P | ✅ | "Según el estudio de la Facultad de Ingeniería de la UBA para el ENRE" |
| 2 | 13 200 MW, mitad del máximo | fiuba-2019 | §9.1 | P | ⚠️ | H2 |
| 3 | 07:06:22, falla monofásica 500 kV, "suele arreglarse solo" | fiuba-2019 | §8.1.2 | P | ⚠️ | H5 |
| 4 | Colapso unos 30 s después | fiuba-2019 | §9 | P | ✅ | |
| 5 | T hacia Campana, más de 70 días, N-1 | fiuba-2019 | §4.2 | P | ✅ | |
| 6 | Apertura de la T; DAG bloqueada; 1200 MW | fiuba-2019 | §4.2-4.3 | P | ✅ | |
| 7 | Pérdida de sincronismo; isla con exceso; 3200 MW sobre 12 800 | fiuba-2019 | §4.4, §9.6 | P | ✅ | |
| 8 | Salidas anticipadas; 1300 de 4840 MW; colapso por frecuencia | fiuba-2019 | §4.4, §4.10 | P | ✅ | |
| 9 | Reparto de responsabilidades | fiuba-2019 | §4.10 | P | ❌ | H1 |
| 10 | ENRE: Transener principal responsable | enre-nota-2021 | comunicado | F (citas cortas) | ✅ | Atribuido al ENRE; no confirmé si hubo fallo judicial posterior |
| 11 | Escenarios: con T correcta estable; con DAG estable con sobrecargas | fiuba-2019 | §4.5 | P | ✅ | |
| 12 | Arranque en negro; Yacyretá; 92 % hacia las 15 en GBA | fiuba-2019 | §4.8, §15.4 | P | ✅ | |
| 13 | Rango 49,8-50,2 Hz | res-137-92 | §2.1(a) | P | ✅ | |
| 14 | Energía rotacional ½Iω² | openstax-up1 | §10.4 | F (título de la sección) | ✅ | |
| 15 | H en segundos; inercia emulada | nerc-balancing | cap. 2 p. 14, cap. 1 p. 8 | P | ✅ | |
| 16 | df/dt = -ΔP f0/(2HS); -0,25 Hz/s | derivación y script | — | — | ✅ | Derivación correcta |
| 17 | Capas y tiempos | nerc-balancing | tabla 1.1 | P | ✅ | |
| 18 | Primaria frena, secundaria restituye; estatismo 5 % → 2,5 Hz | nerc-balancing | p. 8 y p. 14 | P | ✅ | |
| 19 | Reservas; corte por subfrecuencia | nerc-balancing | cap. 4; cap. 1 p. 8 | F / P | ✅ | |
| 20 | DAC y DAG | fiuba-2019 | §4.4 | P | ✅ | |
| 21 | "Frecuencia perfecta y problema de tensión, como mostró España y Portugal" | sin cita | — | — | ⚠️ | H3 |
| 22 | Iberia: 12:33, sin causa única, oscilaciones, tensión/reactiva, cascada, 00:22 y 04:00 | entsoe-iberia | §1 | P | ⚠️ | H4 |
| 23 | Iberia: "diferencias en las prácticas de regulación" | entsoe-iberia | §1 | NV (literal no hallado) | ⚠️ | H6 |
| 24 | e-rocof 0,625 (1,25 y 0,013); e-vf | script | — | — | ✅ | |
| 25 | e-orden-2019, e-parejas, e-sobrefrecuencia, trivia (6), tarjetas | fuentes de arriba | — | — | ✅ | Sin opción incorrecta defendible |
| 26 | Caso de sala de control (sistema ficticio) | nerc-balancing | — | — | ✅ | No toca organismos reales ni equipos |
| 27 | Consigna de SimRedElectrica | contrato §9.8 | — | P | ✅ | Modelo propio: 1000 MW 49,47 Hz a 3,4 s; H=2 49,18 Hz; 2000 MW 48,94; con corte, 1000 MW cortados |
| 28 | Problemas; "lo armo de verdad" | — | — | — | ✅ | Solo lectura y planillas |

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos
**H1 (grave): reparto de responsabilidades mal atribuido al estudio.** "el transportista en la primera etapa, y generadores, distribuidoras y grandes usuarios en la segunda, además del despacho adoptado". En la tabla de §4.10 (escala 0-10): etapa 1 (hasta la falla de la DAG) Transportista 10 y **CAMMESA 5** ("considerando el despacho adoptado"); etapa 2 (hasta el apagón) Grandes Usuarios 7, Distribuidores 6, Generadores 5, CAMMESA 0; etapa 3 (reposición) Generadores 5, CAMMESA 3, Transportista AT 2, Transporte troncal 2. El tema pone el despacho en la etapa 2, no nombra a CAMMESA y omite la etapa 3. Proponer: "Según el estudio (§4.10), en la primera etapa pesa el transportista (10 sobre 10) y, por el despacho adoptado, CAMMESA (5); en la segunda, grandes usuarios (7), distribuidoras (6) y generadores (5); la tercera, la reposición, se califica aparte".

**H2 (medio): ubicación errada.** La "mitad del máximo" (50 %) está en §5.1, no en §9.1. Cambiar el `loc`.

**H3 (medio): generalización sin cita.** "Se puede tener la frecuencia perfecta..., como mostró España y Portugal": el panel registra oscilaciones de 0,63 y 0,2 Hz en la media hora previa; no muestra una frecuencia "perfecta". Además, concordancia ("mostraron"). Proponer: "La frecuencia puede estar dentro de lo normal y haber igual un problema de tensión", con cita, o sacar el ejemplo.

**H4 (menor): huso.** El informe usa CEST (hora de verano), no "hora de Europa central".

**H5 (menor): cita que no respalda.** §8.1.2 no dice que esas fallas "se viven seguido y suelen arreglarse solas"; el estudio (§4.3 y §9.3.1) dice que fue transitoria y el recierre resultó exitoso en la línea fallada. Proponer decirlo así: la línea con la falla volvió; lo que se perdió fue la línea en T.

**H6 (menor): sin verificar.** "diferencias en las prácticas de regulación": no hallé el pasaje literal en el informe ENTSO-E. Citar el pasaje exacto o sacar la frase.

## Cierre de ronda 2 (2026-12-24, `git show c866a26`)
Solo se revisó lo cambiado.

**Tabla del reparto contra el estudio de la FIUBA.** Comparada con §4.10 y con la copia de §18 (texto extraído del PDF): las 18 celdas, los 6 grupos y las 3 etapas coinciden; la escala 0-10 y "relativo dentro de cada etapa" también. Las notas (**) y (***) están; falta la (*): H7. La tabla y el texto se atribuyen al estudio, y el ENRE va aparte con "mayo de 2021" (comunicado del 14/5/2021).

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (c866a26) | Tabla completa, CAMMESA 5 en la etapa 1 |
| H2 | CERRADO (c866a26) | `loc` §5.1 |
| H3 | CERRADO (c866a26) | Se quitó "frecuencia perfecta"; §1.4.1 dice que el control de tensión fue un aspecto importante |
| H4 | CERRADO (c866a26) | "CEST, hora de verano de Europa central" |
| H5 | CERRADO (c866a26) | Transitoria y recierre exitoso, citado a §4.3 |
| H6 | CERRADO (c866a26) | La frase se quitó |

Otros cambios: §1.1 (fenómenos simultáneos) y los factores de §1.4.1 (reactancias a mano, reactiva de convencionales) leídos en el original y coinciden. La consigna de balance se puede hacer con el simulador de main. "Generadores sincrónicos al compás" coincide con `como-se-genera`.

Hallazgos nuevos:

**H7 (menor): falta la nota (*) de la tabla.** Después de "...le parece moderada" y su cita, agregar:

> También aclara que la calificación de la etapa 2 considera la incidencia cuantitativa del comportamiento de cada grupo en esa etapa<Cita f="fiuba-2019" loc="§4.10" />.

**H8 (menor): falta que el factor de potencia fijo era la regla.** El informe dice que las renovables lo seguían según los requisitos aplicables ese día; sin eso parece una falta de ellas. En el `Profundizar`, reemplazar "que las renovables trabajaban con factor de potencia fijo y por eso no respondían a la tensión" por:

> que las renovables trabajaban con factor de potencia fijo, como pedían los requisitos vigentes ese día, y por eso no respondían a la tensión

Estado del tema: OBSERVADO · 2 abiertos (H7 y H8, menores)

## Cierre final (2026-12-24, director)
Aplicadas las correcciones exactas de la ronda 2. Sin otros cambios.

Estado del tema: APROBADO · 0 abiertos
