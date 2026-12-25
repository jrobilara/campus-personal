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

### Ronda 1 (correcciones)
- H1 a H6 aplicados. Orden nuevo: `LoQueHaceHoy` corre sobre el código sin tocar antes de separar. El IVA se corta una vez sobre la suma; el rubro reducido se dice que es cambio de regla y tiene su prueba. `Decimal` y redondeo: doc de `decimal` (Python 3.12, WebFetch). SOLID: `neu` §2. `e-parejas-patrones` pasa a `cornell`, que solo cubre Observer: Strategy y State están en `cambridge` e inversión de dependencias en `neu`.
- Corridas: las 4 pruebas y las 12 combinaciones, Python 3.12.3.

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
| 12 | PDCA e ISO 9001 | cuadro, q-pdca | nqa | p. 5 | pdftotext |
| 13 | CMMI, niveles | cuadro | cmmi | página de niveles | WebFetch |

### Corridas propias
- Python 3.12.3: 2 pruebas en verde y ninguna línea sin ejecutar; test_bordes falla con `10000 != 9000` y pasa con `>=`; p-envio y p-mutantes hechos (los tres cambios pasan las 2 originales y los detecta test_bordes); `assertFalse(es_dia_de_promo())` falló corrido un viernes (2026-12-25).

### No usadas
- iso.org y asq.org respondieron 403, lean.org 401: se dejaron. PDCA e ISO 9001 salen de la guía de NQA. Sommerville no se abrió. Las diapositivas de Gust traen costos por defecto en dólares y una lista de ISO 9001 que parece de una edición vieja: no se usan.

### Ronda 1 (correcciones)
- H1 a H8 aplicados. `e-limites-rango` dice la versión de 2 valores y las tres clases; 6 y 8 quedan como errores con su explicación. `q-fecha` cita `swe-dobles` (cap. 13, sección Determinism, WebFetch).

## git-e-integracion-continua

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Commit como foto con árbol, autor, padre y mensaje | Intuicion, t-commit-foto | progit-objetos | §10.2 | WebFetch y corrida |
| 2 | Rama como puntero; merge, fast-forward, marcas de conflicto; no rebasar lo compartido | Intuicion, Formal, q-rama, q-rebase-compartido | progit-ramas | §3.1, §3.2, §3.6 | WebFetch y corrida |
| 3 | Rebase crea commits nuevos; en conflicto los lados se invierten | Formal, t-rebase-nuevos, p-conflicto-rebase | git-rebase | How rebase works; nota ours/theirs | WebFetch y corrida |
| 4 | `merge --abort` puede no reconstruir cambios sin commitear | Formal | git-merge | --abort | WebFetch |
| 5 | restore pierde cambios; amend solo sin compartir; reset; reflog | tabla y párrafo | progit-deshacer, progit-reset, progit-datos | §2.4, §7.7, §10.7 | WebFetch |
| 6 | revert agrega un commit inverso | tabla, t-revert, q-revert | git-revert | Description | WebFetch |
| 7 | Entradas inalcanzables del reflog vencen a 30 días | párrafo | git-gc | gc.reflogExpireUnreachable | WebFetch |
| 8 | Forzar puede perder commits; lease y fetch de fondo | párrafo | git-push | --force, --force-with-lease | WebFetch |
| 9 | Primero revocar; copias persisten | La clave, e-borrar-clave, t-clave | github-secretos | página | WebFetch |
| 10 | Integrar a diario, build automático, arreglar primero, rápido | IC, t-ci | fowler-ci | artículo | WebFetch |
| 11 | Entrega contra despliegue continuo | IC, t-cd | fowler-cd | artículo | WebFetch |
| 12 | Flujo de GitHub Actions; checkout@v7 y setup-python@v7; `contents: read` | IC | github-python, checkout, setup-python | ejemplo y README | WebFetch de los README y releases (v7.0.1 y v7.1.0); YAML parseado |
| 13 | Cambios chicos se revisan mejor | IC | swe-revision | cap. 9 | WebFetch |
| 14 | Cinco métricas, no usarlas de objetivo | Versiones, e-tasa-fallos | dora | página | WebFetch |
| 15 | MAYOR.MENOR.PARCHE | Versiones, q-semver | semver | resumen | WebFetch |
| 16 | Mantenimiento correctivo, adaptativo, perfectivo | Versiones, q-adaptativo | toronto | Types of Maintenance | pdftotext |

### Corridas propias
- Git 2.43.0, repositorios descartables en el scratchpad con identidad inventada: los bloques `bash` del tema en orden; restore, restore --staged, reset --soft, amend y rescate por reflog, revert, tag, envío rechazado y `pull --rebase` contra un remoto local; p-conflicto-rebase.
- **No corridos:** `git reset --hard` y `git push --force-with-lease` (los frena el hook git-seguro del proyecto; se cuentan en prosa, con cita). El flujo de GitHub Actions no se corrió en GitHub (p-ci-propio tampoco); sí `python3 -m unittest -v` en local.

### No usadas
- Humble y Farley, *Continuous Delivery*, y MIT *Missing Semester*: no los abrí.

### Ronda 1 git (correcciones)
- H1 a H10 aplicados. En H1 fui a v7 y no a v6: es la que muestran los README vigentes; la guía de GitHub sigue en v6/v5.
- Avisos antes de cada orden que pierde trabajo (columna antes de la orden, merge --abort, rebase, pull --rebase, envío forzado).
- `p-ci-propio` hecha al pie de la letra con un remoto local en lugar de GitHub: 3 en verde, falla `10000 != 9000` en un clon limpio con `>`, verde tras `git revert --no-edit HEAD`. La pestaña Actions no se probó. `reset --hard` y push forzado siguen sin correr.

## Pedidos al director
- El prerrequisito `informatica/paradigmas-de-programacion` está en la rama `contenido/informatica`: el build de esta rama no lo va a encontrar hasta unirlas.
- La regla de SOLID como guía y «esperá el segundo caso» son criterio mío, y el texto lo dice.
