# Validación final: los 6 proyectos de arquitecturas y software

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 6d4a384

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| romper-a-proposito | 0 | 0 | 2 |
| acortador-de-links | 0 | 0 | 1 |
| de-monolito-a-servicio | 0 | 1 | 1 |
| la-vaquita | 0 | 1 | 2 |
| pagina-que-se-publica-sola | 0 | 1 | 0 |
| app-para-alguien-real | 1 | 0 | 2 |

**Antes de publicar hay que aplicar A1** (borra datos reales de quien usa la app); los demás no son peligrosos.

Los bloques son literales, con su sangría. Por script: cada «Actual» aparece una sola vez en su archivo, y los seis archivos con todos los cambios puestos pasan `esquemaProyecto` (paso más largo: 1200 de 1200, `s-prueba-mudanza`). El código se volvió a sacar de los YAML cambiados y las pruebas de los seis pasan.

## Hallazgos

### A1 · GRAVE · `depurar` puede borrar turnos futuros

`src/content/proyectos/app-para-alguien-real.yaml`, `s-borrar` y `s-reglas-2`. Desde Python 3.11, `date.fromisoformat` acepta también `20270101` y `2027-W01-1` (docs de `datetime`, leída). El código valida la fecha pero compara el texto como vino, y `"2027-12-20" < "20270101"` es cierto porque el guion va antes que los números. Corrido desde el YAML con turnos el 1/3/2027, el 20/12/2027 y en 2028: `depurar 20270101 --si` tenía que borrar 0 y borró los 2 de 2027, para siempre. Por lo mismo, `ver 20270301` muestra vacío un día ocupado, justo lo que el comentario promete evitar. Con el cambio, borra 0 y muestra el turno. Son dos cambios.

**Actual:**

```text
          datetime.date.fromisoformat(antes_de)
```

**Nuevo:**

```text
          antes_de = datetime.date.fromisoformat(antes_de).isoformat()
```

**Actual:**

```text
          datetime.date.fromisoformat(dia)      # una fecha mal escrita no es un día libre
```

**Nuevo:**

```text
          dia = datetime.date.fromisoformat(dia).isoformat()      # una fecha mal escrita no es un día libre
```

### A2 · MENOR · «Borra para siempre» depende de cómo se compiló SQLite

`src/content/proyectos/app-para-alguien-real.yaml`, `s-modelo`. SQLite trae `secure_delete` normalmente apagado (sqlite.org, `pragma.html`): lo borrado sigue dentro del archivo hasta que se pisa. Probado: con OFF el nombre borrado se encuentra leyendo el `.db`; con ON, no. El Python de esta PC lo trae prendido; en otras no lo sé. Importa porque el paso promete olvidar a quien lo pide.

**Actual:**

```text
          con.execute("PRAGMA foreign_keys = ON")
```

**Nuevo:**

```text
          con.execute("PRAGMA foreign_keys = ON")
          con.execute("PRAGMA secure_delete = ON")     # lo borrado se pisa con ceros
```

### A3 · MENOR · Dos personas con el mismo nombre son una sola, y falta el `.gitignore`

`src/content/proyectos/app-para-alguien-real.yaml`, `s-reglas` y `s-modelo`. `nombre` es único: dos «Juan Pérez» comparten ficha, y cuando uno pide que lo olviden, el turno del otro queda como «borrado 1» (leído en el código). Aparte, Seguridad dice «nunca reales en tu repositorio», pero ningún paso ignora `turnos.db` ni los CSV, que quedan en la carpeta del código. Son dos cambios.

**Actual:**

```text
      A continuación. Ninguna función imprime ni sabe de botones.
```

**Nuevo:**

```text
      A continuación. Ninguna función imprime ni sabe de botones. Dos personas con el mismo nombre quedan como una sola, y olvidar a una borra el nombre de la otra: acordá cómo distinguirlas (apellido, inicial).
```

**Actual:**

```text
tu caso cambia las tablas, no la forma. Guardalo como `datos.py`.
```

**Nuevo:**

```text
tu caso cambia las tablas, no la forma. Si usás Git, antes que nada poné `*.db` y `*.csv` en `.gitignore`. Guardalo como `datos.py`.
```

### M1 · MEDIO · Las pruebas pasan aunque el servicio pierda avisos

`src/content/proyectos/de-monolito-a-servicio.yaml`, `s-prueba-mudanza`. La idea central de `s-servicio` es confirmar recién después de mandar. Invertí esas dos líneas (confirma y después manda): `test_mudanza` pasa y `ensayo.py` con `CORTE=1` termina en «BIEN: cada pedido avisado una sola vez». Así, un correo caído pierde avisos sin que nada lo muestre. La prueba nueva arranca con el correo caído, exige que los dos mensajes sigan en la cola y recién entonces lo levanta. Pasa con el código publicado; falla con el orden invertido, con el relevo que marca sin publicar y sin la clave primaria. El paso queda en 1200 caracteres justos. Son cuatro cambios en el mismo paso, y van juntos.

**Actual:**

```text
      AVISOS = ("avisos.db", "SELECT pedido FROM enviados")
```

**Nuevo:**

```text
      COLA = ("cola.db", "SELECT 1 FROM mensajes")
```

**Actual:**

```text
              os.environ["DATOS"] = c.name
              frontera.cambiar("cola")
```

**Nuevo:**

```text
              os.environ["DATOS"] = c.name
              open(c.name + "/correo.caido", "w").close()
              frontera.cambiar("cola")
```

**Actual:**

```text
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

**Nuevo:**

```text
          def test_avisa_una_vez(self):
              comun.pedir("http://127.0.0.1:8811/comprar", {"cliente": "c", "producto": "yerba"})
              comun.pedir("http://127.0.0.1:8812/publicar", {"pedido": 1, "cliente": "c"})
              time.sleep(2)
              self.assertEqual(len(mirar.leer(*COLA)), 2)
              os.remove(os.environ["DATOS"] + "/correo.caido")
              fin = time.time() + 9
              while mirar.leer(*COLA):
                  self.assertLess(time.time(), fin)
                  time.sleep(1)
              self.assertEqual(mirar.leer("avisos.db", "SELECT pedido FROM enviados"), [(1,)])
```

**Actual:**

```text
    titulo: "Vendé por la cola y repetí el mensaje"
```

**Nuevo:**

```text
    titulo: "Vendé por la cola: el correo caído y un mensaje repetido"
```

### M2 · MENOR · La conclusión no queda donde la vea quien mira tu trabajo

`src/content/proyectos/de-monolito-a-servicio.yaml`, `s-conclusion`. El valor para mostrar está en la medición y la decisión, y el texto las deja en una página suelta. Es criterio, no una medición.

**Actual:**

```text
Escribí una página: qué dolor tenías,
```

**Nuevo:**

```text
Escribí una página y ponela como `README.md` del repositorio, que es lo primero que lee quien evalúa tu trabajo: qué dolor tenías,
```

### V1 · MEDIO · Ninguna prueba mira cómo se muestra la plata

`src/content/proyectos/la-vaquita.yaml`, `s-prueba-plata`. `pesos` es lo que leen tus amigos y no tiene prueba. Cambiando `{resto:02}` por `{resto}`, 7,05 sale «7,5» y las 9 pruebas pasan; sacando el `abs`, las deudas salen con otro monto y también pasan. Con el agregado las dos roturas se detectan, y siguen siendo 9.

**Actual:**

```text
                      self.assertEqual(vaquita.a_centavos(texto), esperado)
```

**Nuevo:**

```text
                      self.assertEqual(vaquita.a_centavos(texto), esperado)
              self.assertEqual([vaquita.pesos(c) for c in (5, 705, -74133)], ["0,05", "7,05", "-741,33"])
```

### V2 · MENOR · El cuarto caso en papel se contradice

`src/content/proyectos/la-vaquita.yaml`, `s-ejemplos`. Si alguien puso de más, le deben. «No le deben nada a nadie» no se entiende, y es uno de los cinco requisitos.

**Actual:**

```text
(4) alguien puso de más y no le deben nada a nadie;
```

**Nuevo:**

```text
(4) alguien puso justo su parte: ni debe ni le deben;
```

### V3 · MENOR · El error más común al cargar sale en inglés

`src/content/proyectos/la-vaquita.yaml`, `s-archivo`. Olvidarse el último `;` da «línea 2: not enough values to unpack (expected 4, got 3)». Corrido.

**Actual:**

```text
                  pago, monto, _, entre = [c.strip() for c in linea.split(";")]
```

**Nuevo:**

```text
                  if linea.count(";") != 3:
                      raise ValueError("van cuatro datos separados por tres ;")
                  pago, monto, _, entre = [c.strip() for c in linea.split(";")]
```

### P1 · MEDIO · El correo se configura antes de que exista el repositorio

`src/content/proyectos/pagina-que-se-publica-sola.yaml`, `s-antes`. El texto pide `git config user.email` «en esta carpeta» y recién después `git init`. En ese orden Git contesta «no en un directorio git» (corrido), y quien sigue de largo publica su correo personal en el historial. Tampoco dice que el nombre también queda en cada commit.

**Actual:**

```text
Tu correo queda en cada commit: en GitHub activá la privacidad del correo y usá su dirección `noreply`, con `git config user.email` en esta carpeta.
```

**Nuevo:**

```text
Tu nombre y tu correo quedan en cada commit. En GitHub activá la privacidad del correo y copiá su dirección `noreply`. Después, en esta carpeta:
```

**Actual:**

```text
      git init -b main
```

**Nuevo:**

```text
      git init -b main
      git config user.name "EL-NOMBRE-QUE-QUIERAS-MOSTRAR"
      git config user.email TU-DIRECCION-NOREPLY
```

**Actual:**

```text
Antes del primer push mirá `git status` y `git log -p`.
```

**Nuevo:**

```text
Antes del primer push mirá `git status` y `git log -p`: en «Author» tiene que estar la dirección `noreply`.
```

### R1 · MENOR · No se prueba qué pasa si el pedido de prueba falla

`src/content/proyectos/romper-a-proposito.yaml`, `s-prueba-2`. Si en `llamar` se saca el `prueba or`, un pedido de prueba fallido deja el circuito en semiabierto para siempre: el servicio no vuelve nunca, y la prueba publicada pasa. Con el agregado falla. La prueba tarda 1,4 s más.

**Actual:**

```text
              self.estado["modo"] = "sano"
              time.sleep(1.1)
```

**Nuevo:**

```text
              time.sleep(1.1)
              self.pedir()                      # sigue colgado: la prueba falla y se reabre
              self.assertEqual(self.cambios[-2:], ["semiabierto", "abierto"])
              self.estado["modo"] = "sano"
              time.sleep(1.1)
```

### R2 · MENOR · La tabla y el gráfico no terminan en nada para mostrar

`src/content/proyectos/romper-a-proposito.yaml`, `s-leer`. Mismo criterio que M2.

**Actual:**

```text
Anotá cuál elegirías y por qué,
```

**Nuevo:**

```text
En un `README.md`, con la tabla y el gráfico, anotá cuál elegirías y por qué,
```

### L1 · MENOR · La barrera que permite abrirlo a la red no se comprueba

`src/content/proyectos/acortador-de-links.yaml`, `s-cache`. `--solo-redirigir` es lo único que impide crear links desde el wifi. Sacando ese control, las 5 pruebas pasan. Con el código publicado, el comando de creación contra la copia da `HTTP Error 405` (corrido).

**Actual:**

```text
      Para el QR en tu wifi: definí `HOST`
```

**Nuevo:**

```text
      Antes de abrir nada a la red, repetí el comando que crea un link, contra 8803: tiene que dar error 405. Para el QR en tu wifi: definí `HOST`
```

## Qué se comprobó

- **Armado en el orden del texto**, desde carpetas vacías: los seis, con el código sacado del YAML leído. Las pruebas publicadas pasan en todos. `ensayo.py` con `CORTE=1`: 203 pedidos, 0 sin avisar, 0 repetidos. Python 3.12.3, Linux.
- **Pruebas contra código roto a propósito:** 20 roturas en cuatro proyectos (sin contar las repetidas tras los cambios). De ahí salen M1, V1, R1 y L1. Quedan sin detectar, y no propongo cambio: que el aviso se anote en otra transacción que el pedido (`frontera.py`), que `saldos` no rote el centavo, que falte el azar entre reintentos, que falten `no-store` o la caché en el acortador, y el número de línea en los errores de la vaquita.
- **Plata:** 1 centavo entre tres, una lista de gente que cambia a mitad del archivo, nombres repetidos (avisa), archivo vacío. Los saldos cierran.
- **GitHub:** la página «custom workflows» muestra hoy `checkout@v6`, `upload-pages-artifact@v4` y `deploy-pages@v4`, con `pages: write`, `id-token: write`, `needs` y `github-pages`: coincide con el flujo. `checkout` ya va por v7.0.1; no hace falta cambiarlo.
- **Ley 25.326** (InfoLEG, por resumen de la página): arts. 14 (10 días corridos), 16 (5 días hábiles), 21 y 24, sin notas de modificación en esos artículos. Lo que dice el texto es correcto.
- **Conceptos:** outbox, al menos una vez, consumidor idempotente, reintentos y caché local coinciden con microservices.io y con las tres páginas de Azure, y no chocan con los temas (por búsqueda de los términos, no lectura completa).

## Fuentes abiertas

- app-para-alguien-real: ley 25.326; aparte, docs de `datetime` y `pragma.html` de SQLite.
- pagina-que-se-publica-sola: «custom workflows», correo de los commits y Pro Git §7.8 (el pasaje trata sobre todo de deshacer una fusión, pero dice que `revert` agrega un commit).
- de-monolito-a-servicio: outbox, Idempotent Consumer y Newman (es la portada de una charla: respalda migrar de a poco, sin detalle).
- romper-a-proposito: solo Azure Retry. acortador-de-links: solo Cache-Aside. la-vaquita: ninguna.

## Qué no se comprobó

- Nada en GitHub ni en Actions; Windows ni macOS; el QR, el celular y `HOST` con IP de red; el uso con una persona real.
- El ensayo con `LENTO=0.3` (pasa de 1 minuto): los 350 a 410 ms y los 55 s quedan como los puso el autor. Tampoco las caídas de una hora.
- `carga.py`, `carrera.py`, `medir.py`, `graficar.py` y `mostrador.py`: extraídos, no corridos en esta pasada (los tres primeros y el gráfico los corrió el verificador).
- Ley 11.723, ISTQB, WCAG, OWASP y las demás fuentes no nombradas arriba. Las horas y el costo son criterio.

## Cierre (2026-12-25, director)

Los 19 cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
