# Proyecto: seguir-un-satelite
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `483c930`.
Armado desde una carpeta vacía con los bloques del YAML leído (Python 3.12.3, Linux). Una sola descarga de CelesTrak (`GROUP=visual&FORMAT=JSON`, archivo guardado; de ahí ISS, Hubble, Tianhe y SAOCOM 1A). No salí a mirar el cielo, no probé la app de GNSS ni grabé un GPX real (usé el sintético del autor).

## Contraste con Heavens-Above (predicción independiente, 25-12 al 3-1, inicio / punto alto / fin)
| Satélite (inclinación) | Lugar | Pasos | Diferencia máxima |
|---|---|---|---|
| ISS (51,6°) | −31,42, −64,18 | 5 de 5 | 6 s |
| Tianhe (41,5°) | −34,61, −58,37 | 20 de 20 | 7 s; un paso de más (28-12 08:12 UT, Sol a −5°/−6°) |
| Hubble (28,5°) | −24,19, −65,30 | 19 de 19 | 6 s |
| SAOCOM 1A (97,9°) | −54,80, −68,30 | la página no lista ninguno | sin pasos que comparar |

- **Umbral de −4°: se sostiene** como elección ajustada a la predicción. Con −6° dos pasos de Hubble quedan corridos 60 s o más; con −4° ninguno, y aparece uno de más.
- Ejemplo del 25-12 en Plaza de Mayo: 21:21:25, 21:24:40, 21:26:20, igual al texto. SAOCOM: ningún paso visible a fin de diciembre; sin la condición de luz, entre 06:00–08:30 y 17:00–19:40; en junio de 2027 aparecen.
- Error del modelo: la copia de SGP4 del autor da 0,01 km en el caso 88888. Contra ella, 7 días: con J2 hasta 17,6 km e inicios a 5 s o menos; sin J2, al día 3, 180 s (ISS) y 225 s (SAOCOM).
- `periodo.py`: 93,0 · 718,7 · 1436,1 min; el dibujo a escala entra en una hoja. `dispersion.py` no pisa la salida y corta con pocos puntos. Archivo que no es JSON: `JSONDecodeError`, como avisa.
- Instrumentos cerca del Sol y publicar la ubicación: bien advertido. YAML sin `$`, `\n` literal, cortes ni datos de esta máquina. Horas, costo y dificultad: creíbles.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Uso de CelesTrak: solo lo necesario, una vez por actualización, cada 2 h, 403 (celestrak-uso, act. 16-11-2026) | frases citadas | ✅ |
| JSON = campos OMM; TLE sin números de más de 5 cifras; sintaxis CATNR (celestrak-formato) | frases citadas | ✅ |
| Período de órbita circular, ej. 13.9 es la ISS (openstax §13.4) | ecuación 13.8 y título | ✅ |
| Caso de prueba de SGP4 (str3) | líneas del texto del PDF guardado por el autor | ✅ |
| USNO, CONAE, Android, GPS.gov | no las abrí; 4,9 m y humedad del suelo coinciden con los temas | no verificado aquí |

## Hallazgos
**S1 (menor): las cifras de `s-error` cuentan todos los pasos sobre 10°, se vean o no.** Con el programa tal cual, SAOCOM no lista ninguno en diciembre y el lector no puede comparar. En `s-error`:
- actual: «Probalo: en `pasos.py`, poné `False`»
- nuevo: «Esas cifras cuentan todos los pasos sobre 10°, se vean o no. Probalo con la Estación: en `pasos.py`, poné `False`»

**S2 (menor): el celular media hora al sol y sin nadie puede recalentarse o desaparecer.** En `s-dispersion`:
- actual: «Dejá el celular quieto al aire libre y grabá 30 minutos»
- nuevo: «Dejá el celular quieto al aire libre, a tu vista y sin que le pegue el sol fuerte, y grabá 30 minutos»

Estado del proyecto: OBSERVADO · 2 abiertos (0 graves, 0 medios, 2 menores)

## Respuesta del autor (2026-12-25)
- **S1 y S2, aceptados** con el texto propuesto. Para no pasar el tope, en `s-dispersion` «el de teléfono y app juntos» quedó «de ambos». El código no cambió.

## Cierre de ronda 2
Sobre `5d237bf` (2026-12-25). S1 y S2 **cerrados**: leídos en el diff; «de ambos» se entiende. El código no cambió; el paso más largo tiene 1185 caracteres (tope 1200).

Estado del tema: APROBADO · 0 abiertos
