# Validación final: los 4 proyectos de cultura general

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 0615b21

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| escala-en-tu-cuadra | 0 | 0 | 2 |
| seguir-un-satelite | 0 | 3 | 1 |
| autopsia-de-una-falla | 0 | 0 | 2 |
| museo-interactivo | 0 | 3 | 1 |

Los bloques son literales, con su sangría. Por script: cada «Actual» aparece una sola vez en su archivo, y los cuatro archivos con todos los cambios puestos pasan `esquemaProyecto` (paso más largo: 1198 de 1200). Los cambios de código (S4 y M2) se corrieron aplicados en una copia.

## Hallazgos

### S1 · MEDIO · El título del paso dice lo contrario de lo que enseña

`src/content/proyectos/seguir-un-satelite.yaml`, `s-gnss`. «Qué satélites de posición te escuchan»: no escuchan a nadie. El mismo paso («tu teléfono solo **recibe**») y el tema `radio-satelites-y-gps` lo dicen, y es justo el malentendido a sacar.

**Actual:**

```text
    titulo: "Mirá qué satélites de posición te escuchan"
```

**Nuevo:**

```text
    titulo: "Mirá qué satélites de posición escucha tu teléfono"
```

### S2 · MEDIO · Las coordenadas copiadas del texto no funcionan

`src/content/proyectos/seguir-un-satelite.yaml`, `s-comprobar`. El paso no muestra un comando con números, y el único ejemplo está escrito «−34,61 y −58,37». Corrido así, con coma o con ese signo menos tipográfico, el programa solo contesta «Uso: …», sin decir qué está mal.

**Actual:**

```text
      `python3 pasos.py iss.json LATITUD LONGITUD` (en Windows, `py`). Usá
```

**Nuevo:**

```text
      `python3 pasos.py iss.json LATITUD LONGITUD` (en Windows, `py`), por ejemplo `python3 pasos.py iss.json -34.61 -58.37`: decimales con punto y el guion común del teclado. Usá
```

### S3 · MEDIO · Confunde cuánto baila el punto con cuánto se equivoca

`src/content/proyectos/seguir-un-satelite.yaml`, `s-dibujo`. El programa mide la distancia al promedio de los propios puntos; los 4,9 m de GPS.gov son la distancia al lugar verdadero (leído: «accurate to within a 4.9 m radius under open sky»). `s-dispersion` pone los dos números juntos sin decirlo, y quien obtenga 1 m va a creer que su GPS acierta a 1 m. Va en `s-dibujo` porque `s-dispersion` está al tope.

**Actual:**

```text
      Abrí `baile.svg` en el navegador.
```

**Nuevo:**

```text
      Ojo con comparar: tu número dice cuánto **varía** el punto, y los 4,9 m, a cuánto queda del lugar **verdadero**. Un GPS puede bailar poco y estar todo corrido hacia un lado; eso, este dibujo no lo muestra.

      Abrí `baile.svg` en el navegador.
```

### S4 · MENOR · El dibujo corta puntos cuando el GPS baila poco

`src/content/proyectos/seguir-un-satelite.yaml`, `s-dibujo`. El marco se redondea a metros enteros. Reproducido con un GPX inventado de 1,4 m de máxima: 11 de 360 puntos quedaron fuera del marco. Con el cambio, ninguno. Son dos cambios.

**Actual:**

```text
              f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-lado:.0f} {-lado:.0f} '
```

**Nuevo:**

```text
              f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-lado:.1f} {-lado:.1f} '
```

**Actual:**

```text
                      f'{2 * lado:.0f} {2 * lado:.0f}">{puntos}</svg>')
```

**Nuevo:**

```text
                      f'{2 * lado:.1f} {2 * lado:.1f}">{puntos}</svg>')
```

### M1 · MEDIO · La sala de Shannon da el código y nunca explica cómo corrige

`src/content/proyectos/museo-interactivo.yaml`, `s-shannon-sala`. El paso anterior trae Hamming(7,4) entero sin una frase de por qué anda (está al tope, por eso va acá): el lector no podría contestar la pregunta de su propia sala. Además el campo de ruido llega a 50 % y ahí Hamming no ayuda. Medido con el código del proyecto, 20.000 dibujos por nivel, puntos mal de 64 sin y con Hamming: 5 %, 3,2 y 1,3; 20 %, 12,8 y 12,5; 30 %, 19,2 y 20,6.

**Actual:**

```text
      `shannon.html`, más un enlace a ella en `index.html` (hacé lo mismo con cada sala):
```

**Nuevo:**

```text
      Cómo corrige: los lugares del bloque van del 1 al 7. Los de control (1, 2 y 4) se eligen para que el XOR de los números de lugar que tienen un 1 dé 0. Si un bit se da vuelta, ese XOR da justo su lugar. Cuesta mandar 7 bits por cada 4, y desde un 20 % de ruido ya casi no ayuda: muchos bloques traen más de un error. Contalo en la sala.

      `shannon.html`, más un enlace a ella en `index.html` (hacé lo mismo con cada sala):
```

### M2 · MEDIO · `partir` y `armar` se piden sin decir qué hacen, y la prueba pasa sin hacer nada

`src/content/proyectos/museo-interactivo.yaml`, `s-internet`. No dice que `partir` numera paquetes y `armar` los ordena. Y con `partir = (t) => [t]` y `armar = (p) => p[0]` la prueba termina bien (corrido): se cumple sola la mitad de red del «Está listo cuando». Con el cambio, esa trampa falla y una versión de verdad pasa. Son tres cambios.

**Actual:**

```text
      `probar-red.mjs` pide además dos funciones tuyas, `partir` y `armar`:
```

**Nuevo:**

```text
      `probar-red.mjs` pide dos funciones tuyas: `partir` (texto a paquetes numerados) y `armar` (los ordena y une):
```

**Actual:**

```text
      // Camino más corto (búsqueda a lo ancho) entre dos nodos, o null
```

**Nuevo:**

```text
      // Camino más corto, o null
```

**Actual:**

```text
      assert.equal(armar(partir('canción 🚂 larga').reverse()), 'canción 🚂 larga');
```

**Nuevo:**

```text
      const p = partir('un tren largo');
      assert.ok(p.length > 2);
      assert.equal(armar(p.reverse()), 'un tren largo');
```

### M3 · MEDIO · Al publicar se pueden ir la ubicación de una foto y el correo

`src/content/proyectos/museo-interactivo.yaml`, `s-publicar`. `s-argentina` pide dibujos propios: si se sacan con el celular, la foto puede llevar las coordenadas de la casa. Y «revisá el correo de tus commits» no dice qué hacer; GitHub ofrece una dirección `noreply` (leído en su documentación, «Setting your commit email address»). Tampoco avisa que borrar un archivo no lo saca del historial.

**Actual:**

```text
sin imágenes sin licencia, y revisá el nombre y el correo de tus commits.
```

**Nuevo:**

```text
sin imágenes sin licencia. Una foto de tu dibujo puede llevar guardado dónde la sacaste: subí una captura de pantalla de la foto. El nombre y el correo de cada commit quedan a la vista: antes del primero, configurá en Git la dirección «noreply» que te da GitHub (Settings, Emails). Lo que subas y después borres sigue en el historial.
```

### M4 · MENOR · En Windows, `python3` puede no existir

`src/content/proyectos/museo-interactivo.yaml`, `s-primera`. Los otros tres proyectos lo aclaran y este no. No probado en Windows.

**Actual:**

```text
      Para verla, servila solo para tu PC: `python3 -m http.server 8000 --bind 127.0.0.1` y abrí
```

**Nuevo:**

```text
      Para verla, servila solo para tu PC: `python3 -m http.server 8000 --bind 127.0.0.1` (en Windows, `py`) y abrí
```

### E1 · MENOR · Las preguntas usan siempre 22 cm, y hay dos juegos de marcas

`src/content/proyectos/escala-en-tu-cuadra.yaml`, `s-adivinar` y `s-contar`. Los materiales dicen «medí la tuya», pero el programa trae 22 fijo en dos lugares: con otra pelota, lo que contesta no coincide con las marcas. Y en la vereda quedaron las dos pasadas; las preguntas son solo de la primera. Son dos cambios.

**Actual:**

```text
      `adivinar.py`, al lado de `escala.py` y `numero.py`. Usalo antes de que la persona vea las marcas:
```

**Nuevo:**

```text
      `adivinar.py`, al lado de `escala.py` y `numero.py`. Si tu pelota no mide 22 cm, cambiá los dos 22 por tu medida. Usalo antes de que la persona vea las marcas:
```

**Actual:**

```text
y recién después caminen juntos las marcas. Contá
```

**Nuevo:**

```text
y recién después caminen juntos las marcas: primero las de la pelota grande, que son las de las preguntas, y después las de la chica. Contá
```

### E2 · MENOR · Un grano de pimienta mide más del doble

`src/content/proyectos/escala-en-tu-cuadra.yaml`, `s-tabla`. La Tierra da 2,02 mm; un grano de pimienta negra ronda los 5 mm y uno de mostaza, 2. Quien ponga el de pimienta arruina la escala que quiere mostrar. Es conocimiento general, sin fuente abierta.

**Actual:**

```text
(y mide 2 mm, un grano de pimienta)
```

**Nuevo:**

```text
(y mide 2 mm, un grano de mostaza)
```

### A1 · MENOR · Dos «Está listo cuando» no describen lo que queda al terminar

`src/content/proyectos/autopsia-de-una-falla.yaml`, `listoCuando`. `s-patriot-prueba` termina con `True, True` y las dos pruebas pasando, así que «test_lapso falla» ya no se cumple. Y las tres columnas son de la tabla de `s-ariane-leer`, no del post-mortem. Son dos cambios.

**Actual:**

```text
  - "patriot.py imprime 0,3433 s para 100 horas y test_lapso falla solo con el reloj grande"
```

**Nuevo:**

```text
  - "patriot.py imprime 0,3433 s para 100 horas, y explicás por qué test_lapso falla solo con 100 horas si se mezclan conversiones y pasa si no"
```

**Actual:**

```text
  - "El post-mortem del Ariane tiene las tres columnas separadas, causas de código, proceso y decisión, y página del informe en cada hecho"
```

**Nuevo:**

```text
  - "Tu tabla del Ariane separa hecho, causa probable y opinión, con página en cada hecho, y el post-mortem separa causas de código, proceso y decisión"
```

### A2 · MENOR · En el Ariane la causa técnica no es «probable»

`src/content/proyectos/autopsia-de-una-falla.yaml`, `s-ariane-leer`. La tabla manda toda explicación del informe a «Causa probable». La comisión dice que la cadena técnica quedó establecida «beyond reasonable doubt» (final de §2.1, pág. 4, leída en el escaneo). Distinguirlo es el corazón del proyecto.

**Actual:**

```text
con al menos seis hechos con página.
```

**Nuevo:**

```text
con al menos seis hechos con página. Fijate con qué certeza habla el informe: al final de 2.1 da la cadena técnica por establecida, no por probable. Anotala como hecho.
```

## Lo que miré y está bien

- **Armado desde una carpeta vacía, en el orden del texto:** satélite, y la primera versión del museo más Hamming y chip (Node 25.9, Python 3.12.3). Ningún paso corre algo que todavía no se creó. Con los datos guardados, la Estación da 21:21:25, 21:24:40 y 21:26:20, igual al texto; en junio de 2027 el SAOCOM muestra pasos.
- **Escala y autopsia:** las cifras del texto salen de los programas; `test_lapso` falla solo con 100 horas, y las cuatro pruebas de `test_conversion` pasan con un `conversion.py` escrito desde la consigna.
- **Seguridad:** vereda sin cruzar, Sol sin instrumentos, noche acompañado y sin azotea, dos decimales, GPX sin publicar, dibujo sin coordenadas, servidor en 127.0.0.1.
- **Patriot y Ariane:** las afirmaciones coinciden con lo que leí de los informes. Las 28 muertes se tratan con sobriedad y Skeel va como tercero.
- **Horas, costo y dificultad:** creíbles, a criterio. El satélite puede pedir días de espera por nubes o falta de pasos, y el texto lo avisa.
- **Coherencia:** contrastado por muestra con los temas `radio-satelites-y-gps`, `shannon` y `fallas-famosas`; salvo S1 y S3, sin contradicciones.

## Fuentes abiertas

| Proyecto | Qué leí | Resultado |
|---|---|---|
| escala | Sun Fact Sheet, radio 695.700 km; Kleinrock, 29 de octubre de 1969; censo de 1890 | ✅ |
| satélite | USNO: fórmulas del Sol (1 minuto de arco) y de la hora sideral; GPS.gov, 4,9 m; CONAE, humedad del suelo (dice microondas activas, no «radar») | ✅ |
| autopsia | GAO, «Response to Anomaly» y «Aftermath» (copia de texto del autor); Ariane pág. 4 (escaneo); SRE cap. 15; `ctypes`, sin control de desborde (lo dice en `c_short`, del que `c_int16` suele ser alias) | ✅ |
| museo | SEP, definición y problema de la parada; MIT, NAND CMOS (P en paralelo, N en serie); Commons, licencia y atribución | ✅ |

Leídas con una herramienta que resume y cita, salvo el GAO y el Ariane.

## Lo que no comprobé

- Salir a la vereda, ver un paso real, la app de GNSS, un GPX de un celular, Windows, publicar en GitHub Pages.
- El museo en un navegador: me apoyo en el verificador. Las salas de Internet y Argentina las escribe el lector.
- Heavens-Above y CelesTrak: no los volví a abrir.
- Las horas y si dan ganas, con un lector.

## Veredicto

**Publicables con estos cambios.** Ninguno es grave. Antes de publicar, los medios: S1, S2, S3, M1, M2 y M3. Aplicados con esta redacción, no hace falta otra vuelta.

Estado: APROBADOS CON ARREGLOS · 12 abiertos (0 graves, 6 medios, 6 menores)

## Cierre (2026-12-25, director)

Todos los cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
