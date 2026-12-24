# Tablero del director · v2 (se actualiza; si git dice otra cosa, manda git)

> Para retomar sin releer la charla. Estado al 2026-12-24 19:30.

## Reglas en uso
Encargos: `diseno/ENCARGO-ESCRITOR.md`, `ENCARGO-VERIFICADOR.md`, `BRIEF-CONSTRUCTORES-V2.md` (reglas del director al final). Ajustes al contrato: final de `CONTRATO-V2.md`. Pesados con `flock /tmp/campus-pesado.lock`. Corrige el autor, re-verifica el mismo verificador; lo mínimo y exacto lo cierra el director. Ritmo: **tope de 5 agentes a la vez** (pedido del dueño el 24/12: bajar un poco, tiene otra investigación en paralelo). Los que ya estaban corriendo terminan; no se lanza otro hasta bajar de 5.

## Cupo de 5 horas (pedido del dueño, 24/12)
Hay otra investigación en paralelo ("Reclutamiento de clientes para tres nichos"): ella y esta sesión tienen prioridad; Agentito baja el ritmo. Control cada 10 minutos: desde 80 % no se lanza nada; desde 88 % los subagentes guardan y paran; desde 92 % se corta todo hasta la renovación (el 24/12, a las 23:10), y se retoma lo de la tabla "En marcha".

## Main
Base (paquete A) publicada: push de `e5eb2f2`, con PUBLICABLE del revisor Opus de la migración. Deploy en verde y probado en vivo el 24/12: páginas y uso sin conexión en Chromium (180 archivos guardados; unos 45 s hasta quedar instalado). El panel embebido no instala service workers: probar offline con Playwright.

## En marcha (24/12, 20:45; id del subagente, para seguirlo con SendMessage)
| Qué | Rama | Agente | Sigue |
|---|---|---|---|
| Proyectos de electrónica (6), ronda 2 | contenido/electronica | verif. a006f51c5a32b3f65 · autor a31be1da7f66e775a | cerrar; un Opus valida la seguridad de los 6 |
| Informática 1-3, verificando | contenido/informatica | verif. a3a2a9be00531edf5 · autor ada31d8528fdd7ff8 | corregir |
| Informática 4-6, escribiendo | contenido/informatica | a12617e47e078ae88 | verificador nuevo; después temas 7-9 |
| Proyectos de energía (4), escribiendo | contenido/energia | ver "Escribir los 4 proyectos de energía" | verificador nuevo |
| Capturas de cada simulador (proceso mío) | contenido/electronica | scratchpad/sims, script sims-tmp.mjs (se borra solo) | que las mire el agente `capturas` |

## Salida del tramo 1 (lo más urgente), desde contenido/electronica
Ya tiene main (A a F) y los 24 refuerzos, y compila en estricto. Falta: 1) cerrar los 6 proyectos y su validación de seguridad con Opus; 2) capturas de simuladores y /materias/; 3) mergear a main; 4) `cobertura.yaml`: mostrar electronica y lo que exige el contrato; 5) mirar las dos pruebas inestables; 6) chequeo completo, partido en tandas que no compitan (un proceso pesado por vez); 7) push, seguir el deploy y probar en vivo con Playwright (también sin conexión; peso: 14 MB contra 11 de v1).
Energía va en la salida siguiente: necesita electronica en main (prerrequisitos I4).

## Aprobados
Electrónica: los 13, con validación Opus y sus 7 arreglos aplicados; main ya mergeado en su rama. Build estricto en borrador en verde (61ee7bc). Faltan simuladores en pantalla y proyectos. Refuerzo: los 24, con validación Opus y sus 5 arreglos. contenido/electronica ya junta main + refuerzos: de ahí sale el tramo 1. Energía: los 9, con validación Opus y sus 13 arreglos. Mergeado a main: A, B, C, D, E y F (15 de 17 simuladores; sin prueba de teclado los 5 de D) (panel ya enlaza los proyectos). Mirar en pantalla /desafio/ a 390 px (claro y oscuro, con el banco real) y el bloque final de /progreso/; menú a 375 px y entre 832 y 1055 px; portada con CAMPUS_BORRADOR=todas; una ficha de proyecto de hardware. Pruebas inestables a investigar: progreso.spec.ts:77 (reiniciar) y sim-maquina-estados.spec.ts:157.

## Revisión en pantalla (24/12, 20:45)
25 páginas en 4 vistas sin errores, desbordes ni simuladores en construcción. Tramos de captura en `/tmp/claude-1000/s/700706948819/scratchpad/pantallas/t/` (cel claro, pc oscuro). Portada, desafío, linterna y un tema, mirados por el director: bien. Falta que el agente `capturas` mire los simuladores y /materias/.

## Falta lanzar, en este orden
1. (hecho) 2. (en marcha) 3. SimSenal/SimControl (`PLAN-spec2.md` d). 4. Salida del tramo 1. 5. Informática 7-9, redes, IA y sus proyectos. 7. Tramos 3, 4 y 5 (`SPEC-2.md`, sellarlo antes).

## Trampas de esta sesión
- El archivo `ENCARGO-ESCRITOR.md` suelto en `contenido-electronica` se borra antes de mergear main ahí.
- `cwd` de la sesión: el worktree contenido-refuerzo; para lo demás, `git -C <ruta>`.
- Relojito: cron horario con el parte al dueño.
