# Proyecto: vida-en-paralelo
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `d71a089`.
Armado desde una carpeta vacía con los bloques del YAML. OpenJDK 17.0.21, Python 3.12.3, Ryzen 5 3450U compartido (carga 3 a 5). No se probó Windows, la instalación del JDK ni Python sin GIL.

## Lo que hice y dio
- Todo compila sin avisos (`-Xlint:all`). `Pruebas`: 3 `bien`, y 8 al agregar `s-igual`. Paralelo igual a secuencial con 1, 2, 3, 4 y 8 hilos, 97×131, 1000 generaciones con siembra en los bordes.
- `Carrera`: contador 1,1 a 3,6 millones y 26 000–28 000 celdas distintas, también limitado a 2 núcleos con `taskset`. `Ver` anima. `Medir`: 16 s.
- Cuentas de Amdahl (s = 0,20; 1,66; 3,29) y aceleraciones de las tablas: correctas.
- Python: 0,68 s con 1 hilo y 1,17 s con 4 (mismo sentido que el texto).

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Reglas de Life, parpadeador, planeador de ciclo 4 | SEP §2.5, cita | ✅ |
| La barrera corre la acción el último, happens-before | API 17, cita | ✅ |
| Carrera en un contador | OSTEP cap. 26 §26.3, texto del PDF | ✅ |
| Aceleración y Amdahl | Dive §14.4, resumen (la fórmula es imagen) | ✅ |
| PEP 703: GIL por defecto, `--disable-gil` opcional | PEP, cita | ✅ |
| PEP 779: soportado y opcional en 3.14, no por defecto | PEP y What's New 3.14 (cuerpo leído, no solo el título) | ✅ |
| GIL y cálculo puro en hilos | doc de `threading`, cita | ✅ |
| Cómo saber qué build tenés | howto free-threading (doc 3.15.3), cita | ❌ H2 |

## Hallazgos
**H1 (medio): el rango esperado no se cumple ni en la PC del autor.** Con 2 hilos medí 1,23, 1,25 y 1,54; con 1 hilo, de 0,81 a 0,96. En `s-amdahl`:
- actual: «Los tuyos van a ser otros: está bien si 1 hilo da cerca de 1 y 2 hilos entre 1,3 y 2. Si 1 hilo da muy distinto de 1, repetí con la PC más tranquila.»
- nuevo: «Los tuyos van a ser otros y cambian de una corrida a otra: en otras tres, en la misma PC, 2 hilos dieron entre 1,2 y 1,6 y 1 hilo entre 0,8 y 1. Lo que tiene que verse es que con 2 hilos tarda menos que con 1. Si no, repetí con la PC más tranquila.»

**H2 (medio): `sys._is_gil_enabled()` no dice qué Python tenés.** Dice si el candado está puesto en ese proceso; en la variante sin GIL también puede dar `True` (`PYTHON_GIL=1` o una extensión que lo reactiva). En `s-python`:
- actual: «Para saber cuál tenés, en 3.13 o posterior: `python -c "import sys; print(sys._is_gil_enabled())"`; `True` significa que el candado está puesto.»
- nuevo: «Para saber cuál tenés: `python3 -c "import sysconfig; print(sysconfig.get_config_var('Py_GIL_DISABLED'))"` (en Windows, `py`); `1` es la compilación sin GIL; `0` o `None`, la habitual. En 3.13 o posterior, `sys._is_gil_enabled()` dice además si el candado está puesto en ese momento: la variante sin GIL puede volver a ponerlo si una extensión no está preparada.»

La primera orden imprimió `None` en Python 3.12.3; no se probó una compilación sin GIL.

**H3 (menor): la medición de Python no se puede repetir, falta el programa.** En `s-python`:
- actual: «Sumar `i % 7` ocho millones de veces con Python 3.12.3 dio 0,93 s con un hilo y 1,20 s repartido en cuatro.»
- nuevo: «Sumar `i % 7` ocho millones de veces con Python 3.12.3 dio 0,93 s con un hilo y 1,20 s repartido en cuatro. Con `hilos.py` podés repetirlo:» seguido de este bloque (probado):
```python
import threading
import time

def sumar(desde, hasta, res, k):
    s = 0
    for i in range(desde, hasta):
        s += i % 7
    res[k] = s

n = 8_000_000
for h in (1, 4):
    res = [0] * h
    t0 = time.time()
    equipo = [threading.Thread(target=sumar, args=(n * k // h, n * (k + 1) // h, res, k)) for k in range(h)]
    for t in equipo:
        t.start()
    for t in equipo:
        t.join()
    print(h, "hilos", round(time.time() - t0, 2), "s")
```

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 1 menor abierto)

## Cierre de ronda 2
Sobre `bec87cf` (2026-12-25). Armado de nuevo desde una carpeta vacía: 8 `bien`, `Carrera` falla como debe, `Medir` dio 1,41 con 2 hilos; `hilos.py` 0,85 y 1,27 s; la orden de `sysconfig` imprimió `None`. Sin probar: Python sin GIL, Windows.
H1, H2 y H3: **cerrados**. Quedan dos de redacción en `s-python` (con ambos cambios queda en 1149 caracteres, tope 1200).

**H4 (menor, nuevo): «Ahí» apunta al Python equivocado.** Viene después de «en la habitual», y en 3.12 `sys._is_gil_enabled()` ni existe. actual «Ahí, `sys._is_gil_enabled()`»; nuevo «En la sin GIL, `sys._is_gil_enabled()`».

**H5 (menor, nuevo): no dice que hay que guardar el programa.** actual «se usa `multiprocessing`. Probalo con `python3 hilos.py` (en Windows, `py`):»; nuevo «se usa `multiprocessing`. Para verlo, guardá esto como `hilos.py` y corré `python3 hilos.py` (en Windows, `py`):».

Estado del proyecto: OBSERVADO (0 graves, 0 medios, 2 menores abiertos)

## Cierre final (2026-12-25, director)
Los hallazgos menores de la ronda 2: aplicados con el texto exacto del verificador.

Estado del proyecto: APROBADO · 0 abiertos
