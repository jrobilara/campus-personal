# FUENTES — Proyectos de arquitecturas y software-gestion

- Escritor: v2-proyectos-software · Fecha: 2026-12-25
- El código publicado se extrajo del YAML ya leído a una carpeta vacía, en el orden del texto, y se corrió con Python 3.12.3 en Linux, solo biblioteca estándar. Nada se probó en Windows ni en macOS.
- Las horas son estimación propia, sin cronometrar con un lector.

## romper-a-proposito

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Reintentar con demora creciente y repartida; cuidado con lo no idempotente | s-reintentos | azure-retry | Retry strategies, Idempotency | página abierta |
| 2 | Cerrado, abierto, semiabierto; contador por período en la versión de referencia | s-breaker | azure-breaker | Solution | página abierta |
| 3 | Backoff exponencial aleatorio y plazo | s-prueba-2 | sre-cascadas | Retries, Latency and Deadlines | WebFetch, frases literales |
| 4 | Latencia, errores, tráfico, saturación | s-medir-3, s-leer | sre-senales | cap. 6 | WebFetch |
| 5 | `timeout` por operación que bloquea; `TimeoutError` | s-ingenuo | py-urllib | urlopen | WebFetch, cita literal |
| 6 | `http.server` no es para producción | s-proveedor-2 | py-http | aviso del módulo | WebFetch, cita literal |

- Números de s-leer: salida de `medir.py` (varían en décimas entre corridas). La prueba falla con `umbral=1000` (corrido).
- Nygard, *Release It!* (candidata del plan) no se usó: no se abrió.
- Ronda de verificación: 1 frase sobre qué excepciones cuenta el breaker.

## acortador-de-links

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | OpenAPI describe APIs HTTP; vigente 3.2.0 | s-contrato | openapi | portada | WebFetch |
| 2 | Rechazar userinfo y entradas ambiguas; las redirecciones sirven para phishing | s-validar, seguridad | owasp-redir | validación y riesgo | WebFetch |
| 3 | Un solo escritor a la vez con WAL | s-crear | sqlite-wal | §2.2 | WebFetch, cita literal |
| 4 | `secrets.choice`, `compare_digest` | s-limite, s-post | secrets | módulo | WebFetch |
| 5 | 301 es cacheable por heurística; 302 no se declara así | s-get | rfc9110 | §15.4.2 y §15.4.3 | WebFetch del tramo, frase literal |
| 6 | La caché local es privada de cada instancia | s-cache | azure-cache | Problems and considerations | WebFetch |

- Números: corridas en una PC de 8 hilos con poca carga. Con la máquina ocupada todo empeoró varias veces y la diferencia se volvió ruidosa. El texto ya no publica tiempos.
- No probado: `HOST` con IP de red, QR, celular, Windows, PowerShell, nginx. El contrato OpenAPI lo escribe el lector: no hay archivo publicado.
- El plan pedía PostgreSQL/Redis/Docker como opciones: se hizo con SQLite y un diccionario.
- Ronda de verificación: se quitaron las conclusiones de rendimiento; el lector mide y decide. 57^7 y 10.000 links: 1 en 39.100.

## de-monolito-a-servicio

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Reemplazo gradual en vez de reescritura | s-avisos, s-ensayo-2 | fowler-strangler, newman | artículo; resumen de la charla | WebFetch |
| 2 | Outbox: aviso en la misma transacción; puede repetir | s-outbox, s-relevo | outbox | Solution | mismo artículo que usa el tema sincrono-vs-asincrono; no reabierto |
| 3 | Consumidor idempotente; reentrega sin confirmación | s-servicio, s-cola | idempotente, rabbit | Solution; Automatic Requeueing | citas del tema, no reabiertas |
| 4 | Empezar por un monolito | s-conclusion | fowler-first | artículo | cita del tema, no reabierto |
| 5 | pre-commit: salida distinta de 0 aborta; tiene que ser ejecutable | s-prueba | githooks | pre-commit y DESCRIPTION | WebFetch, cita literal |

- Números de s-conclusion: corridas de `ensayo.py` (CORTE 5 y 1 s, LENTO 0 y 0.3). El gancho se probó en un repositorio descartable: el commit roto se rechaza.
- No probado: caídas de una hora, RabbitMQ, Docker, Windows. Newman, *Monolith to Microservices* y Richardson cap. 3 (candidatos, libros pagos) no se abrieron.
- El plan pedía RabbitMQ/Kafka y PostgreSQL: se hizo una cola propia sobre SQLite.
- Ronda de verificación: `test_mudanza` pasa a vender por la cola; el experimento del monolito termina borrando los datos de prueba. Réplicas y quórum se mandan al tema datos-distribuidos (simulador de réplica y `quorum.py`).

## la-vaquita

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | 0,1 no se representa exacto en binario | s-ejemplos | py-float | tutorial | WebFetch, cita literal |
| 2 | `.gitignore` antes de empezar; commit por estado | s-git | progit | §2.2 | WebFetch |
| 3 | `subTest`, `python -m unittest` | s-prueba-plata | py-unittest | subtests y CLI | WebFetch |
| 4 | Probar propiedades con entradas al azar; semilla fija | s-mil | hypothesis, py-random | portada; Notes on Reproducibility | WebFetch (hypothesis); random: leído por el verificador |

- Contraejemplo de s-minimo (4 pagos contra 3) corrido. Salidas pegadas: corridas. Cada paso se corrió en orden: rojo donde el texto lo dice.
- No probado: Windows, y el uso en una juntada real.
- Ronda de verificación: la fila 4 cambia de fuente (ISTQB §4.2 no habla de casos al azar).

## pagina-que-se-publica-sola

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Flujo con upload-pages-artifact y deploy-pages; permisos, `needs`, `environment` | s-flujo | gh-flujo | ejemplo de la página (checkout@v6, upload v4, deploy v4) | WebFetch |
| 2 | Source: GitHub Actions; el sitio es público aunque el repositorio sea privado | s-publicar, s-antes | gh-fuente | pasos y aviso | WebFetch |
| 3 | Sin transacciones sensibles (contraseñas, tarjetas) | seguridad | gh-limites | Prohibited uses | WebFetch |
| 4 | Plan gratis: repositorio público | s-publicar | gh-fuente y "Creating a GitHub Pages site" | disponibilidad | WebFetch |
| 5 | Correo noreply y `git config user.email` | s-antes | gh-mail | página | WebFetch |
| 6 | `git revert` crea un commit que deshace | s-romper | progit-revert | §7.8 | WebFetch, cita literal |
| 7 | 1.1.1, 1.4.3, 1.4.10, 2.1.1, 2.4.2, 2.4.7 | s-accesible | wcag | criterios | WebFetch, primeras frases |

- Releases al 2026-12-25: checkout v7.0.1, configure-pages v6.0.0, upload-pages-artifact v5.0.1, deploy-pages v5.0.1. El ejemplo oficial sigue en mayores anteriores; se publicó el del ejemplo y se avisa.
- Probado: generador, revisión, 3 pruebas, vista local, push a un repositorio local descartable, clon limpio, commit roto y `revert`. **No probado:** nada en GitHub (flujo, Pages, dominio), Windows.
- El precio del dominio es una estimación sin relevar en un vendedor.
- Ronda de verificación: grupo de concurrencia por rama; aviso de Node 20 (changelog de GitHub del 2026-09-24: los ejecutores usan Node 24); autenticación (About authentication to GitHub: sin contraseña, token o SSH).

## app-para-alguien-real

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | No excesivos, destrucción, consentimiento, informar, seguridad, acceso y supresión | s-datos-personales | ley-25326 | arts. 4, 5, 6, 9, 14, 16 | WebFetch, frases literales |
| 2 | Registro de archivos que no son de uso exclusivamente personal | s-datos-personales | ley-25326 | art. 24 | WebFetch, resumen |
| 3 | Programas como obra protegida; relación de dependencia; licencia | s-acordar | ley-11723 | arts. 1, 4, 55 bis | cita del tema, no reabierta |
| 4 | Estimación de tres puntos | s-estimar | istqb | §5.1.4 | cita del tema, no reabierta |
| 5 | `Connection.backup`, parámetros en consultas | s-modelo, s-cuidar | py-sqlite | módulo | WebFetch |
| 6 | Ficha anti-CSRF y verificación de origen | s-pantalla | owasp-csrf | cheat sheet | WebFetch, citas literales |

- Probado: las 3 pruebas, reservar/ver/respaldar/restaurar/exportar/uso desde el código extraído; olvidar, anular y depurar en la corrida previa al extraerlo.
- **La pantalla no se publica:** la escribe el lector (no entraba en 15 pasos). Sommerville cap. 4 (candidata) no se abrió.
- El máximo de 40 USD es una estimación de alojamiento sin relevar en un proveedor.
- Ronda de verificación: arts. 5 y 6 releídos en el texto actualizado de argentina.gob.ar (normativa, ley 25.326), por fragmentos. InfoLEG respondió 403 a un pedido directo y no se insistió.

## Cobertura de temas

- arquitecturas 6/6 (datos-distribuidos solo por outbox, dos bases y entrega repetida: ni réplicas, ni quórum, ni particiones, ni Raft).
- software-gestion 6/6.
