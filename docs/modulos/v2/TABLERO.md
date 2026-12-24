# Tablero del director · v2 (se actualiza; si git dice otra cosa, manda git)

> Para retomar sin releer la charla. Estado al 2026-12-24 19:30.

## Reglas en uso
Encargos: `diseno/ENCARGO-ESCRITOR.md`, `ENCARGO-VERIFICADOR.md`, `BRIEF-CONSTRUCTORES-V2.md` (reglas del director al final). Ajustes al contrato: final de `CONTRATO-V2.md`. Pesados con `flock /tmp/campus-pesado.lock`. Corrige el autor, re-verifica el mismo verificador; lo mínimo y exacto lo cierra el director. Ritmo: 6 a 8 agentes, mirando el cupo de 5 horas.

## Main
Base (paquete A) publicada: push de `e5eb2f2`, con PUBLICABLE del revisor Opus de la migración. Mirar que el deploy haya quedado en verde.

## En marcha (id del subagente, para seguirlo con SendMessage)
| Qué | Rama | Agente | Sigue |
|---|---|---|---|
| B: /desafio/, progreso + 3 hallazgos de la migración | app/b | a4cf7173cccc481f2 | merge a main |
| C: /proyectos/, /materias/, portada, menú | app/c | ac8e5a909cdd52f85 | merge a main |
| D: SimCircuito, Transitorio, Alterna, Semiconductor, Logica | app/d | a5ce1a1c81edbfb9f | merge a main |
| E: SimMuestreo, Bits, RedElectrica, Algoritmo, Memoria | app/e | abb0d93e1499f0cfd | merge a main |
| Refuerzo datos y arquitecturas, corrigiendo 6 de 8 | contenido/refuerzo | autor a1303a7a3e97e838f | re-verifica a61eabfddfdced169 |
| Refuerzo servidores y soporte, verificando | contenido/refuerzo | autor a9ca822809f20930e | corregir (ojo: posible error de v1 en prioridad-y-sla) |
| Energía 1-3, verificando (ae4ded08b8400f78a) | contenido/energia | autor aff5ca541081610b2 | corregir |
| Energía 4-6, verificando | contenido/energia | autor ac63927836c44402c | corregir |

## Aprobados
Electrónica: los 13, con validación Opus y sus 7 arreglos aplicados; main ya mergeado en su rama. Falta build en borrador, simuladores en pantalla y proyectos. Refuerzo: matemática y probabilidad (8), elegir-el-grafico, resiliencia-y-cap.

## Falta lanzar, en este orden
1. (hecho) 2. (en marcha) 3. Paquete F (simuladores 11-15) y SimSenal/SimControl (`PLAN-spec2.md` d). 4. Proyectos de electrónica. 5. Build con `CAMPUS_BORRADOR=electronica CAMPUS_ESTRICTO=1`, mirar en pantalla, publicar tramo 1. 6. Energía 7-9, informática, redes, IA. 7. Tramos 3, 4 y 5 (`SPEC-2.md`, sellarlo antes).

## Trampas de esta sesión
- El archivo `ENCARGO-ESCRITOR.md` suelto en `contenido-electronica` se borra antes de mergear main ahí.
- `cwd` de la sesión: el worktree de electrónica; para lo demás, `git -C <ruta>`.
- Relojito: cron horario con el parte al dueño.
