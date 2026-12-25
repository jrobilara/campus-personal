# Tablero del director · v2 (se actualiza; si git dice otra cosa, manda git)

> Para retomar sin releer la charla. Estado al 2026-12-24 23:15.

## Reglas en uso
Encargos: `diseno/ENCARGO-ESCRITOR.md`, `ENCARGO-VERIFICADOR.md`, `BRIEF-CONSTRUCTORES-V2.md` (reglas del director al final). Ajustes al contrato: final de `CONTRATO-V2.md`. Pesados con `flock /tmp/campus-pesado.lock`. Corrige el autor, re-verifica el mismo verificador; lo mínimo y exacto lo cierra el director. Ritmo: **tope de 5 agentes a la vez** (pedido del dueño el 24/12: bajar un poco, tiene otra investigación en paralelo). Los que ya estaban corriendo terminan; no se lanza otro hasta bajar de 5.

## Cupo de 5 horas (pedido del dueño, 24/12)
Hay otra investigación en paralelo ("Reclutamiento de clientes para tres nichos"): ella y esta sesión tienen prioridad; Agentito baja el ritmo. Control cada 10 minutos: desde 80 % no se lanza nada; desde 88 % los subagentes guardan y paran; desde 92 % se corta todo hasta la renovación (el 24/12, a las 23:10), y se retoma lo de la tabla "En marcha".

## Main
Base (paquete A) publicada: push de `e5eb2f2`, con PUBLICABLE del revisor Opus de la migración. Deploy en verde y probado en vivo el 24/12: páginas y uso sin conexión en Chromium (180 archivos guardados; unos 45 s hasta quedar instalado). El panel embebido no instala service workers: probar offline con Playwright.

## En marcha (24/12, 23:15; id del subagente, para seguirlo con SendMessage)
| Qué | Rama | Agente | Sigue |
|---|---|---|---|
| Energía: PUBLICADA y probada en vivo (45477c1) | main | — | — |
| Informática PUBLICADA (3d5a45a) y probada en vivo | main | — | — |
| Redes: 7 temas y 4 proyectos, SUBIDO a main (d557892); prueba en vivo corriendo | main | director | mirar resultado |
| IA: 6 temas validados por Opus; 4 proyectos escribiéndose | contenido/ia (ya tiene main con informática) | a46516bccb9e770dc | verificar, Opus, cobertura, publicar |
| Ampliación: APROBADOS mate-física (7), datos (3), combinatoria, ANOVA, software (6) | contenido/ampliacion | — | validación Opus |
| Ampliación: APIs, datos distribuidos, scripting, virtualización, en ronda 2 | contenido/ampliacion | verif. a73d6030e958652ab · autor a3192b4d2b2796085 | cerrar |
| Ampliación: Monte Carlo, soporte remoto, activos, en ronda 2 | contenido/ampliacion | verif. a1f719f2994f135b7 · autor a74720cf343ffe70b | cerrar; después traer main a la rama |
| Cultura general 1, 2, 3 y 8, escribiéndose | contenido/cultura | a50190af44f9794d9 | verificar |
| Cultura general 4 a 7, escribiéndose | contenido/cultura | a988fad823064fad5 | verificar |

EN COLA: validación Opus de la ampliación (partir en 2) · proyectos de las áreas de v1 y software · cultura general 9 y 10 (piden campos-electromagneticos) · materias y cierre del tramo 4 · tramo 5 (SPEC-2).
Antes de publicar: `scratchpad/enlaces.py dist` (enlaces rotos). Arreglo chico de app pendiente: `sinFormato` (src/lib/texto-corto.ts) borra los $ de código en los nombres accesibles.

Al integrar, sumar temas que faltaban en su rama: mensaje-escondido (+ cultura-general/shannon, redes-seguridad/criptografia), tu-propio-lenguaje (+ software-gestion/pruebas-y-calidad).
Aplicar arreglos de una validación de área: `scratchpad/aplicar.py <informe> <base de temas> <cantidad> <nota>`. Escritores y verificadores: YAML con comas dentro de llaves va entre comillas (`tests/texto-cortado.test.ts`).
`energia-centro-de-datos` no tiene proyecto propio: lo cubre `laboratorio-en-una-pc-vieja` (servidores). Hasta que exista, energia no entra en la lista `proyectos` de cobertura.
Energía e informática ya tienen main mergeado y compilan en estricto (24/12, 21:55).

## Tramo 1: PUBLICADO (24/12, 21:39, 5c0c89c)
Electrónica (13 temas, 6 proyectos), 24 refuerzos, desafíos, materias, 15 simuladores. Chequeo: astro check 0, 603 unit, 304 e2e.

## Salida del tramo 2
Puede salir de a un área: energía primero. En cada una, sumarla a `visibles`, `trivia` y `proyectos` de `cobertura.yaml`, chequeo completo, push y prueba en vivo (script scratchpad/vivo.mjs).

## Aprobados
Electrónica: los 13, con validación Opus y sus 7 arreglos aplicados; main ya mergeado en su rama. Build estricto en borrador en verde (61ee7bc). Faltan simuladores en pantalla y proyectos. Refuerzo: los 24, con validación Opus y sus 5 arreglos. contenido/electronica ya junta main + refuerzos: de ahí sale el tramo 1. Energía: los 9, con validación Opus y sus 13 arreglos. Mergeado a main: A, B, C, D, E y F (15 de 17 simuladores; sin prueba de teclado los 5 de D) (panel ya enlaza los proyectos). Mirar en pantalla /desafio/ a 390 px (claro y oscuro, con el banco real) y el bloque final de /progreso/; menú a 375 px y entre 832 y 1055 px; portada con CAMPUS_BORRADOR=todas; una ficha de proyecto de hardware. Pruebas inestables a investigar: progreso.spec.ts:77 (reiniciar) y sim-maquina-estados.spec.ts:157.

## Revisión en pantalla (24/12, 20:45)
25 páginas en 4 vistas sin errores, desbordes ni simuladores en construcción. Tramos de captura en `/tmp/claude-1000/s/700706948819/scratchpad/pantallas/t/` (cel claro, pc oscuro). Portada, desafío, linterna y un tema, mirados por el director: bien. Falta que el agente `capturas` mire los simuladores y /materias/.

## Falta lanzar, en este orden
1. (hecho) 2. (en marcha) 3. SimSenal/SimControl (`PLAN-spec2.md` d). 5. IA (6 temas) y los proyectos de informática, redes e IA. 7. Tramos 3, 4 y 5 (`SPEC-2.md`, sellarlo antes).

**Al integrar:** `subredes-vlan-y-ruteo` pide `informatica/sistemas-de-numeracion` (informática sale antes que redes). `criptografia` y autómatas suman `matematica-fisica/logica-e-induccion` con el tramo 3; los proyectos de energía, `campos-electromagneticos` y `servidores/scripting`.

## Trampas de esta sesión
- El archivo `ENCARGO-ESCRITOR.md` suelto en `contenido-electronica` se borra antes de mergear main ahí.
- El `cwd` de la sesión cambia de worktree con cada `cd`: usar rutas absolutas.
- Los nombres de los informes: `<slug>.md` en temas nuevos, `refuerzo-<slug>.md` en los de v1, `proyecto-<slug>.md` en proyectos.
- Relojito: cron horario con el parte al dueño.
