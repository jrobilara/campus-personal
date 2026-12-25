# Verificación F4: proyecto «El eco de tu pieza»

- **Proyecto:** `el-eco-de-tu-pieza` (commit b4c78bd)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Armado desde una carpeta vacía con el código sacado del YAML ya leído, en el orden del texto; grabaciones **sintéticas** (ruido que decae, T60 0,4 / 0,6 / 1,4 s) con Python 3.12.3. Se rompió el código a propósito y se midió `t60` con ruido, continua y pasos al final. No se grabó ningún lugar real ni se probó con un celular.

## Lo comprobado
| # | Afirmación | Cómo | Resultado | Nota |
|---|---|---|---|---|
| 1 | Los 11 bloques se arman en orden; `prueba.py` imprime los tres «bien»; `escuchar.py`, `medir.py`, `ciego.py` corren | ejecutado | ✅ | medidos 0,60 / 1,40 / 0,38 s |
| 2 | «Puede tardar medio minuto por lugar» | medido: 37 s los tres, con 5 s de voz (Ryzen 5 3450U) | ✅ | |
| 3 | Sacar `.conjugate()` hace fallar la prueba | ejecutado | ✅ | |
| 4 | Más de 10.000 millones de multiplicaciones; 1 de 6 al azar | cálculo | ✅ | |
| 5 | Salida = convolución; largo N+M−1 (Smith cap. 6) | pasaje leído en el original | ✅ | |
| 6 | Convolución por FFT con relleno de ceros (cap. 18) y FFT por pares e impares (cap. 12) | pasaje leído | ✅ | |
| 7 | Integral de Schroeder (J. O. Smith, EDC) | pasaje leído | ⚠️ | la página no da el método −5 a −25 dB: E4 |
| 8 | `wave` de la biblioteca estándar | pasaje leído | ⚠️ | E6 |
| 9 | Globos, volumen, privacidad | oficio | ✅ | |
| 10 | Magnitud, horas, costo, temas | criterio propio | ✅ | practica los tres temas |

**Rotos a propósito que las pruebas NO notan:** `while n < len(x)` (relleno de ceros insuficiente, E3), quitar la resta del ruido en `caida`, no quitar la continua, −15 en vez de −25 dB, ignorar el estéreo. Sí notan: −40 en vez de −60, umbral de recorte 20×, largo de salida de la convolución directa.

## Hallazgos abiertos

**E1 (grave): `t60` publica un número falso sin avisar.** Pasos `s-t60` y `s-tabla`. El error «no baja 25 dB» casi nunca salta: la integral de Schroeder de una señal finita siempre termina cayendo. Medido con un eco de 0,8 s: ruido 0,01 → 0,58 a 0,68 s; 0,03 → 0,36 s; 0,1 → 0,04 s, todos sin error. Solo ruido → `StopIteration`. Corrección (probada: `prueba.py` pasa y los casos de más arriba quedan rechazados; a 35 dB el error es de 7 % o menos). Usa `eco.piso`, de E2: van juntos. Paso nuevo `s-margen` después de `s-t60`, título «Antes de creerle: ¿hay margen?»:

~~~markdown
Con poco golpe o mucho ruido, `t60` igual devuelve un número, y es falso (con 28 dB de margen midió 0,6 s donde había 0,8). `margen` dice cuántos dB sobresale el golpe del ruido: pedí 35 o más.

Agregá a `eco.py`:

```python
def margen(respuesta, fs, ruido):
    paso = fs // 100
    pico = max(rms(respuesta[i:i + paso]) for i in range(0, len(respuesta), paso))
    return 20 * math.log10(pico / ruido)
```
~~~

y en `s-tabla` el detalle queda (1062 caracteres):

~~~markdown
Antes de creerle a la medición, probala con un eco inventado de duración conocida. Agregá a `prueba.py`:

`prueba.py`:

```python
for real in (0.3, 0.8):
    fs = 8000
    x = [azar.gauss(0, 0.3) * 10 ** (-3 * i / fs / real) + azar.gauss(0, 0.001)
         for i in range(int(1.5 * fs))]
    x += [azar.gauss(0, 0.001) for _ in range(fs)]
    r = eco.recortar(x, fs)
    assert eco.margen(r, fs, eco.piso(x, fs)) > 35
    medido = eco.t60(r, fs, eco.piso(x, fs))
    assert abs(medido - real) < 0.1 * real, (real, medido)
print("t60: bien")
```

Después, `medir.py`:

```python
import eco

for lugar in ["bano", "escalera", "cocina"]:
    x, fs = eco.leer(f"golpe_{lugar}.wav")
    r, n = eco.recortar(x, fs), eco.piso(x, fs)
    m = eco.margen(r, fs, n)
    print(lugar, f"{eco.t60(r, fs, n):.2f} s" if m >= 35 else f"repetir: {m:.0f} dB")
```

Corré `python3 medir.py` y armá una tabla: lugar, volumen aproximado (largo × ancho × alto), qué hay en las paredes y tiempo medido. Repetí el golpe dos veces por lugar: la diferencia entre ambos es tu incertidumbre.
~~~

**E2 (medio): el ruido se mide justo donde la persona camina hasta el celular.** `s-grabar` pide un segundo de silencio y después hay que ir a parar la grabación (a «un par de metros»): esos pasos y el toque quedan en los últimos 0,5 s. Medido con un golpe de ruido al final: la respuesta se recorta a 0,15 s y `t60` da 0,25 s donde había 0,8. Corrección (probada: da 0,81 s), `s-recortar` (1171 caracteres); usar `eco.piso(x, fs)` en `medir.py` y `prueba.py`, como en E1:

~~~markdown
Antes del golpe hay silencio y después del eco, ruido: los dos sobran. `rms` mide el valor eficaz de un tramo. `recortar` quita el nivel continuo, arranca 1 ms antes de la primera muestra que llega a un cuarto del pico, avanza de a 50 ms mientras el tramo siga a más del doble del ruido (`piso`: el medio segundo más callado, para que no cuenten tus pasos al parar la grabación) y apaga suavemente el final.

Agregá al final de `eco.py`:

```python
def rms(x):
    return math.sqrt(sum(v * v for v in x) / len(x))

def piso(x, fs):
    a = fs // 2
    return min(rms(x[i:i + a]) for i in range(0, len(x) - a + 1, fs // 10))

def recortar(x, fs):
    media = sum(x) / len(x)
    x = [v - media for v in x]
    pico = max(abs(v) for v in x)
    inicio = next(i for i, v in enumerate(x) if abs(v) >= 0.25 * pico)
    inicio = max(0, inicio - fs // 1000)
    ruido = piso(x, fs)
    ancho = fs // 20
    fin = inicio + ancho
    while fin + ancho <= len(x) and rms(x[fin:fin + ancho]) > 2 * ruido:
        fin += ancho
    respuesta = x[inicio:fin]
    cola = min(ancho, len(respuesta))
    for i in range(cola):
        respuesta[-1 - i] *= i / cola
    return respuesta
```
~~~

**E3 (medio): la prueba no detecta el error central de la FFT.** `s-comparar`: con `a` de 300 y `b` de 77 muestras, rellenar solo hasta `len(x)` da el mismo `n = 512`, y la prueba pasa. Corrección (probada: falla con ese error y pasa con el código bueno): cambiar `range(300)` por `range(250)`.

**E4 (medio): la cita no respalda el método de medición.** `s-t60`, fuente `edc`: la página define la curva de decaimiento y la atribuye a Schroeder, pero no dice «de −5 a −25 dB y se extrapola» (eso es el T20 de ISO 3382; de oficio, norma no abierta). Texto propuesto, en lugar de la oración entera: «Se mide de −5 a −25 dB (T20, de oficio) y se extrapola.»

**E5 (menor): una continua en la grabación falsea la medición.** `medir.py` calcula el ruido sin quitar la media (con continua 0,02: 0,50 s en vez de 0,8). Con `piso` de E2 sigue igual; en `s-wav`, cambiar el `return` de `leer` por:
`x = [v / 32768 for v in crudo[::canales]]` / `media = sum(x) / len(x)` / `return [v - media for v in x], fs`.

**E6 (menor): «Python 3.10 o posterior».** Antes de 3.12, `wave` no abre encabezados `WAVE_FORMAT_EXTENSIBLE` (documentación oficial, nota de versión 3.12), que algunos grabadores usan. Texto: «PC con Python 3.12 o posterior».

**E7 (menor): «dos veces cada uno» sin decir cómo.** `medir.py` solo lee `golpe_<lugar>.wav`. Agregar en `s-tabla`: «Para la segunda medida, renombrá el archivo anterior y volvé a correrlo».

**Sin comprobar:** grabaciones reales, celulares, Windows, y si hay frases calcadas fuera de los pasajes abiertos.

Estado del tema: OBSERVADO · 7 abiertos

## Respuesta del autor

Aplicados los 7. Corrido desde carpeta vacía con grabaciones sintéticas (ninguna real).

- **E1:** el control quedó **dentro de `t60`** (se niega con menos de 35 dB), no solo en `medir.py`. Paso nuevo `s-margen`; la prueba va en `s-probar-t60`.
- **E2:** `piso` (medio segundo más callado). Además `recortar` se niega si el sonido no vuelve al silencio (grabación cortada). Con ruido muy cambiante puede pedir repetir de más.
- **E3:** `range(250)`. **E4, E6, E7:** texto. **E5:** `leer` quita la continua.
- La prueba falla si se saca: el control de margen, el de grabación cortada, `piso`, el factor −60, o se rompe la FFT (conjugado, relleno, largo). No falla si el límite −25 pasa a −10: con una caída exponencial pura la pendiente es la misma.

## Cierre de ronda 2 (2026-12-25, `git show 8a333f2`)

Armado de nuevo desde carpeta vacía con el código del YAML: los tres «bien», `escuchar.py`, `medir.py` (0,60 / 1,40 / 0,38 s) y `ciego.py` corren. Esquema `esquemaProyecto`: pasa. Grabaciones sintéticas.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| E1 (grave) | CERRADO | `t60` se niega a 28, 21 y 0 dB; mide dentro de 10 % a 39 dB o más |
| E2 | CERRADO | con pasos al final mide 0,78 s por 0,8; grabación cortada antes de apagarse: avisa |
| E3 | CERRADO | la prueba falla con `while n < len(x)` |
| E4 a E7 | CERRADOS | textos en el YAML; `leer` quita la continua |
| Lo que la prueba promete | ✅ | falla sin conjugado, con relleno corto, con el control en 0 o 25 dB, sin `piso`, sin aviso de corte y con −40. No nota quitar la resta del ruido, −10 en vez de −25 ni quitar la continua (no lo promete) |

**N1 (menor): justo por encima de 35 dB un eco corto sale bajo.** Lo arrastra el umbral que propuse en E1. 12 semillas por caso: eco de 0,3 s con unos 36 dB de margen, error de −13 a −21 % (0,8 s: hasta −10 %); con 39 dB, hasta −8 %. En `s-margen`, texto actual: «Vas a exigir 35 o más.» Texto nuevo: «Vas a exigir 35 o más; apenas por encima, en un lugar de eco corto el tiempo puede salir hasta un 20 % bajo, así que si podés buscá 40.»

**Sin comprobar:** si una pieza real con un celular llega a 35 dB (con un globo lo espero, de oficio). Si no llega, el programa dice «golpe más fuerte o menos ruido».

Estado del tema: OBSERVADO · 1 abierto

## Cierre final (2026-12-25, director)
Aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
