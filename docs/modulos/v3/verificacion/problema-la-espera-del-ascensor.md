# Verificación: El edificio se queja de que el ascensor tarda

- **Problema:** `la-espera-del-ascensor`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé y leí el texto de Maister, de las diapositivas de Odoni (pdftotext) y del catálogo Mitsubishi (pdftotext). Con un script: M/M/1, W·μ = 1/(1−ρ) da 2, 5, 10, 20 y 100 para ρ = 0,5; 0,8; 0,9; 0,95 y 0,99. Además, un modelo mío y simplificado de la mañana (llamada pareja desde cualquiera de los pisos 1 a 10, coche libre): recorrido medio hasta el que llama de 5,5 pisos estacionado en planta baja, 2,5 en el 5 y 2,7 en el 7. El problema no trae cuentas propias. Larson no aparece.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | La demora crece muchísimo cerca de la capacidad | Odoni, MIT | High Sensitivity of Delay; W = 1/(μ−λ) | pasaje leído en el original | Es M/M/1; el texto lo generaliza sin números |
| 2 | Espera desocupada, incierta o sin explicación se siente más larga | Maister | proposiciones | pasaje leído en el original | "Occupied…", "Uncertain…", "Unexplained Waits Are Longer" |
| 3 | Algunos controles estacionan el coche libre en planta principal | Mitsubishi | Main Floor Parking | pasaje leído en el original | "always parks on the main (lobby) floor" |
| 4 | Hotel, espejos, bajaron las quejas sin cambiar la espera | Maister | cita a Sasser et al. | pasaje leído en el original | Es de segunda mano (H2) |
| 5 | Estacionar en el piso que conviene según la hora | Mitsubishi (citada) | — | no verificado | La fuente solo describe la planta principal (H1) |

## Hallazgos abiertos

**H1 (medio): estacionamiento: la fuente solo cubre la planta baja, que a la mañana es lo contrario de lo que conviene.** `datos[2]` y salida 3. A la mañana, en un edificio de viviendas, la gente llama desde arriba para bajar; un coche que vuelve solo a planta baja alarga esa espera (ver el modelo del método). Junto con el dato de las quejas de 7 a 9, se puede pedir justo eso. Mitsubishi no respalda "el piso que conviene según la hora". Corrección: sacar `fuente: mitsubishi` de la salida (queda en el dato) y poner en `detalle`: "Preguntarle a la empresa de mantenimiento si el control permite elegir dónde espera. Ojo: a la mañana, con la gente bajando, dejarlo en planta baja suele ser lo peor; conviene más arriba. No todos los equipos lo permiten."

**H2 (medio): la anécdota de los espejos se cuenta como hecho.** Salida 4, `ganas`. Maister la toma de Sasser y otros (1979), habla de "the well-known hotel group" sin nombrarlo y no da datos. Corrección: "Barato. Maister repite, de otros autores y sin datos ni nombre del hotel, que unos espejos bajaron las quejas sin cambiar la espera: tomalo como anécdota."

**H3 (menor): el indicador de piso no es un cartel.** Salida 4 y `seguridad[1]`, que habla solo de espejo y cartel. Un indicador se conecta al control del ascensor. Corrección: "El espejo o el cartel van fuera de la cabina, o los instala quien mantiene el ascensor; un indicador de piso lo instala solo esa empresa. Nunca trabes…".

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `4a32ae7` (HEAD `aa060c5`). Releí el problema entero contra los textos ya leídos en la primera vuelta; no hay fuentes nuevas. Topes del contrato contados con un script.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 planta baja | resuelto | La salida ya no cita Mitsubishi (que sigue respaldando el dato) y advierte que a la mañana conviene que no espere siempre abajo. |
| H2 espejos | resuelto | Dice que es repetido de otros, sin datos ni nombre del hotel, y que es anécdota. |
| H3 indicador | resuelto | `seguridad[1]` lo deja solo a la empresa. |

Estado: APROBADO · 0 abiertos
