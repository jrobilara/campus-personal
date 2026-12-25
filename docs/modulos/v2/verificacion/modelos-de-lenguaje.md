# Verificación F4: Modelos de lenguaje: tokens, atención y temperatura

- **Tema:** `ia/modelos-de-lenguaje` (commit 1bf466a)
- **Fecha:** 2026-12-24
- **Verificador:** ia-b (Sonnet 5.6, distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Jurafsky y Martin (caps. 1, 2, 3, 7, 11), Vaswani, Holtzman, Lewis: pasajes buscados en el PDF. Dahl: preprint v2 **y** versión publicada (https://dho.stanford.edu/wp-content/uploads/Hallucinations_JLA.pdf), pasajes. Glosario de Anthropic leído. Softmax, top-p, atención, bigramas e intervalo rehechos con script; bloque Python ejecutado (imprime lo que dice). `p-bigrama` probado con los 266 mensajes de commit de este repo.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | 58 % a 88 % según el modelo, estudio de 2024 | dahl-2024 | introducción | ✅ | también en la publicada. (El cap. 11 de J&M dice 69-88: es de una versión previa.) Ver H2 |
| 2 | Predice el próximo token y repite | jm-intro | §1.2, §1.7 | ✅ | leído |
| 3 | Token no es palabra; depende de modelo e idioma | jm-tokens, glosario | §2.4, Tokens | ✅ | leído |
| 4 | gato 2/3, perro 1/3 | cálculo | — | ✅ | — |
| 5 | Contar secuencias largas no escala | jm-ngramas | §3.6 | ✅ | §3.6 trata las secuencias nunca vistas; la frase más directa está en §3.1 |
| 6 | Embedding, red, atención, transformer, posición | jm-transformers | §7.1, §7.2, §7.4 | ✅ | leído |
| 7 | q, k, v; softmax escalada; cabezas | vaswani | §3.2.1, §3.2.2 | ✅ | leído |
| 8 | Pesos 0,045 / 0,768 / 0,187; salida (7,68; 1,87) | cálculo | — | ✅ | — |
| 9 | Solo atención, en traducción | vaswani | resumen | ✅ | leído |
| 10 | Preentrenar, instrucciones, preferencias | jm-intro | §1.6 | ✅ | leído |
| 11 | Temperatura y top-p | jm §7.6.3; holtzman §3.1 | — | ✅ | leído; 66,5/24,5/9, 86,7, 50,6, 73,1/26,9 correctos |
| 12 | Greedy determinista; un servicio puede variar con temperatura 0 | jm §7.6.1; glosario | Temperature | ✅ | no promete respuestas idénticas |
| 13 | Ventana de contexto | glosario | Context window | ✅ | leído |
| 14 | Alucinación y mala calibración | jm-rag | intro cap. 11 | ✅ | leído |
| 15 | RAG reduce, no elimina | lewis, jm-rag | §1-2, §11.4 | ✅ | leído |
| 16 | Contaminación de evaluaciones | jm-intro | §1.9 | ✅ | leído |
| 17 | 18 de 20 → 70 % a 97 % | cálculo | — | ⚠️ | Ver H4 |
| 18 | Inyección de instrucciones | jm-intro | §1.10 | ✅ | leído; el consejo de permisos, Ver H3 |
| 19 | Privacidad | criterio | — | ✅ | rotulado |
| 20 | Raíz de d_k | vaswani | nota 4 | ✅ | leído |
| 21 | SimAprendizaje `temperatura`: consigna y props | código | — | ✅ | se contesta con lo que muestra |
| 22 | Sin "entiende" ni "piensa" sueltos | — | — | ✅ | revisado el cuerpo y la práctica |

**Ejercicios, `ordenar`, `emparejar` y trivia:** resueltos antes de mirar. e-softmax 88,1 %; e-bigrama 50 % (33,3 correcto como error); e-rag falso; `ordenar` sin intercambio vecino válido; `emparejar` único; trivia sin segunda respuesta defendible. YAML sin campos cortados.

**Estado del tema: OBSERVADO** (5 abiertos).

## Hallazgos abiertos

**H1 (medio): `p-evaluar` manda datos del trabajo afuera sin aviso,** contra lo que el propio tema aconseja en "Privacidad".
- Actual: `Juntá 30 preguntas de tu trabajo con respuesta que puedas comprobar, pasalas por un asistente dos veces cada una`
- Nuevo: `Juntá 30 preguntas parecidas a las de tu trabajo, sin nombres de clientes, claves ni datos internos, con respuesta que puedas comprobar; pasalas por un asistente dos veces cada una`

**H2 (menor): qué modelos y qué preguntas.** La cifra es de cuatro modelos de 2023, de uso general y sin buscador, sobre casos tomados al azar; "inventadas" es más estrecho que la definición del estudio (no coinciden con los hechos legales). El tema ya aclara que no vale para hoy.
- Actual: `Un estudio de 2024 hizo preguntas verificables sobre casos federales de Estados Unidos a los modelos de ese momento y encontró respuestas inventadas entre el 58 % y el 88 % de las veces, según el modelo`
- Nuevo: `Un estudio publicado en 2024 hizo preguntas verificables sobre casos federales de Estados Unidos, tomados al azar, a cuatro modelos de 2023 (GPT-4, GPT-3.5, PaLM 2 y Llama 2), sin buscador: las respuestas no coincidían con los hechos entre el 58 % y el 88 % de las veces, según el modelo`

**H3 (menor): criterio sin rotular.** La cita cubre el riesgo, no el consejo.
- Actual: `Dale solo los permisos que hagan falta y que lo irreversible lo confirme una persona.`
- Nuevo: `Como criterio de trabajo: dale solo los permisos que hagan falta y que lo irreversible lo confirme una persona.`

**H4 (menor): intervalo sin método** (con otro cambia: el exacto de Clopper-Pearson, calculado con script, da 68 % a 99 %).
- Actual: `el intervalo del 95 % va de 70 % a 97 %.`
- Nuevo: `el intervalo del 95 % (método de Wilson) va de 70 % a 97 %.`

**H5 (menor): `p-bigrama` con trigramas copia el texto.** Con los commits de este repo, de 20 frases salen copiadas textuales unas 4 con bigramas y 11 con trigramas: parece que "se rompen menos" y en parte es copia.
- Actual: `generá veinte frases y anotá en qué se rompen. Repetí con trigramas y compará.`
- Nuevo: `generá veinte frases y anotá en qué se rompen y cuántas son copia textual de tu texto. Repetí con trigramas y compará las dos cosas.`

## Cierre de ronda 2 (2026-12-25, `git diff c7ebe4f..13aacde`)

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (13aacde) | `p-evaluar` pide preguntas inventadas o públicas y avisa que no se manden datos del trabajo ni de personas |
| H2 | CERRADO (13aacde) | modelos, año y "tomados al azar"; "sin buscador" cotejado con §4.4 de la versión publicada (modelos usados tal como vienen, consultados directo) |
| H3 | CERRADO (13aacde) | "Como criterio de trabajo" |
| H4 | CERRADO (13aacde) | "(método de Wilson)" |
| H5 | CERRADO (13aacde) | pide contar las copias textuales |

Ningún ejercicio, trivia ni tarjeta dependía de lo cambiado. YAML leído con un parser.

**Estado del tema: APROBADO** · 0 abiertos
