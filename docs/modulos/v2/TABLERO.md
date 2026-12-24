# Tablero del director · v2 (se actualiza; si git dice otra cosa, manda git)

> Para retomar sin releer la charla. Estado al 2026-12-24 19:30.

## Reglas en uso
Encargos: `diseno/ENCARGO-ESCRITOR.md`, `ENCARGO-VERIFICADOR.md`, `BRIEF-CONSTRUCTORES-V2.md` (reglas del director al final). Ajustes al contrato: final de `CONTRATO-V2.md`. Pesados con `flock /tmp/campus-pesado.lock`. Corrige el autor, re-verifica el mismo verificador; lo mínimo y exacto lo cierra el director. Ritmo: **tope de 5 agentes a la vez** (pedido del dueño el 24/12: bajar un poco, tiene otra investigación en paralelo). Los que ya estaban corriendo terminan; no se lanza otro hasta bajar de 5.

## Main
Base (paquete A) publicada: push de `e5eb2f2`, con PUBLICABLE del revisor Opus de la migración. Deploy en verde y probado en vivo el 24/12: páginas y uso sin conexión en Chromium (180 archivos guardados; unos 45 s hasta quedar instalado). El panel embebido no instala service workers: probar offline con Playwright.

## En marcha (id del subagente, para seguirlo con SendMessage)
| Qué | Rama | Agente | Sigue |
|---|---|---|---|
| B: /desafio/, progreso + 3 hallazgos de la migración | app/b | a4cf7173cccc481f2 | merge a main |
| C: /proyectos/, /materias/, portada, menú | app/c | ac8e5a909cdd52f85 | merge a main |
| D: SimCircuito, Transitorio, Alterna, Semiconductor, Logica | app/d | a5ce1a1c81edbfb9f | merge a main |
| F: SimAprendizaje, Cripto, Movimiento, Escala, LineaTiempo | app/f | abb0d93e1499f0cfd | merge a main |
| Proyectos de electrónica (6), escribiendo | contenido/electronica | ver agentes | verificador nuevo |
| Refuerzo servidores y soporte, verificando | contenido/refuerzo | autor a9ca822809f20930e | corregir (ojo: posible error de v1 en prioridad-y-sla) |
| Energía 1-3, verificando (ae4ded08b8400f78a) | contenido/energia | autor aff5ca541081610b2 | corregir |
| Energía 4-6, verificando | contenido/energia | autor ac63927836c44402c | corregir |

## Aprobados
Electrónica: los 13, con validación Opus y sus 7 arreglos aplicados; main ya mergeado en su rama. Build estricto en borrador en verde (61ee7bc). Faltan simuladores en pantalla y proyectos. Refuerzo: matemática, probabilidad, datos y arquitecturas (16). Mergeado a main: A y E.

## Falta lanzar, en este orden
1. (hecho) 2. (en marcha) 3. SimSenal/SimControl (`PLAN-spec2.md` d). 4. Proyectos de electrónica. 5. Build con `CAMPUS_BORRADOR=electronica CAMPUS_ESTRICTO=1`, mirar en pantalla, publicar tramo 1. 6. Energía 7-9, informática, redes, IA. 7. Tramos 3, 4 y 5 (`SPEC-2.md`, sellarlo antes).

## Trampas de esta sesión
- El archivo `ENCARGO-ESCRITOR.md` suelto en `contenido-electronica` se borra antes de mergear main ahí.
- `cwd` de la sesión: el worktree de electrónica; para lo demás, `git -C <ruta>`.
- Relojito: cron horario con el parte al dueño.
