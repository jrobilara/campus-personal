# Verificación: Automatización industrial: PLC, escalera y SCADA

- **Tema:** `senales-control/automatizacion-industrial`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Libro de Hugh Jack v5.1 (PDF de la copia de archive.org) y NIST SP 800-82r3 (PDF de nvlpubs), bajados con WebFetch y pasados a texto con `pdftotext`; leí los pasajes citados, no los documentos enteros. `man systemctl` local (systemd 255; la página en línea dio 503). Simuladores: leí el código de `systemd.ts`, `ModoFlipFlop.tsx` y `ModoContador.tsx`; no los abrí en un navegador. Números rehechos a mano (pulsos de 20 ms).

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | PLC: computadora con entradas y salidas robustas | jack | cap. 8 (§8.1) | ✅ pasaje leído | «hace una sola cosa» no está en el pasaje (H8) |
| 2 | Scan: autochequeo, entradas, lógica, salidas; 10 a 100 veces por segundo | jack | §8.2 | ✅ pasaje leído | |
| 3 | Un cambio corto puede caer entre dos lecturas | jack | §8.2 y §9.2 | ✅ pasaje leído | 10 mm / 0,5 m/s = 20 ms < 30 ms |
| 4 | Enclavamiento con contacto propio; la parada corta | jack | §2.1 (fig. 2.4) y §6.3 | ✅ pasaje leído | La parada está en §6.3; la fig. 2.4 no tiene |
| 5 | Serie es «y», paralelo es «o» | jack | cap. 6 (§6.3) | ✅ pasaje leído | |
| 6 | Retención: contacto propio o enganche/desenganche | jack | §9.2 | Parcial | §9.2 trae solo enganche/desenganche, y advierte que sobrevive al corte de energía (H2) |
| 7 | Temporizadores a la conexión y desconexión; contador por flancos | jack | §9.3 y §9.4 | ✅ pasaje leído | |
| 8 | Estados; SFC, también Grafcet o IEC 848, con varios pasos activos | jack | cap. 12 y §20.1 | ✅ pasaje leído | H9 |
| 9 | Arranque NA y parada NC: el cable cortado falla a seguro | jack | §3.5 | ✅ pasaje leído | |
| 10 | Sensores que detienen, NC; parada de emergencia NC que corta la alimentación principal | jack | §31.3 | ✅ pasaje leído | El mismo §31.3 tiene además «Directly connect emergency stops to the PLC, or the main power supply»; el tema toma la lectura segura, bien |
| 11 | Secuencia de rearranque tras soltar la parada | jack | §31.4 | ✅ pasaje leído | |
| 12 | HMI: estado, históricos, consignas | nist | §2.3 | ✅ pasaje leído | |
| 13 | SCADA: equipos dispersos, centro, alarmas, historian, órdenes | nist | §2.3.2 | ✅ pasaje leído | |
| 14 | Modbus y buses de campo | nist | §2.3 (§2.3.3) | ✅ pasaje leído | «no para internet» es glosa del autor |
| 15 | Separar OT de IT en zonas con cortafuegos | nist | §5.2.3 (§5.2.3.1) | ✅ pasaje leído | |
| 16 | Restringir el acceso remoto; VPN | nist | §6.2.10 | ✅ pasaje leído | |
| 17 | SIS en general independiente del control | nist | §2.3 (§2.3.7) | ✅ pasaje leído | |
| 18 | «en *failed* no se puede arrancar hasta reponer» | man systemctl | reset-failed | ❌ falso | H1 |
| 19 | SR y contador (consignas) | código del simulador | — | ✅ se contestan | Módulo 6: vuelve a 0 en el sexto flanco |
| 20 | Ejercicios, parejas, orden, trivia | resueltos a mano | — | ✅ una sola respuesta | No hallé opción incorrecta defendible; H7 |

## Hallazgos de la primera vuelta (texto original; su estado está abajo)

**H1 (grave): es falso que de `failed` no se pueda arrancar sin reponer.** En Formal, «Lo que tenés que notar: en *failed* no se puede arrancar hasta reponer», y la consigna de `SimMaquinaEstados` hace contar los pasos. En systemd real `systemctl start` sobre una unidad `failed` sirve; `reset-failed` hace falta cuando se alcanzó el límite de arranques (`man systemctl`: la falla queda registrada «until the service is stopped/re-started or reset with this command»; y «if a unit's start limit [...] is hit [...] use this command»). El tema `linux-procesos-systemd-logs` dice lo mismo que el man («igual la podés arrancar a mano»): se contradicen. El simulador solo habilita `reset-failed` desde `failed`, así que muestra la versión simplificada. Corrección exacta: «Lo que tenés que notar: en este simulador, de *failed* solo se sale reponiendo (en systemd real un `start` a mano también vale, salvo que se haya llegado al límite de arranques). En una máquina se exige más a propósito: la falla queda enclavada, alguien la reconoce y recién después se rearranca. La comparación deja de valer además porque...». El simulador (habilitar `start` en `failed` si el resultado no es `start-limit-hit`) es de la app: avisar al director.

**H2 (medio): no avisa que el enganche (latch) sobrevive al corte de energía.** §9.2: «If an output has been latched on, it will keep its value, even if the power has been turned off». El tema presenta las dos formas como equivalentes; con latch, un motor puede volver solo cuando vuelve la luz. Corrección: agregar «No son iguales: el contacto propio se cae si se corta la energía y hay que volver a apretar arranque; una salida enganchada puede recordar su valor y volver sola. Para mover algo, va el contacto propio.»

**H3 (medio): no hay ningún escalón de escalera.** El título y el plan piden lógica de escalera con arranque y parada; el tema solo la describe y muestra un flip-flop SR. No se ve un contacto ni una bobina. Corrección: agregar en Formal un bloque de texto, por ejemplo:
```
|--+--[ ARRANQUE ]--+--[ PARADA ]--( MOTOR )--|
|  +--[ MOTOR ]-----+                         |
```
con la frase «`PARADA` se dibuja como contacto normalmente abierto aunque el botón sea normalmente cerrado: con el botón en reposo la entrada ya está en 1 y el contacto conduce».

**H4 (medio): falta el paso previo antes de meter mano.** El caso y el decisor tratan una máquina quieta que «se paró sola», se rearranca y se le busca un cable flojo, sin decir nunca que se corta y bloquea la energía. Corrección: en el `Ojo`, sumar «Antes de tocar la máquina o un cable: cortar la energía, bloquear el corte (candado y etiqueta) y comprobar que no quede presión ni tensión. Quieta no es apagada.», y la misma idea en `consecuencia` de la primera opción de `mirar`. Sale de mi oficio; §31.4 pide cortar y vaciar la energía almacenada con la parada.

**H5 (menor): el NC en la escalera se presta a confusión.** «su contacto corta el escalón» no dice cómo se dibuja. Queda resuelto con la frase de H3.

**H6 (menor): ubicación del contacto propio.** «el contacto propio en paralelo, o instrucciones de enganche» cita solo §9.2. Corrección: `loc="§2.1 y §9.2"`.

**H7 (menor): explicación confusa en `e-pulso`.** «Dividiste la velocidad por el largo al revés.» Corrección: «Dividiste la velocidad por el largo; es el largo sobre la velocidad.»

**H8 (menor): «hace una sola cosa, en ciclos».** Un PLC además comunica, regula y registra (NIST §2.3.4 enumera varias funciones). Corrección: «corre un programa en ciclos, y está hecha para no colgarse».

**H9 (menor): nombres del SFC.** IEC 848 es la numeración vieja (hoy IEC 60848, Grafcet) y el SFC de los PLC está en IEC 61131-3 (de mi oficio, no verificado en las normas). Corrección: «emparentado con Grafcet (IEC 60848)».

**H10 (menor): «bajá S y dá otro».** Corrección: «bajá S y da otro».

## Segunda vuelta (2026-12-27): `24788f5` y `ad6a841`

Leí el diff completo de los dos commits. OSHA 1910.147 (d): citas literales del párrafo pedidas con WebFetch. Simulador: leí el diff de `systemd.ts` contra `man systemctl` y `man systemd.unit` locales (systemd 255) y corrí `tests/sim-maquina-estados.test.ts` (34 en verde). No hice build ni abrí el navegador. La fila 18 de la tabla queda corregida por H1, y la 6 por H2 y H6.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 (grave) `failed` | Cerrado | «de *failed* no sale sola [...] `start` [...] `reset-failed` o esperar la ventana»: coincide con `man systemd.unit` y con `esValidoSystemd`. La consigna se contesta con `Esperar 10 s` y `start` |
| H2 (medio) latch | Cerrado | El texto avisa que puede volver sola y que para mover va el contacto propio (§9.2 leído). «según el PLC y cómo se lo configure» es un matiz del autor, no está en §9.2 (oficio: es cierto) |
| H3 (medio) escalón | Cerrado | Contacto propio en paralelo con `ARRANQUE`, `PARADA` en serie, bobina; la lectura en palabras coincide con §6.3. Líneas de 30 caracteres: por cuenta entra en 360 px, no lo vi dibujado |
| H4 (medio) corte y bloqueo | Cerrado | `Ojo` y consecuencia del caso. OSHA (d)(1) a (d)(6): apagado, aislamiento, candado o etiqueta, energía acumulada, comprobación; respalda lo atribuido |
| H5 (menor) NC | Cerrado | La frase bajo el escalón lo explica |
| H6 (menor) ubicación | Cerrado | `§2.1 y §9.2` |
| H7 (menor) `e-pulso` | Cerrado | Texto en `practica.yaml` |
| H8 (menor) «una sola cosa» | Cerrado | «corre un programa en ciclos» |
| H9 (menor) SFC | Cerrado | «emparentado con Grafcet», sin número de norma; `q-sfc` acompaña |
| H10 (menor) «dá» | Cerrado | «da otro» |

Cambios no pedidos: la frase previa al simulador, su título y la pregunta de `q-sfc`; sin problema. `scripting` y `linux-procesos-systemd-logs` no se contradicen con el simulador nuevo (leí sus consignas, sus «qué notar» y la sección del límite).

**Observación para la app y para `linux-procesos-systemd-logs` (no es de este tema ni cuenta en su estado).** `man systemd.unit`: el límite cuenta todo arranque, «including manual»; el simulador cuenta solo muertes, así que sin `Restart` deja hacer `start` y morir sin llegar nunca a `start-limit-hit`. Y la analogía del encargado de ese tema dice que no reintenta «hasta que vos le avises [...] (`reset-failed`)», cuando pasado el intervalo también vale un `start` a mano.

Estado del tema: APROBADO · 0 abiertos
