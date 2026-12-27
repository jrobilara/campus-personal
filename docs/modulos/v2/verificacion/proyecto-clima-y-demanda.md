# Proyecto: clima-y-demanda
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `1f35f9d`.
Armado desde una carpeta vacía con los bloques del YAML. Python 3.12.3, Linux; el XLSX pasado a CSV con LibreOffice sin interfaz (UTF-8, `;`). No se probó Excel, Windows ni los gráficos de la planilla.

## Lo que hice y dio
- Inventado, semillas 1, 2 y 3: umbral 18; pendientes 501–505 y 401–406; error 471–486 MW contra 1.513–1.651. Coincide con el texto. Correr `inventar.py` dos veces no pisa (corta con `FileExistsError`).
- La dirección de CAMMESA anda hoy (200); ZIP de 2.076.675 bytes con un XLSX, actualizado el 18/12/2026, con la hoja «Datos Región».
- Con la planilla real: umbral 20, error 815 MW contra 1.342 (39 %), r +0,24, prueba del 2025-11 al 2026-10. Coincide. 30 filas sin temperatura (noviembre 2026), unas 25 veces más grandes que octubre.
- La prueba no interviene en la elección del umbral ni en el ajuste; la base se compara sobre los mismos días. Correlación y causa: bien planteado.
- Sin `$` sueltos ni `\n` literales. La salida no pisa carpetas.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Ingenuo estacional (FPP3 §5.2) | pasaje en el original | ✅ |
| Entrenamiento y prueba (FPP3 §5.8; la dirección redirige a `toolbox.html#sec-accuracy`) | pasaje en el original | ✅ |
| Variables 0/1 y feriados (§7.4) · tramos (§7.7) · correlación, causa, confusores (§7.8) | pasajes en el original | ✅ |
| Datos y licencia (CAMMESA) | página de descarga y portada del sitio | ❌ H1 |

## Hallazgos
**H1 (medio): el sitio sí dice algo sobre los derechos.** La página de descarga no declara licencia, pero el pie de `https://cammesaweb.cammesa.com/` dice «© Copyright CAMMESA 2020 - Todos los derechos reservados». Además `region.csv` y `predicciones.csv` repiten las filas.
En `s-bajar`:
- actual: «La página no declara una licencia: usala para estudiar, citá a CAMMESA y no la subas a tu repositorio.»
- nuevo: «La página de descarga no declara ninguna licencia y el sitio dice «Todos los derechos reservados»: no es un dato abierto. Usala solo para estudiar en tu PC, citá a CAMMESA y no publiques la planilla ni `region.csv` ni `predicciones.csv`, que copian sus filas.»

En `seguridad`, primer punto:
- actual: «Bajá la planilla una vez y trabajá con tu copia local; respetá las condiciones del sitio y no la redistribuyas.»
- nuevo: «Bajá la planilla una vez y trabajá con tu copia local; el sitio reserva todos los derechos: no la redistribuyas, entera ni en partes.»

**H2 (medio): el sesgo no es solo de enero a marzo.** La prueba dio además junio +643, julio +806 (casi como marzo, +896), septiembre −421 y octubre −549. Quien lea el párrafo concluye que el problema es del verano.
En `s-fallas`:
- actual: «En la prueba, de enero a marzo de 2026 el modelo quedó unos 900 a 1.100 MW por debajo, en promedio; el modelo no dice por qué.»
- nuevo: «En la prueba, de enero a marzo de 2026 el modelo quedó unos 900 a 1.100 MW por debajo, en promedio; también se quedó corto en junio y julio (600 a 800) y se pasó en septiembre y octubre (400 a 550). El modelo no dice por qué. Si cambiás algo porque viste estos meses, ese año ya no sirve como prueba.»

**H3 (menor): una fecha en otro formato corta con un error crudo** (`int(...)` sobre `2026-01-01`). En `s-limpiar`, rodear `d, m, a = …` y `date(a, m, d)` con un `try` que termine en `sys.exit(f"Fecha que no entiendo: {f['Fecha']} (se espera día/mes/año)")`.

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 1 menor abiertos)

## Respuesta del autor (2026-12-25)
- H1: `s-bajar` y `seguridad` dicen «Todos los derechos reservados», que no es un dato abierto, que el proyecto no lo incluye y que no se republica (ni los CSV derivados). Ajustada la nota de `costo`.
- H2: `s-fallas` nombra todos los meses con sesgo (ene-mar, jun-jul, sep-oct); los demás quedan cerca de cero. Se suma el aviso de no reusar ese año como prueba.
- H3: fecha en otro formato sale con mensaje. Rearmado desde carpeta vacía: mismas cifras (semillas 1-3 y planilla real: 20 °C, 815 contra 1.342).

## Cierre de ronda 2
Sobre `b31bbc4` (2026-12-25). Rearmado desde carpeta vacía: inventado (semilla 1) y planilla real dan lo mismo (20 °C, 815 contra 1.342).
- H1 **cerrado**: `s-bajar` y `seguridad` dicen «Todos los derechos reservados», que no es dato abierto y que no se republica ni la planilla ni los CSV derivados.
- H2 **cerrado**: los meses contra el `resumen.txt` de la corrida: junio +643 y julio +806, septiembre −421 y octubre −549; avisa que ese año ya no sirve de prueba.
- H3 **cerrado**: `2026-01-01` sale con «Fecha que no entiendo».

Estado del tema: APROBADO · 0 abiertos

## Ampliación tramo 3: paso `s-margen` (`c69724f`, 2026-12-27)

Verificador distinto del autor. Armé `inventar.py`, `clima.py` y `margen.py` extrayendo los bloques del YAML y los corrí con las semillas 1, 2 y 3, y con una copia con el formato de la planilla (filas de título, `;`, coma decimal, BOM). **No bajé la planilla de CAMMESA**: con datos reales `s-margen` queda sin correr, como dice el propio paso. FPP3 §5.5 leído en el original. Contra `origin/main`, el único id nuevo es `s-margen`; ningún id publicado cambió ni se movió.

| Qué | Resultado |
|---|---|
| Corre con la salida de los pasos anteriores (`leer`, `partir`, `predecir`) | ✅ |
| ±674, ±768, ±839 MW y 74, 81, 84 % | ✅ idéntico |
| El tema `pronosticar-con-margen` se usa de verdad | ✅ margen empírico y cobertura |
| Planilla con un mes sin datos dentro de la prueba | ❌ M1 |

**M1 (menor): si a un mes de la prueba no le quedan días, `margen.py` muere con `ZeroDivisionError`.** `leer` descarta filas sin temperatura y el paso `s-exportar` avisa que la planilla las trae. Lo reproduje borrando la temperatura de un junio. Corrección en el bucle: después de `del_mes = [...]`, agregar `if not del_mes:`, `print(f"  mes {m:2}: sin datos")` y `continue`.

Estado del tema: CON HALLAZGOS · 1 abiertos

### Segunda vuelta (2026-12-27): `9567735` y `3473897`

**M1 cerrado.** Rearmé `margen.py` desde el YAML: con un junio sin temperatura imprime "mes  6: sin datos" y termina. Con las semillas 1, 2 y 3 sigue dando ±674, ±768, ±839 MW y 74, 81, 84 %, como dice el texto recortado. Sin errores nuevos. Con la planilla real sigue sin correr, y el paso lo dice.

Estado del tema: APROBADO · 0 abiertos
