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
| Informática: 9 temas y 4 proyectos APROBADOS; chequeo completo corriendo (`scratchpad/t3/`) | contenido/informatica | director | mirar resultado, merge a main, push, prueba en vivo |
| Redes: 7 temas validados; 4 proyectos escritos, en contraste | contenido/redes | verif. a299ccc1bd10f723b · autor a5fea390c15934862 | corregir, Opus de proyectos (red de oficina y bóveda), cobertura, publicar. Sumar informatica/sistemas-de-numeracion al pendrive |
| IA 4-6 APROBADOS; 1-3 en ronda 2 | contenido/ia | verif. a99766c795ffe40eb · autor a97c39030f8bcbc3d | cerrar; validación Opus del área; proyectos |
| Mate-física: 6 de 7 APROBADOS | contenido/ampliacion | — | — |
| Campos, combinatoria, muestreo y ANOVA, en contraste | contenido/ampliacion | verif. aa49641ef8d700dd3 · autor a0ea0450359709f76 | corregir |
| Análisis de datos: series, modelo relacional, warehouse, en contraste | contenido/ampliacion | verif. a6d8c303708ba65b9 · autor a1640e65b879c2a96 | corregir |
| Software: diseño, pruebas, Git, escribiéndose | contenido/ampliacion | a4495014dc9fc994f | verificar |

EN COLA (tramo 3): monte-carlo-markov-y-colas + soporte (2) · arquitecturas (2) + servidores (2) · software: requisitos, gestión, plata-normas (cortos). Después: tramo 4 (cultura general) y tramo 5 (SPEC-2).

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
