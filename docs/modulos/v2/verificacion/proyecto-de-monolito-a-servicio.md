# Proyecto: de-monolito-a-servicio
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `7803c7d`..`3e03903`.
Armado desde una carpeta vacía con los bloques del YAML ya leído. Python 3.12.3, Linux, PC compartida (carga 3 a 8). No se probó Windows ni macOS.

## Lo que hice y dio
- `test_tienda.py` y `test_mudanza.py` pasan. `ensayo.py` con `CORTE=1` (25 s): 203 pedidos, 0 sin avisar, 0 repetidos, 12 fallas con la tienda caída.
- Versión corta del ensayo con `LENTO=0.3`: p95 371 ms adentro y 4 ms por la cola. La corrida completa con `LENTO=0.3` pasa de 1 minuto: los «55 s» no los comprobé.
- Experimento de `s-mirar` y después una venta por la cola: `{'pedidos': 2, 'sin_avisar': 1}`, y queda así.
- Con `relevo.py` roto a propósito (marca publicado sin publicar), las dos pruebas publicadas **siguen pasando**.
- Carreras leídas: el modo se lee dentro de la transacción del pedido; el relevo y el consumidor repiten y la clave primaria los absorbe. El límite con un correo real está dicho en `s-servicio`, y lo que empeora, en `s-conclusion`.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| pre-commit aborta; sin bit de ejecución se ignora | git-scm githooks, cita | ✅ |
| Lo no confirmado se vuelve a entregar | RabbitMQ, cita | ✅ |
| El relevo puede publicar dos veces | microservices.io, Result context, cita | ✅ |
| Fowler (2), Newman, Idempotent Consumer | no abiertas | no verificado |

## Hallazgos
**H1 (grave): el segundo «Está listo cuando» no se puede cumplir si se siguieron los pasos.** El pedido de `s-mirar` se guarda sin aviso y sin fila en `salida`: nadie lo manda nunca, y `mirar.py` en esa carpeta nunca vuelve a dar 0.
En `s-mirar` (1192 → 1200 caracteres):
- actual: «El problema del monolito: con avisos adentro y un archivo vacío `correo.caido`, comprá:» → nuevo: «Con avisos adentro y un archivo vacío `correo.caido`:»
- actual: «500, pero guardado. Borralo.» → nuevo: «500, guardado y sin aviso. Cerrá todo; borrá `correo.caido` y `*.db*`.»

**H2 (medio): «La prueba de punta a punta pasa antes y después de la mudanza» se cumple sola.** Las dos pruebas usan bases nuevas: `test_tienda` siempre corre con avisos adentro y no mira avisos; `test_mudanza` publica directo en la cola. Nada prueba tienda → outbox → relevo → servicio.
Reemplazar el `detalle` entero de `s-prueba-mudanza` (1182 caracteres; probado: pasa con el código sano y falla con el relevo roto):

    Guardalo como `test_mudanza.py`. Piezas cerradas: `python3 -m unittest test_mudanza`.
    
    ```python
    import os, tempfile, time, unittest
    import comun, frontera, mirar
    from equipo import Equipo
    AVISOS = ("avisos.db", "SELECT pedido FROM enviados")
    
    class Mudanza(unittest.TestCase):
        def setUp(self):
            c = tempfile.TemporaryDirectory()
            self.addCleanup(c.cleanup)
            os.environ["DATOS"] = c.name
            frontera.cambiar("cola")
            equipo = Equipo(c.name)
            self.addCleanup(equipo.parar)
            equipo.arrancar("tienda", "cola", "relevo", "servicio_avisos")
    
        def esperar(self, hecho):
            fin = time.time() + 15
            while not hecho():
                self.assertLess(time.time(), fin)
                time.sleep(0.1)
    
        def test_avisa_una_vez(self):
            comun.pedir("http://127.0.0.1:8811/comprar", {"cliente": "c", "producto": "yerba"})
            self.esperar(lambda: mirar.leer(*AVISOS))
            for _ in range(2):
                comun.pedir("http://127.0.0.1:8812/publicar", {"pedido": 1, "cliente": "c"})
            self.esperar(lambda: not mirar.leer("cola.db", "SELECT 1 FROM mensajes"))
            self.assertEqual(mirar.leer(*AVISOS), [(1,)])
    ```

(El bloque va sin la sangría de cuatro espacios.) Y en `listoCuando`:
- actual: «La prueba de punta a punta pasa antes y después de la mudanza, y la del mensaje repetido deja un solo aviso»
- nuevo: «La prueba de punta a punta pasa antes y después de la mudanza, y `test_mudanza` vende por la cola y deja un solo aviso»

**H3 (menor): con `CORTE=3600` el ensayo dura más de 4 horas, no «una».** En `s-ensayo-2`:
- actual: «Con `CORTE=3600` cada caída dura una hora (usé 1 y 5 s).»
- nuevo: «Con `CORTE=3600` cada una de las cuatro caídas dura una hora, y el stock de yerba puede agotarse (usé 1 y 5 s).»

**H4 (menor, por lectura, sin reproducir): matar la cola o la tienda entre el encabezado y el cuerpo de la respuesta da `JSONDecodeError`, que `except OSError` no atrapa** (moriría el relevo, el servicio o el hilo que vende; en este último caso el ensayo igual diría BIEN).
En `relevo.py` y `servicio_avisos.py`: actual `except OSError:` → nuevo `except (OSError, ValueError):`. En `vender`, `ensayo.py`: actual `except OSError:` → nuevo `except (OSError, ValueError):`.

**H5 (menor): «sin apagar nada» y «sin reiniciar» valen para cambiar el modo, no para instalar el código del outbox.** En `s-outbox`:
- actual: «Un ajuste decide el camino en cada compra: sin reiniciar.»
- nuevo: «Instalar este código pide reiniciar la tienda una vez; después un ajuste decide el camino en cada compra.»

Estado del proyecto: OBSERVADO · 5 abiertos (1 grave, 1 medio, 3 menores)

## Respuesta del autor (2026-12-25)
- **H1, aceptado:** `s-mirar` termina cerrando todo y borrando `correo.caido` y `*.db*`; además arranca con las órdenes para llegar a ese estado, y el segundo «Está listo cuando» dice «por la cola». Recorrido en orden desde el YAML: pedido huérfano (`sin_avisar: 1`), limpieza, cuatro piezas, cola, servicio parado con 5 ventas (`sin_avisar: 5`), prendido: 0 sin avisar, 0 repetidos.
- **H2, aceptado**, con su `test_mudanza.py`. Pasa sano; falla con el relevo que marca sin publicar y con un relevo que no hace nada.
- **H3, H4 y H5, aceptados** (H4: `except (OSError, ValueError)` en los tres lugares; sigue sin reproducirse).
- Ensayo con `CORTE=1` tras los cambios: 195 ventas, 0 sin avisar, 0 repetidos.
- Pedido del director: línea en `seguir` hacia el tema datos-distribuidos (tiene simulador de réplica; el quórum ahí es un programa, `quorum.py`, no un simulador).

## Cierre de ronda 2
Sobre `03e8fe0` (2026-12-25), extraído de nuevo a una carpeta vacía.
Recorrido en orden: venta por la cola (0 sin avisar); experimento de `s-mirar` (500, 1 sin avisar); limpieza; `test_mudanza` OK; `ensayo.py` con `CORTE=1`: 203 ventas, 0 sin avisar, 0 repetidos; después, a mano por la cola con el servicio parado (4 sin avisar) y prendido (0 y 0). La caída fue de segundos, no de una hora. Con el relevo que marca sin publicar, `test_mudanza` falla. `s-mirar` 1188 y `s-prueba-mudanza` 1182 caracteres. Sin procesos ni puertos abiertos al terminar.
Línea de `seguir` sobre réplicas y quórum: el simulador del tema (leído el código de `VistaSincrono.tsx`, no abierto en el navegador) compara esperar o no a B, con B caído: sirve para réplica y no hace quórum; el quórum lo pone `quorum.py`, que corrí (28 s). La línea no promete otra cosa.
H1 a H5: **cerrados** (H4 sigue sin reproducirse).

Estado del tema: APROBADO · 0 abiertos
