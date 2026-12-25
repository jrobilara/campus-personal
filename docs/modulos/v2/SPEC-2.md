# SPEC: electrónica como carrera — campus-personal v2
Amplía la v2 con las materias de Ingeniería Electrónica y las correlativas nuevas de Informática.
- Estado: COMPLETO 2026-12-25
- Fecha: 2026-12-24
- Sello del Arquitecto: `arquitecto: 2026-12-25 · kit 3.2.0 · chequeos: tamaño ✅ · entorno ✅ · tope ✅ · hash 193794ac0f88`

## Pedido original, textual
> (El dueño adjuntó dos PDF, sin texto: el plan de Ingeniería Electrónica y el plan 2023 de Ingeniería Informática con las correlativas nuevas. Antes había pedido temas "directamente linkeados a las asignaturas que tengo que cursar en un futuro" y "que profundices en electrónica".)

## Contexto del código
- Lo de `SPEC.md`. El contrato admite solo dos carreras y códigos de 4 dígitos (`CONTRATO-V2.md`). Los planes están en `diseno/PLANES-ADJUNTOS.md`.

## AGREGA
- **Área Señales, control y comunicaciones** (`senales-control`, 6 temas): señales y sistemas · Fourier y Laplace · filtros y procesamiento digital · control realimentado y PID · modulación y comunicaciones · líneas de transmisión y antenas.
- **4 temas en Electrónica**: física de los semiconductores · amplificar con transistores · electrónica de potencia (conmutadas e inversores) · lógica programable (FPGA).
- **1 tema en Matemática y física**: química para electrónica (enlaces, pilas, corrosión).
- **2 simuladores**: `SimSenal` y `SimControl`.
- **≥3 proyectos** del área nueva, uno por magnitud, en baja tensión.
- **Carrera Ingeniería Electrónica** en `/materias/`, "solo por nombre", y las correlativas en las dos ingenierías.

## MODIFICA
- `carrera` suma `ing-electronica`; los códigos admiten `E01` a `E37`.
- Los totales de `SPEC.md` pasan a ≥14 áreas y ≥110 temas.

## NO SE TOCA
- Todo lo de `SPEC.md`, "NO SE TOCA".

## FUERA de alcance
- Contenidos por cátedra: el plan no los trae. Inglés, Sistemas de Representación y Proyecto Final no llevan tema.

## Criterios de aceptación
1. `/materias/` DEBE mostrar las materias de Ingeniería Electrónica con sus temas y el rótulo "solo por nombre", y las correlativas de Informática según el PDF.
2. La portada publicada DEBE listar el área nueva con 6 temas, y Electrónica DEBE tener 17.
3. Los 11 temas DEBEN cumplir los criterios 2 y 3 de `SPEC.md`, y estar en ≥1 proyecto.
4. El chequeo completo DEBE quedar en verde.

## Ejecución
Tamaño: módulo solo
- Sesiones: la misma que `SPEC.md`; es el tramo 5.
- Para abrir: `inicio — ejecutá docs/modulos/v2/SPEC-2.md (está READY)`.
- Cómo se prueba: ver "Entorno de prueba".

## Entorno de prueba
- El de `SPEC.md`: `npm run dev`; chequeo base `npm run build`. Datos semilla: el contenido del repo. Reset: perfil limpio.

## Supuestos
- [MEDIO] Trajiste el plan de Electrónica como guía para profundizar, no como una carrera que curses.
- [BAJO] [SIN CONTRASTAR] La ordenanza 1077 parece ser de la UTN; el PDF no lo dice y puede haber un plan más nuevo.

## Riesgos y decisiones ⚠️
- ⚠️ Se vincula solo por nombre: consecuencia, no se promete cubrir lo que pide cada cátedra.

### Alternativas evaluadas y descartadas
- Meter todo en el área Electrónica: descartado, quedaría de 23 temas y difícil de recorrer.
