# Validación final: señales, Fourier, filtros y control

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 2d72513

| Tema | Veredicto | Graves | Medios | Menores |
|---|---|---|---|---|
| senales-y-sistemas | aprobado con arreglos | 0 | 2 | 0 |
| fourier-y-laplace | aprobado con arreglos | 0 | 3 | 1 |
| filtros-digitales | aprobado con arreglos | 0 | 1 | 0 |
| control-y-pid | aprobado con arreglos | 0 | 2 | 1 |

No encontré ninguna fórmula ni cuenta equivocada. Lo que se escapó son saltos: símbolos que se usan antes de presentarlos y dos compromisos contados a medias. Las prácticas no cambian.

Por script: cada «Actual» aparece una sola vez en su archivo, los cambios se aplican juntos sin pisarse, y el encabezado de los cuatro temas y sus `practica.yaml` se leen como YAML. No corrí el esquema ni el build.

## Qué miré

- **Los 4 temas y sus prácticas**, leídos enteros, en el orden en que se estudian.
- **Programas:** los cuatro, corridos; dan la salida publicada.
- **Ejercicios rehechos (4 por tema):** convolución, largo de salida, parejas de propiedades y energía del pulso; quinto armónico, THD, RC con carga inicial y polos; retardo del FIR, exponencial, mediana y polo del IIR; error con perturbación, salida del PI, Ziegler-Nichols y orden del PID. Respuestas únicas, tolerancias que no aceptan el error típico, y errores comunes que salen del error que describen.
- **Simuladores (código de `contenido-energia`, no en pantalla):** controles, rangos y valores iniciales de `convolucion`, `espectro`, `lazo` y `pid` permiten lo que piden las consignas.
- **Citas leídas.** En copia local del original: RES.6-007 lect. 3 y 5 (impulso, estabilidad y causalidad) y lect. 20; Åström §8.4, §9.4, §10.1 y §10.5; AN937 (windup); Swarthmore (valor final); Smith cap. 16. Por consulta en línea resumida: Smith cap. 15 (ruido y flanco) y cap. 19 (enteros). Solo una no respalda todo lo que se le cuelga (F3).
- **Coherencia:** alias, DFT, fuga y ventanas con `senales-frecuencia-ruido`; RC, −3 dB y 20 dB por década con `capacitores-rc-y-rl`; el RC con carga inicial con `integrales-y-edo` (leído hasta las técnicas de integración). El único choque es el del decibel (F3).
- **Materias (E09, E24, E29, E31):** el plan las trae solo por nombre, así que no se puede medir cobertura. Lo que la base pedía y faltaba está en S2, F2, F3 y C3.

## Hallazgos

### S1 · MEDIO · La exponencial aparece con un $a$ que nadie presentó

`src/content/temas/senales-control/senales-y-sistemas/tema.mdx`. El texto pide «exponencial con $a = 0{,}8$» y da 0,672, 0,220 y 0,082, pero la fórmula recién llega dos temas después (filtros digitales). Quien lee no puede saber qué es $a$ ni rehacer ningún número. Son dos cambios.

En `src/content/temas/senales-control/senales-y-sistemas/tema.mdx`:

**Actual:**

```text
Cambiá la respuesta a exponencial con $a = 0{,}8$: en la muestra 4 vale
```

**Nuevo:**

```text
Cambiá la respuesta a exponencial con $a = 0{,}8$ (cada muestra de la cola vale 0,8 de la anterior: 0,2, 0,16, 0,128…): en la muestra 4 la salida vale
```

En `src/content/temas/senales-control/senales-y-sistemas/tema.mdx`:

**Actual:**

```text
Con $h$ exponencial de $a = 0{,}8$, $h[0] = 0{,}2$
```

**Nuevo:**

```text
Con la exponencial de antes, $h[n] = 0{,}2 \cdot 0{,}8^n$, $h[0] = 0{,}2$
```

### S2 · MEDIO · El impulso solo se define en muestras y después se usa en continuo

`src/content/temas/senales-control/senales-y-sistemas/tema.mdx`. El mismo tema habla de la respuesta al impulso de un RC y da la integral de convolución; el siguiente define $H(s)$ como transformada de esa respuesta. Sin $\delta(t)$ se entiende «un 1 en $t = 0$», que en continuo no produce nada. RES.6-007, Lecture 3 (leída): altura infinita, ancho cero, área finita, y lo que importa es cómo se integra.

**Actual:**

```text
$\delta[n] = u[n] - u[n-1]$<Cita f="mit-6007" loc="Lecture 3" />.
```

**Nuevo:**

```text
$\delta[n] = u[n] - u[n-1]$<Cita f="mit-6007" loc="Lecture 3" />. En continuo, el impulso $\delta(t)$ es el límite de un pulso de área 1 cada vez más angosto y más alto: lo que cuenta es su área, no su altura<Cita f="mit-6007" loc="Lecture 3" />.
```

### F1 · MEDIO · $H(f)$ entra en la «propiedad estrella» sin decir qué es

`src/content/temas/senales-control/fourier-y-laplace/tema.mdx`. $Y(f) = H(f)\,X(f)$ no presenta $Y$ ni $H$, y es la bisagra con el tema anterior, que llama «respuesta en frecuencia» solo a cuánto pasa y omite la fase. La trivia `q-convolucion-en-frecuencia` también la usa. Son dos cambios, uno en cada tema.

En `src/content/temas/senales-control/fourier-y-laplace/tema.mdx`:

**Actual:**

```text
$Y(f) = H(f)\,X(f)$<Cita f="mit-6007" loc="Lecture 9" />.
```

**Nuevo:**

```text
$Y(f) = H(f)\,X(f)$<Cita f="mit-6007" loc="Lecture 9" />. $X$ e $Y$ son las transformadas de la entrada y de la salida, y $H$, la de la respuesta al impulso $h$: es la **respuesta en frecuencia** (*frequency response*), que dice cuánto cambia el sistema la amplitud y la fase de cada senoide.
```

En `src/content/temas/senales-control/senales-y-sistemas/tema.mdx`:

**Actual:**

```text
Cuánto deja pasar de cada frecuencia es la **respuesta en frecuencia**,
```

**Nuevo:**

```text
Cuánto deja pasar de cada frecuencia, y cuánto la atrasa, es la **respuesta en frecuencia**,
```

### F2 · MEDIO · El RC con Laplace salta justo los dos pasos que usan la tabla

`src/content/temas/senales-control/fourier-y-laplace/tema.mdx`. Es el único ejemplo resuelto. No dice que $V$ es la transformada de $v$, por qué la fuente pasa a ser $V_f/s$ ni de dónde sale $e^{-t/\tau}$ al volver. Con dos pares alcanza, y salen de la integral de arriba: $\int_0^\infty e^{-at}e^{-st}dt = 1/(s+a)$, y con $a = 0$, $1/s$. Tampoco explica las fracciones simples, y `integrales-y-edo`, su prerrequisito, avisa que las deja afuera. Son tres cambios.

En `src/content/temas/senales-control/fourier-y-laplace/tema.mdx`:

**Actual:**

```text
cumple $RC\,v' + v = V_f$. Con $\tau = RC$:
```

**Nuevo:**

```text
cumple $RC\,v' + v = V_f$. De la tabla hacen falta dos renglones, que salen de la integral de arriba: la constante 1 se transforma en $1/s$, y $e^{-at}$, en $1/(s+a)$. Con $\tau = RC$ y $V(s)$ la transformada de $v(t)$:
```

En `src/content/temas/senales-control/fourier-y-laplace/tema.mdx`:

**Actual:**

```text
3. En fracciones simples: $V
```

**Nuevo:**

```text
3. En fracciones simples, o sea partido en sumandos que estén en la tabla (comprobalo sacando denominador común): $V
```

En `src/content/temas/senales-control/fourier-y-laplace/tema.mdx`:

**Actual:**

```text
4. Volviendo: $v(t)
```

**Nuevo:**

```text
4. Volviendo, con $a = 1/\tau$ en el segundo término: $v(t)
```

### F3 · MEDIO · El Bode da decibeles sin decir cómo se calculan

`src/content/temas/senales-control/fourier-y-laplace/tema.mdx`. El campus solo explica el decibel como $10\log_{10}$ de un cociente de **potencias** (`senales-frecuencia-ruido`). Con esa regla, la ganancia 0,1 de $10f_c$ da −10 dB, y la tabla dice −20. Tampoco dice que $\omega$ es $2\pi f$ ni por qué se pone $s = j\omega$. Además, Åström §8.4 (leído) dibuja la ganancia en escala logarítmica, no en dB: la cita queda en lo que respalda.

**Actual:**

```text
Se evalúa $H$ en $s = j\omega$ y se dibujan la ganancia en dB y la fase contra la frecuencia en escala logarítmica<Cita f="astrom" loc="§8.4" />.
```

**Nuevo:**

```text
Poner $s = j\omega$, con $\omega = 2\pi f$, es preguntarle al sistema qué le hace a una senoide de frecuencia $f$. Se dibujan la ganancia $|H|$ y la fase contra la frecuencia, en escala logarítmica<Cita f="astrom" loc="§8.4" />. La ganancia suele darse en decibeles: $20\log_{10}|H|$. Es 20 y no 10 porque $|H|$ compara amplitudes, y la potencia va con el cuadrado.
```

### F4 · MENOR · «Hasta la frecuencia de corte deja pasar casi todo»

`src/content/temas/senales-control/fourier-y-laplace/tema.mdx`. En el corte pasa el 70,7 % de la amplitud, la mitad de la potencia, como dice `capacitores-rc-y-rl`.

**Actual:**

```text
hasta la frecuencia de corte deja pasar casi todo, y mucho después pierde
```

**Nuevo:**

```text
muy por debajo de la frecuencia de corte deja pasar casi todo (en el corte, el 71 % de la amplitud), y muy por encima pierde
```

### D1 · MEDIO · La ventana parece gratis

`src/content/temas/senales-control/filtros-digitales/tema.mdx`. «Lo arregla» y 40 dB de ventaja: el lector concluye que siempre conviene. Falta el precio, que Smith cap. 16 presenta como el compromiso a elegir. Con el programa del tema, la ganancia cae de 0,9 a 0,1 entre 38,2 y 61,9 Hz con Blackman, y entre 45,1 y 54,4 Hz recortando. `p-ventanas` da por sabido que el filtro corto tiene la transición más ancha, y el tema no lo dice. Son dos cambios.

En `src/content/temas/senales-control/filtros-digitales/tema.mdx`:

**Actual:**

```text
como la de Blackman, lo arregla<Cita
```

**Nuevo:**

```text
como la de Blackman, las baja muchísimo<Cita
```

En `src/content/temas/senales-control/filtros-digitales/tema.mdx`:

**Actual:**

```text
queda unos 40 dB más abajo que recortando a secas.
```

**Nuevo:**

```text
queda unos 40 dB más abajo que recortando a secas. El precio está cerca del corte: la ganancia tarda unos 24 Hz en caer de 0,9 a 0,1, contra unos 9 Hz sin ventana. Para angostar esa **transición** hacen falta más coeficientes, o sea más cuentas y más retardo.
```

### C1 · MEDIO · «Sobrepico», «se asienta» y «la banda» no se definen

`src/content/temas/senales-control/control-y-pid/tema.mdx`. Son las medidas con las que el tema compara todos los ajustes y las que lee el simulador. «Tarda más en entrar en la banda» no dice cuál; en el código es ±2 % de la referencia.

**Actual:**

```text
el sistema se pasa 11,8 % y se asienta en unos 11,4 s.
```

**Nuevo:**

```text
el sistema se pasa 11,8 % de lo pedido (el **sobrepico**, *overshoot*) y se asienta en unos 11,4 s: desde ahí queda siempre a menos del 2 % de la referencia.
```

### C2 · MEDIO · La ducha queda sin respuesta

`src/content/temas/senales-control/control-y-pid/tema.mdx`. El caso pregunta cómo corregir sin pasarse y el tema explica por qué el retardo hace oscilar, pero nunca qué hacer. Solo aparece en la explicación de `e-parejas-partes`. La ganancia crítica con 4 s de retardo la calculé con la fórmula del simulador, que la muestra como «Kp crítico».

**Actual:**

```text
cuánto atraso extra aguanta el lazo antes de eso<Cita f="astrom" loc="§9.3" />.
```

**Nuevo:**

```text
cuánto atraso extra aguanta el lazo antes de eso<Cita f="astrom" loc="§9.3" />.

Por eso, a más retardo, menos ganancia. En el simulador, pasar el retardo de 2 a 4 s baja el «Kp crítico» de 8,50 a 4,59. En la ducha es lo mismo: girá poco y esperá a que llegue el agua antes de volver a corregir. La otra salida es acortar el retardo, por ejemplo midiendo más cerca del actuador.
```

### C3 · MENOR · El error que deja la proporcional se explica como ley general

`src/content/temas/senales-control/control-y-pid/tema.mdx`. Vale para plantas como la del simulador. Si la planta integra (la posición de un motor), la proporcional sola llega a la referencia: sale de la misma fórmula del tema, con $P(0)$ infinito. Es de lo primero que se ve en Sistemas de Control. Son dos cambios.

En `src/content/temas/senales-control/control-y-pid/tema.mdx`:

**Actual:**

```text
**no llega a cero**: para sostener la salida
```

**Nuevo:**

```text
**no llega a cero**: en una planta como esta, para sostener la salida
```

En `src/content/temas/senales-control/control-y-pid/tema.mdx`:

**Actual:**

```text
$P(0) = 1$ y con $k_p = 3$ da 0,25.
```

**Nuevo:**

```text
$P(0) = 1$ y con $k_p = 3$ da 0,25. Si la planta ya acumula por su cuenta, como la posición de un motor, $P(0)$ es infinito y ese error se anula aun sin parte integral.
```

## Cierre (2026-12-25, director)

Los 16 cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
