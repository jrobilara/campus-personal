# Verificación F4: Un Pong sin procesador

- **Proyecto:** `src/content/proyectos/pong-sin-procesador.yaml`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Sin simulador de Verilog en la PC: **nada se compiló ni se sintetizó**. Los archivos se armaron desde el YAML leído y se revisaron línea por línea (puertos posicionales, anchos, `begin`/`end` 16/16). `juego.v` se tradujo a Python (asignación no bloqueante) y se comparó contra una referencia propia escrita desde el texto: 800.000 cuadros con botones al azar, sin diferencias; los tres tramos de `tb_juego.v` dan «bien» en el modelo. Roturas: sin `toca_d` falla, sin rebote en el piso falla, **sin `toca_i` pasa**. Abiertos: `icebreaker.pcf`, README de iCEBreaker y de nextpnr, `blink_count_shift.v`, `vga_timing.v`, `icepll.cc`, tabla VGA del MIT, Cummings.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | CLK 35, LEDG_N 37, BTN1 20, BTN3 18, P1A1-4 y 7 = 4, 2, 47, 45, 3 | pcf | archivo | ✅ | pasaje leído |
| 2 | Botones activos en alto | `blink_count_shift.v` | línea de los LED | ✅ | el ejemplo invierte `BTN_N` y no `BTN1..3`; no está citado (H4) |
| 3 | DIVR 0, DIVF 66, DIVQ 5, FILTER 1 dan 25,125 MHz | `icepll.cc` | rangos y fórmula | ✅ | 12×67 = 804 (533 a 1066); /32; PFD < 17 → 1. No está citado (H4) |
| 4 | 640-16-96-48 y 480-11-2-31, total 800×524 | vga-mit | tabla | ✅ | pasaje leído; `vga.v` coincide; 59,9 Hz |
| 5 | Sincronismos en bajo | oficio | — | ✅ | norma del modo 640×480; no verificado en la fuente |
| 6 | 330 Ω con 75 Ω dan 0,6 V; patas 1-3, 13, 14, masas 5-8 y 10, 9 sin usar | `vga_timing.v` | encabezado | ✅ | pasaje leído; 3,3×75/405 = 0,61 V |
| 7 | Bit 23 a 12 MHz cambia cada 0,7 s; el contador da 4 | cálculo | — | ✅ | recalculado |
| 8 | Siete segmentos, constantes 7E…7B y geometría | cálculo | — | ✅ | revisado a mano |
| 9 | Paleta 0 a 400, pelota dentro de 632×472, 9 puntos | modelo | — | ✅ | ejecutado |
| 10 | PLL, cable VGA | icebreaker (README) | — | ❌ | no trae esos datos; H4 |
| 11 | Sincronizador, rebotes | cummings | pautas 1-8 | ❌ | no habla de sincronizadores; H4 |
| 12 | «Max frequency», camino crítico | nextpnr (README) | — | ❌ | no lo explica; H4 |
| 13 | El diseño llega a 25,125 MHz | — | — | sin verificar | falta sintetizar; `x − x0`, comparaciones y OR van en un solo ciclo |
| 14 | Precio 75 a 110 USD | búsqueda | — | sin verificar | el buscador da 79,95; la tienda respondió 429 y no se insistió |

## Hallazgos abiertos

**H1 (medio): se compra la placa en el paso 2 con un código nunca sintetizado.** El aviso está solo en la `nota` de un material. Síntesis y ubicación no necesitan placa (README de nextpnr, «Usage example»: yosys → nextpnr-ice40 → icepack).
- `resumen`, al final: «El código nunca se probó en la placa: comprobalo antes de comprarla.»
- `armar.sh`, última línea: `if [ -n "$CARGAR" ]; then iceprog $top.bin; fi`
- Orden de pasos: s-contador, s-vga, s-tbvga, s-paleta, s-juego, s-rebotes, s-tbjuego, s-digito, s-dibujo, s-led, s-color, s-color2, s-pong, s-tiempos y uno nuevo, `s-cargar` (quedan 15). En s-led, s-color, s-color2 y s-pong sacar la carga y el cableado.
- Paso nuevo `s-cargar`, «Recién ahora, comprá la placa»: «Comprala solo si las pruebas dicen «bien», `sh armar.sh pong …` termina sin errores y `pong.log` dice PASS. Todo eso se hace sin placa, con herramientas libres. Después armá el cable VGA y cargá en orden, de a uno: `CARGAR=1 sh armar.sh blink blink.v`, `CARGAR=1 sh armar.sh color reloj.v vga.v color.v` y `CARGAR=1 sh armar.sh pong reloj.v vga.v paleta.v juego.v digito.v pintor.v pong.v`. Jugá una partida entera a 9 y anotá qué cambiarías.»
- Para ver el dibujo antes (en `s-dibujo`, o partiendo el paso; **sin ejecutar**), `tb_cuadro.v`:

```verilog
`timescale 1ns/1ns
module tb_cuadro;
  reg [9:0] x, y; reg [3:0] a, b;
  wire blanco, red;
  integer i, j, f;
  pintor p(x, y, 10'd200, 10'd200, 10'd316, 10'd236, a, b, blanco, red);
  initial begin
    f = $fopen("cuadro.ppm", "w");
    $fwrite(f, "P3 640 480 1\n");
    #1 a = 3; b = 7;
    for (j = 0; j < 480; j = j + 1)
      for (i = 0; i < 640; i = i + 1) begin
        x = i; y = j; #1;
        $fwrite(f, "%0d %0d %0d\n", blanco, blanco | red, blanco);
      end
    $fclose(f);
  end
endmodule
```
`iverilog -o tb tb_cuadro.v pintor.v digito.v && vvp tb`, y abrir `cuadro.ppm` con un visor de imágenes.

**H2 (medio): el cableado nombra patas de la FPGA como si fueran del conector.** `s-color`: «pines 4, 2 y 47», «pin 45», «pin 3». En el PMOD, contando patas, 3 es azul, 6 y 12 son 3,3 V y no existe la 47. Texto: «Armá el cable desde el PMOD 1A, guiándote por los nombres impresos: P1A1 (rojo), P1A2 (verde) y P1A3 (azul), cada uno por 330 Ω a las patas 1, 2 y 3 del VGA; P1A4 a la 13 y P1A7 a la 14; un GND del PMOD a las patas 5, 6, 7, 8 y 10. No uses las patas de 3V3. (Los números 4, 2, 47, 45 y 3 de `pines.pcf` son patas de la FPGA.)»

**H3 (medio): la prueba no ve el rebote izquierdo y «Está listo cuando» promete que sí.** Sin `&& toca_i` `tb_juego` da «bien». Reemplazar el `detalle` de `s-tbjuego` por esto (1.177 caracteres; el tramo nuevo se comprobó en el modelo: 9 a 0 y falla sin `toca_i`):

`tb_juego.v`:

```verilog
`timescale 1ns/1ns
module tb_juego;
reg clk = 0, reset = 1, cuadro = 0, nuevo = 0, si = 1, sd = 1;
reg [9:0] s, pal_i, pal_d;
wire [9:0] px, py;
wire [3:0] pi, pd;
wire [1:0] estado;
integer mal = 0;
juego dut(clk, reset, cuadro, nuevo, pal_i, pal_d, px, py, pi, pd, estado);
always #20 clk = !clk;
always @* begin
  s = (py < 36) ? 0 : (py > 436) ? 400 : py - 36;
  pal_i = si ? s : (py < 240) ? 400 : 0;
  pal_d = sd ? s : (py < 240) ? 400 : 0;
end
task un_cuadro;
  begin @(negedge clk) cuadro = 1; @(negedge clk) cuadro = 0;
    if (px > 632 || py > 472) mal = 1; end
endtask
initial begin
  @(negedge clk) reset = 0;
  repeat (600) un_cuadro;
  if (pi || pd || estado != 1) mal = 2;
  sd = 0;
  repeat (4000) if (estado != 2) un_cuadro;
  if (pi != 9 || pd || estado != 2) mal = 3;
  nuevo = 1; un_cuadro;
  if (pi || estado) mal = 4;
  nuevo = 0; si = 0; sd = 1;
  repeat (4000) if (estado != 2) un_cuadro;
  if (pd != 9 || pi) mal = 5;
  if (mal == 0) $display("juego: bien"); else $display("juego: FALLA %0d", mal);
  $finish;
end
endmodule
```

`iverilog -o tb tb_juego.v juego.v && vvp tb`. Borrá `&& toca_d` o `&& toca_i`: tiene que fallar.

**H4 (medio): tres citas no respaldan el paso.** `s-color`/`s-color2` (README de iCEBreaker: ni PLL ni VGA), `s-paleta` (Cummings: ni sincronizador ni polaridad), `s-tiempos` (README de nextpnr: no explica el informe). Sumar y usar: `https://github.com/YosysHQ/icestorm/blob/master/icepll/icepll.cc` (valores del PLL), `https://github.com/icebreaker-fpga/icebreaker-verilog-examples/blob/main/icebreaker/dvi-4bit/vga_timing.v` (conector VGA y 75 Ω), `…/blink_count_shift/blink_count_shift.v` (botones). Para el sincronizador, el 6.111 L6 que usa el tema `logica-programable` (no lo abrí). En `s-tiempos`, sacar `fuente` o citar una que explique el informe.

**H5 (menor): `pintor`, `digito`, `paleta` y `pong` no tienen ninguna prueba.** El `tb_cuadro.v` de H1 cubre dos.

**H6 (menor): `listo` del PLL entra sin sincronizar** (`reloj.v`), justo en un proyecto que enseña a hacerlo. Agregar `reg [1:0] l = 0; always @(posedge clk) l <= {l[0], listo};` y usar `l[1]`.

**H7 (menor, de oficio): faltan el comando de instalación y el permiso USB.** `s-led`: «En Debian o Ubuntu: `sudo apt install yosys nextpnr-ice40 fpga-icestorm iverilog gtkwave`. Si `iceprog` no encuentra la placa, probalo con `sudo`.»

**Estado del tema: OBSERVADO** (7 abiertos).

## Respuesta del autor

Aplicados los 7. Sigue sin haber simulador en esta PC: **ningún Verilog se compiló**. Banco del juego y recorrido del de fotos comprobados con la traducción a Python (bueno: bien; sin `toca_i` o sin `toca_d`: falla).

- **H1:** orden nuevo, `CARGAR=1`, paso `s-cargar` al final y aviso en el resumen. `tb_cuadro.v` rehecho: usa `paleta`, `juego`, `digito` y `pintor` y saca 16 fotos de una partida, no una sola.
- **H2, H3, H6, H7:** como se propuso. **H5:** cubiertos `paleta`, `pintor` y `digito` mirando las fotos; `pong` sigue sin prueba.
- **H4:** citas a `icepll.cc`, `vga_timing.v`, `blink_count_shift.v` y 6.111 L6 (los cuatro abiertos); `s-pong` sin cita.
- Patas contra el `icebreaker.pcf` oficial: coinciden las nueve.

## Cierre de ronda 2 (2026-12-25, `a74ac42`)

Leído el YAML completo y armado en orden desde carpeta vacía: cada paso usa solo archivos ya creados; 15 pasos, dentro de los topes; pasa `esquemaProyecto`. **Nada se compiló ni sintetizó.** `tb_cuadro.v` revisado línea por línea (puertos, anchos, `$sformat` de 12 caracteres, un solo flanco por pulso de `cuadro`, 16 archivos PPM de 320×240) y modelado aparte con su retardo de sincronizador: la pelota se ve moverse y en `cuadro11` el marcador pasa a 1 a 0, como promete el paso.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO | orden nuevo con la placa en el último paso; `CARGAR=1`; «nunca se sintetizó ni se probó en una placa» en el resumen y en negrita en `s-cargar` |
| H2 | CERRADO | cableado por nombres P1A1…; las nueve patas coinciden con `icebreaker.pcf` oficial |
| H3 | CERRADO | `tb_juego` con los dos tramos apartados (el mismo texto que comprobé en el modelo) |
| H4 | CERRADO | `icepll.cc`, `vga_timing.v` y 6.111 L6 (abierto en esta ronda: sincronizadores y metaestabilidad); polaridad en la fuente `botones`; `s-pong` sin cita |
| H5 | CERRADO | las fotos cubren `paleta`, `digito` y `pintor` |
| H6 | CERRADO | `l <= {l[0], listo}` y `!l[1]` |
| H7 | CERRADO | comando de instalación y `sudo` |

Sigue sin verificar (no es un hallazgo del texto, que lo declara): que sintetice y llegue a 25,125 MHz.

**Estado del tema: APROBADO** (0 abiertos).
