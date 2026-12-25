# Validación final: los 4 proyectos de inteligencia artificial

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 194220f

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| horarios-que-evolucionan | 0 | 1 | 0 |
| asistente-de-tus-apuntes | 0 | 3 | 3 |
| red-neuronal-desde-cero | 0 | 0 | 1 |
| el-arbol-que-adivina | 0 | 0 | 1 |

Los bloques son literales, con su sangría. Por script: cada «Actual» aparece una sola vez en su archivo, y los cuatro archivos con todos los cambios puestos pasan `esquemaProyecto` (paso más largo: 1200 de 1200). El código cambiado (A1 y A4) se volvió a extraer y se corrió: la tabla de `ajuste` queda idéntica.

## Hallazgos

### H1 · MEDIO · La escalada gana por un movimiento que el genético no tiene

`src/content/proyectos/horarios-que-evolucionan.yaml`, `s-conclusion`. El paso de comparar promete «el mismo presupuesto», y lo es en cantidad de semanas evaluadas. Pero `escalada.py` además **intercambia** dos sesiones y `mutar` no, y el texto no lo dice: el lector se lleva que el método es peor. Lo medí con 29.500 evaluaciones y dos tandas de 20 semillas (0 a 19 y 100 a 119). Sin el intercambio, la escalada da mediana 63 en las dos, igual que el genético publicado. Con el intercambio en la mutación, el genético baja a mediana 60 (58 a 62) en las dos. La escalada con intercambio sigue primera (58 en las 20; repetido por el verificador en las otras 20), así que la elección se mantiene y cambia el porqué.

**Actual:**

```text
Con estos números, el genético no conviene: la escalada con reinicios, más corta, dio 58 siempre contra una mediana de 63. El 58 no está demostrado como óptimo.
```

**Nuevo:**

```text
Con estos números me quedo con la escalada con reinicios: es más corta y dio 58 siempre, contra una mediana de 63. Pero ojo con el porqué: ella además intercambia dos sesiones, y el genético no. En corridas aparte, sin ese intercambio la escalada también dio mediana 63; con el intercambio sumado a `mutar`, el genético bajó a 60 (de 58 a 62). Buena parte de la ventaja es del movimiento, no del método. El 58 no está demostrado como óptimo.
```

### A1 · MEDIO · El filtro de órdenes esconde apuntes comunes sin avisar

`src/content/proyectos/asistente-de-tus-apuntes.yaml`, `s-trampa`. `ORDEN` busca también «responde» e «ignora», palabras de cualquier apunte técnico; el texto solo advierte por «asistente». Reproducido: con «El servidor DHCP responde con una oferta…» y «El switch ignora las tramas con error de CRC» en los apuntes, las dos preguntas directas contestan «No está en los apuntes». Con el cambio, `preguntar.py` lista lo salteado. Son tres cambios.

**Actual:**

```text
      from responder import abrir, responder

      if len
```

**Nuevo:**

```text
      from responder import ORDEN, abrir, responder

      if len
```

**Actual:**

```text
          print(f"   ({archivo}.txt, página {pagina})")
```

**Nuevo:**

```text
          print(f"   ({archivo}.txt, página {pagina})")
      for t in abrir().trozos:
          if ORDEN.search(t[0]):
              print("   salteado, parece una orden:", *t[1:])
```

**Actual:**

```text
tapa apuntes legítimos que digan "asistente".
```

**Nuevo:**

```text
tapa apuntes legítimos con "responde" o "ignora": por eso lista lo salteado.
```

### A2 · MEDIO · «No está» también sale cuando sí está

`src/content/proyectos/asistente-de-tus-apuntes.yaml`, `seguridad`. Con el umbral 0.5 que trae `responder.py`, «¿Qué hace el DNS?» contesta «No está en los apuntes», y es la primera frase de `redes.txt`: «hace» no aparece en ningún apunte y pesa como la palabra más rara. El proyecto avisa de los inventos, no de esto, que es lo que más va a ver quien lo use.

**Actual:**

```text
baja los inventos, no los elimina. Antes de repetir un dato, abrí la página citada
```

**Nuevo:**

```text
baja los inventos, no los elimina. Antes de repetir un dato, abrí la página citada. «No está» puede ser «no lo encontré» (pasa con «¿Qué hace el DNS?»): probá con otras palabras
```

### A3 · MEDIO · La prueba se mira ocho veces y 25 preguntas alcanzan para poco

`src/content/proyectos/asistente-de-tus-apuntes.yaml`, `s-ajustar` y `listoCuando`. `python3 medir.py prueba` imprime las ocho combinaciones juntas: el lector ve cuál gana en la prueba justo cuando se le pide no elegir con ella. Además, con 25 preguntas por grupo cada una vale 4 puntos (y unas 5 sin respuesta, 20 puntos cada una), y nada avisa que una diferencia así puede ser casualidad. Son dos cambios.

**Actual:**

```text
recién después corré `python3 medir.py prueba`: empató 6 a 6:
```

**Nuevo:**

```text
recién después corré `python3 medir.py prueba`. Imprime las ocho filas: compará solo la primera y la que elegiste, sin cambiar de elegida. Empató 6 a 6:
```

**Actual:**

```text
Decís que mejoró solo si algo subió sin que otra cosa empeorara; si no, escribís qué cambiaste por qué
```

**Nuevo:**

```text
Decís que mejoró solo si algo subió sin que otra cosa empeorara; si no, escribís qué cambiaste por qué. Con 25 preguntas por grupo, una o dos de diferencia pueden ser azar
```

### A4 · MENOR · Una marca de página mal escrita da una cita falsa

`src/content/proyectos/asistente-de-tus-apuntes.yaml`, `s-fragmentos`. La marca se reconoce solo como `--- página N`, con tilde y minúscula. Reproducido: con `--- Página 2` o `--- pagina 3` no avisa, mete la marca en el texto y cita la página 1.

**Actual:**

```text
re.match(r"--- página (\d+)\s*$", linea)
```

**Nuevo:**

```text
re.match(r"--- p[áa]gina (\d+)\s*$", linea, re.IGNORECASE)
```

### A5 · MENOR · La comparación con «letras» no es entre dos métodos completos

`src/content/proyectos/asistente-de-tus-apuntes.yaml`, `s-vectores`. El umbral de `responder` usa `cubierto`, que cuenta palabras exactas, también con `letras`. Desde 0.3 las letras solo cambian el orden, y con 0 contestan siempre (3 inventos de 3 en los dos grupos). Quien lea la tabla puede concluir de más sobre la búsqueda por vectores.

**Actual:**

```text
Para eso hacen falta embeddings de un modelo. `vectores.py`:
```

**Nuevo:**

```text
Para eso hacen falta embeddings de un modelo. En la tabla que viene, las letras solo ordenan: el umbral cuenta palabras exactas en los dos métodos. `vectores.py`:
```

### A6 · MENOR · No dice cómo pasar un PDF a apuntes con marcas

`src/content/proyectos/asistente-de-tus-apuntes.yaml`, `materiales`. Casi todos tienen los apuntes en PDF o Word, y leer PDF recién aparece en «seguir». Es criterio, no una medición.

**Actual:**

```text
Copias: los originales no se tocan
```

**Nuevo:**

```text
Copias: los originales no se tocan. De un PDF o Word, pegá el texto página por página con su marca; empezá con unas 20 páginas
```

### N1 · MENOR · Romper `atras` como dice el paso da un error de sintaxis

`src/content/proyectos/red-neuronal-desde-cero.yaml`, `s-gradiente`. Sacar solo `if a > 0` deja un `else` suelto: `SyntaxError`, y el lector no ve lo que el paso quiere mostrar. Con `if True` corre y el chequeo lo detecta: error 1,00 y «MAL».

**Actual:**

```text
(sacá el `if a > 0`)
```

**Nuevo:**

```text
(`if a > 0` por `if True`)
```

### P1 · MENOR · De 2 a 4 horas es poco si se intenta cada paso

`src/content/proyectos/el-arbol-que-adivina.yaml`, `horas`. El resumen dice que las horas suponen intentar cada paso antes de mirar. Son diez programas, con un árbol recursivo y un bosque, para alguien de nivel básico que solo «lee» Python, más la ronda con otra persona. Es criterio, no una medición; 6 es el tope del esquema para un proyecto chico.

**Actual:**

```text
horas: { min: 2, max: 4 }
```

**Nuevo:**

```text
horas: { min: 3, max: 6 }
```

## Lo que miré y está bien

- **Armado desde carpeta vacía**, con el código sacado del YAML: el asistente (sin Ollama) y la red enteros, salvo `elegir.py` y `mio.py`. Del árbol corrí los diez programas; de horarios, `semana_final.py` y los experimentos de H1. Las cifras que comparé coinciden: tablas del asistente, gradiente 2,31e-08, red 0,956 (79 errores) y logística 0,953 (84), ganancia, validación y las 20 particiones del árbol, y la semana de 58 puntos.
- **Archivos del lector:** los programas que bajan o guardan algo cortan antes de pisar; `>` en las curvas está avisado. Ninguno borra.
- **Datos personales:** apuntes, horarios y dibujos no salen de la PC. Solo los dos `bajar.py` usan internet, sin mandar nada. `modelo.py` habla con 127.0.0.1 y saltea el proxy; Ollama escucha ahí por defecto, y el apagado de su nube coincide con su FAQ. Ningún programa del lector abre un servidor.
- **Lo que contesta un modelo** se lee como JSON y se muestra; nunca se ejecuta. La inyección está explicada como algo que el filtro no resuelve, igual que en OWASP.
- **Medición:** la red y la logística eligen con validación y las mismas tasas, y el texto dice «por poco» y da 5 semillas. El árbol avisa que la regla propia corre con ventaja. No vi datos de prueba que entren al ajuste.
- **Lo no probado** (Windows, Ollama, un modelo real, NumPy, scikit-learn, CP-SAT) está dicho en materiales o en el paso donde hace falta.
- **Conceptos:** Gini, ganancia, bosque, escalada, genético, softmax y retropropagación, coherentes con los temas del área (busqué las menciones, no releí los temas enteros).

Fuentes abiertas, por consulta a la página (WebFetch, no el texto completo):

| Proyecto | Confirmado |
|---|---|
| árbol | Cornell 17: Gini, promedio pesado, voraz. Cornell 18: reposición, medidas al azar por corte. Ahí los árboles crecen sin tope y el proyecto usa 4 de hondo; lo dice |
| horarios | CS188 §1.5.1 y §1.5.4: reinicios, movimientos laterales, cruza. OR-Tools: CP-SAT y qué es «óptimo» |
| red | UCI: 30 y 13 personas, 8 × 8, 0 a 16, CC BY 4.0. CS231n: diferencia centrada y error relativo |
| asistente | FAQ de Ollama: nube, registro, dirección por defecto, variables. OWASP LLM01: inyección indirecta, sin prevención infalible |

## Lo que no comprobé

- Ollama, un modelo real y su instalación: `modelo.py` corrió solo contra un servidor de mentira en 127.0.0.1, cerrado por su id.
- Windows, y apuntes reales con 50 preguntas.
- `elegir.py`, `mio.py`, las 5 semillas de la red, y de horarios `comparar.py`, `chico.py`, `grafico.py` y `cuantas.py`: me apoyo en el verificador.
- El libro de Luke, Goodfellow, Glorot, Jurafsky y Lewis.
- Las horas y el juego de las fichas, con una persona.

## Veredicto

**Publicables con estos cambios.** Ninguno es grave. Antes de publicar, los medios: H1, A1, A2 y A3. Aplicados con esta redacción, no hace falta otra vuelta.

Estado: APROBADOS CON ARREGLOS · 9 abiertos (0 graves, 4 medios, 5 menores)

## Cierre (2026-12-25, director)

Los 12 reemplazos, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
