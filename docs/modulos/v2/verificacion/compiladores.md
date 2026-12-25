# Verificación F4: Compiladores: del texto al programa

- **Tema:** `informatica/compiladores`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** RECHAZADO (ronda 1)

**Método.** Ejecutados con gcc 13.3.0 (`LC_ALL=C`, x86-64) y Python 3.12.3 todos los casos de error, el assembler en `-O0` y `-O2`, `dis`, el léxico y la calculadora (completé yo lo que el tema no muestra). Fuentes leídas como texto. Ejercicios y trivia resueltos antes de mirar la clave. `SimGrafo` revisado en el código.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Compilador e intérprete; CPython compila a bytecode | ci | A Map of the Territory §2.3 | ✅ | pasaje leído |
| 2 | Fases, pasada única, optimización, JIT | ci | §2.1, §2.2 | ✅ | pasajes leídos |
| 3 | Lexema, token, Lex/Flex | ci | Scanning | ✅ | fragmento buscado |
| 4 | Capas, descenso recursivo, recursión a izquierda | ci | Parsing Expressions | ✅ | pasaje leído; ejecutado |
| 5 | Modo pánico y errores falsos | ci | §6.3 | ❌ | Ver H3 |
| 6 | Shift/reduce, conflictos, precedencia, LALR | cornell-lr | página | ✅ | leída entera; la traza de `n+n` es correcta |
| 7 | Análisis semántico | cornell-ir | Summary | ✅ | pasaje leído |
| 8 | Tres direcciones | cornell-ir | Low-Level IR | ✅ | pasaje leído |
| 9 | `-O0` por defecto, `-O2` | gcc-opt | -O0, -O2 | ✅ | pasaje leído |
| 10 | Assembler: `mov eax, 86400`; bucle de a dos en `-O2` | propio | Optimización | ✅ | reproducido; ver H5 |
| 11 | Mensajes de gcc (`;`, prototipo, tipos, sin declarar) | propio | Formal | ✅ | reproducidos; enlazador: ver H4 |
| 12 | Bytecode es detalle de CPython; instrucciones | python-dis | introducción | ✅ | pasaje leído; ejecutado |
| 13 | `'(' was never closed` antes de imprimir | propio | Profundizar | ✅ | reproducido |
| 14 | La calculadora | propio | Formal y `p-potencia` | ⚠️ | Ver H6 |
| 15 | Consigna de `SimGrafo` | — | Intuición | ✅ | tocar `app` al inicio da el aviso |
| 16 | 5 ejercicios, 5 trivia, `e-orden-fases` | — | practica.yaml | ⚠️ | respuestas coinciden y los intercambios vecinos no se sostienen; ver H1 y H2 |

**Estado del tema: RECHAZADO** (6 abiertos).

## Hallazgos abiertos
**H1 (grave): `q-lr` afirma algo falso.** "¿Cuáles son las dos acciones básicas que dan nombre a los parsers LR…?". LR no toma el nombre de desplazar y reducir (de oficio: viene de leer de izquierda a derecha, *Left-to-right*, con derivación por derecha, *Rightmost*; esas acciones nombran a los parsers *shift-reduce*). Corrección: "¿Cuáles son las dos acciones básicas de un parser LR, de abajo hacia arriba?"

**H2 (medio): la gramática de `e-asociatividad` no tiene caso base.** `expr -> NUM '-' expr` sola no genera ninguna cadena finita: `10 - 4 - 3` daría error. Corrección del enunciado: "Un parser implementa expr -> NUM '-' expr | NUM con recursión. ¿Cuánto da 10 - 4 - 3?"

**H3 (medio): la cita del modo pánico dice lo contrario.** El texto: descarta tokens y "por eso un solo error a veces arrastra varios falsos". Nystrom §6.3: descartar pierde errores reales que hubiera en lo descartado, pero justamente evita reportar los errores en cadena; los fantasmas aparecen cuando el parser se confunde al reengancharse. Corrección: "Para seguir después de un error, un parser puede descartar tokens hasta un punto seguro, como un `;` (**modo pánico**). Así evita buena parte de los errores en cadena, a cambio de no ver los que hubiera en lo descartado<Cita f="ci" loc="Parsing Expressions, error recovery" />. Si se reengancha mal, un solo error arrastra varios falsos: por eso conviene arreglar el primero."

**H4 (menor): el mensaje del enlazador no es literal.** Salida: ``undefined reference to `f'`` (abre con acento grave). Usar esa forma entre dobles acentos graves.

**H5 (menor): "se comporta igual" sin la condición.** `sistemas-de-numeracion` muestra un desborde con signo donde el optimizador da otro resultado que `-fwrapv`. Corrección: "El optimizador cambia el programa por otro que, si el tuyo no tiene comportamiento indefinido, se comporta igual y es más eficiente."

**H6 (medio): `p-potencia` pide sumar a una calculadora que el tema no da.** Faltan `__init__`, `avanzar`, `term`, `factor` y el control de fin. Corrección: publicar la clase entera después del léxico (probada: da el árbol del texto y rechaza `(1`, `1 2`, `*3` y vacío):
```python
class Parser:
    def __init__(self, texto):
        self.tokens = lexer(texto)
        self.actual = next(self.tokens)

    def avanzar(self):
        texto = self.actual[1]
        self.actual = next(self.tokens, ("FIN", ""))
        return texto

    def expr(self):
        nodo = self.term()
        while self.actual[1] in ("+", "-"):
            op = self.avanzar()
            nodo = (op, nodo, self.term())
        return nodo

    def term(self):
        nodo = self.factor()
        while self.actual[1] in ("*", "/"):
            op = self.avanzar()
            nodo = (op, nodo, self.factor())
        return nodo

    def factor(self):
        if self.actual[0] in ("NUM", "ID"):
            return self.avanzar()
        if self.avanzar() == "(":
            nodo = self.expr()
            if self.avanzar() == ")":
                return nodo
        raise SyntaxError("expresión mal formada")

def parsear(texto):
    p = Parser(texto)
    arbol = p.expr()
    if p.actual[0] != "FIN":
        raise SyntaxError("sobra texto")
    return arbol

```

Estado del tema: RECHAZADO (6 abiertos).

## Cierre de ronda 2 (2026-12-24, `git diff 2a008e7..b6545ff`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (b6545ff) | Pregunta sin la frase falsa; la clave sigue siendo única y ningún distractor nombra acciones de un parser LR |
| H2 | CERRADO (b6545ff) | Con `\| NUM` la gramática termina; da 9 |
| H3 | CERRADO (b6545ff) | Coincide con Nystrom §6.3 |
| H4 | CERRADO (b6545ff) | Mensaje literal |
| H5 | CERRADO (b6545ff) | Agrega la condición de comportamiento indefinido |
| H6 | CERRADO (b6545ff) | Léxico y parser extraídos del MDX y corridos: el árbol del texto, asociatividad a izquierda, y error en `(1`, `1 2`, `*3`, vacío y `(1))`. Con `^` agregado como lo haría el lector: `2^3^2` asocia a derecha y `2*3^2` respeta la precedencia |

El signo menos delante de un número (`-3`, `2^-1`) no está soportado: da error, no un resultado equivocado, y el tema no lo promete. No es hallazgo.

### Hallazgos nuevos
**H7 (menor): `p-potencia` pide un resultado que la calculadora no calcula.** El parser devuelve un árbol, no un número; para ver 512 y 18 hay que escribir además el evaluador y el enunciado no lo dice. Texto exacto para `practica.yaml`:

```yaml
    enunciado: "Sumale a la calculadora el operador ^ con más precedencia que * y asociativo a derecha, y escribí una función que evalúe el árbol. Probá que 2 ^ 3 ^ 2 dé 512 y que 2 * 3 ^ 2 dé 18."
```

Estado del tema: OBSERVADO · 1 abierto (H7)

## Cierre final (2026-12-24, director)
H7: aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
