# Plan · Proyectos (47)

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

## Criterios

- Cada proyecto termina en algo que se usa, se muestra o se regala. Si solo sirve para practicar, no entra.
- `costo` es una estimación sin relevar: el escritor mira precios y pone el mes en `fecha`. Supone que ya hay PC, internet y celular.
- Las horas son para alguien que ya leyó los temas. Los pasos van en una línea: el escritor los desarrolla (contrato: 4 a 15) y prueba lo que se pueda ejecutar.
- Electricidad: hasta 12 V, USB o pilas. No se abren equipos ni tableros de 220 V, no se usa litio suelto, y el consumo de la casa se mide con un enchufe medidor comercial. Seguridad informática: solo en laboratorio propio.
- `tipo` usa el enum del contrato: medir y analizar es `datos`; configurar equipos y redes, `software`; montar un modelo que se corre, `simulacion`.
- `materias` del YAML queda vacío: todas salen de los temas.
- Un proyecto visible no puede apuntar a un tema oculto (I26): los que mezclan áreas se publican con el tramo 4, o cuando todos sus temas estén visibles.

## Índice

| Área | Chico | Mediano | Grande |
|---|---|---|---|
| analisis-datos | `tu-luz-en-graficos` | `clima-y-demanda` | `mini-warehouse-abierto` |
| arquitecturas | `romper-a-proposito` | `acortador-de-links` | `de-monolito-a-servicio` |
| servidores | `informe-diario-del-equipo` | `backup-probado` | `laboratorio-en-una-pc-vieja` |
| matematica-fisica | `gravedad-con-un-hilo` | `rutas-de-tu-barrio` | `motor-de-fisica` |
| probabilidad-estadistica | `mate-a-ciegas` | `la-fila-del-super` | `filtro-de-spam-propio` |
| soporte | `pendrive-de-rescate` | `mesa-de-ayuda-familiar` | `mesa-profesional-simulada` |
| electronica | `linterna-con-atenuador`, `semaforo-con-peaton` | `termometro-con-registro`, `probador-de-componentes`, `analizador-de-sonido` | `estacion-meteorologica` |
| energia | `radiografia-electrica-de-tu-casa` | `generador-a-mano`, `cargador-solar` | `tablero-red-argentina` |
| informatica | `mensaje-escondido` | `medir-la-cache`, `vida-en-paralelo` | `tu-propio-lenguaje` |
| redes-seguridad | `radiografia-de-tu-red` | `el-pendrive-misterioso`, `boveda-de-notas` | `red-de-oficina-en-laboratorio` |
| ia | `el-arbol-que-adivina` | `horarios-que-evolucionan`, `red-neuronal-desde-cero` | `asistente-de-tus-apuntes` |
| software-gestion | `la-vaquita` | `pagina-que-se-publica-sola` | `app-para-alguien-real` |
| cultura-general | `escala-en-tu-cuadra` | `autopsia-de-una-falla`, `seguir-un-satelite` | `museo-interactivo` |

## analisis-datos

### Tu consumo eléctrico en tres gráficos

`tu-luz-en-graficos` · chico · `datos` · 3 a 4 h · sin costo · `basico`

- **Para qué sirve:** Saber si gastás más que el año pasado, en qué meses y qué te conviene cambiar, con tus propias facturas.
- **Temas:** `analisis-datos/limpieza-y-eda`, `analisis-datos/elegir-el-grafico`, `analisis-datos/series-de-tiempo`.
- **Materias (salen de los temas):** 1325, 3641, 3670.
- **Materiales:** facturas de luz de 12 a 24 meses; planilla o Python con pandas.
- **Pasos:**
  1. Pasar fecha, kWh y días facturados a una tabla.
  2. Dejar afuera nombre, domicilio y número de cliente.
  3. Llevar todo a kWh por día.
  4. Graficar la serie y el mismo mes del año anterior.
  5. Marcar olas de calor, viajes y aparatos nuevos.
  6. Escribir tres conclusiones de una oración, cada una con su gráfico.
- **Está listo cuando:** alguien de tu casa mira los gráficos y dice, sin ayuda, cuál fue el período más caro y por qué.
- **Seguridad:** las facturas tienen datos personales: el archivo queda en tu máquina.
- **Cómo seguir:** sumar la temperatura media del mes y pasar a `clima-y-demanda`.
- **Fuentes candidatas:** Hyndman y Athanasopoulos, *Forecasting: Principles and Practice*, cap. 2; Wilke, *Fundamentals of Data Visualization*.

### ¿Cuánto pide la red cuando hace 38 grados?

`clima-y-demanda` · mediano · `datos` · 10 a 14 h · sin costo · `intermedio`

- **Para qué sirve:** Predecir la demanda eléctrica con el pronóstico del tiempo, una cuenta de todos los días para quien opera la red.
- **Temas:** `analisis-datos/regresion-y-causalidad`, `analisis-datos/series-de-tiempo`, `ia/aprender-de-datos`, `ia/evaluacion-y-sobreajuste`, `energia/red-electrica-argentina`.
- **Materias (salen de los temas):** 3651, 3656, 3670, 3664.
- **Materiales:** demanda diaria publicada por CAMMESA; temperatura diaria de una fuente oficial; Python con pandas y scikit-learn.
- **Pasos:**
  1. Bajar dos años de demanda y de temperatura, y anotar la fuente.
  2. Unir por fecha y revisar huecos.
  3. Graficar demanda contra temperatura y mirar la forma.
  4. Separar los últimos tres meses para probar.
  5. Armar la línea de base "igual que hace una semana".
  6. Ajustar una regresión con frío, calor y fin de semana.
  7. Comparar el error contra la línea de base.
  8. Escribir cuándo falla.
- **Está listo cuando:** tu modelo le gana a la línea de base en meses que no vio y podés decir por cuánto; si no le gana, explicás por qué.
- **Seguridad:** respetar los términos de uso de cada sitio y guardar una copia local en vez de pedir los datos cada vez.
- **Cómo seguir:** agregar feriados y humedad; sumar el pronóstico a `tablero-red-argentina`.
- **Fuentes candidatas:** CAMMESA, informes y series públicas; Hyndman y Athanasopoulos, cap. 5 y 7.

### Un mini data warehouse con datos públicos

`mini-warehouse-abierto` · grande · `datos` · 35 a 50 h · USD 0 a 10 · `avanzado`

- **Para qué sirve:** Contestar en segundos preguntas que hoy exigen abrir diez planillas: el trabajo de un equipo de datos, en chico.
- **Temas:** `analisis-datos/sql-analitico`, `analisis-datos/modelo-relacional`, `analisis-datos/warehouse-y-nosql`, `analisis-datos/limpieza-y-eda`, `analisis-datos/elegir-el-grafico`, `servidores/scripting`.
- **Materias (salen de los temas):** 1320, 3636, 3641, 1325, 3670, 3654.
- **Materiales:** un conjunto grande de datos.gob.ar o de un portal municipal; PostgreSQL o DuckDB; unos GB de disco.
- **Pasos:**
  1. Elegir cinco preguntas antes de bajar nada.
  2. Bajar y perfilar los archivos.
  3. Diseñar el modelo relacional de origen.
  4. Definir el grano y la estrella.
  5. Escribir una carga que se pueda repetir sin duplicar.
  6. Poner controles de calidad que la frenen.
  7. Resolver las cinco preguntas con ventanas.
  8. Medir una consulta antes y después de un índice.
  9. Documentar en una página.
- **Está listo cuando:** borrás todo, corrés un solo comando y las cinco respuestas vuelven a dar lo mismo.
- **Seguridad:** revisar la licencia de los datos; no cruzar conjuntos para identificar personas.
- **Cómo seguir:** programar la carga semanal; ponerle un tablero encima.
- **Fuentes candidatas:** Kimball y Ross, *The Data Warehouse Toolkit*, cap. 1 a 3; manual de PostgreSQL.

## arquitecturas

### Romper un servicio a propósito

`romper-a-proposito` · chico · `software` · 3 a 5 h · sin costo · `intermedio`

- **Para qué sirve:** Ver cómo un proveedor lento te tira abajo, antes de que te pase un viernes.
- **Temas:** `arquitecturas/resiliencia-y-cap`, `arquitecturas/sincrono-vs-asincrono`, `servidores/monitoreo-y-alertas`.
- **Materias (salen de los temas):** 3653, 3658, 3660, 1317, 3649, 3654.
- **Materiales:** Python o Node; dos terminales.
- **Pasos:**
  1. Escribir un servicio que a veces tarda 10 s y a veces falla.
  2. Escribir un cliente ingenuo y medir cuánto espera.
  3. Agregar timeout.
  4. Agregar reintentos con espera creciente y azar.
  5. Agregar un circuit breaker.
  6. Graficar esperas y errores de las cuatro versiones.
- **Está listo cuando:** con el servicio caído, tu cliente contesta en menos de un segundo con un mensaje útil, y se recupera solo cuando vuelve.
- **Seguridad:** todo en tu máquina, contra tu propio servicio.
- **Cómo seguir:** pasar el pedido a una cola y comparar.
- **Fuentes candidatas:** Azure Architecture Center, patrones Retry y Circuit Breaker; Nygard, *Release It!*, 2.ª ed..

### Un acortador de links que aguante

`acortador-de-links` · mediano · `software` · 12 a 16 h · USD 0 a 5 · `intermedio`

- **Para qué sirve:** Tener links cortos propios para tus QR y tus apuntes, y ver en miniatura lo que hacen los sitios grandes.
- **Temas:** `arquitecturas/apis`, `arquitecturas/escalabilidad-balanceo-cache`, `analisis-datos/modelo-relacional`, `redes-seguridad/http-y-tls`, `informatica/estructuras-de-datos`.
- **Materias (salen de los temas):** 3660, 3653, 3654, 3636, 3643, 3650, 3640*.
- **Materiales:** un lenguaje web que manejes; PostgreSQL o SQLite; Redis o una caché en memoria; Docker (opcional).
- **Pasos:**
  1. Escribir el contrato en OpenAPI.
  2. Elegir cómo generar el código corto y calcular la chance de choque.
  3. Crear tabla e índice.
  4. Programar crear, redirigir y contar visitas.
  5. Validar destinos y limitar pedidos.
  6. Medir con una prueba de carga local.
  7. Agregar caché y medir de nuevo.
  8. Correr dos copias detrás de nginx.
- **Está listo cuando:** un QR impreso te lleva al destino y tenés una tabla con el p95 antes y después de la caché.
- **Seguridad:** si lo publicás, que solo vos puedas crear links: un acortador abierto se usa para estafas.
- **Cómo seguir:** página de estadísticas; vencimiento de links.
- **Fuentes candidatas:** RFC 9110, redirecciones; especificación OpenAPI vigente.

### De monolito a servicio, sin apagar nada

`de-monolito-a-servicio` · grande · `software` · 40 a 60 h · USD 0 a 10 · `avanzado`

- **Para qué sirve:** Practicar una migración difícil: sacar una parte de un sistema mientras sigue vendiendo.
- **Temas:** `arquitecturas/monolito-y-microservicios`, `arquitecturas/sincrono-vs-asincrono`, `arquitecturas/datos-distribuidos`, `software-gestion/git-e-integracion-continua`, `software-gestion/pruebas-y-calidad`.
- **Materias (salen de los temas):** 1319, 3648, 3653, 3660, 3641, 3665, 3667, 3626*.
- **Materiales:** una PC con Docker; PostgreSQL; RabbitMQ o Kafka.
- **Pasos:**
  1. Armar una tienda mínima en un solo programa con tres módulos.
  2. Escribir pruebas de punta a punta.
  3. Cortar los accesos directos entre módulos.
  4. Escribir el aviso en una tabla outbox dentro de la transacción del pedido.
  5. Sacar los avisos a un servicio que lee la cola.
  6. Hacerlo idempotente y probarlo duplicando mensajes.
  7. Matar cada pieza y anotar qué pasa.
  8. Medir latencia y disponibilidad.
  9. Escribir si valió la pena.
- **Está listo cuando:** apagás el servicio de avisos una hora, seguís vendiendo, lo prendés y cada pedido queda avisado una sola vez en tu base.
- **Seguridad:** datos de clientes inventados.
- **Cómo seguir:** repetir con pagos simulados y una saga.
- **Fuentes candidatas:** Newman, *Monolith to Microservices*; Richardson, *Microservices Patterns*, cap. 3.

## servidores

### El parte diario de tu equipo

`informe-diario-del-equipo` · chico · `software` · 3 a 4 h · sin costo · `basico`

- **Para qué sirve:** Enterarte de que se llena el disco o falló un servicio antes de que se note.
- **Temas:** `servidores/scripting`, `servidores/linux-procesos-systemd-logs`, `servidores/monitoreo-y-alertas`.
- **Materias (salen de los temas):** 3654, 3649, 1317.
- **Materiales:** una PC con Linux, una máquina virtual o WSL con systemd.
- **Pasos:**
  1. Escribir en Bash un informe con disco, memoria, carga y servicios caídos.
  2. Pasar ShellCheck y arreglar lo que marque.
  3. Sumar los errores del journal del último día.
  4. Hacer que avise solo si algo supera un límite.
  5. Programarlo con un timer de systemd.
  6. Hacer fallar un servicio de prueba y ver si lo cuenta.
- **Está listo cuando:** pasaron tres días, el parte se generó solo y la vez que rompiste algo te lo dijo.
- **Seguridad:** correrlo con tu usuario, no con root; ninguna clave adentro del script.
- **Cómo seguir:** guardar la historia y graficar la tendencia.
- **Fuentes candidatas:** `man systemd.timer` y `man journalctl`; *GNU Bash Reference Manual*.

### Backup de tus cosas, probado en serio

`backup-probado` · mediano · `software` · 8 a 12 h · USD 0 a 60 · `basico`

- **Para qué sirve:** Que perder la notebook sea un mal día y no una tragedia: fotos, facultad y papeles a salvo.
- **Temas:** `servidores/backups-rpo-rto`, `redes-seguridad/criptografia`, `servidores/scripting`.
- **Materias (salen de los temas):** 3641, 3650, 3662, 3654.
- **Materiales:** un disco externo USB, si no tenés; restic; un segundo lugar: un disco en otra casa o una nube.
- **Pasos:**
  1. Listar qué no podés perder y cuánto podés tolerar.
  2. Hacer la primera copia cifrada al disco externo.
  3. Guardar la clave en papel en otro lugar.
  4. Automatizar la copia diaria.
  5. Mandar una copia afuera.
  6. Restaurar todo en otra carpeta y comparar con sumas de verificación.
  7. Cronometrar.
  8. Poner un recordatorio trimestral de prueba.
- **Está listo cuando:** restauraste una carpeta de prueba borrada a propósito y sabés cuántos minutos tarda.
- **Seguridad:** no borrar los originales; si perdés la clave del cifrado, el backup no sirve; mirar dos veces origen y destino.
- **Cómo seguir:** sumar una copia que no se pueda modificar.
- **Fuentes candidatas:** documentación oficial de restic; NIST SP 800-34 Rev. 1.

### Tu propio centro de datos en una PC vieja

`laboratorio-en-una-pc-vieja` · grande · `software` · 40 a 60 h · USD 0 a 80 · `avanzado`

- **Para qué sirve:** Un lugar para romper cosas: máquinas virtuales, DNS propio, tablero y todo lo que quieras probar.
- **Temas:** `servidores/virtualizacion-y-nube`, `servidores/contenedores-docker`, `servidores/monitoreo-y-alertas`, `redes-seguridad/dns-y-dhcp`, `servidores/backups-rpo-rto`, `energia/energia-centro-de-datos`.
- **Materias (salen de los temas):** 3654, 3660, 1317, 3649, 3643, 3641, 3650.
- **Materiales:** una PC en desuso con 8 GB de RAM o más, sin abrirla; un pendrive; cable de red; enchufe medidor comercial (opcional).
- **Pasos:**
  1. Copiar lo que haya en la PC, porque instalar borra el disco.
  2. Instalar un hipervisor.
  3. Crear dos máquinas virtuales y una plantilla.
  4. Levantar servicios con Docker Compose.
  5. Armar un DNS local.
  6. Poner Prometheus, Grafana y tres alertas útiles.
  7. Automatizar el backup y restaurar una máquina.
  8. Medir watts en reposo y con carga, y calcular el costo mensual.
  9. Describir todo en archivos para rehacerlo.
- **Está listo cuando:** reinstalás de cero siguiendo tus archivos en menos de una tarde.
- **Seguridad:** no abrir la fuente ni el gabinete; no exponer nada a internet: para entrar de afuera, VPN; ventilación libre.
- **Cómo seguir:** segundo nodo; un clúster chico de Kubernetes.
- **Fuentes candidatas:** documentación de Proxmox VE o de libvirt; documentación de Prometheus.

## matematica-fisica

### Medir la gravedad con un hilo y el celular

`gravedad-con-un-hilo` · chico · `datos` · 2 a 3 h · USD 0 a 3 · `basico`

- **Para qué sirve:** Sacar un número del universo con lo que hay en un cajón, y saber cuánto confiar en él.
- **Temas:** `matematica-fisica/mecanica`, `matematica-fisica/integrales-y-edo`, `cultura-general/ordenes-de-magnitud`.
- **Materias (salen de los temas):** 3628, 3633, 3639.
- **Materiales:** hilo de 1 m; una tuerca; cinta métrica; celular con cronómetro.
- **Pasos:**
  1. Colgar la tuerca y medir desde el apoyo hasta su centro.
  2. Soltarla con menos de 10 grados.
  3. Cronometrar 20 idas y vueltas, cinco veces.
  4. Repetir con cuatro largos.
  5. Graficar T² contra L y sacar la pendiente.
  6. Calcular g = 4π²/pendiente con su incertidumbre.
  7. Probar un ángulo grande y ver el desvío.
- **Está listo cuando:** tu intervalo contiene 9,8 m/s² o encontraste por qué no.
- **Seguridad:** espacio libre y tuerca bien atada.
- **Cómo seguir:** medir el rozamiento con el decaimiento.
- **Fuentes candidatas:** OpenStax *University Physics* vol. 1, §15.4 (péndulos); JCGM 100, *GUM*.

### El mapa de tu barrio como grafo

`rutas-de-tu-barrio` · mediano · `software` · 10 a 14 h · sin costo · `intermedio`

- **Para qué sirve:** Encontrar el recorrido más corto para tus mandados y saber qué esquina es la más importante del barrio.
- **Temas:** `matematica-fisica/grafos`, `matematica-fisica/optimizacion`, `informatica/complejidad-algoritmica`, `informatica/estructuras-de-datos`.
- **Materias (salen de los temas):** 3621, 3640*, 3639, 3662.
- **Materiales:** Python con osmnx.
- **Pasos:**
  1. Bajar las calles de unas 30 cuadras.
  2. Convertirlas en grafo con pesos en metros.
  3. Programar Dijkstra con cola de prioridad.
  4. Compararlo contra la librería.
  5. Elegir ocho paradas y resolver el orden exacto probando todo.
  6. Resolverlo con una heurística y medir la diferencia.
  7. Dibujar las dos rutas en el mapa.
  8. Salir a caminar la mejor.
- **Está listo cuando:** caminaste la ruta calculada y el largo medido difiere menos de 10 %.
- **Seguridad:** citar a OpenStreetMap; no publicar tu domicilio.
- **Cómo seguir:** penalizar avenidas o subidas; buscar qué esquinas cortan el barrio en dos.
- **Fuentes candidatas:** MIT OCW 6.006, caminos mínimos; Boeing, "OSMnx", *Computers, Environment and Urban Systems*, 2017, DOI 10.1016/j.compenvurbsys.2017.05.004.

### Tu propio motor de física en dos dimensiones

`motor-de-fisica` · grande · `simulacion` · 35 a 50 h · sin costo · `avanzado`

- **Para qué sirve:** Hacer un jueguito donde las cosas caen, rebotan y se hamacan porque vos escribiste las ecuaciones.
- **Temas:** `matematica-fisica/mecanica`, `matematica-fisica/metodos-numericos`, `matematica-fisica/vectores-y-matrices`, `matematica-fisica/derivadas-y-gradiente`, `matematica-fisica/integrales-y-edo`, `matematica-fisica/autovalores`.
- **Materias (salen de los temas):** 3628, 3662, 3627, 3645, 3622, 3639, 3664, 3633.
- **Materiales:** navegador con Canvas o Python con pygame.
- **Pasos:**
  1. Simular un péndulo con Euler y ver cómo aparece energía de la nada.
  2. Cambiar a Verlet o Runge-Kutta 4 y comparar.
  3. Agregar vectores, rebotes y rozamiento.
  4. Hacer choques entre círculos que conserven la cantidad de movimiento.
  5. Agregar resortes y una soga.
  6. Calcular con autovalores los modos de dos masas acopladas.
  7. Mostrar un gráfico de energía.
  8. Armar un nivel jugable.
  9. Dárselo a alguien para jugar.
- **Está listo cuando:** la energía de un péndulo sin rozamiento varía menos de 1 % en un minuto y alguien se divirtió con el nivel.
- **Seguridad:** sin riesgos propios.
- **Cómo seguir:** cuerpos rígidos que giran; telas.
- **Fuentes candidatas:** OpenStax *University Physics* vol. 1, cap. 9 y 15; MIT OCW 18.03SC.

## probabilidad-estadistica

### ¿De verdad distinguís el mate?

`mate-a-ciegas` · chico · `datos` · 2 a 3 h · USD 0 a 5 · `basico`

- **Para qué sirve:** Resolver una discusión familiar con método, como hizo Fisher con el té.
- **Temas:** `probabilidad-estadistica/combinatoria`, `probabilidad-estadistica/pruebas-de-hipotesis-ab`, `probabilidad-estadistica/variables-y-distribuciones`.
- **Materias (salen de los temas):** 3621, 3651, 3656, 3670.
- **Materiales:** mate, termo y dos versiones que alguien jure distinguir; ocho vasitos iguales; un dado.
- **Pasos:**
  1. Acordar antes qué se prueba y qué resultado convence.
  2. Preparar cuatro de cada una, sorteando el orden.
  3. Que quien sirve no sea quien anota.
  4. Avisar que hay cuatro y cuatro, y dar a probar los ocho a ciegas.
  5. Contar aciertos.
  6. Calcular la chance de acertar todo por azar (1 en 70).
  7. Repetir con otra persona.
- **Está listo cuando:** cualquiera de la mesa explica por qué acertar 6 de 8 no prueba nada.
- **Seguridad:** preguntar por alergias o diabetes antes de servir; agua que no queme.
- **Cómo seguir:** calcular cuántos vasos hacen falta para detectar a alguien que acierta a medias.
- **Fuentes candidatas:** Fisher, *The Design of Experiments*, cap. 2; MIT OCW 18.05, pruebas de hipótesis.

### La ciencia de la fila del súper

`la-fila-del-super` · mediano · `simulacion` · 8 a 12 h · sin costo · `intermedio`

- **Para qué sirve:** Saber a qué hora ir y entender por qué abrir una caja más cambia tanto.
- **Temas:** `probabilidad-estadistica/monte-carlo-markov-y-colas`, `probabilidad-estadistica/tcl-e-intervalos`, `probabilidad-estadistica/muestreo-anova-y-efecto`, `probabilidad-estadistica/variables-y-distribuciones`.
- **Materias (salen de los temas):** 3651, 3656.
- **Materiales:** celular con cronómetro; Python.
- **Pasos:**
  1. Elegir un lugar y tres franjas horarias.
  2. Anotar llegadas, esperas y duración de atención, sin datos de personas.
  3. Mirar si las llegadas parecen Poisson.
  4. Calcular el intervalo de la espera por franja.
  5. Comparar franjas con ANOVA y tamaño del efecto.
  6. Simular la fila con una y con dos cajas.
  7. Comparar la simulación con lo medido.
  8. Escribir la recomendación.
- **Está listo cuando:** tu simulación cae dentro del intervalo de la espera medida, o sabés qué supuesto falla, y decís cuánto baja con una caja más.
- **Seguridad:** no filmar ni anotar datos de nadie; pedir permiso si el lugar es chico.
- **Cómo seguir:** probar una fila única contra varias.
- **Fuentes candidatas:** Harchol-Balter, *Performance Modeling and Design of Computer Systems*; OpenIntro *Statistics*, cap. 7.

### Un filtro de spam hecho por vos

`filtro-de-spam-propio` · grande · `software` · 25 a 35 h · sin costo · `avanzado`

- **Para qué sirve:** Entender y controlar qué descarta una máquina por vos, y cuánto cuesta cada tipo de error.
- **Temas:** `probabilidad-estadistica/bayes-falsos-positivos`, `probabilidad-estadistica/pruebas-de-hipotesis-ab`, `probabilidad-estadistica/muestreo-anova-y-efecto`, `ia/evaluacion-y-sobreajuste`, `ia/aprender-de-datos`.
- **Materias (salen de los temas):** 3650, 3651, 3656, 3670, 3664.
- **Materiales:** una colección pública de mensajes etiquetados, como SMS Spam Collection; Python; después, una exportación tuya.
- **Pasos:**
  1. Separar entrenamiento y prueba antes de mirar.
  2. Contar palabras por clase.
  3. Programar Bayes ingenuo con suavizado y logaritmos.
  4. Compararlo contra "todo es legítimo".
  5. Medir precisión y exhaustividad.
  6. Elegir el umbral según lo que te duela perder.
  7. Ver cómo cambia si baja la proporción de spam.
  8. Etiquetar 300 mensajes tuyos con un muestreo pensado.
  9. Comparar dos versiones con una prueba apareada.
- **Está listo cuando:** sabés, con su intervalo, cuántos mensajes legítimos pierde en los tuyos y elegiste el umbral a conciencia.
- **Seguridad:** tus mensajes no salen de tu máquina ni van al repositorio.
- **Cómo seguir:** comparar con un árbol o con una red chica.
- **Fuentes candidatas:** Jurafsky y Martin, *Speech and Language Processing*, capítulo de Bayes ingenuo; UCI, *SMS Spam Collection*.

## soporte

### El pendrive de rescate y su checklist

`pendrive-de-rescate` · chico · `software` · 3 a 4 h · USD 5 a 10 · `basico`

- **Para qué sirve:** Llegar a la casa de alguien con una PC que no arranca y saber por dónde empezar.
- **Temas:** `soporte/troubleshooting-metodico`, `soporte/comunicacion-kb-postmortem`.
- **Materias (salen de los temas):** 3643, 3649, 1321, 3650, 3667.
- **Materiales:** pendrive vacío de 16 GB o más; una distribución Linux en vivo; una hoja impresa.
- **Pasos:**
  1. Verificar la suma o la firma de la imagen que bajaste.
  2. Grabar el pendrive de arranque.
  3. Probarlo en una máquina virtual y en tu PC.
  4. Escribir en una página el árbol de decisión: energía, arranque, disco, red, sistema.
  5. Practicar copiar archivos desde el sistema en vivo.
  6. Pedirle a alguien que rompa algo en una máquina virtual y resolverlo con la hoja.
- **Está listo cuando:** resolviste tres fallas distintas sin salirte de la hoja y le corregiste al menos un paso.
- **Seguridad:** elegir bien el disco al grabar: borra todo; no abrir equipos; pedir permiso antes de mirar archivos ajenos.
- **Cómo seguir:** una versión de la hoja para alguien sin experiencia.
- **Fuentes candidatas:** documentación oficial de la distribución elegida; Beyer y otros, *Site Reliability Engineering*, cap. 12.

### La mesa de ayuda de tu familia

`mesa-de-ayuda-familiar` · mediano · `datos` · 8 a 10 h · sin costo · `basico`

- **Para qué sirve:** Dejar de responder veinte veces la misma pregunta y proteger a los tuyos de las estafas.
- **Temas:** `soporte/itil-incidente-problema-cambio`, `soporte/prioridad-y-sla`, `soporte/comunicacion-kb-postmortem`, `soporte/soporte-remoto-seguro`, `soporte/activos-y-capacidad`.
- **Materias (salen de los temas):** 1326, 3650, 3665, 1329, 3632, 3667, 1321.
- **Materiales:** una planilla; una herramienta de asistencia remota; una carpeta compartida.
- **Pasos:**
  1. Inventariar equipos, sistema y vencimientos, sin claves.
  2. Anotar los pedidos de dos semanas.
  3. Separarlos en incidente, solicitud y problema.
  4. Escribir cinco instructivos de una página.
  5. Acordar una palabra clave para verificar que sos vos.
  6. Configurar asistencia remota con aprobación en cada sesión.
  7. Activar doble factor con ellos.
  8. Medir cuántos pedidos se resolvieron con un instructivo.
- **Está listo cuando:** al menos un familiar resolvió algo leyendo, sin llamarte.
- **Seguridad:** nunca guardar contraseñas ajenas: que usen un gestor; asistencia remota sin acceso permanente.
- **Cómo seguir:** ofrecerlo en un club o centro de jubilados.
- **Fuentes candidatas:** Consortium for Service Innovation, *KCS v6*; CISA, *Guide to Securing Remote Access Software*.

### Una mesa de ayuda profesional, simulada

`mesa-profesional-simulada` · grande · `software` · 30 a 40 h · USD 0 a 10 · `intermedio`

- **Para qué sirve:** Llegar a una entrevista de soporte o de infraestructura con algo para mostrar.
- **Temas:** `soporte/itil-incidente-problema-cambio`, `soporte/prioridad-y-sla`, `soporte/comunicacion-kb-postmortem`, `soporte/activos-y-capacidad`, `soporte/troubleshooting-metodico`, `analisis-datos/sql-analitico`.
- **Materias (salen de los temas):** 1326, 3650, 3665, 1329, 3632, 3667, 1321, 3643, 3649, 1320, 3636, 3641.
- **Materiales:** GLPI u otro sistema libre, en Docker.
- **Pasos:**
  1. Instalar y dejar backup.
  2. Cargar 40 equipos inventados con dueño y garantía.
  3. Definir servicios, prioridades y plazos.
  4. Generar 200 tickets con un script y llegadas realistas.
  5. Atender una muestra y escribir artículos.
  6. Detectar un problema detrás de tickets repetidos.
  7. Planificar y registrar un cambio.
  8. Medir plazos, reaperturas y espera.
  9. Escribir un post-mortem.
- **Está listo cuando:** mostrás un tablero con tres decisiones tomadas a partir de los datos.
- **Seguridad:** datos inventados; sin exponer el sistema a internet.
- **Cómo seguir:** proyectar cuántas personas hacen falta si los tickets crecen 30 %.
- **Fuentes candidatas:** documentación oficial de GLPI; glosario de ITIL 4 de PeopleCert.

## electronica

### Linterna a pilas con perilla de brillo

`linterna-con-atenuador` · chico · `hardware` · alimentación `pilas` · 3 a 5 h · USD 8 a 15 · `intermedio`

- **Para qué sirve:** Una luz de lectura que gasta solo lo que hace falta, hecha con piezas que vas a volver a usar.
- **Temas:** `electronica/ohm-y-kirchhoff`, `electronica/capacitores-rc-y-rl`, `electronica/transistores-como-llave`, `electronica/adc-dac-y-pwm`.
- **Materias (salen de los temas):** 3634, 3631*.
- **Materiales:** protoboard y cables; portapilas de 3 AA (4,5 V); TLC555; MOSFET de nivel lógico que prenda del todo con 4,5 V o menos; potenciómetro; 3 LED; resistencias, diodos y capacitores; multímetro.
- **Pasos:**
  1. Calcular la resistencia de cada LED.
  2. Probar los LED con las pilas.
  3. Armar el oscilador con el 555 y la perilla.
  4. Elegir R y C para superar 200 Hz.
  5. Agregar el MOSFET y su resistencia a masa.
  6. Medir la corriente al mínimo y al máximo.
  7. Estimar horas de pila.
  8. Montarla en una caja.
- **Está listo cuando:** sube y baja sin parpadear a la vista, y la corriente medida difiere menos de 20 % de la calculada.
- **Seguridad:** pilas AA comunes o recargables NiMH, sin litio suelto; no mirar el LED de frente; sacar las pilas antes de cambiar cables.
- **Cómo seguir:** apagado automático con un RC; pasarla a placa soldada.
- **Fuentes candidatas:** hoja de datos del TLC555 (Texas Instruments); hojas de datos del LED y del MOSFET.

### Semáforo con botón de peatón

`semaforo-con-peaton` · chico · `hardware` · alimentación `usb` · 3 a 5 h · USD 15 a 30 · `basico`

- **Para qué sirve:** Tu primer circuito con estados: sirve de maqueta, para enseñar y como base de cualquier automatismo.
- **Temas:** `electronica/ohm-y-kirchhoff`, `electronica/logica-digital`, `electronica/logica-secuencial`, `electronica/microcontroladores-y-buses`.
- **Materias (salen de los temas):** 3634, 3631*, 3638, 3660.
- **Materiales:** Arduino Uno o compatible con cable USB; 5 LED y 5 resistencias de 220 a 330 Ω; un pulsador; protoboard.
- **Pasos:**
  1. Dibujar los estados y las transiciones en papel.
  2. Calcular la corriente de cada LED.
  3. Armar y probar luz por luz.
  4. Programar la máquina de estados sin `delay`.
  5. Agregar el botón con antirrebote.
  6. Apretarlo en cada estado y anotar qué pasa.
  7. Filmar un ciclo completo.
- **Está listo cuando:** el botón responde en cualquier momento y nunca hay dos verdes cruzados, ni al arrancar.
- **Seguridad:** alimentado solo por USB; desconectar antes de cambiar cables.
- **Cómo seguir:** dos calles coordinadas; hacerlo con compuertas y flip-flops, sin micro.
- **Fuentes candidatas:** documentación oficial de Arduino; Harris y Harris, *Digital Design and Computer Architecture*, cap. 3.

### Termómetro que anota y grafica

`termometro-con-registro` · mediano · `hardware` · alimentación `usb` · 10 a 14 h · USD 15 a 35 · `intermedio`

- **Para qué sirve:** Saber cuánto se calienta de verdad la pieza o el rack, y a qué hora.
- **Temas:** `electronica/adc-dac-y-pwm`, `electronica/microcontroladores-y-buses`, `electronica/sensores-e-iot`, `analisis-datos/series-de-tiempo`, `informatica/sistemas-de-numeracion`.
- **Materias (salen de los temas):** 3631*, 3660, 3670, 3638, 3625*.
- **Materiales:** ESP32 o Raspberry Pi Pico W; termistor NTC y sensor digital (DS18B20 o BME280); protoboard; cargador USB comercial.
- **Pasos:**
  1. Leer el termistor con un divisor.
  2. Convertir cuentas a grados.
  3. Calibrarlo en dos temperaturas contra el sensor digital.
  4. Promediar y ver cuánto baja el ruido.
  5. Guardar hora y dato.
  6. Mandar por MQTT a tu PC.
  7. Graficar 48 horas.
  8. Explicar cada subida.
- **Está listo cuando:** 48 horas seguidas sin huecos y una diferencia típica menor a 0,5 °C contra el sensor digital.
- **Seguridad:** solo baja tensión y sensores secos; no tapar el cargador.
- **Cómo seguir:** alarma por celular; modo de bajo consumo con pilas.
- **Fuentes candidatas:** hojas de datos del micro y del sensor; OASIS, *MQTT Version 5.0*.

### Un probador de componentes

`probador-de-componentes` · mediano · `hardware` · alimentación `usb` · 12 a 16 h · USD 15 a 30 · `intermedio`

- **Para qué sirve:** Rescatar piezas del cajón: saber qué resistencia, capacitor o diodo es y si todavía sirve.
- **Temas:** `electronica/medir-y-diagnosticar`, `electronica/capacitores-rc-y-rl`, `electronica/diodos-y-fuentes`, `electronica/amplificadores-operacionales`, `electronica/ohm-y-kirchhoff`.
- **Materias (salen de los temas):** 3634.
- **Materiales:** Arduino o Pico; resistencias patrón de 1 %; pantalla OLED I2C; operacional MCP6002; multímetro.
- **Pasos:**
  1. Medir resistencias con un divisor y una patrón.
  2. Elegir la patrón según el rango.
  3. Medir capacitores por el tiempo hasta 63,2 %.
  4. Medir la caída de un diodo.
  5. Usar el operacional como seguidor para no cargar lo que medís.
  6. Mostrar valor y unidad.
  7. Comparar 10 piezas contra el multímetro.
  8. Anotar el error por rango.
- **Está listo cuando:** nueve de diez piezas quedan dentro de su tolerancia más el error que declaraste.
- **Seguridad:** probar solo piezas sueltas, de baja tensión y capacitores descargados; nada sacado de fuentes o equipos de 220 V.
- **Cómo seguir:** agregar inductores; ponerle caja.
- **Fuentes candidatas:** hoja de datos del MCP6002 (Microchip); Horowitz y Hill, *The Art of Electronics*, cap. 1 y 4.

### Un analizador de sonido con filtro propio

`analizador-de-sonido` · mediano · `hardware` · alimentación `usb` · 14 a 18 h · USD 20 a 35 · `avanzado`

- **Para qué sirve:** Ver las notas de tu guitarra, encontrar el zumbido de un ventilador y entender qué hace un ecualizador.
- **Temas:** `electronica/amplificadores-operacionales`, `electronica/alterna-y-rlc`, `matematica-fisica/senales-frecuencia-ruido`, `electronica/adc-dac-y-pwm`, `cultura-general/matematica-que-cambio-el-mundo`.
- **Materias (salen de los temas):** 3634, 3643, 3662, 3631*.
- **Materiales:** micrófono electret; MCP6002; resistencias y capacitores; ESP32 o Pico; cable USB.
- **Pasos:**
  1. Amplificar la señal del micrófono alrededor de media tensión.
  2. Revisar que nunca salga del rango del conversor.
  3. Calcular y armar un pasabajos antes del conversor.
  4. Medir su respuesta con tonos del celular y graficarla.
  5. Muestrear a frecuencia fija.
  6. Calcular la FFT en la PC.
  7. Tocar un la de 440 Hz y buscar el pico y sus armónicos.
  8. Sacar el filtro y provocar un alias.
- **Está listo cuando:** el pico de 440 Hz aparece donde debe y sabés mostrar un alias a propósito.
- **Seguridad:** alimentado por USB; volumen moderado.
- **Cómo seguir:** afinador con LED; filtro digital.
- **Fuentes candidatas:** Smith, *The Scientist and Engineer's Guide to DSP*, cap. 3 y 9; hoja de datos del MCP6002.

### Estación meteorológica en tu propia placa

`estacion-meteorologica` · grande · `hardware` · alimentación `usb` · 40 a 60 h · USD 50 a 100 · `avanzado`

- **Para qué sirve:** Datos del clima de tu cuadra, durante meses, con una placa diseñada por vos.
- **Temas:** `electronica/del-esquema-a-la-placa`, `electronica/sensores-e-iot`, `electronica/microcontroladores-y-buses`, `electronica/diodos-y-fuentes`, `electronica/medir-y-diagnosticar`, `analisis-datos/series-de-tiempo`.
- **Materias (salen de los temas):** 3660, 3631*, 3670.
- **Materiales:** módulo ESP32; BME280 y un pluviómetro comercial; KiCad; fabricación de 5 placas; soldador, estaño y gafas; caja ventilada; cargador USB comercial.
- **Pasos:**
  1. Probar todo en protoboard una semana.
  2. Medir consumo despierto y dormido.
  3. Dibujar el esquema y pasar ERC.
  4. Diseñar la placa con desacople y puntos de prueba, y pasar DRC.
  5. Mandar a fabricar.
  6. Soldar por etapas, midiendo la alimentación primero.
  7. Montarla a la sombra y ventilada.
  8. Mandar datos y guardarlos.
  9. Comparar un mes con la estación oficial más cercana.
- **Está listo cuando:** un mes de datos con menos de 5 % de huecos y un gráfico comparado con la estación oficial.
- **Seguridad:** soldar ventilado y con gafas, y lavarse las manos; el cargador queda adentro de casa: afuera van solo 5 V; no subir a techos.
- **Cómo seguir:** sumarla a una red abierta de estaciones.
- **Fuentes candidatas:** documentación oficial de KiCad; OMM, *Guía de instrumentos y métodos de observación* (N.º 8); hoja de datos del BME280.

## energia

### Radiografía eléctrica de tu casa

`radiografia-electrica-de-tu-casa` · chico · `hardware` · alimentación `medidor-comercial` · 3 a 5 h · USD 10 a 20 · `basico`

- **Para qué sirve:** Descubrir qué aparato te come la factura y cuánto gasta lo que está "apagado".
- **Temas:** `energia/instalacion-y-protecciones`, `energia/trifasica-y-factor-de-potencia`, `electronica/ohm-y-kirchhoff`.
- **Materias (salen de los temas):** 3634.
- **Materiales:** enchufe medidor comercial certificado; planilla; tu última factura.
- **Pasos:**
  1. Listar los aparatos y estimar antes de medir.
  2. Medir potencia, factor de potencia y energía de diez aparatos de enchufe.
  3. Dejar la heladera 24 horas.
  4. Medir los que están en espera.
  5. Pasar todo a kWh y pesos por mes.
  6. Comparar el total con la factura.
  7. Mirar el tablero desde afuera y anotar qué dice cada llave.
  8. Apretar el botón de prueba del diferencial.
- **Está listo cuando:** explicás al menos el 70 % de tu factura y encontraste un gasto que no conocías.
- **Seguridad:** el medidor se enchufa y listo: no se abre nada, ni enchufes ni tablero; respetar su corriente máxima; avisar antes de probar el diferencial, porque corta la luz; si no salta, llamar a un matriculado.
- **Cómo seguir:** repetir en verano y en invierno; calcular en cuánto se paga un aparato nuevo.
- **Fuentes candidatas:** ENRE, consejos de seguridad en el hogar; manual del medidor.

### Un generador que prende LED a mano

`generador-a-mano` · mediano · `hardware` · alimentación `pilas` · 8 a 12 h · USD 15 a 30 · `intermedio`

- **Para qué sirve:** Tener en la mano la ley que alumbra al planeta: movés un imán y se hace la luz.
- **Temas:** `matematica-fisica/campos-electromagneticos`, `energia/como-se-genera`, `energia/transformadores-motores-generadores`, `electronica/diodos-y-fuentes`.
- **Materias (salen de los temas):** 3634.
- **Materiales:** alambre esmaltado fino (100 m); 4 a 8 imanes de neodimio; eje y soporte de madera; LED; diodos Schottky y un capacitor; multímetro a pilas.
- **Pasos:**
  1. Bobinar unas 400 vueltas y medir su resistencia.
  2. Pasar un imán y ver el signo de la tensión.
  3. Poner dos LED en antiparalelo y verlos alternar.
  4. Montar los imanes en un rotor alternando polos.
  5. Medir tensión contra velocidad de giro.
  6. Agregar puente y capacitor.
  7. Comparar vacío contra carga y sentir el freno.
  8. Estimar los watts que hacés con la mano.
- **Está listo cuando:** girando a mano los LED prenden, y tenés un gráfico de tensión contra velocidad.
- **Seguridad:** imanes lejos de chicos y de marcapasos: tragarlos es una urgencia médica; gafas y dedos lejos del rotor; mantener la salida por debajo de 12 V; nunca conectarlo a la red de la casa.
- **Cómo seguir:** mover el rotor con agua o viento; tres bobinas a 120 grados y ver la trifásica.
- **Fuentes candidatas:** OpenStax *University Physics* vol. 2, cap. 13; MIT OCW 8.02.

### Cuánto da el sol en tu ventana

`cargador-solar` · mediano · `hardware` · alimentación `usb` · 8 a 12 h · USD 25 a 50 · `intermedio`

- **Para qué sirve:** Cargar el celular con sol y saber, con números, si alcanza para algo más.
- **Temas:** `energia/solar-y-eolica`, `energia/almacenamiento-de-energia`, `electronica/ohm-y-kirchhoff`.
- **Materias (salen de los temas):** 3634.
- **Materiales:** panel solar chico de 6 V; panel con salida USB regulada de 5 V; power bank comercial certificado; medidor USB; resistencias de potencia; multímetro.
- **Pasos:**
  1. Medir en el panel de 6 V tensión en vacío y corriente en corto a distintas horas.
  2. Levantar la curva I-V con resistencias y ubicar el punto de máxima potencia.
  3. Probar ángulo, nubes, vidrio y sombra parcial.
  4. Cargar el power bank con el panel USB un día entero midiendo Wh.
  5. Medir cuántos Wh devuelve.
  6. Calcular el factor de planta de tu ventana.
  7. Estimar cuántos paneles harían falta para tu heladera.
- **Está listo cuando:** decís cuántos Wh por día te da el panel y qué parte se pierde en el camino.
- **Seguridad:** power bank cerrado y a la sombra, sin celdas de litio sueltas; las resistencias calientan; no colgar nada de balcones.
- **Cómo seguir:** registrar un mes; comparar con un atlas solar.
- **Fuentes candidatas:** *PVEducation*, curva I-V; Banco Mundial, *Global Solar Atlas*.

### El tablero de la red argentina

`tablero-red-argentina` · grande · `datos` · 30 a 45 h · USD 0 a 10 · `avanzado`

- **Para qué sirve:** Mirar el país latir: qué central prende, cuándo es el pico y qué pasa si se cae una línea.
- **Temas:** `energia/red-electrica-argentina`, `energia/frecuencia-y-apagones`, `energia/como-se-genera`, `energia/solar-y-eolica`, `analisis-datos/elegir-el-grafico`, `servidores/scripting`.
- **Materias (salen de los temas):** 3634, 1325, 3670, 3654.
- **Materiales:** datos públicos de CAMMESA y de la Secretaría de Energía; Python; una página estática.
- **Pasos:**
  1. Elegir cinco preguntas y sus fuentes.
  2. Bajar los datos una vez por día y guardarlos.
  3. Graficar la curva diaria por tecnología.
  4. Calcular factor de planta y emisiones estimadas, con el método a la vista.
  5. Programar un modelo simple de frecuencia: cae una central y responde la reserva.
  6. Comparar su forma con la del evento de 2019 según el informe oficial.
  7. Rotular qué es dato y qué es modelo.
  8. Publicar.
- **Está listo cuando:** alguien que no es del tema lo abre y te dice a qué hora fue el pico y con qué se cubrió.
- **Seguridad:** rotular la simulación como simulación; citar fuente y fecha en cada gráfico.
- **Cómo seguir:** comparar un día de enero con uno de julio; sumar el pronóstico de `clima-y-demanda`.
- **Fuentes candidatas:** CAMMESA, informes públicos; Secretaría de Energía, datos abiertos; Kundur, *Power System Stability and Control*.

## informatica

### Un mensaje escondido en una foto

`mensaje-escondido` · chico · `software` · 2 a 4 h · sin costo · `basico`

- **Para qué sirve:** Entender los bits con un truco: la foto se ve igual y lleva una carta adentro.
- **Temas:** `informatica/sistemas-de-numeracion`, `cultura-general/shannon`, `redes-seguridad/criptografia`.
- **Materias (salen de los temas):** 3638, 3625*, 3662, 3650.
- **Materiales:** Python con Pillow; una foto tuya en PNG.
- **Pasos:**
  1. Pasar el texto a bytes en UTF-8.
  2. Calcular cuánto entra en el bit menos significativo.
  3. Escribir los bits en los píxeles.
  4. Leerlos de vuelta.
  5. Restar las dos imágenes y amplificar la diferencia.
  6. Guardar como JPEG y ver cómo se destruye.
  7. Cifrar antes de esconder, con una librería.
- **Está listo cuando:** otra persona recupera el mensaje con tu programa, incluidas las tildes y un emoji.
- **Seguridad:** esconder no es cifrar; usarlo con fotos propias.
- **Cómo seguir:** detectar si una foto trae algo escondido.
- **Fuentes candidatas:** RFC 3629; especificación PNG del W3C.

### Descubrir la caché de tu PC con un programa

`medir-la-cache` · mediano · `software` · 8 a 12 h · sin costo · `intermedio`

- **Para qué sirve:** Ver con un gráfico por qué el mismo código puede tardar diez veces más.
- **Temas:** `informatica/memoria-y-cache`, `informatica/cpu-y-assembler`, `informatica/complejidad-algoritmica`, `informatica/estructuras-de-datos`.
- **Materias (salen de los temas):** 3638, 3649, 3662, 3640*.
- **Materiales:** compilador de C; Python para graficar.
- **Pasos:**
  1. Recorrer en orden al azar arreglos de 1 KB a 256 MB y medir ns por acceso.
  2. Graficar en escala logarítmica.
  3. Marcar los escalones y compararlos con `lscpu`.
  4. Sumar una matriz por filas y por columnas.
  5. Mirar el assembler de los dos bucles.
  6. Comparar lista enlazada contra arreglo.
  7. Repetir 20 veces y mostrar la dispersión.
- **Está listo cuando:** tu gráfico muestra al menos dos escalones cerca de los tamaños que informa el sistema.
- **Seguridad:** sin riesgos propios.
- **Cómo seguir:** multiplicación de matrices por bloques.
- **Fuentes candidatas:** Bryant y O'Hallaron, *Computer Systems: A Programmer's Perspective*, cap. 6.

### El juego de la vida, en paralelo

`vida-en-paralelo` · mediano · `simulacion` · 10 a 14 h · sin costo · `avanzado`

- **Para qué sirve:** Un autómata hipnótico que además te enseña a repartir trabajo sin que los hilos se pisen.
- **Temas:** `informatica/planificacion-y-concurrencia`, `informatica/memoria-y-cache`, `informatica/automatas-y-gramaticas`, `informatica/paradigmas-de-programacion`.
- **Materias (salen de los temas):** 3649, 3658, 3638, 3621, 3657*, 3646*.
- **Materiales:** un lenguaje con hilos que corran en paralelo (C, Go, Rust o Java).
- **Pasos:**
  1. Escribir la versión de un hilo con pruebas.
  2. Dibujarla en pantalla.
  3. Partir la grilla en franjas.
  4. Coordinar cada generación con una barrera.
  5. Provocar una carrera a propósito y verla.
  6. Medir con 1, 2, 4 y 8 hilos.
  7. Comparar con la ley de Amdahl.
  8. Explicar por qué dejó de mejorar.
- **Está listo cuando:** da el mismo resultado que la versión de un hilo tras 1000 generaciones y tenés el gráfico de aceleración.
- **Seguridad:** sin riesgos propios.
- **Cómo seguir:** mundo que se envuelve; versión en GPU.
- **Fuentes candidatas:** Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, cap. 26 a 31; Gardner, *Scientific American*, octubre de 1970.

### Tu propio lenguaje de programación

`tu-propio-lenguaje` · grande · `software` · 45 a 70 h · sin costo · `avanzado`

- **Para qué sirve:** Dejar de ver al compilador como magia. Y poder decir "este lenguaje lo hice yo".
- **Temas:** `informatica/automatas-y-gramaticas`, `informatica/compiladores`, `informatica/paradigmas-de-programacion`, `informatica/estructuras-de-datos`, `software-gestion/pruebas-y-calidad`.
- **Materias (salen de los temas):** 3621, 3657*, 3663*, 3646*, 3640*, 3667, 3626*.
- **Materiales:** un lenguaje que manejes bien.
- **Pasos:**
  1. Inventar la sintaxis con cinco programas de ejemplo.
  2. Escribir la gramática.
  3. Hacer el analizador léxico con pruebas.
  4. Hacer el sintáctico y dibujar el árbol.
  5. Evaluar expresiones.
  6. Sumar variables, condiciones y bucles.
  7. Sumar funciones y recursión.
  8. Dar errores con línea y sugerencia.
  9. Escribir un juego en tu lenguaje.
- **Está listo cuando:** otra persona escribe un programa de 20 líneas en tu lenguaje leyendo una sola página.
- **Seguridad:** no ejecutar programas ajenos con acceso a tus archivos.
- **Cómo seguir:** compilar a bytecode; correrlo en el navegador.
- **Fuentes candidatas:** Nystrom, *Crafting Interpreters*; Aho y otros, *Compilers*, cap. 2 a 4.

## redes-seguridad

### Radiografía de tu propia conexión

`radiografia-de-tu-red` · chico · `datos` · 3 a 4 h · sin costo · `basico`

- **Para qué sirve:** Ver qué pasa entre que apretás Enter y aparece la página, y quién más se entera.
- **Temas:** `redes-seguridad/tcp-ip`, `redes-seguridad/dns-y-dhcp`, `redes-seguridad/http-y-tls`.
- **Materias (salen de los temas):** 3643, 3650.
- **Materiales:** tu PC; Wireshark; un navegador.
- **Pasos:**
  1. Capturar solo el tráfico de tu equipo.
  2. Vaciar la caché de DNS y abrir un sitio.
  3. Encontrar la consulta DNS, si no va cifrada.
  4. Encontrar el saludo TCP y medir su tiempo.
  5. Encontrar el saludo TLS y ver qué se lee.
  6. Repetir con el sitio ya visitado.
  7. Dibujar la línea de tiempo con milisegundos.
- **Está listo cuando:** un dibujo de una página que explica una carga completa, con tus tiempos.
- **Seguridad:** capturar solo tu tráfico, en tu red; no compartir la captura: puede tener datos tuyos.
- **Cómo seguir:** comparar HTTP/2 con HTTP/3; medir con y sin DNS cifrado.
- **Fuentes candidatas:** *Wireshark User's Guide*; RFC 9293 y RFC 8446.

### El pendrive misterioso

`el-pendrive-misterioso` · mediano · `software` · 8 a 10 h · USD 0 a 5 · `intermedio`

- **Para qué sirve:** Investigar como un perito un caso que armás vos, y aprender qué queda cuando creés que borraste.
- **Temas:** `redes-seguridad/forensia-digital`, `redes-seguridad/criptografia`, `informatica/sistemas-de-numeracion`, `servidores/linux-procesos-systemd-logs`.
- **Materias (salen de los temas):** 3666, 3662, 3650, 3638, 3625*, 3649, 3654.
- **Materiales:** un pendrive viejo tuyo, ya vacío; una máquina virtual Linux; Sleuth Kit y Autopsy.
- **Pasos:**
  1. Pedirle a alguien que copie, renombre y borre archivos inocentes.
  2. Escribir la planilla de custodia.
  3. Sacar una imagen bit a bit y su hash.
  4. Montar la copia en solo lectura.
  5. Armar la línea de tiempo.
  6. Recuperar un borrado.
  7. Encontrar un archivo con la extensión cambiada.
  8. Escribir un informe de dos páginas.
  9. Comparar con lo que de verdad pasó.
- **Está listo cuando:** otra persona repite tus pasos sobre la misma imagen y llega a lo mismo.
- **Seguridad:** solo dispositivos tuyos; verificar tres veces origen y destino antes de copiar la imagen: invertirlos borra todo.
- **Cómo seguir:** repetir con un SSD viejo y explicar la diferencia.
- **Fuentes candidatas:** NIST SP 800-86; documentación de The Sleuth Kit.

### Una bóveda para tus notas

`boveda-de-notas` · mediano · `software` · 12 a 16 h · sin costo · `avanzado`

- **Para qué sirve:** Guardar notas con cifrado serio y entender qué te protege y qué no.
- **Temas:** `redes-seguridad/criptografia`, `redes-seguridad/amenazas-y-riesgo`, `software-gestion/pruebas-y-calidad`.
- **Materias (salen de los temas):** 3662, 3650, 3655, 3667, 3626*.
- **Materiales:** Python con la librería `cryptography`.
- **Pasos:**
  1. Escribir contra quién te protegés y contra quién no.
  2. Derivar la clave con Argon2id y sal.
  3. Cifrar cada nota con AES-GCM y un nonce nuevo.
  4. Detectar si alguien tocó un byte.
  5. Cambiar la contraseña sin perder nada.
  6. Escribir pruebas, incluidas las de manipulación.
  7. Pedirle a alguien que la revise con tu lista de amenazas.
- **Está listo cuando:** cambiás un byte del archivo a mano y el programa se niega a abrirlo con un mensaje claro.
- **Seguridad:** usar librerías conocidas y nunca un algoritmo propio; es para aprender: lo importante va en un gestor auditado.
- **Cómo seguir:** partir la clave en dos partes.
- **Fuentes candidatas:** RFC 9106 (Argon2); NIST SP 800-38D (GCM); documentación de `cryptography`.

### La red de una oficina, entera, en tu PC

`red-de-oficina-en-laboratorio` · grande · `simulacion` · 35 a 50 h · sin costo · `avanzado`

- **Para qué sirve:** Diseñar, montar y defender una red completa sin comprar un solo switch.
- **Temas:** `redes-seguridad/subredes-vlan-y-ruteo`, `redes-seguridad/dns-y-dhcp`, `redes-seguridad/tcp-ip`, `redes-seguridad/amenazas-y-riesgo`, `redes-seguridad/forensia-digital`, `servidores/virtualizacion-y-nube`, `soporte/soporte-remoto-seguro`.
- **Materias (salen de los temas):** 3643, 3650, 3655, 3666, 3654.
- **Materiales:** PC con 16 GB de RAM; GNS3, containerlab o máquinas virtuales; un cortafuegos libre.
- **Pasos:**
  1. Relevar una oficina inventada de 40 puestos.
  2. Hacer el plan de direcciones.
  3. Separar administración, invitados y servidores en VLAN.
  4. Configurar ruteo, DHCP y DNS.
  5. Escribir reglas de cortafuegos que nieguen por defecto.
  6. Agregar una VPN para soporte.
  7. Centralizar los registros.
  8. Marcar una máquina propia como comprometida, aislarla y juntar evidencia.
  9. Reconstruir el incidente y documentar para quien venga después.
- **Está listo cuando:** desde "invitados" no se llega a "servidores", soporte entra solo por VPN y el incidente quedó contado con hora y evidencia.
- **Seguridad:** red aislada, sin puente a la de tu casa ni a terceros; sin malware real ni pruebas sobre equipos ajenos.
- **Cómo seguir:** alta disponibilidad del cortafuegos; IPv6 en toda la red.
- **Fuentes candidatas:** NIST SP 800-41 Rev. 1 (cortafuegos); Peterson y Davie, *Computer Networks: A Systems Approach*.

## ia

### El árbol que adivina

`el-arbol-que-adivina` · chico · `software` · 2 a 4 h · sin costo · `basico`

- **Para qué sirve:** Un clasificador que podés leer e imprimir: ideal para mostrarle a alguien qué es "aprender".
- **Temas:** `ia/arboles-y-ensambles`, `ia/aprender-de-datos`, `ia/evaluacion-y-sobreajuste`.
- **Materias (salen de los temas):** 3670, 3664.
- **Materiales:** Python con scikit-learn; el conjunto de pingüinos de Palmer.
- **Pasos:**
  1. Separar un conjunto de prueba.
  2. Proponer tu propia regla a ojo y medirla.
  3. Entrenar un árbol de profundidad 2.
  4. Calcular a mano la ganancia de la primera pregunta.
  5. Subir la profundidad y graficar entrenamiento contra prueba.
  6. Comparar con un bosque.
  7. Imprimir el árbol y jugarlo con alguien.
- **Está listo cuando:** una persona usa el árbol impreso y clasifica bien 8 de 10 pingüinos.
- **Seguridad:** sin riesgos propios.
- **Cómo seguir:** armar tu propio conjunto con hojas de árboles de la cuadra.
- **Fuentes candidatas:** James y otros, *An Introduction to Statistical Learning*, cap. 8; documentación de scikit-learn.

### Horarios que evolucionan solos

`horarios-que-evolucionan` · mediano · `software` · 10 a 14 h · sin costo · `intermedio`

- **Para qué sirve:** Armar tu semana de cursada, trabajo y gimnasio, o los turnos de un equipo, sin pelearte con una planilla.
- **Temas:** `ia/busqueda-y-geneticos`, `probabilidad-estadistica/combinatoria`, `matematica-fisica/optimizacion`, `informatica/complejidad-algoritmica`, `matematica-fisica/logica-e-induccion`.
- **Materias (salen de los temas):** 3664, 3621, 3651, 3639, 3662, 3640*.
- **Materiales:** Python.
- **Pasos:**
  1. Escribir las restricciones duras como proposiciones lógicas, y aparte las preferencias.
  2. Calcular cuántas combinaciones hay.
  3. Definir la función de aptitud.
  4. Hacer una solución voraz como base.
  5. Programar selección, cruza y mutación.
  6. Graficar la aptitud por generación.
  7. Correr 20 semillas y comparar.
  8. Probar contra un resolvedor exacto en un caso chico.
  9. Usar el resultado una semana.
- **Está listo cuando:** cumple todas las restricciones duras, se compara honestamente con la versión voraz y lo usaste de verdad.
- **Seguridad:** si son turnos de otras personas, que los revisen antes de aplicarlos.
- **Cómo seguir:** agregar equidad entre personas.
- **Fuentes candidatas:** MIT OCW 6.034; Russell y Norvig, *Artificial Intelligence: A Modern Approach*, cap. 4.

### Una red neuronal escrita desde cero

`red-neuronal-desde-cero` · mediano · `software` · 12 a 18 h · sin costo · `avanzado`

- **Para qué sirve:** Que nadie te venda humo: vas a saber qué hay adentro porque lo escribiste.
- **Temas:** `ia/redes-neuronales`, `matematica-fisica/derivadas-y-gradiente`, `matematica-fisica/vectores-y-matrices`, `ia/evaluacion-y-sobreajuste`.
- **Materias (salen de los temas):** 3664, 3622, 3639, 3627, 3645, 3670.
- **Materiales:** Python con NumPy; los dígitos manuscritos de scikit-learn o MNIST.
- **Pasos:**
  1. Resolver XOR con pesos puestos a mano.
  2. Programar la pasada hacia adelante.
  3. Programar la retropropagación.
  4. Verificarla con diferencias finitas.
  5. Entrenar con dígitos.
  6. Graficar pérdida de entrenamiento y validación.
  7. Comparar contra una regresión logística.
  8. Dibujar tus propios números y probarlos.
  9. Mirar los errores.
- **Está listo cuando:** supera a la regresión logística en prueba y el gradiente coincide con el numérico (error relativo menor a 0,00001).
- **Seguridad:** sin riesgos propios.
- **Cómo seguir:** una capa convolucional; la misma red en una librería, para comparar.
- **Fuentes candidatas:** Goodfellow, Bengio y Courville, *Deep Learning*, cap. 6; Rumelhart y otros, 1986, DOI 10.1038/323533a0.

### Un asistente que solo contesta con tus apuntes

`asistente-de-tus-apuntes` · grande · `software` · 35 a 50 h · USD 0 a 20 · `avanzado`

- **Para qué sirve:** Preguntarle a tu propia carpeta y que te diga de qué página lo sacó, o que no sabe.
- **Temas:** `ia/modelos-de-lenguaje`, `ia/redes-neuronales`, `ia/evaluacion-y-sobreajuste`, `arquitecturas/apis`, `informatica/estructuras-de-datos`.
- **Materias (salen de los temas):** 3668, 3664, 3670, 3660, 3640*.
- **Materiales:** PC con 16 GB de RAM; un modelo abierto que corra local; tus apuntes en texto.
- **Pasos:**
  1. Juntar 50 preguntas con su respuesta y su página antes de programar.
  2. Partir los apuntes en fragmentos.
  3. Buscar primero por palabras.
  4. Agregar búsqueda por vectores y comparar.
  5. Armar la respuesta con citas.
  6. Pedirle que diga "no está en los apuntes".
  7. Medir aciertos, citas correctas e inventos.
  8. Meter un apunte con una instrucción tramposa y ver qué hace.
  9. Ajustar y volver a medir.
- **Está listo cuando:** tenés una tabla con aciertos, citas correctas e inventos en tus 50 preguntas, y la última versión le gana a la primera.
- **Seguridad:** todo local: tus apuntes no salen; no usarlo como fuente final.
- **Cómo seguir:** generar preguntas de repaso y revisarlas a mano.
- **Fuentes candidatas:** Lewis y otros, RAG, NeurIPS 2020; Jurafsky y Martin, capítulo de recuperación de información.

## software-gestion

### La vaquita: dividir gastos sin pelear

`la-vaquita` · chico · `software` · 3 a 5 h · sin costo · `basico`

- **Para qué sirve:** Resolver quién le debe a quién después del asado, con pruebas que cubran los casos feos.
- **Temas:** `software-gestion/pruebas-y-calidad`, `software-gestion/git-e-integracion-continua`, `informatica/sistemas-de-numeracion`.
- **Materias (salen de los temas):** 3667, 3626*, 3665, 3638, 3625*.
- **Materiales:** un lenguaje que manejes; Git.
- **Pasos:**
  1. Escribir cinco ejemplos en papel, con centavos que no dividen justo.
  2. Pasar el primero a una prueba que falle.
  3. Programar lo mínimo.
  4. Repetir con cada ejemplo.
  5. Guardar la plata en centavos enteros.
  6. Reducir la cantidad de transferencias.
  7. Dejar un commit por paso.
  8. Usarlo en una juntada.
- **Está listo cuando:** los saldos suman cero en mil casos generados al azar y tus amigos aceptaron el resultado.
- **Seguridad:** sin riesgos propios.
- **Cómo seguir:** hacerlo una página que se comparta por link.
- **Fuentes candidatas:** ISTQB, *Foundation Level Syllabus* v4.0; Chacon y Straub, *Pro Git*.

### Tu página, publicada sola en cada cambio

`pagina-que-se-publica-sola` · mediano · `software` · 8 a 12 h · USD 0 a 15 · `basico`

- **Para qué sirve:** Tener un lugar propio donde mostrar estos proyectos, y no volver a publicar a mano.
- **Temas:** `software-gestion/git-e-integracion-continua`, `software-gestion/requisitos`, `software-gestion/pruebas-y-calidad`.
- **Materias (salen de los temas):** 3665, 3630*, 3647*, 3667, 3626*.
- **Materiales:** cuenta de GitHub o similar; un generador de sitios estáticos; dominio (opcional).
- **Pasos:**
  1. Escribir para quién es y qué tiene que poder hacer en 30 segundos.
  2. Armar tres páginas.
  3. Revisar accesibilidad y celular.
  4. Agregar una prueba de links rotos.
  5. Configurar construir, probar y publicar en cada cambio.
  6. Romper algo a propósito y ver que no se publica.
  7. Practicar volver a la versión anterior.
  8. Pedirle a dos personas que la usen y anotar dónde se traban.
- **Está listo cuando:** un cambio de texto llega solo al sitio y uno roto no llega.
- **Seguridad:** ninguna clave en el repositorio; no publicar teléfono ni domicilio.
- **Cómo seguir:** sumar una ficha por cada proyecto terminado.
- **Fuentes candidatas:** documentación de GitHub Actions y Pages; W3C, WCAG 2.2.

### Un sistema para alguien de verdad

`app-para-alguien-real` · grande · `software` · 60 a 90 h · USD 0 a 40 · `avanzado`

- **Para qué sirve:** Que un club, un comercio o tu familia use algo tuyo todas las semanas. Es lo más parecido a trabajar.
- **Temas:** `software-gestion/requisitos`, `software-gestion/diseno-y-patrones`, `software-gestion/gestion-de-proyectos`, `software-gestion/plata-normas-y-leyes`, `analisis-datos/modelo-relacional`, `software-gestion/pruebas-y-calidad`.
- **Materias (salen de los temas):** 3630*, 3647*, 3648, 3642*, 3632, 3661*, 3659*, 3655, 3644*, 3636, 3667, 3626*.
- **Materiales:** alguien con un problema concreto (turnos, cuotas, stock); tu lenguaje; alojamiento barato.
- **Pasos:**
  1. Mirar cómo lo hacen hoy, sin proponer nada.
  2. Escribir el problema en una página y que te la aprueben.
  3. Elegir lo mínimo que sirva, estimar con rango y anotar el tiempo real.
  4. Construir y mostrar cada semana.
  5. Acordar qué datos personales se guardan, para qué y hasta cuándo.
  6. Poner backup y una forma de llevarse los datos.
  7. Ponerlo en uso.
  8. Medir un mes.
  9. Cerrar por escrito quién lo mantiene.
- **Está listo cuando:** un mes después lo siguen usando sin que vos lo recuerdes.
- **Seguridad:** datos personales mínimos y protegidos; no manejar tarjetas; consultar a un profesional por lo legal.
- **Cómo seguir:** escribir qué estimaste mal y por qué; ofrecerlo a un segundo usuario.
- **Fuentes candidatas:** Sommerville, *Software Engineering*, cap. 4; InfoLEG, ley 25.326, texto vigente.

## cultura-general

### El sistema solar y la historia, a escala en tu cuadra

`escala-en-tu-cuadra` · chico · `datos` · 2 a 4 h · USD 0 a 5 · `basico`

- **Para qué sirve:** Sentir con los pies lo que un número con muchos ceros no transmite. Con chicos sale redondo.
- **Temas:** `cultura-general/ordenes-de-magnitud`, `cultura-general/historia-de-la-computacion`, `cultura-general/historia-de-internet`.
- **Materias (salen de los temas):** ninguna.
- **Materiales:** tiza o cinta; cinta métrica o mapa del celular; papeles.
- **Pasos:**
  1. Elegir la escala con una pelota como Sol.
  2. Calcular tamaño y distancia de cada planeta.
  3. Marcarlos y ver dónde se te termina la cuadra.
  4. Ubicar en el mapa la estrella más cercana.
  5. Hacer otra tira con la historia de la computación: un metro por década.
  6. Ponerle diez hechos con fuente.
  7. Pedir que adivinen antes de mostrar.
- **Está listo cuando:** alguien adivinó mal por más de diez veces y ahora puede explicarte por qué.
- **Seguridad:** en la vereda, no en la calle.
- **Cómo seguir:** la misma tira para tiempos de computadora.
- **Fuentes candidatas:** NASA, *Planetary Fact Sheet*; Ceruzzi, *A History of Modern Computing*.

### Autopsia de una falla famosa

`autopsia-de-una-falla` · mediano · `software` · 8 a 12 h · sin costo · `intermedio`

- **Para qué sirve:** Reproducir en tu máquina el tipo de error que tiró un cohete y salir con una lista para no repetirlo.
- **Temas:** `cultura-general/fallas-famosas`, `informatica/sistemas-de-numeracion`, `software-gestion/pruebas-y-calidad`, `soporte/comunicacion-kb-postmortem`.
- **Materias (salen de los temas):** 3638, 3625*, 3667, 3626*, 1321, 3650.
- **Materiales:** un lenguaje con enteros de 16 bits; el informe oficial de la falla.
- **Pasos:**
  1. Elegir Ariane 5 o Patriot y leer el informe original.
  2. Reproducir la conversión o el 0,1 truncado.
  3. Graficar cómo crece el error.
  4. Escribir la prueba que lo hubiera detectado.
  5. Separar qué fue código, qué fue proceso y qué fue decisión.
  6. Escribir el post-mortem de dos páginas sin culpables.
  7. Sacar cinco preguntas para tus proyectos.
  8. Contárselo a alguien en cinco minutos.
- **Está listo cuando:** tu programa reproduce el número del informe (en Patriot, unos 0,34 s tras 100 horas) o el desborde de Ariane.
- **Seguridad:** hubo víctimas en Patriot: contarlo con respeto.
- **Cómo seguir:** comparar con un incidente de tu trabajo, sin datos reservados.
- **Fuentes candidatas:** GAO/IMTEC-92-26; *Ariane 5 Flight 501 Failure: Report by the Inquiry Board*.

### Seguir un satélite desde el patio

`seguir-un-satelite` · mediano · `datos` · 6 a 10 h · USD 0 a 10 · `intermedio`

- **Para qué sirve:** Salir al patio, mirar el reloj, señalar un punto del cielo y que aparezca la Estación Espacial.
- **Temas:** `cultura-general/radio-satelites-y-gps`, `cultura-general/ciencia-argentina`, `matematica-fisica/mecanica`, `cultura-general/ordenes-de-magnitud`.
- **Materias (salen de los temas):** 3628.
- **Materiales:** celular; datos orbitales públicos de CelesTrak; Python con Skyfield; cielo despejado.
- **Pasos:**
  1. Calcular con Newton el período de una órbita de 420 km.
  2. Bajar los datos orbitales de la Estación y de un satélite argentino.
  3. Calcular los próximos pasos visibles sobre tu casa.
  4. Salir a verlos y cronometrar.
  5. Mirar en el celular qué satélites de posición recibe.
  6. Medir la dispersión de tu ubicación quieto media hora.
  7. Explicar por qué baila.
  8. Dibujar las tres alturas a escala.
- **Está listo cuando:** viste pasar la Estación a menos de un minuto de la hora que calculaste.
- **Seguridad:** no mirar cerca del Sol con óptica; solo escuchar: transmitir puede exigir licencia.
- **Cómo seguir:** escuchar radio por un receptor web público.
- **Fuentes candidatas:** OpenStax *University Physics* vol. 1, cap. 13; documentación de Skyfield y de CelesTrak; GPS.gov.

### Un museo interactivo de ideas que cambiaron todo

`museo-interactivo` · grande · `software` · 40 a 60 h · USD 0 a 15 · `avanzado`

- **Para qué sirve:** Un sitio para mandarle a cualquiera que pregunte "¿y esto cómo funciona?", con piezas que se tocan.
- **Temas:** `cultura-general/turing`, `cultura-general/shannon`, `cultura-general/del-transistor-al-chip`, `cultura-general/historia-de-internet`, `cultura-general/matematica-que-cambio-el-mundo`, `cultura-general/ciencia-argentina`, `cultura-general/historia-de-la-computacion`.
- **Materias (salen de los temas):** 3662.
- **Materiales:** HTML, CSS y JavaScript; hospedaje estático.
- **Pasos:**
  1. Elegir cinco salas y una pregunta por sala.
  2. Hacer la de Turing: una máquina que se edita y corre.
  3. Hacer la de Shannon: mandar un dibujo con ruido y corregirlo.
  4. Hacer la del chip: un sumador donde se ven prender los transistores.
  5. Hacer la de Internet: paquetes que buscan camino.
  6. Hacer la argentina, con archivo y fuentes.
  7. Poner la fuente de cada dato al lado.
  8. Probarlo con tres personas de edades distintas.
  9. Corregir y publicar.
- **Está listo cuando:** alguien de menos de 15 o de más de 60 recorrió dos salas solo y te contó algo que aprendió.
- **Seguridad:** usar imágenes con licencia libre y citarlas.
- **Cómo seguir:** una sala nueva por cuatrimestre.
- **Fuentes candidatas:** Turing, 1936, DOI 10.1112/plms/s2-42.1.230; Shannon, 1948, DOI 10.1002/j.1538-7305.1948.tb01338.x.

`*` = programa sin leer: la materia va solo por nombre.

## Tabla tema → proyectos

Comprobada por script: los 103 temas (24 de v1 y 79 nuevos) están en al menos un proyecto.

| Tema | Proyectos |
|---|---|
| `analisis-datos/elegir-el-grafico` | `tu-luz-en-graficos`, `mini-warehouse-abierto`, `tablero-red-argentina` |
| `analisis-datos/limpieza-y-eda` | `tu-luz-en-graficos`, `mini-warehouse-abierto` |
| `analisis-datos/regresion-y-causalidad` | `clima-y-demanda` |
| `analisis-datos/sql-analitico` | `mini-warehouse-abierto`, `mesa-profesional-simulada` |
| `analisis-datos/series-de-tiempo` | `tu-luz-en-graficos`, `clima-y-demanda`, `termometro-con-registro`, `estacion-meteorologica` |
| `analisis-datos/modelo-relacional` | `mini-warehouse-abierto`, `acortador-de-links`, `app-para-alguien-real` |
| `analisis-datos/warehouse-y-nosql` | `mini-warehouse-abierto` |
| `arquitecturas/escalabilidad-balanceo-cache` | `acortador-de-links` |
| `arquitecturas/monolito-y-microservicios` | `de-monolito-a-servicio` |
| `arquitecturas/resiliencia-y-cap` | `romper-a-proposito` |
| `arquitecturas/sincrono-vs-asincrono` | `romper-a-proposito`, `de-monolito-a-servicio` |
| `arquitecturas/apis` | `acortador-de-links`, `asistente-de-tus-apuntes` |
| `arquitecturas/datos-distribuidos` | `de-monolito-a-servicio` |
| `servidores/backups-rpo-rto` | `backup-probado`, `laboratorio-en-una-pc-vieja` |
| `servidores/contenedores-docker` | `laboratorio-en-una-pc-vieja` |
| `servidores/linux-procesos-systemd-logs` | `informe-diario-del-equipo`, `el-pendrive-misterioso` |
| `servidores/monitoreo-y-alertas` | `romper-a-proposito`, `informe-diario-del-equipo`, `laboratorio-en-una-pc-vieja` |
| `servidores/scripting` | `mini-warehouse-abierto`, `informe-diario-del-equipo`, `backup-probado`, `tablero-red-argentina` |
| `servidores/virtualizacion-y-nube` | `laboratorio-en-una-pc-vieja`, `red-de-oficina-en-laboratorio` |
| `matematica-fisica/derivadas-y-gradiente` | `motor-de-fisica`, `red-neuronal-desde-cero` |
| `matematica-fisica/grafos` | `rutas-de-tu-barrio` |
| `matematica-fisica/senales-frecuencia-ruido` | `analizador-de-sonido` |
| `matematica-fisica/vectores-y-matrices` | `motor-de-fisica`, `red-neuronal-desde-cero` |
| `matematica-fisica/logica-e-induccion` | `horarios-que-evolucionan` |
| `matematica-fisica/mecanica` | `gravedad-con-un-hilo`, `motor-de-fisica`, `seguir-un-satelite` |
| `matematica-fisica/integrales-y-edo` | `gravedad-con-un-hilo`, `motor-de-fisica` |
| `matematica-fisica/autovalores` | `motor-de-fisica` |
| `matematica-fisica/campos-electromagneticos` | `generador-a-mano` |
| `matematica-fisica/metodos-numericos` | `motor-de-fisica` |
| `matematica-fisica/optimizacion` | `rutas-de-tu-barrio`, `horarios-que-evolucionan` |
| `probabilidad-estadistica/bayes-falsos-positivos` | `filtro-de-spam-propio` |
| `probabilidad-estadistica/pruebas-de-hipotesis-ab` | `mate-a-ciegas`, `filtro-de-spam-propio` |
| `probabilidad-estadistica/tcl-e-intervalos` | `la-fila-del-super` |
| `probabilidad-estadistica/variables-y-distribuciones` | `mate-a-ciegas`, `la-fila-del-super` |
| `probabilidad-estadistica/combinatoria` | `mate-a-ciegas`, `horarios-que-evolucionan` |
| `probabilidad-estadistica/muestreo-anova-y-efecto` | `la-fila-del-super`, `filtro-de-spam-propio` |
| `probabilidad-estadistica/monte-carlo-markov-y-colas` | `la-fila-del-super` |
| `soporte/comunicacion-kb-postmortem` | `pendrive-de-rescate`, `mesa-de-ayuda-familiar`, `mesa-profesional-simulada`, `autopsia-de-una-falla` |
| `soporte/itil-incidente-problema-cambio` | `mesa-de-ayuda-familiar`, `mesa-profesional-simulada` |
| `soporte/prioridad-y-sla` | `mesa-de-ayuda-familiar`, `mesa-profesional-simulada` |
| `soporte/troubleshooting-metodico` | `pendrive-de-rescate`, `mesa-profesional-simulada` |
| `soporte/soporte-remoto-seguro` | `mesa-de-ayuda-familiar`, `red-de-oficina-en-laboratorio` |
| `soporte/activos-y-capacidad` | `mesa-de-ayuda-familiar`, `mesa-profesional-simulada` |
| `electronica/ohm-y-kirchhoff` | `linterna-con-atenuador`, `semaforo-con-peaton`, `probador-de-componentes`, `radiografia-electrica-de-tu-casa`, `cargador-solar` |
| `electronica/capacitores-rc-y-rl` | `linterna-con-atenuador`, `probador-de-componentes` |
| `electronica/alterna-y-rlc` | `analizador-de-sonido` |
| `electronica/diodos-y-fuentes` | `probador-de-componentes`, `estacion-meteorologica`, `generador-a-mano` |
| `electronica/transistores-como-llave` | `linterna-con-atenuador` |
| `electronica/amplificadores-operacionales` | `probador-de-componentes`, `analizador-de-sonido` |
| `electronica/logica-digital` | `semaforo-con-peaton` |
| `electronica/logica-secuencial` | `semaforo-con-peaton` |
| `electronica/adc-dac-y-pwm` | `linterna-con-atenuador`, `termometro-con-registro`, `analizador-de-sonido` |
| `electronica/microcontroladores-y-buses` | `semaforo-con-peaton`, `termometro-con-registro`, `estacion-meteorologica` |
| `electronica/sensores-e-iot` | `termometro-con-registro`, `estacion-meteorologica` |
| `electronica/del-esquema-a-la-placa` | `estacion-meteorologica` |
| `electronica/medir-y-diagnosticar` | `probador-de-componentes`, `estacion-meteorologica` |
| `energia/como-se-genera` | `generador-a-mano`, `tablero-red-argentina` |
| `energia/solar-y-eolica` | `cargador-solar`, `tablero-red-argentina` |
| `energia/transformadores-motores-generadores` | `generador-a-mano` |
| `energia/trifasica-y-factor-de-potencia` | `radiografia-electrica-de-tu-casa` |
| `energia/red-electrica-argentina` | `clima-y-demanda`, `tablero-red-argentina` |
| `energia/frecuencia-y-apagones` | `tablero-red-argentina` |
| `energia/almacenamiento-de-energia` | `cargador-solar` |
| `energia/instalacion-y-protecciones` | `radiografia-electrica-de-tu-casa` |
| `energia/energia-centro-de-datos` | `laboratorio-en-una-pc-vieja` |
| `informatica/sistemas-de-numeracion` | `termometro-con-registro`, `mensaje-escondido`, `el-pendrive-misterioso`, `la-vaquita`, `autopsia-de-una-falla` |
| `informatica/complejidad-algoritmica` | `rutas-de-tu-barrio`, `medir-la-cache`, `horarios-que-evolucionan` |
| `informatica/estructuras-de-datos` | `acortador-de-links`, `rutas-de-tu-barrio`, `medir-la-cache`, `tu-propio-lenguaje`, `asistente-de-tus-apuntes` |
| `informatica/cpu-y-assembler` | `medir-la-cache` |
| `informatica/memoria-y-cache` | `medir-la-cache`, `vida-en-paralelo` |
| `informatica/planificacion-y-concurrencia` | `vida-en-paralelo` |
| `informatica/paradigmas-de-programacion` | `vida-en-paralelo`, `tu-propio-lenguaje` |
| `informatica/automatas-y-gramaticas` | `vida-en-paralelo`, `tu-propio-lenguaje` |
| `informatica/compiladores` | `tu-propio-lenguaje` |
| `redes-seguridad/tcp-ip` | `radiografia-de-tu-red`, `red-de-oficina-en-laboratorio` |
| `redes-seguridad/subredes-vlan-y-ruteo` | `red-de-oficina-en-laboratorio` |
| `redes-seguridad/dns-y-dhcp` | `laboratorio-en-una-pc-vieja`, `radiografia-de-tu-red`, `red-de-oficina-en-laboratorio` |
| `redes-seguridad/http-y-tls` | `acortador-de-links`, `radiografia-de-tu-red` |
| `redes-seguridad/criptografia` | `backup-probado`, `mensaje-escondido`, `el-pendrive-misterioso`, `boveda-de-notas` |
| `redes-seguridad/amenazas-y-riesgo` | `boveda-de-notas`, `red-de-oficina-en-laboratorio` |
| `redes-seguridad/forensia-digital` | `el-pendrive-misterioso`, `red-de-oficina-en-laboratorio` |
| `ia/aprender-de-datos` | `clima-y-demanda`, `filtro-de-spam-propio`, `el-arbol-que-adivina` |
| `ia/evaluacion-y-sobreajuste` | `clima-y-demanda`, `filtro-de-spam-propio`, `el-arbol-que-adivina`, `red-neuronal-desde-cero`, `asistente-de-tus-apuntes` |
| `ia/arboles-y-ensambles` | `el-arbol-que-adivina` |
| `ia/busqueda-y-geneticos` | `horarios-que-evolucionan` |
| `ia/redes-neuronales` | `red-neuronal-desde-cero`, `asistente-de-tus-apuntes` |
| `ia/modelos-de-lenguaje` | `asistente-de-tus-apuntes` |
| `software-gestion/requisitos` | `pagina-que-se-publica-sola`, `app-para-alguien-real` |
| `software-gestion/diseno-y-patrones` | `app-para-alguien-real` |
| `software-gestion/pruebas-y-calidad` | `de-monolito-a-servicio`, `tu-propio-lenguaje`, `boveda-de-notas`, `la-vaquita`, `pagina-que-se-publica-sola`, `app-para-alguien-real`, `autopsia-de-una-falla` |
| `software-gestion/git-e-integracion-continua` | `de-monolito-a-servicio`, `la-vaquita`, `pagina-que-se-publica-sola` |
| `software-gestion/gestion-de-proyectos` | `app-para-alguien-real` |
| `software-gestion/plata-normas-y-leyes` | `app-para-alguien-real` |
| `cultura-general/historia-de-la-computacion` | `escala-en-tu-cuadra`, `museo-interactivo` |
| `cultura-general/del-transistor-al-chip` | `museo-interactivo` |
| `cultura-general/historia-de-internet` | `escala-en-tu-cuadra`, `museo-interactivo` |
| `cultura-general/turing` | `museo-interactivo` |
| `cultura-general/shannon` | `mensaje-escondido`, `museo-interactivo` |
| `cultura-general/matematica-que-cambio-el-mundo` | `analizador-de-sonido`, `museo-interactivo` |
| `cultura-general/fallas-famosas` | `autopsia-de-una-falla` |
| `cultura-general/ordenes-de-magnitud` | `gravedad-con-un-hilo`, `escala-en-tu-cuadra`, `seguir-un-satelite` |
| `cultura-general/radio-satelites-y-gps` | `seguir-un-satelite` |
| `cultura-general/ciencia-argentina` | `seguir-un-satelite`, `museo-interactivo` |
