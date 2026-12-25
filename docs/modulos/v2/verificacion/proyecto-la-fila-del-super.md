# Proyecto: la-fila-del-super
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `1f35f9d`.
Armado desde una carpeta vacía con los bloques del YAML. Python 3.12.3, Linux. No se midió una fila real, no se corrió `anotar.py` de forma interactiva y no se probó Windows.

## Lo que hice y dio
- `fila.py` e `inventar.py`, semillas 1, 2 y 3. Semilla 1, tarde: sesiones de 50 a 218 s, medida 110 ± 123, 153 con una caja, 13 con dos, régimen 287; p = 0,088. Coincide.
- `comprobar.py` (12 s): 810 contra 773 a 816; 22,9 contra 22,7 a 23,0. Coincide.
- Con 4 sesiones, varios intervalos bajan de cero (semilla 1: mañana y tarde).
- Solo guarda horas y letras: ningún dato de personas. Las salidas no pisan.
- Sin `$` sueltos ni `\n` literales.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| M/M/1, M/M/c y Pollaczek-Khinchin (Adan y Resing, cap. 4, §5.2, §7.6) | PDF: índice y las fórmulas buscadas | ✅ |
| Poisson: media λ, desvío √λ (NIST §1.3.6.6.19) | pasaje en el original | ✅ |
| ANOVA de una vía (OpenStax §13.1) | pasaje de los supuestos | ⚠️ H4 |

## Hallazgos
**H1 (medio): el tercer «Está listo cuando» se cumple solo o no se puede contestar.** Con intervalos que incluyen el cero la simulación «cae dentro» casi siempre, y el propio `s-recomendar` dice que eso no confirma nada y pide más sesiones, sin techo.
En `listoCuando`:
- actual: «Decís si la simulación cae dentro del intervalo medido o qué supuesto falla, y cuánto baja la espera con una caja más»
- nuevo: «Para cada franja decís una de tres: la simulación cae dentro de un intervalo que sirve; cae fuera, y qué supuesto puede fallar; o con estas sesiones no se sabe (el intervalo incluye el cero). Y cuánto baja la espera con una caja más según el modelo»

En `s-recomendar`: «juntá más sesiones» → «juntá más sesiones o escribí que con estas no se sabe».

**H2 (menor): «dentro de un 5 %» no vale para cualquier semilla.** Con una caja al 90 %, 2 de 15 semillas (4 a 18) se fueron hasta 6,3 %.
En `listoCuando`:
- actual: «en tres semillas, dentro de un 5 %»
- nuevo: «en tres semillas: dentro de un 8 % con 1 caja (al 90 % de ocupación tarda en estabilizarse) y de un 5 % con 2»

**H3 (menor): si se va alguien que no llegó último, no queda qué hacer.** Si se aprieta `x`, el programa descarta a otro y corre las esperas.
En `s-protocolo`:
- actual: «(se descarta a quien llegó último: si se fue otro, anotalo aparte)»
- nuevo: «(el programa descarta a quien llegó último: si se fue otro, no aprietes `x`; anotá a qué hora había llegado y después borrá esa línea `l` del archivo)»

**H4 (menor): §13.1 respalda los supuestos del ANOVA, no el p por permutaciones ni eta cuadrado.** En `fuentes`, `openstax-anova`, `ubicacion`: «§13.1, One-Way ANOVA» → «§13.1, One-Way ANOVA (supuestos; las permutaciones y eta cuadrado no salen de acá)».

**H5 (menor): la baja con «una caja más» supone una sola fila para las dos.** En `s-recomendar`: «(según el modelo, no medido)» → «(según el modelo, que supone una sola fila para las dos cajas; no medido)».

**H6 (menor): un archivo pasado a mano con coma decimal corta con error crudo** (`10,5`). En `s-protocolo`, al final de «con `t` en segundos»: «, con punto decimal».

Estado del proyecto: OBSERVADO (0 graves, 1 medio, 5 menores abiertos)

## Respuesta del autor (2026-12-25)
- H1: tercer criterio con regla escrita antes (margen mayor que la mitad de la media = «no se sabe», con la cuenta de sesiones que faltarían). Exige calcular algo aunque el intervalo incluya el cero; la regla va en `s-recomendar`.
- H2: tolerancias 8 % (1 caja) y 5 % (2 cajas).
- H3: texto de `x` corregido. H4: `ubicacion` aclarada. H5: la caja extra supone fila única.
- H6: además del texto, el programa acepta coma decimal (probado: mismo informe). Rearmado desde carpeta vacía: mismas cifras.
