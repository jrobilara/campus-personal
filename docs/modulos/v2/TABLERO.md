# Tablero del director · v2 (se actualiza; si git dice otra cosa, manda git)

> Para retomar sin releer la charla. Estado al 2026-12-24 19:30.

## Reglas en uso
Encargos: `diseno/ENCARGO-ESCRITOR.md`, `ENCARGO-VERIFICADOR.md`, `BRIEF-CONSTRUCTORES-V2.md` (reglas del director al final). Ajustes al contrato: final de `CONTRATO-V2.md`. Pesados con `flock /tmp/campus-pesado.lock`. Corrige el autor, re-verifica el mismo verificador; lo mínimo y exacto lo cierra el director. Ritmo: 6 a 8 agentes, mirando el cupo de 5 horas.

## Main
Base (paquete A) publicada: push de `e5eb2f2`, con PUBLICABLE del revisor Opus de la migración. Mirar que el deploy haya quedado en verde.

## En marcha (id del subagente, para seguirlo con SendMessage)
| Qué | Rama | Agente | Sigue |
|---|---|---|---|
| B: /desafio/, trivia, progreso + 3 hallazgos menores de la migración | app/b | ver agentes | merge a main |
| C: /proyectos/, /materias/, portada, menú | app/c | ver agentes | merge a main |
| D: SimCircuito, Transitorio, Alterna, Semiconductor, Logica | app/d | a5ce1a1c81edbfb9f | merge a main |
| E: SimMuestreo, Bits, RedElectrica, Algoritmo, Memoria | app/e | abb0d93e1499f0cfd | merge a main |
| Validación Opus de electrónica | contenido/electronica | a3304f3cee0030b9d | arreglos y build |
| Refuerzo servidores y soporte, escribiendo (letra c) | contenido/refuerzo | a9ca822809f20930e | verificador nuevo |
| Refuerzo datos y arquitecturas, verificando | contenido/refuerzo | autor a1303a7a3e97e838f | corregir |
| Energía 1-3 y 4-6, escribiendo | contenido/energia | aff5ca541081610b2 · ac63927836c44402c | verificadores nuevos |

## Aprobados
Electrónica 1 a 13 por contraste (falta la validación Opus y verlos en pantalla con los simuladores). Refuerzo de matemática y probabilidad (8).

## Falta lanzar, en este orden
1. (hecho) 2. (en marcha) 3. Paquete F (simuladores 11-15) y SimSenal/SimControl (`PLAN-spec2.md` d). 4. Proyectos de electrónica. 5. Validación Opus de electrónica (sí o sí 10 a 13), build con `CAMPUS_BORRADOR`, mirar en pantalla, publicar tramo 1. 6. Energía 7-9, informática, redes, IA. 7. Tramos 3, 4 y 5 (`SPEC-2.md`, sellarlo antes).

## Trampas de esta sesión
- El archivo `ENCARGO-ESCRITOR.md` suelto en `contenido-electronica` se borra antes de mergear main ahí.
- `cwd` de la sesión: el worktree de electrónica; para lo demás, `git -C <ruta>`.
- Relojito: cron horario con el parte al dueño.
