# Proyecto: probador-de-componentes
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. Ningún circuito se armó ni se cargó en una placa: todo es lectura, cuentas por script y código probado en la PC. El texto del proyecto no da a entender que se haya armado. «Original» = PDF bajado y pasado por `pdftotext`; «cita» = frase literal pedida con WebFetch. `horas` no dice en qué se basa (el esquema no tiene campo para eso: límite de la app, no del autor).

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| 40 mA por pata; ADC de 10 bits; cap. 23 | original | ✅ |
| Descarga 20 mA, corto 5 mA | script | ✅ |
| MCP6002 1,8–6 V, offset ±4,5 mV, entradas ±2 mA, patas | original | ✅ |
| §4.5 operacional sin usar | original | ⚠️ ver H4 |
| 63,2 % en τ (código 647) | cita (OpenStax §10.5) | ✅ |
| Código de las tres partes, patas 7–10 y A0 | compilado con g++ contra un modelo del nodo (25 Ω de pata, 112 µs por lectura). **Sin avr-gcc** | ✅ salvo H1. Sin calibrar: 100 Ω → 97,5; 1 kΩ → 973; 1–1000 µF dentro de 3 % |
| Error ≈1 % entre 0,1× y 10× el patrón; 1 % sobre 10 ms | script | ✅ |
| Costo 15–30, 12–16 h | no abrí tiendas | sin verificar; con placa original + OLED puede pasar de 30 |

**Lo armo de verdad:** el nodo se arma sin adivinar; lista completa; USB, 5 V. El cableado del OLED coincide (A4/A5).

## Hallazgos
**H1 (medio): un capacitor de 0,1 µF, el piso del rango que se promete, sale «menor que 0,1 uF».** Con 0,098 µF (2 % abajo, tolerancia normal) t < 10 ms en el último rango y lo rechaza (reproducido en la simulación). En `capacitor()` cambiar la línea del `if (t >= 10000UL)` por:
`if (t >= 10000UL || (i == 2 && t >= 5000UL)) { Serial.print(t / OHM[i], 3); Serial.println(F(" uF")); return; }`
Cambiar además el mensaje final a «menor que 0,05 uF: no lo mido» y agregar en `s-error`: «por debajo de 0,1 µF el error sube a varios por ciento».

**H2 (medio): el aviso de descargar no está donde se conecta la pieza, y la «protección» no cubre las patas.** Un electrolítico cargado del cajón descarga a través de 220 Ω y 1 kΩ en los diodos internos del Arduino; los 10 kΩ solo cuidan al operacional. En `s-comparar`, antes de «Los electrolíticos con su +»: «Antes de conectar cada capacitor, descargalo con 1 kΩ: la resistencia de 10 kΩ protege al operacional, no a las patas del Arduino.» En `s-seguidor` cambiar «limitan la corriente si por error entra algo de más» por «protegen la entrada del operacional si por error entra algo de más (no protegen las patas 7 a 10)».

**H3 (menor):** en `s-seguidor` agregar las patas: «MCP6002 en DIP: 1 salida A, 2 entrada − A, 3 entrada + A, 4 GND, 5 entrada + B, 6 entrada − B, 7 salida B, 8 VDD.» (verificado en la hoja).

**H4 (menor):** la figura de §4.5 (pensada para el MCP6004) pone la entrada + a una tensión dentro del rango de salida, no a GND. Cambiar «entrada + a GND» por «entrada + a la mitad de la alimentación con dos resistencias, o a GND (funciona, aunque no es el circuito de la hoja)», o dejarlo y sacar §4.5 como respaldo de esa frase.

Estado al cierre de ronda 1: OBSERVADO (0 graves, 2 medios, 2 menores abiertos)

## Cierre de ronda 2
Sobre `5e8b5fa` (2026-12-24). Ningún circuito se armó.

H1 a H4: **cerrados**. Los tres bloques, juntos y en orden, forman el sketch completo; corrido contra el modelo del nodo (g++): 0,09 a 4700 µF se miden.

**Circuito vuelto a armar con el pulsador inversor.** Punta + al común; en reposo, por 1 kΩ 1/2 W a GND; apretado, al nodo. Con la pieza conectada sin apretar y 5 s de espera, 1000 µF a 25 V quedan en 0,17 V (τ = 1 s): las patas quedan a salvo; pico en la resistencia 0,6 W, transitorio. **Si se aprieta con el capacitor cargado** la protección no actúa (unos 80 mA por la pata 7 a 25 V): el texto lo evita con la descarga previa, la espera y el aviso «cargado puede dañar el Arduino». Tope declarado: 25 V y 1000 µF en `s-comparar`; con 4700 µF los 5 s no alcanzarían (quedaría un tercio), y está fuera del rango dicho. Calibrar y medir con el pulsador apretado: dicho.

Estado del proyecto: APROBADO · 0 abiertos
