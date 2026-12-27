# Plan · tramo 2: energía y electrónica aplicada (9 temas y 6 proyectos)

> Lo fija el Arquitecto (2026-12-27). Forma de los archivos: `docs/modulos/v2/diseno/CONTRATO-V2.md` §2, §3, §9 y §10. Reglas: `BRIEF-ESCRITORES-V2.md` y `ENCARGO-ESCRITOR.md`, misma carpeta. Donde difieran, manda este plan.
> **Todo es propuesta a contrastar**: los números de los casos son ilustrativos y las fuentes, candidatas. Si una fuente contradice el plan, gana la fuente y se avisa.

**Ángulo.** Juan ya tiene las bases en el campus: acá se usan. Cada tema enlaza lo que ya está explicado y no lo repite. Tiene multímetro, una placa (Arduino, ESP32 o Pico), cables y resistencias, y puede comprar. Le cansa la teoría estructurada: caso, intuición, y después lo formal.

| Área | Orden | Slug | Título | Escribe |
|---|---|---|---|---|
| energia | 10 | `autos-electricos` | Autos eléctricos: batería, motor y carga | 1 |
| energia | 11 | `solar-para-tu-casa` | Solar con batería para una casa: hacer la cuenta | 1 |
| energia | 12 | `estaciones-y-protecciones` | De la central a tu cuadra: estaciones y protecciones | 2 |
| energia | 13 | `frio-y-calor` | Frío y calor: heladera, aire y bomba de calor | 2 |
| electronica | 18 | `mover-con-precision` | Mover con precisión: puente H, encoder, servo y paso a paso | 3 |
| senales-control | 7 | `robotica` | Robótica: sentir, decidir y moverse | 3 |
| senales-control | 8 | `automatizacion-industrial` | Automatización industrial: PLC, escalera y SCADA | 3 |
| electronica | 19 | `ruido-e-interferencias` | Ruido e interferencias: por qué tu circuito ve fantasmas | 4 |
| electronica | 20 | `luz-para-medir-y-comunicar` | Luz para medir y comunicar: LED, láser y fibra | 4 |

Materias: solo las que respalde `unlam-planes.md`; las de Electrónica van "solo por nombre" (candidatas entre paréntesis en cada tema). Si ninguna es honesta, `materias: []`. No hay simuladores nuevos: se usan los que están, y el escritor mira el componente antes de escribir la consigna.

## Temas

**autos-electricos.** Caso: te ofrecen un eléctrico usado que "hace 400 km" y en la ruta, con frío, hace 260. No puede faltar: kWh/100 km y de dónde salen (aire con el cuadrado de la velocidad, rodadura, peso, calefacción); batería: energía, potencia, C-rate, degradación, por qué carga rápido solo hasta cierto punto; motor e inversor, frenado regenerativo y su límite; carga en alterna y en continua, y cuánto tarda en cada una; comparación del pozo a la rueda con una red que tiene gas. No repite: química y ciclos (`almacenamiento-de-energia`), inversor por dentro (`electronica-de-potencia`). Errores típicos: kW por kWh; "el frenado devuelve todo"; comparar litros con kWh sin eficiencia. Seguridad: la batería de alta tensión no se abre; el cargador de pared lo instala un matriculado. Simulador: `SimRedElectrica` o `SimFuncion`. (E25, E34)

**solar-para-tu-casa.** Caso: querés que la heladera, las luces y el router anden durante un corte; el vendedor ofrece "un kit de 3 kW". No puede faltar: separar kW de kWh; lista de cargas y pico de arranque; días de autonomía, profundidad de descarga y pérdidas; julio contra enero; conectado a red, aislado e híbrido, y por qué el primero se apaga en un corte; qué cambia si alcanza con cubrir lo esencial; cuándo conviene más bajar el consumo. No repite: cómo funciona el panel y la ley (`solar-y-eolica`). Errores: dimensionar por el promedio anual; olvidar la eficiencia de ida y vuelta. Seguridad: es para entender y pedir bien un presupuesto, no para instalar. Precios, solo con mes y fuente; si no hay, sin precios. Simulador: `SimRedElectrica` `solar-bateria`. (E25)

**estaciones-y-protecciones.** Caso: cae una rama en una línea y se queda sin luz una cuadra, no el barrio; a los dos segundos vuelve sola. No puede faltar: niveles de tensión de la central a la casa y por qué se sube y se baja; qué hay en una estación (transformador, barras, interruptor, seccionador, descargador, transformadores de medida); relé e interruptor: quién decide y quién corta; sobrecorriente con tiempo inverso, selectividad, distancia y diferencial, en idea; recierre y por qué; índices SAIDI y SAIFI. No repite: térmica y disyuntor de la casa, trifásica, frecuencia. Errores: "el seccionador corta la falla"; "más sensible siempre es mejor". Seguridad: un cable caído se trata como energizado: alejarse y avisar. Simulador: `SimRedElectrica` `transporte` y `SimGrafo`. (E25)

**frio-y-calor.** Caso: un aire "de 3.000 W de frío" gasta 900 W: ¿regala energía? No puede faltar: el calor va solo de caliente a frío y moverlo al revés cuesta trabajo; ciclo de compresión con sus cuatro piezas; COP, EER y el tope de Carnot, por qué cae cuando afuera hace más extremo; bomba de calor contra estufa eléctrica; aislación y pérdidas (UA·ΔT); el termostato y el ciclo de la heladera; inverter. Es la primera vez que el campus trata termodinámica: primera y segunda ley, desde el caso. Errores: "bajar el termostato a 18 enfría más rápido"; "dejar la heladera abierta enfría la pieza"; COP mayor que 1 como energía gratis. Seguridad: el circuito de refrigerante y los capacitores no se abren. Simulador: `SimFuncion` (COP contra temperatura) o `SimTransitorio` como analogía térmica, diciendo dónde deja de valer. (Física, si el plan lo respalda)

**mover-con-precision.** Caso: un motorcito que gira perfecto en la mesa y no puede levantar nada, o se pasa de largo. No puede faltar: par y velocidad, corriente de arranque y de trabado; puente H, sentido, freno y el estado que hace cortocircuito; PWM en un motor; encoder y qué es la cuadratura; servo de hobby, paso a paso y motor sin escobillas: cuándo cada uno; reducción; alimentación separada y masa común. No repite: transistor y diodo (`transistores-como-llave`), PWM (`adc-dac-y-pwm`), PID (`control-y-pid`). Errores: alimentar el motor desde la placa; confiar en que el paso a paso no pierde pasos. Seguridad: ≤12 V, dedos y pelo, corriente de trabado. Simulador: `SimMuestreo` `pwm`, `SimMaquinaEstados` o `SimControl`. (E34, E25)

**robotica.** Caso: una aspiradora robot que limpia dos veces el mismo rincón. No puede faltar: el ciclo sentir, estimar, decidir y actuar; cinemática directa e inversa de un brazo de dos eslabones, con sus dos soluciones y lo que no alcanza; odometría y cómo se acumula el error; combinar dos sensores imperfectos (idea de filtro complementario y de Kalman); planificar un camino; seguridad cerca de personas. No repite: matrices de rotación (`vectores-y-matrices`), PID, grafos: los usa. Errores: "más sensores, sin error"; creer que la posición calculada es la real. Simulador: `SimTransformacion2D`, `SimGrafo` o `SimControl`. (E31, 3664 si el programa lo respalda)

**automatizacion-industrial.** Caso: una línea que llena botellas se para sola a la madrugada y nadie sabe por qué. No puede faltar: PLC y su ciclo de scan; entradas, salidas y lógica de escalera, con el enclavamiento de arranque y parada; temporizador y contador; máquina de estados (Grafcet, en idea); por qué la parada de emergencia no depende del programa; sensores normales cerrados; SCADA, HMI y registro de alarmas; redes industriales y por qué no se exponen a internet. No repite: flip-flop (`logica-secuencial`). Errores: "un PLC es una PC"; parada de emergencia por software. Seguridad: lo práctico, en simulación o con LED a 5 V. Simulador: `SimMaquinaEstados` y `SimLogica`. (E31, E29)

**ruido-e-interferencias.** Caso: el sensor anda perfecto hasta que arranca el motor y ahí mide cualquier cosa. No puede faltar: fuente, camino y víctima; los cuatro acoples (por impedancia común, capacitivo, inductivo, radiado); masa y retorno de corriente, lazo de masa; par trenzado, blindaje y dónde se conecta; desacople; filtro y promedio, y qué ruido no sacan; ruido térmico como piso; pull-up y rebote. Un método para encontrarlo cambiando una cosa por vez. No repite: relación señal a ruido y filtros (`senales-frecuencia-ruido`, `filtros-digitales`). Errores: "todas las masas son iguales"; blindaje como remedio universal. Simulador: `SimTransitorio` `filtro` o `SimSenal` `espectro`. (E23, E33)

**luz-para-medir-y-comunicar.** Caso: el control remoto no anda al sol; la fibra que entra a tu casa lleva todo por un pelo de vidrio. No puede faltar: LED contra láser; fotodiodo, fototransistor y LDR, y qué tan rápido responde cada uno; modular la luz para separarla del sol; medir distancia (triangulación y tiempo de vuelo, con el orden de magnitud: 1 ns son 30 cm); reflexión total, atenuación y ventana de 1310 y 1550 nm; monomodo y multimodo; presupuesto óptico en dB. No repite: modulación y decibeles (`modulacion-y-comunicaciones`, `lineas-y-antenas`), LED con resistencia. Errores: "la fibra va a la velocidad de la luz en el vacío"; creer que lo invisible no daña. Seguridad: nunca mirar un láser ni la punta de una fibra; nada de láser por encima de clase 2 en lo práctico. Simulador: `SimCircuito` `led`, `SimSenal` `modulacion` o `SimEscala`. (E20, E26)

## Proyectos

Todos con cuaderno: los pasos dicen **qué anotar en "qué esperás" antes de medir**. Hardware, hasta unos 60 USD.

| Slug | Tipo y tamaño | Qué queda hecho | Temas nuevos que cubre | Escribe |
|---|---|---|---|---|
| `tu-casa-sin-red` | datos, mediano | Una simulación hora por hora de tu casa con panel, batería y, si querés, un auto: cuántas horas del año te quedás sin luz con cada tamaño | solar-para-tu-casa, autos-electricos | 1 |
| `apagon-en-miniatura` | simulación, mediano | Una red de barrio en Python a la que le provocás fallas: qué protección abre, a cuántos deja sin luz y cuánto mejora con un recierre o un enlace | estaciones-y-protecciones | 2 |
| `la-heladera-por-dentro` | hardware, chico | Temperatura adentro y ciclo del compresor, con sensor por USB y enchufe medidor comercial: cuánto cuesta abrir la puerta y si cierra bien | frio-y-calor | 2 |
| `brazo-que-dibuja` | hardware, mediano | Un brazo de dos servos que dibuja lo que le pedís, con su error medido en milímetros | mover-con-precision, robotica | 3 |
| `embotelladora-de-escritorio` | hardware, chico | Una línea de llenado con LED, botones y programa de estados, con parada, alarmas y registro. Sin agua ni bomba | automatizacion-industrial | 3 |
| `hablar-con-luz` | hardware, chico | Dos placas, o una sola, que se mandan texto con un LED: a qué distancia y velocidad empieza a fallar, y cuánto mejora al filtrar la luz ambiente | luz-para-medir-y-comunicar, ruido-e-interferencias | 4 |

- `la-heladera-por-dentro`: cable plano por el burlete, nada se abre ni se desarma, y la comida no se arriesga: mismas reglas que `src/content/problemas/heladera-sin-luz.yaml`.
- Un tema puede sumarse además a un proyecto que ya existe solo si de verdad se usa.

## Fuentes: por dónde empezar
MIT OCW (6.061, 2.003, 2.12, 6.622), Fiore, *Modern Robotics* (Lynch y Park, versión libre), NREL y Sandia, IEA, DOE, ENRE, CAMMESA y Secretaría de Energía, ISO y NIST de acceso libre, hojas de datos y notas de aplicación de fabricantes (TI, Analog Devices, ST), NIOSH y OSHA si abren. Al menos una académica abierta y leída por tema. **OpenStax no**: sus páginas piden no usar el libro en IA generativa sin permiso.

## Informes
- Fuentes: `docs/modulos/v3/fuentes/FUENTES-tramo2-<n>.md`.
- Verificación de tema: `docs/modulos/v2/verificacion/<slug>.md` (ahí la busca la prueba), última línea `Estado del tema: APROBADO · 0 abiertos`.
- Verificación de proyecto: `docs/modulos/v2/verificacion/proyecto-<slug>.md`.
