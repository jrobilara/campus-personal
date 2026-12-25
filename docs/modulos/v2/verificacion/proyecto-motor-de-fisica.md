# Proyecto: motor-de-fisica
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `55c520f`.
Armado desde una carpeta vacía con los bloques del YAML. Node 25.9.0, Linux. No se probó en un navegador, en táctil, en Node 18 ni en Windows.

## Lo que hice y dio
- `pendulo.js` y `pruebas.js` pasan y dan las cifras del texto (+960 %, +4,7 %, −0,08 %; péndulo < 0,01 %).
- Cambiar cualquiera de los 5 signos del impulso, o la condición `vn < 0`, hace fallar `pruebas.js` ✅.
- Choques entre 8 círculos sin gravedad, 200 semillas, pasos 1/60, 1/240 y 1/2000: cantidad de movimiento y energía cinética se conservan a 1e-14 ✅.
- Varas: ver H2. Pelota que rebota con gravedad: H1.
- Atravesado: con 12 m/s y 1/240, en 697 tiros nada salió del recinto (velocidad máxima 12,8); la soga del nivel se estira como mucho 2,2 %. Ganan 10 de 697.
- Los tres guiones cargados en un mismo contexto global de Node con un documento simulado: sin choques de nombres, un tiro gana y R reinicia. Es una imitación, no un navegador.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Störmer-Verlet simpléctico, RATTLE/SHAKE | Cotter y Reich, texto del PDF, §2.2 | ✅ |
| Cantidad de movimiento y energía en choques | OpenStax §9.4, pasajes | ✅ |
| ω² = k/m y 3k/m | Caltech §3.1, texto del PDF | ✅ |
| Cuadros según la pantalla y marca de tiempo | MDN, pasajes | ✅ |

## Hallazgos
**H1 (grave): la energía no «se altera un poco»: con rebote 1 y gravedad crece sin parar.** Una pelota (r 0,2) sobre el piso, h = 1/240, soltada desde 1 m: +10, +21, +31, +41, +51, +62 % cada 10 s. Desde 2 m, +32 % al minuto. `rebote: 1` es el valor por defecto y ninguna prueba lo mira (todas las de choque son sin gravedad). La causa es `chocarCirculos`: sube el cuerpo para separarlo sin descontarle velocidad. En `s-energia`:
- actual: «choca de a pares (las pilas tiemblan) y separar lo superpuesto altera un poco la energía.»
- nuevo: «choca de a pares (las pilas tiemblan) y separar lo superpuesto no respeta la energía: con rebote 1 y gravedad, una pelota puede rebotar cada vez más alto (soltada desde 1 m, en mi prueba tenía 60 % más de energía al minuto). Con rebote 0,7, como en el juego, la pérdida de cada choque lo tapa. Probalo: es el primer arreglo que le podés hacer.»

**H2 (menor): las varas fallan con latigazos o pasos grandes** y el texto no lo dice. Cadena de 5 varas soltada horizontal, 60 s: a 1/240 la energía se aparta hasta 9 %; con choques entre sus nudos pierde 68 %; a 1/60 pierde 85 %, y con 200 iteraciones termina en `NaN`. En `s-varas`:
- actual: «SHAKE corrige las posiciones; la soga será una cadena de varas, que no se afloja.»
- nuevo: «SHAKE corrige las posiciones; la soga será una cadena de varas, que no se afloja. Con latigazos fuertes o pasos grandes la corrección pierde energía o no converge: no subas `h` sin volver a medir.»

**H3 (menor): no se ve nada en pantalla hasta el antepenúltimo paso** de un proyecto de 35 a 50 h. Agregar un paso después de `s-energia`, «Primera versión: miralo moverse»:

`vista.html`
```html
<!doctype html>
<meta charset="utf-8">
<canvas id="lienzo" width="960" height="540" style="border:1px solid"></canvas>
<script src="fisica.js"></script>
<script src="vista.js"></script>
```
`vista.js`
```js
const lienzo = document.getElementById("lienzo"), ctx = lienzo.getContext("2d");
const mundo = crearMundo({ rebote: 0.8, quieto: 0.3 });
mundo.paredes.push({ x1: 0, y1: 0, x2: 16, y2: 0 }, { x1: 0, y1: 0, x2: 0, y2: 9 },
                   { x1: 16, y1: 0, x2: 16, y2: 9 });
for (let i = 0; i < 6; i++) agregar(mundo, 2 + 2 * i, 4 + 0.6 * i, 1, 0.3).vx = 3 - i;

function cuadro() {
  for (let i = 0; i < 4; i++) paso(mundo, 1 / 240);
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  for (const p of mundo.cuerpos) {
    ctx.beginPath(); ctx.arc(60 * p.x, lienzo.height - 60 * p.y, 60 * p.r, 0, 2 * Math.PI); ctx.fill();
  }
  requestAnimationFrame(cuadro);
}
requestAnimationFrame(cuadro);
```
Probado solo con documento simulado (30 s, nada fuera del lienzo). Aclarar que en pantallas de 120 Hz va al doble; se arregla en `s-jugar`.

Las horas (35 a 50) no las pude comprobar.

Estado del proyecto: OBSERVADO (1 grave, 0 medios, 2 menores abiertos)

## Respuesta del autor (2026-12-25)
- **H1, aceptado y arreglado en el código.** Al separar un cuerpo de algo clavado (pared o punto fijo), `chocarCirculos` ahora recalcula la rapidez con la altura que ganó: `alTocar = √(vn² − 2 g Δy)`. Entre dos cuerpos libres no hacía falta: separarlos en proporción a 1/m no cambia la energía potencial. El rebote 1 sigue siendo el valor por defecto. Paso nuevo `s-rebotes` (`rebotes.js`, 5 min simulados, 1 y 12 bolas, 2 semillas, 60, 240 y 1000 pasos/s): peor 0,062 % (12 bolas a 60), el resto menor que 1e-10 %. Con el código de `55c520f` la misma prueba falla (300 % con una bola). Aparte, sin publicar: 24 bolas, 0,13 % a 60; columnas de 2 a 5 bolas, caída de 40 m y resorte contra el piso, sin ganancia. Deriva que queda: a 60 pasos/s con muchas bolas, hacia arriba y de décimas de %.
- **H2, aceptado**, más corto por el tope. Además medí que un cuerpo con vara que pega contra una pared pierde hasta 61 % de la energía (no gana): dicho en `s-energia`. Con el arreglo, la cadena de 5 varas sigue perdiendo (40 a 75 % en 60 s con choques entre nudos) y no gana.
- **H3, aceptado, con otra forma** (no entraba un paso 16): `nivel.js`, `index.html` y una primera `pantalla.js` pasaron a los pasos 7 y 8, antes de las pruebas. El paso fijo se cuenta con el reloj, así que no cambia de velocidad a 120 Hz. Las pruebas, el apuntado y el gráfico van después, sumando al final de los mismos archivos.
- Efectos del cambio: el nivel lo ganan 12 de 533 primeros tiros (antes 13). Ya no hay `cantidadDeMovimiento` (la prueba la calcula en la línea). El lienzo no se achica en ventanas de menos de 960 px.
- Vuelto a correr desde carpeta vacía: `pendulo.js`, `pruebas.js`, `rebotes.js` (26 s) y la pantalla con lienzo simulado (primera versión y final). Vista en el visor integrado, con los guiones unidos.

## Cierre de ronda 2
Sobre `5631e88` (2026-12-25). Armado de nuevo desde una carpeta vacía; Node 25.9.0.
- `pendulo.js`, `pruebas.js` y `rebotes.js` (16 s) pasan y dan las cifras del texto; `rebotes.js` con el `fisica.js` anterior falla (300 %). Invertir los signos del impulso hace fallar `pruebas.js`.
- Energía, pasos 1/60, 1/240 y 1/1000, 60 s: una pelota desde 0,2 a 20 m, techo, pared, caja, planos inclinados, V, punta de pared y punto fijo, con rebote 1, no suman; con rebote 0 a 0,9 solo bajan. Vara contra pared o piso y péndulo contra pared: pierden o se mantienen.
- Pasos 7 y 8 leídos de corrido y corridos con lienzo simulado: la primera escena se mueve (la amarilla baja de la repisa); la versión final gana con un tiro y R reinicia.
- **H1 (grave): cerrado** para el caso informado. **H2** y **H3: cerrados.**

**H4 (menor): con rebote 1 queda ganancia en pilas y con resortes que aprietan contra algo fijo.** 5 bolas apiladas sobre el piso, 5 min: +76 % a 1/60, +28 % a 1/240, +5 % a 1/1000. Un resorte que empuja una bola contra el piso: +40 % a 1/240 (antes 107 %). Con 0,7, como el juego, no la vi. En `s-energia`:
- actual: «Sin giros ni fricción; las pilas tiemblan. Con vara, chocar una pared quita energía.»
- nuevo: «Sin giros ni fricción. Con vara se pierde energía; con rebote 1, pilas y resortes la suman.»

**H5 (menor): el lienzo fijo de 960 px no se avisa.** En una ventana angosta queda cortado el canasto; un celular, sin `meta viewport`, lo muestra achicado y con letra ilegible (esto por cómo funcionan los navegadores; no lo probé), y sin teclado no hay R. En `s-nivel`:
- actual: «`nivel.js`:»
- nuevo: «Para PC (960 px); en celular, recargá para reiniciar. `nivel.js`:»

Los dos textos entran en el tope de 1200.

Estado del tema: OBSERVADO (0 graves, 0 medios, 2 menores abiertos)

## Cierre final (2026-12-25, director)
H4 y H5, aplicados con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
