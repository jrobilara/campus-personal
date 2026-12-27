# Verificación: A las 18 el celular ya está en rojo

- **Problema:** `el-celular-no-llega-a-la-noche`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl las páginas y PDF citados y leí los pasajes en el texto extraído. Seguí las salidas como para hacerlas en una casa argentina. Conté topes y citas colgadas o sin usar con un script (sin novedades). Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado |
|---|---|---|---|
| 1 | Ajustes > Batería muestra consumo por app | Apple | pasaje leído en el original |
| 2 | Brillo, brillo automático, bajo consumo | Apple | pasaje leído en el original |
| 3 | Android: brillo, restringir apps, ahorro | Google (es) | pasaje leído en el original |
| 4 | Más de 35 °C daña; cargar con calor más | Apple | pasaje leído en el original |
| 5 | Batería hinchada: dejar de usar, no apretar ni pinchar | Apple | **no está en la página citada**; ver H1 |
| 6 | De 100 a 15 en 11 h, unos 8 puntos por hora | cuenta | rehecha con script (7,7) |

## Hallazgos abiertos

**H1 (medio): la cita de la batería hinchada no respalda.** `datos[4]`. Busqué en el HTML de la página de Apple "swoll", "swell", "bulg" y "puncture": no aparece nada sobre baterías hinchadas. La guía de seguridad del iPhone de Apple habla de daño, golpes y perforación, no de hinchazón. Sí lo trata Google (https://support.google.com/pixelphone/answer/17033799, sección "Manage devices with a swollen battery", leída): no apretar la tapa hacia adentro, no hacer palanca, no sacar ni reparar la batería, y contactar al soporte. Corrección: sumar esa página a `fuentes` (id `pixel-seguridad`) y poner en `datos[4]`: "Google indica que con una batería hinchada no hay que apretar la tapa, abrir el equipo ni intentar sacarla o repararla: se consulta al soporte." La regla de dejar de usarlo y cargarlo queda en `seguridad[0]`, donde ya está.

**H2 (menor): no todos los Android muestran la capacidad.** Salida 5. De oficio: muchos teléfonos Android no informan cuánta capacidad queda. Corrección: "Si el teléfono (o, si no lo informa, un servicio técnico) muestra que la batería perdió mucha capacidad, se reemplaza."


## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `cff0336`. Releí el YAML entero y conté topes y citas colgadas o sin usar con un script (sin novedades). Abrí con curl la página de Pixel y leí la sección "Manage devices with a swollen battery" y su título.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 cita de la batería hinchada | resuelto | La página dice que no se apriete la tapa, no se haga palanca, no se saque ni repare la batería y que se consulte al soporte. El dato lo dice así, atribuido a Google; la `ubicacion` de Apple ya no la menciona. No contradice `seguridad[0]`. |
| H2 capacidad en Android | resuelto | Suma el servicio técnico si el teléfono no lo informa. |

Estado: APROBADO · 0 abiertos
