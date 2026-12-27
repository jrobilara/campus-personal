# Verificación: La luz del pasillo queda prendida toda la noche

- **Problema:** `la-luz-del-pasillo`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl las páginas y PDF citados y leí los pasajes en el texto extraído. Seguí las salidas como para hacerlas en una casa argentina. Conté topes y citas colgadas o sin usar con un script (sin novedades). Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado |
|---|---|---|---|
| 1 | Temporizadores y fotocélulas ahorran apagando | DOE, iluminación | pasaje leído en el original |
| 2 | Exteriores con apagado de día, sensor y solares | DOE, iluminación exterior | pasaje leído en el original |
| 3 | 11 W y 100 W de referencia | ENRE, tabla de potencias | pasaje leído en el original |
| 4 | Matriculado; no tocar la parte metálica | ENRE | pasaje leído en el original |
| 5 | 100 W × 10 h = 1 kWh; 11 W × 10 h = 0,11 kWh | cuenta | rehecha con script, coincide |

## Hallazgos abiertos

**H1 (medio): un temporizador puede dejar a oscuras a quien se quería cuidar.** Salida 4. El caso pide que nadie se tropiece. Un temporizador de escalera apaga solo aunque haya alguien en el baño, y la vuelta queda a oscuras. `cuesta` solo nombra el defecto del sensor. Corrección: "Plata y mano de obra. Un temporizador corta aunque alguien siga en el baño y lo deja a oscuras a la vuelta: conviene que se pueda volver a prender desde los dos extremos o sumar una luz de noche. Un sensor mal ubicado…"

**H2 (menor): banco para subirse.** `seguridad[1]`. De oficio: un banco es la forma común de caerse al cambiar una lámpara. Corrección: "usá una escalera firme (no una silla ni un banco), con otra persona cerca".

**H3 (menor): el tema de transistores no tiene relación con ninguna salida.** `temas`. Nada del problema trata un transistor como llave. Corrección: dejar solo `electronica/sensores-e-iot`.


## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `cff0336`. Releí el YAML entero y conté topes y citas colgadas o sin usar con un script (sin novedades).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 temporizador a oscuras | resuelto | `cuesta` de la salida 4 lo dice y propone cómo evitarlo. |
| H2 banco | resuelto | Pide escalera firme, no silla ni banco. |
| H3 tema de transistores | resuelto | Queda solo `sensores-e-iot`. |

Estado: APROBADO · 0 abiertos
