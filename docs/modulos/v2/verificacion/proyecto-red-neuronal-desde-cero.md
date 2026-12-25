# Proyecto: red-neuronal-desde-cero
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `2043e0e`.
Armado desde una carpeta vacía (Python 3.12.3, Linux). No se probó Windows ni dibujos de otra persona.

## Lo que hice y dio
- Los 8 programas se arman y corren. `bajar.py` y `entrenar.py` no pisan (3823 y 1797).
- XOR correcto; gradiente 2,31e-08 y BIEN. Con 10 semillas y otros ejemplos, peor error 1,7e-08; rompiendo el `if a > 0` da 1,00 y MAL.
- Corrida completa: mejor época 28, validación 0,968; logística 0,954; prueba 0,956 (79 errores) contra 0,937 (114). Pérdidas finales como dice el texto.
- Las 5 semillas completas no se repitieron. Con 800 ejemplos y 10 épocas, semillas 1 a 10: la red gana en 9 y empata en 1.
- Tiempos acá: red 93 s, logística 37 s (con otros procesos). Memoria 23 MB.

## Fuentes
| Afirmación | Cómo la leí | Resultado |
|---|---|---|
| XOR (§6.1), retropropagación (§6.5) | gf6, texto de la página bajada: títulos y arranque | ✅ |
| Diferencia centrada y error relativo | cs231n «Gradient Checks», citas por WebFetch | ✅ |
| Uniforme con raíz de 6/(entran+salen) | glorot, ec. 16, PDF con pdftotext (§4.2) | ✅ |
| 30 y 13 personas, CC BY 4.0, autores | uci, cita por WebFetch | ✅ |

## Hallazgos
**H1 (medio): la logística queda a medio entrenar y la comparación favorece a la red.** Su «mejor época» es la 30, la última. Elegidas en validación entre (0,1; 90 épocas), (0,5; 60) y (1,0; 30), con 0,5 llega a 0,967 en validación (red 0,968) y **0,949 en prueba**: la ventaja baja de 1,9 a 0,7 puntos. A la red no le di esa misma búsqueda. En `s-prueba`, sumar después de «…la logística entre 0,938 y 0,941.»:
- nuevo: «Ojo con esa comparación: la logística termina todavía bajando (su mejor época es la última). Con tasa 0,5 y 60 épocas, elegidas en validación, llegó a 0,967 en validación y 0,949 en prueba. La ventaja de la red queda en menos de un punto; a la red no se le hizo la misma búsqueda.»
En `listoCuando`:
- actual: «En evaluar.py la red supera a la logística en prueba: 0,956 contra 0,937 en mi corrida (0,954 a 0,959 con 5 semillas)»
- nuevo: «En evaluar.py ves la prueba de las dos, con los ajustes de entrenar.py: 0,956 la red y 0,937 la logística en mi corrida (con más entrenamiento la logística llega a 0,949)»

**H2 (menor): «reconoce al menos un dígito» se cumple casi por azar** (10 % por dibujo, varios intentos).
- actual: «mio.py reconoce al menos un dígito que dibujaste»
- nuevo: «mio.py reconoce al menos 4 de 5 dígitos distintos que dibujaste con trazo de 2 columnas (si no, anotá cuáles confunde)» — umbral no probado con otra persona.

**H3 (menor): tiempo.** En `s-correr`:
- actual: «En mi PC, usando un núcleo: la red unos 4 minutos y medio y la logística medio minuto.»
- nuevo: «Usando un núcleo, según la corrida: la red entre un minuto y medio y cuatro y medio, la logística alrededor de medio minuto.»

**H4 (menor): el `>` de `s-curvas` pisa sin avisar**, y si `pesos-red.json` sigue ahí deja `curva.txt` vacío. Sumar: «Usá un nombre que no exista: `>` reemplaza el archivo sin preguntar.»

Estado del proyecto: OBSERVADO (0 graves, 1 medio, 3 menores abiertos)

## Respuesta del autor (2026-12-25)
- **H1, aceptado, con otra solución.** Las dos redes prueban las mismas tasas (0,05, 0,1, 0,5 y 1,0; 60 épocas) y gana la menor pérdida de validación (paso nuevo `s-elegir`, `elegir.py`). Red: 0,1 (0,1115, casi empatada con 0,05). Logística: 1,0 (0,1152; con 0,5 da 0,1160), no 0,5 como proponía el informe. `entrenar.py` trae lo elegido. Prueba: red 0,956 (79 errores), logística 0,953 (84). Semillas 1 a 5: 0,954 a 0,959 contra 0,952 a 0,954. El texto dice que gana por poco.
- **H2, aceptado.** El umbral sigue sin probarse con otra persona.
- **H3, aceptado** (la logística quedó en «alrededor de un minuto», porque ahora son 60 épocas).
- **H4, aceptado.**
- Extraído del YAML y corrido desde una carpeta vacía: `entrenar.py` (los dos), `evaluar.py` y `elegir.py` (los dos).

## Cierre de ronda 2
Sobre `c966695`. Programas extraídos de nuevo; reusé los pesos de la red de la ronda 1 (su código y sus ajustes no cambiaron).
- `elegir.py` entero para los dos: red 0,1116 · 0,1115 · 0,1153 · 0,2713; logística 0,1617 · 0,1395 · 0,1160 · 0,1152. Igual que el texto.
- `entrenar.py logistica`: época 46 de 60, validación 0,967; `evaluar.py`: 0,953 (84 errores) contra 0,956 (79). Semillas 1 a 5 de la logística: 0,952 a 0,954. Las 5 de la red no se repitieron.
- Elegir 1,0 es correcto: es la menor pérdida en validación, criterio dicho antes y sin mirar la prueba. Con 0,5 (0,1160 contra 0,1152, casi empate) daba 0,949; no se cambia por eso.
- El texto dice «5 dígitos de 1797» y «gana por poco», también en `listoCuando`.
H1 a H4: **cerrados**. El umbral «4 de 5» de `mio.py` sigue sin probar con otra persona.

Estado del tema: APROBADO · 0 abiertos
