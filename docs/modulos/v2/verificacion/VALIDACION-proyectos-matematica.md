# Validación final: los 3 proyectos de matemática y física

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 5e3e5d9

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| gravedad-con-un-hilo | 0 | 1 | 0 |
| rutas-de-tu-barrio | 0 | 1 | 1 |
| motor-de-fisica | 0 | 1 | 3 |

Los bloques son literales, con su sangría. Por script: cada «Actual» aparece una sola vez en su archivo, y los tres archivos con todos los cambios puestos pasan `esquemaProyecto` (paso más largo: 1199 de 1200). El código cambiado se corrió aplicado en una copia.

## Hallazgos

### G1 · MEDIO · La prueba de «cuál incertidumbre pesa más» puede dar al revés

`src/content/proyectos/gravedad-con-un-hilo.yaml`, `s-concluir`. El programa agranda la incertidumbre de la recta cuando chi² pasa de lo esperado (`f`), y eso tapa lo que se quiere medir. Con el `simulado.csv` publicado, bajar `U_LARGO` de 0,002 a 0,001 **sube** U de 0,166 a 0,176, y ponerlo en 0 la lleva a 0,205: el lector concluiría que el largo no pesa, cuando es lo que más pesa. En 3000 experimentos simulados por mí (0,12 s de ruido por tanda) pasa en 17 de cada 100. El cuarto «Está listo cuando» depende de esta prueba. Con `f = 1.0`, en una copia, el orden sale bien; las cifras del texto nuevo son de esa corrida.

**Actual:**

```text
Para saber cuál pesa más, cambiá `U_LARGO`, `U_CINTA` y `U_ANGULO` de a uno y mirá cuánto se mueve U; el archivo `.svg` del gráfico hay que renombrarlo antes de cada corrida.
```

**Nuevo:**

```text
Para saber cuál pesa más, hacé una copia, `pesos.py`, con `f = 1.0` en `ajustar`: si no, el agrandado por chi² tapa el efecto y hasta lo invierte. Ahí poné en 0 `U_LARGO`, `U_CINTA` y `U_ANGULO`, de a uno: pesa más el que más achica U, y lo que queda sin `U_LARGO` es casi todo dispersión del cronómetro. Con `simulado.csv`, U = 0,108 baja a 0,060 sin el largo, a 0,106 sin la cinta y a 0,105 sin el ángulo. Esa copia es solo para comparar: informá la U de `analisis.py`. El `.svg` del gráfico hay que renombrarlo antes de cada corrida.
```

### B1 · MEDIO · La grabación del GPS puede publicar el domicilio

`src/content/proyectos/rutas-de-tu-barrio.yaml`, `s-caminar`. Seguridad pide no publicar los recorridos, pero el paso no avisa que una app puede subirlos ni que la grabación no tiene que arrancar en la puerta de casa: aunque la primera parada sea pública, el registro muestra desde dónde saliste. Es un criterio de privacidad; no comparé apps.

**Actual:**

```text
Después caminá la exacta y medí por tu cuenta: recorrido por GPS, o pasos calibrados caminando 20 m medidos con cinta.
```

**Nuevo:**

```text
Después caminá la exacta y medí por tu cuenta: recorrido por GPS, o pasos calibrados caminando 20 m medidos con cinta. Si usás una app, fijate antes que guarde en el teléfono o que la actividad quede privada, y empezá y cortá la grabación en la primera parada, no en tu puerta.
```

### B2 · MENOR · No dice cómo sacar latitud y longitud del mapa

`src/content/proyectos/rutas-de-tu-barrio.yaml`, `s-componente`. «Las copiás del mapa» no alcanza: no están a la vista. En el código y la traducción de openstreetmap.org, el menú del clic derecho tiene «Mostrar dirección», que abre `/search?lat=…&lon=…`. Leído en el código, no probado en el sitio.

**Actual:**

```text
(las tuyas las copiás del mapa, con punto decimal)
```

**Nuevo:**

```text
(las tuyas: en openstreetmap.org, clic derecho, «Mostrar dirección»; `lat` y `lon` salen en la URL)
```

### M1 · MEDIO · Si soltás fuera del lienzo, el tiro se pierde

`src/content/proyectos/motor-de-fisica.yaml`, `s-tirar` y `s-jugar`. Visto en el visor a 1100 px: al soltar afuera no sale la bola, y al volver con el mouse la línea lo sigue sin botón apretado. Es el gesto más natural: el cuadrado de salida está a 90 px del borde y un tiro fuerte pide hasta 180 px de arrastre. Además nada dice que se puede arrastrar desde cualquier lado. Con `setPointerCapture` (MDN) y el cartel nuevo, el mismo arrastre desde el cuadrado hasta fuera del lienzo tiró y ganó el nivel. Son dos cambios.

**Actual:**

```text
      lienzo.onpointerdown = (e) => { desde = hasta = enMetros(e); };
```

**Nuevo:**

```text
      lienzo.onpointerdown = (e) => { desde = hasta = enMetros(e); lienzo.setPointerCapture(e.pointerId); };
```

**Actual:**

```text
Arrastrá y soltá; R reinicia
```

**Nuevo:**

```text
Arrastrá desde cualquier lado y soltá; R reinicia
```

### M2 · MENOR · La prueba de energía no avisa lo que deja afuera

`src/content/proyectos/motor-de-fisica.yaml`, `s-rebotes`. Que las pilas y los resortes suman energía con rebote 1 está dicho en `s-energia`, siete pasos antes y sin remedio. Quien ve pasar `rebotes.js` puede creer que el motor conserva siempre. Medido: 5 bolas apiladas, 5 min a 1/60, +75 %; un resorte que aprieta contra el piso, 1 min a 1/240, +12 %. Con 0,7, ninguno sumó.

**Actual:**

```text
      `rebotes.js` (acá, 20 s). Con 12 bolas a 60 pasos/s se desvía 0,06 %.
```

**Nuevo:**

```text
      `rebotes.js` (acá, 20 s). Con 12 bolas a 60 pasos/s se desvía 0,06 %. No prueba pilas ni resortes: ahí el rebote 1 suma; usá 0,7.
```

### M3 · MENOR · El impulso aparece sin explicación

`src/content/proyectos/motor-de-fisica.yaml`, `s-choques`. Es la cuenta central del paso y el texto no dice qué pide; la sección citada (OpenStax §9.4) no trata el rebote parcial.

**Actual:**

```text
      Separar contra algo fijo cambia la altura
```

**Nuevo:**

```text
      El impulso `j` hace que se alejen a `rebote` veces lo que se acercaban. Separar contra algo fijo cambia la altura
```

### M4 · MENOR · SHAKE tampoco se explica

`src/content/proyectos/motor-de-fisica.yaml`, `s-varas`. «Corrige posiciones» no permite seguir el código. Para que entre en el tope, dos comentarios pierden espacios: son tres cambios, y van juntos (sin los tres, el paso se pasa de 1200).

**Actual:**

```text
SHAKE corrige posiciones. La soga
```

**Nuevo:**

```text
SHAKE corre las puntas a lo largo de la vara, según su masa, hasta recuperar el largo. La soga
```

**Actual:**

```text
      function impulsar(m, h) {                            // medio paso
```

**Nuevo:**

```text
      function impulsar(m, h) {   // medio paso
```

**Actual:**

```text
      function ajustarVaras(m, h) {                        // SHAKE: devuelve cada largo
```

**Nuevo:**

```text
      function ajustarVaras(m, h) {   // SHAKE
```

## Lo que miré y está bien

- **Armado:** los tres, desde carpetas vacías y con todos los bloques del YAML. Ningún programa se corre antes de que exista lo que usa; donde una función se define en el paso siguiente, el archivo todavía no se ejecuta. Las cifras del texto se reproducen.
- **Péndulo:** propagación (2 T u(T), relativo de m, θ u(θ)/4), pesos 1/u² y corrección por ángulo, bien. En mis 3000 experimentos el intervalo contuvo a g en el 97 %, con U mediana 0,14: el «orden de 0,15» se sostiene.
- **Rutas:** la recta sobre la misma esfera que mide las calles es admisible y consistente; penalizar por más de 1 lo mantiene. Con el recorte real ya bajado: 785 nodos, Bellman-Ford igual, A* sin exceso y ningún programa pasó de 3 s. Los dibujos, inventado y real, se ven completos en el visor, con el crédito.
- **Motor:** Verlet, choques y varas dan lo publicado; `rebotes.js` tardó 6 s acá. La cadena de varas pierde energía (14 % en un minuto), como avisa el texto. En el visor a 1100 px: se mueve, tira, gana, R reinicia y el gráfico anda, sin errores en consola. A 390 px entra entero, achicado y con letra casi ilegible: el paso ya dice que es para PC.
- **Temas:** coherentes con mecánica, grafos, optimización y métodos numéricos. El péndulo de la práctica de mecánica es la versión corta de este, con un ± parecido.
- **Fuentes abiertas:** NIST (formas simplificadas; suponen que no hay correlación) y OpenStax §13.2; NetworkX (misma normalización) y la página Export de OSM; Caltech §3.1 (k/m y 3k/m) y OpenStax §9.4. Sostienen lo citado, salvo lo dicho en M3.
- **Seguridad:** recorte, paradas, dibujo y ediciones públicas, avisados; el péndulo y la caminata, también.
- **Ganas:** los tres terminan en algo propio (tu g, tu vuelta caminada, tu juego) y dejan ver el error, no solo el acierto.

## Lo que no comprobé

- Colgar un péndulo, caminar una ruta, exportar desde openstreetmap.org, Windows, Node 18, un celular real y la entrada táctil.
- El motor abierto con doble clic: el visor no actúa sobre archivos locales, así que lo serví desde 127.0.0.1.
- Las horas, con un lector. Suponen intentar antes de mirar, y el resumen lo dice.

## Veredicto

**Publicables con estos cambios.** Ninguno es grave. Antes de publicar, los medios: G1, B1 y M1. Aplicados con esta redacción, no hace falta otra vuelta.

Estado: APROBADOS CON ARREGLOS · 7 abiertos (0 graves, 3 medios, 4 menores)

## Cierre (2026-12-25, director)

Los 10 cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
