# Verificación F4: Diseño de software: cohesión, acoplamiento y patrones

- **Tema:** `software-gestion/diseno-y-patrones`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 0 graves, 3 medios, 3 menores)

**Método.** Extraje los bloques `python` del tema y los corrí en orden con Python 3.12.3 en una carpeta vacía. Comparé las 12 combinaciones de estado y acción, el `IndexError` del caso, la excepción en Observer y las dos reglas de IVA. Simuladores: leí el código de `src/simuladores` (sin navegador). YAML parseado con `yaml`: ningún campo cortado, ningún `$` fuera de código.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo se miró |
|---|---|---|---|---|---|
| 1 | Caso: con la línea agregada da `IndexError` | corrida | CasoReal | ✅ | corrida propia |
| 2 | Caso: «probás el total, da bien y subís» | — | CasoReal | ❌ H1 | corrida propia |
| 3 | Cohesión, objeto dios | ncsu | p. 1 | ✅ | pasaje leído en el original (PDF, pdftotext) |
| 4 | Acoplamiento; no duplicar código | ncsu | p. 5 | ✅ | pasaje leído en el original (PDF, pdftotext) |
| 5 | Partir de las decisiones que pueden cambiar y esconderlas | parnas | Conclusion y Changeability | ✅ | pasaje leído en el original (PDF, pdftotext) |
| 6 | Refactorizar no cambia el comportamiento visible | refactoring | portada | ✅ | fragmento citado por WebFetch |
| 7 | Depender de la interfaz y no de la representación | mit-adt | Representation independence | ✅ | fragmento citado por WebFetch (primera oración y paráfrasis) |
| 8 | Inversión de dependencias | neu | §2 | ✅ | fragmento citado por WebFetch |
| 9 | La prueba compara total y mail entero y pasa | corrida | Formal | ✅ | corrida propia |
| 10 | «Antes de eso, separamos» | — | Formal | ❌ H2 | corrida propia |
| 11 | Patrón: solución general, no receta | cambridge | §4.1 | ✅ | pasaje leído en el original (PDF, pdftotext) |
| 12 | Strategy y State: intención | cambridge | §4.5 y §4.6 | ✅ | pasaje leído en el original (PDF, pdftotext) |
| 13 | Observer: el que avisa no conoce a los interesados | cornell | Observer pattern | ✅ | fragmento citado por WebFetch |
| 14 | Strategy `iva_por_rubro` suma el rubro reducido | corrida | Formal | ⚠️ H3 | corrida propia |
| 15 | Un suscriptor que falla corta a los siguientes | corrida | Formal, q-observer-error | ✅ | corrida propia |
| 16 | `if` y clases dan lo mismo en 12 casos, mensaje incluido (8 con error) | corrida | Formal, e-estados-error | ✅ | corrida propia |
| 17 | Abstracción que complica lo de hoy, bajo sospecha | yagni | artículo | ✅ | fragmento citado por WebFetch |
| 18 | Deuda: interés; lo quieto puede esperar | deuda | artículo | ✅ | fragmento citado por WebFetch |
| 19 | UI contra UX, catálogo incompleto | ux | artículo | ✅ | fragmento citado por WebFetch |
| 20 | SOLID son guías (criterio propio, dicho como tal) | — | Antipatrones | ⚠️ H4 | pasaje leído en el original (PDF, pdftotext) |
| 21 | SimGrafo: antifraude deja 3 caídos, usuarios 2; gateway cae en ambos | código | SimGrafo | ✅ | código leído |
| 22 | SimMaquinaEstados: abre con 100 %, suben los rechazados, cierra tras la espera | código | circuit-breaker | ✅ | código leído |
| 23 | Coherencia con paradigmas-de-programacion | rama contenido/informatica | tema.mdx | ✅ | leído entero; no se contradicen |
| 24 | e-parejas-patrones, e-acople-texto, e-estados-error: una sola respuesta | — | practica.yaml | ✅ (H5 por la fuente) | resueltos |
| 25 | e-refactor-seguro: cambié cada par vecino | — | practica.yaml | ✅ un solo orden defendible | 1-2 imposible; 2-3 lo fija «sin tocar»; 3-4 «otra vez»; 4-5 «después» del enunciado. Las pistas de redacción son las que hacen único el orden |
| 26 | Trivia: 6 preguntas, sin segunda respuesta defendible | varias | practica.yaml | ✅ (H6 por la fuente) | resueltas |
| 27 | p-rubro-exento (3420) y p-devolver (20 combinaciones) | — | practica.yaml | ✅ | calculado |

## No comprobado

- No miré los simuladores en un navegador ni corrí builds.
- No abrí la doc de `unittest` para este tema; el bloque corre.

## Hallazgos abiertos

### H1 (medio): el caso se contradice: el total no se puede probar

**Dónde:** `tema.mdx`, CasoReal. El `IndexError` sale dentro de `procesar`, antes del `return`: probar el total con esa línea ya falla.

Actual:

````text
Cambiás una línea en la función que calcula el IVA, probás el total, da bien y subís.
````

Nuevo:

````text
Cambiás una línea en la función que calcula el IVA, la mirás por arriba y subís sin correrla.
````

### H2 (medio): dice que se separa antes de escribir la prueba

**Dónde:** `tema.mdx`, «Primero la red, después mover». Contradice el título y `e-refactor-seguro`, donde la prueba se escribe y corre antes de mover nada.

Actual:

````text
Para saber que no cambió, escribís una prueba que compare la versión vieja con la nueva. Antes de eso, separamos:
````

Nuevo:

````text
Para saber que no cambió, primero fijás con una prueba lo que hace hoy y recién después movés. Acá la separación ya hecha; abajo, la prueba que la compara con la versión vieja:
````

### H3 (medio): la regla por rubro cambia el IVA de pedidos sin rubro reducido

**Dónde:** `tema.mdx`, Strategy. Redondea renglón por renglón y `iva_general` redondea la suma. Con dos renglones `("general", 1, 9)` da 2 en vez de 3. Con el texto nuevo, los pedidos solo generales dan igual que antes.

Actual:

````text
    return sum(c * p * por_mil.get(r, 210) // 1000 for r, c, p in items)
````

Nuevo:

````text
    return sum(c * p * por_mil.get(r, 210) for r, c, p in items) // 1000
````

### H4 (menor): SOLID aparece sin decir qué es

**Dónde:** `tema.mdx`, Antipatrones. La fuente `neu` §2 lo enumera.

Actual:

````text
Lo mismo con SOLID: son guías, y más clases no es mejor diseño.
````

Nuevo:

````text
Lo mismo con SOLID, cinco principios de diseño de objetos (la inversión de dependencias es uno)<Cita f="neu" loc="§2" />: los uso como guías, y más clases no es mejor diseño.
````

### H5 (menor): la fuente del emparejar no cubre Observer ni inversión de dependencias

**Dónde:** `practica.yaml`, `e-parejas-patrones`. El PDF de Cambridge llega hasta §4.6 (Strategy). El esquema admite una fuente; `cornell` cubre Observer, así que conviene dejarlo y saberlo, o pasarla a `cornell`.

Actual:

````text
    explicacion: Objeto dios no resuelve nada; es un antipatrón. La conexión se recibe desde afuera para que el cálculo no dependa de una base concreta.
    fuente: cambridge
````

Nuevo:

````text
    explicacion: Objeto dios no resuelve nada; es un antipatrón. La conexión se recibe desde afuera para que el cálculo no dependa de una base concreta.
    fuente: cornell
````

### H6 (menor): la fuente citada no dice qué pasa con la excepción

**Dónde:** `practica.yaml`, `q-observer-error`. Es comportamiento de este código (así lo anota FUENTES). Que la explicación lo diga.

Actual:

````text
explicacion: La excepción corta el bucle. Si hace falta aislarlos, hay que capturar el error de cada uno.
````

Nuevo:

````text
explicacion: En este código la excepción corta el bucle. Si hace falta aislarlos, hay que capturar el error de cada uno.
````

**Estado del tema: OBSERVADO** (6 abiertos).

## Cierre de ronda 2 (2026-12-25, `git diff c4f5b9d..fd255ba`)

Bloques `python` extraídos del tema y corridos en orden con Python 3.12.3: `LoQueHaceHoy` pasa sobre el código sin tocar, `MismoResultado` y `ReglaPorRubro` pasan; Observer manda el mismo mail y total que `confirmar`; 12 combinaciones iguales (8 con error); p-rubro-exento da 3420; `Decimal('209.79')` redondea a 210 y `//` daba 209. Nota de `Decimal` contra la doc de `decimal` 3.12 (fragmento por WebFetch). YAML: nada cortado, ningún `$` suelto. Sin builds ni navegador.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (db5338a) | «la mirás por arriba y subís sin correrla» |
| H2 | CERRADO (db5338a) | la prueba de `procesar` va antes de separar y corre |
| H3 | CERRADO (db5338a) | se corta sobre la suma; el cambio de regla está declarado y probado |
| H4 | CERRADO (db5338a) | SOLID explicado con `neu` §2 |
| H5 | ABIERTO (menor) | `cornell` cubre Observer y State (sección «State machine», encabezados y frase leídos por WebFetch), no Strategy ni inversión de dependencias. Texto abajo |
| H6 | CERRADO (db5338a) | «En este código…» |

Hallazgos nuevos: ninguno.

### H5: texto exacto

Las otras parejas ya están citadas en el tema; alcanza con decirlo en la explicación. `practica.yaml`, `e-parejas-patrones`, actual:

````text
    explicacion: Objeto dios no resuelve nada; es un antipatrón. La conexión se recibe desde afuera para que el cálculo no dependa de una base concreta.
````

Nuevo (la línea `fuente: cornell` queda igual):

````text
    explicacion: Objeto dios no resuelve nada; es un antipatrón. La conexión se recibe desde afuera para que el cálculo no dependa de una base concreta. Strategy y State están en el curso de Cambridge (§4.5 y §4.6), y la inversión de dependencias, en el de Northeastern (§2).
````

**Estado del tema: OBSERVADO** (1 abierto).

## Cierre final (2026-12-25, director)
El menor de la ronda 2: aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
