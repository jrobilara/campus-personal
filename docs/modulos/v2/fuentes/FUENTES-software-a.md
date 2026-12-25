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

## Pedidos al director
- El prerrequisito `informatica/paradigmas-de-programacion` está en la rama `contenido/informatica`: el build de esta rama no lo va a encontrar hasta unirlas.
- La regla de SOLID como guía y «esperá el segundo caso» son criterio mío, y el texto lo dice.
