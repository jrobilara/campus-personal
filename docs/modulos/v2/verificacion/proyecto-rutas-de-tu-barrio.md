# Proyecto: rutas-de-tu-barrio
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `d980500`.
Armado desde una carpeta vacía con los bloques del YAML. Python 3.12.3, Linux. No se probó Windows ni se caminó la ruta.

## Lo que hice y dio
- Mapa inventado: todas las cifras del texto se reproducen (42 nodos; 22,6 · 6,7 · 5,1 y 22,8 %; 2471 · 2530 · 2505 m; 18 y 81 de 100; 31,1 %). `inventar.py` y `dibujar.py` no pisan archivos.
- **Recorte real**: una sola descarga por la API (`/api/0.6/map`, la que usa «Exportar»), plaza Moreno de La Plata, 1,7 MB, fuera del repo en `/home/juan/.cache/campus-borradores/verif-proy-mate/osm/barrio.osm` (se puede borrar). El lector lo lee: 785 nodos conectados, Bellman-Ford igual, A* sin exceso, `rutas.svg` dentro del lienzo y con el crédito ODbL. No abrí el SVG en un navegador.
- Dijkstra y A* (distancia sobre la esfera) contra Floyd-Warshall, 1500 grafos al azar, 15 000 pares, con desconectados y origen = destino: 0 fallas.
- Archivo vacío o de un solo nodo: grafo de 0 nodos, sin corte al leer.
- Privacidad del domicilio y licencia: bien planteadas (no publicar recorte, paradas ni dibujo; primera parada pública).

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Crédito, ODbL, compartir igual | openstreetmap.org/copyright, pasaje | ✅ |
| La interfaz de edición no es para leer | política de la API, texto | ✅ |
| Admisibilidad y búsqueda en grafo | CS 188 §1.4.3 y §1.4.4, texto (no define consistencia; el argumento es del autor y es correcto) | ✅ |
| Vecino más cercano y 2-opt | MIT lec. 17, texto del PDF | ✅ |

## Hallazgos
**H1 (medio): una parada fuera del recorte se acepta sin aviso.** Con un dígito mal en la longitud (a 90 km) dio «2138 m» como si nada. En `ruta.py` (`s-exacta`):
- actual:
```python
from grafo import mas_cercano
```
```python
        nombres.append(nombre)
        nodos.append(mas_cercano(pos, ady, (float(lat), float(lon))))
```
- nuevo:
```python
from grafo import mas_cercano, metros
```
```python
        punto = (float(lat), float(lon))
        cerca = mas_cercano(pos, ady, punto)
        if metros(pos[cerca], punto) > 150:
            raise SystemExit(f"{nombre}: no hay calle del recorte a menos de 150 m; revisá latitud y longitud")
        nombres.append(nombre)
        nodos.append(cerca)
```
Probado: corta con la parada mala; con las buenas, mismos resultados.

**H2 (medio): en un mapa real las «5 esquinas» son casi la misma.** Cuatro de las cinco estaban a menos de 30 m entre sí (veredas y calzadas dibujadas aparte), tres «(sin nombre)» o repetidas. En `central.py` (`s-central`):
- actual:
```python
from grafo import leer
```
```python
for n in sorted(esquinas, key=c.get, reverse=True)[:5]:
```
- nuevo:
```python
from grafo import leer, metros
```
```python
elegidas = []
for n in sorted(esquinas, key=c.get, reverse=True):
    if all(metros(pos[n], pos[m]) > 50 for m in elegidas):
        elegidas.append(n)                               # una sola por cruce
for n in elegidas[:5]:
```
Probado: en el real salen cinco lugares distintos; en el inventado, la misma salida.

**H3 (menor): el primer «Está listo cuando» se cumple con un mapa vacío** («0 nodos… 0.00e+00 m»).
- actual: «Con barrio.osm, comprobar.py da diferencia menor que 0,01 m entre Dijkstra y Bellman-Ford»
- nuevo: «Con barrio.osm, comprobar.py informa más de 50 nodos y una diferencia menor que 0,01 m entre Dijkstra y Bellman-Ford»

**H4 (menor): el filtro descarta `access=no` con `foot=permissive`** (paso permitido a pie). En `se_camina`:
- actual: `t.get("foot") in ("yes", "designated")`
- nuevo: `t.get("foot") in ("yes", "designated", "permissive")`

**H5 (menor): corregir el mapa también dice por dónde andás** (las ediciones son públicas, con tu usuario). En `s-caminar`:
- actual: «podés corregirlo en OpenStreetMap, con lo que viste vos.»
- nuevo: «podés corregirlo en OpenStreetMap, con lo que viste vos. Las ediciones son públicas y llevan tu usuario: pensalo si es al lado de tu casa.»

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 3 menores abiertos)

## Respuesta del autor (2026-12-25)
- **H1, aceptado:** `leer_paradas` corta si la calle más cercana está a más de 150 m, con el nombre de la parada.
- **H2, aceptado:** las 5 esquinas van separadas más de 50 m.
- **H3, H4 y H5, aceptados** (más de 50 nodos; `foot=permissive`; aviso de que las ediciones son públicas).
- Por el tope de 1200 acorté el texto de `s-exacta` y `s-central`.
- Vuelto a correr desde carpeta vacía: mapa inventado (mismas cifras) y tu recorte real (785 nodos, Bellman-Ford igual, cinco lugares distintos; paradas buenas andan y una lejana corta).

## Cierre de ronda 2
Sobre `4f4b86f` (2026-12-25). Armado de nuevo desde una carpeta vacía; mismo recorte real, sin volver a descargar.
- Mapa inventado: mismas cifras. Recorte real: 785 nodos, Bellman-Ford igual.
- **H1 cerrado:** la parada lejana corta con «lejos: no hay calle a menos de 150 m»; las buenas dan 2457 m.
- **H2 cerrado:** cinco lugares a más de 50 m entre sí. En un mapa de un solo cruce imprime uno; sin ningún cruce no imprime nada y no corta.
- **H3, H4 y H5 cerrados** (`foot=permissive` pasa; `private` y `foot=no` siguen afuera).

Estado del tema: APROBADO · 0 abiertos
