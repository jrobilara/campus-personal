# Proyecto: semaforo-con-peaton
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. Ningún circuito se armó ni se cargó en una placa: todo es lectura, cuentas por script y código probado en la PC. El texto del proyecto no da a entender que se haya armado. «Original» = PDF bajado y pasado por `pdftotext`; «cita» = frase literal pedida con WebFetch. `horas` no dice en qué se basa (el esquema no tiene campo para eso: límite de la app, no del autor).

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| 40 mA y 6,0 V máximos absolutos | original, §28.1 | ✅ |
| Cap. 13 puertos | índice del original | ✅ ubicación |
| 9,1 mA rojo, ≈8,6 mA verde/amarillo, ≤2 LED, <30 mW | script | ✅ |
| Código sin `delay`, 6 estados, antirrebote 30 ms | las dos partes compiladas con g++ contra un Arduino.h simulado y corridas (un pulso y dos pulsos en muchos instantes). **Sin avr-gcc** | ✅ nunca los dos verdes; peor espera < 20 s (19 s por cuenta); un pulso durante el peatón verde se ignora |
| Patas 2–7 del código = texto | lectura | ✅ |
| `millis()` en vez de `delay()` | cita | ✅ |
| Rebotes (Ganssle), 30 ms es margen propio | original, Bounce Stats | ✅ máx. 6,2 ms salvo dos llaves (11,3 y 157 ms) |
| Moore: la salida depende solo del estado | cita (MIT c6s1) | ✅ |
| 4 pilas nuevas ≈6,4 V > 6,0 V | script y original | ✅ |
| Costo USD 15–30 | no abrí tiendas | sin verificar; el techo queda justo si la placa es la original |

**Lo armo de verdad:** se arma sin adivinar salvo la orientación del LED, que el texto resuelve probando (a 5 V con 330 Ω no se daña). Solo USB. El programa de prueba «de a una pata» lo escribe el lector.

## Hallazgos
**H1 (menor):** en `s-armar`, decir la polaridad de entrada: cambiar «cada LED entre una pata y GND, en serie con su resistencia.» por «cada LED entre una pata y GND, en serie con su resistencia, con la pata larga del LED hacia la pata del Arduino.»

**H2 (menor):** `listoCuando` dice «apretado en cualquier momento», pero durante el verde peatonal se ignora. Poner: «El botón apretado fuera del verde peatonal nunca se pierde y el peatón recibe su verde en menos de 20 segundos».

**H3 (menor):** la hoja citada es la variante automotriz (7810) y el Uno trae el ATmega328P común; los valores usados son los de la automotriz. En `ubicacion` agregar «(versión automotriz; el Uno usa la común)» o citar la hoja general (no la abrí).

Estado al cierre de ronda 1: OBSERVADO (0 graves, 0 medios, 3 menores abiertos)

## Cierre de ronda 2
Sobre `5e8b5fa` (2026-12-24). Ningún circuito se armó.

H1, H2 y H3: **cerrados**. Extraje los dos bloques del YAML, los junté en orden y coinciden línea por línea con lo ya probado; corrida de nuevo la simulación (g++, sin avr-gcc): nunca dos verdes, espera < 20 s. El circuito no cambió salvo la orientación del LED, que ahora está dicha y es correcta.

Estado del proyecto: APROBADO · 0 abiertos
