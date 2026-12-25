# Verificación: Transformadores, motores y generadores

- **Tema:** `energia/transformadores-motores-generadores`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO

**Método.** PDF (MIT 6.061, Fiore, DOE): guardados por WebFetch y leídos con `pdftotext` en los pasajes anotados. OpenStax: citas cortas de WebFetch. Números recalculados con script. Sin build ni pantalla. Texto copiado: sin comparación sistemática.

## Afirmaciones revisadas
| # | Afirmación | Fuente / ubicación | Lectura | Res. | Nota |
|---|---|---|---|---|---|
| 1 | V2/V1 = N2/N1, potencia conservada, 1 % de pérdidas, alta tensión | openstax-up2 §15.6 | fragmento | ✅ | 11 V, 50 vueltas, 0,1 A ✓ |
| 2 | Inducción solo con flujo que cambia | §13.1 | fragmento | ✅ | |
| 3 | Fcem ∝ velocidad; 48 V, 0,4 Ω, 120 A y 20 A | §13.6 | fragmento; script | ✅ | |
| 4 | Parásitas, chapas, acero al silicio, histéresis | mit "cap. 6, §6.3 y §7" | pasaje leído | ❌ | Contenido ✓, capítulo mal. H1 |
| 5 | Conmutador, BLDC | cap. 11 y 12 | pasaje leído (intro) | ✅ | "Las escobillas se gastan": no lo busqué con éxito; correcto de oficio |
| 6 | Inducción: campo giratorio, muy usado; slip ec. 33-34 | cap. 10 | pasaje leído | ✅ | |
| 7 | Deslizamiento negativo = generador | cap. 10, §2 | pasaje leído | ❌ | Está en §3. H1 |
| 8 | Sincrónica / turbogeneradores | cap. 9 | pasaje leído (fragmentos) | ✅ | H5 |
| 9 | 4,44·f·N·B·A | derivación propia | rehecha | ✅ | 2π/√2 = 4,443. Dice senoidal, B máxima y valor eficaz ✓. H4 |
| 10 | 53 mV y 4 100 vueltas; 4,4 V y 50 vueltas | supuestos | script | ✅ | |
| 11 | 100 kHz o más | fiore-semi cap. 15 | pasaje leído | ⚠️ | H2 |
| 12 | 6 a 8 veces al arrancar | doe, Soft-Starting | pasaje leído | ✅ | |
| 13 | Ejercicios (50; 41,3 W; 8 A; ordenar; emparejar; batería) y 6 trivias | — | resueltos, script | ✅ | Ver H5. La trivia de 1500 rpm es n = 60f/p; no busqué la fórmula en la fuente |
| 14 | SimRedElectrica transporte | CONTRATO-V2 §9 | contrato + script | ✅ | 13,2 kV no viable; 5,74 y 0,40 MW. Ver en pantalla |
| 15 | SimTransitorio rl | CONTRATO-V2 §9 | contrato | ❌ | H3 |
| 16 | Aviso de cargadores | sin cita | oficio | — | Correcto y suficiente para un tema que no propone abrir nada |

**Pendiente de integrar:** prerrequisito `electronica/alterna-y-rlc`.

## Hallazgos abiertos
**H1 (medio): ubicaciones erradas en MIT 6.061.** (a) Parásitas/láminas (§6.3) e histéresis/pérdidas en hierro (§7) están en las *Class Notes Chapter 8* ("Electromagnetic Forces and Loss Mechanisms"); el cap. 6 es "Magnetic Circuit Analog". Corregir en la cita, en `ubicacion` del frontmatter y en FUENTES. (b) Slip negativo/generador es cap. 10 §3 ("Operation: Energy Balance"), no §2. El frontmatter además omite el cap. 9.

**H2 (medio): la cita de 100 kHz no respalda lo que dice la frase.** El pasaje habla de reguladores elevadores (step-up) y de inductor y capacitor ("100 kHz and up are common"), no de cargadores ni transformadores. Corrección: decir eso y marcar la extensión al transformador como deducción de la fórmula.

**H3 (medio): la consigna del simulador no se puede hacer.** Pide "Bajá la resistencia a 1 Ω" y el simulador ya arranca con `resistencia={1}` (mínimo del control: 1). Corrección: `resistencia={10}`.

**H4 (menor):** "menos vueltas por sección" no se entiende: es menor producto N·A. El ejemplo a 100 kHz usa la fórmula senoidal justo después de decir que solo vale para senoidal, y un cargador conmutado no lo es; aclarar "solo orden de magnitud". El caso tampoco dice que el cargador primero rectifica los 220 V y después conmuta, sin lo cual no se entiende de dónde salen los 100 kHz.

**H5 (menor):** "es y es la máquina" (dedazo). En `e-parejas-maquinas`, un BLDC también gira a la velocidad del campo: el par de "Sincrónica" es ambiguo para quien lo sepa.

**H6 (menor, "lo armo de verdad"):** quien pruebe con una pila y un transformador puede recibir un pico de alta tensión al desconectar (sobre todo alimentando el bobinado de baja). El tema y `e-bateria-transformador` solo hablan del régimen; sumar "no lo pruebes". De oficio.

**H7 (menor):** `p-motor-planilla` pide la potencia máxima en el eje y el tema no da P = E·I.

**Estado del tema: OBSERVADO · 7 abiertos**

## Cierre de ronda 2 (2026-12-24, `git show aa174fe`)

Solo lo cambiado. OpenStax §9.5: cita corta de WebFetch. SimTransitorio: leído, sin ejecutarlo, en los archivos **sin commitear** del worktree `app-d` (en la rama `app/d` commiteada todavía es un esqueleto).

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO | cap. 8 §6.3 y §7; cap. 10 §3; el frontmatter suma el cap. 9 |
| H2 | CERRADO | La frase habla de elevadores, inductor y capacitor, y rotula la deducción para el transformador |
| H3 | CERRADO | El control es logarítmico de 1 Ω a 10 kΩ y llega a 1 Ω. Arranca en 10 Ω: 1,2 A y τ = 10 ms; en 1 Ω: 12 A y τ = 100 ms. El cursor inicial (1 τ) muestra 63,2 % y deja la curva punteada de arranque. Ver en pantalla al integrar |
| H4 | CERRADO | Producto N·A, rectificación previa y "solo como orden de magnitud" |
| H5 | CERRADO | Sin dedazo. `emparejar`: cada uno de los cuatro pares admite una sola respuesta y el distractor no encaja en ninguno |
| H6 | CERRADO | "No lo pruebes"; el pico es deducción de Faraday, rotulada en FUENTES |
| H7 | CERRADO | P = E·I, a partir de P = IV (§9.5) |

Hallazgos nuevos: ninguno.

**Estado del tema: APROBADO · 0 abiertos**
