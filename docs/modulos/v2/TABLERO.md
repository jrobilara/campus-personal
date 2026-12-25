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
| Redes: PUBLICADA y probada en vivo (d557892) | main | — | — |
| Ampliación: PUBLICADA y probada en vivo (f0d801f); sin conexión pesa 16,8 MB / 380 archivos | main | — | traer main a contenido/ia y contenido/ampliacion cuando no haya nadie escribiendo ahí |
| Tanda de 12 proyectos + cultura 9 y 10: PUBLICADA y probada en vivo (8d6e325). En línea: 103 temas y 34 proyectos | main | — | — |
| IA: PUBLICADA y probada en vivo (7803c7d) | main | — | — |
| Cultura general 1 a 8: PUBLICADA y probada en vivo (b837652) | main | — | — |
| TANDA FINAL (13 proyectos + Electrónica en Materias): PUBLICADA y probada en vivo (c6b6154). En línea: 103 temas y 47 proyectos, todos los temas con proyecto. Sin conexión: 482 archivos, 20,8 MB, 122 s | main | — | — |
| TRAMO 5: integración: simuladores + 11 temas unidos, build en borrador OK (`CAMPUS_BORRADOR=senales-control`), capturas miradas; con retardo 0 el PID usa Euler implícito a propósito | publica/senales (worktree contenido-energia) | director | OJO: el build exige `CAMPUS_BORRADOR=senales-control` hasta encender el área. Sumar contenido/proyectos-senales y app/revision-final, encender el área en visibles, trivia y proyectos |
| TRAMO 5: los 11 TEMAS, VALIDADOS y con arreglos aplicados (780b867) | contenido/senales, unidos en publica/senales | director | — |
| TRAMO 5, INTEGRACIÓN: temas, 3 proyectos validados, senales-control encendida, `materias` y `final` en true (e4ccdee), «Antes» con títulos (282ce82). check 0, unit 670/670, build 192 páginas, capturas sin problemas | publica/senales (worktree contenido-energia) | director | FALTA: unir contenido/proyectos-senales (validación a) y app/revision-final; chequeo.sh; e2e.sh; merge a main; push; publicado.sh |
| TRAMO 5: proyectos eco, pelota, radio, parlante: APROBADOS, en validación Opus | contenido/proyectos-senales | Opus a147e83278fcdb52a, escribe VALIDACION-proyectos-senales-a | aplicar con aplicarb.py, unir en publica/senales, publicar |
| CIERRE: revisión de código: 0 graves, 4 arreglos aceptados por el director (d1d7531); probando 5 sospechas (huérfanos, actualización que corta una ronda, guardia, medianoche, desafío rejugado) | app/revision-final (worktree contenido-electronica) | revisor aa5d4623b759388b2 | unir en publica/senales |
| CIERRE: descarga sin conexión en paralelo (de a 8): HECHA en publica/senales (5d529b7), 506 archivos guardados y 5 páginas probadas sin red en local; estimado 15-35 s en vez de 120. MEDIR en vivo tras publicar (publicado.sh, «sw listo»). Informe: /home/juan/.cache/campus-borradores/peso/INFORME.md. «Todo o solo lo visitado» deja de urgir: anotarlo como opción en TODO | publica/senales | director | medir en vivo |
| TRAMO 5: carrera Ingeniería Electrónica y área senales-control: HECHA, unida a la tanda final | publica/proyectos-finales | — | falta encender el área y sumar los códigos E de los 11 temas nuevos |

Cupo renovado 04:10 (próxima renovación 09:10): tope de 5, los 5 lanzados.
DESPUÉS: materias y cierre del tramo 4 · tramo 5 (SPEC-2).
En contenido/ia hay arreglos chicos de la app (flechas en lugar de emoji) que salen con el área.
Antes de publicar: build con CAMPUS_ESTRICTO=1 y `scratchpad/enlaces.py dist`; e2e con `scratchpad/e2e.sh <salida>` (dos mitades de 2; más satura la PC); capturas `t2/caps.mjs`; arreglos de validación de proyectos con `aplicarp.py <informe> <nota>` y de temas con `aplicar2.py`. Después del push: `publicado.sh <sha> <páginas> <palabra> <sin conexión>`.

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

Pruebas internas SIEMPRE con `CAMPUS_ESTRICTO=1` (sin eso se saltean dos controles de publicación).

Borradores: `/tmp` vive en RAM. Los terminados se pasaron a `/home/juan/.cache/campus-borradores/` (con enlace desde el scratchpad); los borra el director al cerrar la v2. Si falta memoria, mirar primero `df -h /tmp`.
