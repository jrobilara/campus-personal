# Proyecto: tu-propio-lenguaje
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `c502aed`.
Armado desde una carpeta vacía con los 15 pasos, en orden. Python 3.12.3. No se probó Windows, 3.10/3.11 ni Pyodide. El programa de 20 líneas lo escribí yo conociendo el código: **no** prueba «otra persona leyendo solo MANUAL.md».

## Lo que hice y dio
- Los archivos arman sin retoques: `errores`, `lexico`, `sintactico` (5 bloques), `interprete` (5 bloques), `chispa`, `pruebas`. Las dos pruebas intermedias (piezas y árbol) dan lo prometido. `pruebas.py`: OK (3).
- `adivina.chispa` se gana; la recursión sin fin avisa.
- Programa de 20 líneas con todas las construcciones: corre bien.
- Errores: nombre mal escrito (línea y «¿Quisiste decir 'total'?»), `si x = 5` (`esperaba '{' y encontré '='`), paréntesis sin cerrar (señala la línea siguiente), comillas, `;`, aridad, tipos. En general ayudan. Fallan los de H2.

## Fuentes
Crafting Interpreters caps. 4, 6, 7 y 10 (citas), `re` (el código de ejemplo usa grupos con nombre y `lastgroup`), `difflib`, `sys.setrecursionlimit` y `unittest`: ✅. Sin datos de esta máquina. YAML sin textos cortados.

## Hallazgos
**H1 (medio): en Ubuntu la primera orden del proyecto no existe.** Sin entorno virtual, `python` da «orden no encontrada» (me pasó). En `s-sint-base`:
- actual: «`sintactico.py`; probá antes el léxico con `python -c "from lexico import separar; print(separar('sea x = 2'))"`.»
- nuevo: «`sintactico.py`; probá antes el léxico con `python -c "from lexico import separar; print(separar('sea x = 2'))"`. Si en Linux dice que `python` no existe, usá `python3` acá y en todas las órdenes que siguen; en Windows, `py`.»

En `s-arrancar`, «Corré `python chispa.py adivina.chispa` (en Windows, `py`).» queda igual.

**H2 (medio): hay programas que vuelcan una pantalla de Python**, contra «convierte cualquier falla en un mensaje». mostrar el resultado de 14 vueltas de `x = x * x` desde 10 (`ValueError: Exceeds the limit (4300 digits)`), escribir un número de 5000 cifras y abrir un archivo que no es UTF-8. En `s-arrancar`, en `chispa.py`:
- actual:
```python
    except RecursionError:
```
- nuevo:
```python
    except (ValueError, OverflowError, MemoryError) as e:
      sys.exit(f"Error: no pude seguir: {e}")
    except RecursionError:
```
Probado con los tres casos (sin provocar `MemoryError`).

**H3 (medio): el manual omite dos reglas que cambian lo que se puede escribir.** Una función sin `devolver` corta con `'f' terminó sin 'devolver'`, aunque se la llame sola (mi segundo programa). Y no dice qué variables ve una función. En `s-diseno`:
- actual: «`funcion` va fuera de todo bloque; internas»
- nuevo: «`funcion` va fuera de todo bloque y siempre tiene que terminar en `devolver`, aunque nadie use el valor; dentro de ella, `sea` crea variables propias y `=` cambia la propia o, si no hay, la de afuera; internas»

**H4 (menor): un archivo con BOM falla en la línea 1** (`no entiendo el carácter '\ufeff'`); algunos editores de Windows lo agregan. En `chispa.py`: `encoding="utf-8"` → `encoding="utf-8-sig"`. Probado.

**H5 (menor): «recibe 1 datos».** En `s-funciones`:
- actual: `raise ErrorChispa(linea, f"'{nombre}' recibe {cuantos} datos y le pasaste {len(valores)}")`
- nuevo: `raise ErrorChispa(linea, f"'{nombre}' recibe {cuantos} {'dato' if cuantos == 1 else 'datos'} y le pasaste {len(valores)}")`

**H6 (menor): `funcion f(a, a)` se acepta en silencio** y gana el segundo. En `s-sint-bloques`:
- actual: `      parametros.append(self.nombre())`
- nuevo:
```python
      p = self.nombre()
      if p in parametros:
        raise ErrorChispa(linea, f"el parámetro '{p}' está repetido")
      parametros.append(p)
```
H5 y H6 probados; `pruebas.py` sigue en OK.

**H7 (menor): 45 a 70 h no se sostiene con todo el código publicado**; la cifra es para escribirlo (lo dice `FUENTES`, no el proyecto). En `s-diseno`, al final del detalle agregar: «Las horas de este proyecto suponen que intentás cada paso antes de mirar el código; copiándolo es mucho menos.»

Estado del proyecto: OBSERVADO (0 graves, 3 medios, 4 menores abiertos)

## Cierre de ronda 2
Sobre `bec87cf` (2026-12-25). Armado de nuevo desde una carpeta vacía: pruebas intermedias, `pruebas.py` OK y `adivina.chispa` ganado. Casos nuevos: número enorme (calculado y escrito), archivo no UTF-8, BOM, parámetro repetido y «recibe 1 dato»: todos dan un mensaje o corren.
**MANUAL.md a ciegas:** como yo ya conocía el código, le di a un agente nuevo solo el ejemplo y las reglas de `s-diseno`. Su programa de 20 líneas corrió a la primera. Tuvo que adivinar, entre otras: cómo se usa `mostrar` (solo por el ejemplo), si hay `sino` (no lo usó), precedencia, `+` con números, si `azar` incluye los extremos y el menos unario. No es una persona.
H1 a H7: **cerrados**.

**H8 (menor, nuevo): las reglas no nombran `mostrar` ni `sino`.** En `s-diseno`: actual «y `=` la cambia; las llaves»; nuevo «y `=` la cambia; `mostrar x` escribe; `si` admite `sino { }`; las llaves».

**H9 (menor, nuevo): la nota de las horas quedó dentro de las reglas del manual.** En `s-diseno` borrar « Las horas suponen intentar antes de copiar.» y agregar al final de `resumen`: « Las horas suponen que intentás cada paso antes de mirar el código.» Con H8 y H9, `s-diseno` queda en 1196 (tope 1200) y `resumen` en 216 (tope 240).

**H10 (menor, nuevo): el mensaje de uso dice `python`.** En `chispa.py` (`s-arrancar`): actual «Uso: python chispa.py PROGRAMA.chispa»; nuevo «Uso: python3 chispa.py PROGRAMA.chispa».

Estado del proyecto: OBSERVADO (0 graves, 0 medios, 3 menores abiertos)

## Cierre final (2026-12-25, director)
Los hallazgos menores de la ronda 2: aplicados con el texto exacto del verificador.

Estado del proyecto: APROBADO · 0 abiertos
