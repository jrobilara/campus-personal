# FUENTES · software-gestion (letra a)
- Escritor: v2 software-gestion a · Fecha: 2026-12-25

## diseno-y-patrones

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Con una línea al final, `lines[-1].split(": ")[1]` da IndexError | CasoReal | corrida propia | — | Python 3.12.3 |
| 2 | Cohesión y acoplamiento | Intuicion, t-cohesion, t-acoplamiento, q-cohesion-alta | ncsu | pp. 1 y 5 | pdftotext del PDF |
| 3 | Partir de las decisiones que pueden cambiar y esconder cada una | Intuicion, t-ocultamiento, q-parnas, e-acople-texto | parnas | Conclusion | PDF leído |
| 4 | Refactorizar conserva el comportamiento | Formal, q-refactor, e-refactor-seguro | refactoring | portada | WebFetch |
| 5 | Depender de la interfaz y no de la representación | Formal, t-interfaz | mit-adt | Representation independence | WebFetch, pasaje literal |
| 6 | Inversión de dependencias | Formal, t-inversion | neu | §2 | WebFetch, pasaje literal |
| 7 | Patrón: solución general, no receta; State; Strategy | Formal, t-state-strategy, e-parejas-patrones | cambridge | §4.1, §4.5, §4.6 | pdftotext |
| 8 | Observer desacopla productor y consumidor | Formal, t-observer | cornell | Observer pattern | WebFetch |
| 9 | Si un suscriptor falla, no corre el siguiente | Formal, q-observer-error | corrida propia | — | Python 3.12.3; es de este código, no del patrón en general |
| 10 | Objeto dios; no duplicar código | Antipatrones | ncsu | pp. 1 y 5 | pdftotext |
| 11 | La abstracción que complica lo de hoy es sospechosa | Antipatrones, q-strategy-sobra | yagni | artículo | WebFetch |
| 12 | Deuda técnica: interés; pagar donde se toca | Antipatrones, t-deuda | deuda | artículo | WebFetch |
| 13 | UI contra UX | último párrafo, q-ux | ux | artículo | WebFetch |

### Corridas propias
- Los bloques `python` del tema, concatenados en orden y ejecutados con Python 3.12.3 y `unittest`: la prueba pasa; 12 combinaciones de estado y acción iguales en las dos versiones (8 con error); resueltos los problemas p-rubro-exento (3420) y p-devolver (20 combinaciones).
- Simuladores, con los módulos del repo (semilla 42): con 100 % de fallas en 60 s simulados, 20 llamadas y 590 rechazos; `microservicios-tienda` sin protección: caer antifraude deja 3 caídos, caer usuarios 2.

### Fuentes no usadas
- Gamma y otros, *Design Patterns*, y Sommerville: no los abrí. No van citados.

## pruebas-y-calidad

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Error, defecto, falla | Intuicion, t-error-defecto-falla, e-parejas-calidad | istqb | §1.2.3 | pdftotext |
| 2 | Las fallas se juntan en los bordes; prueba primero; regresión | Intuicion, Formal, e-orden-arreglo, t-regresion | mit-testing | Reading 3 | WebFetch |
| 3 | Clases y valores límite (2 y 3 valores) | Formal, e-limites-rango, t-bordes, q-borde-desde, p-envio | istqb | §4.2 | pdftotext |
| 4 | La cobertura mide ejecución, no comprobación | Formal, t-cobertura, e-cobertura-significa | swe-pruebas | cap. 11 | WebFetch |
| 5 | Probar muestra presencia, no ausencia; temprano es más barato | Formal, q-cubrir-todo | istqb | §1.3 | pdftotext |
| 6 | Correlación baja a moderada entre cobertura y efectividad al controlar el tamaño; no usar meta fija | Formal, q-cobertura-meta | inozemtseva | resumen y conclusión | pdftotext |
| 7 | Niveles; verificar y validar; QA contra control | Formal, t-verificar-validar, t-qa-control | istqb | §2.2.1, §1.1, §1.2.2 | pdftotext |
| 8 | Stub, fake, mock; abusar ata a la implementación | Formal, t-stub-fake, q-fake | swe-dobles | cap. 13 | WebFetch |
| 9 | Las pruebas inestables hacen perder confianza | Formal, t-flaky, e-flaky-reintento | swe-pruebas | cap. 11 | WebFetch |
| 10 | `trace --count --missing` | Formal | trace | doc 3.12 | WebFetch y corrida |
| 11 | Costos de prevención, evaluación y falla | Formal | gust | The cost of quality | pdftotext |
| 12 | PDCA e ISO 9001 | cuadro, q-pdca | nqa | p. 4 | pdftotext |
| 13 | CMMI, niveles | cuadro | cmmi | página de niveles | WebFetch |

### Corridas propias
- Python 3.12.3: 2 pruebas en verde y ninguna línea sin ejecutar; test_bordes falla con `10000 != 9000` y pasa con `>=`; p-envio y p-mutantes hechos (los tres cambios pasan las 2 originales y los detecta test_bordes); `assertFalse(es_dia_de_promo())` falló corrido un viernes (2026-12-25).

### No usadas
- iso.org y asq.org respondieron 403, lean.org 401: se dejaron. PDCA e ISO 9001 salen de la guía de NQA. Sommerville no se abrió. Las diapositivas de Gust traen costos por defecto en dólares y una lista de ISO 9001 que parece de una edición vieja: no se usan.

## Pedidos al director
- El prerrequisito `informatica/paradigmas-de-programacion` está en la rama `contenido/informatica`: el build de esta rama no lo va a encontrar hasta unirlas.
- La regla de SOLID como guía y «esperá el segundo caso» son criterio mío, y el texto lo dice.
