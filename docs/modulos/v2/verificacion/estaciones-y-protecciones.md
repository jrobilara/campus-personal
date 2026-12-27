# Verificación: De la central a tu cuadra: estaciones y protecciones

- **Tema:** `energia/estaciones-y-protecciones`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Abrí las fuentes con WebFetch y leí el texto de los PDF guardados (`pdftotext`; la página 5 de Utah, además, como imagen). Recalculé los ejercicios y el simulador de transporte a partir de `calculo.ts`. No corrí build ni Playwright ni usé el simulador en pantalla. No abrí OpenStax (sus páginas piden no usarlo en IA generativa sin permiso).

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Seccionador, descargador, interruptor, TC/TV, relés, bloqueo ante corriente de inserción | utah | secciones homónimas | ✅ pasaje leído | Ver H7 por «Breakers» |
| 2 | Sobrecorriente con demora; tiempo inverso | utah | p. 5 | ✅ pasaje leído y curva mirada | El tema no da fórmula ni tiempos: no hay nada que rehacer |
| 3 | Distancia, diferencial, piloto, direccional | utah | p. 5 y 6 | ✅ pasaje leído | |
| 4 | Selectividad y «actúa primero el más cercano» | utah | Requirements, Protection Strategy | ✅ pasaje leído | Ver H6 |
| 5 | Recierre y arco ionizado | utah | Over-Current Protection | ✅ pasaje leído | La fuente dice 1/3 s en líneas de transmisión; los «dos segundos» del caso son ilustrativos |
| 6 | I²R, transformador | openstax-trafos | §15.6 | no abierta | H2 |
| 7 | 500 y 132 kV; 220/380 V | unt-sep | «Otras características» | ✅ pasaje leído | Marca académica correcta |
| 8 | 13,2 kV (380 V) | red-ideal-edesur | informe, agosto 2016 | ✅ pasaje leído | |
| 9 | SAIFI, SAIDI, cortes de más de 3 minutos | enre-sub4 | §3.1 y §3.2 | ✅ pasaje leído | También se excluye la fuerza mayor aceptada por el ente |
| 10 | EDENOR 1,58 y 2,91 (obj. 2,55 y 4,92); EDESUR 4,88 y 8,29 (obj. 2,00 y 3,75); 5,04 con fuerza mayor; control por comuna y partido | enre-sem59 | §2, §2.1, §2.3 | ✅ pasaje leído | Ver H3 y H4 |
| 11 | FLISR, enlace, 45 % y 51 %, abril 2013 a marzo 2014 | doe-flisr | resumen y §1.2 | ✅ pasaje leído | Ver H8 |
| 12 | 0 800 333 3000; cable caído como problema de seguridad pública | enre-consejos, enre-seguridad | página | ✅ cita literal pedida a WebFetch | |
| 13 | No tocar, avisar a la distribuidora | cdc-electricidad | página | ✅ cita literal pedida a WebFetch | Ver H1 |
| 14 | e-saidi: 0,65 h; errores 0,25 y 2 | cuenta propia | | ✅ | |
| 15 | Ordenar, emparejar, V/F, opción múltiple, 6 de trivia | resueltos antes de mirar la respuesta | | ✅ una sola correcta | Ver H5 y H6 |
| 16 | Transporte, 100 MW y 10 Ω: 5,74 % a 132 kV, 0,40 % a 500 kV, no viable a 13,2 kV | `calculo.ts` y contrato §9.8 | | ✅ la consigna se puede contestar | |
| 17 | SimGrafo `cadena-red`, `buscar-falla` | `SimGrafo.tsx`, `props.ts` | | ✅ 8 tramos, se resuelve partiendo al medio | |
| 18 | E25 «solo por nombre» | `materias.yaml` | | ✅ | |

## Hallazgos de la primera vuelta

**H1 (grave): la indicación de cable caído está incompleta.** El recuadro «Si ves un cable caído» no da ninguna distancia, no avisa que la corriente puede viajar por el suelo, no prohíbe moverlo con un palo u otro objeto y no dice qué hacer si el cable está sobre un auto. «Alejate» solo deja a alguien parado a un metro. No encontré una distancia oficial argentina (busqué; Edenor, Edesur y argentina.gob.ar no dan metros). Sí la da el Servicio Meteorológico de EE. UU., leído: https://www.weather.gov/media/skywarn/NWS_ACESSafetyGuidance.pdf, regla 8: tratarlos siempre como energizados, porque el sistema intenta reenergizar varias veces; la electricidad pasa por suelo seco o mojado; no usar ningún objeto para moverlo; quedarse a la distancia de dos vanos entre postes. **Corrección:** sumar la fuente `nws-cables` (doc-oficial) y escribir: «Quedate lejos: como referencia, dos tramos entre postes (guía del Servicio Meteorológico de EE. UU.; no encontramos una cifra argentina). La electricidad puede pasar por el suelo, seco o mojado. No lo muevas con nada, tampoco con un palo o una tabla. Si cayó sobre tu auto, quedate adentro, no toques partes metálicas y llamá a emergencias.» La misma fuente reemplaza «(esto es una deducción, no una cita)» sobre la reenergización.

**H2 (medio): reemplazar la fuente `openstax-trafos`.** La usan el párrafo de alta tensión, la fila «Transformador» y la tarjeta `t-alta-tension`. **Corrección:** J. C. Wright, MIT, 22.081J (otoño 2010), «Toolbox: Electrical Systems Dynamics», https://ocw.mit.edu/courses/22-081j-introduction-to-sustainable-energy-fall-2010/327ed2c5275c48dc2fca48a4017c757a_MIT22_081JF10_lec08a.pdf (leído: con alterna se usan transformadores para subir la tensión, transmitir con poca corriente y bajar en la carga, y así bajan las pérdidas; `curso-abierto`, `academica: true`, ubicación «AC transmission reduces losses»).

**H3 (menor): los valores del semestre 59 son provisorios.** El informe (§2) dice que los indicadores definitivos salen cuando el ENRE resuelva la fuerza mayor invocada. **Corrección:** «Son valores provisorios de ese semestre: el ENRE todavía tiene que resolver la fuerza mayor invocada.»

**H4 (menor): `p-leer-informe-saidi` pide algo que el informe no trae por comuna.** Las tablas por partido o comuna solo están descontando la fuerza mayor; con todas las interrupciones hay totales por empresa. **Corrección:** «…compará con el promedio de la empresa. Después mirá en el total de la empresa qué cambia al incluir la fuerza mayor.»

**H5 (menor): la explicación de `q-troncal` no se entiende** («La más baja del transporte troncal no sirve…»). **Corrección:** «La troncal va en 500 kV y la regional en 132 kV. Con 13,2 kV o menos las pérdidas en largas distancias serían enormes.»

**H6 (menor): «actúa primero el más cercano» tiene una excepción habitual (oficio, sin fuente).** En el esquema de «salvar fusibles», el reconectador hace un primer disparo rápido antes de que se queme el fusible. Afecta a la coordinación y a `e-selectividad`. **Corrección:** agregar en «Selectividad»: «Ante una falla pasajera, algunas redes hacen lo contrario en el primer intento: el reconectador abre rápido para que el fusible no se queme (esto es oficio, no está en la fuente).» Y en el enunciado de `e-selectividad`: «Falla el ramal y la falla es permanente».

**H7 (menor): ubicación corta.** La oración sobre interruptores grandes, reconectadores y fusibles cita solo «Breakers»; los reconectadores de poste y los fusibles están en «Over-Current Protection» (p. 2 y 3), y «a distancia» no figura: la fuente dice que los mandan los relés. **Corrección:** «Los interruptores grandes los mandan los relés» y `loc="Over-Current Protection y Breakers"`.

**H8 (menor): las cifras de FLISR son estimaciones.** El DOE las compara contra lo estimado sin FLISR. **Corrección:** «se estima que redujo hasta un 45 %…».

**No comprobado.** La pantalla de los dos simuladores; OpenStax; el nombre actual del organismo en todas sus páginas (lo vi como ENReGE en la de consejos).


## Segunda vuelta (2026-12-27, sobre `d1e4188` y `951eddc`)

La tabla y el texto de arriba describen la versión anterior; el estado de cada hallazgo es el de acá.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 cable caído | cerrado | leí el recuadro; NWS regla 8 (texto del PDF) y ESA Ontario (citas pedidas a WebFetch); lo que se perdió en la reescritura va como N1 |
| H2 OpenStax | cerrado | `grep` sin OpenStax en el tema; encabezados y frases en el PDF de MIT 22.081J |
| H3 provisorios | cerrado | diff |
| H4 problema del informe | cerrado | diff |
| H5 `q-troncal` | cerrado | diff |
| H6 salvar fusibles | cerrado | diff: frase rotulada como oficio y «falla permanente» en `e-selectividad` |
| H7 ubicación | cerrado | diff contra el texto de Utah |
| H8 estimaciones | cerrado | diff |

## Hallazgos de la segunda vuelta

**N1 (medio): al reescribir el recuadro se perdió avisar a los demás.** La versión anterior decía «no dejes que otros se acerquen» y «no toques nada que lo esté tocando: un alambrado, un charco, un auto»; la nueva no dice ninguna de las dos. Quien lee con el cable adelante puede quedarse lejos y dejar que un vecino se acerque al auto. **Corrección** en el punto 1: «Quedate lejos y no dejes que nadie se acerque. Tampoco toques nada que el cable esté tocando: un alambrado, un charco, un auto.» Lo de avisar a otros y no acercarse al auto está en la página de CDC en castellano ya citada; lo del alambrado y el charco es oficio. Igual en el apagón.

**N2 (menor): la página de CDC en castellano contradice el punto 5 y el texto no lo dice.** Manda seguir manejando para alejarse del cable (leído); ESA también admite salir manejando si se puede sin riesgo; NWS manda quedarse. **Decisión:** citarla así confunde un poco a quien abra la fuente. No la sacaría: sirve para lo que coincide (no tocar y avisar a otros). **Corrección:** en la fuente `cdc-electricidad`, `ubicacion: "no tocar el cable y avisar a otros; sobre el auto no la seguimos: el recuadro indica quedarse adentro (NWS)"`. Y en el punto 4 las citas cubren solo el teléfono del ente: sumar `nws-cables` (911) y `cdc-electricidad` (distribuidora). En el 6, agregar «hasta quedar tan lejos como en el punto 1».


## Vuelta de cierre (2026-12-27, sobre `90cac59`)

| Hallazgo de la segunda vuelta | Estado | Cómo lo comprobé |
|---|---|---|
| N1 avisar a los demás | cerrado | leí los 7 puntos de corrido: alejarse y alejar, cuánto, con tensión, no tocar, llamar, auto, fuego; dicen lo mismo que el apagón |
| N2 citas y CDC | cerrado | diff: `ubicacion` dice qué no se sigue, citas en el punto 5 y referencia al punto 2 en el 7 |

No abrí hallazgos nuevos.

Estado del tema: APROBADO · 0 abiertos
