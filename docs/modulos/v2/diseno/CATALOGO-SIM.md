# Simuladores nuevos de v2 (catálogo cerrado: 15)

> Lo fija el director. Los 12 de v1 siguen valiendo (`docs/modulos/v1/diseno/SIMULADORES.md`). Las props exactas las define `CONTRATO-V2.md`.

| Componente | Modos | Qué enseña |
|---|---|---|
| `SimCircuito` | `ohm`, `divisor`, `serie-paralelo`, `led` | V, I, R y P en circuitos de continua |
| `SimTransitorio` | `rc`, `rl`, `filtro` | Constante de tiempo; respuesta en frecuencia |
| `SimAlterna` | `rlc`, `potencia`, `trifasica` | Desfasaje, factor de potencia, tres fases |
| `SimSemiconductor` | `diodo`, `rectificador`, `mosfet`, `opamp` | Curvas y llaves; realimentación |
| `SimLogica` | `compuertas`, `sumador`, `flip-flop`, `contador` | Tablas de verdad y memoria |
| `SimMuestreo` | `adc`, `aliasing`, `pwm` | Muestreo, cuantización, ciclo útil |
| `SimRedElectrica` | `balance`, `transporte`, `solar-bateria` | Generación = demanda, pérdidas, almacenamiento |
| `SimBits` | `entero`, `flotante`, `subred`, `trama` | Representación, máscaras, UART |
| `SimAlgoritmo` | `ordenar`, `buscar`, `crecimiento`, `estructura` | Costo y estructuras de datos |
| `SimMemoria` | `cache`, `paginas`, `planificador` | Aciertos, fallos de página, Gantt |
| `SimAprendizaje` | `sobreajuste`, `arbol`, `red`, `genetico`, `temperatura` | Aprender de datos |
| `SimCripto` | `hash`, `diffie-hellman`, `rsa` | Con números chicos, a la vista |
| `SimMovimiento` | `proyectil`, `plano`, `oscilador` | Física I |
| `SimEscala` | (uno) | Órdenes de magnitud en escala logarítmica |
| `SimLineaTiempo` | (uno) | Eventos con fecha, contexto y conexiones |

## Sumados por el SPEC-2 (señales y control)

Todas las props llevan además `consigna` (obligatoria) y `titulo` (opcional). Las que no se escriben toman el valor por defecto. Detalle de fórmulas y lecturas: `PLAN-spec2.md`, parte (d). Página de prueba: `/ejemplo/simuladores-g/`.

| Componente | Modos | Qué enseña |
|---|---|---|
| `SimSenal` | `convolucion`, `espectro`, `modulacion`, `linea` | Sistemas lineales, series de Fourier, AM/FM, líneas de transmisión |
| `SimControl` | `lazo`, `pid` | Realimentación y controlador PID |

### `SimSenal`

| Modo | Props (rango, valor por defecto) |
|---|---|
| `convolucion` | `entrada`: `impulso`, `pulso`, `escalon` (`pulso`); `largoPulso` 1-16 (5); `respuesta`: `promedio`, `exponencial` (`promedio`); `largoRespuesta` 1-16 (5); `a` 0,1-0,95 (0,8). El cursor `n` es solo control y arranca en 4 |
| `espectro` | `onda`: `cuadrada`, `triangular`, `diente` (`cuadrada`); `armonicos` 1-49 (9); `frecuencia` 1-20000 Hz (50) |
| `modulacion` | `tipo`: `am`, `fm` (`am`); `indice` 0-2 en AM y 0-8 en FM (0,5); `portadoraKhz` 100-2000 (1000); `moduladoraKhz` 0,1-20 (5) |
| `linea` | `z0` 10-600 Ω (50); `cargaOhm` 0-10000 o `null` = punta abierta (100); `frecuenciaMhz` 1-3000 (100); `largoM` 0,01-100 (1); `factorVelocidad` 0,5-1 (0,66) |

```mdx
<SimSenal modo="convolucion" consigna="Movés el cursor de 0 a 9: ¿en qué muestra la salida llega al máximo y por qué dura más que la entrada?" entrada="pulso" largoPulso={5} respuesta="promedio" largoRespuesta={5} />
<SimSenal modo="espectro" consigna="Subí los armónicos de 9 a 49. ¿El pico de la esquina se achica o solo se angosta?" onda="cuadrada" armonicos={9} />
<SimSenal modo="modulacion" consigna="Pasá a FM y buscá el índice donde desaparece la portadora." tipo="am" indice={0.5} />
<SimSenal modo="linea" consigna="Cambiá la carga hasta que toda la potencia llegue. ¿Cuánto vale?" z0={50} cargaOhm={100} />
```

### `SimControl`

| Modo | Props (rango, valor por defecto) |
|---|---|
| `lazo` | `lazo`: `abierto`, `cerrado` (`cerrado`); `kp` 0,1-50 (4); `gananciaPlanta` 0,1-10 (1); `tauS` 1-60 (10); `referencia` 0-100 (50); `perturbacion` −20 a 20 (−10) |
| `pid` | `kp` 0-20 (3); `ki` 0-5 (0,3); `kd` 0-10 (0); `gananciaPlanta` 0,1-10 (1); `tauS` 1-20 (10); `retardoS` 0-5 (2); `limite` 1-20 (10); `antiWindup` (`true`) |

```mdx
<SimControl modo="lazo" consigna="Con el lazo cerrado, subí la ganancia. ¿El error llega a cero alguna vez?" lazo="cerrado" kp={4} perturbacion={-10} />
<SimControl modo="pid" consigna="Poné ki en cero y mirá dónde se queda. Después subí kp de a poco hasta que empiece a oscilar." kp={3} ki={0.3} kd={0} />
```
