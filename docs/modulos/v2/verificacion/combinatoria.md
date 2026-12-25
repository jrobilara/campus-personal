# Verificación F4: Combinatoria: contar sin enumerar

- **Tema:** `probabilidad-estadistica/combinatoria` (1dcc6f1)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** MCS (rev. 2015) y MIT 18.05 Class 1: PDF pasado a texto, pasajes leídos (§14.2, §14.4–§14.10 y §16.4; §2.3 y §2.4). NIST: página del Appendix A (fragmentos literales) y ficha de CSRC. Script con `itertools`: listados 16/12/6/10, 336, 720, las comisiones (121), divisibles (467), helados (21 y 120), claves (512), 56, CASAS (30), ANA (3), medias (4), las 2 598 960 manos (un par: 1 098 240) y Pascal hasta n = 29. Simulación del cumpleaños con 20 y 200 semillas × 10 000. No hubo builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Reglas de suma, producto, subconjuntos, contraseñas | mcs | §14.2, §14.2.2, §14.2.4 | ✅ pasaje leído | |
| 2 | 3 × 4 = 12; producto con opciones dependientes; unión de dos | mit1805 | §2.3 | ✅ pasaje leído | Redacción propia confusa: H1 |
| 3 | Permutaciones y k entre n | mit1805 | §2.4.1, §2.4.3 | ✅ pasaje leído | |
| 4 | División y binomial | mcs | §14.4, §14.5.1 | ✅ pasaje leído | |
| 5 | Donas | mcs | §14.5.3 | ❌ pasaje leído | No existe esa sección. H2 |
| 6 | Letras repetidas | mcs | §14.6.2 | ✅ pasaje leído | |
| 7 | Palomar generalizado | mcs | §14.8 | ✅ pasaje leído | |
| 8 | Inclusión-exclusión de tres | mcs | §14.9 | ✅ pasaje leído | |
| 9 | Pascal y contar de dos maneras | mcs | §14.10, §14.10.1 | ✅ pasaje leído | |
| 10 | Póker (problema) | mcs | §14.7 | ✅ pasaje leído | El método; "un par" es cuenta propia y da |
| 11 | Supuestos del cumpleaños, hash, √d | mcs | §16.4 | ✅ pasaje leído | El libro usa √(2d) para 63 %; el orden de magnitud vale |
| 12 | Largo y listas de bloqueo antes que símbolos | nist-63b | Appendix A | ✅ fragmentos | SP 800-63B-4 (julio de 2025), vigente según CSRC |

**Números (dan):** 0,3125; 0,507297 y 0,492703; 253; 302 claves para 16 bits (raíz 256); con 32 bits, 77 163 da 0,4999999 y 77 164 da 0,5000089; 62⁸, 26¹² y el cociente 437; 189 de 200 semillas sobre 0,5 (18 de 20). Cada ejercicio, error común, tarjeta y trivia da; no encontré una segunda opción defendible ni parejas alternativas. En todos queda claro si importa el orden y si hay repetición. Simuladores: n = 40 se alcanza y las consignas se contestan.

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos

**H1 (medio): la condición del producto se lee al revés.** "mientras la cantidad de opciones no cambie" seguido de 8 · 7 · 6, donde cambia en cada paso.
- Actual: "El producto sigue valiendo si lo que queda para elegir depende de lo anterior, mientras la **cantidad** de opciones no cambie<Cita .../>: en un podio de 8 corredores hay $8 \cdot 7 \cdot 6$."
- Nuevo: "El producto sigue valiendo aunque **cuáles** opciones quedan dependa de lo que elegiste antes, siempre que **cuántas** quedan no dependa de eso<Cita .../>: en un podio de 8 corredores hay $8 \cdot 7 \cdot 6$, porque sea quien sea el oro quedan 7 para la plata."

**H2 (medio): §14.5.3 no existe.** Es el corolario 14.5.3, dentro de §14.5.2. `loc="§14.5.3"` → `loc="§14.5.2, corolario 14.5.3"`.

**H3 (medio): `e-orden-complemento` delata el orden** ("ese contrario", "la probabilidad del contrario").
- Nuevos `pasos`:
  - "Plantear el suceso contrario: nadie comparte cumpleaños."
  - "Contar las listas de 23 días sin repetidos y dividir por 365^23."
  - "Calcular cuánto le falta a la fracción para llegar a 1."
  - "Comparar con 0,5 para decidir si la apuesta conviene."

**H4 (menor): `q-simetria` cita §14.5;** la igualdad C(n,k) = C(n,n−k) está en el comienzo de §14.10. `ubicacion: §14.5` → `§14.10`.

**H5 (menor): el id `p-hash-32` pide 16 bits.** Renombrar a `p-hash-16` antes de publicar (después no se puede).

**H6 (menor): la consigna de crecimiento regala la respuesta.** "¿Cuál se multiplicó por cuatro y cuál por un millón?" → "¿Por cuánto se multiplicó cada una?".

## Cierre de ronda 2 (2026-12-25, sobre 795976a y 0d98dbc)

Revisado el diff y parseado el YAML (sin campos cortados). Sin builds.

- **H1 cerrado:** la condición del producto quedó bien dicha y concuerda con §2.3.2.
- **H2, H4, H5, H6 cerrados:** ubicaciones §14.5.2 (corolario 14.5.3) y §14.10, id `p-hash-16`, consigna sin respuesta.
- **H3 cerrado:** `e-orden-complemento` quedó en tres pasos; ningún par vecino se puede intercambiar y no hay conectores que señalen al anterior. La explicación entre comillas se lee completa.

**Estado del tema: APROBADO · 0 abiertos**
