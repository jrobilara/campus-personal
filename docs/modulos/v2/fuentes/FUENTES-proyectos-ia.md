# FUENTES — Proyectos de inteligencia artificial

- Escritor: v2-proyectos-ia · Fecha: 2026-12-25
- Todo el código publicado se extrajo del YAML a una carpeta vacía y se corrió con Python 3.12.3 en Linux (x86-64, 8 núcleos), solo biblioteca estándar. Nada se probó en Windows.
- Los tiempos son de esa PC. Las horas son estimación propia, sin cronometrar con un lector.

## el-arbol-que-adivina

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Datos de 344 pingüinos, licencia CC0 | s-datos | palmer | License | página abierta y CSV bajado (15241 bytes) |
| 2 | Impureza de Gini; árbol mínimo es NP-difícil, se crece en forma voraz | s-gini, s-crecer | cornell17 | Gini impurity | texto de la página |
| 3 | Sorteo con reposición; bosque aleatorio | s-bosque | cornell18 | Bagging, Random Forest | texto de la página |
| 4 | Limitar la profundidad evita sobreajuste | s-hondo | skl-arbol | 1.10.5 | WebFetch, cita literal |

- Ronda de correcciones: bosque y árbol comparados a la misma profundidad (4).
- Números: salida de la corrida. El plan pedía scikit-learn: se reescribió en Python puro; la versión con biblioteca quedó en `seguir`, sin probar.
- ISLR cap. 8 (candidata del plan) no se usó: no se abrió.
- Temas del plan: todos existen.

## horarios-que-evolucionan

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Reinicios al azar; ciclo del genético; torneo; elitismo | s-precio, s-genetico, s-ciclo | luke | §2.2, §3.2, §3.3.1 | PDF bajado y leído con pdftotext |
| 2 | Escalada, máximos locales, genético como variante | s-voraz, s-rival | cs188 | §1.5.1 y §1.5.4 | texto de la página |
| 3 | CP-SAT como solucionador de restricciones | s-conclusion | cpsat | CP-SAT Solver | WebFetch; no se corrió OR-Tools |

- La semana de ejemplo y los precios son inventados. Números: 20 semillas (0 a 19) de la corrida; "cruzar por actividad" se probó con las semillas 100 a 105.
- El caso de 21 sesiones con el exacto (80 a los 150 s, sin terminar) es una corrida aparte, con `limite=150`.
- Los temas de combinatoria, optimización y lógica ya existen y están puestos (los sumó el director).

## asistente-de-tus-apuntes

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Índice invertido; BM25, k 1,2 a 2 y b 0,75; vectores densos; RAG | s-indice, s-bm25, s-vectores | jm11 | §11.1, §11.3, §11.4 | PDF leído con pdftotext |
| 2 | Qué es RAG | proyecto | lewis | resumen | WebFetch |
| 3 | Inyección indirecta; no hay prevención infalible conocida | s-trampa | owasp | LLM01 | WebFetch, cita literal |
| 4 | POST /api/chat, stream, format, options | s-modelo | ollama-api | Generate a chat message | WebFetch; no probado con Ollama |
| 5 | OLLAMA_NO_CLOUD=1, cómo ponerlo en systemd y Windows, y qué dice el registro | s-instalar, seguridad | ollama-faq | FAQ | WebFetch; no probado |
| 6 | `ollama pull` y `ollama ls` | s-instalar | ollama-cli | CLI Reference | WebFetch; no probado |
| 7 | Instalación y registros en Linux y Windows | s-instalar | ollama-linux, ollama-windows | instalación y logs | WebFetch; no probado |

- Apuntes y 18 preguntas de ejemplo: inventados. `modelo.py` se corrió solo contra servidores de mentira escritos para la prueba (siempre «9999», copia la cita, contesta bien).
- La parte sin modelo no "genera": copia una frase. Los "vectores" son de trigramas de letras, no embeddings.
- El tema `arquitecturas/apis` ya existe y está puesto (lo sumó el director).

## red-neuronal-desde-cero

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | XOR, retropropagación | s-xor, s-atras | gf6 | §6.1 y §6.5 | página bajada; también leída por el tema |
| 2 | Comparar gradiente analítico y numérico | s-gradiente | cs231n | Gradient Checks | WebFetch |
| 3 | Inicialización uniforme con raíz de 6/(entran+salen) | s-crear | glorot | §4 | PDF con pdftotext |
| 4 | 3823 y 1797 ejemplos, 30 y 13 personas, 8×8 de 0 a 16, CC BY 4.0 | s-datos, s-separar | uci | ficha | WebFetch y archivos bajados |

- Tiempos, un núcleo: red 97 a 265 s y logística 46 s (60 épocas); `elegir.py` 462 s la red y 165 s la logística, corridos en paralelo. Memoria máxima 23 MB. Tasas elegidas por pérdida de validación; semillas 1 a 5 para la variación.
- El plan pedía NumPy y los dígitos de scikit-learn o MNIST: se hizo en Python puro con el conjunto de UCI (el original de esos dígitos 8×8). La versión NumPy quedó en `seguir`, sin probar.
- Rumelhart 1986 (candidata) no se citó: el PDF no dio texto para leerlo.
- "Dibujá tus números": los dibujos de prueba los hizo quien escribió, no otra persona.
