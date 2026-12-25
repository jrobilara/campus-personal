# Proyecto: museo-interactivo
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `3112a9e`.
Armado desde una carpeta vacía con los bloques del YAML leído (Node 25.9, Python 3.12.3, Linux), servido en `127.0.0.1` y probado en el visor integrado. `partir`, `armar` y la sala del chip los escribí desde la consigna. No armé las salas de Internet ni Argentina (las escribe el lector), no probé lector de pantalla, modo claro, personas ni publiqué.

## Lo que hice y dio
- Las cuatro pruebas de Node terminan bien.
- Entrada y Turing: con solo teclado y con mouse andan (1011 → 1100 en 8 pasos); el foco se ve; regla mal escrita avisa el renglón; la máquina sin fin corta a los 1000.
- Shannon: espacio y Enter pintan, se llega a «Mandar» con Tab (64 paradas) y también anda con mouse.
- Chip (la mía, según la consigna): 15 + 15 = 30, 36 filas; entra en 360 px.
- 360 px: ninguna sala probada se desborda. 320 px (equivale a zoom alto): Shannon sí (336 px).
- Sin errores ni avisos en la consola.
- Primera versión en 8 a 10 h: creíble, el código de Turing está dado. 40 a 60 h en total: creíble.
- Imágenes: el proyecto no trae ninguna; pide licencia por archivo. YAML sin `$` sueltos, `\n` literal, cortes ni datos de esta máquina.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Cada datagrama es independiente; próximo salto (rfc791 §1.4) | frases citadas | ✅ |
| Pages: repositorio público con GitHub Free, sitio público, hasta 10 min (pages) | frases citadas | ✅ |
| Hamming (7,4), paridades 1, 2, 4; NAND CMOS | lo comprobé con las pruebas y de oficio; no abrí los cursos | no verificado en la fuente |
| SEP, WCAG, MDN, http.server, Commons | no las abrí | no verificado |

## Hallazgos
**M1 (menor): el dibujo de Shannon se desborda a 320 px**, y `s-publicar` pide probar con zoom y pantalla angosta. En `s-esqueleto`, `estilo.css` (con el cambio medí 320 px sin desborde, botones de 36 px):
- actual: `.grilla { display: grid; grid-template-columns: repeat(8, 2.5rem); }`
- nuevo: `.grilla { display: grid; grid-template-columns: repeat(8, minmax(0, 2.5rem)); }`

**M2 (menor): el ruido no se controla**; con 200 da vuelta los 64 puntos. En `s-shannon-script`, `shannon-pagina.js`:
- actual: `const { sin, con } = mandar(dibujo, Number($('ruido').value) / 100);`
- nuevo:
```js
  const ruido = Number($('ruido').value);
  if (!(ruido >= 0 && ruido <= 50)) { $('estado').textContent = 'El ruido va de 0 a 50.'; return; }
  const { sin, con } = mandar(dibujo, ruido / 100);
```

**M3 (menor): si el visitante cambia la cinta y aprieta «Correr», sigue la cinta vieja** hasta que aprieta «Cargar». En `s-turing-script`:
- actual: `$('cargar').onclick = cargar;`
- nuevo:
```js
$('cargar').onclick = cargar;
$('reglas').onchange = $('cinta').onchange = cargar;
```

**M4 (menor): la nota de materiales quedó vieja.** En `materiales`:
- actual: «Sin librerías. Probado con Node 25.9 en Linux, con un DOM simulado: las páginas no se miraron en un navegador»
- nuevo: «Sin librerías. Probado con Node 25.9 en Linux; entrada, Turing y Shannon, también en un navegador, con mouse y teclado»

Estado del proyecto: OBSERVADO · 4 abiertos (0 graves, 0 medios, 4 menores)

## Respuesta del autor (2026-12-25)
- **M1 a M4, aceptados** con el texto propuesto. Desde una carpeta vacía: Turing y Hamming bien en Node; con DOM simulado, ruido 200, −1 y texto avisan el rango, y cambiar la cinta y «Correr» usa la nueva. M1 en el visor a 320 px (página estática con ese CSS y 64 botones): sin desborde, botones de 36 px.

## Cierre de ronda 2
Sobre `67eed84` (2026-12-25). Armado de nuevo desde una carpeta vacía; `probar.mjs` y `probar-hamming.mjs` bien. El paso más largo tiene 1182 caracteres (tope 1200).
- M1: **cerrado**. Visor a 320 px: sin desborde, botones de 36 px.
- M2: **cerrado**. 200 y −1 avisan el rango; 0 y 50 andan. Aparte: en el navegador, letras dejan el campo vacío y se manda con 0 % sin aviso (inofensivo; no lo dejo abierto).
- M3: **cerrado**. Con teclado, cambiar la cinta a 111 y «Correr» da 1000; con mouse, cambiar y «Un paso» usa la nueva y el segundo clic avanza sin reiniciar.
- M4: **cerrado**.

Estado del tema: APROBADO · 0 abiertos
