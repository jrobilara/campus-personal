# Verificación F4: ITIL: incidente, problema y cambio (refuerzo v2)

- **Tema:** `soporte/itil-incidente-problema-cambio`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Alcance:** solo lo agregado desde `3fd6e9d` (Profundizar, 2 ejercicios, 5 de trivia). `git diff --numstat`: 0 líneas borradas, lo de v1 no cambió.
- **Veredicto:** APROBADO (2 rondas)

**Método.** Fuentes bajadas y leídas como texto (curl, pdftotext) o man pages locales; cuentas recalculadas con Python. Las respuestas estaban a la vista en el diff, así que no fue una resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué leí |
|---|---|---|---|---|
| 1 | Cinco porqués, causa directa vs raíz, dos preguntas de control, varias raíces | cms-rca Step 5 | ✅ | pasaje leído en el original |
| 2 | Espina de pescado: efecto en la cabeza, categorías | cms-fishbone | ✅ | pasaje leído en el original |
| 3 | Varias fallas juntas; atribuir a una causa raíz es un error | Cook, puntos 3 y 7 | ✅ | pasaje leído en el original |
| 4 | La guía de CMS es de salud | Profundizar | ✅ | el tema lo dice ("para establecimientos de salud") |
| 5 | Orden problema → error conocido → cambio → verificar y cerrar | atlassian-problemas | ✅ | pasaje leído en el original; el enunciado deja un solo orden |
| 6 | Error conocido = analizado y sin resolver | axelos-glosario | ⚠️ | no verificado en AXELOS (libro); lo confirma Atlassian citando ITIL 4. Ver H2 |
| 7 | Incidente y solicitud de servicio | axelos-glosario | ⚠️ | no verificado en AXELOS; incidente en el glosario PeopleCert, solicitud en Atlassian. Ver H2 |
| 8 | Ejemplo de la impresora | inventado | ⚠️ | Ver H1 |

## Hallazgos abiertos
**H1 (menor): Dos factores del ejemplo quedan sin acción.** `tema.mdx`: se nombran "no había alerta" y "el reinicio no estaba documentado", y las dos acciones salen solo de la cadena del firmware, justo lo que el párrafo anterior critica. Sumar "y dos más: una alerta de impresora colgada y el reinicio documentado".

**H2 (menor): Fuente citada que no se pudo abrir.** Las definiciones de `e-registro-ejemplo`, `q-error-conocido-estado` y `q-login-caido` citan el glosario de AXELOS (de pago, ya usado en v1). No vi nada falso. El director decide si alcanza el cotejo con PeopleCert y Atlassian o si se cambia la cita.

Estado del tema: OBSERVADO · 2 abiertos

## Cierre de ronda 2
Revisado solo lo cambiado en `d1adf2b`, más la prueba de pasos vecinos en los `ordenar`.

- H1 cerrado: el ejemplo saca las cuatro acciones.
- H2 cerrado: `atlassian-problemas` define problema, error conocido ("Create a known error record"), incidente y solicitud de servicio, y describe la gestión de cambios (pasajes leídos en el original); los tres ítems quedan respaldados.
- `e-orden-de-caida-a-arreglo`: cambié cada par vecino. 2-3 (investigar antes de abrir el problema) contradice el proceso de la fuente, que primero detecta y registra; el resto lo fija el enunciado o la dependencia.

Estado del tema: APROBADO · 0 abiertos
