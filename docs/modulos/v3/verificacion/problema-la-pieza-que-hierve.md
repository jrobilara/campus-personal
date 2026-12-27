# Verificación: A la tarde tu pieza se vuelve insoportable

- **Problema:** `la-pieza-que-hierve`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Leí el texto bajado de la OMS, de la guía del DOE (pasajes de sombra, ventanas y ventiladores) y del Ministerio de Salud (olas de calor y glosario de golpe de calor). La CDC dio 403 a curl: la leí por WebFetch, con citas literales. Con un script: 90 °F = 32,2 °C y 104 °F = 40 °C. El problema no afirma ninguna orientación de la ventana ni copia las del hemisferio norte.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Cortinas cerradas al sol y toldos reducen el calor | DOE | Warm Weather Window Tips | pasaje leído en el original | "close draperies on windows receiving direct sunlight" |
| 2 | Ventilar de noche, cerrar de día si afuera hace más calor | OMS | Keep your home cool | pasaje leído en el original |  |
| 3 | El ventilador refresca personas, no el aire | DOE | Fans | pasaje leído en el original | "wind chill effect"; apagarlo al salir |
| 4 | No usar ventilador sobre 32 °C adentro | CDC | fans | fragmento buscado | "only if indoor temperatures are less than 90°F" |
| 5 | La OMS pone el límite en 40 °C | OMS (citada solo la CDC) | fans | pasaje leído en el original | Ver H4 |
| 6 | Señales de alarma | Salud AR | olas de calor | pasaje leído en el original | Están bajo "Con los más chicos" (H1) |
| 7 | Sombra por fuera | DOE | awnings | pasaje leído en el original | No se comparan cifras con la de adentro |
| 8 | Ventilador sacando aire de noche con otra abertura | CDC (citada) | — | no verificado | No está en lo que la CDC dice de ventiladores (H3) |

## Hallazgos abiertos

**H1 (grave): las señales de alarma omiten las del golpe de calor y la respuesta no alcanza.** `datos[4]` y `seguridad[2]`. Faltan confusión o conducta rara, desmayo y convulsiones, y la indicación "salí del calor, tomá agua y pedí atención médica" no dice enfriar ni llamar ya; a alguien confundido o inconsciente no se le puede dar de beber. Además la lista citada está en el apartado de los chicos. El glosario del Ministerio (https://www.argentina.gob.ar/salud/glosario/golpedecalor) dice: "Alteración del estado mental… confusión o pérdida de conocimiento", "Convulsiones", "Llamar inmediatamente a un servicio de emergencia", "enfriarlo rápidamente mojando con agua fría", "Darle de beber agua, si está consciente" (página sobre niños y jóvenes; la CDC/NIOSH da lo mismo para adultos en el trabajo). Corrección de `seguridad[2]`: "Sed intensa, mareos, náuseas o dolor de cabeza: salí del calor, tomá agua y refrescate; si no pasa, consultá. Confusión, hablar raro, desmayo, convulsiones o 39 °C o más es un golpe de calor, una emergencia: llamá ya al 107 o al 911, llevá a la persona a un lugar fresco, sacale ropa y mojale el cuerpo con agua; agua para tomar solo si está consciente." Sumar esa página a `fuentes` y alinear `datos[4]`. Los números 107 y 911 son de oficio: no están en la página.

**H2 (medio): la salida del ventilador no dice su límite y suaviza el daño.** Salida 4. "Con calor extremo no protege" se queda corto: la CDC dice que sobre 32 °C "a fan can increase body temperature" y la OMS que sobre 40 °C "will heat the body"; el detalle manda apuntárselo a uno en una pieza donde "no se puede estar". Corrección de `cuesta`: "No baja la temperatura. Con más de 32 °C adentro (CDC; la OMS dice 40) puede calentarte más: no te lo apuntes, salí a un lugar fresco."

**H3 (medio): cita que no respalda la ventilación nocturna con ventilador.** Salida 4, `fuente: cdc-calor`. Lo que la CDC dice de ventiladores es el límite de temperatura, no sacar aire por la ventana. Corrección: dejar la fuente para el límite y decir en `detalle` "(esto último no sale de la fuente)", o citar una que lo diga.

**H4 (menor): el límite de la OMS se atribuye a una fuente que es la CDC.** `datos[3]`, `fuente: cdc-calor` para dos organismos. Corrección: partirlo en dos datos, o dejar solo la CDC en este y la OMS en la salida con `oms-calor`.

**H5 (medio): el otro caso: rotar y comprimir no libera disco para siempre.** `otroCaso.detalle`. Si no se borra ni se archiva lo viejo, los registros comprimidos también llenan el disco; y bajar el detalle puede perder lo que hace falta para investigar una falla. Corrección: "…se baja el nivel de detalle de lo que sobra (el toldo), sin perder errores ni auditoría, y se programa rotar, comprimir y borrar o archivar lo viejo en horas de poco uso (la ventilación nocturna)."

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `4a32ae7` (HEAD `aa060c5`). Releí el problema entero. Abrí con curl MedlinePlus, el glosario de golpe de calor y la página de emergencias (911 central nacional; 107 SAME en CABA y localidades de la provincia de Buenos Aires). La CDC sigue como en la primera vuelta (fragmento). Topes del contrato contados con un script.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 golpe de calor | resuelto | Están confusión, habla, desmayo, convulsiones y temperatura, y el orden es llamar, lugar fresco, sacar ropa, mojar. MedlinePlus lo respalda para adultos. Quedan H6 y H7, de la redacción nueva. |
| H2 límite del ventilador | resuelto | 32 °C en dato, detalle y `cuesta`; 40 aparte. |
| H3 ventilación nocturna | resuelto | Marcada como idea práctica y con la condición de que afuera esté más fresco. |
| H4 OMS atribuida a CDC | resuelto | Dos datos, cada uno con su fuente. |
| H5 registros | resuelto | Suma borrar o archivar, y cuida errores y auditoría. |

### Hallazgos nuevos, abiertos

**H6 (medio): dos reglas distintas para dar agua.** `datos[4]` dice "solo si la persona está consciente"; `seguridad[2]` dice no dar de beber si está confundida, inconsciente o vomitando. Una persona confundida está consciente: según el dato se le da agua. Corrección en `datos[4]`: "Agua para tomar, solo si está consciente, lúcida y sin vomitar."

**H7 (menor): falta lo que no hay que dar.** `seguridad[2]`. MedlinePlus ("No se debe") y el glosario del Ministerio dicen no dar remedios para la fiebre (aspirina, paracetamol), un reflejo común ante 39 °C. No lo pedí en la primera vuelta. Corrección: sumar "No le des remedios para la fiebre, y quedate con la persona hasta que llegue la ayuda." (quedarse es de oficio).

## Tercera vuelta

**Fecha:** 2026-12-27, sobre el commit `0911cf7`. Leí su diff contra el resto del problema; no reabrí fuentes (uso los pasajes leídos antes).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H6 agua | resuelto | `datos[4]` y `seguridad[2]` dicen la misma regla. |
| H7 remedios para la fiebre | resuelto | Sumado, con quedarse hasta que llegue la ayuda; MedlinePlus y el glosario respaldan lo de los remedios. |

"Lúcida y sin vomitar" es un cuidado más estricto que la fuente de `datos[4]`, que dice "consciente" (lo de vomitar está en MedlinePlus). No lo cuento como hallazgo.

Estado: APROBADO · 0 abiertos
