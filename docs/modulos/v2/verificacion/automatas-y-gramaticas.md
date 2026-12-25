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

## Cierre de ronda 2 (2026-12-24, `git diff 2a008e7..b6545ff`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (b6545ff) | `acepta` extraída del tema contra la regex: 1.948.717 cadenas de hasta 6 símbolos (dígitos, `.`, `d`, letras, espacio, salto de línea, `٣`, `-`), 0 diferencias. Código y tabla describen el mismo autómata; el tema no tiene dibujo del AFD. Las 55.987 que cita son las de su alfabeto de 6 |
| H2 | CERRADO (b6545ff) | Dice `fullmatch`; `re.match` sin ancla responde en 0,01 ms |
| H3 | CERRADO (b6545ff) | Cinco corridas con 24 `a`: 0,9 a 1,5 s (antes, con carga, hasta 2,6); cada 2 `a`, unas 4 veces más |
| H4 | CERRADO (b6545ff) | Avisa lo mal cerrado y la sanitización; ver H6 y H7 |
| H5 | CERRADO (b6545ff) | La consigna tiene una sola respuesta (semi-abierto) |

### Hallazgos nuevos
**H6 (medio): tres afirmaciones nuevas sin cita.** La regla del proyecto pide cita en toda afirmación del contenido, así que las necesita. Hay fuente oficial para las tres, abiertas hoy: `html.parser` 3.12 ("This parser does not check that end tags match start tags"), la página del Nu Html Checker y la hoja de OWASP sobre XSS (sección "HTML Sanitization"). Además, el validador en línea del W3C figura fuera de servicio desde el 20/12/2026 (su página de estado): conviene decir que el Nu se corre en la propia máquina.

**H7 (menor): la pila propia, tal como está dicha, rechaza HTML correcto.** Con `<p>uno<br>dos</p>` o `<p><img src=x></p>` una pila sobre `html.parser` da mal cerrado (probado): `<br>` e `<img>` no llevan cierre. Lo omitió mi texto de H4.

**Texto exacto para H6 y H7.** En `tema.mdx`, Profundizar del HTML, desde "Ojo:" hasta el final:

```mdx
Ojo: un parser de HTML puede seguir de largo ante lo mal cerrado; `html.parser` de Python no comprueba que las etiquetas de cierre coincidan con las de apertura<Cita f="python-htmlparser" />. Para rechazarlo corré en tu máquina un validador, como el Nu Html Checker<Cita f="vnu" />, o llevá tu propia pila sobre las etiquetas que el parser va leyendo, salteando las que no llevan cierre, como `<br>` e `<img>`. Y que estén bien cerradas no lo vuelve seguro: el HTML de usuarios además se sanitiza<Cita f="owasp-xss" loc="HTML Sanitization" />.
```
En `fuentes:` del frontmatter (y sus filas en `FUENTES-informatica-c.md`):
```yaml
  - id: python-htmlparser
    tipo: doc-oficial
    autor: Python Software Foundation
    titulo: "html.parser: Simple HTML and XHTML parser"
    edicion: "Python 3.12"
    url: https://docs.python.org/3.12/library/html.parser.html
  - id: vnu
    tipo: doc-oficial
    autor: Proyecto validator
    titulo: "The Nu Html Checker (vnu)"
    url: https://validator.github.io/validator/
  - id: owasp-xss
    tipo: doc-oficial
    autor: OWASP Foundation
    titulo: "Cross Site Scripting Prevention Cheat Sheet"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
```

Estado del tema: OBSERVADO · 2 abiertos (H6, H7)

## Cierre final (2026-12-24, director)
H6 y H7: aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
