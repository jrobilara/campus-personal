# Verificación F4: Gestión de proyectos: lo esencial

- **Tema:** `software-gestion/gestion-de-proyectos`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 0 graves, 4 medios, 3 menores)

**Método.** Fuentes bajadas enteras (PDF de MIT, Little e ISTQB con pdftotext; Scrum, Kanban y ODU en HTML). Con Python: ida y vuelta de las dos redes, margen total y libre, todos los caminos críticos con D = 2, 3, 5, 6 y 13, tres puntos, pares y Little. El motor `flujo/cola.ts` corrido con semillas 42, 1, 2, 3, 7, 99, 123 y 2026 y una pasada de 2.000 semillas. `ordenar` con cada par vecino intercambiado. YAML sin campos cortados ni `$`. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo se miró |
|---|---|---|---|---|---|
| 1 | Ida, vuelta y holguras: A2 B5 C6 D10 E12 F9; C y F margen 3; crítico A-B-D-E = 12 | mit-cpm y cuenta | CP Algorithm, Slack | ✅ número; ⚠️ H1 | script y pasaje leído en el original |
| 2 | Puede haber varios caminos críticos; puede cambiar al acortar | mit-cpm | Critical Path | ✅ el cambio; ⚠️ H5 (con D = 2 hay dos: A-B-D-E y A-C-F) | pasaje leído en el original y script |
| 3 | Tres puntos, desvío, supuestos y error; aclara que es esfuerzo de pruebas | istqb | §5.1.4 | ✅ | pasaje leído en el original |
| 4 | D de 3 a 13 mueve la entrega de 10 a 20; D = 6 da 13 | cuenta | Formal | ✅ número; ⚠️ H4 | script |
| 5 | L = λW; TH = WIP/CT; conservación; no depende del orden de atención | little | §2, §4.2 y historia de la prueba | ✅ | pasaje leído en el original |
| 6 | 20 / 5 = 4; 10 / 5 = 2; 30 / 6 = 5; 12 / 4 = 3 | cuenta | Formal y práctica | ✅ | script |
| 7 | Ley de Brooks, dicha como observación; n(n−1)/2; 6 y 21 | odu-equipo | §1.1.1 | ✅ (H7) | pasaje leído en el original |
| 8 | Sprint de un mes o menos, 10 o menos, roles, Sprint Goal, Done, orden del PO | scrum | guía 2020 | ✅ | pasaje leído en el original |
| 9 | Sin iteraciones ni cargos; WIP con señal de capacidad; 4 métricas | kanban | v2025.5 | ✅ | pasaje leído en el original |
| 10 | Cascada contra iterativo | istqb | §2.1.1 | ⚠️ H6 | pasaje leído en el original |
| 11 | Probabilidad, impacto y respuestas al riesgo | istqb | §5.2 | ⚠️ H2 | pasaje leído en el original |
| 12 | Cola: con 8/h y 2 técnicos crece en las 8 semillas; con 3 se vacía casi siempre (cola ≥15 a las 15 h en 8 % de las semillas) | código | cola.ts | ⚠️ H7 | script sobre el motor del repo |
| 13 | `SimGrafo`: «app» bloqueada dice qué necesita; hay pasos con 2 disponibles | código | SimGrafo.tsx, grafos.ts | ✅ | código leído |
| 14 | `e-camino-critico` 15 (A-B-E-F, C y D margen 2; errores 19 y 13); `e-tres-puntos` 7 (errores 8 y 6); `e-little-equipo` 5 | cuenta | practica.yaml | ✅ | script |
| 15 | `e-orden-cpm`: ningún par vecino se puede invertir (el enunciado ya excluye fecha comprometida) | — | practica.yaml | ✅ | a mano |
| 16 | 5 trivias sin segunda respuesta | varias | practica.yaml | ✅ | resueltas |
| 17 | `p-medir-flujo` se puede hacer con lo que pide | — | practica.yaml | ❌ H3 | lo seguí |
| 18 | Materias 3632, 3661, 3659 | materias.yaml | — | ✅ código y nombre | fragmento buscado |

## No comprobado

- El libro de Brooks (se cita por el curso de ODU, que sí lo atribuye).

## Hallazgos abiertos

**H1 (medio): el margen de C y F es compartido.** `tema.mdx`, «La vuelta». Margen libre de C = 0: si C usa sus 3 días, F queda con 0. El texto invita a sumar 3 + 3.

Actual:
```text
F también tiene 3.
```
Nuevo:
```text
F también tiene 3, pero son los mismos 3 días: F espera a C, así que si C los usa, F se queda sin margen.
```

**H2 (medio): respuestas de riesgo de producto usadas como generales.** `tema.mdx`, «Sumar gente, riesgos y cierre». ISTQB enumera mitigar, aceptar, transferir y contingencia en §5.2.4, control del riesgo de producto; los riesgos de proyecto van aparte (§5.2.2). El texto no lo dice.

Actual:
```text
tener un plan B<Cita f="istqb" loc="§5.2" />.
```
Nuevo:
```text
tener un plan B<Cita f="istqb" loc="§5.2" />. ISTQB enumera esas respuestas para el riesgo del producto que se prueba; acá las extiendo a los riesgos del proyecto.
```

**H3 (medio): con los datos pedidos no se sabe cuánto tardó cada tarea.** `practica.yaml`, `p-medir-flujo`. Solo se anotan cantidades por día; la comparación final pide fechas por tarea.

Actual:
```text
anotá cada día cuántas tareas tenés empezadas y cuántas terminaste.
```
Nuevo:
```text
anotá cada día cuántas tareas tenés empezadas y cuántas terminaste, y por cada tarea el día que la empezaste y el día que la terminaste.
```

**H4 (medio): «probablemente el 13» choca con «probable 5».** `tema.mdx`, «Estimar con rango». Con el valor probable de D (5) sale el 12; el 13 sale de la estimación ponderada (6).

Actual:
```text
Decí «probablemente el 13, puede llegar al 20», no «el 12».
```
Nuevo:
```text
Decí «calculo el 13, puede llegar al 20», no «el 12»: el 13 sale de la estimación ponderada, no del valor más probable.
```

**H5 (menor): puede haber más de un camino crítico.** `tema.mdx`. La diapositiva citada lo dice y el tema no.

Actual:
```text
el más largo, con margen cero.
```
Nuevo:
```text
el más largo, con margen cero (puede haber más de uno).
```

**H6 (menor): la fuente no habla de pruebas «de punta a punta».** `tema.mdx`, último párrafo de «Scrum y Kanban». §2.1.1: en secuenciales la prueba dinámica no se puede hacer temprano.

Actual:
```text
las pruebas de punta a punta llegan al final
```
Nuevo:
```text
las pruebas que ejecutan el programa recién llegan en las fases finales
```

**H7 (menor): «repetí» sin reiniciar arrastra la cola.** `tema.mdx`, consigna de `SimFlujo`. Al pasar a 3 la cola vieja sigue (semilla 7: de 48 recién baja a 18 tras 20 h), y la comparación confunde. Reiniciar conserva los controles.

Actual:
```text
Después poné 3 técnicos y repetí.
```
Nuevo:
```text
Después poné 3, tocá «Reiniciar» y repetí.
```

**Estado del tema: OBSERVADO** (7 abiertos).

## Cierre de ronda 2 (2026-12-25, `git diff 11da109..8cf2b2c`)

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (8cf2b2c) | Script: C margen total 3 y libre 0, F 3 y 3; usando 1, 2 o 3 días en C, a F le quedan 2, 1 o 0. En `e-camino-critico`, C y D comparten 2 días (con 1 o 2 en C, a D le quedan 1 o 0; con 3 la entrega pasa a 16). |
| H2 | CERRADO (8cf2b2c) | El texto dice que ISTQB enumera las respuestas para el riesgo de producto y que la extensión es propia (§5.2.4). |
| H3 | CERRADO (8cf2b2c) | Seguido con dos juegos de 10 días inventados: con la ventana que arranca y cierra vacía, Little 2,44 = real 2,44 (resta de fechas); con tareas que vienen de antes y quedan abiertas, 5,0 contra 4,5. Se puede hacer con lo que pide. |
| H4 | CERRADO (8cf2b2c) | «calculo el 13», y dice de dónde sale. |
| H5 | CERRADO (8cf2b2c) | «puede haber más de uno». |
| H6 | CERRADO (8cf2b2c) | «pruebas que ejecutan el programa… fases finales», como §2.1.1. |
| H7 | CERRADO (8cf2b2c) | Consigna de 151 caracteres con «Reiniciar». |

Hallazgos nuevos: ninguno. YAML parseado, sin `$`. Sin builds.

Estado del tema: APROBADO · 0 abiertos
