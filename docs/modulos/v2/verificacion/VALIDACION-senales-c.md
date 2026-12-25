# Validación final: semiconductores, amplificar, potencia y lógica programable

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** b727370

| Tema | Veredicto | Graves | Medios | Menores |
|---|---|---|---|---|
| fisica-de-semiconductores | aprobado con arreglos | 0 | 3 | 1 |
| amplificar-con-transistores | aprobado con arreglos | 0 | 4 | 0 |
| electronica-de-potencia | aprobado con arreglos | 1 | 4 | 1 |
| logica-programable | aprobado con arreglos | 0 | 4 | 1 |

No encontré fórmulas ni cuentas equivocadas. Lo grave es de seguridad: el tema de potencia da a entender que con 12 V de entrada nada pasa de 12 V, y un elevador sin carga sí. Lo demás son casos que no se cierran, símbolos y sintaxis sin presentar, y dos choques de lógica programable con su prerrequisito. Las prácticas no cambian.

Por script: los 30 «Actual» aparecen una sola vez en su archivo, los cambios se aplican juntos sin pisarse, el encabezado de los cuatro temas (ya con los cambios) y sus `practica.yaml` se leen como YAML, y no queda ninguna cita sin su fuente. No corrí el esquema ni el build.

## Qué miré

- **Los 4 temas y sus prácticas**, leídos enteros.
- **Ejercicios rehechos (4 por tema):** huecos minoritarios (1000), termómetro (70 °C), conductividad tipo P (0,72 S/cm) y tensión por década (60 y 119 mV); ganancia con carga (95,4), punto Q (7,40 V), etapa intermedia y orden de la cadena; ciclo del elevador (33,3 %), inductancia (36,5 µH), reductor de 3,3 V (D 0,275; 53 µH; 2,8 µF; 75 mA) y conducción discontinua; frecuencia máxima (100 MHz), antirrebote (2,62 ms), asignación bloqueante y segmentación. Las respuestas estaban a la vista. Son únicas, y las tolerancias no aceptan los errores típicos.
- **Verilog:** antirrebote y banco modelados en Python (cambia en el flanco 18, como dice el texto) y máquina de estados recorrida. No hay simulador de Verilog en esta PC: no se compiló ni el código publicado ni el que propongo.
- **Simuladores, por código y no en pantalla:** diodo, MOSFET, divisor, PWM, RL, sumador, contador y `SimSenal` `espectro` (de `contenido-energia`) tienen los controles, rangos y lecturas que piden las consignas. En esta rama `espectro` todavía se ve «en construcción».
- **Citas abiertas hoy en su sitio:** OpenStax §9.5 y PVEducation; Fiore §9.2, §9.3 y resumen del cap. 9, y LM386 §9.2.1; SLVA057 §2.1, §2.2, §5.2 y §5.4, SLVA477 (ecs. 1 a 6) y SLYT490; Cummings (pautas). Respaldan lo que se les cuelga. En copia local de la verificación: 6.111 L5, L6 y L12, 6.884 L02 y Cong.
- **Seguridad:** fuentes de pared e inversores se explican y no se arman; el regulador, el parlante, la carga inductiva y la resistencia térmica están bien. Lo que falta está en P1, P2, A2 y P6.
- **Coherencia:** con `diodos-y-fuentes`, `transistores-como-llave`, `logica-digital` y `logica-secuencial`, y buscando los inversores en `energia`. Los choques están en F4, G1 y G3.

## Hallazgos

### F1 · MEDIO · «Hueco» nombra dos cosas distintas en tres renglones

`src/content/temas/electronica/fisica-de-semiconductores/tema.mdx`. La analogía llama «huecos» a la franja prohibida entre pisos y, en el párrafo siguiente, «hueco» al lugar vacío que camina. Es el término central del tema y quien lo ve por primera vez los mezcla.

**Actual:**

```text
y entre ellos hay huecos sin lugar para estacionar.
```

**Nuevo:**

```text
y entre piso y piso hay una franja prohibida, donde no se puede estacionar.
```

### F2 · MEDIO · Símbolos sin presentar, y una $n$ que cambia de significado

`src/content/temas/electronica/fisica-de-semiconductores/tema.mdx`. $\sigma$, $\mu_n$, $\mu_p$, S/cm, $D$, $k$ y $T$ se usan sin decir qué son. Y $n$, que en todo el tema es la concentración de electrones, en Shockley pasa a ser el factor de idealidad sin aviso. Son tres cambios.

En `src/content/temas/electronica/fisica-de-semiconductores/tema.mdx`:

**Actual:**

```text
$q = 1{,}6 \cdot 10^{-19}$ C<Cita
```

**Nuevo:**

```text
$\sigma$ es la conductividad, en siemens por centímetro (S/cm): cuanto más alta, mejor conduce. $\mu_n$ y $\mu_p$ son las movilidades de electrones y huecos, y $q = 1{,}6 \cdot 10^{-19}$ C es la carga del electrón<Cita
```

En `src/content/temas/electronica/fisica-de-semiconductores/tema.mdx`:

**Actual:**

```text
$D/\mu = kT/q$, unos 25 mV
```

**Nuevo:**

```text
$D/\mu = kT/q$. $D$ es el coeficiente de difusión (cuán rápido se desparraman), $k$ la constante de Boltzmann y $T$ la temperatura absoluta, en kelvin. Ese cociente es una tensión: unos 25 mV
```

En `src/content/temas/electronica/fisica-de-semiconductores/tema.mdx`:

**Actual:**

```text
y $n$ un factor entre 1 y 2<Cita
```

**Nuevo:**

```text
y $n$, acá, un factor entre 1 y 2 que depende del diodo (no es la concentración de electrones, aunque comparta la letra)<Cita
```

### F3 · MEDIO · «Lee cero», y el lector prueba y ve 0,6

`src/content/temas/electronica/fisica-de-semiconductores/tema.mdx`. Quien agarra el multímetro suele usar la posición de diodo, que inyecta corriente y muestra cerca de 0,6 V. Y con luz un diodo expuesto da tensión, como explica el propio tema en la celda solar. La trivia ya aclara «sin luz y en equilibrio»; el texto no.

**Actual:**

```text
¿lee 0,71 V? No: lee cero.
```

**Nuevo:**

```text
¿lee 0,71 V? No: en la escala de volts, a oscuras y todo a la misma temperatura, lee cero. (En la posición de diodo muestra cerca de 0,6 V, pero porque el multímetro le hace pasar corriente; criterio de oficio.)
```

### F4 · MENOR · Por debajo del umbral «no pasa nada»

`src/content/temas/electronica/fisica-de-semiconductores/tema.mdx`. Es lo que hace el modelo del simulador (corriente cero si la puerta no supera el umbral). `transistores-como-llave` dice que el umbral es donde ya circula una corriente diminuta, y habla de fugas en reposo.

**Actual:**

```text
Por debajo del umbral no hay canal y no pasa nada.
```

**Nuevo:**

```text
Por debajo del umbral no hay canal y el simulador marca cero; en un MOSFET real queda una corriente diminuta (criterio de oficio).
```

### A1 · MEDIO · El caso no se cierra: nunca se dice por qué suena deformado

`src/content/temas/electronica/amplificar-con-transistores/tema.mdx`. El caso pregunta por el susurro y por la deformación. La tabla explica el primero. Del segundo no hay nada, y sale con lo que el tema ya enseñó: con el transistor apagado del todo, por el parlante cambian como mucho los 0,8 mA de reposo, o sea $0{,}8 \cdot 8 = 6{,}4$ mV; y la señal del celular supera de largo los 10 mV de la «pequeña señal». Tampoco se dice cuál es la salida.

**Actual:**

```text
La última fila es el caso: la carga de 8 Ω aplasta el colector.
```

**Nuevo:**

```text
La última fila es el caso: la carga de 8 Ω aplasta el colector. Y también explica la deformación. Cuando la señal apaga el transistor, la corriente solo puede bajar los 0,8 mA que tenía en reposo: sobre 8 Ω son 6,4 mV, y ahí la onda se recorta. Además, un celular entrega cientos de milivolts (criterio de oficio), muy por encima de los 10 mV en los que la curva todavía parece una recta. Hace falta una etapa que entregue corriente, y es lo que viene más abajo.
```

### A2 · MEDIO (seguridad) · Clase AB sin decir que se puede embalar con el calor

`src/content/temas/electronica/amplificar-con-transistores/tema.mdx`. El tema recomienda diodos «mejor que un par de resistencias» y no dice por qué importa. Fiore (leído hoy) da las dos piezas: la polarización con diodos es más estable (§9.2, espejo de corriente) y un transistor bipolar que se calienta conduce más, hasta destruirse (§9.3, *thermal runaway*). Es la falla que quema las salidas caseras.

**Actual:**

```text
que imitan la juntura base-emisor mejor que un par de resistencias<Cita f="fiore-semi" loc="cap. 9, clase AB" />.
```

**Nuevo:**

```text
que imitan la juntura base-emisor mejor que un par de resistencias<Cita f="fiore-semi" loc="cap. 9, clase AB" />. No es un detalle: un transistor bipolar caliente conduce más, eso lo calienta más, y puede terminar destruido (**embalamiento térmico**, *thermal runaway*)<Cita f="fiore-semi" loc="§9.3" />. Los diodos van pegados a los transistores o a su disipador, para que se calienten con ellos y bajen la polarización a tiempo (criterio de oficio).
```

### A3 · MEDIO · Thévenin aparece de la nada y la cuenta no se muestra

`src/content/temas/electronica/amplificar-con-transistores/tema.mdx`. Busqué «Thévenin» en los `tema.mdx` del área: solo está acá, tampoco en `ohm-y-kirchhoff`. El lector recibe 0,80 y 0,85 mA sin poder rehacerlos. Rehechos: $0{,}88/(1000 + 8246/101) \cdot 100/101 = 0{,}80$ mA y, con $\beta = 300$, 0,85 mA.

**Actual:**

```text
Haciendo las cuentas con $V_{BE} = 0{,}7$ V y el equivalente de Thévenin del divisor (1,58 V y 8,2 kΩ), la corriente de colector queda
```

**Nuevo:**

```text
Para la cuenta, el divisor se reemplaza por algo que desde la base se ve igual: una fuente de 1,58 V (su salida sin carga) en serie con 8,2 kΩ (47 kΩ en paralelo con 10 kΩ). Es su **equivalente de Thévenin**. Con $V_{BE} = 0{,}7$ V la corriente de emisor es $I_E \approx (1{,}58 - 0{,}7)/(1000 + 8200/\beta)$: la $\beta$ solo pesa en el término chico. La de colector es apenas menor, y queda
```

### A4 · MEDIO · Impedancia de entrada, definida al revés de como se lee, y $r'_e$ sin nombre

`src/content/temas/electronica/amplificar-con-transistores/tema.mdx`. «Cuánto carga la etapa a la anterior» sugiere que más impedancia es más carga, y es lo contrario; dos párrafos después el seguidor se elogia por tenerla alta. $r'_e$ aparece solo como una cuenta. Son dos cambios.

En `src/content/temas/electronica/amplificar-con-transistores/tema.mdx`:

**Actual:**

```text
es cuánto "carga" la etapa a la anterior: el divisor
```

**Nuevo:**

```text
es la resistencia que la etapa le muestra a la señal que llega: cuanto más **baja**, más carga a la etapa anterior. Vale el divisor
```

En `src/content/temas/electronica/amplificar-con-transistores/tema.mdx`:

**Actual:**

```text
$V_T = kT/q$, unos 26 mV a temperatura ambiente<Cita
```

**Nuevo:**

```text
$r'_e$ es la resistencia que la juntura base-emisor le muestra a la señal, vista desde el emisor. $g_m$ va en siemens: 31 mS son 31 mA por volt. $V_T = kT/q$, unos 26 mV a temperatura ambiente<Cita
```

### P1 · GRAVE (seguridad) · Con 5 V de entrada, un elevador sin carga puede dar 50 V

`src/content/temas/electronica/electronica-de-potencia/tema.mdx`. El recuadro promete que todo se prueba con hasta 12 V, y el lector entiende que nada de lo que arme pasa de ahí. SLYT490 (abierto hoy, ecuación 2) hace la cuenta con 5 V de entrada y ciclo útil de 90 %: 50 V, y avisa que puede superar lo que aguantan las piezas y ser un peligro para quien lo usa. El texto solo dice «dañar el circuito». Son dos cambios.

En `src/content/temas/electronica/electronica-de-potencia/tema.mdx`:

**Actual:**

```text
Todo lo de este tema se prueba con fuentes comerciales cerradas de hasta 12 V o pilas.
```

**Nuevo:**

```text
Todo lo de este tema se prueba con fuentes comerciales cerradas de hasta 12 V o pilas. Ese límite es el de la **entrada**: un elevador puede sacar bastante más, así que no lo armes suelto, usá un módulo comercial con su control.
```

En `src/content/temas/electronica/electronica-de-potencia/tema.mdx`:

**Actual:**

```text
y la salida puede subir hasta dañar el circuito<Cita f="ti-slyt490" loc="introducción" />.
```

**Nuevo:**

```text
y la salida se dispara: con 5 V de entrada y un ciclo útil de 90 %, la cuenta ideal da 50 V. Eso puede superar lo que aguantan la llave, el diodo y los capacitores, y ser un peligro para vos<Cita f="ti-slyt490" loc="introducción, ecuación 2" />. El capacitor de salida puede seguir cargado después de desconectar: medilo antes de tocar (criterio de oficio).
```

### P2 · MEDIO · En conducción discontinua «deja de valer», y no se dice para dónde

`src/content/temas/electronica/electronica-de-potencia/tema.mdx`. El dato que le importa al lector es que la salida **sube**. Con la fórmula de SLVA057 §2.2 (abierta hoy), $V_o = V_i \cdot 2/(1 + \sqrt{1 + 4K/D^2})$ y $K$ baja con la carga: sin consumo tiende a los 12 V de entrada. Con $L$, $f$ y $D$ del tema y 1 kΩ da 10,9 V. Quien fije $D$ a mano y conecte algo de 5 V lo puede quemar.

**Actual:**

```text
y $V_o = D V_i$ **deja de valer**<Cita f="ti-slva057" loc="§2.2 y §2.3" />.
```

**Nuevo:**

```text
y $V_o = D V_i$ **deja de valer**<Cita f="ti-slva057" loc="§2.2 y §2.3" />. Si nadie corrige $D$, la salida **sube**: cuanto menos consume la carga, más se acerca a los 12 V de entrada. Con los números de arriba, una carga de 1 kΩ recibiría casi 11 V. Por eso un reductor con el ciclo útil fijo puede quemar lo que le conectes.
```

### P3 · MEDIO · La lista de pérdidas se olvida del diodo, que en el caso es la mayor

`src/content/temas/electronica/electronica-de-potencia/tema.mdx`. «Las hay de dos tipos» y en las dos se habla solo de la llave. Con los números del tema la llave conmuta con 24 mW, y el lector no puede entender de dónde salen los 0,56 W. SLVA057 §5.4 (abierta hoy) da la del diodo: $V_D I_o (1 - D)$; con 0,5 V son 0,29 W.

**Actual:**

```text
Elegir la frecuencia es un equilibrio:
```

**Nuevo:**

```text
El diodo también pierde mientras conduce: $V_D \, I_o \, (1 - D)$, con $V_D$ su caída<Cita f="ti-slva057" loc="§5.4" />. Con 0,5 V (un Schottky, número de ejemplo) son $0{,}5 \cdot 1 \cdot 0{,}583 = 0{,}29$ W: en el reductor del caso pesa más que la conmutación. Por eso muchos lo reemplazan por una segunda llave (reductor **síncrono**).

Elegir la frecuencia es un equilibrio:
```

### P4 · MEDIO · $V_o = D V_i$ vale con piezas ideales, y no se dice

`src/content/temas/electronica/electronica-de-potencia/tema.mdx`. El elevador sí aclara «ideal» y agrega el rendimiento; el reductor no. SLVA057 §2.1 (abierta hoy) llega a la fórmula poniendo en cero las caídas de la llave, el diodo y la bobina, y SLVA477, ecuación 1, usa $D = V_o/(\eta V_i)$. Quien arme uno con 42 % mide menos de 5 V y cree que falló.

**Actual:**

```text
Vale mientras la corriente de la bobina **no llega a cero**<Cita f="ti-slva057" loc="§2.1" />.
```

**Nuevo:**

```text
Vale mientras la corriente de la bobina **no llega a cero**, y sin contar las caídas de la llave, el diodo y la bobina<Cita f="ti-slva057" loc="§2.1" />. En uno real hace falta un ciclo útil algo mayor.
```

### P5 · MEDIO · Por qué la bobina tiene que aguantar el pico

`src/content/temas/electronica/electronica-de-potencia/tema.mdx`. La regla está, el motivo no, y es la falla típica de este circuito. SLVA057 §5.2 (abierta hoy) pide respetar la corriente nominal para que la bobina no se caliente ni se sature; el efecto de la saturación va como criterio de oficio.

**Actual:**

```text
La llave, el diodo y la bobina tienen que aguantar el pico, no la corriente media<Cita f="ti-slva477" />.
```

**Nuevo:**

```text
$I_o$ es la corriente de la carga. La llave, el diodo y la bobina tienen que aguantar el pico, no la corriente media<Cita f="ti-slva477" />. Una bobina pasada de corriente se calienta y se **satura**<Cita f="ti-slva057" loc="§5.2" />: el núcleo ya no puede guardar más, la inductancia se desploma y la corriente se dispara, con la llave en el camino (criterio de oficio).
```

### P6 · MENOR · Al elevador le faltan el diodo y el capacitor; $k$ sin presentar; el 7805 quema

`src/content/temas/electronica/electronica-de-potencia/tema.mdx`. Sin el diodo no se entiende por qué la salida no se descarga por la llave cerrada. $k$ aparece en la THD sin decir que es el número de armónico. Y el caso describe el regulador como «no lo podés tocar» sin decir que no se pruebe con el dedo. Son tres cambios.

En `src/content/temas/electronica/electronica-de-potencia/tema.mdx`:

**Actual:**

```text
al abrir, la tensión de la bobina se suma a la entrada:
```

**Nuevo:**

```text
al abrir, la tensión de la bobina se suma a la entrada y empuja corriente a la salida a través de un diodo. Mientras la llave está cerrada, el diodo impide que la salida se descargue por ella y el capacitor alimenta la carga:
```

En `src/content/temas/electronica/electronica-de-potencia/tema.mdx`:

**Actual:**

```text
los armónicos impares tienen amplitud $4/(\pi k)$
```

**Nuevo:**

```text
los armónicos impares tienen amplitud $4/(\pi k)$ veces la de la onda, con $k$ el número de armónico,
```

En `src/content/temas/electronica/electronica-de-potencia/tema.mdx`:

**Actual:**

```text
**sin disipador se protege cortando**.
```

**Nuevo:**

```text
**sin disipador se protege cortando**. Antes de cortar ya quema: no compruebes la temperatura con el dedo.
```

### G1 · MEDIO · La máquina de estados manda el código sobrante a VERDE y arranca en VERDE

`src/content/temas/electronica/logica-programable/tema.mdx`. `logica-secuencial`, el prerrequisito, enseña el mismo semáforo al revés: Rojo es 00 y el estado inicial, el código sobrante vuelve a Rojo, y hace falta un reset. Acá el `default` da luz verde ante un estado inválido, que es justo lo que no se hace. Tampoco se dice que `tic` tiene que durar un solo ciclo: si dura más, el semáforo avanza en cada flanco. El código nuevo usa los mismos códigos que aquel tema; recorrí los cuatro valores a mano: 0→1→2→0 y 3→0. Son dos cambios.

En `src/content/temas/electronica/logica-programable/tema.mdx`:

**Actual:**

```text
localparam VERDE = 2'd0, AMARILLO = 2'd1, ROJO = 2'd2;
reg [1:0] estado = VERDE;

always @(posedge clk)
  if (tic)                       // un pulso, por ejemplo una vez por segundo
    case (estado)
      VERDE:    estado <= AMARILLO;
      AMARILLO: estado <= ROJO;
      default:  estado <= VERDE; // cubre ROJO y el código que sobra
    endcase
```

**Nuevo:**

```text
localparam ROJO = 2'd0, VERDE = 2'd1, AMARILLO = 2'd2;
reg [1:0] estado = ROJO;         // arranca en el estado seguro

always @(posedge clk)
  if (tic)                       // dura un solo ciclo de reloj, por ejemplo una vez por segundo
    case (estado)
      ROJO:     estado <= VERDE;
      VERDE:    estado <= AMARILLO;
      default:  estado <= ROJO;  // cubre AMARILLO y el código que sobra
    endcase
```

En `src/content/temas/electronica/logica-programable/tema.mdx`:

**Actual:**

```text
El `default` cubre el valor que no usás (`2'd3`)<Cita f="mit6111-verilog" loc="L6, ejemplo de la máquina expendedora" />.
```

**Nuevo:**

```text
El `default` cubre el valor que no usás (`2'd3`)<Cita f="mit6111-verilog" loc="L6, ejemplo de la máquina expendedora" /> y lo manda a rojo, el estado seguro, como en la tabla de [lógica secuencial](/campus-personal/electronica/logica-secuencial/). El valor inicial escrito en el `reg` sirve en muchas FPGA; para volver a rojo cuando haga falta se agrega una entrada de reset (criterio de oficio).
```

### G2 · MEDIO · Seis bloques de Verilog y ninguna línea que explique cómo se lee

`src/content/temas/electronica/logica-programable/tema.mdx`. Es el salto que deja afuera al lector: programa, pero nunca vio `always @(posedge clk)`, `@(*)`, `reg`, `1'b0` ni `&cuenta`, y el ejercicio `e-fpga-nobloq` y los problemas los dan por sabidos. Además el recuadro dice que el orden de las líneas no es el orden en el tiempo, y el primer ejemplo muestra un caso en el que sí cambia el resultado. Fuentes abiertas en copia local: 6.111 L5 (bloques `always`) y 6.884 L02 (números y reducción); la forma de correr Icarus, en su documentación, hoy. Son cuatro cambios.

En `src/content/temas/electronica/logica-programable/tema.mdx`:

**Actual:**

```text
y no las mezcles en el mismo `always`<Cita f="cummings-nba" loc="pautas 1, 3 y 5" />. La diferencia se ve así:
```

**Nuevo:**

```text
y no las mezcles en el mismo `always`<Cita f="cummings-nba" loc="pautas 1, 3 y 5" />.

Lo mínimo para leer los ejemplos<Cita f="mit6111-verilog" loc="L5" /><Cita f="mit6884-verilog" loc="diapositivas 20 y 27" />:

- `always @(posedge clk)`: lo de adentro pasa en cada subida de `clk`. Describe flip-flops. `negedge` es la bajada.
- `always @(*)`: se recalcula cada vez que cambia algo de lo que lee. Describe lógica combinacional.
- `wire` es un cable. `reg` es lo que se asigna dentro de un `always`; a pesar del nombre, no siempre termina en un registro.
- `begin` y `end` hacen de llaves, y `[3:0]` es un grupo de 4 bits.
- `1'b0` es un 0 de un bit escrito en binario; `2'd3`, un 3 de dos bits escrito en decimal.
- `&cuenta`, con un solo dato, es el AND de todos sus bits: da 1 si están todos en 1.

La diferencia entre las dos asignaciones se ve así:
```

En `src/content/temas/electronica/logica-programable/tema.mdx`:

**Actual:**

```text
El orden de las líneas en el archivo no es el orden en el tiempo.
```

**Nuevo:**

```text
El orden de los bloques en el archivo no es el orden en el tiempo. Adentro de un mismo bloque, en cambio, el orden de las líneas puede cambiar qué circuito sale: lo vas a ver con `=` y `<=`.
```

En `src/content/temas/electronica/logica-programable/tema.mdx`:

**Actual:**

```text
genera el reloj y las entradas, y mira las salidas<Cita f="mit6884-verilog" />.
```

**Nuevo:**

```text
genera el reloj y las entradas, y mira las salidas<Cita f="mit6884-verilog" />. `initial` corre una vez al arrancar, `#5` espera 5 unidades de tiempo y `$display` imprime. La línea que empieza con `antirrebote` coloca una copia del módulo, llamada `dut`, con `N = 4`, y `.clk(clk)` une su entrada `clk` con el cable `clk` del banco.
```

En `src/content/temas/electronica/logica-programable/tema.mdx`:

**Actual:**

```text
Con un simulador libre como Icarus Verilog se compila y se corre antes de tocar la placa.
```

**Nuevo:**

```text
Con un simulador libre como Icarus Verilog se compila con `iverilog -o prueba antirrebote.v banco.v` y se corre con `vvp prueba`, antes de tocar la placa.
```

### G3 · MEDIO · La metaestabilidad «se resuelve»: choca con el prerrequisito

`src/content/temas/electronica/logica-programable/tema.mdx`. `logica-secuencial` dice que no se puede eliminar, solo hacer muy improbable, y la propia clase citada (6.111 L6, copia local) dice que evitarla es imposible. La trivia del tema ya lo dice bien («reducir el riesgo»).

**Actual:**

```text
Se resuelve pasándolo por dos registros en serie, que le dan tiempo a estabilizarse<Cita
```

**Nuevo:**

```text
No se puede eliminar, pero se vuelve muy improbable pasándolo por dos registros en serie, que le dan tiempo a estabilizarse<Cita
```

### G4 · MEDIO · La tabla micro, FPGA, GPU o ASIC: hay fuente, se cita y se recorta

`src/content/temas/electronica/logica-programable/tema.mdx`. **Decisión: se queda, con cita.** El apunte de E. Casas para ELEX 2117, clase 10, sección «Technology Selection» (p. 3, abierto hoy), compara justo software en un microcontrolador, lógica programable y ASIC por rendimiento, volumen, plazo, flexibilidad y riesgo. La fila de GPU la respalda Cornell CS 4787, clase 22, diapositivas 11 y 12 (abierta hoy): la misma función sobre muchos datos y memoria de mucho ancho de banda. Se saca lo que ninguna dice: «tiempos exactos o interfaces a medida» y «tareas en secuencia» como criterio de elección. Desaparece el rótulo «criterio de oficio» y la aclaración del final. Son dos cambios: el tramo entero y las fuentes.

En `src/content/temas/electronica/logica-programable/tema.mdx`:

**Actual:**

```text
La tabla es **criterio de oficio**, una orientación general: no sale de una fuente.

| Opción | Cuándo conviene |
|---|---|
| Microcontrolador | Tareas en secuencia, poco costo y cambios fáciles |
| FPGA | Muchas cosas a la vez, tiempos exactos o interfaces a medida |
| GPU | La misma operación sobre montañas de datos, con mucha memoria rápida |
| ASIC | Volúmenes grandes; caro de diseñar y después no se cambia |

De esa última fila, lo que sí está en la clase 12 es que el ASIC rinde en costo con volúmenes grandes y se arma con celdas estándar<Cita f="mit6111-fpga" />.
```

**Nuevo:**

```text
Se elige mirando cuánto rendimiento hace falta, cuántas unidades se van a fabricar y si el diseño todavía puede cambiar. Un **ASIC** es un chip fabricado para una sola tarea.

| Opción | Cuándo conviene |
|---|---|
| Microcontrolador | Alcanza con poco rendimiento o son pocas unidades: suele ser lo que menos cuesta desarrollar, y se cambia con una actualización<Cita f="casas-2117" loc="Technology Selection, p. 3" /> |
| FPGA | Hace falta más rendimiento que con software y son relativamente pocas unidades, o el diseño puede cambiar<Cita f="casas-2117" loc="Technology Selection, p. 3" /> |
| GPU | La misma función sobre muchísimos datos, con memoria de mucho ancho de banda<Cita f="cornell-4787" loc="diapositivas 11 y 12" /> |
| ASIC | Mucho rendimiento y volúmenes grandes: para la misma función es más rápido y gasta menos que una FPGA, pero desarrollarlo es mucho más caro, lleva meses y un error obliga a rehacerlo<Cita f="casas-2117" loc="Technology Selection, p. 3" /> |
```

En `src/content/temas/electronica/logica-programable/tema.mdx`:

**Actual:**

```text
  - id: uw-cdc
```

**Nuevo:**

```text
  - id: casas-2117
    tipo: curso-abierto
    autor: E. Casas
    titulo: "ELEX 2117 Digital Techniques 2, clase 10, Implementation Technologies"
    url: https://people.ece.ubc.ca/~edc/2117.jan2025/lec10.pdf
    edicion: Winter 2025
    ubicacion: "PLD Configuration y Technology Selection, p. 3"
    academica: true
  - id: cornell-4787
    tipo: curso-abierto
    autor: Cornell University
    titulo: "CS 4787, clase 22, ML Accelerators"
    url: https://www.cs.cornell.edu/courses/cs4787/2025fa/lectures/lecture22-slides.pdf
    edicion: Fall 2025
    ubicacion: "diapositivas 11 y 12, paralelismo y memoria de la GPU"
    academica: true
  - id: uw-cdc
```

### G5 · MENOR · Cargás la placa, la desenchufás y el diseño no está

`src/content/temas/electronica/logica-programable/tema.mdx`. El caso dice que las líneas «se convirtieron en circuitos», y el lector supone que quedan. La mayoría de las FPGA guarda la configuración en memoria volátil (Casas, «PLD Configuration», p. 3, abierto hoy). Usa la fuente que agrega G4.

**Actual:**

```text
Después se genera el archivo que se carga.
```

**Nuevo:**

```text
Después se genera el archivo que se carga. En la mayoría de las FPGA esa configuración se borra al cortar la energía y se vuelve a cargar en cada encendido, por ejemplo desde una memoria aparte<Cita f="casas-2117" loc="PLD Configuration, p. 3" />.
```

**Estado: APROBADOS CON ARREGLOS** (19 hallazgos, 30 cambios).

## Cierre (2026-12-25, director)

Los 30 cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
