# TODO — campus-personal

> ÚNICA fuente de pendientes. Sin fechas a mano: la edad la da git. Ítem = `- [ ] …` en la columna 0, con sus renglones de detalle con sangría. Si espera algo de afuera: `espera hasta: AAAA-MM-DD`. Lo que lleva 90 días sin tocarse baja solo a 🟢 (salvo 🔴 y `espera hasta:`). Los pendientes de un módulo van en su ficha, no acá.

## 🔴 Crítico

## 🟠 Importante

## 🟡 Cuando se pueda
- [ ] Vos: mirar la lista de temas y decir cuáles sobran o faltan
      Son 133. Están en la portada del campus, área por área.
- [ ] Vos: bajar los programas de las materias que no se pudieron leer
      La página de la universidad no deja que los lea un programa. Abrilos en tu navegador y guardá los PDF. La lista con los enlaces está en `docs/modulos/v2/diseno/PROGRAMAS-FALTANTES.md` (21 materias, más Inteligencia Artificial). Hoy esas materias están unidas a los temas solo por el nombre, y dos no tienen ningún tema (3624 y 3676).
- [ ] Vos: decir si el plan de Electrónica que mandaste es el vigente
      No trae el nombre de la universidad ni correlativas. Si hay uno más nuevo o con correlativas, mandalo.
- [ ] Vos: cuando hagas un proyecto, contar qué no salió como decía
      Ninguno de hardware se armó de verdad (ni placa, ni reductor, ni pila de limones, ni generador a mano). Las horas y los precios son estimados.
- [ ] Probar en una máquina real lo que solo se leyó
      Proyectos de servidores, redes y software: discos, pendrive de rescate, SSH, cortafuegos, Docker, Wireshark, GitHub Actions y un celular. El Verilog del Pong y el de lógica programable no se compilaron en una placa. Detalle en "no comprobé" de cada `docs/modulos/v2/verificacion/VALIDACION-*.md`.
- [ ] Revisar fuentes que no dejaron entrar o no se reabrieron
      Varias páginas respondieron error (InfoLEG, CISA y otras) y la segunda pasada se apoyó en la primera. Clima y demanda y "tu luz en gráficos" quedan con una sola fuente abierta.
- [ ] Cambiar OpenStax por otra fuente en lo publicado (te lo pregunto)
      Lo citan 27 temas y 9 proyectos. Sus páginas piden no usar el libro en inteligencia artificial generativa sin permiso, y el campus se hizo con ayuda de IA. Hay que buscar otra fuente abierta, leerla y volver a contrastar cada uno.
- [ ] Mirar el campus en un celular de verdad, con lector de pantalla, y en Firefox y Safari
      Los simuladores se miraron con capturas de tamaño celular y de PC, claro y oscuro, en Chromium.
- [ ] Probar la herramienta de análisis con un archivo tuyo de verdad, y en Firefox
      Se probó con archivos inventados y en Chromium.
- [ ] Revisar las pruebas inestables (`progreso.spec.ts`, reiniciar; `sim-maquina-estados.spec.ts`)

## 🟢 Ideas / algún día
- [ ] Sin conexión: guardar solo lo que se visita, con un botón "guardar todo"
      Hoy se guarda todo y alcanza: bajando de a varios ya no demora. Opciones: páginas al visitarlas (la mitad de descarga, pero sin red no abre lo que nunca abriste), o eso más el botón. Recortes sin pérdida: unas letras de los gráficos que no se usan (cerca de 0,8 MB).
- [ ] Desafío del día: si salís a la mitad y volvés, retomar donde quedaste con lo respondido fijo
      Hoy podés salir, ver respuestas y volver a jugarlo desde cero. No está definido en los specs.
- [ ] Que la herramienta de análisis lea el `datos.csv` del termómetro con registro
      Trae dos temperaturas por renglón y sin encabezado; la herramienta toma un valor por renglón. Hoy lo rechaza y dice por qué.
- [ ] Mapa de conexiones entre temas (grafo)
- [ ] Recordatorio diario de repaso (notificación)
- [ ] El dueño deja libros nuevos en una carpeta (Kleppmann, Newman, ITIL 4 Foundation, Strang/Grossman, Rosen, Ross/Walpole) para reforzar citas
- [ ] Skill del repo para crear/actualizar módulos con la metodología, basada en `docs/referencia/GUIA-DEL-PROYECTO.md`
- [ ] Simuladores de reintentos con jitter, partición de red (CAP) y peeking en A/B (tests A/A)

## Reportado por el usuario
