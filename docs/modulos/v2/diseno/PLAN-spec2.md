# Plan · SPEC-2: Electrónica como carrera (11 temas, 7 proyectos, 2 simuladores)

> Lo escribió el planificador de contenido (2026-12-24). Completa `SPEC-2.md`. Valen `BRIEF-ESCRITORES-V2.md` y `CONTRATO-V2.md`; las props de los simuladores nuevos están en (d).
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre y confirma capítulo y sección.
> `Exx` = materia de Ingeniería Electrónica, **siempre solo por nombre**: el plan no trae contenidos. No escribir qué pide cada materia.

## (a) Los 11 temas

Área nueva `senales-control`, "Señales, control y comunicaciones": *cómo se describe una señal, cómo se la limpia, cómo se gobierna una máquina y cómo viaja la información.* `exigeCasoDeGuardia: false`. Los slugs y el orden de esta tabla quedan fijados.

| Orden | Tema | Título | Materias |
|---|---|---|---|
| 1 | `senales-control/senales-y-sistemas` | Señales y sistemas: qué le hace una caja a lo que entra | E09 |
| 2 | `senales-control/fourier-y-laplace` | Fourier y Laplace: cambiar de idioma para que sea fácil | E09, E24 |
| 3 | `senales-control/filtros-digitales` | Filtros y procesamiento digital | E29 |
| 4 | `senales-control/control-y-pid` | Control realimentado y PID | E31 |
| 5 | `senales-control/modulacion-y-comunicaciones` | Modulación: mandar información por el aire o por un cable | E26 |
| 6 | `senales-control/lineas-y-antenas` | Líneas de transmisión y antenas | E20, E26 |
| 14 | `electronica/fisica-de-semiconductores` | Física de los semiconductores: por qué el silicio | E13, E17 |
| 15 | `electronica/amplificar-con-transistores` | Amplificar con transistores | E19, E32 |
| 16 | `electronica/electronica-de-potencia` | Electrónica de potencia: fuentes conmutadas e inversores | E34 |
| 17 | `electronica/logica-programable` | Lógica programable: FPGA y descripción de hardware | E29 |
| 12 | `matematica-fisica/quimica-para-electronica` | Química para electrónica: enlaces, pilas y corrosión | E10 |

### Señales y sistemas: qué le hace una caja a lo que entra

`senales-control/senales-y-sistemas` · orden 1 · nivel `intermedio`

- **Caso real:** Aplaudís una vez en un baño azulejado y después en tu pieza llena de ropa. El aplauso es el mismo. Con esos dos ecos podés calcular cómo sonaría cualquier canción en cada lugar.
- **No puede faltar:** señal continua y discreta; energía y potencia; escalón e impulso; sistema lineal e invariante en el tiempo (LTI) y cómo se prueba cada propiedad; causalidad y estabilidad; respuesta al impulso; convolución, primero como suma de ecos y después con la fórmula; respuesta al escalón; sistemas en cascada; por qué una senoide sale senoide de la misma frecuencia.
- **Errores típicos:** creer que "lineal" es que el gráfico sea una recta (y = 2x + 1 no es lineal en este sentido); dar vuelta la señal equivocada y perderse en los índices; aplicar convolución a un sistema que satura; confundir la respuesta al impulso con la respuesta al escalón.
- **Solo por nombre (Ingeniería Electrónica):** E09 Análisis de Señales y Sistemas. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `matematica-fisica/senales-frecuencia-ruido`, `matematica-fisica/integrales-y-edo`.
- **Simulador:** SimSenal `convolucion`.
- **Fuentes candidatas:**
  - Oppenheim y Willsky, *Signals and Systems*, 2.ª ed., cap. 1 y 2
  - MIT OCW 6.003 *Signals and Systems*
  - Smith, *The Scientist and Engineer's Guide to DSP* (libre), cap. 5 a 7
- **Sin repetir:** `senales-frecuencia-ruido` ya explica senoide, espectro, muestreo, alias, SNR y capacidad: acá se remite. Lo nuevo es el **sistema**.

### Fourier y Laplace: cambiar de idioma para que sea fácil

`senales-control/fourier-y-laplace` · orden 2 · nivel `avanzado`

- **Caso real:** Un transformador zumba y el micrófono muestra picos en 100, 200 y 300 Hz. En el tiempo es un garabato. En frecuencia es una lista de tres sospechosos.
- **No puede faltar:** serie de Fourier de una señal periódica y sus coeficientes; armónicos de la onda cuadrada y su decaimiento; fenómeno de Gibbs; de la serie a la transformada; convolución en el tiempo es producto en frecuencia; distorsión armónica total; Laplace como Fourier con amortiguamiento; función de transferencia; polos y ceros; polos a la izquierda y estabilidad (sistema causal); resolver un RC o un RLC con Laplace; diagrama de Bode.
- **Errores típicos:** "más armónicos eliminan el pico de Gibbs" (lo angostan, no lo bajan); olvidar la fase; aplicar el teorema del valor final a un sistema inestable; ignorar las condiciones iniciales; creer que Laplace sirve solo para pasar exámenes.
- **Solo por nombre (Ingeniería Electrónica):** E09 Análisis de Señales y Sistemas; E24 Teoría de los Circuitos II. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `senales-control/senales-y-sistemas`, `electronica/alterna-y-rlc`, `matematica-fisica/integrales-y-edo`.
- **Simulador:** SimSenal `espectro` ; SimTransitorio `filtro` (Bode de un polo).
- **Fuentes candidatas:**
  - Oppenheim y Willsky, cap. 3, 4 y 9
  - MIT OCW 18.03SC *Differential Equations*, unidades de Fourier y de Laplace
  - Osgood, *Lectures on the Fourier Transform and Its Applications* (curso EE261 de Stanford)
  - Smith, cap. 13 y 32
- **Sin repetir:** El refuerzo de `senales-frecuencia-ruido` ya trae la transformada discreta, la resolución fs/N y la fuga espectral; `integrales-y-edo` resuelve el RC a mano. No repetirlos: comparar los dos caminos.

### Filtros y procesamiento digital

`senales-control/filtros-digitales` · orden 3 · nivel `intermedio`

- **Caso real:** Tu balanza casera baila entre 498 y 503 gramos. Promediás las últimas 50 lecturas y queda quieta, pero ahora tarda dos segundos en enterarse de que pusiste algo encima.
- **No puede faltar:** ecuación en diferencias; FIR e IIR; promedio móvil y exponencial con su respuesta en frecuencia; retardo contra suavizado; diseño por ventana; fase lineal; transformada Z como el Laplace de lo discreto, polos dentro del círculo unidad; FFT: qué calcula y cuánto cuesta; mediana móvil contra picos; efecto de los enteros y del redondeo; elegir filtro según lo que se quiera cuidar.
- **Errores típicos:** creer que el promedio móvil es un buen filtro de frecuencias (es bueno en el tiempo); querer sacar un alias con un filtro digital después de muestrear; medir el retardo en muestras y leerlo como segundos; usar una IIR sin mirar estabilidad ni redondeo.
- **Solo por nombre (Ingeniería Electrónica):** E29 Técnicas Digitales III. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `senales-control/senales-y-sistemas`, `senales-control/fourier-y-laplace`, `electronica/adc-dac-y-pwm`.
- **Simulador:** SimSenal `convolucion` (promedio y exponencial) ; SimMuestreo `aliasing` (lo que el filtro digital ya no arregla).
- **Fuentes candidatas:**
  - Smith, cap. 14 a 21
  - MIT OCW RES.6-008 *Digital Signal Processing*
  - Oppenheim y Schafer, *Discrete-Time Signal Processing*, cap. 5 a 7
  - Harris, "On the Use of Windows for Harmonic Analysis with the Discrete Fourier Transform", *Proceedings of the IEEE*, 1978, DOI 10.1109/PROC.1978.10837

### Control realimentado y PID

`senales-control/control-y-pid` · orden 4 · nivel `intermedio`

- **Caso real:** Ponés la ducha tibia, sale fría, abrís más la caliente, sigue fría, abrís más. A los diez segundos te quemás. No fuiste torpe: fuiste un controlador con retardo.
- **No puede faltar:** lazo abierto y lazo cerrado; referencia, error, actuador, planta y perturbación; por qué realimentar corrige lo que no se previó; ganancia proporcional y error que queda; acción integral y derivativa, cada una con lo que arregla y lo que rompe; retardo y oscilación; estabilidad: polos y margen de fase en idea; saturación e integral que se infla (windup); PID en código con período fijo; un método de ajuste y sus límites.
- **Errores típicos:** "más ganancia es más precisión" (hasta que oscila); derivar un sensor ruidoso sin filtrar; olvidar la saturación; ajustar los tres parámetros a la vez; creer que el PID sirve para cualquier planta.
- **Solo por nombre (Ingeniería Electrónica):** E31 Sistemas de Control. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `senales-control/senales-y-sistemas`, `matematica-fisica/integrales-y-edo`.
- **Simulador:** SimControl `lazo` (abre) y `pid`.
- **Fuentes candidatas:**
  - Åström y Murray, *Feedback Systems* (libre, de los autores), capítulos de introducción y de control PID
  - MIT OCW 2.004 *Dynamics and Control II*
  - Ziegler y Nichols, "Optimum Settings for Automatic Controllers", *Transactions of the ASME*, 1942, DOI 10.1115/1.4019264
  - Ogata, *Modern Control Engineering*
- **Sin repetir:** Se entiende sin Laplace; la función de transferencia va en un `<Profundizar>` que remite a `fourier-y-laplace`.

### Modulación: mandar información por el aire o por un cable

`senales-control/modulacion-y-comunicaciones` · orden 5 · nivel `intermedio`

- **Caso real:** Prendés la licuadora con la radio puesta. En AM el motor tapa al locutor; en FM casi no se nota. Las dos llevan la misma voz, escondida en lugares distintos de la onda.
- **No puede faltar:** por qué se modula: tamaño de antena y compartir el aire; portadora y moduladora; AM: bandas laterales, índice y sobremodulación; FM: desviación, índice y regla de Carson; superheterodino en una idea; ASK, FSK, PSK y QAM; constelación; símbolos por segundo contra bits por segundo; Eb/N0 y tasa de error; multiplexar en frecuencia, en tiempo y por código; OFDM en una idea; código corrector en una idea.
- **Errores típicos:** confundir baudios con bits por segundo; "FM llega más lejos porque es FM" (dependen de la frecuencia, la potencia y el ancho de banda); creer que en AM la portadora lleva la información; pensar que Carson da un límite exacto; "más símbolos en la constelación siempre es más rápido".
- **Solo por nombre (Ingeniería Electrónica):** E26 Sistemas de Comunicaciones. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `senales-control/fourier-y-laplace`, `matematica-fisica/senales-frecuencia-ruido`.
- **Simulador:** SimSenal `modulacion`.
- **Fuentes candidatas:**
  - MIT OCW 6.02 *Introduction to EECS II: Digital Communication Systems*
  - Haykin y Moher, *Communication Systems*
  - Proakis y Salehi, *Digital Communications*
  - Carson, "Notes on the Theory of Modulation", *Proceedings of the IRE*, 1922, DOI 10.1109/JRPROC.1922.219793
- **Sin repetir:** La capacidad de Shannon ya está en `senales-frecuencia-ruido` y la historia de la radio, en `radio-satelites-y-gps`: se enlazan.

### Líneas de transmisión y antenas

`senales-control/lineas-y-antenas` · orden 6 · nivel `avanzado`

- **Caso real:** Dos placas se hablan perfecto con un cable de 10 centímetros. Con uno de 3 metros llegan datos falsos. El multímetro dice que el cable está sano, y es verdad: el problema es que la señal rebota en la punta.
- **No puede faltar:** cuándo un cable deja de ser "un cable" (largo comparable con la longitud de onda o con el tiempo de subida); impedancia característica, que no se mide con el multímetro; velocidad de propagación; reflexión y coeficiente Γ; onda estacionaria y ROE; adaptar y el transformador de cuarto de onda; par trenzado, coaxil y fibra; reflectometría; antena: dipolo de media onda, ganancia, patrón y polarización; Friis y pérdida en espacio libre; dBm; zona de Fresnel.
- **Errores típicos:** medir 50 Ω con el multímetro en un coaxil; "la antena con más ganancia amplifica" (concentra); aplicar Friis pegado a la antena o con obstáculos; creer que más ROE siempre quema el equipo; sumar dBm como si fueran watts.
- **Solo por nombre (Ingeniería Electrónica):** E20 Medios de Enlace; E26 Sistemas de Comunicaciones. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `matematica-fisica/campos-electromagneticos`, `electronica/alterna-y-rlc`, `senales-control/modulacion-y-comunicaciones`.
- **Simulador:** SimSenal `linea` ; SimEscala (largos de onda contra largos de cable).
- **Fuentes candidatas:**
  - Ellingson, *Electromagnetics*, vol. 1 y 2 (libro abierto, Virginia Tech)
  - MIT OCW 6.013 *Electromagnetics and Applications*
  - Pozar, *Microwave Engineering*, cap. 2
  - Friis, "A Note on a Simple Transmission Formula", *Proceedings of the IRE*, 1946, DOI 10.1109/JRPROC.1946.234568
- **Sin repetir:** `campos-electromagneticos` cierra en la onda electromagnética: arrancar desde ahí. Todo a nivel de recepción; transmitir puede exigir licencia.

### Física de los semiconductores: por qué el silicio

`electronica/fisica-de-semiconductores` · orden 14 · nivel `avanzado`

- **Caso real:** El silicio puro casi no conduce. Le cambiás un átomo cada diez millones y conduce cientos de miles de veces mejor. Toda la electrónica vive de esa impureza puesta a propósito.
- **No puede faltar:** bandas de energía y salto prohibido en metal, semiconductor y aislante; electrones y huecos; portadores intrínsecos y temperatura; dopaje N y P; n·p = nᵢ² en equilibrio; arrastre, difusión y movilidad; juntura en equilibrio: zona de carga espacial y potencial interno; de dónde sale la exponencial del diodo; por qué la caída baja con la temperatura; efecto fotoeléctrico interno, LED y celda solar; campo que forma el canal del MOSFET; salto directo e indirecto.
- **Errores típicos:** "el hueco es una partícula como el protón"; creer que dopar carga eléctricamente al material; "el silicio conduce peor con calor, como un metal"; suponer que el potencial interno se puede medir con un multímetro; creer que cualquier semiconductor emite luz igual de bien.
- **Solo por nombre (Ingeniería Electrónica):** E13 Física Electrónica; E17 Dispositivos Electrónicos. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `electronica/diodos-y-fuentes`, `electronica/transistores-como-llave`, `matematica-fisica/campos-electromagneticos`.
- **Simulador:** SimSemiconductor `diodo` ; SimSemiconductor `mosfet` (umbral).
- **Fuentes candidatas:**
  - MIT OCW 6.012 *Microelectronic Devices and Circuits*
  - OpenStax *University Physics* vol. 3, cap. 9 (materia condensada)
  - Van Zeghbroeck, *Principles of Semiconductor Devices* (libre, Universidad de Colorado)
  - Streetman y Banerjee, *Solid State Electronic Devices*
- **Sin repetir:** `diodos-y-fuentes` da la juntura sin cuántica y la curva I-V; `del-transistor-al-chip`, la historia. Acá va el porqué.

### Amplificar con transistores

`electronica/amplificar-con-transistores` · orden 15 · nivel `avanzado`

- **Caso real:** Conectás el celular a un parlante suelto y apenas se oye. Entre los dos ponés un transistor y dos resistencias, y suena. También suena horrible: falta entender el punto de trabajo.
- **No puede faltar:** polarización y punto Q; recta de carga; pequeña señal como recta tangente; transconductancia, gₘ = I_C/V_T en el BJT; emisor común con ganancia ≈ −gₘ·R_C y degeneración de emisor; seguidor y para qué sirve si no amplifica tensión; impedancias de entrada y de salida, y etapas en cadena; par diferencial y espejo de corriente en idea; clases A, B, AB y D con rendimiento y distorsión de cruce; respuesta en frecuencia; realimentación para cambiar ganancia por linealidad.
- **Errores típicos:** calcular la polarización con la β típica; "amplificar crea energía" (la pone la fuente); medir la ganancia sin la carga; usar el modelo de pequeña señal con señales grandes; olvidar que en saturación (BJT) no amplifica, y que "saturación" quiere decir lo contrario en un MOSFET.
- **Solo por nombre (Ingeniería Electrónica):** E19 Electrónica Aplicada; E32 Electrónica Aplicada III. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `electronica/transistores-como-llave`, `electronica/amplificadores-operacionales`.
- **Simulador:** SimSemiconductor `mosfet` (región de saturación y recta de carga) ; SimCircuito `divisor` (polarización con y sin carga).
- **Fuentes candidatas:**
  - Sedra y Smith, *Microelectronic Circuits*, capítulos de amplificadores con BJT y MOSFET
  - Horowitz y Hill, *The Art of Electronics*, 3.ª ed., cap. 2 y 3
  - Fiore, *Semiconductor Devices: Theory and Application* (libro abierto)
  - MIT OCW 6.002, clases de pequeña señal
- **Sin repetir:** `transistores-como-llave` cubre corte, saturación y MOSFET de potencia: acá solo la zona del medio.

### Electrónica de potencia: fuentes conmutadas e inversores

`electronica/electronica-de-potencia` · orden 16 · nivel `avanzado`

- **Caso real:** Bajás de 12 V a 5 V para alimentar algo de 1 A. Con un regulador lineal, 7 de cada 12 watts se van en calor. Con una bobina, una llave y un diodo, el disipador casi sobra.
- **No puede faltar:** por qué una llave ideal no disipa; conmutar y filtrar; reductor (buck): V_o = D·V_i en conducción continua; elevador (boost): V_o = V_i/(1 − D); rizado de corriente en la bobina y conducción discontinua; pérdidas de conducción y de conmutación, y cómo elegir la frecuencia; realimentación para regular; inversor: puente H, onda cuadrada, modificada y PWM senoidal; armónicos y THD; carga y descarga de baterías solo como bloque comercial; interferencia y camino de la corriente en la placa.
- **Errores típicos:** usar V_o = D·V_i sin mirar si la conducción es continua; "un elevador multiplica la potencia"; ignorar la corriente de pico de la bobina; prender las dos llaves de una rama a la vez; creer que cualquier inversor entrega una senoide.
- **Solo por nombre (Ingeniería Electrónica):** E34 Electrónica de Potencia. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `electronica/transistores-como-llave`, `electronica/diodos-y-fuentes`, `electronica/capacitores-rc-y-rl`.
- **Simulador:** SimMuestreo `pwm` (el promedio que manda) ; SimSenal `espectro` (armónicos de un inversor de onda cuadrada) ; SimTransitorio `rl` (la corriente en la bobina).
- **Fuentes candidatas:**
  - Erickson y Maksimović, *Fundamentals of Power Electronics*, cap. 2 y 3
  - MIT OCW 6.334 *Power Electronics*
  - Mohan, Undeland y Robbins, *Power Electronics*
  - Texas Instruments, notas de aplicación sobre la etapa de potencia de un reductor
- **Sin repetir:** Los ejemplos prácticos parten de una fuente comercial cerrada de hasta 12 V. Los inversores a 220 V, solo en teoría y simulación. Trifásica y factor de potencia ya están en energía.

### Lógica programable: FPGA y descripción de hardware

`electronica/logica-programable` · orden 17 · nivel `avanzado`

- **Caso real:** Escribís treinta líneas y no se ejecuta ninguna: se convierten en cables. Cuando prendés la placa, los ocho contadores funcionan a la vez, sin turnarse, porque son ocho.
- **No puede faltar:** qué hay adentro de una FPGA: tablas de búsqueda, flip-flops, memoria, multiplicadores e interconexión; describir hardware no es programar; Verilog o VHDL mínimo: combinacional y secuencial; simular con banco de pruebas antes de cargar; síntesis, ubicación y ruteo; frecuencia máxima y camino crítico; segmentar (pipeline); cruzar relojes con sincronizador; máquina de estados en código; FPGA, micro, GPU y ASIC: cuándo conviene cada uno.
- **Errores típicos:** leer el código como una secuencia de órdenes; mezclar asignación bloqueante y no bloqueante; dejar un caso sin cubrir y crear un latch sin querer; leer un botón sin sincronizar ni quitar rebotes; "una FPGA siempre es más rápida que un procesador".
- **Solo por nombre (Ingeniería Electrónica):** E29 Técnicas Digitales III. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `electronica/logica-digital`, `electronica/logica-secuencial`.
- **Simulador:** SimLogica `sumador` (camino crítico: el acarreo) ; SimLogica `contador`.
- **Fuentes candidatas:**
  - Harris y Harris, *Digital Design and Computer Architecture*, cap. 4 y 5
  - MIT OCW 6.111 *Introductory Digital Systems Laboratory*
  - documentación de Yosys y nextpnr (herramientas libres)
  - hoja de datos de una FPGA chica (Lattice iCE40)

### Química para electrónica: enlaces, pilas y corrosión

`matematica-fisica/quimica-para-electronica` · orden 12 · nivel `intermedio`

- **Caso real:** Abrís la linterna que guardaste con las pilas puestas. Hay una costra blanca y un resorte verde. Nadie la usó en dos años y, sin embargo, ahí adentro pasó de todo.
- **No puede faltar:** átomo y electrones de valencia; enlace metálico, covalente e iónico, y por qué uno conduce y otro no; redox: oxidar es perder electrones; celda galvánica: ánodo, cátodo, electrolito y potencial estándar; por qué la tensión depende de los materiales y la capacidad, de la cantidad; pila alcalina y por qué derrama; ion-litio en un esquema; electrólisis y metalizado; par galvánico y corrosión; flujo y soldadura (estaño, óxidos, compuesto intermetálico); cuándo limpiar los restos de flujo; residuos electrónicos: qué hacer con las pilas.
- **Errores típicos:** "la energía está en el limón" (la ponen los metales); "el ánodo es siempre el negativo" (en una celda que se carga, no); creer que una pila más grande del mismo tipo da más tensión; juntar dos metales al aire libre sin pensar en la humedad; tirar pilas a la basura común.
- **Solo por nombre (Ingeniería Electrónica):** E10 Química General. De Informática, ninguna: sus programas leídos no traen esto.
- **Prerrequisitos:** `electronica/ohm-y-kirchhoff`.
- **Simulador:** SimEscala (resistividad de materiales, del cobre al vidrio).
- **Fuentes candidatas:**
  - OpenStax *Chemistry 2e*, cap. 7, 10 y 17
  - MIT OCW 3.091SC *Introduction to Solid State Chemistry*
  - Atkins y Jones, *Chemical Principles*
  - normativa argentina vigente sobre residuos de pilas (InfoLEG)
- **Sin repetir:** `almacenamiento-de-energia` compara baterías por Wh, ciclos y costo: acá, la reacción. Nada de abrir pilas ni celdas de litio.

## (b) Proyectos

### Los 7 nuevos

Costos y horas son estimaciones: el escritor releva los precios. Todo en baja tensión.

| Área | Chico | Mediano | Grande |
|---|---|---|---|
| senales-control | `el-eco-de-tu-pieza` | `la-pelota-que-flota` | `radio-por-software` |
| electronica | — | `parlante-con-transistores`, `de-12-a-5-sin-calentar`, `pong-sin-procesador` | — |
| matematica-fisica | `pila-de-limones` | — | — |

#### El eco de tu pieza

`el-eco-de-tu-pieza` · área `senales-control` · chico · `datos` · 3 a 5 h · sin costo · `intermedio`

- **Para qué sirve:** Escuchar tu voz como si estuvieras en una catedral, en un baño o en el hueco de una escalera, con ecos que grabaste vos.
- **Temas:** `senales-control/senales-y-sistemas`, `senales-control/fourier-y-laplace`, `senales-control/filtros-digitales`.
- **Materiales:** celular para grabar en WAV; un globo o dos maderas para el golpe; Python con NumPy y SciPy.
- **Pasos:**
  1. Grabar un golpe seco en tres lugares distintos.
  2. Recortar cada grabación desde el golpe hasta el silencio.
  3. Grabar tu voz en el lugar más apagado que encuentres.
  4. Programar la convolución con dos bucles y probarla con diez muestras.
  5. Pasarla a FFT y comprobar que da lo mismo.
  6. Escuchar tu voz en los tres lugares.
  7. Medir cuánto tarda cada eco en caer 60 dB.
  8. Ponerlo en una tabla con el tamaño del lugar.
- **Está listo cuando:** alguien escucha las tres versiones con los ojos cerrados y acierta cuál es cada lugar.
- **Seguridad:** reventar globos lejos de la cara y de los oídos; empezar con el volumen bajo.
- **Cómo seguir:** hacer un filtro que saque un zumbido; armar un pedal de reverberación con un micro.
- **Fuentes candidatas:** Smith, *The Scientist and Engineer's Guide to DSP*, cap. 6, 7 y 18; Oppenheim y Willsky, *Signals and Systems*, cap. 2.

#### La pelota que flota donde vos decís

`la-pelota-que-flota` · área `senales-control` · mediano · `hardware` · alimentación `fuente-hasta-12v` · 14 a 20 h · USD 25 a 50 · `avanzado`

- **Para qué sirve:** Un juguete de escritorio hipnótico: la pelota se queda quieta en el aire y, si la empujás, vuelve sola.
- **Temas:** `senales-control/control-y-pid`, `senales-control/filtros-digitales`, `electronica/transistores-como-llave`, `electronica/adc-dac-y-pwm`, `electronica/microcontroladores-y-buses`, `electronica/sensores-e-iot`.
- **Materiales:** tubo transparente y pelota de ping-pong; ventilador de 12 V de continua con rejilla; fuente comercial cerrada de 12 V; MOSFET de nivel lógico, diodo y resistencias; sensor de distancia láser I2C; ESP32 o Pico.
- **Pasos:**
  1. Comprobar a mano que el ventilador levanta la pelota.
  2. Medir la altura con el sensor y filtrar el ruido.
  3. Manejar el ventilador con PWM y anotar qué ciclo la sostiene.
  4. Probar en lazo abierto y ver cómo se escapa.
  5. Cerrar el lazo solo con la acción proporcional.
  6. Sumar integral con límite, y después derivativa filtrada.
  7. Graficar altura, referencia y salida.
  8. Empujarla y medir cuánto tarda en volver.
  9. Comparar tres ajustes en una tabla.
- **Está listo cuando:** la pelota sigue una altura que cambiás con una perilla y vuelve sola después de un soplido.
- **Seguridad:** ventilador siempre con rejilla y dedos afuera; fuente comercial cerrada, sin abrirla; cortar la alimentación antes de cambiar cables.
- **Cómo seguir:** que dibuje una onda con la altura; ajustar los parámetros con un algoritmo genético.
- **Fuentes candidatas:** Åström y Murray, *Feedback Systems*, capítulo de control PID; hojas de datos del sensor y del MOSFET.

#### Tu propia radio, escrita en Python

`radio-por-software` · área `senales-control` · grande · `hardware` · alimentación `usb` · 25 a 40 h · USD 35 a 60 · `avanzado`

- **Para qué sirve:** Escuchar la FM con un receptor que programaste vos y una antena que mediste y cortaste a mano.
- **Temas:** `senales-control/modulacion-y-comunicaciones`, `senales-control/lineas-y-antenas`, `senales-control/fourier-y-laplace`, `senales-control/filtros-digitales`, `senales-control/senales-y-sistemas`, `matematica-fisica/senales-frecuencia-ruido`, `cultura-general/radio-satelites-y-gps`.
- **Materiales:** receptor USB RTL-SDR; dos varillas o alambre rígido y cable coaxil; Python con NumPy; cinta métrica.
- **Pasos:**
  1. Mirar el espectro de tu ciudad con un programa ya hecho.
  2. Calcular y cortar un dipolo para el centro de la banda de FM.
  3. Comparar la señal con la antena de fábrica, en el mismo lugar.
  4. Guardar unos segundos de muestras complejas.
  5. Filtrar una emisora y bajar la frecuencia de muestreo.
  6. Demodular con la diferencia de fase.
  7. Corregir el énfasis y escuchar.
  8. Probar en vivo.
  9. Escribir qué bloque arregla cada ruido.
- **Está listo cuando:** escuchás una emisora un minuto seguido con tu programa y tu antena, y sabés cuántos dB ganaste o perdiste.
- **Seguridad:** solo recibir: transmitir sin autorización es ilegal; no divulgar comunicaciones privadas; antena adentro o en un balcón seguro, lejos de cables eléctricos, y desconectada si hay tormenta.
- **Cómo seguir:** leer el nombre de la emisora (RDS); recibir los avisos de posición de los aviones.
- **Fuentes candidatas:** MIT OCW 6.02; Ellingson, *Electromagnetics* vol. 2; documentación de RTL-SDR y de SciPy.

#### Un amplificador con transistores sueltos

`parlante-con-transistores` · área `electronica` · mediano · `hardware` · alimentación `pilas` · 12 a 18 h · USD 15 a 30 · `avanzado`

- **Para qué sirve:** Un parlantito para el taller en el que conocés cada pieza y podés arreglarlo cuando falle.
- **Temas:** `electronica/amplificar-con-transistores`, `electronica/fisica-de-semiconductores`, `electronica/capacitores-rc-y-rl`, `electronica/medir-y-diagnosticar`, `electronica/diodos-y-fuentes`.
- **Materiales:** portapilas de 6 AA (9 V); transistores de señal y un par complementario; parlante de 8 Ω; resistencias, diodos y capacitores; multímetro; cable de audio.
- **Pasos:**
  1. Armar una etapa con un transistor y medir su punto de trabajo.
  2. Meter un tono del celular y medir la ganancia.
  3. Subir el volumen hasta que recorte y explicar por qué.
  4. Calentar el transistor con los dedos y ver correrse el punto.
  5. Agregar la salida con el par complementario y escuchar la distorsión de cruce.
  6. Corregirla con dos diodos.
  7. Medir consumo en silencio y a volumen normal.
  8. Montarlo en una caja.
- **Está listo cuando:** suena una hora sin recalentar y la ganancia medida difiere menos de 20 % de la calculada.
- **Seguridad:** pilas AA, sin litio suelto; empezar con volumen bajo y no usarlo con auriculares; los transistores de salida calientan.
- **Cómo seguir:** comparar con un integrado clase D; agregar control de tonos.
- **Fuentes candidatas:** Horowitz y Hill, *The Art of Electronics*, cap. 2; Fiore, *Semiconductor Devices*; hojas de datos de los transistores.

#### De 12 a 5 volts sin calentar

`de-12-a-5-sin-calentar` · área `electronica` · mediano · `hardware` · alimentación `fuente-hasta-12v` · 12 a 18 h · USD 15 a 30 · `avanzado`

- **Para qué sirve:** Una fuente para tus placas que casi no calienta, y saber de una vez por qué todos los cargadores son así.
- **Temas:** `electronica/electronica-de-potencia`, `electronica/transistores-como-llave`, `electronica/capacitores-rc-y-rl`, `electronica/diodos-y-fuentes`, `senales-control/control-y-pid`.
- **Materiales:** fuente comercial cerrada de 12 V con límite de corriente; Pico o ESP32; módulo de medio puente con su manejador; inductor, capacitores y diodo Schottky; regulador lineal de 5 V; resistencias de potencia y multímetro.
- **Pasos:**
  1. Medir el rendimiento y la temperatura con el regulador lineal.
  2. Calcular inductor y capacitor para 0,5 A.
  3. Simular el circuito en LTspice o ngspice.
  4. Armar la etapa y probarla en lazo abierto con poca carga.
  5. Medir la salida contra el ciclo útil.
  6. Encontrar cuándo la conducción se vuelve discontinua.
  7. Cerrar el lazo con un control simple y límite de ciclo.
  8. Comparar los dos rendimientos en una tabla.
- **Está listo cuando:** entrega 5 V ± 5 % entre 0,1 y 0,5 A, y el rendimiento medido le gana claramente al lineal.
- **Seguridad:** fusible en la entrada y probar primero con resistencias, nunca con tu celular; respetar la polaridad de los electrolíticos y usar gafas; nada de 220 V: la fuente no se abre.
- **Cómo seguir:** pasarla a una placa; hacer un elevador para una tira de LED.
- **Fuentes candidatas:** Erickson y Maksimović, *Fundamentals of Power Electronics*, cap. 2; Texas Instruments, notas de aplicación de reductores.

#### Un Pong sin procesador

`pong-sin-procesador` · área `electronica` · mediano · `hardware` · alimentación `usb` · 14 a 20 h · USD 30 a 70 · `avanzado`

- **Para qué sirve:** Jugar a un videojuego que no corre en ninguna computadora: es un circuito que dibuja la pantalla.
- **Temas:** `electronica/logica-programable`, `electronica/logica-secuencial`, `electronica/logica-digital`, `informatica/sistemas-de-numeracion`.
- **Materiales:** placa FPGA chica con herramientas libres y salida de video; monitor compatible; dos botones; cable USB.
- **Pasos:**
  1. Simular un contador y verlo en un diagrama de tiempos.
  2. Hacer titilar un LED con la placa.
  3. Generar los tiempos de video y pintar la pantalla de un color.
  4. Dibujar la paleta y moverla con botones sincronizados.
  5. Agregar la pelota y los rebotes con una máquina de estados.
  6. Sumar el puntaje.
  7. Leer el informe de tiempos y anotar la frecuencia máxima.
  8. Jugar una partida.
- **Está listo cuando:** dos personas juegan una partida entera y el informe de tiempos cierra sin errores.
- **Seguridad:** alimentado solo por USB; desconectar antes de tocar los pines; respetar los 3,3 V de las entradas.
- **Cómo seguir:** sonido; un procesador mínimo adentro de la misma placa.
- **Fuentes candidatas:** Harris y Harris, *Digital Design and Computer Architecture*, cap. 4 y 5; MIT OCW 6.111; manual de la placa.

#### Una pila con limones y monedas

`pila-de-limones` · área `matematica-fisica` · chico · `hardware` · alimentación `pilas` · 2 a 4 h · USD 3 a 8 · `basico`

- **Para qué sirve:** Prender un LED con la verdulería y entender, de paso, por qué se te sulfatan las linternas.
- **Temas:** `matematica-fisica/quimica-para-electronica`, `electronica/ohm-y-kirchhoff`.
- **Materiales:** 4 a 6 limones; tornillos galvanizados y cable o monedas de cobre; LED rojo de alta eficiencia; cables con pinzas; multímetro a pilas; frascos, sal y clavos.
- **Pasos:**
  1. Medir la tensión de un solo limón.
  2. Cambiar de metales y anotar qué cambia.
  3. Cambiar por papa o vinagre y comparar.
  4. Medir la corriente con una resistencia y calcular la resistencia interna.
  5. Poner limones en serie hasta prender el LED.
  6. Dejar cuatro clavos una semana: seco, agua, agua con sal, y agua con sal unido a un pedazo de zinc.
  7. Fotografiarlos cada día.
  8. Explicar los dos experimentos con la misma idea.
- **Está listo cuando:** el LED prende a oscuras y sabés explicar por qué un solo limón no alcanza, aunque sea enorme.
- **Seguridad:** no comer los limones usados: les quedan metales disueltos; no abrir pilas ni baterías; lavarse las manos.
- **Cómo seguir:** comparar con una pila alcalina; metalizar una llave con sulfato de cobre, leyendo antes su ficha de seguridad.
- **Fuentes candidatas:** OpenStax *Chemistry 2e*, cap. 17; MIT OCW 3.091SC.

### Proyectos de `PLAN-proyectos.md` que suman temas

Se agregan recién cuando los temas nuevos estén visibles (regla I26).

| Proyecto | Suma | Por qué |
|---|---|---|
| `analizador-de-sonido` | `senales-control/fourier-y-laplace`, `senales-control/filtros-digitales` | ya hace una FFT y un pasabajos: falta nombrar la teoría |
| `estacion-meteorologica` | `matematica-fisica/quimica-para-electronica` | afuera se corroen los contactos |
| `linterna-con-atenuador` | `electronica/electronica-de-potencia` | un MOSFET con PWM es el primer paso |
| `cargador-solar` | `electronica/fisica-de-semiconductores` | la curva I-V del panel es la de una juntura con luz |

### Cobertura

Comprobada por script: los 11 están en al menos un proyecto nuevo.

| Tema | Proyectos |
|---|---|
| `senales-control/senales-y-sistemas` | `el-eco-de-tu-pieza`, `radio-por-software` |
| `senales-control/fourier-y-laplace` | `el-eco-de-tu-pieza`, `radio-por-software`, `analizador-de-sonido` |
| `senales-control/filtros-digitales` | `el-eco-de-tu-pieza`, `la-pelota-que-flota`, `radio-por-software`, `analizador-de-sonido` |
| `senales-control/control-y-pid` | `la-pelota-que-flota`, `de-12-a-5-sin-calentar` |
| `senales-control/modulacion-y-comunicaciones` | `radio-por-software` |
| `senales-control/lineas-y-antenas` | `radio-por-software` |
| `electronica/fisica-de-semiconductores` | `parlante-con-transistores`, `cargador-solar` |
| `electronica/amplificar-con-transistores` | `parlante-con-transistores` |
| `electronica/electronica-de-potencia` | `de-12-a-5-sin-calentar`, `linterna-con-atenuador` |
| `electronica/logica-programable` | `pong-sin-procesador` |
| `matematica-fisica/quimica-para-electronica` | `pila-de-limones`, `estacion-meteorologica` |

## (c) Materias de Ingeniería Electrónica → temas

33 de 37 tienen al menos un tema, solo por nombre. No calzan 4: E07 Sistemas de Representación, E14 Inglés I, E21 Inglés II, E37 Proyecto Final.

`~` = vínculo débil (12): el nombre es genérico o la materia es parte de una serie (I, II, III), y el reparto entre temas es mío. Si el director prefiere solo vínculos claros, esas son las primeras en salir.

| Código | Materia | Temas |
|---|---|---|
| E01~ | Informática I | `informatica/sistemas-de-numeracion`, `informatica/paradigmas-de-programacion` |
| E02 | Álgebra y Geometría Analítica | `matematica-fisica/vectores-y-matrices`, `matematica-fisica/autovalores` |
| E03 | Análisis Matemático I | `matematica-fisica/derivadas-y-gradiente`, `matematica-fisica/integrales-y-edo` |
| E04~ | Ingeniería y Sociedad | `cultura-general/fallas-famosas`, `cultura-general/ciencia-argentina` |
| E05~ | Análisis Matemático II | `matematica-fisica/integrales-y-edo`, `matematica-fisica/optimizacion` |
| E06 | Física I | `matematica-fisica/mecanica` |
| E07 | Sistemas de Representación | no calza: fuera de alcance (SPEC-2) |
| E08~ | Informática II | `informatica/estructuras-de-datos`, `informatica/complejidad-algoritmica` |
| E09 | Análisis de Señales y Sistemas | `senales-control/senales-y-sistemas`, `senales-control/fourier-y-laplace`, `matematica-fisica/senales-frecuencia-ruido` |
| E10 | Química General | `matematica-fisica/quimica-para-electronica` |
| E11 | Física II | `matematica-fisica/campos-electromagneticos`, `electronica/ohm-y-kirchhoff` |
| E12 | Probabilidad y Estadística | `probabilidad-estadistica/variables-y-distribuciones`, `probabilidad-estadistica/tcl-e-intervalos`, `probabilidad-estadistica/pruebas-de-hipotesis-ab`, `probabilidad-estadistica/bayes-falsos-positivos`, `probabilidad-estadistica/combinatoria`, `probabilidad-estadistica/muestreo-anova-y-efecto`, `probabilidad-estadistica/monte-carlo-markov-y-colas` |
| E13 | Física Electrónica | `electronica/fisica-de-semiconductores` |
| E14 | Inglés I | no calza: fuera de alcance (SPEC-2) |
| E15 | Teoría de los Circuitos I | `electronica/ohm-y-kirchhoff`, `electronica/capacitores-rc-y-rl`, `electronica/alterna-y-rlc` |
| E16 | Técnicas Digitales I | `electronica/logica-digital`, `electronica/logica-secuencial` |
| E17 | Dispositivos Electrónicos | `electronica/diodos-y-fuentes`, `electronica/transistores-como-llave`, `electronica/fisica-de-semiconductores` |
| E18 | Legislación | `software-gestion/plata-normas-y-leyes` |
| E19 | Electrónica Aplicada | `electronica/amplificar-con-transistores`, `electronica/amplificadores-operacionales` |
| E20 | Medios de Enlace | `senales-control/lineas-y-antenas` |
| E21 | Inglés II | no calza: fuera de alcance (SPEC-2) |
| E22~ | Técnicas Digitales II | `electronica/microcontroladores-y-buses` |
| E23 | Medidas Electrónicas I | `electronica/medir-y-diagnosticar` |
| E24~ | Teoría de los Circuitos II | `electronica/alterna-y-rlc`, `senales-control/fourier-y-laplace` |
| E25 | Máquinas e Instalaciones Eléctricas | `energia/transformadores-motores-generadores`, `energia/trifasica-y-factor-de-potencia`, `energia/instalacion-y-protecciones` |
| E26 | Sistemas de Comunicaciones | `senales-control/modulacion-y-comunicaciones`, `senales-control/lineas-y-antenas` |
| E27~ | Electrónica Aplicada II | `electronica/amplificadores-operacionales` |
| E28~ | Seguridad, Higiene y Medio Ambiente | `energia/instalacion-y-protecciones` |
| E29~ | Técnicas Digitales III | `electronica/logica-programable`, `senales-control/filtros-digitales` |
| E30 | Medidas Electrónicas II | `electronica/medir-y-diagnosticar` |
| E31 | Sistemas de Control | `senales-control/control-y-pid` |
| E32~ | Electrónica Aplicada III | `electronica/amplificar-con-transistores` |
| E33 | Tecnología Electrónica | `electronica/del-esquema-a-la-placa` |
| E34 | Electrónica de Potencia | `electronica/electronica-de-potencia` |
| E35~ | Organización Industrial | `software-gestion/gestion-de-proyectos` |
| E36~ | Economía | `software-gestion/plata-normas-y-leyes` |
| E37 | Proyecto Final | no calza: fuera de alcance (SPEC-2) |

### Códigos que suma cada tema

En el frontmatter: `carrera: ing-electronica`, código y nombre exactos de la tabla de arriba. Las materias de Informática de cada tema no cambian.

| Tema | Suma |
|---|---|
| `electronica/ohm-y-kirchhoff` | E11, E15 |
| `electronica/capacitores-rc-y-rl` | E15 |
| `electronica/alterna-y-rlc` | E15, E24 |
| `electronica/diodos-y-fuentes` | E17 |
| `electronica/transistores-como-llave` | E17 |
| `electronica/amplificadores-operacionales` | E19, E27 |
| `electronica/logica-digital` | E16 |
| `electronica/logica-secuencial` | E16 |
| `electronica/adc-dac-y-pwm` | ninguno |
| `electronica/microcontroladores-y-buses` | E22 |
| `electronica/sensores-e-iot` | ninguno |
| `electronica/del-esquema-a-la-placa` | E33 |
| `electronica/medir-y-diagnosticar` | E23, E30 |
| `electronica/fisica-de-semiconductores` | E13, E17 |
| `electronica/amplificar-con-transistores` | E19, E32 |
| `electronica/electronica-de-potencia` | E34 |
| `electronica/logica-programable` | E29 |
| `energia/como-se-genera` | ninguno |
| `energia/solar-y-eolica` | ninguno |
| `energia/transformadores-motores-generadores` | E25 |
| `energia/trifasica-y-factor-de-potencia` | E25 |
| `energia/red-electrica-argentina` | ninguno |
| `energia/frecuencia-y-apagones` | ninguno |
| `energia/almacenamiento-de-energia` | ninguno |
| `energia/instalacion-y-protecciones` | E25, E28 |
| `energia/energia-centro-de-datos` | ninguno |
| `matematica-fisica/derivadas-y-gradiente` | E03 |
| `matematica-fisica/grafos` | ninguno |
| `matematica-fisica/senales-frecuencia-ruido` | E09 |
| `matematica-fisica/vectores-y-matrices` | E02 |
| `matematica-fisica/logica-e-induccion` | ninguno |
| `matematica-fisica/mecanica` | E06 |
| `matematica-fisica/integrales-y-edo` | E03, E05 |
| `matematica-fisica/autovalores` | E02 |
| `matematica-fisica/campos-electromagneticos` | E11 |
| `matematica-fisica/metodos-numericos` | ninguno |
| `matematica-fisica/optimizacion` | E05 |
| `matematica-fisica/quimica-para-electronica` | E10 |
| `senales-control/senales-y-sistemas` | E09 |
| `senales-control/fourier-y-laplace` | E09, E24 |
| `senales-control/filtros-digitales` | E29 |
| `senales-control/control-y-pid` | E31 |
| `senales-control/modulacion-y-comunicaciones` | E26 |
| `senales-control/lineas-y-antenas` | E20, E26 |
| `cultura-general/ciencia-argentina` | E04 |
| `cultura-general/fallas-famosas` | E04 |
| `informatica/complejidad-algoritmica` | E08 |
| `informatica/estructuras-de-datos` | E08 |
| `informatica/paradigmas-de-programacion` | E01 |
| `informatica/sistemas-de-numeracion` | E01 |
| `probabilidad-estadistica/bayes-falsos-positivos` | E12 |
| `probabilidad-estadistica/combinatoria` | E12 |
| `probabilidad-estadistica/monte-carlo-markov-y-colas` | E12 |
| `probabilidad-estadistica/muestreo-anova-y-efecto` | E12 |
| `probabilidad-estadistica/pruebas-de-hipotesis-ab` | E12 |
| `probabilidad-estadistica/tcl-e-intervalos` | E12 |
| `probabilidad-estadistica/variables-y-distribuciones` | E12 |
| `software-gestion/gestion-de-proyectos` | E35 |
| `software-gestion/plata-normas-y-leyes` | E18, E36 |

## (d) Los 2 simuladores nuevos

Mismas reglas que `CONTRATO-V2.md` §9: valores por defecto en el esquema, cada prop es un control con `data-control`, fórmulas en funciones puras y sin redondear, tolerancia de la última cifra escrita. `base`, `num` y `ent` son los del contrato. Los números de "Control" salieron de un script aparte.

**Agregado mío:** `SimSenal` suma un cuarto modo, `linea`. Sin él, `lineas-y-antenas` se queda sin simulador propio.

```ts
export const propsSimSenal = z
  .discriminatedUnion('modo', [
    z.strictObject({ ...base, modo: z.literal('convolucion'), entrada: z.enum(['impulso', 'pulso', 'escalon']).default('pulso'), largoPulso: ent(1, 16).default(5), respuesta: z.enum(['promedio', 'exponencial']).default('promedio'), largoRespuesta: ent(1, 16).default(5), a: num(0.1, 0.95).default(0.8) }),
    z.strictObject({ ...base, modo: z.literal('espectro'), onda: z.enum(['cuadrada', 'triangular', 'diente']).default('cuadrada'), armonicos: ent(1, 49).default(9), frecuencia: num(1, 20000).default(50) }),
    z.strictObject({ ...base, modo: z.literal('modulacion'), tipo: z.enum(['am', 'fm']).default('am'), indice: num(0, 8).default(0.5), portadoraKhz: num(100, 2000).default(1000), moduladoraKhz: num(0.1, 20).default(5) }),
    z.strictObject({ ...base, modo: z.literal('linea'), z0: num(10, 600).default(50), cargaOhm: num(0, 10000).nullable().default(100), frecuenciaMhz: num(1, 3000).default(100), largoM: num(0.01, 100).default(1), factorVelocidad: num(0.5, 1).default(0.66) }),
  ])
  .superRefine((p, ctx) => {
    if (p.modo === 'modulacion' && p.tipo === 'am' && p.indice > 2) ctx.addIssue({ code: 'custom', path: ['indice'], message: 'en AM el índice llega hasta 2 (con más de 1 ya hay sobremodulación)' });
  });

export const propsSimControl = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('lazo'), lazo: z.enum(['abierto', 'cerrado']).default('cerrado'), kp: num(0.1, 50).default(4), gananciaPlanta: num(0.1, 10).default(1), tauS: num(1, 60).default(10), referencia: num(0, 100).default(50), perturbacion: num(-20, 20).default(-10) }),
  z.strictObject({ ...base, modo: z.literal('pid'), kp: num(0, 20).default(3), ki: num(0, 5).default(0.3), kd: num(0, 10).default(0), gananciaPlanta: num(0.1, 10).default(1), tauS: num(1, 20).default(10), retardoS: num(0, 5).default(2), limite: num(1, 20).default(10), antiWindup: z.boolean().default(true) }),
]);
```

Se agregan a `ESQUEMAS_SIMULADORES` como `SimSenal` y `SimControl`.

### `SimSenal` (carpeta `senal/`)

| Modo | Muestra y lecturas | Fórmula | Control |
|---|---|---|---|
| `convolucion` | Entrada, respuesta al impulso dada vuelta y corrida, y salida que se arma muestra por muestra (n de 0 a 31). Cursor: control `n`, 0-31, arranca en 4. `n`, `y-n`, `largo-salida` (`—` si no termina). `largoPulso` se ve solo con `pulso`; `largoRespuesta`, solo con `promedio`; `a`, solo con `exponencial` | $y[n]=\sum_{k=0}^{n}x[k]\,h[n-k]$; promedio $h[n]=\frac1M$ para $0\le n<M$; exponencial $h[n]=(1-a)a^n$. Largo: $L+M-1$ (impulso: $L=1$) | y[2] = 0,600; y[4] = 1,000; y[6] = 0,600; largo 9. Exponencial con a = 0,8: y[4] = 0,672; y[9] = 0,220, largo `—`. Impulso y promedio: y[4] = 0,200; y[5] = 0 |
| `espectro` | Onda ideal de amplitud 1, suma de armónicos hasta `armonicos` y barras del espectro. `componentes` (las no nulas), `potencia-pct`, `error-rms`, `pico`, `thd-pct` (de la onda ideal, no depende de `armonicos`). El eje de frecuencia usa `frecuencia` | $s_N(t)=\sum_{k=1}^{N}b_k\sin(2\pi kft)$. Cuadrada $b_k=\frac4{\pi k}$ y triangular $b_k=\frac8{\pi^2k^2}(-1)^{(k-1)/2}$, solo impares; diente $b_k=\frac2{\pi k}(-1)^{k+1}$. $P_T$ = 1, 1/3 y 1/3; $P_N=\sum\frac{b_k^2}2$; potencia $100\frac{P_N}{P_T}$; error $\sqrt{P_T-P_N}$; $THD=\sqrt{\frac{P_T}{b_1^2/2}-1}$; `pico`: máximo en 4096 puntos por período | Cuadrada, 9: 5 componentes; 95,96 %; 0,2010; pico 1,1823; THD 48,34 %. Con 49: 99,19 % y pico 1,1791 (Gibbs: **no baja a 1**). Triangular, 9: 99,98 %, THD 12,12 %. Diente, 9: 93,61 %, THD 80,31 % |
| `modulacion` | Moduladora, onda modulada (dibujo con la portadora reducida, y lo dice) y espectro. AM: `banda-khz`, `lateral` (amplitud con portadora 1), `eficiencia-pct`, `sobremodula`. FM: `banda-khz`, `desviacion-khz`, `j0`, `j1`. Control de `indice`: 0-2 en AM y 0-8 en FM | AM: $[1+m\cos\omega_mt]\cos\omega_ct$; laterales $\frac m2$; banda $2f_m$; eficiencia $\frac{m^2}{2+m^2}$; sobremodula si $m>1$. FM: $\cos(\omega_ct+\beta\sin\omega_mt)$; desviación $\beta f_m$; Carson $2(\beta+1)f_m$; línea $n$ de amplitud $\lvert J_n(\beta)\rvert$, con $J_n(\beta)=\frac1\pi\int_0^\pi\cos(n\tau-\beta\sin\tau)\,d\tau$ | AM 0,5: banda 10,0 kHz; lateral 0,250; 11,11 %; `no`. AM 1: 33,33 %, `no`; 1,5: `sí`. FM con índice 2: banda 30,0 kHz; desviación 10,0 kHz; J₀ 0,2239; J₁ 0,5767. Con 2,4048, J₀ = 0,0000: la portadora desaparece |
| `linea` | Cable con la onda estacionaria (envolvente de tensión) y su carga; `null` = punta abierta, con un interruptor. `gamma`, `roe` (`∞` si $\lvert\Gamma\rvert=1$), `entregada-pct`, `retorno-db` (`∞` si Γ = 0), `lambda-m`, `retardo-ns`, `z-entrada` (módulo) | $\Gamma=\frac{Z_L-Z_0}{Z_L+Z_0}$ (abierta: 1); $ROE=\frac{1+\lvert\Gamma\rvert}{1-\lvert\Gamma\rvert}$; entregada $100(1-\Gamma^2)$; retorno $-20\log_{10}\lvert\Gamma\rvert$; $\lambda=\frac{v_fc}f$; retardo $\frac l{v_fc}$; $Z_{in}=Z_0\frac{Z_L+jZ_0\tan\beta l}{Z_0+jZ_L\tan\beta l}$, $\beta=\frac{2\pi}\lambda$. Sin pérdidas y con carga resistiva: lo dice en pantalla. Calcular $Z_{in}$ con seno y coseno, para no dividir por cero en λ/4 | Γ 0,333; ROE 2,00; 88,89 %; 9,54 dB; λ 1,979 m; 5,05 ns; Z 99,78 Ω. Con largo λ/4 (0,4947 m): 25,0 Ω. Carga 50: ROE 1,00, retorno `∞`. Abierta: Γ 1, ROE `∞`, 0 % |

```mdx
<SimSenal modo="convolucion" consigna="Movés el cursor de 0 a 9: ¿en qué muestra la salida llega al máximo y por qué dura más que la entrada?" entrada="pulso" largoPulso={5} respuesta="promedio" largoRespuesta={5} />
<SimSenal modo="espectro" consigna="Subí los armónicos de 9 a 49. ¿El pico de la esquina se achica o solo se angosta?" onda="cuadrada" armonicos={9} />
<SimSenal modo="modulacion" consigna="Pasá a FM y buscá el índice donde desaparece la portadora." tipo="am" indice={0.5} />
<SimSenal modo="linea" consigna="Cambiá la carga hasta que toda la potencia llegue. ¿Cuánto vale?" z0={50} cargaOhm={100} />
```

### `SimControl` (carpeta `control/`)

| Modo | Muestra y lecturas | Algoritmo | Control |
|---|---|---|---|
| `lazo` | Diagrama de bloques y respuesta de una planta de primer orden, con la referencia y la perturbación puestas desde t = 0 y la salida en 0. `final`, `error`, `tau-s`. `kp` se oculta en lazo abierto | Planta $\tau\dot y=-y+K(u+d/K)$, o sea, $d$ se suma en unidades de la salida. Abierto: $u=r/K$, $y_f=r+d$, constante $\tau$. Cerrado: $u=K_p(r-y)$, $G=K_pK$, $y_f=\frac{Gr+d}{1+G}$, constante $\frac\tau{1+G}$. En los dos, $y=y_f(1-e^{-t/\tau'})$; error $=r-y_f$ | Cerrado: final 38,0; error 12,0; 2,000 s. Sin perturbación: 40,0 y 10,0. Kp = 49: 48,8; error 1,2; 0,200 s. Abierto: 40,0; error 10,0; 10,000 s. Abierto sin perturbación: 50,0 y 0 |
| `pid` | Escalón de 0 a 1 durante 60 s, sobre una planta con retardo: salida, referencia y acción de control. `sobrepico-pct`, `asentamiento-s` (2 %; `—` si no se asienta), `final`, `u-max`, `estado`, `kp-critico` (solo proporcional) | Euler, dt = 0,01 s, 6000 pasos; $y$, integral e $y_{ant}$ arrancan en 0. En cada paso: $e=1-y$; $I'=I+K_ie\,dt$; $v=K_pe+I'-K_d\frac{y-y_{ant}}{dt}$; $u$ = $v$ recortada a ±`limite`; $I\leftarrow I'$, salvo que `antiWindup` esté activo, haya recorte y $(v-u)e\ge0$; la planta recibe la $u$ de hace $\mathrm{round}(L/dt)$ pasos (0 si no hay); $y\mathrel{+}=dt\frac{-y+Ku_{ret}}\tau$. Asentamiento: el instante desde el que $\lvert y-1\rvert\le0{,}02$ hasta el final. `estado`, con los últimos 10 s: `se asienta` si siempre $\lvert y-1\rvert<0{,}02$; `queda con error` si $\max-\min<0{,}02$; si no, `no se asienta`. Crítico: ω con $\arctan(\omega\tau)+\omega L=\pi$, $K_{pc}=\frac{\sqrt{1+(\omega\tau)^2}}K$; con L = 0, `—` | 11,8 %; 11,37 s; 1,000; u máx 3,60; `se asienta`; crítico 8,50. Con kd = 2: 4,0 % y 20,47 s. Con ki = 0: final 0,750, `queda con error`. Con ki = 0 y kp = 9: `no se asienta`. Con `limite` 1,5 y ki 0,6: 0,1 %; sin anti-windup, 37,3 % |

En `lazo` la perturbación por defecto es −10. Los textos llaman a las dos cosas por su nombre: la realimentación reduce el efecto de la perturbación (de 10 a 2), pero con acción proporcional sola siempre queda error.

```mdx
<SimControl modo="lazo" consigna="Con el lazo cerrado, subí la ganancia. ¿El error llega a cero alguna vez?" lazo="cerrado" kp={4} perturbacion={-10} />
<SimControl modo="pid" consigna="Poné ki en cero y mirá dónde se queda. Después subí kp de a poco hasta que empiece a oscilar." kp={3} ki={0.3} kd={0} />
```

## Desvíos al construir (2026-12-25)
- `SimControl` con retardo 0 integra con Euler implícito, no explícito: el explícito dejaba el lazo oscilando y decía «no se asienta».
