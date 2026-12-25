# Validación final: 4 proyectos de señales, control y electrónica

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 0b9d579

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| el-eco-de-tu-pieza | 0 | 0 | 2 |
| la-pelota-que-flota | 0 | 2 | 2 |
| radio-por-software | 0 | 1 | 2 |
| parlante-con-transistores | 0 | 0 | 1 |

**Conviene aplicar B1, B2 y C1 antes de publicar.** Ninguno es grave.

Los bloques son literales, con su sangría. Por script: cada «Actual» aparece una sola vez en su archivo, y los cuatro archivos con todos los cambios puestos pasan `esquemaProyecto` (paso más largo: 1198 de 1200, `s-wav`). El código se volvió a sacar de los YAML cambiados: las tres pruebas pasan y fallan al romper lo que dicen cuidar. Los `.ino`, solo sintaxis y tipos con cabeceras imitadas.

## Hallazgos

### A1 · MENOR · Un golpe que satura mide de más y nadie avisa

`src/content/proyectos/el-eco-de-tu-pieza.yaml`, `s-wav`. Un globo a un par de metros puede pasar el máximo del micrófono (oficio), y el texto deja esa revisión a mirar la onda. Con golpes inventados de 1,2 s: si la señal real es 10 veces el máximo mide 1,33 a 1,34 s, y con 30 veces, 1,46 a 1,48; sin saturar, 1,2. Con el cambio, `escuchar.py` y `medir.py` lo avisan (probado). No ve el recorte de un celular que satura por debajo del máximo del archivo.

**Actual:**

```text
              crudo = array.array("h", w.readframes(w.getnframes()))
          if sys.byteorder == "big":
              crudo.byteswap()
```

**Nuevo:**

```text
              crudo = array.array("h", w.readframes(w.getnframes()))
          if sys.byteorder == "big":
              crudo.byteswap()
          if max(map(abs, crudo)) >= 32767:
              print(ruta, "toca el tope: repetí más lejos")
```

### A2 · MENOR · Oídos, en el paso donde se revienta el globo

`src/content/proyectos/el-eco-de-tu-pieza.yaml`, `s-grabar`. La lista de Seguridad pide alejarlo de los oídos, pero el paso no lo repite, y en un baño chico el estallido rebota (oficio). Con las manos ocupadas no te podés tapar los oídos.

**Actual:**

```text
y reventá un globo (o golpeá las tablitas) una sola vez.
```

**Nuevo:**

```text
y, con tapones en los oídos y el globo lejos de la cara, reventalo (o golpeá las tablitas) una sola vez.
```

### B1 · MEDIO · Una base mal escrita puede poner el ventilador a pleno

`src/content/proyectos/la-pelota-que-flota.yaml`, `s-sketch` y `s-bucle`. Con coma decimal, `b 0,47` se lee como 0 (`toFloat` corta en la coma) y el tope de abajo queda en −0,15. Con la pelota 4 cm por encima de lo pedido, el PID da −0,008; ese negativo pasa a un entero sin signo enorme y `ledcWrite` lo lleva al máximo (código del núcleo ESP32 leído). O sea: pide apagar y sopla al 100 %. Con el cambio da 0, y la coma vale como punto. Son dos cambios.

**Actual:**

```text
        if (c == 'b') { pid.base = v; pid.minimo = v - 0.15f; pid.maximo = v + 0.15f; }
```

**Nuevo:**

```text
        if (c == 'b') { pid.base = v; pid.minimo = mayor(v - 0.15f, 0); pid.maximo = menor(v + 0.15f, 1); }
```

**Actual:**

```text
          l.trim();
```

**Nuevo:**

```text
          l.trim();
          l.replace(',', '.');   // «0,47» también vale
```

### B2 · MEDIO · Dos errores de armado que el chequeo no descubre

`src/content/proyectos/la-pelota-que-flota.yaml`, `s-circuito` y `s-abierto`. La continuidad entre +12 V y GND no suena con el diodo al revés, porque el MOSFET apagado corta ese camino: el corto aparece al arrancar el ventilador, a través del MOSFET y el diodo. Y con fuente y drenador cruzados, el diodo interno del MOSFET deja el ventilador siempre prendido y disipa cerca de 0,8 W a 1 A. Ningún paso decía qué tiene que pasar al enchufar los 12 V por primera vez. Son dos cambios.

**Actual:**

```text
      El ESP32 se alimenta por USB; los 12 V **nunca** tocan una pata de la placa. Ventilador de 4 cables: usá solo alimentación y negativo. Antes de enchufar, medí con el multímetro que no haya continuidad entre +12 V y GND.
```

**Nuevo:**

```text
      El ESP32 se alimenta por USB; los 12 V **nunca** tocan una pata de la placa. Ventilador de 4 cables: usá solo alimentación y negativo. Sin enchufar, medí que no haya continuidad entre +12 V y GND. Eso no descubre un diodo al revés: ponelo a prueba con el tester en modo diodo, punta roja en el drenador y negra en +12 V. Tiene que marcar entre 0,1 y 0,4 V; si no, está al revés o flojo, y al arrancar el ventilador sería un corto.
```

**Actual:**

```text
      Cargá `pelota.ino`, abrí el monitor serie a 115200
```

**Nuevo:**

```text
      Con los 12 V todavía desenchufados, cargá `pelota.ino`. Recién entonces enchufalos: el ventilador tiene que quedar **quieto**. Si gira solo, desenchufá: fuente y drenador del MOSFET están cruzados. Abrí el monitor serie a 115200
```

### B3 · MENOR · Medir la fuente antes de usarla, y el alambre sin 12 V

`src/content/proyectos/la-pelota-que-flota.yaml`, `s-mecanica` y `s-sensor`. El primer enchufe es directo al ventilador, sin haber comprobado tensión ni polaridad; y se mete un alambre en el tubo sin decir que los 12 V estén cortados. Son dos cambios.

**Actual:**

```text
Con la fuente **desenchufada**, conectá el ventilador directo a los 12 V respetando la polaridad, meté la pelota y enchufá, con la cara apartada de la boca del tubo.
```

**Nuevo:**

```text
Medí primero la fuente sola con el multímetro: unos 12 V de continua, y marcá cuál es el positivo. Con la fuente **desenchufada**, conectá el ventilador directo a los 12 V respetando la polaridad, meté la pelota y enchufá, con la cara apartada de la boca del tubo.
```

**Actual:**

```text
Movela con un alambre a alturas conocidas
```

**Nuevo:**

```text
Con los 12 V desenchufados, movela con un alambre a alturas conocidas
```

### B4 · MENOR · Girar la perilla de golpe toca el piso

`src/content/proyectos/la-pelota-que-flota.yaml`, `listoCuando`. En el modelo, con las ganancias del texto, un salto de 35 a 5 cm llega a 0; en 3 s, a 0,2 cm; en 8 s, no baja de 2,4. La condición se cumple girando despacio.

**Actual:**

```text
entre 5 y 35 cm que cambiás con la perilla, sin tocar
```

**Nuevo:**

```text
entre 5 y 35 cm que cambiás girando despacio la perilla, sin tocar
```

### C1 · MEDIO · La salida para PC lentas rompe la prueba

`src/content/proyectos/radio-por-software.yaml`, `s-vivo`. Con 32 y 64 coeficientes, `prueba.py` falla en el piloto de 19 kHz: quien sigue el consejo pierde el primer «Está listo cuando». Además, el filtro de audio no tiene que ver con la vecina, sino con el piloto. Con 32 y 80 la prueba pasa y tarda casi lo mismo que con 32 y 64 (cerca de un 15 % menos que 48 y 96; PC ocupada, medida aproximada).

**Actual:**

```text
o bajá los 48 coeficientes del primer filtro a 32 y los 96 del de audio a 64 (se oye un poco peor la vecina). En un Ryzen 5 3450U no llegó con 48 y 96 (1,1 s por segundo) y sí con 32 y 64 (0,8 s).
```

**Nuevo:**

```text
o bajá los 48 coeficientes del primer filtro a 32 y los 96 del de audio a 80 (filtran un poco peor la vecina y el piloto), y volvé a correr `prueba.py`: con 64 en el de audio el piloto se cuela y la prueba falla. En un Ryzen 5 3450U, 48 y 96 no llegaron (1,1 s por segundo); 32 y 80 tardan cerca de un 15 % menos.
```

### C2 · MENOR · Falta avisar del volumen

`src/content/proyectos/radio-por-software.yaml`, `s-pruebas` y `seguridad`. Es el único de los tres con sonido que no lo dice. El tono sale al 60 % del máximo, y con ruido puro en la entrada (sin emisora) el programa entrega 0,14 eficaz con picos de 0,52. Son dos cambios.

**Actual:**

```text
se escucha un tono limpio.
```

**Nuevo:**

```text
se escucha un tono limpio (bajá antes el volumen).
```

**Actual:**

```text
  - "Los extremos del alambre pinchan:
```

**Nuevo:**

```text
  - "Bajá el volumen antes de cada reproducción, sobre todo con auriculares: el tono de prueba es fuerte y, sin emisora, sale un soplido tan fuerte como una voz"
  - "Los extremos del alambre pinchan:
```

### C3 · MENOR · El conector del coaxil

`src/content/proyectos/radio-por-software.yaml`, `materiales`. El receptor trae SMA hembra (oficio: la guía citada no lo dice); con otro SMA hembra no se puede conectar.

**Actual:**

```text
y coaxil con conector SMA"
```

**Nuevo:**

```text
y coaxil con conector SMA macho"
```

### D1 · MENOR · Se pide soldar y no está en la lista

`src/content/proyectos/parlante-con-transistores.yaml`, `materiales`. `s-caja` manda «Soldá bien los diodos», y el soldador solo aparece en la nota del costo, como no incluido.

**Actual:**

```text
  - { nombre: "Caja para montarlo y celular con una aplicación generadora de tonos" }
```

**Nuevo:**

```text
  - { nombre: "Caja para montarlo y celular con una aplicación generadora de tonos" }
  - { nombre: "Soldador, estaño, soporte y placa perforada", nota: "Para el montaje final: en la caja, un diodo de protoboard se suelta" }
```

## Lo que se comprobó y está bien

- **Eco:** armado en orden con grabaciones inventadas: 0,58 / 1,39 / 0,39 s donde había 0,6 / 1,4 / 0,38. La integral hacia atrás, la resta del ruido y la recta están bien. La prueba falla sin el conjugado y sin el control de margen.
- **Pelota:** la prueba falla con la derivada invertida y sin el tope de salida. En el modelo, solo con P oscila entre 0,002 y 0,004, así que el método de ajuste llega a los números del texto; el doble de `p` sin `d` oscila, y la tabla de tres ajustes va a mostrar diferencias. El tope de la integral, el filtro y la derivada sobre la medida coinciden con el tema de PID.
- **Radio:** signo del corrimiento, escala (75 kHz = 1), decimación 4 y 5 después de filtrar, de-énfasis y bloques. La prueba falla sin el corrimiento. Solo recibe, y FM pública.
- **Amplificador:** punto de trabajo rehecho con un modelo propio (β 100 a 300): base 1,16 a 1,24 V, emisor 0,46 a 0,54, colector 5,0 a 5,6, unas 6,3 veces, recorte desde 0,34 a 0,40 V eficaces; completo, 43 a 45 mA y 3,4 / 4,1 / 4,5 para β 50 / 100 / 200. Con los dos BD intercambiados quedarían unos 5 V sobre los 47 Ω (cálculo): el límite de 1,5 V lo descubre. La tabla de fallas del verificador no se repitió.
- **Fuentes abiertas:** Smith cap. 16 y 18; J. O. Smith (EDC); PySDR (RDS y muestreo); 47 CFR 73.317(e); guía de RTL-SDR; LEDC; hojas del AO3400A y del BD139. De Åström y de Fiore, solo los títulos de sección y los términos buscados.
- **Vale la pena:** los cuatro terminan en algo para mostrar, y horas y dificultad son creíbles.

## Sin comprobar

Nada armado: ni sonido real, ni ventilador, sensor en el tubo, receptor, antena o amplificador. Tampoco la compilación para ESP32, los precios ni Windows. La disposición de patas del BD139 vista de frente y del AO3400A sale de oficio y del dibujo de las hojas, no de una pieza en la mano.

## Cierre (2026-12-25, director)

Los 14 cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
