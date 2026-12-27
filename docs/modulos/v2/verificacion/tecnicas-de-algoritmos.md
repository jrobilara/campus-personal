# Verificación: Técnicas de algoritmos: dividir, elegir, recordar, volver atrás

- **Tema:** `informatica/tecnicas-de-algoritmos`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé los cinco PDF y los pasé a texto con `pdftotext`: la clase 2 de MIT 6.0002 entera y, de Erickson, los pasajes citados de los caps. 1 a 4 (no los capítulos completos; las figuras, no). Extraje el programa de la mochila desde el MDX y lo corrí con `python3`. Rehíce la tabla de operaciones con un script propio. Leí `SimAlgoritmo.tsx`. Sin build ni app.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Fuerza bruta: enumerar, descartar, elegir | mit-opt | diap. 4 | ✅ | pasaje leído en el original |
| 2 | Programa: 47, 40, 47, 47; el voraz lleva cámara, olla y libro | código | | ✅ | ejecutado, salida idéntica |
| 3 | 2⁴⁰ a 4 o 5 µs: unos dos meses | cuenta | | ✅ | 51 a 64 días. Medí 3,9 a 5,6 µs con 18 a 22 cosas (PC cargada); está rotulado como estimación |
| 4 | Ojo: 30 contra 47; monedas 1, 7, 10: cinco contra dos | cuenta | | ✅ | |
| 5 | Dividir y vencer: tres pasos; mezcla Θ(n log n) | erickson-rec | §1.6, §1.4 | ✅ | pasaje leído |
| 6 | 42 828 y 3 960 782 comparaciones | script del autor | | ✅ plausible | no tengo su semilla: con otras doce da 42,8 mil y 3,96 a 4,06 millones |
| 7 | Voraz: sin subproblemas; rara vez es correcto | erickson-pd | §3.5 | ✅ | pasaje leído |
| 8 | Argumento de intercambio | erickson-voraz | §4.3 | ✅ | pasaje leído |
| 9 | Recursión sin repetir; lo difícil es la recurrencia | erickson-pd | §3.4 | ✅ | pasaje leído |
| 10 | Subproblemas repetidos y subestructura óptima; memo | mit-opt | diap. 20, 18 | ✅ | pasaje leído; la recurrencia M(i, c) y el n·C, revisados |
| 11 | Vuelta atrás; "va o no va" | erickson-bt | §2.4, §2.3 | ✅ | pasaje leído |
| 12 | Podar no cambia el orden del peor caso | mit-opt | diap. 8 | ✅ | pasaje leído |
| 13 | Tabla de operaciones, las cuatro filas | script | | ✅ idéntica | `random.Random(1)`, mochilas de 10, 15, 20 y 22 sacadas en ese orden |
| 14 | Voraz sin garantía; Fibonacci repite | mit-opt | diap. 3, 16 a 19 | ✅ | pasaje leído |
| 15 | Simulador: consigna, "diez veces más rápida, tres cosas más" | componente | | ✅ | n de 1 a 1000; 2³ = 8 |
| 16 | Ejercicios, problemas, trivia y tarjetas | varias | | ✅ salvo H1 | 14, 17,9 min, emparejar y ordenar resueltos; no encontré opción incorrecta defendible |

## Hallazgos

**H1 (menor): `erickson-bt` no respalda la poda por cota.** `t-poda` ("o cuando ni con lo mejor que queda supera a tu mejor solución") y `q-poda-efecto` ("no pueden mejorar la respuesta") citan a Erickson cap. 2. En §2.1 a §2.4 corta por inválido (T < 0 en suma de subconjuntos) y menciona podas heurísticas en juegos, no la cota contra el récord (leí esos pasajes y busqué "prun" y "bound" en el capítulo). Corrección: que las dos se queden con lo que la fuente dice. Dorso de `t-poda`: "Cuando ya es inválida: no puede terminar en ninguna solución". En `q-poda-efecto`, opción correcta: "Evita explorar ramas que no pueden dar una solución válida". La cota contra el récord sigue explicada en el tema con el programa; si se la quiere en una tarjeta, buscar una fuente de *branch and bound* (no la busqué).

## Segunda vuelta (2026-12-27): control de `e9da49f`

Leí el diff, releí el tema, volví a extraer el código de la página y a correrlo (47, 40, 47, 47), y corrí `tests/integridad`, `contenido-v2`, `esquemas` y `proyectos` (122 en verde). Sin build.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 cota sin respaldo | ✅ cerrado, con resto en H2 | `t-poda` y `q-poda-efecto` hablan solo de validez |

**Citas cambiadas.** §3.8 de Erickson (Subset Sum), leído en el original: tabla de n por T, tiempo y espacio O(nT), y con T grande puede ser peor que la recursión; respalda `q-gramos`. Las cinco fuentes del tema se siguen usando. `q-voraz-14`, `e-memoria-siempre` y el emparejar no dejan afirmaciones sin respaldo en el tema.

**H2 (menor): `t-poda` pregunta por el máximo y el dorso ya no contesta eso.** Frente: "al buscar el máximo"; dorso: solo la rama inválida. El tema enseña además la cota contra el récord, así que la tarjeta hace memorizar media respuesta. Viene de la corrección que propuse yo. Corrección: frente "En vuelta atrás, una elección ya rompió una restricción. ¿Qué hacés con esa rama y por qué es seguro?"; dorso "La cortás: nada de lo que siga puede volverla válida."

**Cierre (`ebf7d9b`).** H2 ✅ cerrado: leí el diff, `t-poda` tiene el frente y el dorso propuestos.

Estado del tema: APROBADO · 0 abiertos
