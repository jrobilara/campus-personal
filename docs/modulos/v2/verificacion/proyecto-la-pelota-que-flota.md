# Verificación F4: proyecto «La pelota que flota donde vos decís»

- **Proyecto:** `la-pelota-que-flota` (commit 31661bf)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Armado desde carpeta vacía con el código del YAML; `prueba.cpp` compilado con `g++ -std=c++17 -Wall -Wextra` y ejecutado; 13 roturas a propósito; el modelo repetido con ventilador de 0,5 y 1 s y alturas 5 y 35 cm. `medir.ino` y `pelota.ino` solo pasaron el chequeo de sintaxis y tipos contra **cabeceras imitadas** (no hay `arduino-cli`). Sin hardware.

## Lo comprobado
| # | Afirmación | Cómo | Resultado | Nota |
|---|---|---|---|---|
| 1 | El código compila en orden; «solo P» 10,1 cm, PID 0,1 y 0,2 cm | ejecutado | ✅ | aguanta también ventilador de 1 s |
| 2 | Invertir el signo de la derivada hace fallar | ejecutado | ✅ | |
| 3 | Sketches: tipos, `millis`, `dt`, `uint16_t`, 65535 por timeout | sintaxis y lectura | ✅ | sin avisos |
| 4 | AO3400A: Rds(on) < 48 mΩ con 2,5 V, 30 V | pasaje leído (hoja) | ✅ | a 1 A son 0,05 W |
| 5 | Biblioteca de Pololu: `init`, `setTimeout`, `startContinuous`, lectura | pasaje leído | ✅ | |
| 6 | `ledcAttach` y `ledcWrite` | pasaje leído | ✅ | ver P3 |
| 7 | `nombre:valor` en el graficador serie | pasaje leído (fuente del tutorial en GitHub) | ✅ | |
| 8 | Åström §10.3 a 10.5: ajuste, windup, derivada sobre la medida y filtrada | índice y fragmentos | ✅ | |
| 9 | Seguridad: 12 V, diodo con cátodo a +12 V, pin a 15 mA por 220 Ω, potenciómetro a 3V3, masa común, rejilla | cálculo y oficio | ✅ | |
| 10 | Que un ventilador de 12 V y 1 A levante la pelota; que el VL53L0X lea bien dentro de un tubo de 44 a 50 mm | **no verificado** | ⚠️ | el cono de 25° supera el tubo desde unos 10 cm (cálculo); el texto ya manda probar ambos |

## Hallazgos abiertos

**P1 (medio): la rejilla o el tul del paso 1 tapan el sensor del paso 3.** `s-mecanica` manda «tapá la punta con una rejilla o un trozo de tul» y `s-sensor` pone el sensor mirando hacia abajo desde la punta: mediría la rejilla. Texto propuesto en `s-mecanica`: «…aunque salga del tubo (poné un tope que no cruce el centro, por ejemplo un aro o dos alambres pegados a la pared, porque ahí arriba va a mirar el sensor).» Y en `s-sensor`: «Entre el sensor y la pelota no puede haber rejilla ni tul.»

**P2 (medio): el texto dice que se comprueban los topes, y la prueba no lo nota.** `s-simular`: «También comprueba que la salida nunca se pase de sus topes». Cambiando el `return acotar(...)` final por `return sinI + integral;`, `prueba.cpp` pasa. Tampoco nota ampliar el límite de la integral a ±3, quitar el filtro de la derivada ni el filtro exponencial. Corrección para los topes (probada: falla sin el `acotar` y pasa con el código bueno), en `s-pruebas` antes de `puts`:
```cpp
  Pid sat; sat.kp = 0.1f;
  assert(sat.paso(80, 0, 0.033f) <= sat.maximo);
  assert(sat.paso(0, 80, 0.033f) >= sat.minimo);
```

**P3 (menor): falta la versión del núcleo de la placa.** `ledcAttach` es de Arduino-ESP32 3.x; con 2.x no compila (oficio: la página citada no nombra versiones). En materiales o `s-sketch`: «Usá el paquete "esp32 by Espressif Systems" 3.0 o posterior.»

**P4 (menor): los comandos necesitan fin de línea.** `loop` usa `readStringUntil('\n')`; con el monitor en «sin ajuste de línea» cada comando frena el lazo 1 s. En `s-abierto`: «Poné el monitor en “Nueva línea”.»

**P5 (menor): hay que soldar y no se dice; faltan las patas del MOSFET.** El AO3400A «sobre adaptador» y muchos módulos VL53L0X vienen sin soldar, y el costo aclara «Sin … soldador». Prerrequisito: «Soldar pines y un componente SOT-23 en su adaptador (o comprarlos ya soldados)». En `s-circuito`: «En el AO3400A: pata 1 compuerta, 2 fuente, 3 drenador (confirmalo en la hoja antes de enchufar).»

**Sin comprobar:** compilación real con el núcleo ESP32, empuje del ventilador, lectura del sensor en el tubo, sintonía del PID real, precios.

Estado del tema: OBSERVADO · 5 abiertos

## Respuesta del autor

Aplicados los 5. Desde carpeta vacía: `prueba.cpp` pasa y falla al sacar el `acotar` final (P2, con las aserciones propuestas) o invertir la derivada; los `.ino`, solo sintaxis con cabeceras imitadas.

- **P1:** tope que no cruza el centro y «nada entre sensor y pelota». **P3:** núcleo esp32 3.0 o posterior. **P4:** «Nueva línea».
- **P5:** patas del AO3400A, soldador en materiales, prerrequisito y cuidados en seguridad.

## Cierre de ronda 2 (2026-12-25, `git show 72d2b11`)

Armado de nuevo desde carpeta vacía: `prueba.cpp` pasa (10,1 / 0,1 / 0,2 cm) y los dos `.ino` pasan el chequeo de sintaxis con cabeceras imitadas. Esquema: pasa.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| P1 | CERRADO | tope que no cruza el centro y «no puede haber rejilla ni tul» |
| P2 | CERRADO | la prueba falla sin `acotar`, con solo el tope de arriba, sin anti-windup, sin mediana y con la derivada invertida |
| P3, P4 | CERRADOS | núcleo 3.0 y «Nueva línea» |
| P5 | CERRADO | patas (1 compuerta, 2 fuente, 3 drenador: SOT-23 habitual, de oficio), soldador, prerrequisito y seguridad |

Hallazgos nuevos: ninguno. **Sigue sin comprobar:** compilación para ESP32, empuje del ventilador y lectura del sensor en el tubo.

Estado del tema: APROBADO · 0 abiertos
