# Verificación del refuerzo: Limpieza y análisis exploratorio

- **Tema:** `analisis-datos/limpieza-y-eda`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor (refuerzo v2)
- **Veredicto:** APROBADO (ronda 2; el detalle de la ronda 1 queda abajo)
- **Alcance:** solo lo agregado desde `3fd6e9d`: un Profundizar, 2 ejercicios y 5 trivias. `git diff --numstat` da cero líneas borradas y la comparación por id de `practica.yaml` no muestra ningún ítem de v1 cambiado. Sin builds ni Playwright.

**Método.** Van Buuren §1.2 y §1.3.1, NIST y pandas en sus originales. El libro de EMC no está a mi alcance. Los originales se bajaron con `curl` y se leyeron como texto (PDF con `pdftotext`). Los números se rehicieron con Python.

## Afirmaciones

| Ítem | Afirmación | Fuente y ubicación | Qué leí | Resultado |
|---|---|---|---|---|
| Profundizar | MCAR, MAR, MNAR y Rubin | vanbuuren §1.2 | pasaje leído en el original | ✅ |
| Profundizar | Borrado por filas: sin sesgo bajo MCAR; el sesgo crece con la diferencia y la proporción | vanbuuren §1.3.1 | pasaje leído en el original | ✅ |
| Profundizar | Tickets abiertos, «o sea los más largos» | sin cita | no verificado | ❌ hallazgo 2 |
| e-media-con-faltantes-lentos | Media real 84 | cuenta propia | recalculado | ✅ |
| e-orden-flujo-limpieza | Orden único | criterio del enunciado | resuelto y probados otros órdenes | ❌ hallazgo 1 |
| q-cero-por-faltante | Faltante guardado como 0 | emc-ds §3.2.2 | no verificado (libro no disponible; la cuenta 45/30 sí) | ⚠️ hallazgo 3 |
| q-valla-que-marca | Vallas 1,5 IQR | nist-eda §1.3.3.7 | fragmento buscado | ✅ |
| q-media-o-mediana-error-unidad | La mediana resiste extremos | nist-ubicacion §1.3.5.1 | pasaje leído en el original | ✅ |
| q-mnar-reconocer | MNAR | vanbuuren §1.2 | pasaje leído en el original | ✅ |
| q-mismo-id-distinto-valor | `drop_duplicates` compara todas las columnas | pandas-docs | pasaje leído en el original | ✅ |

## Cálculos y respuestas

180·60 + 20·300 = 16800; /200 = 84 (errores comunes 60 y 180 correctos). Vallas 5 y 45. Media 74 → 38,6; mediana 50 → 45.

## Hallazgos abiertos

1. **[grave]** `e-orden-flujo-limpieza`: el enunciado no fija el orden entre «Decidir qué hacer con los faltantes» y «Calcular las vallas». Solo dice que las unidades van antes de ambos y que los extremos se revisan al final. Con esos dos pasos invertidos la respuesta también cumple el criterio (`quantile` de pandas saltea los vacíos) y se marcaría mal. Arreglo: agregar al criterio que los faltantes se deciden antes de las vallas.
2. **[medio]** Profundizar, viñeta MNAR: «los tickets sin minutos son los que siguen abiertos, o sea los más largos». Que un ticket siga abierto no implica que sea largo (puede haber entrado hace cinco minutos). Además, si hay una columna de estado, es un dato censurado y no el ejemplo limpio de MNAR (esto último es de mi oficio). Arreglo: «los que quedan sin minutos son sobre todo los que se estiran y siguen abiertos», como supuesto del ejemplo.
3. **[sin verificar]** `q-cero-por-faltante` (emc-ds §3.2.2, pp. 85-86): no llegué al original. El informe de v1 (`docs/modulos/v1/verificacion/limpieza-y-eda.md`, fila 11) registra ese pasaje leído en un PDF local que no encontré; se cierra pasándome la ruta del PDF o con la confirmación de quien lo tenga.

Estado al cierre de la ronda 1: OBSERVADO · 3 abiertos

## Cierre de ronda 2

Solo lo cambiado en `fbe60ee`. Sin builds ni Playwright.

- Hallazgo 1, cerrado: los faltantes y las vallas quedaron en un solo paso. Revisados los cuatro pares vecinos: cada uno lo fija el criterio; hay un solo orden. El paso nuevo tiene 77 caracteres.
- Hallazgo 2, cerrado: la viñeta MNAR ahora lo presenta como supuesto y ya no dice «o sea los más largos».
- Hallazgo 3, cerrado: `q-cero-por-faltante` cita R4DS §18.2.2 *Fixed values* (pasaje leído en el original): un valor concreto puede representar un faltante, y el 0 es el caso más común de valor fijo. La cuenta 45/30 es propia y da.
- Fuente nueva `r4ds-faltantes`: autores, sección y URL correctos.

Estado del tema: APROBADO · 0 abiertos
