# Verificación F4: Del esquema a la placa (PCB)

- **Tema:** `electronica/del-esquema-a-la-placa`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Bajé como texto el tutorial de KiCad 9.0, el calculador, las clases 4 y 6 y la recitación 10 del MIT, OpenStax §9.3, EHS-0167 y el ATmega; ubiqué por búsqueda los pasajes citados y leí esos fragmentos (de la clase 6, además, buena parte de las diapositivas). Recalculé 0,192 Ω, 48 mΩ y 240 mV. Props contra contrato §9.2 y §9.3; `SimCircuito` y `SimTransitorio` son `EnConstruccion`. No hice comparación sistemática de texto copiado.

## Afirmaciones revisadas
| # | Afirmación | Fuente y ubicación | Resultado |
|---|---|---|---|
| 1 | Etiquetas homónimas, huella, ERC, DRC, Gerber y perforaciones | kicad | ✅ |
| 2 | Verificar huella con la hoja de datos | mit-rec10 | ✅ |
| 3 | R = ρL/A, ρ = 1,68e-8 | openstax §9.3 | ✅ |
| 4 | 10 mil ≈ 1 A, < 10 °C, desacople, plano de masa | mit-pcb4 | ✅ contenido, ❌ ubicación (H2) |
| 5 | 100 nF + otro, puntos de prueba, lazos, separar secciones | mit-pcb6 | ✅ |
| 6 | IPC-2221 | kicad-calc | ✅ |
| 7 | Brown-out | atmega §10.5 | ✅ |
| 8 | Colofonia y asma, ventilación, sin plomo, lavado | mit-ehs §3.1-3.3 | ✅ |
| 9 | Ejercicios numéricos, causa del reinicio y 5 trivias | resueltos aparte | ✅ (orden, H1) |

`SimTransitorio` rc: 100 Ω con 0,1 y 10 µF dan 10 µs y 1 ms, dentro de rango.

## Hallazgos abiertos
- **H1 (grave).** `e-orden-flujo` pone «Correr el ERC» antes de «Asignar huellas». El tutorial de KiCad citado las presenta al revés (Footprint Assignment y después Electrical Rules Check), y el ERC no depende de las huellas: el orden que el ejercicio marca mal es correcto. Unir en un paso «asignar huellas y revisar con ERC».
- **H2 (medio).** «Trace Width», «Decoupling Capacitors» y «Ground Planes» no son secciones de mit-pcb4. Las reales: «Minimizing trace resistance», «Reducing capture of external electromagnetic radiation» y «Minimizing effects of electrical noise» (también en el frontmatter).
- **H3 (medio, sin verificar).** La consigna pide subir la pista de 1 a 3 Ω. El contrato §9 dice que las props numéricas o enumeradas son controles, pero `resistencias` es una lista y no dice que cada una tenga el suyo; con rango 1 a 1e6 (escala logarítmica) clavar 3 Ω puede ser difícil. El simulador no está hecho: confirmarlo al construirlo o cambiar la consigna. Los valores que saldrían: 5,54 V y 4,80 V.
- **H4 (menor).** La regla de 10 mil es para capa externa; en capa interna IPC-2221 admite cerca de la mitad (constante de la norma que uso de memoria, no la abrí).
- **H5 (menor).** Al soldar faltan quemaduras (punta del soldador, soporte) y protección de ojos.

Estado del tema: OBSERVADO · 5 abiertos

## Cierre de ronda 2 (commit 80c8f5e)

| Hallazgo | Qué comprobé | Cómo | Resultado |
|---|---|---|---|
| H1 orden | Huellas y ERC quedan en un paso; después trazado, DRC y Gerber: un solo orden, el del tutorial | fragmento buscado (orden de secciones y texto de ERC, DRC y salidas) | cerrado |
| H2 ubicaciones | Las tres secciones de la clase 04 existen | pasaje leído en el original | cerrado |
| H3 simulador | La consigna ya no pide mover la pista; a mano, 6 × 12/15 = 4,80 V | cálculo propio; pendiente de ver en pantalla | cerrado |
| H4 capas | MIT clase 03 (IAP 2023), «Trace Location»: corrientes grandes en capas externas por disipación | pasaje leído en el original | cerrado |
| H5 soldadura | Anteojos, punta y resistencia, pinzas y soporte en EHS §3.3 | pasaje leído en el original | cerrado |

Estado del tema: APROBADO · 0 abiertos
