# Verificación F4: Autómatas, expresiones regulares y gramáticas

- **Tema:** `informatica/automatas-y-gramaticas`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** RECHAZADO (ronda 1)

**Método.** Ejecutados los fragmentos (Python 3.12.3, Node 24.22.3, Perl 5.38.2). AFD contra regex con un alfabeto más amplio que el del autor; AFN→AFD y minimización para k = 3, 4, 6; `([01]*)\1` hasta largo 12; conteo de árboles de las 2.441.405 cadenas de hasta 9 símbolos. Fuentes leídas como texto; de MIT 18.404J usé los .pptx de las clases 1 a 5 (la página de cada clase ofrece ese formato). Simuladores revisados en el código.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Alfabeto, palabra, lenguaje, AFD | mit-toc | clase 1 | ✅ | pasaje leído |
| 2 | AFN, equivalencia por subconjuntos, regex→AFN | mit-toc | clase 2 | ✅ | fragmento buscado; 4/8 y 7/64 reproducidos |
| 3 | Lema de bombeo y 0ⁿ1ⁿ | mit-toc | clase 3 | ✅ | pasaje leído |
| 4 | Gramáticas, ambigüedad, autómata de pila | mit-toc | clases 3 y 4 | ✅ | pasaje leído (G2 y G3) |
| 5 | ww no es libre de contexto; máquina de Turing | mit-toc | clase 5 | ✅ | pasaje leído; la tabla de Chomsky coincide |
| 6 | HTML anidado no es regular | mit-regex | Reading 17 | ✅ | pasaje leído (gramática simplificada, solo cursiva) |
| 7 | Jerarquía y máquina de cada tipo | uiuc-chomsky | §1 a §3 | ✅ | pasaje leído |
| 8 | Backreference, `$`, `\d`, codiciosos, posesivos 3.11 | python-re | sintaxis | ✅ | pasajes leídos; tabla de trampas reproducida |
| 9 | `lastIndex` con `g` | mdn-test | página | ✅ | pasaje leído; `true false true` |
| 10 | Patrones recursivos | perlre | (?PARNO) | ✅ | pasaje leído; ejecutado |
| 11 | ReDoS | owasp-redos | página | ✅ | pasaje leído; tiempos: ver H2 y H3 |
| 12 | Problema de la detención | sep-turing | §2.4.3 | ✅ | pasaje leído |
| 13 | El AFD reconoce decimales; "0 diferencias" | propio | Determinista | ❌ | Ver H1 |
| 14 | `balanceado`, fecha, `([01]*)\1` | propio | Formal | ✅ | ejecutado |
| 15 | Gramática por capas sin más de un árbol hasta 9 símbolos | propio | Gramáticas | ✅ | 257 cadenas, máximo 1 contra 14; el texto no promete más |
| 16 | "Un parser de HTML, no una regex" | — | Profundizar | ⚠️ | Ver H4 |
| 17 | Consignas de simuladores | — | — | ⚠️ | `SimLogica` ok (6 estados, 2 sin usar); breaker: ver H5 |
| 18 | 4 ejercicios, 6 trivia, `e-orden-bombeo` | — | practica.yaml | ✅ | coinciden; cada intercambio vecino del `ordenar` rompe la lógica |

**Estado del tema: RECHAZADO** (5 abiertos).

## Hallazgos abiertos
**H1 (grave): el autómata publicado acepta letras `d`.** `tema.mdx`, "Determinista y no determinista". `clase = "d" if c in "0123456789" else c` deja pasar una `d` literal como si fuera dígito: `acepta("d")`, `acepta("dd")`, `acepta("d.d")` y `acepta("1.d")` dan `True`. La comparación solo usó `7`, `.` y `x`, y no lo vio. Corrección (probada, 0 diferencias):
```python
        clase = "d" if c in "0123456789" else c if c == "." else None
```
y en la prosa: "sobre todas las palabras de hasta 5 símbolos de `0`, `7`, `.`, `x` y `d`, dio 0 diferencias".

**H2 (medio): el ejemplo de ReDoS no dice qué función usar.** Con `re.match` o `re.search`, `(a+)+` contra 24 `a` y un `!` responde al instante (encuentra las `a`): quien lo pruebe concluye que no pasa nada. Solo se cuelga si se exige llegar al final (`fullmatch` o `$`). Corrección: "En mi máquina, `re.fullmatch(r"(a+)+", "a" * 24 + "!")` tardó … s; `re.fullmatch("a+", …)`, menos de 1 ms. Cada 2 `a` más, el tiempo se multiplica por unas 4."

**H3 (menor): "4,6 s" no se reproduce.** Cinco corridas acá con 24 `a`: entre 0,9 y 2,6 s (según la carga); con 26, de 3,8 a 10,4 s. Corrección: "entre 1 y 3 s (depende de la máquina)".

**H4 (medio): el consejo sobre HTML está incompleto de un modo peligroso** (de oficio; comprobado con `html.parser`). El caso es validar que las etiquetas cierren, y un parser de HTML suele corregir el error y seguir: `html.parser` procesa `<b>uno <b>dos</b> <i></b>` sin quejarse. Además, cerrar bien no hace seguro el HTML de un usuario. Corrección, reemplazando el Profundizar desde "Una pila hace ese trabajo…": "Una pila hace ese trabajo. Ojo: un parser de HTML suele arreglar en silencio lo mal cerrado; para rechazarlo usá un validador (como el Nu Html Checker) o llevá tu propia pila sobre las etiquetas que el parser va leyendo. Y que estén bien cerradas no lo vuelve seguro: el HTML de usuarios además se sanitiza."

**H5 (menor): la consigna del breaker.** `cerrado` tampoco tiene flecha a sí mismo, así que hay dos respuestas posibles. Corrección: "Subí la tasa de falla a 80 % y seguí el diagrama: estando abierto, ¿por qué estado tiene que pasar para volver a cerrado?"

Estado del tema: RECHAZADO (5 abiertos).
