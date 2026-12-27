# Verificación: Decidir sin todos los datos

- **Tema:** `probabilidad-estadistica/decidir-sin-todos-los-datos`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé y leí los originales (SEP en HTML completo, sin resumen; MIT 15.053, York y Baron y Hershey en PDF a texto, los pasajes que se citan). Rehíce con Python la tabla, el diagnóstico, la sensibilidad y la binomial. `SimDistribucion` comparado con su componente, sin navegador ni build.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Decisión contra resultado; sesgo de resultado | baron-hershey | resumen e introducción | ✅ | pasaje leído en el original |
| 2 | Estados, actos, resultados; probabilidades subjetivas; utilidad no es plata; decisión única | sep-decision | intro, §1 y §2.1 | ✅ | leído |
| 3 | Valor esperado, peor caso, arrepentimiento | york-decision | tablas y criterios | ✅ | leído |
| 4 | Información perfecta e imperfecta; la perfecta es el techo | mit15053 | lec. 19 | ✅ | leído |
| 5 | 4,2 / 3,5 / 9; peor caso; arrepentimiento 7 / 2 / 9 | script | | ✅ | |
| 6 | VIPI 1,4; 0,66 y 0,05; 5,29, 0,71, 2,59; mejora 0,91; corte 2/9 | script | | ✅ | 70/70: mejora 0,35; 100/100: 1,4 |
| 7 | Dominación entre opciones | script | | ⚠️ H2 | arreglar (2, 7) domina a cambiar (9, 9) |
| 8 | `SimDistribucion`: barra del cero 0,2; P(≥16 de 20) = 0,63 | componente | | ✅ | |
| 9 | Ejercicios, trivia, tarjetas, problemas | script y lectura | | ✅ | resueltos; no encontré segunda respuesta |
| 10 | No es consejo financiero ni médico | lectura | | ✅ | |

## Hallazgos de la primera vuelta (historia; su estado está abajo)

**H1 (medio): la visita de diagnóstico parece contradecir a "llamar".** La mejor opción es "Llamar y arreglar" y la unidad es "una visita vale 1", pero después "si [el técnico] cobra 1, no conviene". Quien lee entiende que no conviene llamarlo, y además que al venir a arreglar ya diagnostica. Lo que la cuenta compara es un diagnóstico pago **aparte** contra arreglar a ciegas. Corrección: en la tabla, "Arreglar sin diagnosticar (cambiar lo que parezca)"; y antes de la cuenta: "Supongamos que además se puede pagar una revisión aparte, solo para saber qué es, antes de decidir; el arreglo se paga después como en la tabla". Al final: "si esa revisión cobra 1…".

**H2 (menor): "Cambiar ya" nunca puede ganar y no se dice.** Cuesta más que arreglar en los dos estados (9 contra 2 y 9 contra 7), así que con ninguna probabilidad conviene. Es una idea útil (dominación) y explica por qué la sensibilidad solo compara dos. Corrección, tras la tabla de arrepentimiento: "Mirá que cambiar ya pierde contra arreglar pase lo que pase: está **dominada** y se puede tachar sin saber ninguna probabilidad. Con estos números; si arreglar un compresor costara más que una nueva, volvería a la mesa".

**H3 (menor): con chispas, desenchufar puede no ser seguro.** "Si hay olor a quemado o chispas, la desenchufás y listo". Si las chispas son en el enchufe, no hay que tocarlo. Corrección: "…cortás la luz desde la llave general y recién ahí la desenchufás; si las chispas son en el enchufe, no lo toques, y que lo mire un electricista".

## Segunda vuelta (commit `4f60c85`)

Leí el diff y releí el tema; las cuentas no cambiaron. Sin build.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 visita contra "llamar" | ✅ cerrado | Fila "Arreglar sin diagnosticar", revisión aparte explicada y `p-tres-pruebas` con las mismas palabras |
| H2 dominación | ✅ cerrado | Párrafo tras el arrepentimiento; 9 > 2 y 9 > 7, y la salvedad es correcta |
| H3 chispas | ✅ cerrado | Llave general antes de desenchufar; en el enchufe, no tocar |

Estado del tema: APROBADO · 0 abiertos
