# Brief para escritores · v2

> Vale el brief de v1 (`docs/modulos/v1/diseno/BRIEF-ESCRITORES.md`) y su `GUIA-ESTILO.md`. Acá va solo lo que cambia. Si algo se contradice, manda `CONTRATO-V2.md`, después este brief, después v1.

## 1. Qué leer, en este orden

1. El brief y la guía de estilo de v1.
2. `CONTRATO-V2.md`: §2 (trivia, `ordenar`, `emparejar`, fuente académica), §3 (proyectos), §4.1 (slugs, orden y materias), §6.3 (`CAMPUS_BORRADOR`), §7 (reglas), §9 (simuladores) y §10 (mínimos). La forma exacta de cada campo está ahí: **no se inventan campos ni props**.
3. Tu plan: `PLAN-<area>.md`, `PLAN-ampliacion-v1.md`, `PLAN-refuerzo-v1.md` o `PLAN-proyectos.md`.
4. Los temas ya escritos de tu área y los prerrequisitos de los tuyos, para no repetir ni contradecir.

## 2. Dónde escribís

- Temas: `src/content/temas/<area>/<slug>/` (`tema.mdx` y `practica.yaml`), con el slug y el orden del plan.
- Proyectos: `src/content/proyectos/<slug>.yaml`.
- Registro de fuentes: `docs/modulos/v2/fuentes/FUENTES-<area>.md`, con la tabla de v1 (§6 de su brief). Refuerzo: `FUENTES-refuerzo-<area>.md`. Proyectos: `FUENTES-proyectos-<area>.md`.

Nada más. Lo que el contrato no cubra va en "Pedidos al director", al final de tu archivo de fuentes.

## 3. Qué cambia en un tema nuevo

- **Trivia:** 5 preguntas o más, con al menos 2 dificultades. Cada una lleva explicación y fuente, y se contesta en menos de 20 segundos. Los distractores son errores que la gente comete de verdad, y **ninguno puede defenderse como correcto**: si hay que aclarar "depende", la pregunta está mal hecha.
- **Ejercicios:** 3 o más, de 2 tipos o más. Usá `ordenar` o `emparejar` si calza. En `ordenar`, un solo orden tiene que ser defendible; en `emparejar`, una sola pareja por elemento.
- **Fuente académica:** al menos una (libro, artículo con referato o curso universitario), **abierta y leída por vos** en la sección que citás. Un resumen, una reseña o el resultado de un buscador no cuentan. Si no podés abrirla, buscá otra.
- **Fuentes del plan:** son candidatas. Confirmá edición, año, capítulo y URL. Preferí las de acceso libre.
- **Casos y números:** los del plan son ilustrativos. Recalculalos con un script y anotá cuáles inventaste.
- **Código:** se ejecuta antes de publicarlo, y la salida que mostrás es la que dio.
- **Simulador:** el del plan, con una consigna que se pueda contestar mirándolo. Si es una reutilización con analogía, decí dónde deja de valer.

## 4. Materias

- **Programa leído:** código y nombre exactos, solo si el tema prepara de verdad un contenido que figura en `unlam-planes.md`.
- **Solo por nombre:** 21 programas de Informática no se pudieron leer (`PROGRAMAS-FALTANTES.md`). Por decisión del director, el código se pone igual si el plan lo marca "solo por nombre". No escribas qué contenidos pide esa materia, ni uses las pistas del buscador.
- **Candidatas:** se suman si `unlam-planes.md` las respalda; si no, se omiten.
- **Ninguna honesta:** `materias: []`. Es válido y no hay que justificarlo.

## 5. Refuerzo de los temas de v1

- Solo se agrega: 1 `<Profundizar>`, 2 ejercicios y 5 preguntas de trivia, con ids nuevos.
- No se toca nada de lo que ya está, ni `fechaVerificacion`. Si encontrás un error de v1, anotalo y seguí.

## 6. Proyectos

- Tienen que servir para algo o dar gusto mostrarlos. Un ejercicio largo no es un proyecto.
- Los pasos se desarrollan de modo que alguien pueda seguirlos sin preguntar. "Está listo cuando" se comprueba mirando o midiendo.
- Relevá los precios y poné el mes. No inventes un precio.
- **Seguridad, sin excepciones:**
  - Hardware solo en baja tensión: hasta 12 V, USB o pilas.
  - No se abren equipos ni tableros de 220 V, y no se usa litio suelto.
  - El consumo hogareño se mide con un enchufe medidor comercial.
  - La seguridad informática se practica solo en laboratorio propio.

## 7. Por área

- **Electricidad y energía:** los datos argentinos llevan período y fuente oficial. Confirmá los nombres y las funciones vigentes de los organismos.
- **Redes y seguridad:** caso de guardia obligatorio. Los ataques se explican para entender y defender, sin recetas.
- **IA:** nada de cifras de productos comerciales sin fecha y sin fuente.
- **Software y gestión:** corto, de 600 a 900 palabras de cuerpo. Los mínimos de práctica no bajan.
- **Cultura general:** cada hecho con fuente primaria o académica. Los mitos del plan no se repiten; si se cuentan, van como mito y con la fuente que los desarma. Un "primero" siempre lleva su condición.

## 8. Antes de entregar

```bash
nvm use
CAMPUS_BORRADOR=<area> CAMPUS_ESTRICTO=1 npm run build
```

Sin `CAMPUS_BORRADOR`, un área oculta no se dibuja y el build da verde aunque tenga un simulador roto. Un build por vez en la PC: si hay otro corriendo, esperá.

Un prerrequisito de un tramo posterior no se pone todavía: el plan dice cuáles son.

Informe corto al director: temas entregados, fuentes que no pudiste abrir, pedidos y lo que el verificador tendría que mirar con más cuidado.

## 9. Cómo te van a verificar

Verifica **otro agente**, nunca el autor, y deja `docs/modulos/v2/verificacion/<slug>.md`. Ese agente:

1. Abre cada fuente en la ubicación citada y compara afirmación por afirmación. "No pude abrirla" es un hallazgo abierto, no un aprobado.
2. Recalcula cada número, y resuelve cada ejercicio y cada pregunta sin mirar la respuesta.
3. Revisa **también las opciones incorrectas** de la trivia y de los ejercicios: si alguna se puede defender como correcta, es un hallazgo.
4. Prueba otros órdenes en `ordenar` y otras parejas en `emparejar`.
5. Comprueba que la marca `academica` sea cierta y que no haya texto copiado.
6. Confirma que cada materia esté respaldada, o marcada solo por nombre en el plan.
7. En los proyectos, revisa seguridad, precios, horas y que "está listo cuando" se pueda comprobar.

Corrige el autor y el mismo verificador revisa lo cambiado. La última línea de estado del informe dice `Estado del tema: APROBADO · 0 abiertos`; sin eso, no se publica.
