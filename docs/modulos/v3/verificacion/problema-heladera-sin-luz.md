# Verificación: Se corta la luz 12 horas y tenés que mantener fría la heladera

- **Problema:** `heladera-sin-luz`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Abrí las fuentes con WebFetch pidiendo cita literal ("fragmento buscado": la cita la extrae la herramienta). El PDF de ANMAT lo leí con `pdftotext` ("original"). Cuenta rehecha con script: 20 pies = 6,096 m. USDA FSIS dio 403; la segunda fuente oficial es ANMAT (más Ready.gov).

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Heladera cerrada hasta unas 4 h | cdc-comida; ANMAT | horas | OK | fragmento buscado; ANMAT PDF leído en el original |
| 2 | Freezer 48 h lleno, 24 h a medias | cdc-comida; ANMAT | horas | OK | ídem |
| 3 | Qué se tira y cuándo | cdc-comida | descarte | **H1, H3** | fragmento buscado; CDC incluye frutas y verduras cortadas |
| 4 | Salud AR: 2 h o más fuera del frío | salud-ar | alimentos | OK, ver H3 | fragmento buscado |
| 5 | Remedio fuera de temperatura: consultar | fda-remedios | refrigerados | OK | fragmento buscado; contradicho por la salida 3 (H4) |
| 6 | Conservadora, termómetro, volver a congelar | cdc-comida | cooler/refreeze | OK, ver H4 y H5 | fragmento buscado |
| 7 | Grupo afuera, a más de 6 m, con detector | cdc-co | generadores | OK | fragmento buscado |
| 8 | "Lo que se enchufe al grupo, directo a él" | sin fuente | seguridad | **H2** | oficio |

Pistas: ninguna cuenta una salida entera. Las cuatro salidas son distintas. La idea de fondo se usa de verdad en el otro caso (caché con vencimiento).

## Hallazgos abiertos

**H1 (grave): faltan las verduras y frutas cortadas en la lista de lo que se tira.** `datos[2]` y salida 1. Dice "Carne, pescado, huevos, leche y sobras" y "En la heladera queda lo que aguanta afuera". El CDC, la fuente citada, dice "meat, fish, cut fruits and vegetables, eggs, milk, and leftovers". El caso menciona verdura y frascos: alguien puede comer una ensalada cortada tibia 12 horas. Corrección en `datos[2]`: "Carne, pollo, pescado, huevos, leche, sobras y frutas o verduras ya cortadas se tiran si…". En la salida 1: "En la heladera queda solo lo que se guarda afuera sin problema (fruta y verdura entera). Lácteos, fiambres y frascos abiertos que dicen 'una vez abierto, mantener en heladera' cuentan como delicados." (La parte de frascos y fiambres es oficio, no la cubre la cita del CDC.)

**H2 (grave): la instrucción del grupo electrógeno no se puede cumplir.** `seguridad[1]`: "Lo que se enchufe al grupo, directo a él". `seguridad[0]` pide el grupo a más de 6 m de aberturas y la heladera está adentro. Para cumplir "directo" hay que acercar el grupo o meterlo, que es el riesgo de monóxido. Además no dice nada de lluvia ni de combustible (oficio). Corrección: "Al grupo llegás con un prolongador para exterior, entero, de una sola pieza, con la sección que pida el consumo, sin zapatillas encadenadas ni tramos en el agua; nunca acerques el grupo a la casa para ahorrar cable. No lo uses bajo la lluvia ni le cargues nafta en caliente. Antes, confirmá en su manual que alcanza para arrancar la heladera."

**H3 (medio): dos reglas de descarte sin decidir cuál manda, y falta la guía argentina de alimentos.** `datos[2]` (4 horas sin luz o más de 4 °C) y `datos[3]` (2 horas fuera del frío) quedan una al lado de la otra. ANMAT, leída en el original: "Arroje los alimentos perecederos (incluidos la carne, el pollo, el pescado, los huevos y las sobras) que hayan perdido las temperaturas de refrigeración (temperaturas mayores a 5°C), por 2 horas o más", y "la heladera mantendrá los alimentos fríos durante unas 4 horas". Corrección: sumar la fuente `anmat` (https://www.anmat.gob.ar/Alimentos/Seguridad_los_alimentos_y_del_agua.pdf) y escribir la regla así: "Las 4 horas son lo que aguanta la heladera cerrada. Lo perecedero que haya estado 2 horas o más por encima de 5 °C se tira (ANMAT); si no sabés cuánto estuvo, se tira."

**H4 (medio): la salida 3 manda tirar el remedio.** "Para lo que no se puede congelar: a una conservadora… Lo que haya pasado de 4 °C se tira." El remedio es algo que no se congela y va ahí. La FDA dice que se consulte, y que si es para sostener la vida y no hay reemplazo se puede usar hasta conseguirlo. Tampoco dice en qué rango tiene que estar. Corrección: "La comida que haya pasado de 4 °C se tira. El remedio va con la temperatura de su prospecto (muchos piden entre 2 y 8 °C, verificalo en el tuyo); si se salió, no lo tires ni lo uses sin preguntar al farmacéutico o al médico." (El rango 2 a 8 °C es oficio.)

**H5 (medio): mirar el termómetro de a ratos no dice a qué temperatura estuvo.** Salida 3, "sabés a qué temperatura estuvo". Entre dos miradas puede subir o, pegado al hielo, bajar de cero. Corrección (oficio): pedir un termómetro de máxima y mínima, ponerlo junto a la comida y, si es común, escribir "ves a qué temperatura está cada vez que mirás".


## Segunda vuelta

Revisado el commit `aa060c5` (2026-12-27). Releí el problema entero.

- **H1: resuelto.** `datos[0]` suma pollo y frutas o verduras cortadas; la salida 1 aclara lácteos, fiambres y frascos abiertos.
- **H2: resuelto.** Pide prolongador para exterior de una pieza, lluvia, nafta y arranque. CDC (fragmento buscado): "Use an extension cord that is more than 20 feet long". Los topes del texto se cumplen.
- **H3: sigue abierto (medio).** ANMAT ya está, pero quedan dos reglas que no coinciden. `datos[0]`: pasadas 4 horas se tira todo lo que el termómetro no muestre a 4 °C o menos. `datos[1]` y salida 3: se tira recién con 2 horas o más. Heladera a 7 °C hace una hora, después de las 4: una dice tirar y la otra guardar, justo lo menos estricto. `datos[1]` además no dice qué temperatura es "el frío de heladera", y la salida 3 atribuye las 2 horas a `cdc-comida`, donde no las vi. Corrección exacta: `datos[0]`: "Con la puerta cerrada, la heladera aguanta unas 4 horas. El corte dura 12." `datos[1]` (fuente `anmat`): "Carne, pollo, pescado, huevos, leche, sobras y frutas o verduras ya cortadas se tiran si estuvieron 2 horas o más por encima de 5 °C. Sin un termómetro que lo muestre, pasadas 4 horas sin luz ni hielo, se tiran." En la salida 3 usar la misma frase (5 °C, o 4 °C en todas si prefiere el margen) y no atribuírsela al CDC.
- **H4: resuelto.** El remedio va por su prospecto y no se tira ni se usa sin preguntar.
- **H5: resuelto.** Termómetro de máxima y mínima, y "ves a qué temperatura está cada vez que mirás".

### Hallazgos nuevos

**H6 (medio): la corrección borró "no la pruebes".** Antes estaba en `datos` y en `seguridad` ("El olor y el aspecto no alcanzan, y probarla es peor"). Hoy no aparece en ningún lado. CDC: ante la duda, no probar y tirar. Corrección en `seguridad`: "Ante la duda con la comida, se tira. El olor y el aspecto no alcanzan, y no la pruebes para saber."

**H7 (menor): se perdió "con las manos secas" al enchufar al grupo.** Agregar al final de `seguridad[1]`: "Enchufá con las manos secas."

Estado: CON HALLAZGOS · 3 abiertos
