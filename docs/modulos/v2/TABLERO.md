# Tablero del director · v2 (se actualiza; si git dice otra cosa, manda git)

> Para retomar sin releer la charla. Estado al 2026-12-24 19:30.

## Reglas en uso
Encargos: `diseno/ENCARGO-ESCRITOR.md`, `ENCARGO-VERIFICADOR.md`, `BRIEF-CONSTRUCTORES-V2.md` (reglas del director al final). Ajustes al contrato: final de `CONTRATO-V2.md`. Pesados con `flock /tmp/campus-pesado.lock`. Corrige el autor, re-verifica el mismo verificador; lo mínimo y exacto lo cierra el director. Ritmo: 6 a 8 agentes, mirando el cupo de 5 horas.

## Main (sin push desde `e21d4c3`)
Paquete A hecho y en verde (`f743f5b`). No se publica hasta el PUBLICABLE del revisor Opus de la migración.

## En marcha (id del subagente, para seguirlo con SendMessage)
| Qué | Rama | Agente | Sigue |
|---|---|---|---|
| Revisión de la migración (Opus) | main | a1ff4a0aeeaf0e065 | si PUBLICABLE, push |
| D: SimCircuito, Transitorio, Alterna, Semiconductor, Logica | app/d | a5ce1a1c81edbfb9f | merge a main |
| E: SimMuestreo, Bits, RedElectrica, Algoritmo, Memoria | app/e | abb0d93e1499f0cfd | merge a main |
| Electrónica 10-13, corrigiendo | contenido/electronica | autor a1f1f57f51cd09e78 | re-verifica a3e4bb58aac6c8333 |
| Refuerzo matemática y probabilidad, ronda 2 | contenido/refuerzo | verif. a4bd4ce1dc5a63230 (autor ab4d3c54f31cf424f) | cerrar |
| Refuerzo datos y arquitecturas, escribiendo | contenido/refuerzo | a1303a7a3e97e838f | verificador nuevo |
| Energía 1-3 y 4-6, escribiendo | contenido/energia | aff5ca541081610b2 · ac63927836c44402c | verificadores nuevos |

## Aprobados
Electrónica 1 a 9 (falta verlos en pantalla con los simuladores).

## Falta lanzar, en este orden
1. Refuerzo servidores y soporte. 2. Paquetes B (`/desafio/`) y C (`/proyectos/`, `/materias/`), al publicarse A. 3. Paquete F (simuladores 11-15) y SimSenal/SimControl (`PLAN-spec2.md` d). 4. Proyectos de electrónica. 5. Validación Opus de electrónica (sí o sí 10 a 13), build con `CAMPUS_BORRADOR`, mirar en pantalla, publicar tramo 1. 6. Energía 7-9, informática, redes, IA. 7. Tramos 3, 4 y 5 (`SPEC-2.md`, sellarlo antes).

## Trampas de esta sesión
- El archivo `ENCARGO-ESCRITOR.md` suelto en `contenido-electronica` se borra antes de mergear main ahí.
- `cwd` de la sesión: el worktree de electrónica; para lo demás, `git -C <ruta>`.
- Relojito: cron horario con el parte al dueño.
