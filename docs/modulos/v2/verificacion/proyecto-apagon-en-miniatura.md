# Verificación: proyecto «Apagón en miniatura»

- **Proyecto:** `proyectos/apagon-en-miniatura`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Extraje los bloques de código del YAML, armé `red.py` en el orden de los pasos y lo corrí. Además calculé los valores esperados de SAIFI y SAIDI sin azar, con otro script que reusa `falla`. Fuentes: las mismas del tema (Utah y ENRE, pasajes leídos).

| # | Afirmación | Resultado | Nota |
|---|---|---|---|
| 1 | La salida publicada | ✅ ejecutado: idéntica línea por línea | |
| 2 | SAIFI 2,43/0,86/0,86/0,46 y SAIDI 4,22/3,44/2,25/1,86 | ✅ esperado exacto: 2,43/0,87/0,87/0,47 y 4,25/3,46/2,26/1,86 | |
| 3 | 1100 usuarios y seis tramos | ✅ suma | |
| 4 | `rotos=("fusible","reconectador")` | ✅ ejecutado: abre el interruptor, 1100 | |
| 5 | Cortes de más de 3 minutos | ✅ Subanexo 4, §3 | |
| 6 | Dice que supone coordinación perfecta y enlace con capacidad | ✅ `s-protecciones` y `s-limites` | |
| 7 | Probabilidades inventadas | parcial | H2 |
| 8 | Costo 0, 5 a 8 h, mediano; «está listo cuando» comprobable | ✅ | horas no medidas |
| 9 | Seguridad | parcial | H3 |

**Lo armo de verdad:** solo Python 3 estándar, sin bibliotecas; nada eléctrico. Se arma desde los pasos.

## Hallazgos de la primera vuelta

**H1 (medio): se le atribuye al enlace algo que no lo necesita.** En una falla en T3 (o T2) las configuraciones sin enlace dejan 4 h sin luz también a los tramos aguas arriba de la llave que se abriría para aislar; con `cfg.enlace` vuelven. En T3, T2 y R2 vuelven abriendo la llave y cerrando el reconectador, sin otro alimentador. La respuesta a «¿qué mejora cada agregado?» sale mezclada. **Corrección:** en `s-falla` agregar: «En este modelo “enlace” quiere decir dos cosas juntas: seccionar para aislar el tramo fallado (que ya devuelve la luz a lo que está antes) y realimentar desde el otro lado (lo que está después). Sin enlace, el modelo no secciona.»

**H2 (menor): la frecuencia de fallas no se declara.** `km * 0.05` en 10 intentos es media falla por kilómetro y semestre, inventada; el texto dice que se marcan como inventados usuarios, kilómetros, demoras y el 70 %. **Corrección** en `s-semestre`: «Cada tramo falla en promedio 0,5 veces por km y por semestre (número inventado, como el 70 % de pasajeras).»

**H3 (menor): la línea de cable caído quedó corta.** **Corrección:** «Un cable caído se trata como con tensión: quedate lejos, no lo muevas con nada, no toques a quien haya quedado en contacto y llamá a emergencias (911) y a la distribuidora.»

**H4 (menor): falta un límite del modelo (oficio).** El fusible se quema siempre, aunque la falla sea pasajera; hay redes donde el reconectador dispara antes para salvarlo. **Corrección** en `s-limites`: sumar «no modela el disparo rápido que salva fusibles».

**No comprobado.** Las horas estimadas; la sintaxis con otra versión de Python.


## Segunda vuelta (2026-12-27, sobre `d1e4188` y `951eddc`)

La tabla y el texto de arriba describen la versión anterior; el estado de cada hallazgo es el de acá.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 enlace y seccionado | cerrado | diff de `s-falla` |
| H2 0,5 fallas por km | cerrado | diff contra `semestre` |
| H3 cable caído | cerrado | las seis líneas dicen lo mismo que el recuadro del tema |
| H4 fusibles | cerrado | diff de `s-limites` |
| Salida publicada | coincide | extraje el código del YAML nuevo y lo corrí: idéntica (el cambio en el código son comentarios quitados) |

## Hallazgos de la segunda vuelta

**N1 (medio): igual que N1 del tema, falta avisar a los demás y no tocar lo que el cable toca.** **Corrección** en «Cable caído, 1»: «…quedate lejos y no dejes que nadie se acerque; tampoco toques nada que el cable esté tocando (alambrado, charco, auto).» Ajustar el resto de la línea para no pasar los 240 caracteres.


## Vuelta de cierre (2026-12-27, sobre `90cac59`)

| Hallazgo de la segunda vuelta | Estado | Cómo lo comprobé |
|---|---|---|
| N1 avisar a los demás | cerrado | 7 líneas de cable iguales en contenido al recuadro; 8 de 8 en `seguridad`, la más larga 221 de 240; código extraído y corrido, salida idéntica |

No abrí hallazgos nuevos.

Estado del tema: APROBADO · 0 abiertos
