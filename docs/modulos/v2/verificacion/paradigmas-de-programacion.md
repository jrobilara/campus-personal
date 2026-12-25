# Verificación F4: Paradigmas: estructurado, objetos, funcional y lógico

- **Tema:** `informatica/paradigmas-de-programacion`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Ejecutados los fragmentos Python y SQL (Python 3.12.3, SQLite 3.45.1) y el contador en Java 17 (`elementos=3 agregados=6`). `PEDIDOS` y la llamada de la versión con objetos no están en el tema: los armé yo. Los dos fragmentos Prolog no se ejecutaron (no hay intérprete; el texto lo dice): revisados a mano. Ejercicios y trivia resueltos antes de mirar la clave. Fuentes bajadas y leídas como texto. Simuladores revisados en el código (`SimTablaSQL`, `SimAlgoritmo`).

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Paradigma; los problemas piden conceptos distintos | vanroy | §1 | ✅ | pasaje leído en el original |
| 2 | SQL describe el resultado | python-funcional | Introducción | ✅ | pasaje leído |
| 3 | Argumento contra goto | dijkstra | EWD215 | ✅ | transcripción leída entera; ver H1 por la frase que sigue |
| 4 | goto para limpieza en el kernel | kernel-estilo | §7 | ✅ | pasaje leído |
| 5 | Polimorfismo | vanroy | §5.2 | ✅ | pasaje leído |
| 6 | Herencia: usarla lo menos posible | vanroy | §5.3 | ✅ | pasaje leído: la paráfrasis es fiel |
| 7 | "Es un", composición, contador doble | nyu-oop | InstrumentedHashSet, reglas de Coad | ✅ | pasaje leído; reproducido en Java |
| 8 | Funciones puras, map perezoso, multiparadigma | python-funcional | HOWTO | ✅ | pasajes leídos |
| 9 | map, filter, reduce | mit-mfr | Reading 25 | ✅ | pasaje leído |
| 10 | Alias | mit-mutabilidad | Reading 9 | ✅ | pasaje leído; ejecutado |
| 11 | Anotaciones no se verifican | python-typing | nota inicial | ✅ | fragmento buscado; ejecutado (`2121`) |
| 12 | Estado en un lugar chico | vanroy | §4.4 | ✅ | pasaje leído |
| 13 | Búsqueda y backtracking | lpn | §2.2 | ✅ | fragmento buscado; `P=10` y `P=5` salen a mano |
| 14 | Corte | swi-corte | !/0 | ✅ | pasaje leído; ver H2 |
| 15 | Cuatro programas: 12000, 0, 7500, 4000; total 23500 | propio | Formal | ✅ | ejecutado; ver H3 |
| 16 | Tabla "Cómo elegir" | propio | Cómo elegir | ⚠️ | Ver H4 |
| 17 | Consignas de los dos simuladores | — | — | ✅ | se contestan con el estado inicial (3→6 filas; sale primero el 1) |
| 18 | 5 ejercicios, 6 trivia | — | practica.yaml | ✅ | coinciden con mis respuestas; sin opciones incorrectas defendibles |

**Estado del tema: OBSERVADO** (4 abiertos).

## Hallazgos abiertos
**H1 (medio): lo de Dijkstra queda suavizado.** `tema.mdx`, "Estructurado". El texto dice que "argumentó contra el `goto` sin restricciones" y que "no quiere decir que todo salto esté prohibido". En EWD215 Dijkstra sí pide abolir el `goto` de todos los lenguajes de alto nivel ("should be abolished from all \"higher level\" programming languages"). Corrección: reemplazar "No quiere decir que todo salto esté prohibido: la guía de estilo…" por "Él pedía sacar el `goto` de los lenguajes de alto nivel. La práctica no fue tan lejos en todos lados: la guía de estilo del kernel Linux usa `goto`…".

**H2 (medio): la condición para que el corte ande está mal dicha** (revisado a mano). "El programa solo es correcto si consultás con la variable libre". Con las dos libres, `?- nivel(C, N).` devuelve solo el primer cliente que llega a 100000 y el corte descarta el resto: tampoco es correcto. Corrección: "El programa solo responde bien si le das el cliente y dejás libre el nivel, como en `?- nivel(beto, N).` Con `nivel(C, N)` devuelve un solo cliente y se pierde los demás".

**H3 (menor): los fragmentos no corren como están y `p-mayorista` pide modificarlos.** Falta `PEDIDOS`, y en objetos falta quién elige `Socio()`. Corrección, antes del primer programa:
```python
PEDIDOS = (("Ana", "socio", 120000), ("Beto", "comun", 80000),
           ("Caro", "comun", 150000), ("Dani", "socio", 40000))
```
y después de `Caja` (probado: imprime 23500):
```python
caja = Caja([CompraGrande()])
for nombre, tipo, monto in PEDIDOS:
    caja.cobrar(monto, Socio() if tipo == "socio" else SinBeneficio())
print(caja.total)    # 23500
```
Con eso se ve además que una promo que depende del tipo de cliente toca también esta elección, no solo "una clase nueva".

**H4 (menor): la tabla "Cómo elegir" no dice que es propia.** Dice "guía de criterio, no una ley" y en el mismo párrafo vienen citas. Corrección: "Es una guía de criterio mía, no sale de las fuentes ni es una ley."

Estado del tema: OBSERVADO (4 abiertos).

## Cierre de ronda 2 (2026-12-24, `git diff 2a008e7..b6545ff`)
| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (b6545ff) | Coincide con EWD215: abolir el `goto` de los lenguajes de alto nivel, salvo quizá el código máquina |
| H2 | CERRADO (b6545ff) | Revisado a mano (sin Prolog): con `nivel(C, N)` el corte deja un solo cliente |
| H3 | CERRADO (b6545ff) | Bloques extraídos del tema y corridos en orden: 23500 en las versiones estructurada, de objetos, funcional y SQL |
| H4 | CERRADO (b6545ff) | La tabla dice que el criterio es propio |

Hallazgos nuevos: ninguno.

Estado del tema: APROBADO · 0 abiertos
