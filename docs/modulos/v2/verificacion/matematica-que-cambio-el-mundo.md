# Verificación F4: Matemática que cambió el mundo

- **Tema:** `cultura-general/matematica-que-cambio-el-mundo` (commit `57a5dda`)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 2 graves, 1 medio, 2 menores)

**Método.** Páginas y PDF bajados con curl y leídos como texto, por búsqueda de pasajes: MacTutor, GCHQ (Ellis), RSA (§VI, VII, IX), capítulo 1 de MIT 8.09 (§1.3) y Heideman (copia https://faculty.washington.edu/seattle/physics541/%202010-Fourier-transforms/history-3.pdf). Segunda fuente para GCHQ: B. Schneier, «The Secret Story of Nonsecret Encryption» (https://www.schneier.com/essays/archives/1998/04/the_secret_story_of.html, vía WebFetch). Todo el código, los números y las respuestas rehechos con Python 3.12.3 desde una carpeta vacía. Sin build; simuladores contrastados leyendo `ModoSenal.tsx` y `SimCripto.tsx`.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Babilonios: «recién hacia el 400 a. C. pusieron una marca» | mt-cero | artículo | ❌ | ver G1 |
| 2 | Brahmagupta (s. VII), división por cero; mayas por su cuenta | mt-cero | artículo | ✅ | pasaje leído |
| 3 | Napier 1614 y su motivo; Briggs base 10; Kepler; Wright tradujo (1616) | mt-napier, mt-briggs, dnb-wright | entradas | ✅ | pasaje leído; historia documentada |
| 4 | Newton 1665-66; Leibniz 1675 y 1684; comisión parcial e informe de Newton; independencia | mt-calculo, mt-leibniz, mt-newton | artículos | ✅ | pasaje leído |
| 5 | Fourier 1807 y 1822, objeciones | mt-fourier | artículo | ✅ | pasaje leído |
| 6 | Gauss probablemente 1805, órbitas de asteroides, publicado en 1866; Cooley y Tukey 1965 | heideman | introducción y Gauss | ✅ | pasaje leído; lo probable está dicho como probable |
| 7 | Teorema de Euler y Fermat; vale también con factor común | rsa78 | §VI | ✅ | pasaje leído |
| 8 | Seguridad por factorización | rsa78 | §IX | ✅ | ver m1 |
| 9 | GCHQ: Ellis, Cocks, 1973, clasificado | gchq-ellis | ficha | ⚠️ | la ficha lo dice así; ver M1 |
| 10 | Relleno normalizado | rfc8017 | §7, §8 | ✅ | pasaje buscado: §7 define RSAES-OAEP |
| 11 | Noether, Gotinga; simetría continua ⇒ conservación; traslación ⇒ cantidad de movimiento | mt-noether, mit-mecanica | artículo, §1.3 | ❌ | ver G2 |
| 12 | Derivada, rectángulos 0,3328-0,3338, logaritmos, DFT, RSA 33, resorte | propia | — | ✅ | salidas idénticas |
| 13 | `e-rsa-cifrar` 26; `e-fft-ahorro` 102,4; `p-rsa-a-mano` (d = 27, cifrado 8); `p-pared` | — | — | ✅ | resueltos; con rozamiento la suma cae |
| 14 | `e-orden-claves`, `e-parejas-ideas`, `e-vf-fft` | — | — | ✅ | ningún par vecino se invierte |
| 15 | Trivia (5), tarjetas (8) | — | — | ⚠️ | `t-noether`, `q-noether`: ver G2 |
| 16 | SimFuncion (0,40 y 0,25; 3 barras); SimCripto (65 → 2790; 9 → 48 → 9) | — | componentes | ✅ | recalculado |
| 17 | Paráfrasis, YAML, `$`, enlaces | — | — | ✅ | sin calcos; nada cortado; `$` solo en fórmulas. Prosa: 1074 palabras |
| 18 | Atribuciones: anécdota o historia | — | — | ✅ | no se cuenta ninguna anécdota como hecho |

**Estado del tema: OBSERVADO** (5 abiertos).

## Hallazgos abiertos

### G1 (grave) — El cero babilónico: la fecha contradice a la propia fuente
El mismo artículo de MacTutor dice que hay una tablilla de Kish, hacia 700 a. C., con tres ganchos para el lugar vacío, y otras de la época con uno. Las dos cuñas son de hacia el 400 a. C.
- Actual: «y vivieron más de mil años sin un signo para la posición vacía; recién hacia el 400 a. C. pusieron una marca, y solo entre cifras»
- Nuevo: «y vivieron más de mil años sin un signo para la posición vacía; hay tablillas de hacia el 700 a. C. con una marca, y hacia el 400 a. C. usaban dos cuñas, siempre solo entre cifras»

### G2 (grave) — Noether sin su condición: es falso con rozamiento, y el propio tema da el contraejemplo
El teorema vale para sistemas que salen de un principio de acción (un lagrangiano), no para cualquier «ley» simétrica. En `p-pared`, dos masas con rozamiento contra el piso se pueden correr sin que nada cambie en las leyes, y la cantidad de movimiento **no** se conserva. Con el texto actual el lector no puede contestar el problema.
- Actual (`tema.mdx`): «Emmy Noether probó que detrás de cada simetría continua de las leyes hay una cantidad que se conserva»
- Nuevo: «Emmy Noether probó que, en un sistema sin rozamiento (de los que se describen con un principio de acción), detrás de cada simetría continua hay una cantidad que se conserva»
- Actual: «Comprobalo: dos masas de 1 kg unidas por un resorte,» → Nuevo: «Comprobalo: dos masas de 1 kg, sin rozamiento, unidas por un resorte,»
- Actual (`t-noether`): «¿Qué se conserva cuando las leyes de un sistema no cambian al correrlo de lugar?» → Nuevo: «En un sistema sin rozamiento, ¿qué se conserva si nada cambia al correrlo entero de lugar?»
- Actual (`q-noether`): «Según el teorema de Noether, ¿de qué sale una ley de conservación?» → Nuevo: «Según el teorema de Noether, en un sistema sin rozamiento, ¿de qué sale una ley de conservación?»

### M1 (medio) — RSA: el crédito queda diluido
La ficha de Ellis en GCHQ habla de los dos juntos. Schneier distingue: Ellis planteó el cifrado sin secreto antes, y Cocks describió en 1973 lo que era en esencia RSA. Además el tema no nombra a Diffie y Hellman, cuya idea de clave pública RSA implementa (lo dice el artículo de 1978).
- Actual: «James Ellis concibió la idea de la clave pública y que, trabajando con Clifford Cocks, en 1973 llegaron a lo que después se conocería como RSA. Quedó clasificado, y otros lo pensaron por su cuenta<Cita f="gchq-ellis" />.»
- Nuevo: «James Ellis concibió la idea de la clave pública y que, con Clifford Cocks, en 1973 llegaron a lo que después se conocería como RSA<Cita f="gchq-ellis" />. Según Bruce Schneier, el método lo describió Cocks. Quedó clasificado; afuera, la idea de clave pública la publicaron Diffie y Hellman en 1976, y Rivest, Shamir y Adleman le dieron este método<Cita f="rsa78" loc="introducción" />.» (sumar Schneier al frontmatter)

### m1 (menor) — Ubicación de la seguridad de RSA
§VII son los algoritmos; la factorización está en §IX.
- Actual: `loc="secciones VII y IX"` → Nuevo: `loc="sección IX"`; y `ubicacion: "secciones I, II, VI, VII y IX"`

### m2 (menor) — «En 1978… lo usaron para armar»
El sistema es de 1977 y el artículo de 1978 (el año 1977 es de oficio).
- Actual: «En 1978, tres investigadores lo usaron para armar un sistema» → Nuevo: «En 1978, tres investigadores publicaron, apoyándose en él, un sistema»

## Sin comprobar
- El artículo de Cooley y Tukey (se cuenta vía Heideman).
- La nota original de Cocks de 1973.
- §8 del RFC 8017 (firmas) no se abrió.

## Respuesta del autor (2026-12-25)
- G1: 700 a. C. (tablillas con una marca) y 400 a. C. (dos cuñas), según `mt-cero`.
- G2: Noether con sus condiciones (principio de acción, simetría continua de la acción), citando la traducción del artículo de 1918 (`noether18`, leídos resumen y §1); tarjeta, trivia, resorte y `p-pared` aclaran el rozamiento.
- M1: abrí el ensayo de Schneier; crédito a Cocks, y Diffie y Hellman por la idea de clave pública (`rsa78`, secciones I y II).
- m1, m2: aplicados.

## Cierre de ronda 2 (2026-12-25, `git diff 61f319e..ff1e927`)

Releí solo lo cambiado y busqué en el tema las otras menciones de cero, Noether y RSA. Abrí en esta ronda la traducción de Noether en arXiv (resumen y §1), el ensayo de Schneier y las secciones I y II del artículo de RSA. `chk.py`: 1133 palabras, sin campos YAML cortados; `practica.yaml` se lee sin error.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| G1 marcas del cero | cerrado | 700 a. C. (marca) y 400 a. C. (dos cuñas), solo entre cifras, como MacTutor (ronda 1). La trivia sobre la marca babilónica sigue coherente. |
| G2 Noether | cerrado | §1, teorema I: invariancia de una integral de acción ante un grupo continuo finito da relaciones de conservación. Tema, `t-noether`, `q-noether`, resorte y `p-pared` piden la condición; `p-pared` es coherente: con rozamiento contra el piso el sistema deja de estar en las condiciones del texto aunque correr las masas no cambie las ecuaciones. |
| M1 crédito de RSA | cerrado | GCHQ: Ellis con Cocks. Schneier: Cocks describió en 1973 lo que en esencia es RSA. El artículo de 1978 atribuye el concepto de clave pública a Diffie y Hellman (referencia de noviembre de 1976) y dice que no dieron una implementación. |
| m1 `loc` | cerrado | «sección IX»; `ubicacion` actualizada. |
| m2 «lo usaron» | cerrado | «publicaron, apoyándose en él». |

**Estado del tema: APROBADO · 0 abiertos**
