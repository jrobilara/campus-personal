# Verificación F4: Pruebas y calidad: encontrar el error antes que el cliente

- **Tema:** `software-gestion/pruebas-y-calidad`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 1 graves, 2 medios, 5 menores)

**Método.** Carpeta vacía, Python 3.12.3, archivos en el orden del texto: 2 en verde, `trace` sin líneas `>>>>>>` con el defecto presente, `test_bordes` falla con `10000 != 9000` (el motivo dicho) y pasa con `>=`; los tres cambios de p-mutantes pasan las 2 originales y los detecta `test_bordes`. Sin builds. YAML parseado: nada cortado, ningún `$` fuera de código.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo se miró |
|---|---|---|---|---|---|
| 1 | 100 % de líneas y el error igual pasa | corrida | CasoReal, Formal | ✅ | corrida propia |
| 2 | Error, defecto, falla | istqb | §1.2.3 | ✅ | pasaje leído en el original (PDF, pdftotext) |
| 3 | Las fallas en los bordes | mit-testing | partitioning | ⚠️ H4 | fragmento citado por WebFetch |
| 4 | Prueba primero; caso de prueba por cada defecto corregido | mit-testing | test-first, regression | ✅ | fragmento citado por WebFetch |
| 5 | Clases de equivalencia y valores límite | istqb | §4.2 | ✅ | pasaje leído en el original (PDF, pdftotext) |
| 6 | `e-limites-rango`: 4 valores (2 puntos) | istqb | §4.2.2 | ✅ | pasaje leído en el original (PDF, pdftotext); calculado {0,1,100,101} |
| 7 | `e-limites-rango`: 6 es «la versión de 3 valores» | istqb | §4.2.2 | ❌ H1 | pasaje leído en el original (PDF, pdftotext) |
| 8 | La cobertura mide ejecución | swe-pruebas | cap. 11 | ✅ | fragmento citado por WebFetch |
| 9 | Presencia y no ausencia; temprano es más barato | istqb | §1.3 | ✅ | pasaje leído en el original (PDF, pdftotext) |
| 10 | Cinco programas Java, correlación baja a moderada, no usar meta fija | inozemtseva | resumen y conclusión | ✅ | pasaje leído en el original (PDF, pdftotext) |
| 11 | Niveles; verificar y validar; QA y control | istqb | §2.2.1, §1.1, §1.2.2 | ✅ (junta los dos niveles de integración) | pasaje leído en el original (PDF, pdftotext) |
| 12 | Stub, fake, mock; abusar ata a la implementación | swe-dobles | cap. 13 | ✅ | fragmento citado por WebFetch |
| 13 | Inestables: se deja de creer; el reloj es causa | swe-pruebas | cap. 11 | ✅ | fragmento citado por WebFetch |
| 14 | `assertFalse` falla los viernes; 28/12/2026 es lunes | corrida | Formal | ✅ | corrida propia (hoy es viernes) |
| 15 | `trace --count --missing` | trace | doc 3.12 | ✅ | fragmento citado por WebFetch y corrida |
| 16 | Costo de la «no calidad»: prevenir, evaluar, fallar | gust | The cost of quality | ❌ H2 | pasaje leído en el original (PDF, pdftotext) |
| 17 | PDCA y ISO 9001 (no afirma de más) | nqa | p. 4 | ⚠️ H3 (la página) | pasaje leído en el original (PDF, pdftotext) |
| 18 | CMMI, niveles | cmmi | página de niveles | ✅ | fragmento citado por WebFetch |
| 19 | SimAlgoritmo n = 64: binaria mira 6, 7 y 7; lineal 1, 64 y 64; el 65 no está | código | buscar | ✅ | código leído y calculado |
| 20 | e-orden-arreglo: cambié cada par vecino | — | practica.yaml | ✅ un solo orden | 1-2 y 4-5 imposibles; 2-3 «código defectuoso»; 3-4 no se ve verde sin corregir |
| 21 | Demás ejercicios y 6 trivias: sin segunda respuesta | varias | practica.yaml | ✅ (H5 por la fuente) | resueltos |
| 22 | p-envio (bordes 1, 1000, 1001, 5000, 5001) y p-mutantes | — | practica.yaml | ✅ | corrida propia |

## No comprobado

- ISO 9001 solo contra la guía de NQA (no la norma).

## Hallazgos abiertos

### H1 (grave): la versión de 3 valores da 8, no 6

**Dónde:** `practica.yaml`, `e-limites-rango`, `erroresComunes`. ISTQB §4.2.2: en 3 valores, **cada** valor límite (0, 1, 100, 101) suma sus **dos** vecinos: {-1, 0, 1, 2, 99, 100, 101, 102}.

Actual:

````text
      - valor: 6
        explicacion: Esa es la versión de 3 valores, que suma 2 y 99.
````

Nuevo:

````text
      - valor: 6
        explicacion: Sumaste 2 y 99. Te piden la versión de 2 valores; la de 3 valores de ISTQB suma también los vecinos de 0 y 101 y da 8.
      - valor: 8
        explicacion: Esa es la versión de 3 valores (de -1 a 2 y de 99 a 102). Te piden la de 2.
````

### H2 (medio): prevenir no es un costo de la «no calidad»

**Dónde:** `tema.mdx`, «La calidad como proceso». Gust llama «cost of quality» a prevención, evaluación y falla; solo la falla es el costo de la falta de calidad.

Actual:

````text
El costo de la no calidad se reparte en prevenir, evaluar y fallar, antes o después de entregar
````

Nuevo:

````text
El costo de la calidad se reparte en prevenir, evaluar y fallar (antes o después de entregar)
````

### H3 (medio): el PDCA está en la página 5

**Dónde:** `tema.mdx`, cuadro (dos citas). La guía de NQA viene en doble página: la 4 es «Benefits of implementation» y «PDCA cycle» es la 5.

Actual:

````text
loc="p. 4" />  (en las filas PDCA e ISO 9001)
````

Nuevo:

````text
loc="p. 5" />  (en las dos filas)
````

### H4 (menor): «donde más fallas aparecen» es más fuerte que la fuente

**Dónde:** `tema.mdx`, Intuicion. El MIT dice que los errores aparecen seguido («often») en los bordes.

Actual:

````text
Los bordes entre un grupo de casos y otro son donde más fallas aparecen
````

Nuevo:

````text
En los bordes entre un grupo de casos y otro suelen aparecer fallas
````

### H5 (menor): la técnica de pasar la fecha está en el cap. 13

**Dónde:** `practica.yaml`, `q-fecha`. El cap. 11 nombra el reloj como causa; el 13 propone reemplazarlo en la prueba.

Actual:

````text
    explicacion: Si la fecha entra por parámetro, la prueba elige siempre la misma.
    dificultad: intermedio
    fuente: swe-pruebas
````

Nuevo:

````text
    explicacion: Si la fecha entra por parámetro, la prueba elige siempre la misma.
    dificultad: intermedio
    fuente: swe-dobles
````

### H6 (menor): recomendación de métricas sin fuente ni rótulo

**Dónde:** `tema.mdx`, «La calidad como proceso». Es criterio propio.

Actual:

````text
Como métricas útiles, mirá
````

Nuevo:

````text
A mi criterio, como métricas sirven más: mirá
````

### H7 (menor): se pasa un objeto, no la clase

**Dónde:** `tema.mdx`, Niveles y dobles. 

Actual:

````text
Le pasás esa clase a tu función de cobro y después mirás `cobrado`.
````

Nuevo:

````text
Le pasás un objeto de esa clase a tu función de cobro y después mirás `cobrado`.
````

### H8 (menor): sin comillas angulares se lee mal

**Dónde:** `practica.yaml`, `e-parejas-calidad`. 

Actual:

````text
{ izquierda: Alguien entendió desde como más de, derecha: Error }
````

Nuevo:

````text
{ izquierda: Alguien entendió «desde» como «más de», derecha: Error }
````

**Estado del tema: OBSERVADO** (8 abiertos).

## Cierre de ronda 2 (2026-12-25, `git diff c4f5b9d..fd255ba`)

`e-limites-rango`: con las tres clases y la versión de 2 valores del enunciado solo sale {0, 1, 100, 101} = 4; los errores 6 y 8 coinciden con ISTQB §4.2.2. El párrafo nuevo de «Elegir los valores» (2 valores: 9999 y 10000; 3 valores: suma 9998 y 10001) coincide con la misma sección. Bloques vueltos a correr: `test_bordes` falla con `10000 != 9000` y pasa con `>=`. `q-fecha`: el cap. 13 propone un doble que fija la hora (fragmento leído en ronda 1). YAML: nada cortado.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (db5338a) | enunciado y explicaciones de 6 y 8 |
| H2 | CERRADO (db5338a) | «El costo de la calidad…» |
| H3 | CERRADO (db5338a) | `p. 5` en las dos filas, en el frontmatter y en FUENTES |
| H4 | CERRADO (db5338a) | «suelen aparecer fallas» |
| H5 | CERRADO (db5338a) | fuente `swe-dobles` |
| H6 | CERRADO (db5338a) | «A mi criterio» |
| H7 | CERRADO (db5338a) | «un objeto de esa clase» |
| H8 | CERRADO (db5338a) | comillas angulares |

Hallazgos nuevos: ninguno.

**Estado del tema: APROBADO · 0 abiertos**
