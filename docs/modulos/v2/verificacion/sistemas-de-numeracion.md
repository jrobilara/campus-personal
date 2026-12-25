# Verificación: Sistemas de numeración

- **Tema:** `informatica/sistemas-de-numeracion`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Ejecuté en carpeta temporal las cuentas de Python 3.12.3 y los programas en C (gcc 13.3.0, x86-64, `-O0`/`-O2`/`-fwrapv`/sanitizador). Recalculé con script conversiones, binary32 y complemento a dos. Resolví ejercicios y trivia antes de mirar la clave. Leí `SimBits.tsx` y `bits/calculo.ts`. Para las páginas HTML, "cita" quiere decir un fragmento literal que le pedí a WebFetch; para los PDF, el pasaje leído con `pdftotext`.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo |
|---|---|---|---|---|---|
| 1 | Un dígito hexadecimal = 4 bits; valor posicional | dive | §4.1, §4.2 | ✅ | cita (§4.2); §4.1 no abierta |
| 2 | Bit alto negativo; negar = invertir y sumar 1 | dive | §4.3 | ✅ | cita |
| 3 | Cuentakilómetros; desborde por signos | dive | §4.5 | ✅ | cita |
| 4 | int de Python sin límite; to_bytes; str.encode | python-tipos | Numeric Types | ✅ | cita |
| 5 | Sin signo módulo 2^n | n1570 | §6.2.5 p9 | ✅ | pasaje en el original |
| 6 | Con signo fuera de rango: indefinido | n1570 | §6.5 p5 | ✅ | pasaje en el original |
| 7 | Conversión a tipo con signo: definida por la implementación | n1570 | §6.3.1.3 p3 | ✅ | pasaje en el original; la norma suma "o se emite una señal" (H6) |
| 8 | El C de `x + 1 > x` imprime 1 (-O0 y -O2) y 0 con -fwrapv | ejecución | | ✅ | en -O0 el ensamblador ya devuelve la constante 1 |
| 9 | El sanitizador sirve para encontrarlo | ejecución | | ❌ | H1 |
| 10 | a + b = 150 como int; en int8_t da −106 | ejecución | | ✅ | |
| 11 | 0.1 periódico; 3602879701896397/2^55; isclose; sum; fsum; decimal | python-flotante | cap. 15 | ✅ | cita |
| 12 | Salidas del bloque isclose, 99.9999999999986, 1e16+1, 2**53+1, NaN, Decimal, latin-1, endianness, UTF-8 | ejecución | | ✅ | iguales a las publicadas |
| 13 | Campos y sesgo de binary32/64; casos especiales; NaN ≠ NaN; redondeo | goldberg | Formats, Special Quantities, Rounding | ✅ | cita; solo pedí los primeros 100 000 caracteres |
| 14 | Punto fijo: la coma no se mueve | dive | §4.8 | ✅ | cita (el ejemplo de centavos es del autor) |
| 15 | numeric para montos; real y double inexactos | postgres | §8.1.2, §8.1.3 | ✅ | cita |
| 16 | BCD (13 = 0001 0011); paridad detecta cantidad impar | kfupm-codigos | 1.7 | ✅ | pasaje en el original |
| 17 | UTF-8 de 1 a 4 bytes, compatible con ASCII | rfc3629 | §1, §3 | ✅ | cita |
| 18 | Little/big endian; x86; orden de red | dive | §4.7 | ✅ | cita |
| 19 | "Casi todas las máquinas usan complemento a dos" | dive | §4.3 | no verificado | la cita pedida no lo trae; de oficio es correcto |
| 20 | Materia 3625 (solo por nombre) | PLAN, PROGRAMAS-FALTANTES | | ✅ | |
| 21 | Materia 3638 | unlam-planes.md l.79 | | ⚠️ | H3 |

Ejercicios y trivia: resueltos, coinciden con la clave (−21, orden de negar, UB, pares UTF-8, falso; 255, base 2, 32767, 0001 0011, 34, 4). `e-negar-en-bits`: ningún intercambio de pasos vecinos queda defendible. SimBits: los valores iniciales dan −106 con desborde "sí"; el mayor sumando que entra es 27; 16777217 guarda 16777216; botones y lecturas existen.

Sobre las dudas del autor: la explicación del comportamiento indefinido es correcta. La analogía y la frase "da la vuelta" del simulador quedan bien acotadas por Lo formal. La versión citada es C11 (N1570); no revisé C17 ni C23.

## Hallazgos abiertos

**H1 (grave): el sanitizador no encuentra el desborde del programa mostrado.** `tema.mdx`, "Desborde". Compilado con `-fsanitize=signed-integer-overflow`, el programa imprime `1` sin ningún aviso, con `-O0` y con `-O2`: la comparación se simplifica antes de instrumentar. El texto dice "Para encontrarlo, compilá con…", y el lector concluye que el chequeo lo detecta.
Reemplazar desde "Para encontrarlo" hasta "al ejecutarse." por: "Ojo: ni el sanitizador lo caza. Con `-fsanitize=signed-integer-overflow`, este programa imprime `1` sin avisar, porque el compilador ya había reemplazado la comparación. El chequeo solo ve las cuentas que llegan a hacerse: un `int y = m + 1;` con `m = INT_MAX` sí avisa *signed integer overflow* al ejecutarse."

**H2 (medio): en `q-utf8-bytes`, el distractor "5" se puede defender.** Con la ñ descompuesta (n + U+0303), "año" ocupa 5 bytes, y la pregunta no dice cuál usa; la aclaración está solo en la explicación.
Pregunta: "¿Cuántos bytes ocupa en UTF-8 la palabra año, con la ñ como un solo punto de código (U+00F1)?" Explicación: "La a y la o ocupan 1 byte cada una y la ñ, 2. Contar caracteres no es contar bytes."

**H3 (medio): la materia 3638 no tiene respaldo.** `unlam-planes.md` lista para Arquitectura de Computadoras: CPU, microprogramación, pipeline, assembler, caché, E/S, interrupciones y DMA; nada de representación de números ni de texto. La pide el plan, pero el brief §4 exige contenido que figure. Corrección: quitar del frontmatter las 4 líneas de `codigo: "3638"`, salvo que el director decida mantenerla.

**H4 (medio): `e-desborde-en-c`, explicación de la cuarta opción.** El sanitizador avisa y el programa sigue (lo comprobé); solo se detiene si se agrega `-fno-sanitize-recover`.
Texto: "El estándar no lo exige. Hasta el sanitizador avisa y sigue, salvo que compiles con -fno-sanitize-recover."

**H5 (menor): consigna de SimBits entero.** "Después pasá a 16 bits" no pregunta nada, y el sumando queda en 27.
Consigna (146 caracteres): "Arranca con 100 + 50. Pasá a 16 bits: ¿sigue desbordando? Volvé a 8 y bajá el Sumando hasta que '¿Desbordó?' diga no: ¿cuál es el mayor que entra?"

**H6 (menor): falta la señal.** "esa conversión es **definida por la implementación** (no indefinida)" → "en C11 el resultado de esa conversión es **definido por la implementación**, o se emite una señal (no es comportamiento indefinido)".

**Estado del tema: OBSERVADO · 6 abiertos**

## Cierre final (2026-12-24, director)
Cada hallazgo se corrigió con el texto que propuso el verificador, comparado contra el diff. El área pasa todavía por la validación Opus.

**Estado del tema: APROBADO · 0 abiertos**
