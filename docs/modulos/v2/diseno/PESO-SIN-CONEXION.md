# Peso de la primera descarga sin conexión (solo medición; no se cambió nada del proyecto)

Base: `dist/` de la rama publica/senales (506 entradas). El sitio publicado hoy tiene 482 entradas en su `sw.js`.
KB/MB = miles/millones de bytes. "Red" = gzip nivel 6 calculado archivo por archivo (sin cabeceras). GitHub Pages comprime (medido con curl: HTML, JS, JSON, wasm y pagefind salen con `content-encoding: gzip`, mismo tamaño que el cálculo). "Disco" = sin comprimir (la Cache API guarda la respuesta ya descomprimida; no medí el uso real en un navegador).

## 1. Lista de precarga por tipo

| Tipo | Archivos | Disco MB | Red MB |
|---|---|---|---|
| HTML | 184 | 17,34 | 3,29 |
| Buscador (Pagefind) | 206 | 2,78 | 2,72 |
| JS | 78 | 1,62 | 0,54 |
| Letras woff2 | 26 | 1,09 | 1,09 |
| JSON | 4 | 0,88 | 0,23 |
| CSS | 2 | 0,12 | 0,03 |
| Imágenes | 6 | 0,02 | 0,01 |
| **Total** | **506** | **23,85** | **7,91** |

### Los 20 más pesados

| # | Archivo | Disco KB | Red KB | Por qué |
|---|---|---|---|---|
| 1 | tarjetas.json | 451 | 89 | banco completo de tarjetas/trivia con HTML de fórmulas |
| 2 | trivia.json | 349 | 111 | banco completo de tarjetas/trivia con HTML de fórmulas |
| 3 | matematica-fisica/derivadas-y-gradiente/ | 340 | 31 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 4 | matematica-fisica/vectores-y-matrices/ | 328 | 30 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 5 | matematica-fisica/autovalores/ | 326 | 31 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 6 | matematica-fisica/integrales-y-edo/ | 312 | 29 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 7 | probabilidad-estadistica/bayes-falsos-positivos/ | 300 | 28 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 8 | _astro/mafs-comun.CRXXuB5J.js | 285 | 84 | librería de gráficos Mafs |
| 9 | _astro/plot.DJE_dMhY.js | 279 | 92 | librería Observable Plot |
| 10 | probabilidad-estadistica/variables-y-distribuciones/ | 266 | 29 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 11 | matematica-fisica/metodos-numericos/ | 252 | 26 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 12 | probabilidad-estadistica/pruebas-de-hipotesis-ab/ | 227 | 28 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 13 | _astro/cmu-serif-500-roman.eT-JDYhI.woff2 | 223 | 222 | letra de Mafs (mafs/font.css); tapada por el CSS propio en los textos |
| 14 | senales-control/control-y-pid/ | 220 | 43 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 15 | senales-control/fourier-y-laplace/ | 215 | 34 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 16 | _astro/cmu-serif-700-roman.CFvVWXrf.woff2 | 214 | 213 | letra de Mafs (mafs/font.css); tapada por el CSS propio en los textos |
| 17 | _astro/client.XI9U0KhD.js | 213 | 66 | React DOM |
| 18 | matematica-fisica/campos-electromagneticos/ | 205 | 29 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 19 | matematica-fisica/optimizacion/ | 204 | 23 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |
| 20 | matematica-fisica/logica-e-induccion/ | 202 | 21 | fórmulas KaTeX, repetidas en datos de los ejercicios (props de islas) |

En la red, los 4 más pesados son las letras CMU Serif (223, 213, 170 y 161 KB).

## 2. Qué hay dentro del HTML

| Parte | Tema típico (logica-secuencial, 78 KB; 16 KB en red) | Peor caso (derivadas-y-gradiente, 340 KB; 31 KB en red) | Las 161 páginas de tema y proyecto (16,7 MB; 3,14 MB en red) | De eso, en red |
|---|---|---|---|---|
| Datos de las islas (`props`) | 15,9 % | 40,3 % | 21,6 % | 0,38 MB |
| KaTeX HTML | 13,8 % | 31,8 % | 16,3 % | 0,18 MB |
| KaTeX MathML | 4,2 % | 11,1 % | 5,7 % | 0,09 MB |
| Islas prerenderizadas (sin fórmulas ni SVG) | 20,4 % | 5,3 % | 15,6 % | 0,35 MB |
| Texto visible | 15,5 % | 3,7 % | 9,7 % | 0,66 MB |
| Etiquetas del contenido | 11,7 % | 2,4 % | 9,8 % | 0,24 MB |
| SVG en línea | 3,5 % | 0,8 % | 9,4 % | 0,31 MB |
| Scripts en línea | 8,8 % | 2,0 % | 6,4 % | 0,43 MB |
| Menú, cabecera, pie y head | 5,7 % | 1,4 % | 3,9 % | 0,19 MB |

"En red" = cuánto bajaría el gzip de cada página si se sacara esa parte (no suma exacto al total).

- Los ejercicios viajan dos veces: como HTML ya dibujado y como datos en `props` (`enunciadoHtml`, con KaTeX adentro). En derivadas, 4 ejercicios llevan 17 a 36 KB de datos cada uno.
- KaTeX HTML + MathML no es repetición descartable: el MathML es lo que leen los lectores de pantalla.
- Scripts en línea: el arranque de islas de Astro (~4,9 KB, igual en todas) y el del tema claro/oscuro. No propongo tocarlos.

## 3. Se guarda y quizá no hace falta

| Qué | Disco | Red | Nota |
|---|---|---|---|
| 4 letras CMU Serif (`mafs/font.css`, `src/layouts/Base.astro`) | 768 KB | 767 KB | El CSS propio fija `.sim .MafsView text{font-family:var(--f-texto)}`. Falta confirmar con capturas que no se ve ningún texto en CMU. |
| `pagefind/wasm.unknown.pagefind` | 55 KB | 55 KB | Para idiomas desconocidos; el índice es solo `es`. Probar el buscador sin red después. |
| Bricolage vietnamita | 9 KB | 9 KB | Sin uso en español. (latin-ext: dejarla.) |
| `/ejemplo/` (tema de prueba, sin enlaces) | 53 KB | 13 KB | |
| **Total** | **0,88 MB** | **0,84 MB (11 %)** | 7 pedidos |

No hay `.map` ni `.woff` en la lista. El índice del buscador (37 `pf_index` + 161 `pf_fragment` = 2,58 MB en red, ya comprimidos) es el segundo bloque: hace falta para buscar sin red.

## 4. Por qué tarda 120 s: cantidad de pedidos, de a uno

- El `sw.js` publicado trae `parallel:{enabled:!1,concurrency:5}`.
- Código: `/home/juan/Escritorio/Proyectos/campus-personal/node_modules/@vite-pwa/workbox-swkit/dist/matchPrecache-Ckaj984-.js` (8.0.15): líneas 536-539 eligen; 544-546 `sequentialInstall` = `for ... await` (uno por vez); 540-543 `parallelInstall` = tandas de `concurrency` con `Promise.all`; 327-330 el valor por defecto es apagado.
- Medido contra el sitio publicado (curl, una sola conexión HTTP/2, archivos distintos en cada tanda, desde esta PC):

| Modo | Muestra | ms por archivo | Proyectado a 482 |
|---|---|---|---|
| De a uno | 80 y 60 | 266 y 242 | 117-128 s |
| 5 a la vez | 120 | 54 | 26 s |
| 10 a la vez | 120 | 28 | 14 s |

  Los ~250 ms son la espera de un archivo que la CDN no tiene en caché (con `max-age=600` casi siempre es el caso en un sitio de un solo usuario); ya en caché dio 7 ms.
- El tamaño pesa poco: 7,9 MB a 10 Mbit/s son ~6 s.
- curl usa ventana deslizante y Workbox usa tandas (cada tanda espera al más lento): en el navegador esperar algo más, **calculado 15-35 s**. No lo medí en navegador.

## Opciones

| Opción | Pedidos iniciales | Red inicial | Disco inicial | Tiempo hasta listo | Qué pierde sin señal | Riesgo | Trabajo |
|---|---|---|---|---|---|---|---|
| Hoy (worktree) | 506 | 7,9 MB | 23,9 MB | ~125 s (calculado) | nada | | |
| **A. En paralelo + recortes** | 499 | 7,1 MB | 23,0 MB | 15-35 s (calculado) | nada | bajo | 1-2 h |
| **B. Páginas al visitarlas + área en segundo plano** | 338 | 3,9 MB | 6,2 MB | 10-25 s con paralelo (calculado) | temas de áreas nunca abiertas; el buscador los lista igual pero no abren | medio | ~1 día |
| **C. B + botón «guardar todo»** | 338, y 161 al tocarlo | 3,9 MB + 3,1 MB | 6,2 + 16,7 MB | igual que B; el botón ~15-30 s | nada si se tocó el botón; lo no guardado si no | medio | 1-2 días |
| **D. Mínimo: C + buscador dentro del botón** | 140 | 1,35 MB (-83 %) | 3,7 MB | ~5-10 s (calculado) | sin botón: temas no vistos y la búsqueda | medio-alto | ~2 días |

Tamaños y pedidos: medidos sobre dist/ y filtrados (B/C/D incluyen los recortes). Tiempos y trabajo: estimados.

### A: qué se hace
En `astro.config.mjs`, dentro de `generateSW`: `parallel: { enabled: true, concurrency: 8 }`; `import 'mafs/font.css'` fuera; sumar a `globIgnores` `pagefind/wasm.unknown.pagefind`, `ejemplo/**`, `**/bricolage-grotesque-vietnamese*`.
Ojo: `parallel` es del fork `@vite-pwa/workbox-build`, no del Workbox de Google; no está en developer.chrome.com. Si una tanda falla, falla la instalación igual que hoy.
Extra sin pérdida para más adelante: no repetir el HTML de los ejercicios en `props` (hasta 0,38 MB de red y ~3,6 MB de disco); es cambio de componentes, trabajo medio.

### B: qué se hace
`globIgnores` para las páginas de tema y proyecto (índices, repaso, desafío, etc. quedan precargados); `runtimeCaching` para navegaciones con `NetworkFirst` (o `StaleWhileRevalidate`) y `matchOptions: { ignoreSearch: true }`; al entrar a un área, la página hace `caches.open(...).addAll(urls del área)`.
Riesgo principal: una página guardada a demanda es de una versión vieja y apunta a CSS/JS con otro nombre; al actualizar, la precarga borra los viejos y sin red se ve rota. Hay que volver a bajar (o vaciar) las páginas guardadas en cada versión (`importScripts` con un `activate` propio) y probarlo.

### C: qué se hace
Lo de B más un botón que recorre `catalogo.json`, hace `addAll` en tandas, muestra avance y llama `navigator.storage.persist()`. Tiene que rehacerse solo tras cada actualización (si no, vale el riesgo de B). D además saca `pagefind/index` y `fragment` de la precarga y los mete en el botón.

### Actualizaciones y crecimiento
- En cada publicación se bajan solo los archivos con revisión nueva, pero hoy también de a uno. Si cambia el nombre del CSS o JS común, cambian todas las páginas (inferencia del formato, no medido entre dos publicaciones): A también acelera eso.
- Del publicado a este worktree: +11 temas = +24 pedidos y +3,05 MB de disco. Con A, cada tema nuevo suma muy poco tiempo.

## Documentación
- `parallel` en generateSW: https://github.com/vite-pwa/workbox (y los tipos instalados, `workbox-build/dist/types-D7EAE9qX.d.mts:470-481`)
- `runtimeCaching`, `globIgnores`, `importScripts`, `matchOptions`: https://developer.chrome.com/docs/workbox/modules/workbox-build (`ignoreSearch` no aparece nombrado; es opción estándar de la Cache API, probarlo)
- Estrategias: https://developer.chrome.com/docs/workbox/modules/workbox-strategies
- `cache.addAll` desde la página: https://developer.mozilla.org/en-US/docs/Web/API/Cache/addAll
- `persist()`, cuotas y borrado en Safari (7 días sin uso): https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria

## Recomendación
Hacer A ya y seguir guardando todo: el problema es bajar de a uno, no los 8 MB; la decisión "todo o visitadas" puede esperar.

Scripts usados: medir.py, html.py, opc.py, bajar.py, frio.py (en esta misma carpeta).
