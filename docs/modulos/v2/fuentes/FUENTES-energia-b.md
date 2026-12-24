# FUENTES · Energía (letra b: temas 4, 5 y 6)
- Escritor: v2-energia-b · Fecha: 2026-12-24

## trifasica-y-factor-de-potencia
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta |
|---|---|---|---|---|
| 1 | Tres tensiones a 120°; razones de usar trifásica (conductor y potencia constante) | Intuición; Formal "Tres fases"; t-desfase-fases | mit-6061-polifasica | §1 y §3 |
| 2 | Potencia instantánea total constante | Formal; t-potencia-constante | mit-6061-polifasica | §3, ec. 19 |
| 3 | Neutro en cero si las cargas son iguales; con desbalance se corre el punto estrella sin neutro | Formal; t-neutro-equilibrado; q-neutro-cero; e-neutro-desbalanceado | mit-6061-polifasica | §3, ec. 20 y párrafo sobre tierra |
| 4 | Estrella y triángulo | Formal | mit-6061-polifasica | §4 |
| 5 | √3 en línea/fase y corriente en triángulo | Formula; tarjetas; q-tension-linea-380 | fiore-ac | pp. 341-346 |
| 6 | Analogía de la bicicleta | Intuición | fiore-ac | p. 338 |
| 7 | S, P, Q, fp = cos φ, atrasado y adelantado | Formula; t-unidades-potencias; q-var | fiore-ac | pp. 273-274 |
| 8 | Capacitor compensa la reactiva y baja la corriente | Formal "taller"; e-capacitor-banco; q-capacitor-casa; q-fp-bajo-corriente | fiore-ac | pp. 279 y 354-355 |
| 9 | fp = distorsión × desplazamiento; 1/√(1+THD²); el capacitor no corrige distorsión | Formal "armónicos"; t-fp-distorsion; q-armonicos-fp | mit-6334-fp | ecs. 3.8-3.15 y sección de compensación |
| 10 | Referencia 0,85 → 0,95; -10 % corriente, -20 % pérdidas; resistencias de descarga | Formal "norma" | enre-85-2024 | considerandos y Anexo II |
| 11 | 60 días (T1/T2), suspensión < 0,60, T3 tg φ > 0,33 | Formal; t-recargo-tg | enre-628-2024 | Anexo I (texto actualizado) |
| 12 | Excepción T1 residencial monofásico; reactores antirresonantes en edificios con THDV ≥ 7 % | Formal; Ojo | enre-628-2024 | considerandos y art. 4 |
| 13 | 10 % del recargo en la franja 0,85-0,95 | Formal | enre-76-2025 | arts. 2 y 3 |

Números ilustrativos: el taller de Villa Ballester, los 15 kW y 0,75, las corrientes y capacidades (recalculados con script).
Sin verificar y por eso no publicado: porcentaje vigente del recargo a diciembre de 2026 (hubo cambios posteriores a 2025 que no pude leer completos; el texto pide mirar la norma vigente).

## Pedidos al director
- `electronica/alterna-y-rlc` es prerrequisito y solo existe en la rama `contenido/electronica`.
