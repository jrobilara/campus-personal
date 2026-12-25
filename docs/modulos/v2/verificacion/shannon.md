# Verificación F4: Shannon, cuánto pesa una noticia

- **Tema:** `cultura-general/shannon` (commit `d639c1e`)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 0 graves, 1 medio, 5 menores)

**Método.** PDF y RFC bajados con curl y leídos como texto, por búsqueda de pasajes; MacKay abierto en §4.2 y en los pasajes de sorpresa, Huffman y Hamming. Todas las cuentas, el código del tema y las respuestas rehechos con Python 3.12.3 desde una carpeta vacía. El DOI de Hamming devolvió 202 sin contenido (no se insistió): se leyó la copia de Yale (https://zoo.cs.yale.edu/classes/cs323/doc/Hamming.pdf). Sin build; simuladores contrastados leyendo el componente.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Significado afuera; uno elegido entre posibles; "bit" de Tukey | shannon48 | introducción | ✅ | pasaje leído; no se confunde información con significado |
| 2 | Sorpresa −log₂p; 9,97 y 0,001 bits | mackay | ec. 2.34, cap. 4 | ✅ | recalculado |
| 3 | Entropía: 1; 0,469; 0,081; 1,75 | shannon48 | §6 | ✅ | corrido |
| 4 | Redundancia 50 % (8 letras); ~1 bit y 75 % (100 letras) | shannon48, shannon51 | §7; introducción | ✅ | pasaje leído |
| 5 | Piso H; Huffman en [H, H+1) | shannon48, mackay | teorema 9; cap. 5, ec. 5.19 | ✅ | pasaje buscado |
| 6 | Tabla Huffman: 1; 0,645; 0,533; 0,493 | propia | — | ✅ | recalculado |
| 7 | DEFLATE = LZ77 + Huffman | rfc1951 | abstract | ✅ | pasaje leído |
| 8 | No se achica todo | mackay | §4.2 | ✅ | pasaje leído; ver m1 |
| 9 | zlib: 30 016; 2525; piso ~1760 | propia | — | ✅ | reproducido (semilla 7, un carácter '0'/'1' por tirada) |
| 10 | C = 1 − H₂(f) = 0,53; teorema, sin receta, con demora | mackay, shannon48 | cap. 9; teorema 11, §14 | ✅ | pasaje buscado; ver m4 |
| 11 | Repetición 0,028 y 0,0086; simulación con 5 semillas | propia | — | ✅ | salidas idénticas |
| 12 | Paridad; A da P=0 y C da P=1 | hamming | §2 | ✅ | pasaje leído (copia de Yale) |
| 13 | Hamming(7,4): código, corrige 1, falla con 2, 4/7 | hamming, mackay | §3; cap. 1 | ✅ | corrido: 16×7 bien; las 336 parejas de errores dan datos mal |
| 14 | Tesis de 1937: relés y cálculo de proposiciones | tesis | portada, índice | ✅ | fragmento buscado (OCR) |
| 15 | `e-entropia-cuarto` 0,81; `e-repeticion-02` 0,104 y sus errores; `p-repeticion` 0,2/0,104/0,058 | — | — | ✅ | resueltos |
| 16 | `e-orden-huffman` | mackay | cap. 5 | ⚠️ | ver m2 |
| 17 | `e-parejas-codigos`, `e-vf-teorema`, 8 tarjetas | — | — | ✅ | una sola pareja por elemento |
| 18 | Trivia (6) | — | — | ⚠️ | ver M1 |
| 19 | SimDistribucion (n 3→5) y SimBits trama | — | componentes | ✅ | consignas posibles |
| 20 | `p-zlib` | — | — | ⚠️ | ver m3; 56 → 40 bytes, se cumple |
| 21 | Materia 3662 | unlam-planes | "Teoría de la información" | ✅ | |
| 22 | YAML, `$`, enlaces, largo | — | — | ✅ | nada cortado; `$` solo en fórmulas; 1077 palabras |

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos

### M1 (medio, al borde de grave) — `q-sobre-capacidad`: la opción de Huffman se puede defender
Si «velocidad» se entiende como bits de archivo por segundo, comprimir antes **sí** permite pasar más que C. El teorema 11 habla de la entropía que se transmite.
- Actual: «Querés transmitir a una velocidad mayor que la capacidad del canal. ¿Qué dice el teorema?»
- Nuevo: «Querés transmitir **información** (entropía, ya comprimida) a una velocidad mayor que la capacidad del canal. ¿Qué dice el teorema?»
- Y la tercera opción, actual: «Se puede, usando Huffman antes de enviar» → Nuevo: «Se puede, usando paridad en cada bloque»

### m1 (menor) — Frase calcada
«Un compresor sin pérdida manda archivos distintos a resultados distintos; si achica algunos, tiene que agrandar otros» es traducción casi literal de §4.2.
- Nuevo: «Para poder reconstruir sin pérdida, dos originales distintos no pueden terminar en el mismo comprimido; como hay menos archivos cortos que largos, lo que unos ganan en tamaño otros lo pagan.»

### m2 (menor) — La redacción de `e-orden-huffman` delata el orden
«por primera vez» y «Seguir» dicen cuál va antes.
- Actual (pasos 2 y 3): «Unir por primera vez los dos menos probables…» / «Seguir uniendo de a dos los menores…»
- Nuevo (un solo paso): «Unir de a dos los menos probables, sumando sus probabilidades y contando cada grupo como un símbolo, hasta que quede uno solo.»

### m3 (menor) — `p-zlib`: el tercero no mide 30000 bytes
- Actual: «comprimí (nivel 9) tres cosas de 30000 bytes: el texto abc repetido 10000 veces, bytes al azar (random.getrandbits) y el resultado de comprimir los primeros.»
- Nuevo: «comprimí (nivel 9) tres cosas: el texto abc repetido 10000 veces, 30000 bytes al azar (random.getrandbits) y el resultado de comprimir el texto.»

### m4 (menor) — Parece que hoy no hay códigos prácticos cerca de C, y falta «dónde se usa»
De oficio: desde los 90 hay códigos (LDPC, turbo; polares después) que se acercan mucho a C y se usan en redes. El plan pedía «dónde se usa hoy».
- Actual: «No dice cómo construir el código: la demostración no da una receta práctica<Cita f="shannon48" loc="§14" />.»
- Nuevo: «No dice cómo construir el código: la demostración no da una receta práctica<Cita f="shannon48" loc="§14" />. Encontrar códigos prácticos cercanos a C llevó décadas; MacKay describe varios (códigos LDPC y turbo).» (el autor cita el capítulo que abra)

### m5 (menor) — `ubicacion` de `mackay`
El tema cita «cap. 2 y 4» y la ficha dice «cap. 1, 4, 5, 9 y 10».
- Nuevo: `ubicacion: "cap. 1, 2, 4, 5, 9 y 10"`

## Sin comprobar
- Capítulos de MacKay sobre LDPC y turbo (m4 es de oficio).
- Que los simuladores se dibujen.

## Respuesta del autor (2026-12-25)
- M1: la pregunta habla de información ya comprimida y la opción de Huffman se cambió por paridad.
- m1, m2, m3: textos aplicados.
- m4: abrí MacKay §11.5 y lo cito: turbo en 1993; LDPC de Gallager (1962) redescubiertos en 1995. No agregué dónde se usan hoy porque no abrí una fuente que lo diga.
- m5: `ubicacion` de `mackay` con los capítulos citados, incluido el 11.

## Cierre de ronda 2 (2026-12-25, `git diff 61f319e..ff1e927`)

Releí solo lo cambiado. Abrí en esta ronda MacKay §11.5. `chk.py`: 1118 palabras, sin campos YAML cortados; `practica.yaml` se lee sin error.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| M1 `q-sobre-capacidad` | cerrado | La pregunta habla de información ya comprimida. Las tres opciones falsas (bloques más largos, paridad, repetir tres veces) no permiten error arbitrariamente chico por encima de C; la correcta es única. |
| m1 frase calcada | cerrado | Texto aplicado. |
| m2 `e-orden-huffman` | cerrado | Quedan 3 pasos (el mínimo del esquema) y el orden es único. |
| m3 `p-zlib` | cerrado | Texto aplicado; los largos se habían comprobado en la ronda 1. |
| m4 códigos prácticos | cerrado | MacKay §11.5: turbo comunicados en 1993; LDPC inventados por Gallager en 1962 y redescubiertos en 1995. |
| m5 `ubicacion` | cerrado | Incluye los capítulos 2 y 11. |

**Estado del tema: APROBADO · 0 abiertos**
