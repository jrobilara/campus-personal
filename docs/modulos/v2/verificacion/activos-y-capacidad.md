# Verificación F4: Activos y capacidad

- **Tema:** `soporte/activos-y-capacidad` (commit 1612f61)
- **Fecha:** 2026-12-25
- **Verificador:** agente distinto del autor (Sonnet)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Schroeder y Gibson y NIST 800-88r2: PDF a texto, leídos en el pasaje. Atlassian: página bajada y filtrada por pasaje. NIST e-Handbook, SRE, fpp3: citas literales cortas vía WebFetch. Los dos programas corridos como están publicados (salidas idénticas) y `p-proyectar` seguida; semillas 7, 11, 99, 123 y 2024 además de las del texto.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Activo de TI, ciclo, costo total | atlassian-itam | lifecycle | ✅ leído | |
| 2 | Elemento de configuración (ITIL 4), mouse | atlassian-cmdb | definición, comparación | ✅ leído | |
| 3 | Clear, purge, destroy; desmagnetizado y SSD | nist-800-88 | §3.1 | ✅ leído | |
| 4 | Verificación, validación, constancia | nist-800-88 | §4.5, §4.6 | ✅ leído | |
| 5 | Curva de bañera; exponencial en el tramo plano | nist-ehandbook | §8.1.2.4, §8.1.6.1 | ✅ cita leída | |
| 6 | 100.000 discos; 0,88 %; 2 a 4 %; 13 %; crece con la edad; Poisson ajusta mal | schroeder-gibson | resumen, §4, §5 | ✅ leído | |
| 7 | Disponibilidad como tiempo arriba sobre total | sre-riesgo | cap. 3 | ✅ cita leída | |
| 8 | A = MTBF/(MTBF+MTTR) | ninguna legible | fórmula | ⚠️ | H3 |
| 9 | Pronóstico más allá del plazo, demanda no orgánica, pruebas de carga | sre-intro | cap. 1 | ✅ cita leída | |
| 10 | Remuestreo | fpp3 | §5.5 | ✅ cita leída | supone residuos sin correlación y varianza constante |
| 11 | Salidas de los dos programas | propio | | ✅ idénticas | |
| 12 | Cobertura 75 / 57 / 23 % y conclusión | propio | Profundizar | ⚠️ | H4 |
| 13 | λ = 0,5; 0,910 y 0,986; 99,60 y 99,90 % | propio | cuentas | ✅ | |
| 14 | Poisson para repuestos | grinstead-snell | §5.1 | ✅ buscado: la sección presenta la distribución | la aplicación a repuestos es propia |

**Otros puntos.** Datos inventados: se declara. Series de tiempo: coincide (20:00 y 18:01, sin recta sobre datos con estación). `ordenar`: los cuatro intercambios vecinos quedan inválidos. Ejercicios: 98,0 % y 92,0 %, coinciden. Trivia: ninguna segunda respuesta defendible. `p-proyectar`: con +2,0 TB p10 = 3, p50 = 4, 100 %; con -1,0 TB p10 = 14. Las otras prácticas solo leen o anotan. YAML sin campos cortados. `disco-llenandose` contesta su consigna.

**No comprobado.** El "medio minuto" del programa de cobertura: aquí, con la máquina muy cargada, tardó 2 minutos (91 s de CPU).

## Hallazgos abiertos

**H1 (medio): los dos enlaces internos dan 404.** La ruta es `[area]/[tema]`, sin `/temas/`.
- Actual: `(/campus-personal/temas/probabilidad-estadistica/monte-carlo-markov-y-colas/)` y `(/campus-personal/temas/analisis-datos/series-de-tiempo/)`
- Nuevo: `(/campus-personal/probabilidad-estadistica/monte-carlo-markov-y-colas/)` y `(/campus-personal/analisis-datos/series-de-tiempo/)`

**H2 (medio): el simulador de Poisson no muestra la probabilidad que pide la consigna.** Falta `mostrarIntervalo`; solo da media, varianza, desvío y barras.
- Actual: `parametros={{ lambda: 0.5 }}` y "¿cuál es la probabilidad de 0 a 1 fallas en el mes? ¿Y de 0 a 2?"
- Nuevo: agregar la línea `mostrarIntervalo`; consigna: "Con λ = 0,5 el intervalo va de 0 a 1: leé la probabilidad. Llevá 'hasta' a 2. ¿Cuántos repuestos guardás? Después poné λ = 1 y volvé a decidir."

**H3 (medio): la fórmula de disponibilidad con MTBF no tiene fuente, y "MTBF" queda mal definido para usarla.** La página citada no la trae en texto. Alternativa abierta y leída: AWS, "Availability and Beyond", *Understanding availability* (https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/understanding-availability.html): define MTBF como el promedio desde que empieza a funcionar bien hasta la falla siguiente y expresa A con MTBF y MTTR (la ecuación es imagen con texto alternativo; la definición y la frase son texto).
- Agregar a `fuentes`: id `aws-disponibilidad`, tipo `doc-oficial`, autor `Amazon Web Services`, titulo `"Availability and Beyond, Understanding availability"`, ubicacion `"Understanding availability, ecuación 2"`, con esa url.
- Actual: "**MTTR** es el tiempo medio de reparación: la disponibilidad es tiempo arriba sobre tiempo total<Cita f="sre-riesgo" />."
- Nuevo: "En la fórmula, **MTBF** es el tiempo medio que funciona hasta la falla siguiente (sin contar la reparación) y **MTTR**, el tiempo medio de reparación<Cita f="aws-disponibilidad" />: es tiempo arriba sobre tiempo total<Cita f="sre-riesgo" />."

**H4 (medio): la conclusión de la cobertura va más allá del experimento.** Los números valen para este mundo inventado y para llenar 3 TB. Con el mismo código y falta = 1, 18 meses aciertan 85 % (más que el 80 %); con falta = 6, 67 %. Y aun conociendo la distribución verdadera se obtiene 86 %, porque se cuentan meses enteros con los extremos incluidos.
- Actual: "Con 18 meses acierta algo menos de lo prometido; con 6, bastante menos, porque el remuestreo no incluye la duda sobre el ritmo promedio. Si el ritmo sube 50 %, el rango deja de valer."
- Nuevo: "En este mundo inventado, y para este volumen, con 18 meses acierta 75 % y con 6, 57 %: el remuestreo no incluye la duda sobre el ritmo promedio. Con otro margen o más ruido los números cambian. Si el ritmo sube 50 %, el rango deja de valer."

**H5 (medio): las fechas del caso `c-volumen-al-80` no cierran.** Se pide en marzo con tres meses de plazo: los discos llegan en junio, el 85 % llega en mayo, y aun así "se instalan antes de que el volumen quede justo". Además en una rama se llena en junio y en otra recién salta la alerta del 90 % en junio.
- Actual (`final-bien`): "Los discos se instalan antes de que el volumen quede justo, y el pedido siguiente sale con datos de tres meses de seguimiento."
- Nuevo: "El volumen pasa el 85 % unas semanas, pero la limpieza lo sostiene hasta que se instalan los discos en junio. El pedido siguiente sale con datos de tres meses de seguimiento."
- Actual (`final-recta`): "En junio el volumen se llena"
- Nuevo: "A mitad de año el volumen se llena"
- Actual (`final-tarde`, consecuencia): "La alerta salta en junio y los discos llegan en septiembre."
- Nuevo: "La alerta salta en mayo y los discos llegan en agosto."

**H6 (menor): `p-ritmo-de-disco` no dice qué hacer si no crece.** Con crecimiento cero o negativo la división no sirve.
- Actual: "Repetí una vez por semana durante un mes. Con los tres crecimientos semanales calculá"
- Nuevo: "Anotá también el tamaño total. Repetí una vez por semana hasta tener cuatro mediciones. Con los tres crecimientos semanales (si alguno es cero o negativo, escribí que a ese ritmo no se llena) calculá"

**H7 (menor): `t-para-que` atribuye a Atlassian un criterio propio.** La página no dice que un dato merece estar solo si cambia una decisión (lo mismo `q-inventario-util`). Atlassian habla de usar la información para decidir presupuesto y optimización; el criterio por campo es del tema.
- Actual (dorso): "Si alguna decisión cambia según su valor (comprar, avisar, ir, dar de baja) y alguien lo va a mantener."
- Nuevo: "Criterio de esta lección: si alguna decisión cambia según su valor (comprar, avisar, ir, dar de baja) y alguien lo va a mantener."

**Estado del tema: OBSERVADO · 7 abiertos**

## Cierre de ronda 2 (2026-12-25, `git diff 1a7ad6e~1 1a7ad6e`)
Enlaces comparados con la forma de los temas publicados; página de AWS releída; programas sin cambios.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (1a7ad6e) | Los dos enlaces son `/campus-personal/<area>/<slug>/`; no queda ningún `/temas/`. |
| H2 | CERRADO (1a7ad6e) | Con `mostrarIntervalo` arranca en 0 a 1; `hasta` = 2 y λ = 1 contestan la consigna (menos de 240 caracteres). Leído en el componente, sin navegador. |
| H3 | ABIERTO en parte | El cuerpo define MTBF y MTTR como AWS. Quedan `t-disponibilidad`, `e-disponibilidad` y `q-mttr` con `fuente: sre-riesgo`, que no trae la fórmula con MTBF. Ver H8. |
| H4 | CERRADO (1a7ad6e) | La conclusión se limita a este mundo y a estos 3 TB. |
| H5 | CERRADO (1a7ad6e) | 85 % en mayo, discos en junio; en la rama de espera, agosto. |
| H6 | CERRADO (1a7ad6e) | Cuatro mediciones, tamaño total y qué hacer si no crece. |
| H7 | CERRADO (1a7ad6e) | Rotulado "Criterio de esta lección" en la tarjeta y en la trivia. |

**H8 (menor): tres ítems de práctica citan la fuente vieja para la fórmula.** En `practica.yaml`, en `t-disponibilidad`, `e-disponibilidad` y `q-mttr`:
- Actual: `fuente: sre-riesgo`
- Nuevo: `fuente: aws-disponibilidad`

Estado del tema: OBSERVADO · 1 abierto (H8, que completa H3)

## Cierre final (2026-12-25, director)
H8: aplicado.

Estado del tema: APROBADO · 0 abiertos
