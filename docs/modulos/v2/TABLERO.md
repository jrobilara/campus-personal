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
| Proyectos de datos y probabilidad (6), en contraste | contenido/ampliacion | verif. a010e0f588f3a963d · autor ad9c1fa4a9dc62a31 | corregir |
| Proyectos de servidores y soporte (6), ESCRITOS, sin contraste | contenido/ampliacion | autor a31bf6d740006b267 | lanzar verificador (mirar: laboratorio sin máquina real, frase del backup, `grabar.sh`) |
| IA: SUBIDA (7803c7d), 360/360 e2e; prueba en vivo corriendo | main | director | mirar resultado |
| Cultura general 1 a 8: APROBADOS, área armada en borrador, main con IA ya traído; ahí va también el CI partido en 4 (30a5ac3) | contenido/cultura | — | validación Opus; escribir 9 y 10 |

EL DUEÑO AUTORIZÓ (25/12, ~03:06) SEGUIR DE A UN SUBAGENTE POR VEZ aunque el cupo pase el 80 %; los frenos de 88 y 92 % siguen. A las 4:10 se renueva y vuelve el tope de 5. En este orden (1 TERMINADO, 2 corriendo; faltan 3, 4 y 5): 1) reactivar al autor de los proyectos de IA; 2) verificador de proyectos de datos; 3) verificador de proyectos de servidores; 4) validación Opus de cultura general (8 temas); 5) escritor de cultura general 9 y 10.
DESPUÉS: proyectos de arquitecturas, matemática y software (9) · proyectos de cultura · materias y cierre del tramo 4 · tramo 5 (SPEC-2).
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
