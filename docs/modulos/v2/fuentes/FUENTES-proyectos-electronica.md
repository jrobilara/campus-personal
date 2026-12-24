# FUENTES — Proyectos de electrónica
- Escritor: v2-proyectos-electronica · Fecha: 2026-12-24
- Ningún circuito se armó físicamente. Los cálculos son propios (script).

## linterna-con-atenuador
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | TLC555C de 2 a 15 V (I: 3 a 15); absoluto 18 V; salida entrega hasta 15 mA y absorbe 150 | materiales, s-mosfet | tlc555 | §5.1, §5.3 | Texto del PDF (pdftotext) |
| 2 | Astable clásico con RA/RB; la variante cargada desde la salida con diodos es derivación propia | s-oscilador | tlc555 | §6.3.2 | Texto del PDF (pdftotext); la variante NO está en la hoja |
| 3 | VF 2,8 a 3,6 V a 20 mA; IF máx. 30 mA; 100 mW; haz ±10° | s-calcular, s-caja | vlhw5100 | Parts table y tablas | Texto del PDF (pdftotext) |
| 4 | RDS(on) máx. 37 mΩ a 2,5 V; 30 V; compuerta ±12 V | s-mosfet | irlml6344 | Electrical characteristics | Texto del PDF (pdftotext) |
| 5 | IF(AV) 150 mA; VF ≤1 V a 10 mA | s-frecuencia | 1n4148 | Tablas | Texto del PDF (pdftotext) |

## semaforo-con-peaton
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | 40 mA máximo absoluto por pata; 6,0 V máximo de VCC | s-corriente, seguridad | atmega328p | §28.1 | Ubicación tomada de los temas de la rama, que la citan; no reabierta |
| 2 | Con millis() el programa no se frena y sigue leyendo entradas | s-programa-1 | blink-millis | página completa | WebFetch (resumen de la página) |
| 3 | Rebote medido: máximo 6,2 ms en los interruptores normales; 30 ms es margen propio | s-programa-2 | ganssle | Bounce Stats | Texto del PDF (pdftotext) |
| 4 | Moore/Mealy y estados | s-estados | mit-fsm | FSM abstraction | WebFetch (resumen de la página) |
