# Validación final: área Electricidad y energía

- **Fecha:** 2026-12-24 · **Base:** `ccd208e` · **Validador:** agente distinto del autor y de los verificadores
- **Veredicto:** **APROBADA CON ARREGLOS** (lista cerrada: A1 a A13)

## Qué miré y cómo

- **Muestra:** `instalacion-y-protecciones`, `energia-centro-de-datos`, `frecuencia-y-apagones` y, como cuarto, `trifasica-y-factor-de-potencia` (es el que más normas argentinas cita). Texto y práctica completos.
- **Los otros cinco:** lectura entera de tema y práctica, buscando errores y contradicciones. No contrasté sus citas, salvo las marcadas abajo.
- **Cuentas:** rehechas con script: taller, motor, neutro, horno y pava, cadena de 99,9 %, PUE, BTU/h, matriz 2025, factor de planta, viento, solar, Dinorwig, transformador, ROCOF. Coinciden todas.
- **Ejercicios:** resueltos los de los nueve temas; en los siete `ordenar` probé cada intercambio de pasos vecinos. Falla uno (A1).
- **Simuladores:** leí el código en main y corrí las cuentas de `SimRedElectrica`: 35 % y 73 % de autonomía, sin cambio entre 10 y 20 kWh, −0,25 Hz/s, 13,2 kV inviable. Nada visto en pantalla. Sin build.

### Citas contra el original (documento bajado y pasaje leído)

| Tema | Pasajes | Resultado |
|---|---|---|
| instalación | CDC (primeros auxilios y agua) · argentina.gob.ar, emergencias (911, 107) · SINAE (fuego eléctrico) · ENRE (adaptadores) · SRT (≤30 mA hasta 32 A, 300 ms y 40 ms, TT 20 A, prueba mensual) · ABB (curvas) · Schneider (1,13 y 1,45 In) · OpenStax, Tabla 20.3 | Respaldan. Ver A2 |
| centro de datos | Barroso §4.2.1 (tres funciones, 10-15 s, 15 %, 96-98 %), §4.2.2, §4.1.1, §5.1.2 · LBNL (1,55 → 1,45; 20 % y 30 %; 8 GPU sobre 4 kW) · ASHRAE (30 °C de suba en 5 min) · Green Grid (UPS solo para IT) · NUT (OB LB, `-t`, `fsd`) · WP 26 (W y VA) | Respaldan |
| frecuencia | FIUBA §4.1 a §4.5, §4.8, §4.10, §5.1, §15 y §18 · ENRE 14/5/2021 · NERC tabla 1.1 · Res. 137/92 §1.2 y §2.1 · ENTSO-E (factor de potencia fijo, horarios) | Respaldan. Ver A4 |
| trifásica | Res. 628/2024 (art. 4, Anexos I y II, considerandos, derogación de la 85) · Res. 85/2024 (10 % y 20 %) · Res. 76/2025 (arts. 2 y 3) · Schneider CT 202 §2.1 · Fiore (bicicleta) | Respaldan. Ver A8 |
| otros | Ley 27.424, arts. 3, 8, 12 y 40 (texto en argentina.gob.ar) · CAMMESA, resumen 2025 · New York DHSES (litio) · ENReGE, "Quiénes somos" | Respaldan |

**Tabla de la FIUBA:** las 18 celdas, las tres etapas y las notas (\*), (\*\*) y (\*\*\*) coinciden con §4.10 y con §18. El texto atribuye los puntajes al estudio y separa lo que dijo el ENRE.

**Arreglos de `ccd208e` en los temas 7 a 9:** están todos aplicados y bien (descarga, SINAE, ENReGE, litio, ASHRAE, Green Grid, LBNL). Mover el bloque de la descarga al principio es mejor que lo pedido. Quedan retoques en A2, A10 y A11.

**Instalación, falsa tranquilidad:** no encontré nada que invite a abrir un tablero. Dice bien que la térmica no protege de una descarga, que el diferencial no limita la corriente ni actúa entre vivo y neutro, y que el botón no prueba la tierra. El hueco es el toma de 10 A (A3).

**Contradicciones entre temas:** ninguna en sincronismo, factor de potencia, factor de planta (47 % y 27 % en ambos) ni balance neto. Los 25 048 y 25 105 MW térmicos son de fechas distintas, y cada tema dice la suya.

### No verificado

- Si después de enero de 2025 cambió el 10 % de la Res. 76/2025. La ficha de la 628/2024 en argentina.gob.ar muestra una sola norma modificatoria; no consulté el Boletín Oficial.
- Qué pasó con los cargos a Transener después de mayo de 2021.
- InfoLEG respondió 403 y no insistí.
- Simuladores en pantalla.

## Arreglos

### Grave

**A1. `trifasica-y-factor-de-potencia`, `e-orden-correccion`: hay dos órdenes correctos.** La reactiva actual y la que quedaría salen las dos de P y de un factor de potencia: ninguna necesita a la otra. Quien las invierte acierta y se le marca mal. El verificador lo había dado por bueno. Reemplazar `pasos` por:

```yaml
    pasos:
      - Medir o leer la potencia activa y el factor de potencia actual.
      - Calcular con la tangente la reactiva actual y la que quedaría con el factor deseado.
      - Restar las dos para saber cuántos kvar aportar.
      - Repartir esos kvar entre las tres ramas.
      - Calcular la capacidad de cada rama.
```

### Medios

**A2. `instalacion-y-protecciones`, paso 5 de la descarga: manda a buscar el pulso.** El CDC lo dice, pero la guía argentina de RCP para adultos no lo pide: alcanza con que no responda y no respire, o jadee. Alguien sin práctica pierde tiempo buscándolo, o toma el jadeo por respiración. Reemplazar el paso 5 por:

> 5. Cuando ya no esté en contacto con la corriente, fijate si responde y si respira. Si no responde y no respira, o solo jadea, empezá ya la reanimación (RCP): comprimí el centro del pecho, 100 a 120 veces por minuto, y seguí lo que te indiquen por teléfono<Cita f="ar-rcp" />. No pierdas tiempo buscando el pulso (oficio). Si hay un desfibrilador (DEA), encendelo y seguí sus instrucciones<Cita f="ar-rcp" />.

```yaml
  - id: ar-rcp
    tipo: doc-oficial
    autor: "Ministerio de Salud de la Nación, en argentina.gob.ar"
    titulo: "RCP en adultos"
    url: https://www.argentina.gob.ar/node/7664
```

**A3. `instalacion-y-protecciones`, "Zapatillas y alargues": "directo a la pared" tranquiliza de más.** El horno del ejemplo toma 11,4 A y hay tomas de 10 A. Después de "no a una zapatilla ni a un alargue (oficio)." agregar:

> Y mirá el toma: los hay de 10 A y de 20 A<Cita f="apse-tomas" />. Uno de 10 A llega a 2 200 W con 220 V, así que el horno del ejemplo (2 500 W, 11,4 A) ya lo pasa. Si la ficha no entra, no le pongas un adaptador: pedile al matriculado un toma y un circuito para ese aparato (oficio).

```yaml
  - id: apse-tomas
    tipo: articulo
    autor: "Gustavo Capo y Daniel Leuzzi"
    titulo: "Marco normativo de fichas y tomacorrientes"
    editorial: "Ingeniería Eléctrica"
    edicion: "diciembre de 2015"
    url: https://www.editores-srl.com.ar/sites/default/files/ie305_apse_marco_normativo_fichas_tomacorrientes.pdf
```

**A4. `frecuencia-y-apagones`, frase del ENRE: nombra a una sola empresa.** La misma nota informa cargos y procesos contra muchos otros. Reemplazar "Aparte del estudio, el ENRE informó en mayo de 2021…" por:

> Aparte del estudio, el ENRE informó en mayo de 2021 que consideraba a Transener la principal responsable de llevar el sistema al colapso. En la misma nota dijo que ya había formulado cargos a más de 300 distribuidores y grandes usuarios, y que seguía el proceso contra generadores y otras transportistas<Cita f="enre-nota-2021" />. Es la posición del regulador en esa fecha: acá no se cubre cómo terminaron esos procesos.

**A5. `energia-centro-de-datos`, NUT: esperar a "batería baja" puede ser tarde.** El tema no avisa que ese umbral tiene que alcanzar para apagar todo. Después de "antes de que se apague la principal<Cita f="nut" />." agregar:

> Ese aviso puede llegar tarde: el umbral depende de la UPS (`battery.charge.low`, `battery.runtime.low`)<Cita f="nut" />. Medí cuánto tarda en apagarse todo y dejá un umbral con margen de sobra (oficio).

**A6. `energia-centro-de-datos`, `e-tablero-compartido`: "Nada, porque hay 2N" es defendible.** En ese instante los servidores no notan nada, como dice el propio `Profundizar`. Reemplazar esa opción por:

```yaml
      - texto: Las dos UPS siguen recibiendo energía de entrada, porque hay 2N
        explicacion: Las dos pierden la entrada juntas. Los servidores siguen andando, pero con el tiempo contado.
```

### Menores

**A7. `instalacion-y-protecciones`, `c-termica-del-domingo`: se contradice.** La consecuencia dice "No vuelve a saltar" y el nodo siguiente, "A la semana salta de nuevo". Poner: `consecuencia: Por ahora no salta y tenés un dato útil para la visita.`

**A8. `trifasica-y-factor-de-potencia`, caso real: el recargo llega el mismo mes.** El tema explica después que primero avisan y dan 60 días. Reemplazar "Este mes sumaron tres motores a la línea (todo ilustrativo)." por "Hace unos meses sumaron tres motores a la línea, y la distribuidora ya les había avisado (todo ilustrativo)."

**A9. `instalacion-y-protecciones`, viñeta "Cortar y llamar": falta el número.** Reemplazar "salí y llamá a los bomberos;" por "salí y llamá a los bomberos (100) o al 911<Cita f="ar-emergencias" />;".

**A10. `almacenamiento-de-energia`, `<Ojo>`: manda a trasladar una batería caliente.** Reemplazar "Una batería hinchada, golpeada o caliente no se carga ni se pincha: dejá de usar el equipo y llevalo a un servicio técnico o a un punto de reciclado." por:

> Una batería hinchada, golpeada o caliente no se carga ni se pincha: dejá de usar el equipo y, ya frío, llevalo a un servicio técnico o a un punto de reciclado. Si se sigue calentando sola, tratala como si humeara (oficio).

**A11. `instalacion-y-protecciones`, última línea de la descarga: "el cable caído" no tiene antecedente.** Poner: "Si hay un cable caído en la calle, no te acerques: llamá a la distribuidora y a emergencias<Cita f="cdc-electricidad" />."

**A12. `frecuencia-y-apagones`, consigna: pregunta "¿más rápida o más honda?" y pasan las dos cosas** (de 49,47 a 49,18 Hz). Poner: "¿la caída es más rápida, más honda o las dos cosas?"

**A13. `trifasica-y-factor-de-potencia`, "Lo que dice la norma": no dice que el ENRE cambió**, como sí hace el tema de la red. Después de "el resto del país tiene sus propias reglas." agregar: "Las firmó el ENRE, cuyas funciones asume progresivamente el ENReGE desde mayo de 2026."

## Veredicto

**APROBADA CON ARREGLOS.** A1 a A6 van antes de publicar; A7 a A13, en la misma pasada. Los textos son exactos: alcanza con comprobar que se aplicaron tal cual, sin otra ronda de verificación.

## Cierre

- A1: aplicado
- A2: aplicado
- A3: aplicado
- A4: aplicado
- A5: aplicado
- A6: aplicado
- A7: aplicado
- A8: aplicado
- A9: aplicado
- A10: aplicado
- A11: aplicado
- A12: aplicado
- A13: aplicado
