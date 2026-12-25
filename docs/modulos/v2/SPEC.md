# SPEC: ampliación v2 — campus-personal
Más áreas, temas, formas de ponerse a prueba y proyectos.
- Estado: COMPLETO 2026-12-25
- Fecha: 2026-12-24
- Sello del Arquitecto: `arquitecto: 2026-12-24 · kit 3.2.0 · chequeos: tamaño ✅ · entorno ✅ · tope ✅ · hash 6fdd43029b8a`

## Pedido original, textual
> Tenés mi completa autorización para continuar ampliando el campus personal, continuar agregándole información, agregándole tópicos relacionados a lo que veníamos buscando. También me gustaría que sumes un apartado de cultura general, pero que te centres en estos tópicos de exactas, de ingeniería, de todo lo que tiene que ver con tecnología, con análisis y con informática en general. También me gustaría que profundices en electrónica y que agregues varios tópicos más […]. Te doy libre albedrío para lanzar los subagentes que necesites en Sonnet […] y después algún que otro Opus […]. […] extremadamente autónoma, que sí, lo valides como lo veníamos validando […], que agregues más trivias, de que agregues más formas de ponerme a prueba […]. […] que me sugieras también proyectos en donde se aplican cada una de estas cuestiones […]. […] y que lo hagas de una forma lo más ininterrumpida posible.

> (2.º mensaje) la idea es profundizar sobre los temas que ya están, pero también agregar varios temas nuevos directamente linkeados a las asignaturas que tengo que cursar en un futuro. […] que también agregue otros tópicos de otras ramas. […] me interesa la electrónica, […] la cultura general, […] todo lo que tenga que ver con análisis. […] contrastada con fuentes de índole científico. […] aplicarlo en proyectos reales, de cómo lo hago, de qué cosas podría hacer, también las magnitudes de esos proyectos y demás.
> (3.er mensaje) Sos sesión directora. Podes mandar los sub agentes que quieras. Otra cosa que me interesa es la electricidad, generación de energía, generación de redes, etc
> (4.º) En las materias que tienen que ver con gestión de proyectos […] no te mates en traer demasiado porque es de lo que menos me interesa. […] tiene que haber algunas cosas como importantes […]. Pero vamos más que nada con la otra parte

([…] recorta repeticiones.)

## Contexto del código
- Áreas y temas salen de `src/content/`; Zod en `src/contenido/esquemas.ts`, reglas cruzadas I1-I15 en `src/contenido/integridad.ts`.
- El progreso es `version: 1` (`src/progreso/esquema.ts`) y `MIGRACIONES` está vacío (`src/progreso/importar.ts`). `leerProgresoDe` devuelve vacío si lo guardado no pasa el esquema: subir la versión sin migrar lo guardado borraría el progreso a la vista.
- 12 simuladores registrados en `src/simuladores/props.ts`.
- Procedimiento de contenido: `docs/referencia/GUIA-DEL-PROYECTO.md` §3.

## AGREGA
- **7 áreas, 60 temas**, elegidos por materia del plan (códigos y contenidos en `docs/modulos/v1/investigacion/unlam-planes.md`):
  - Electrónica (13): Ohm y Kirchhoff · RC y RL · alterna y RLC · diodos y fuentes · transistores como llave · operacionales · lógica digital · secuencial · ADC, DAC y PWM · microcontroladores y buses · sensores e IoT · del esquema a la placa · medir y diagnosticar.
  - Electricidad y energía (9): cómo se genera · solar y eólica · transformadores, motores y generadores · trifásica y factor de potencia · la red y el sistema argentino · frecuencia y apagones · almacenamiento · instalación y protecciones · energía de un centro de datos.
  - Informática (9): sistemas de numeración · complejidad · estructuras de datos · CPU y assembler · memoria y caché · planificación y concurrencia · paradigmas · autómatas y gramáticas · compiladores.
  - Redes y seguridad (7): TCP/IP · subredes, VLAN y ruteo · DNS y DHCP · HTTP y TLS · criptografía · amenazas y riesgo · forensia.
  - Inteligencia artificial (6): aprender de datos · evaluación y sobreajuste · árboles y ensambles · búsqueda y algoritmos genéticos · redes neuronales · modelos de lenguaje.
  - Software y gestión (6, solo lo esencial): requisitos · diseño y patrones · pruebas y calidad · Git e integración continua · gestión de proyectos · plata, normas y leyes.
  - Cultura general (10): historia de la computación · del transistor al chip · Internet · Turing · Shannon · matemática que cambió el mundo · fallas famosas de ingeniería · órdenes de magnitud · radio, satélites y GPS · ciencia y tecnología argentina.
- **19 temas más en las áreas de v1**: datos (series de tiempo; modelo relacional; warehouse y NoSQL) · arquitecturas (APIs; datos distribuidos) · servidores (scripting; virtualización y nube) · matemática y física (lógica e inducción; mecánica; integrales y EDO; autovalores; campos electromagnéticos; métodos numéricos; optimización) · probabilidad (combinatoria; muestreo, ANOVA y medidas de efecto; Monte Carlo, Markov y colas) · soporte (remoto y seguro; activos y capacidad).
- **Los 24 temas de v1, más hondos**: cada uno suma un bloque para profundizar, ≥2 ejercicios y su trivia.
- **Materias** (`/materias/`): el plan por año, con los temas que preparan cada una. La Licenciatura, "solo por nombre".
- **Ponete a prueba** (`/desafio/`): desafío del día (5 preguntas, iguales todo el día), trivia (áreas, cantidad, reloj opcional, racha) y simulacro de examen (con tiempo, sin corrección hasta entregar, resultado por área y qué repasar).
- **Trivia por tema**: ≥5 preguntas con explicación y fuente.
- **Dos tipos de ejercicio**: ordenar pasos y emparejar.
- **Proyectos** (`/proyectos/`): ≥39, ≥3 por área, uno de cada magnitud: chico (una tarde), mediano (un fin de semana) y grande (varias semanas). Cada uno con horas, costo, dificultad, temas y materias que aplica, materiales, pasos con casillas, "está listo cuando…" y cómo seguir. Cada tema muestra los suyos.
- **Simuladores nuevos** para electrónica, red eléctrica, bits, algoritmos, IA, física, escalas y línea de tiempo (catálogo en el contrato v2, ≤15).
- Pantallas según `prototipo/index.html`.

## MODIFICA
- Progreso a `version: 2` (trivia, simulacros, proyectos), con migración de v1 al importar **y** al leer lo guardado.
- `materias` puede ir vacío si no hay materia UNLaM que corresponda: no se inventa el anclaje.
- Portada, menú, panel de progreso y buscador muestran lo nuevo. `docs/NORTE.md` y la guía, al día.

## NO SE TOCA
- Ids publicados de áreas, temas, tarjetas, ejercicios y casos: no se renombran ni se borran.
- El cálculo de FSRS, el orden de las 5 partes del tema y las reglas I1-I15 (solo se suman).
- Las afirmaciones ya verificadas de v1: lo nuevo se agrega al lado.
- Sin login, sin nube, solo español, sitio estático en Pages, base `/campus-personal`.
- El modo sin conexión de todo el sitio: pasar el HTML a caché bajo demanda sigue siendo decisión del dueño (TODO).

## FUERA de alcance
- Mapa de conexiones entre temas, notificaciones, la skill de módulos: siguen en el TODO.
- Proyectos con 220 V o litio suelto: solo baja tensión (≤12 V, USB o pilas) y mediciones con enchufes medidores comerciales.
- Preguntas generadas en vivo por una IA: exigiría servidor o claves.

## Criterios de aceptación
1. CUANDO se abre el sitio publicado, la portada DEBE listar 13 áreas con ≥99 temas, y `/materias/` DEBE mostrar ≥1 tema por cada materia de Informática con programa publicado (salvo idiomas, práctica, taller, electivas y proyecto final).
2. Cada tema nuevo DEBE cumplir los mínimos de v1, citar ≥1 fuente académica (libro, artículo con referato o curso universitario) y tener su informe en `docs/modulos/v2/verificacion/`, de un agente distinto del autor, con 0 hallazgos abiertos.
3. Todos los temas DEBEN tener ≥5 preguntas de trivia con explicación y fuente (el build estricto DEBE fallar si no), y lo agregado a los 24 de v1 DEBE estar verificado igual.
4. CUANDO se abre la app con progreso v1 guardado, o se importa un JSON v1, el sistema DEBE conservar tarjetas, historial, ejercicios, casos y días; SI el JSON es inválido, DEBE avisar y no tocar nada.
5. CUANDO se entrega un simulacro o vence el tiempo, el sistema DEBE mostrar el puntaje por área y los temas a repasar, y guardarlo en el progreso.
6. DEBE haber ≥39 proyectos, con las tres magnitudes en cada área, y todo tema DEBE estar en ≥1; el build estricto DEBE fallar si no.
7. CUANDO no hay red, después de instalarse, DEBEN andar la portada, un tema, la trivia y un proyecto.
8. Las pruebas de v1 DEBEN seguir en verde con el chequeo completo, y nada DEBE desbordar a 390 px.

## Ejecución
Tamaño: módulo solo
- Sesiones: una, la del Arquitecto, que después del sello dirige subagentes (como v1).
- Modelo: Opus planifica el contrato y los casos difíciles; Sonnet investiga, escribe, construye y verifica.
- Cuatro tramos publicables; cada uno se verifica, corrige y publica con el chequeo completo en verde. Un proceso pesado por vez.
- Para abrir: `inicio — ejecutá docs/modulos/v2/SPEC.md (está READY)`.
- Cómo se prueba: ver "Entorno de prueba".

## Entorno de prueba
- Cómo se levanta: `npm run dev`, o `npm run build && npm run preview`.
- Datos semilla: el contenido del repo y un progreso v1 de muestra en los tests. Reset: perfil limpio.
- Chequeo base (verde antes de tocar código): `npm run build`; completo, el del `CLAUDE.md`.
- Compartido entre carriles: cada escritor, su worktree y su carpeta; la app, solo el constructor.
- Herramientas: Node 24 (`node -v`), Playwright (`npx playwright --version`), gh (`gh auth status`).

## Supuestos
- [MEDIO] No se sabe qué materias ya cursaste: se cubre el plan entero y la lista se puede vetar.
- [MEDIO] El sitio va a pesar cerca del cuádruple y la primera instalación sin conexión va a tardar más: se mide y se informa.
- [BAJO] Los costos son orientativos, con fecha.

## Riesgos y decisiones ⚠️
- ⚠️ Progreso v2: consecuencia, un archivo exportado con v2 no se abre en una versión vieja de la app.
- ⚠️ Electrónica solo en baja tensión: consecuencia, instalación y red eléctrica son teoría y simulación; la obra es de un matriculado.

### Alternativas evaluadas y descartadas
- Banco de trivia aparte: descartado, se separa de las fuentes.
- Obreros en otras sesiones: descartado, v1 anduvo con subagentes.
