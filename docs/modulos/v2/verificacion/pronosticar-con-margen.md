# Verificación: Pronosticar con margen

- **Tema:** `analisis-datos/pronosticar-con-margen`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** FPP3 (cap. 5 entero y §1.1) bajado como HTML y pasado a texto; PDF del Working Paper 224 de Green y Armstrong (resumen y definición de simple) con `pdftotext`. El código se extrajo del `.mdx`, se ejecutó y se comparó con `diff`. Cuentas y ejercicios rehechos con script. Datos de `ventas-mensuales` generados con el `datasets.ts` del repo y vista de líneas leída en `datos/vistas.tsx`. Sin build ni app. No contrasté el volumen y número de la revista en Crossref.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Sin margen no se sabe cuánto confiar | fpp3 | §5.5 | ✅ | pasaje leído en el original |
| 2 | Pronóstico de referencia como vara | fpp3 | §5.2 | ✅ | pasaje leído |
| 3 | Probar con datos no usados; origen que avanza | fpp3 | §5.8, §5.10 | ✅ | pasajes leídos |
| 4 | Código y salida publicada | ejecución | | ✅ idéntica | |
| 5 | Margen ±24: cuantil 80 % de 21 errores; 9 de 12 | script | | ✅ cuenta | fragilidad: H4 |
| 6 | Intervalo, normal y bootstrap | fpp3 | §5.5 | ✅ | pasaje leído |
| 7 | Puntaje de Winkler | fpp3 | §5.9 | ✅ | pasaje leído |
| 8 | σ√h y σ√(k+1); factor √2 en el segundo año | fpp3 | §5.5, tabla 5.2 | ✅ | pasaje leído |
| 9 | 32 trabajos, ninguno con ventaja en el balance; "simple" = se entiende | green-armstrong | Abstract y definición | ✅ cita; ⚠️ H3 | pasaje leído |
| 10 | El futuro que se parece menos al pasado se predice peor | fpp3 | §1.1 | ✅ | pasaje leído |
| 11 | Tabla "año 5" (1 de 12, +66, 66, 41) | cuenta | | sin verificar: H5 | la columna del año 4 sí da (9, −3, 16, 19) |
| 12 | Elegir con validación y usar la prueba una vez | fpp3 | §5.8 | ✅ | pasaje leído |
| 13 | Simulador y consigna | `SimDatos` | vista líneas | ⚠️ H2 | las tres lecturas por región coinciden con los datos |
| 14 | Ejercicios, tarjetas, trivia, problemas | varias | | ❌ H1; resto ✅ | resueltos; probé las opciones incorrectas y el orden |

Materia 3670: el plan de `unlam-planes.md` nombra "modelos descriptivos y predictivos"; se sostiene.

## Hallazgos

**H1 (grave): `e-mae-vara` explica un error con un número mal.** Los errores con signo (−10, +10, +25, −15) suman +10, y el promedio es 2,5, no 5. Quien cometa justo ese error no recibe la explicación, y quien haga la cuenta que describe el texto no llega a 5. Corrección en `practica.yaml`: `- valor: 2.5`.

**H2 (menor): la consigna del simulador no se entiende y pregunta por un mes que no existe.** La serie llega al mes 24, así que no hay dato del 25 contra el cual decir cuál fue "peor", y "¿En cuál región cada uno te parece peor?" se lee de dos formas. Corrección: "En cada región compará tres pronósticos tontos para el mes 25: repetir el mes 24, repetir el mes 13 o usar el promedio de los dos años. ¿Cuál descartarías en cada una, mirando la forma de la línea?".

**H3 (menor): el ejemplo del "año ajustado" no es "complicado" según la definición citada.** Para Green y Armstrong es simple lo que el usuario entiende, y el año ajustado se entiende. La revisión no dice nada sobre esta comparación. Corrección, después de "no que tenga pocas cuentas": "Con esa vara, nuestro año ajustado también es simple: que acá haya errado más es un dato de esta serie, no una confirmación de la revisión".

**H4 (menor): no avisa que un margen con 21 errores es muy grueso.** El 17.º error ordenado es 24 y el 18.º ya es 38: con un dato distinto el margen cambia más de la mitad, y tomar el puesto 80 % sin más tiende a quedar corto con pocos datos (criterio de oficio). Corrección, en "Del número al intervalo": "Con pocos errores este margen es grueso: acá salió ±24, y el error siguiente de la lista ya era 38. Tomalo como un mínimo y rearmalo cuando juntes más meses".

**H5 (menor): la tabla del año 5 no se puede rehacer.** Los doce valores de esa continuación no están publicados ni en el tema ni en `FUENTES-tramo3-2.md`. Corrección: agregar al bloque de código `kwh5 = [ ...12 valores... ]` y las cuatro líneas que imprimen la tabla, o dejar la lista en el informe de fuentes.

Estado del tema: CON HALLAZGOS · 5 abiertos

## Segunda vuelta (2026-12-27): `9567735`

Releí el tema y el diff de la práctica. Uní los dos bloques de código, los corrí y comparé con las dos salidas: idénticas. Sin build ni app.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 `e-mae-vara` | cerrado | `valor: 2.5`, que es el promedio con signo |
| H2 consigna | cerrado | Texto nuevo; coincide con lo que muestra la vista de líneas |
| H3 "año ajustado" | cerrado, con resto en N1 | Frase agregada |
| H4 margen con 21 errores | cerrado | ±24 y 38 coinciden con la lista ordenada |
| H5 tabla del año 5 | cerrado | Doce valores publicados; la salida da 9/−3/16/19 y 1/+66/66/41, igual que la tabla |

**N1 (menor, lo trajo la corrección de H3): "Es el resultado de esa revisión" quedó sin referente.** Ahora sigue a "no una confirmación de la revisión", y se lee como si lo de esta serie fuera el resultado. Corrección: cambiar "Es el resultado de esa revisión, no una ley: probalo contra la vara en tus datos." por "La revisión tampoco es una ley: en tus datos, probá siempre contra la vara."

Estado del tema: CON HALLAZGOS · 1 abiertos

**N1 cerrado** (`6a0bda1`): la frase quedó con el texto propuesto y el diff no toca nada más del tema.

Estado del tema: APROBADO · 0 abiertos
