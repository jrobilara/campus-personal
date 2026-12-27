# CONTRATO · tramo 4: la herramienta de análisis

> Lo fija el Arquitecto (2026-12-27). Pantalla aprobada por Juan: sección "6. Herramienta" de `../prototipo/index.html`. Este archivo dice en qué se aparta y por qué.

## 1. Qué es
`herramientas/analizar/index.html`: **un solo archivo**, se abre con doble clic (`file://`), sin instalar, sin servidor, sin dependencias y sin red. No forma parte del sitio: no entra en `dist` ni se enlaza desde las pantallas.
- CSS y JS adentro. Sin módulos ES (en `file://` el navegador los bloquea) ni `<script src>`.
- `<meta http-equiv="Content-Security-Policy">` con `default-src 'none'`, y solo `style-src` y `script-src` en línea e `img-src data: blob:`. Así el navegador corta cualquier salida. Ni `fetch`, ni fuentes de afuera, ni `localStorage`: lo que se carga vive en la pestaña y se guarda bajando un archivo.
- Todo texto que viene de un archivo o un campo entra como texto (`textContent`), nunca como HTML.
- Colores y tipografía de `src/styles/tokens.css` (copiados), claro y oscuro según el sistema. De 360 px a escritorio sin desborde. Teclado completo, foco visible, `lang="es-AR"`.

## 2. Partes del código
- `<script id="calculo">`: funciones puras, sin tocar la página, que dejan `globalThis.Analizar`. Las pruebas de Vitest leen el HTML, sacan ese bloque y lo ejecutan.
- `<script id="pantalla">`: la página.

## 3. Leer un archivo
- Acepta: (a) lo que baja el cuaderno del campus, `fecha;que;valor;unidad` (`src/lib/cuaderno.ts`, `aCsv`: BOM, `;`, coma decimal, comillas dobladas, apóstrofo delante de lo que parece fórmula, que se quita); (b) `nombre;valor`; (c) con días: `nombre;dias;valor` cuando el encabezado lo dice. Separador `;`, tabulación o coma. El encabezado es opcional; con él mandan los nombres (sin tildes ni mayúsculas).
- Número: con coma y punto, el último es el decimal. Coma sola, decimal. Un punto solo seguido de tres cifras (`1.234`) es **ambiguo**: se avisa y se elige con un botón entre miles y decimales; por omisión, miles si el separador es `;` y alguna otra fila usa coma decimal, y si no, decimales. Se rechazan `NaN`, infinito, hexadecimal, exponentes y texto con unidad pegada.
- **Si una línea está mal, no se carga nada** y se dice cuál: "Línea 7: «abc» no es un número". Hasta 5, y cuántas más. Lo que había en pantalla sigue ahí (criterio 8). Líneas vacías, no cuentan. Archivo vacío, binario, de más de 2 MB o con más de 20.000 filas: mensaje claro. Codificación UTF-8 y, si no valida, windows-1252.
- Varias mediciones (`que`) o unidades en un archivo: se elige cuál mirar; nunca se mezclan unidades.
- Fechas `aaaa-mm-dd`, `dd/mm/aaaa` y `dd/mm/aa`, con hora opcional, validadas de verdad (31/02 no existe). Con todas las filas fechadas, se ordena por fecha y el tiempo es la fecha; si no, el orden del archivo.
- Ninguna columna se descarta sin decirlo (salió de la revisión, G1 y R1).

## 4. Cargar a mano
Mes, consumo en kWh y **días del período (opcional)**. Si todas las filas traen días, se analiza el consumo **por día**, y se dice: dos facturas de distinta cantidad de días no se comparan de otra forma. Si solo algunas, se analiza el total y se avisa. Borrar una fila, vaciar, volver al ejemplo, y **bajar lo cargado** en un CSV que la herramienta vuelve a leer igual. El ejemplo dice "Datos de ejemplo" siempre que haya algo de él en pantalla.

## 5. Qué muestra
- **Gráfico** SVG con título, unidad y texto alternativo. Consumos: barras desde cero. Mediciones: puntos unidos, con eje que no arranca en cero si no hace falta y que lo dice. Línea de la mediana. Los raros, con marca además de color. Con muchos datos no se pisan las etiquetas.
- **Resumen:** cuántos datos, promedio, mediana, mínimo, máximo y desvío (con n − 1; con un dato, no hay).
- **Valores raros** (5 datos o más): se aleja de la mediana más de 3,5 veces la MAD × 1,4826, la regla de `analisis-datos/detectar-lo-raro`. Si la MAD da 0, más de 40 % de la mediana; si la mediana también es 0, no se marca y se dice. Cambia el 40 % fijo del prototipo porque ese número no mira cuánto varían tus datos. Se dice cuánto se aleja en unidades; el porcentaje, solo si la unidad no es de temperatura y todos los valores son mayores que 0. "Raro" pide revisar, no borrar.
- **Tendencia** (8 datos o más): pendiente de Theil-Sen contra el tiempo, y "sube" o "baja" solo si la prueba de Mann-Kendall (con corrección por empates y continuidad) da |Z| ≥ 1,96. Si no: "no se distingue del vaivén". Con menos de 8, "faltan datos". Se calcula con todos los datos: es robusta. Con más de 2.000 filas, la cuenta no puede trabar la página.
- **Conclusión** en dos o tres frases armadas con lo anterior, y **Lo que NO se puede concluir**, según el caso: la causa; que siga igual; el clima, si son consumos y hay menos de dos años; los días, si faltan; pocos datos; el margen del instrumento, si son mediciones.
- Enlaces a los temas: solo el nombre del tema en texto, sin enlace (la herramienta no sale a la red).

## 6. Panel y batería
La cuenta, los supuestos y los límites del prototipo, tal cual: equipo chico de 12 V o USB, no para la casa. Muestra la cuenta con tus números. Entradas inválidas: dice cuál y no deja un resultado viejo en pantalla.

## 7. Pruebas
- `tests/herramienta-analizar.test.ts`: cada regla de §3 a §6, con los casos borde; ida y vuelta con `aCsv` importado del campus; MAD, Theil-Sen y Mann-Kendall contra valores calculados aparte (Python) y anotados con su origen; y que el HTML no tenga `http`, `fetch`, `import` ni `src=` de afuera, y sí la CSP.
- `e2e/herramienta-analizar.spec.ts`: abre por `file://`; ejemplo; archivo bueno; archivo malo (dice la línea y no cambia lo que había); arrastrar; cargar a mano con días; bajar y volver a leer; panel; un nombre con `<img onerror>` se ve como texto; 360 px sin desborde; teclado; **ningún pedido de red** en todo el recorrido.
- Prueba en rojo primero. `npx astro check` limpio.

## 8. Documentación
`herramientas/README.md`: qué es, cómo se abre, qué archivo acepta y que los datos no salen de la compu. Una fila en `docs/referencia/GUIA-DEL-PROYECTO.md`. **Los datos de Juan no van al repo**: `.gitignore` suma `herramientas/**/*.csv` y `herramientas/datos/`.
