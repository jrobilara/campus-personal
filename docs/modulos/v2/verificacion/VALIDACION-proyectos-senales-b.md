# Validación final: de 12 a 5 V, Pong y limones

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 669f6fc

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| de-12-a-5-sin-calentar | 0 | 2 | 1 |
| pong-sin-procesador | 0 | 1 | 1 |
| pila-de-limones | 0 | 0 | 2 |

**Conviene aplicar B1 y B2 antes de publicar** (son de seguridad). Los demás mejoran el resultado y no bloquean.

Los bloques son literales, con su sangría. Por script: cada «Actual» aparece una sola vez en su archivo, y los tres archivos con los 14 cambios puestos pasan `esquemaProyecto` (paso más largo: 1200 de 1200, `s-tbjuego`). Con los cambios, `prueba.py` del reductor da «bien». El Verilog **no se compiló**: no hay con qué en esta PC.

## Hallazgos

### B1 · MEDIO · El botón Stop de Thonny no apaga la llave

`src/content/proyectos/de-12-a-5-sin-calentar.yaml`, `s-abierto`. El paso enseña a apagar con `d(0)`, pero lo natural cuando algo sale mal es apretar Stop. Leí el puerto RP2 de MicroPython en GitHub: hasta v1.29.0 (la última publicada), el reinicio por software solo frena los primeros cuatro bloques de PWM, y GP15 está en el séptimo. El PWM sigue con el último ciclo útil: con `d(0.6)` y 47 Ω el modelo da 8,4 V en una salida que se cree apagada. El arreglo está en la rama principal (diciembre de 2026), todavía sin versión. `main.py` no tiene el problema: su `finally` pone el ciclo en 0. Sacar el USB sí apaga, por los 10 kΩ a masa.

**Actual:**

```text
`d(0)`, sacá el USB y después los 12 V. Subí el programa
```

**Nuevo:**

```text
`d(0)`, sacá el USB y después los 12 V. **El botón Stop de Thonny no apaga la llave:** el PWM puede seguir con el último valor. Si no llegás a escribir `d(0)`, sacá el USB. Subí el programa
```

### B2 · MEDIO · Pasar el multímetro de corriente a tensión hace un corto, y nadie lo avisa

`src/content/proyectos/de-12-a-5-sin-calentar.yaml`, `s-lineal`. El paso pide medir corriente y tensión con el mismo aparato. Si la punta queda en el borne de A y se la apoya entre salida y masa, es casi un cable. En el lineal corta el propio 7805 (unos 2 A); en el reductor es el corto que Seguridad prohíbe: con el modelo del paso, a ciclo fijo de 0,45 sobre 0,05 Ω, tiende a unos 19 A, contra 11 A del MOSFET y 1,5 A de la bobina. Va en el mismo cambio el dedo sobre el disipador: 3,5 W con uno chico de 20 °C/W son 70 °C por encima del ambiente. El tema `electronica-de-potencia` dice «no compruebes la temperatura con el dedo» y la Seguridad de este proyecto, «sin tocarlas».

**Actual:**

```text
      Medí tensión de entrada, corriente de entrada (multímetro en serie, en A), tensión de salida
```

**Nuevo:**

```text
      **Antes de pasar el multímetro de A a V, desenchufá y cambiá la punta roja al borne V.** En A es casi un cable: apoyado entre salida y masa hace un corto. Poné las puntas siempre con la fuente desenchufada.

      Medí tensión de entrada, corriente de entrada (multímetro en serie, en A), tensión de salida
```

**Actual:**

```text
Tocá el disipador con cuidado a los dos minutos y anotá. La resistencia de 10 Ω también quema.
```

**Nuevo:**

```text
A los dos minutos anotá cuánto calienta el disipador **sin tocarlo**: con la termocupla del multímetro, si trae, o acercando la mano a unos centímetros. Puede pasar los 80 °C, y la resistencia de 10 Ω también quema.
```

**Actual:**

```text
      Compará también la temperatura a los 5 minutos: MOSFET, diodo, bobina y regulador lineal.
```

**Nuevo:**

```text
      Compará también la temperatura a los 5 minutos, otra vez sin tocar: MOSFET, diodo, bobina y regulador lineal. Con un solo multímetro, cada cambio de A a V va con todo apagado, en el orden de siempre.
```

### B3 · MENOR · Dos metales con tensión que parecen libres

`src/content/proyectos/de-12-a-5-sin-calentar.yaml`, `s-etapa`. Con la entrada B (pata 4) a masa, la salida B (pata 5) queda en 12 V, porque el TC4426 invierte (hoja, tabla 3-1). Quien lleve a masa «todo lo que sobra» pone el driver en corto. Y la aleta del MOSFET está unida al drenador: atornillada al disipador del 7805, que está a masa, al conmutar pone los 12 V en corto.

**Actual:**

```text
7 (salida) con 10 Ω a la compuerta. IRF9Z24, de frente y con las patas abajo: compuerta, drenador, fuente.
```

**Nuevo:**

```text
7 (salida) con 10 Ω a la compuerta; la 5 no se conecta: queda a 12 V. IRF9Z24, de frente y con las patas abajo: compuerta, drenador, fuente; la aleta es el drenador, que no toque nada.
```

### P1 · MEDIO · La partida puede reiniciarse sola antes de que se vea quién ganó

`src/content/proyectos/pong-sin-procesador.yaml`, `s-juego`, `s-tbjuego` y `s-cargar`. La partida nueva empieza si los dos botones están apretados en un cuadro de FIN, y en este juego se juega con el botón apretado. Si los dos lo tienen así en el último punto, a 1/60 de segundo el marcador vuelve a 0 a 0. Con el cambio, FIN espera 63 cuadros (un segundo), y el banco lo comprueba. Traducido a Python con asignación no bloqueante: el banco nuevo da «bien» con el código nuevo y falla con el publicado. **No se compiló.** El paso del banco queda en 1200 caracteres justos. Son cuatro cambios y van juntos.

**Actual:**

```text
          if (reset || (estado == FIN && cuadro && nuevo)) begin
```

**Nuevo:**

```text
          if (reset || (estado == FIN && cuadro && nuevo && espera == 63)) begin
```

**Actual:**

```text
          end else if (cuadro) begin
            if (estado == SAQUE) begin
```

**Nuevo:**

```text
          end else if (cuadro) begin
            if (estado == FIN && espera != 63) espera <= espera + 1;
            if (estado == SAQUE) begin
```

**Actual:**

```text
        if (pi != 9 || pd || estado != 2) mal = 3;
        nuevo = 1; un_cuadro;
        if (pi || estado) mal = 4;
```

**Nuevo:**

```text
        nuevo = 1; un_cuadro;
        if (pi != 9 || pd || estado != 2) mal = 3;
        repeat (70) un_cuadro; if (pi || estado) mal = 4;
```

**Actual:**

```text
al terminar, apretá los dos.
```

**Nuevo:**

```text
al terminar, esperá un segundo y apretá los dos.
```

### P2 · MENOR · El costo mínimo es menor que la placa sola

`src/content/proyectos/pong-sin-procesador.yaml`, `costo`. El buscador muestra la iCEBreaker V1.1a a 79,95 USD en la tienda del fabricante (la página respondió 429 y no insistí; el verificador vio el mismo número). Con envío, conector y cable, 75 no alcanza. El rango nuevo es estimación mía.

**Actual:**

```text
costo: { usdMin: 75, usdMax: 110,
```

**Nuevo:**

```text
costo: { usdMin: 90, usdMax: 130,
```

### L1 · MENOR · La separación de los electrodos puede no cambiar casi nada, y el texto no prepara para eso

`src/content/proyectos/pila-de-limones.yaml`, `s-geometria`, `s-interna` y «Está listo cuando». La $r$ medida suma el jugo y lo que frena la reacción en los electrodos; acercarlos baja solo la primera parte (criterio de oficio). Quien mida casi lo mismo va a creer que hizo algo mal, y el criterio le exige explicar una diferencia. Además «el paso siguiente» es la curva, no la geometría. Son tres cambios.

**Actual:**

```text
la geometría va a importar mucho en el paso siguiente.
```

**Nuevo:**

```text
la geometría vuelve cuando midas la resistencia interna.
```

**Actual:**

```text
¿Cuál cambia más $r$? Calculá
```

**Nuevo:**

```text
¿Cuál cambia más $r$? (Esa $r$ junta el jugo y lo que frena la reacción en los electrodos: si acercarlos casi no la mueve, manda lo segundo.) Calculá
```

**Actual:**

```text
en dos separaciones distintas y podés explicar la diferencia"
```

**Nuevo:**

```text
en dos separaciones distintas y podés explicar la diferencia, o por qué casi no la hubo"
```

### L2 · MENOR · El ensayo de una semana aparece recién en el paso 6

`src/content/proyectos/pila-de-limones.yaml`, `s-celda`. El proyecto dice 2 a 4 horas y no se puede cerrar sin las fotos de los clavos, que tardan siete días. Si los vasos se arman el primer día, corren a la par.

**Actual:**

```text
      Amasá un limón sobre la mesa
```

**Nuevo:**

```text
      Hoy mismo armá también los cuatro vasos de «La misma química, ahora en contra»: tardan una semana y así corren a la par.

      Amasá un limón sobre la mesa
```

## Qué se comprobó

- **Reductor, rehecho:** rizado 0,63 A, límite de continua 0,31 A (16 Ω), pico 0,82 A, 5,07 V con D = 0,45 y 10 Ω. Pérdidas estimadas a 0,5 A: unos 0,3 W, cerca de 89 %; el «80 a 90 %» es creíble. Lineal: 41 %. Compuerta: 12 V de los 20 que aguanta; 3,0 V a la entrada del driver contra 2,4 de mínimo. ADC: 2,8 V con 12 V en la salida.
- **Errores de armado, por análisis:** drenador y fuente cruzados (unos 11 V, el paso lo dice); MOSFET puesto al revés (compuerta y fuente cruzadas: queda abierto, 0 V); diodo al revés (el primer encendido da 0 V igual y recién hace corto al conmutar: por eso importa la prueba con el tester, que ya está); llave pegada con 10 Ω (1,2 A y 13 a 14 W, sobre una de 25 W; el fusible de 1 A puede tardar); sin masa común o sin USB, la entrada queda en bajo por los 10 kΩ.
- **Verilog, leído línea por línea:** sin latches (el `case` tiene `default`), anchos sin desborde en las comparaciones, puertos por posición en orden, cruce del `listo` del PLL y de los botones con dos flip-flops, reinicio que cubre los registros sin valor inicial. Contra los archivos oficiales: las nueve patas (`icebreaker.pcf`), nombres y parámetros de `SB_PLL40_PAD` (biblioteca iCE40 de Yosys), que `PLLOUT_SELECT` puede faltar, y los rangos de `icepll.cc` (VCO de 804 MHz entre 533 y 1066).
- **Juego:** `juego.v` se tradujo a Python leyendo el archivo extraído, y se repitió a mano el recorrido de `tb_juego.v`. Con P1: bien; con el código publicado, sin `toca_i` o sin `toca_d`: falla.
- **¿Queda claro que no se probó en una placa?** Sí: resumen, nota de materiales y negrita en `s-cargar`, y la placa se compra en el último paso.
- **Armado en orden:** ningún paso usa un archivo que todavía no se creó.
- **Limones:** r de la medición publicada, 1,73 kΩ; potencia máxima, unos 0,12 mW; para 5 W, unos 42.000 limones. Tres en serie dejan unos 0,2 mA para el LED: débil, como avisa. Alcanzan los clavos y las pinzas de la lista. Lo que se toca y se tira está bien dicho.
- **Conceptos:** coinciden con los tres temas, salvo el disipador (B2).
- **¿Vale la pena?** Sí, los tres: comparar tus mediciones con el modelo, ver el Pong en fotos antes de gastar y la cuenta del cargador a limones son los mejores momentos.

## Fuentes abiertas

- de-12-a-5-sin-calentar: SLVA057 §2.1 a 2.3 y TC4426 §3 (del texto ya bajado); IRF9Z24 y LM7805, por búsqueda. Aparte, `machine_pwm.c` y `main.c` de MicroPython (rama principal y v1.22 a v1.29).
- pong-sin-procesador: `icebreaker.pcf`, tabla VGA del MIT, `icepll.cc`.
- pila-de-limones: ExpEYES (0,9 V y 0,33 V con 1 kΩ). §17.6 de OpenStax, solo se confirmó que el texto bajado es esa sección.

## Qué no se comprobó

- Nada de hardware: ni el reductor, ni la placa, ni los limones.
- Que el Verilog compile, sintetice y llegue a 25,125 MHz.
- El comportamiento de Stop en una Pico real: sale de leer el código de MicroPython.
- Goodisman (403) y la tienda de la iCEBreaker (429) no dejaron entrar y no se insistió. El costo y las horas son criterio.

Estado: OBSERVADA · 7 abiertos

## Cierre (2026-12-25, director)

Los 14 cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
