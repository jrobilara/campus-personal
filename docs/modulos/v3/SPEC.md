# SPEC: ampliación v3 — campus-personal
Repaso según lo que te importa, problemas reales, cuaderno y guía de proyectos, 19 temas y una herramienta de análisis.
- Estado: COMPLETO 2026-12-27
- Fecha: 2026-12-26
- Sello del Arquitecto: `arquitecto: 2026-12-26 · kit 3.2.0 · chequeos: tamaño ✅ · entorno ✅ · tope ✅ · hash 21bb04f7632e`

## Pedido original, textual
> Me gustaría sumar temas y continuar mejorando campus-personal. Podríamos abrir una sesión del arquitecto y que vos seas mi comunicador

> (2.º) Vamos con A B y C, y en la segunda pregunta vamos con A. Me gustaría mejorar también mi pensamiento lateral, la implementación y análisis de proyectos en casa y que ahora en esta computadora me dejes algunas herramientas programadas dentro del repo (eso como fase final) pero tenés mucho para explorar y continuar. Así que vamos primero con la entrevista

> (3.º) Problemas reales, y en proyectos el cuaderno y la guía
> (4.º) Tengo lo básico pero puedo comprar. Pregunta dos vamos con A
> (5.º) La lista va así, y la herramienta como página en la compu
> (6.º) Las pantallas van así, y primero las mejoras de uso. Pero vos dale con todo, manda tus sub agentes en sonnet a implementar

Las letras: temas A energía y electrónica aplicada, B análisis, C programación; mejora A, elegir áreas; "lo básico", multímetro y placa tipo Arduino, ESP32 o Pico; herramientas A, analizar los proyectos propios.

## Por qué (el dolor)
Lo que más le interesa a Juan llega tarde al repaso: 467 tarjetas antes de la primera de electrónica, 620 antes de la de energía, a 10 por día. Faltan los temas aplicados. Un proyecto se tilda y no queda qué se midió, qué costó ni qué se aprendió.

## Contexto del código
- Nuevas en orden de área: `src/progreso/repaso.ts:24-48`, `src/contenido/campus.ts:57`. Ajustes en `localStorage`: `src/progreso/ajustes.ts:4`.
- De un proyecto se guardan los pasos tildados: `src/progreso/esquema.ts:132`. Una versión futura del progreso no se pisa: `src/progreso/migrar.ts:46`.
- `limpiarHuerfanos` borra lo que no está en el catálogo: `src/progreso/importar.ts`.
- Cómo se suma contenido: `docs/referencia/GUIA-DEL-PROYECTO.md` §3.

## Qué robar y qué no
Leído casi todo en resúmenes [SIN CONTRASTAR]: se abre la fuente antes de citarla.
- Sí: intentar antes de ver la explicación (Sinha y Kapur, 2021), pausa tras el esfuerzo (Sio y Ormerod, 2009), comparar dos casos con la misma idea (Gick y Holyoak, 1983). Cuaderno con fecha, unidades y porqué. Criterio de éxito medible.
- No: prometer que mejora el pensamiento en general; el efecto corregido es chico (Sio y Lortie-Forgues, 2024). Muchos campos obligatorios.

## AGREGA
- **Áreas que te importan** (Ajustes): cada área en Primero, Normal o Pausa.
- **Problemas reales** (`/problemas/`): 24, de 10 a 20 minutos. Idea propia, pistas de a una, pausa, ≥3 salidas con lo que ganan y cuestan, la idea de fondo y otro caso de otro campo.
- **Cuaderno** en cada proyecto: esperado, mediciones, notas, horas y plata reales, qué salió distinto y qué cambiarías, con la comparación.
- **Inventá tu proyecto**: guía de 6 pasos, freno de seguridad, ficha y cuaderno propio.
- **19 temas**:
  - Energía y electrónica (9): autos eléctricos · solar con batería para una casa · de la central a tu cuadra · frío y calor · mover con precisión · robótica · automatización industrial · ruido e interferencias · luz para medir y comunicar.
  - Análisis (5): ¿fue por eso o casualidad? · pronosticar con margen · decidir sin todos los datos · medir bien · detectar lo raro.
  - Programación (5): del problema al programa (3623) · punteros y memoria en C (3629, 3635) · recursividad (3635) · técnicas de algoritmos (3652) · encontrar el error.
- **8 proyectos** nuevos con esos temas, de hasta unos 60 USD los de hardware.
- **Herramienta de análisis** (fase final): página en `herramientas/analizar/` que se abre en la compu, sin instalar nada. Mediciones o facturas → gráfico, resumen, valores raros y qué no se puede concluir; cálculo de panel y batería.
- Pantallas: las de `prototipo/index.html`, aprobadas.

## MODIFICA
- Repaso, contador y panel: las nuevas empiezan por lo elegido. Sin elegir nada, igual que hoy; las vencidas salen siempre.
- Progreso a `version: 3` (cuadernos, proyectos propios, problemas), con migración al leer y al importar. Limpiar huérfanos no borra nada que escribió Juan.
- Menú, portada, `/proyectos/`, buscador, guía y `docs/NORTE.md`.

## NO SE TOCA
- Ids publicados, el cálculo de FSRS y el orden de las 5 partes del tema.
- El progreso guardado: nada se pierde.
- Sin login, sin nube, solo español, base `/campus-personal`, uso sin conexión.
- Hardware: 12 V o menos, USB o pilas. Nada de 220 V ni litio suelto.

## FUERA de alcance
- 3624 y 3676: sin programa y cerca de la gestión.
- Fotos en el cuaderno, sincronizar entre dispositivos, notificaciones y el "seguí por acá" de la portada.
- Que la herramienta lea el cuaderno sola: se le pasa el archivo exportado.

## Criterios de aceptación
1. Lo de NO SE TOCA sigue igual: las pruebas de antes DEBEN quedar en verde, y sin elegir áreas la cola del repaso DEBE ser idéntica a la de hoy.
2. CUANDO hay áreas en Primero, las nuevas del día DEBEN salir de ellas; de un área en Pausa no DEBE entrar ninguna nueva, y sus vencidas DEBEN salir.
3. CUANDO se abre la app o se importa un archivo con progreso v1 o v2, DEBE conservarse todo; SI el archivo es inválido, DEBE avisar y no tocar nada.
4. CUANDO se anota en un cuaderno, se inventa un proyecto o se trabaja un problema, DEBE seguir ahí al recargar y al exportar e importar.
5. SI un proyecto propio usa 220 V, litio suelto o más de 12 V, la guía DEBE frenar y dar la alternativa.
6. DEBE haber 24 problemas, 19 temas y 8 proyectos nuevos, cada uno con informe de un agente distinto del autor y 0 hallazgos abiertos.
7. Las pantallas nuevas DEBEN andar sin red, con teclado y a 390 px sin desbordar.
8. CUANDO la herramienta recibe un archivo válido DEBE mostrar el análisis, y SI es inválido DEBE decir qué línea falla; ningún dato DEBE salir de la máquina.

## Ejecución
Tamaño: módulo solo
- Sesiones: una, la del Arquitecto, que por pedido de Juan (6.º mensaje) dirige subagentes, como en v2.
- Modelo: Sonnet construye, escribe y contrasta (nunca el mismo agente); Opus fija el contrato y valida.
- Tramos: 1, áreas, cuaderno, guía y 8 problemas · 2, energía y electrónica y sus proyectos · 3, análisis, programación y los 16 problemas que faltan · 4, la herramienta. Cada uno, con el chequeo completo en verde. Un proceso pesado por vez.
- Para abrir: `inicio — ejecutá docs/modulos/v3/SPEC.md (está READY)`.
- Cómo se prueba: ver "Entorno de prueba".

## Entorno de prueba
- Cómo se levanta: `npm run dev`, con Node 24 (`nvm use 24`).
- Datos semilla: el contenido del repo y progresos v1 y v2 de muestra en los tests. Reset: perfil limpio.
- Chequeo base (verde antes de tocar código): `npm run build`; completo, el del `CLAUDE.md`.
- Herramientas: Node 24 (`node -v`), Playwright (`npx playwright --version`).

## Supuestos
- [MEDIO] Los temas de programación van "solo por nombre" hasta que Juan baje los programas.
- [BAJO] 24 problemas y 8 proyectos: se le propuso la cantidad y no la objetó.
- [BAJO] Las áreas elegidas son de cada dispositivo, como los demás ajustes.

## Riesgos y decisiones ⚠️
- ⚠️ Progreso v3: consecuencia, un archivo exportado con v3 no se abre en una versión vieja, y volver atrás la app deja el progreso en solo lectura.
- ⚠️ Lo escrito vive en el navegador, nunca en el repo, que es público: consecuencia, sin exportar, se pierde si se borran los datos.

### Alternativas evaluadas y descartadas
- Acertijo diario o área de técnicas: Juan eligió problemas reales.
- Herramienta por terminal o por Claude: Juan eligió la página.
