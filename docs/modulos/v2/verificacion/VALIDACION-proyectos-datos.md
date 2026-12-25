# Validación final: los 6 proyectos de datos y probabilidad

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 9e46742

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| tu-luz-en-graficos | 0 | 1 | 0 |
| clima-y-demanda | 0 | 1 | 0 |
| mini-warehouse-abierto | 0 | 0 | 0 |
| mate-a-ciegas | 0 | 1 | 1 |
| la-fila-del-super | 0 | 0 | 2 |
| filtro-de-spam-propio | 0 | 2 | 1 |

Los bloques son literales, con su sangría. Por script, leyendo este archivo: cada «Actual» aparece una sola vez en su proyecto, y los seis con todos los cambios puestos pasan `esquemaProyecto` (paso más largo: 1197 de 1200). El código que cambia (C1 y S1) se corrió aplicado en una copia.

## Hallazgos

### L1 · MEDIO · Un consumo con punto de miles se achica mil veces, sin aviso

`src/content/proyectos/tu-luz-en-graficos.yaml`, `s-tabla`. Una factura puede traer «1.398 kWh» y el programa lee 1,398. Reproducido con los datos inventados, cambiando el 398 de febrero de 2025 por `1.398`: no avisa, el pico pasa a julio de 2025 y la comparación anual da −8,7 % en lugar de +4,8 %. El control de dos facturas a mano puede no tocar esa fila.

**Actual:**

```text
`kwh` del período, `estimada`
```

**Nuevo:**

```text
`kwh` del período (sin punto de miles: 1234, no 1.234), `estimada`
```

### C1 · MEDIO · Para seguir probando hay que mirar la prueba

`src/content/proyectos/clima-y-demanda.yaml`, `s-validar` y `seguir`. La guía pide probar variantes «eligiendo siempre en validación», pero el programa nunca muestra el error de validación y sí imprime el de prueba en cada corrida. Quien siga ese consejo termina eligiendo con la prueba. Con el cambio hay un número para comparar. Son dos cambios.

**Actual:**

```text
          return min(probados)[1]
```

**Nuevo:**

```text
          print(f"Validación: {min(probados)[0]:.0f} MW de error")
          return min(probados)[1]
```

**Actual:**

```text
  - "Probá sumar el día anterior, una tendencia o una parábola, eligiendo siempre en validación y sin volver a tocar la prueba"
```

**Nuevo:**

```text
  - "Probá sumar el día anterior, una tendencia o una parábola, y elegí solo por la línea «Validación». El programa imprime siempre el error en prueba: no lo uses para elegir, y para una cifra final esperá datos nuevos"
```

### M1 · MEDIO · El color puede delatar la yerba y no dice qué hacer

`src/content/proyectos/mate-a-ciegas.yaml`, `s-preparar`. El paso avisa que el color es una pista, pero no da remedio. Dos yerbas distintas pueden dar infusiones de distinto color: alguien acierta los ocho mirando y se concluye que distingue el gusto. Es razonamiento, no una prueba hecha.

**Actual:**

```text
es una pista, y entonces no medís el gusto.
```

**Nuevo:**

```text
es una pista, y entonces no medís el gusto. Si el color se nota, servila fría y en vasos opacos con tapa y sorbete, o que pruebe con los ojos tapados y quien anota le alcance cada vaso sin comentar.
```

### M2 · MENOR · Hacen falta tres personas y se entera en el paso 7

`src/content/proyectos/mate-a-ciegas.yaml`, `prerrequisitos`. Los tres roles aparecen recién en `s-probar`, con todo ya preparado.

**Actual:**

```text
  - Contar combinaciones de un grupo chico
```

**Nuevo:**

```text
  - Contar combinaciones de un grupo chico
  - "Ser tres: quien prueba, quien sirve y quien anota"
```

### F1 · MENOR · La franja se puede confundir con el día de la semana

`src/content/proyectos/la-fila-del-super.yaml`, `s-lugar`. Pide días distintos, sin decir cómo repartirlos. Si las mañanas se miden de lunes a jueves y las tardes el fin de semana, el ANOVA no separa la franja del día.

**Actual:**

```text
en días distintos: son 12, unas 8 horas.
```

**Nuevo:**

```text
en días distintos: son 12, unas 8 horas. Usá los mismos días de la semana en las tres franjas; si no, no vas a saber si la diferencia es de la hora o del día.
```

### F2 · MENOR · No dice qué significa «dentro»

`src/content/proyectos/la-fila-del-super.yaml`, `s-recomendar`. Explica qué hacer si la simulación cae fuera del intervalo, pero no que caer dentro es solo compatible. Además la simulación se alimenta con las llegadas y atenciones de esas mismas sesiones.

**Actual:**

```text
cae **dentro** o **fuera** del intervalo? Si queda afuera,
```

**Nuevo:**

```text
cae **dentro** o **fuera** del intervalo? Dentro quiere decir que el modelo es compatible con lo medido, no que quedó demostrado. Si queda afuera,
```

### S1 · MEDIO · Con tus mensajes, los casi calcos inflan el spam atrapado

`src/content/proyectos/filtro-de-spam-propio.yaml`, `s-concluir`. `spam.py` avisa los casi calcos, pero `propios.py` no, y en un correo propio hay campañas y boletines que se repiten. Ensayo inventado de 250 buenos y 50 spam, tres semillas: con el spam sacado de 8 campañas atrapó 48, 50 y 50 de 50; con la misma clase de spam sin repetir, 2, 1 y 0. El agregado repite la cuenta sin ellos (misma regla del 80 %): en las tres corridas con campañas queda «0 de 0», o sea que no hay con qué medir spam nuevo. Va en `s-concluir` porque en `s-propios` no entra por el tope.

**Actual:**

```text
    titulo: Escribí cuántos buenos pierde y decidí
    detalle: |-
```

**Nuevo:**

```text
    titulo: Escribí cuántos buenos pierde y decidí
    detalle: |-
      Al final de `propios.py` sumá esto y correlo de nuevo: repite la cuenta sin los casi calcos. Si atrapa mucho menos, o casi no queda spam, reconoce campañas repetidas, no spam nuevo.
      ```
      from spam import palabras
      nuevos = []
      for i in range(5):
          ent = [d for j, d in enumerate(mios) if j % 5 != i]
          m, juegos = entrenar(ent), [set(palabras(d[1])) for d in ent]
          for y, t, _ in mios[i::5]:
              s = set(palabras(t))
              if not any(len(s & j) >= 0.8 * len(s) for j in juegos):
                  nuevos.append((y, puntaje(m, t)))
      informar("Con los tuyos, sin casi calcos", nuevos)
      ```
```

### S2 · MEDIO · «De la línea que te sirva» invita a elegir el resultado

`src/content/proyectos/filtro-de-spam-propio.yaml`, `s-concluir`. Después de insistir en no decidir mirando la prueba, el cierre deja elegir la línea con los números a la vista. La que corresponde se sabe de antemano: la del modelo que vas a usar.

**Actual:**

```text
De la línea que te sirva, copiá legítimos perdidos **con su intervalo**.
```

**Nuevo:**

```text
Decidí antes de mirar qué modelo vas a usar (en castellano, el entrenado con los tuyos) y de esa línea copiá los legítimos perdidos **con su intervalo**.
```

### S3 · MENOR · Los 50 de la carpeta de spam son los fáciles

`src/content/proyectos/filtro-de-spam-propio.yaml`, `s-muestrear`. Esa carpeta tiene lo que el filtro del correo ya reconoció, y a veces algún bueno. Sin avisarlo, «spam atrapado» parece decir cuánto se sumaría a ese filtro, y quien etiqueta puede marcar los 50 sin leerlos.

**Actual:**

```text
juntalos y reemplazá cada `?` por `ham` o `spam`.
```

**Nuevo:**

```text
juntalos y reemplazá cada `?` por `ham` o `spam`, leyéndolos: en la carpeta de spam puede haber buenos. Ojo: esos 50 son los que tu correo ya reconoce, así que lo atrapado no dice cuánto le sumaría tu filtro.
```

## Lo que miré y está bien

- **mini-warehouse-abierto y filtro-de-spam-propio**, armados desde carpeta vacía. El primero, con los datos inventados: 40.000 en los dos órdenes, mismas cinco huellas, el repetido frena sin crear `r3`, el índice pasa de `SCAN` a `SEARCH`; con 300.000 filas reales de 2025 carga en 7 u 8 s. `perfil.py` sobre el 2025 entero: 19 s y unos 290 MB de memoria. El segundo da las cifras publicadas (semillas 1 a 3).
- **Los otros cuatro**, corridos con sus datos inventados, dan lo que dicen; `clima.py`, además, con la planilla real (20 °C, 815 contra 1.342).
- **Disco del warehouse:** por la tabla temporal medida con 300.000 filas, calculo unos 850 MB en el peor momento: 1 GB alcanza.
- **Seguridad:** los límites del medidor enchufable coinciden con los de la radiografía. Temperatura de la bebida, alergias y vasos propios están. En la fila solo se guardan horas y se pide permiso. Los programas que escriben resultados no pisan archivos; `warehouse.py` actualiza su propia base, y lo dice.
- **Diseño:** criterio previo y potencia en el mate; una media por sesión en la fila; partición por fecha y umbral elegido fuera de la prueba en clima; repetidos sacados antes de partir en spam.
- **Datos abiertos:** la página de UCI declara CC BY 4.0; la de CAMMESA no declara licencia, y el texto lo cuenta. BA Data figura como CC-BY-2.5-AR en la copia local de la respuesta de su API. Los tres dicen qué hacer si el archivo cambia de lugar.
- **Fuentes abiertas en la sección:** Wilke §17.1, Kimball, SQLite UPSERT §2.2, OpenStax §4.5 y §13.1, IARC/OPS, NIST (Poisson) y UCI. En copias locales, solo por búsqueda de los pasajes: Adan y Resing, Elkan, y Jurafsky y Martin (§4.11 y ap. B).
- **Conceptos:** por búsqueda de los términos en los temas de las dos áreas (confusoras, ingenuo, potencia, colas, estrella, tasa base), no vi contradicciones.

## Lo que no comprobé

- *Forecasting: Principles and Practice*: el sitio cortó las cuatro conexiones y no insistí. Por eso clima-y-demanda queda con una sola fuente abierta (CAMMESA) y tu-luz-en-graficos con una (Wilke).
- La página de BA Data respondió 502 en los dos intentos de hoy.
- La carga completa de los dos años (2.242.679) y los tiempos publicados: los corrió el verificador.
- Pruebas con personas, una fila real, un correo real, Excel, Windows y los gráficos en la planilla.
- Las horas: son criterio, no medición.

## Cierre (2026-12-25, director)

Los 10 cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
