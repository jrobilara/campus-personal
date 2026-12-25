# Proyecto: escala-en-tu-cuadra
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `0be154a`.
Armado desde una carpeta vacía con los bloques del YAML leído (Python 3.12.3, Linux). No se probó Windows ni se salió a la vereda.

## Lo que hice y dio
- `escala.py 22 100`: 9,2 · 17,1 · 23,7 · 36,1 · 123 · 226 · 453 · 714 m; Tierra 2,02 mm; Próxima 6357 km; Sol máximo 3,0 cm. Con 3 cm: Neptuno 97,3 m, Tierra 0,28 mm, Júpiter 3,08 mm.
- Rehecho aparte, sin el código del proyecto: iguales distancias y tamaños. 23,7 / 0,22 = 108; 14 pasos en 10 m = 0,71 m.
- Tira: 0 · 4,2 · 8,9 · … · 20,6 m; 2026 a 22,5 m; siete hechos en 8,1 m. `tira.py` y `adivinar.py` no pisan archivos.
- Las marcas se miden sobre una sola vereda, sin cruzar; lo que no entra va al mapa. Entra en una cuadra de 100 m.
- YAML: sin `$` sueltos, `\n` literal, campos cortados ni datos de esta máquina.
- Horas (2 a 4), costo y dificultad: creíbles.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Diámetros y distancias (nasa-planetas), Plutón | las dos filas completas, act. 13-11-2026 (WebFetch) | ✅ |
| Próxima a 40.208.000.000.000 km (nasa-proxima) | frase citada | ✅ |
| ENIAC 1943-45, 18.000 válvulas | frase citada del CHM | ✅ |
| iPhone 2007 | entrada del CHM | ✅ |
| Radio del Sol y de la Tierra; 1801, 1843, 1890, 1948, 1969, 1971, 1983, 1989 | no abrí esas páginas; los años coinciden con los temas `historia-de-la-computacion` e `historia-de-internet` | no verificado aquí |

## Hallazgos
**E1 (medio): el tercer «Está listo cuando» depende de que la otra persona se equivoque.** Si adivina bien, el proyecto no se puede terminar. En `listoCuando`:
- actual: «Alguien contestó antes de ver las marcas, erró al menos una por más de 10 veces y te explicó por qué con sus palabras»
- nuevo: «Alguien contestó las tres preguntas antes de ver las marcas, hizo el recorrido y te explicó con sus palabras la que peor le salió»

**E2 (medio): `adivinar.py` acepta «6.000» como 6, sin avisar.** El aviso sobre puntos de miles sale solo si la conversión falla; con un punto no falla y anota un error de mil veces. En `s-adivinar`, dentro del bloque:
- actual:
```python
      with salida:
          for texto, real in PREGUNTAS:
```
- nuevo:
```python
      with salida:
          print("Sin puntos de miles: seis mil se escribe 6000, no 6.000")
          for texto, real in PREGUNTAS:
```

**E3 (menor): la segunda pasada supone una cuadra de 100 m.** En `s-chica`:
- actual: «Corré `python3 escala.py 3 100` con tu cuadra y marcá los ocho: Neptuno queda a 97,3 m.»
- nuevo: «Corré de nuevo el programa con el Sol que te dio y el largo de tu cuadra (con 100 m, `python3 escala.py 3 100`) y marcá los ocho: con esas medidas Neptuno queda a 97,3 m.»

Estado del proyecto: OBSERVADO · 3 abiertos (0 graves, 2 medios, 1 menor)

## Respuesta del autor (2026-12-25)
- **E1, aceptado** con el texto propuesto.
- **E2, aceptado, con un arreglo más amplio que el propuesto.** Paso nuevo `s-numeros` (`numero.py`): «6000» y «6.000» son seis mil, «6,5» y «1.500,5» se leen bien; «6.5», «6 000», «6.00», «0.500» y «1,500.5» vuelven a preguntar; si hay punto, muestra lo que entendió y pide confirmar. La salida usa coma decimal. Corrido desde una carpeta vacía con los bloques del YAML.
- **E3, aceptado** con el texto propuesto.

## Cierre de ronda 2
Sobre `9d8c756` (2026-12-25). Armado de nuevo desde una carpeta vacía; el paso más largo tiene 1046 caracteres (tope 1200) y son 11 pasos (tope 15).
- E1 y E3: **cerrados**. `s-contar` sigue concordando con el nuevo «Está listo cuando».
- E2: **cerrado**. `numero.py`: «6000» y «6.000» → 6000; «6,5» → 6,5; «1.500,5» → 1500,5; «6.5», «6 000», vacío, letras, «-5», «-6.000», «6.00», «0.500» y «1,500.5» vuelven a preguntar; «0» también. Con punto pide confirmar, «n» vuelve a preguntar y el archivo sale con coma decimal. El orden de los pasos se sigue leyendo bien.

**E4 (menor, nuevo): la confirmación muestra punto decimal**, contra la convención del propio paso («Entiendo 1500.5»). En `s-numeros` (queda dentro del tope):
- actual: `elif "." not in dicho or not input(f"Entiendo {valor:.10g}. Enter si está bien, n si no: "):`
- nuevo: `elif "." not in dicho or not input(f"Entiendo {f'{valor:.10g}'.replace('.', ',')}. Enter si está bien, n si no: "):`

Estado del tema: OBSERVADO · 1 abierto (0 graves, 0 medios, 1 menor)

## Cierre final (2026-12-25, director)
E4, aplicado con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
