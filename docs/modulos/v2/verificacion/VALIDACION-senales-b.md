# Validación final: modulación, líneas y antenas, y química

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 381d164

| Tema | Veredicto | Graves | Medios | Menores |
|---|---|---|---|---|
| modulacion-y-comunicaciones | aprobado con arreglos | 1 | 2 | 0 |
| lineas-y-antenas | aprobado con arreglos | 0 | 3 | 1 |
| quimica-para-electronica | aprobado con arreglos | 0 | 6 | 1 |

No encontré fórmulas ni cuentas equivocadas. Lo grave es una frase legal. Lo demás son avisos de seguridad que quedaron cortos, símbolos sin presentar y tres ideas contadas a medias. Las prácticas no cambian.

Por script: los 19 «Actual» aparecen una sola vez en su archivo, los cambios se aplican juntos sin pisarse, el encabezado de los tres temas (ya con los cambios) y sus `practica.yaml` se leen como YAML, y no queda ninguna cita sin su fuente. No corrí el esquema ni el build.

## Qué miré

- **Los 3 temas y sus prácticas**, leídos enteros.
- **Programas:** los dos publicados, corridos; dan la salida publicada.
- **Ejercicios rehechos (4 por tema):** Carson, bits por símbolo, índice de AM desde la envolvente y repetición con voto; ROE y potencia con 75 Ω, pérdida a 5800 MHz, presupuesto con Fresnel (margen 20,5 dB; 5,8 m) y tabla de ROE; celda Mg–Cu, metalizado, resistencia del cable y resistencia interna del limón. Respuestas únicas, tolerancias que no aceptan el error típico, y errores comunes que salen del error que describen.
- **SimSenal (código de `contenido-energia`, no en pantalla):** `modulacion` y `linea` tienen los controles, los rangos, los dos botones y las lecturas que piden las consignas; pasar de AM a FM conserva el índice y se llega a 2,4.
- **Ley, abierta hoy:** Código Penal, art. 153; ley 19.798, arts. 6, 18 y 19.
- **Citas, pasaje leído en copia local salvo aviso:** MIT 6.02 §14.1 y 47 CFR 73.1570 (b); TI SLLA272 §6 y UIT-R P.526 (60 %); Energizer FAQ, preg. 3, 8 y 13, e Indium (tipos de flux). También Montana, Duracell, EPA, USFA, NWS y el manual de Energizer. Respaldan lo que se les cuelga. La CPSC hoy me dio 403 y no insistí: leí la copia que bajó la verificación.
- **Coherencia:** con `senales-frecuencia-ruido` (S/N y capacidad), `fourier-y-laplace` (presenta $j$), `shannon` (repetición y Hamming), `radio-satelites-y-gps`, `campos-electromagneticos` y `almacenamiento-de-energia`, buscando los pasajes en común, no releídos enteros. No hay choques; lo que faltaba unir está en M3 y Q4.

## Hallazgos

### M1 · GRAVE · «Escuchar lo podés hacer», sin límite, puede ser delito

`src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`. El recuadro legal autoriza a escuchar cualquier cosa. El art. 153 del Código Penal (abierto hoy, texto actualizado) castiga con 15 días a 6 meses de prisión al que «indebidamente interceptare o captare» telecomunicaciones de un sistema privado o de acceso restringido, y la ley 19.798, art. 18, dice que la correspondencia de telecomunicaciones es inviolable. A quien se compre un receptor por software el texto le da una luz verde que la ley no da. Son dos cambios: el recuadro y la fuente nueva.

En `src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`:

**Actual:**

```text
<Ojo titulo="Recibir sí, transmitir con permiso">

Escuchar y simular lo podés hacer. **Transmitir** es otra cosa:
```

**Nuevo:**

```text
<Ojo titulo="Escuchar la radio sí, transmitir con permiso">

Simular, y escuchar lo que se emite para todo el público, como las radios de AM y FM, lo podés hacer. Que una señal llegue a tu antena no la hace pública: captar sin derecho comunicaciones de un sistema privado o de acceso restringido es delito<Cita f="codigo-penal" loc="art. 153" />. **Transmitir** es otra cosa:
```

En `src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`:

**Actual:**

```text
  - id: ieee-8023ab
```

**Nuevo:**

```text
  - id: codigo-penal
    tipo: doc-oficial
    autor: "República Argentina"
    titulo: "Código Penal, ley 11.179 (texto actualizado)"
    ubicacion: "art. 153"
    url: https://www.argentina.gob.ar/normativa/nacional/ley-11179-16546/actualizacion
  - id: ieee-8023ab
```

### M2 · MEDIO · Falta el trato central de la FM: ancho de banda a cambio de menos ruido

`src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`. El tema dice que la FM ocupa 180 kHz y que resiste el ruido, pero no une las dos cosas, y la explicación del limitador deja creer que el ruido solo toca la altura y que la FM gana siempre. Tampoco dice que en el caso ayuda la banda: es la misma mezcla de causas que el recuadro del alcance pide no hacer. Montana (leída) respalda solo el rechazo del ruido de amplitud; lo que se agrega va como criterio de oficio. Son dos cambios.

En `src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`:

**Actual:**

```text
así que buena parte de ese ruido se va<Cita f="montana-fm" />.
```

**Nuevo:**

```text
así que buena parte de ese ruido se va<Cita f="montana-fm" />. En la licuadora hay además otro motivo: el ruido de un motor suele llegar más débil a 100 MHz que a 1 MHz (criterio de oficio).
```

En `src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`:

**Actual:**

```text
$\beta = 5$ y $B \approx 180$ kHz.
```

**Nuevo:**

```text
$\beta = 5$ y $B \approx 180$ kHz. Una AM con ese mismo audio ocuparía 30 kHz. El ancho de más compra algo: el ruido también mueve un poco la frecuencia, y cuanto más grande es la desviación del mensaje, menos pesa ese corrimiento. Tiene un piso: si la señal llega demasiado débil, la FM se arruina de golpe (criterio de oficio).
```

### M3 · MEDIO · Símbolos sin presentar en AM, en Bessel y en Eb/N0

`src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`. $s(t)$ y $A_c$ aparecen en la fórmula de AM y no se dicen en ningún lado; $n$ aparece en $J_n(\beta)$ sin explicar qué cuenta; y «densidad del ruido» no dice de qué, ni cómo se relaciona con la $S/N$ que ya se vio en señales, frecuencia y ruido ($S = E_b R_b$ y $N = N_0 W$, cuenta propia). El simulador, además, llama fp a la portadora. Son tres cambios.

En `src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`:

**Actual:**

```text
$m$ es el **índice de modulación**:
```

**Nuevo:**

```text
$s(t)$ es la onda que sale y $A_c$, la altura de la portadora sin mensaje. $m$ es el **índice de modulación**:
```

En `src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`:

**Actual:**

```text
$J_n(\beta)$: la portadora es $J_0$<Cita f="sfu-carson" />.
```

**Nuevo:**

```text
$J_n(\beta)$, donde $n$ cuenta las rayas desde el centro: la portadora (fp en el simulador) es $J_0$ y las dos primeras de los costados, $J_1$<Cita f="sfu-carson" />.
```

En `src/content/temas/senales-control/modulacion-y-comunicaciones/tema.mdx`:

**Actual:**

```text
la energía que llega por cada bit dividida por la densidad del ruido.
```

**Nuevo:**

```text
la energía que llega por cada bit dividida por la densidad del ruido, o sea, la potencia de ruido que entra por cada hertz. Se relaciona con la $S/N$ que ya conocés: $E_b/N_0 = \frac{S}{N} \cdot \frac{W}{R_b}$, con $W$ el ancho de banda.
```

### L1 · MEDIO · El caso no se cierra: nunca se dice cómo un rebote inventa un dato

`src/content/temas/senales-control/lineas-y-antenas/tema.mdx`. El caso pregunta por qué llegan datos que nadie mandó. El tema explica que la onda rebota y salta a Γ y a la adaptación, sin el paso que falta: la tensión oscila y vuelve a cruzar el umbral. En el mismo lugar se presenta $Z_L$, que la fórmula de Γ usa sin definir.

**Actual:**

```text
Cuando la onda llega al final y la carga no vale $Z_0$, parte **rebota**<Cita f="ellingson1" loc="§3.12" />.
```

**Nuevo:**

```text
Cuando la onda llega al final y la carga $Z_L$ (lo que está conectado en la punta) no vale $Z_0$, parte **rebota**<Cita f="ellingson1" loc="§3.12" />.

Eso explica el caso. Tras cada flanco, los rebotes van y vienen, y la tensión en la punta puede subir y bajar varias veces antes de quedarse quieta. Si en una de esas vuelve a cruzar el umbral entre 0 y 1, el que recibe cuenta un flanco que nadie mandó (criterio de oficio).
```

### L2 · MEDIO · La ecuación de Friis presenta uno de sus cuatro términos

`src/content/temas/senales-control/lineas-y-antenas/tema.mdx`. Solo se define $L$. $P_r$, $P_t$, $G_t$ y $G_r$ quedan sin nombre, y `p-presupuesto` obliga a usarlos.

**Actual:**

```text
$L$ es la pérdida en espacio libre<Cita
```

**Nuevo:**

```text
$P_t$ es la potencia que se transmite y $P_r$, la que se recibe, en dBm. $G_t$ y $G_r$ son las ganancias de las dos antenas, en dBi, y $L$ es la pérdida en espacio libre<Cita
```

### L3 · MEDIO · Antena y cables: falta qué hacer si se cae

`src/content/temas/senales-control/lineas-y-antenas/tema.mdx`. El recuadro cuida la distancia, pero no dice qué hacer si la antena se va contra un tendido. La reacción natural es sujetarla, y es la que mata: la CPSC (copia local de la verificación; hoy el sitio me dio 403) avisa que uno se electrocuta tocando algo conductor, como una antena, que toque el cable.

**Actual:**

```text
y nunca la pongas donde pueda caer sobre un cable (criterio de oficio).
```

**Nuevo:**

```text
y nunca la pongas donde pueda caer sobre un cable (criterio de oficio). Si se te va para el lado de un cable, soltala y alejate. Si quedó tocándolo, no la toques, ni a ella ni a quien la tenga agarrada: llamá a emergencias y a la distribuidora (criterio de oficio).
```

### L4 · MENOR · `p-dipolo-fm` manda a armar un dipolo y el tema no dice dónde va el cable

`src/content/temas/senales-control/lineas-y-antenas/tema.mdx`. Sin eso la práctica no se puede hacer: el texto da largos, pero no la conexión.

**Actual:**

```text
Para recibir FM, unos centímetros no se notan.
```

**Nuevo:**

```text
Para recibir FM, unos centímetros no se notan. El cable se conecta en el medio: el conductor central a un brazo y la malla al otro, sin que los brazos se toquen entre sí.
```

### Q1 · MEDIO (seguridad) · El vinagre, sin decir para qué pilas ni que no va en la piel

`src/content/temas/matematica-fisica/quimica-para-electronica/tema.mdx`. Duracell (FAQ leída) limita esa limpieza a alcalinas, NiCd y NiMH; el tema la da para cualquier «aparato» y no excluye las de litio. Además, quien lee que el vinagre va contra el líquido cáustico puede ponérselo en una quemadura o en un ojo.

En `src/content/temas/matematica-fisica/quimica-para-electronica/tema.mdx`:

**Actual:**

```text
Para limpiar el aparato<Cita f="duracell-faq" loc="How do I clean up after a battery leak?" />:
```

**Nuevo:**

```text
Para limpiar el aparato, si las pilas eran alcalinas o recargables de níquel (con litio no: dejalo como está y consultá al fabricante; criterio de oficio)<Cita f="duracell-faq" loc="How do I clean up after a battery leak?" />:
```

En `src/content/temas/matematica-fisica/quimica-para-electronica/tema.mdx`:

**Actual:**

```text
No rasques en seco ni soples el polvo,
```

**Nuevo:**

```text
El vinagre es solo para los contactos: en la piel y en los ojos va agua, nunca vinagre. No rasques en seco ni soples el polvo,
```

### Q2 · MEDIO (seguridad) · El hidrógeno «puede juntarse», y no se dice que explota

`src/content/temas/matematica-fisica/quimica-para-electronica/tema.mdx`. El manual de Energizer (leído, p. 4) dice que en una caja estanca el hidrógeno se mezcla con aire y forma una atmósfera explosiva, y que cargarla o ponerla en cortocircuito produce mucho más. El tema cuenta el dato y omite el peligro.

**Actual:**

```text
(una linterna de buceo) puede juntarse<Cita f="energizer-manual" />.
```

**Nuevo:**

```text
(una linterna de buceo) puede juntarse y formar con el aire una mezcla explosiva<Cita f="energizer-manual" />.
```

### Q3 · MEDIO (seguridad) · Enseña a soldar y a usar pilas, y no dice que no se suelda sobre una pila

`src/content/temas/matematica-fisica/quimica-para-electronica/tema.mdx`. Es lo primero que prueba quien arma algo sin portapilas. El calor del soldador puede romper los sellos y hacer que la pila pierda, reviente o se prenda. Ninguna fuente del tema lo dice, así que va como criterio de oficio.

**Actual:**

```text
No abras ni perfores ninguna pila o batería<Cita f="energizer-manual" />,
```

**Nuevo:**

```text
No abras ni perfores ninguna pila o batería<Cita f="energizer-manual" />, no le sueldes cables encima, porque el calor puede hacerla perder, reventar o prenderse (usá un portapilas; criterio de oficio),
```

### Q4 · MEDIO (seguridad) · «Juntalas aparte» mete en la misma bolsa a una de litio hinchada

`src/content/temas/matematica-fisica/quimica-para-electronica/tema.mdx`. El consejo de guardar las pilas gastadas no separa las dañadas. `almacenamiento-de-energia` manda a llevar esas a un servicio técnico o punto de reciclado, y la EPA (leída) a consultar al fabricante. Y de las de botón solo dice «lejos de los chicos», sin qué hacer si se tragan una.

**Actual:**

```text
Guardalas lejos de los chicos (criterio de oficio) y preguntá en tu municipio dónde las reciben.
```

**Nuevo:**

```text
Guardalas lejos de los chicos: si uno se traga una de botón, o sospechás que lo hizo, andá a una guardia ya, sin esperar síntomas (criterio de oficio). Preguntá en tu municipio dónde las reciben. Una de litio hinchada, golpeada o perforada no va con las demás: pedile instrucciones al fabricante<Cita f="epa-pilas" loc="Handling precautions" /> y mirá [almacenamiento de energía](/campus-personal/energia/almacenamiento-de-energia/).
```

### Q5 · MEDIO · La resistividad se usa sin definir, y un ejercicio pide una fórmula que nadie dio

`src/content/temas/matematica-fisica/quimica-para-electronica/tema.mdx`. El tema abre con una escala de resistividades en Ω·m y pregunta cuántas veces más resistivo es un material, sin decir qué es. `e-resistencia-cable` necesita $R = \rho L/A$: busqué «resistividad» y la fórmula en todos los `tema.mdx` de esta rama y no están, tampoco en `ohm-y-kirchhoff`, el prerrequisito.

**Actual:**

```text
los de la capa de más afuera.
```

**Nuevo:**

```text
los de la capa de más afuera.

Para comparar materiales sin que importe la forma de la pieza se usa la **resistividad** $\rho$, en Ω·m. Un cable de largo $L$ y sección $A$ tiene una resistencia $R = \rho L / A$<Cita f="openstax-up2" loc="§9.3" />: más largo, más resistencia; más grueso, menos.
```

### Q6 · MEDIO · «La tensión depende de qué materiales son», dicho como si fuera siempre

`src/content/temas/matematica-fisica/quimica-para-electronica/tema.mdx`. Vale para la pila nueva y en vacío. El manual de Energizer (leído, p. 3) da una descarga en pendiente, con un rango de uso de 1,6 a 0,9 V por celda, por la resistencia interna y el agotamiento. Quien mida 1,2 V en una alcalina usada creerá que es de otro material. La tarjeta y la trivia siguen bien: comparan pilas iguales.

**Actual:**

```text
y la grande dura más<Cita f="openstax-quim" loc="§17.5" />.
```

**Nuevo:**

```text
y la grande dura más<Cita f="openstax-quim" loc="§17.5" />. Eso es con la pila nueva: a medida que se gasta, y mientras entrega corriente, la tensión baja. Una alcalina suele usarse entre 1,6 V y 0,9 V<Cita f="energizer-manual" />.
```

### Q7 · MENOR · «No-clean: no conduce ni corroe» es más categórico en la mesa que en la fábrica

`src/content/temas/matematica-fisica/quimica-para-electronica/tema.mdx`. Indium (leído) lo dice del residuo que queda después de soldar. A mano, el flux que se corrió y no llegó a calentarse sigue activo (criterio de oficio).

**Actual:**

```text
el resto no conduce ni corroe: se puede dejar |
```

**Nuevo:**

```text
el resto no conduce ni corroe: se puede dejar, si se calentó bien; el flux que quedó sin calentar se limpia (criterio de oficio) |
```

**Estado: APROBADOS CON ARREGLOS** (14 hallazgos, 19 cambios).

## Cierre (2026-12-25, director)

Los 19 cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
