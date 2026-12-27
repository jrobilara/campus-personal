# Verificación: Te vas diez días y las plantas necesitan agua

- **Problema:** `plantas-diez-dias`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** UF/IFAS y la página de dengue con WebFetch y cita literal ("fragmento buscado"). Pinout de Arduino y Fiore p. 109 con `pdftotext` ("original"). Cuenta con script: con n visitas parejas en 10 días, el hueco máximo es 10/(n+1): 3,33 días con 2 y 2,5 con 3.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Lejos de ventanas y sol, menos agua; agrupadas | uf-vacaciones | sombra | OK | fragmento buscado; el agrupado lo dice para macetas de afuera |
| 2 | Mecha, viajes de 3 a 4 semanas | uf-vacaciones | mechas | OK, ver H2 | fragmento buscado: "extra couple of weeks" y el título "Three to four weeks away" |
| 3 | 20 mA máximo por pin del Uno | arduino-pinout | leyenda | OK | original |
| 4 | Diodo sobre el motor | fiore | p. 109 | OK, ver H4 | original |
| 5 | Mulch en las grandes | uf-vacaciones | mulch | OK | fragmento buscado |
| 6 | Bomba de 5 V, módulo, USB | sin fuente | salida 4 | **H3, H4** | oficio |

Las cuatro salidas son distintas, las pistas no cuentan ninguna entera y la idea de fondo se usa en el otro caso.

## Hallazgos abiertos

**H1 (grave): un balde abierto diez días en verano cría mosquitos.** Salidas 3 y 4 y `seguridad`. Nada pide taparlo. La página nacional de dengue pide "Mantener tapados los tanques y grandes recipientes" y "Dar vuelta, tapar o resguardar los objetos útiles". https://www.argentina.gob.ar/como-prevenir-el-dengue. Corrección, nuevo renglón de `seguridad` con esa fuente: "El balde queda tapado, con agujeros justos para la mecha o la manguera y sellados alrededor o con tela mosquitera. Nada de platos ni portamacetas con agua juntada: con dengue, diez días sobran para que nazcan mosquitos." (Que el ciclo dure cerca de una semana lo vi solo en un resumen de búsqueda.)

**H2 (medio): falta que el balde va más alto que las macetas.** Salida 3. UF: "Place it on a table or chair above a group of houseplants". Con el balde en el piso la mecha puede no llegar a regar. Corrección: "Cordones de algodón desde un balde puesto más alto que las macetas (una silla o una mesa firme)".

**H3 (medio): la bomba puede vaciar el balde estando apagada, y no dice cómo evitarlo.** Salida 4 y `seguridad[3]`, que solo pide mirar. Si la salida de la manguera queda por debajo del nivel del agua, sigue por sifón (oficio). Corrección: "La punta de la manguera va siempre más alta que el borde del balde. En el programa, poné un tiempo máximo de riego y de arranque la bomba apagada. No la dejes andar en seco."

**H4 (medio): falta de dónde come la bomba y para qué lado va el diodo.** Salida 4 y `seguridad[1]`. Una bomba chica pide bastante más que un pin, del orden de cientos de mA (oficio), y un diodo al revés es un corto. Corrección: "La bomba se alimenta de un cargador USB aparte, no de un pin ni del regulador de la placa; las masas de los dos van unidas. El diodo va con la raya hacia el positivo. El módulo tiene que aceptar la señal de tu placa (5 V o 3,3 V)."

**H5 (medio): en el balcón puede quedar el cargador de 220 V bajo la lluvia.** `seguridad[2]` cuida del balde, no de la lluvia ni del goteo por el cable. Corrección (oficio): "La placa y el cargador quedan adentro, lejos de la lluvia; al balcón sale solo baja tensión y manguera. El cable hace una panza hacia abajo antes de llegar al enchufe, para que el agua gotee ahí."

**H6 (medio): con dos visitas no se cumple lo que pide el caso.** Salida 2: "riega dos o tres veces", con dos plantas que no aguantan tres días. Con 2 visitas quedan huecos de 3,33 días. Corrección: "pasa al menos tres veces (cada dos o tres días)".

**H7 (menor): el riego a fondo en el balcón puede chorrear abajo.** Salida 1; el caso pide no mojar el departamento de abajo. Agregar "dejá escurrir antes de irte".


## Segunda vuelta

Revisado el commit `aa060c5` (2026-12-27). Releí el problema entero.

- **H1: resuelto.** Balde tapado, sin platos con agua, con la página de dengue.
- **H2: resuelto.** Balde más alto que las macetas.
- **H3: resuelto.** Punta de la manguera sobre el borde, tiempo máximo y arranque apagado. El sifón está respaldado por la fuente nueva (fragmento buscado).
- **H4: resuelto.** Cargador aparte, masas unidas, raya al positivo y resistencia. DFRobot (fragmento buscado): 3 a 6 V, 150 a 370 mA.
- **H5: resuelto.** Placa y cargador adentro, panza en el cable.
- **H6: resuelto.** Al menos tres visitas; repartidas parejo dan huecos de 2,5 días.
- **H7: resuelto.** "dejá escurrir".

La salida de la bomba pide probar antes con alguien en casa, y lo de transistor, diodo y resistencia coincide con el timbre. No encontré errores nuevos.

Estado: APROBADO · 0 abiertos
