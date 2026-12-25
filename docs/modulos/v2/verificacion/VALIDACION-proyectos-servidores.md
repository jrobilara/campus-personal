# Validación final: los 6 proyectos de servidores y soporte

- **Fecha:** 2026-12-25
- **Validador:** Opus 5.6 (no escribió ni verificó ninguno)
- **Commit mirado:** 52d7085

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| informe-diario-del-equipo | 0 | 1 | 1 |
| backup-probado | 1 | 1 | 0 |
| laboratorio-en-una-pc-vieja | 0 | 0 | 1 |
| pendrive-de-rescate | 0 | 1 | 1 |
| mesa-de-ayuda-familiar | 0 | 0 | 1 |
| mesa-profesional-simulada | 0 | 0 | 3 |

Son 17 cambios. Los bloques son literales, con su sangría. Por script, leyendo este archivo: cada «Actual» aparece una sola vez en su proyecto, y los seis con todos los cambios puestos pasan `esquemaProyecto` (paso más largo: 1197 de 1200). El código que cambia se corrió aplicado en una copia (B1 con dos destinos, I1, I2, M1, M2; P2 con `lsblk` y `dd` falsos), salvo los renglones `ExecStart=` de B1 y las órdenes de L1.

## Hallazgos

### B1 · GRAVE · Con más de una carpeta, limpiar puede borrar la única copia de las fotos

`src/content/proyectos/backup-probado.yaml`, `s-destino`, `s-diario`, `s-comprobar` y `listoCuando`. El inventario pide varias carpetas (facultad, fotos), pero después todo se hace con `Documentos` y no se dice qué hacer con las demás. Lo natural es correr el script con otro origen y el mismo destino: las copias quedan juntas y solo se distinguen por la fecha. Reproducido con una copia de `fotos` y tres de `docs`: `comprobar.sh` dice `bien, hay 4`, y seguir el consejo «sacá las más viejas, dejando al menos tres» borra la única de las fotos. Con un destino por carpeta no pasa. Son cinco cambios; el tercero también resuelve B2.

**Actual:**

```text
Si `lsblk -f` dice `vfat`, no sirve para copias de más de 4 GB.
```

**Nuevo:**

```text
Si `lsblk -f` dice `vfat`, no sirve para copias de más de 4 GB.
      **Un destino por cada carpeta tuya:** `respaldos` es para Documentos; para las fotos creá `respaldos-fotos`, con su propia marca. Mezcladas, las copias solo se distinguen por la fecha, y al limpiar podrías borrar la única de las fotos.
```

**Actual:**

```text
Guardá `comprobar.sh` y corrélo una vez por semana:
```

**Nuevo:**

```text
Guardá `~/respaldo/comprobar.sh` y corrélo una vez por semana con cada destino (`bash ~/respaldo/comprobar.sh "/media/TU_USUARIO/NOMBRE/respaldos"`):
```

**Actual:**

```text
Con el disco desconectado tiene que avisar.
```

**Nuevo:**

```text
Por cada carpeta más, sumá otro renglón `ExecStart=` con su origen y su destino; si uno falla, los de abajo no se hacen.
      Con el disco desconectado tiene que avisar. Como no conviene dejarlo siempre enchufado (último paso), conectalo antes de las 20 y expulsalo cuando `systemctl --user status respaldo.service` muestre `copia completa`. Si avisó, conectalo y repetí el `start`.
```

**Actual:**

```text
dejando al menos tres. El script
```

**Nuevo:**

```text
dejando al menos tres **en cada destino**. El script
```

**Actual:**

```text
  - Restauraste una copia real en una carpeta nueva y anotaste cuántos minutos tardó
```

**Nuevo:**

```text
  - Restauraste en una carpeta nueva una copia real de cada carpeta de tu inventario y anotaste cuántos minutos tardó
```

### B2 · MEDIO · La copia diaria pide el disco enchufado y el último paso pide desenchufarlo

`src/content/proyectos/backup-probado.yaml`, `s-diario` contra `s-afuera`. La copia automática corre a las 20 y `s-afuera` manda conectar solo para copiar. Nadie dice cómo se combinan: o el aviso de falla suena todos los días y se deja de mirar, o el disco queda siempre conectado, que es lo que el tema `servidores/backups-rpo-rto` advierte contra el ransomware. Lo resuelve el tercer cambio de B1.

### I1 · MEDIO · La prueba del vigía da «Permiso denegado»

`src/content/proyectos/informe-diario-del-equipo.yaml`, `s-vigia`. La orden corre `vigia.sh`, que llama a `estado.sh`, pero el `chmod` de los dos está recién en el paso siguiente (`instalar.sh`). Reproducido tal cual: sale 126 y no dice `MAL`. Con el cambio dice `MAL: nunca se generó un parte` y devuelve la carpeta a su lugar.

**Actual:**

```text
Para probarlo, apartá los partes un momento: `mv ~/informe/partes
```

**Nuevo:**

```text
Para probarlo, dales permiso (`chmod +x ~/informe/*.sh`) y apartá los partes un momento: `mv ~/informe/partes
```

### I2 · MENOR · Pegado de una vez, el bloque de prueba choca consigo mismo

`src/content/proyectos/informe-diario-del-equipo.yaml`, `s-probar`. El nombre del parte llega hasta el segundo. Pegando el bloque entero, los dos partes cayeron en el mismo segundo: `ln` dijo `File exists`, no salió la alarma que había que ver y quedó un solo archivo.

**Actual:**

```text
      LIM_DISCO=0 ./informe.sh | head -n 8
```

**Nuevo:**

```text
      sleep 2
      LIM_DISCO=0 ./informe.sh | head -n 8
```

### P1 · MEDIO · Manda guardar el script en un pendrive que quedó de solo lectura

`src/content/proyectos/pendrive-de-rescate.yaml`, `s-copiar`. Un pendrive grabado como en `s-grabar` (Discos, balenaEtcher o `dd`) lleva el sistema de archivos de la imagen, ISO 9660, que no admite agregar archivos. Quien lo descubra en la casa del otro se queda sin `copiar.py`. Es por el formato; no se probó con un pendrive real.

**Actual:**

```text
Guardá `copiar.py` en el pendrive o en el externo. Crea
```

**Nuevo:**

```text
Guardá `copiar.py` en el disco externo, antes de salir de tu casa: el pendrive ya grabado suele quedar de solo lectura. Crea
```

### P2 · MENOR · «Está montado» no dice cómo seguir

`src/content/proyectos/pendrive-de-rescate.yaml`, `s-script`. Ubuntu suele montar solo el pendrive al enchufarlo, y el script frena sin decir qué hacer. Expulsarlo desde el explorador puede hacerlo desaparecer de la lista. El primer cambio hace lugar: el paso estaba en 1199.

**Actual:**

```text
      En `grabar.sh`, con frenos:
```

**Nuevo:**

```text
      `grabar.sh`:
```

**Actual:**

```text
fallar "está montado"
```

**Nuevo:**

```text
fallar "montado: hacé umount"
```

### L1 · MENOR · Falta crear `~/lab` y decir desde dónde se corre

`src/content/proyectos/laboratorio-en-una-pc-vieja.yaml`, `s-crear-1` y `s-restaurar`. Ningún paso crea la carpeta, y `sudo bash respaldar-vm.sh` solo anda parado en ella.

**Actual:**

```text
En `~/lab/crear-vm.sh`:
```

**Nuevo:**

```text
En la PC vieja, `mkdir ~/lab` y ahí `crear-vm.sh`:
```

**Actual:**

```text
Sacá una copia (`sudo bash respaldar-vm.sh servicios /mnt/copias`)
```

**Nuevo:**

```text
Sacá una copia (`cd ~/lab && sudo bash respaldar-vm.sh servicios /mnt/copias`)
```

### F1 · MENOR · La planilla puede terminar en la carpeta compartida

`src/content/proyectos/mesa-de-ayuda-familiar.yaml`, `s-inventario`. Los materiales piden una carpeta compartida para los instructivos y nada dice que las planillas van en otro lado. `equipos.csv` lista quién no tiene copia ni doble factor, y a cada persona se le prometió que lo ve solo quien ayuda.

**Actual:**

```text
Guardá `equipos.csv`, con coma como separador.
```

**Nuevo:**

```text
En una carpeta solo tuya (nunca en la compartida de los instructivos: acá se lee quién no tiene doble factor), guardá `equipos.csv`, con coma como separador.
```

### M1 · MENOR · Se corre `copia.py` antes de escribirlo

`src/content/proyectos/mesa-profesional-simulada.yaml`, `s-copia`. Las órdenes están arriba del programa que usan. Son dos cambios: sacarlas del principio y ponerlas después del código.

**Actual:**

```text
      ```
      python3 generar.py mesa.db
      python3 copia.py mesa.db mesa-original.db
      ```
      `copia.py` no pisa y comprueba que la copia se puede leer:
```

**Nuevo:**

```text
      Guardá `copia.py`, que no pisa y comprueba que la copia se puede leer:
```

**Actual:**

```text
      Tiene que decir `integridad: ok;
```

**Nuevo:**

```text
      Después, en la carpeta del proyecto:
      ```
      python3 generar.py mesa.db
      python3 copia.py mesa.db mesa-original.db
      ```
      Tiene que decir `integridad: ok;
```

### M2 · MENOR · Pide consultas propias sin decir con qué

`src/content/proyectos/mesa-profesional-simulada.yaml`, `s-problema`. Los materiales son solo Python, sin instalar nada, y el programa `sqlite3` de terminal no viene en todos lados. Python 3.12 trae uno (probado).

**Actual:**

```text
Con `SELECT` propios, compará contra los otros equipos.
```

**Nuevo:**

```text
Con `SELECT` propios, compará contra los otros equipos: `python3 -m sqlite3 mesa.db "SELECT ..."` (desde Python 3.12; en 3.11, con `python3 -c` como en la muestra de quince).
```

### M3 · MENOR · Propone cambiar la prioridad cuando no se llega al plazo

`src/content/proyectos/mesa-profesional-simulada.yaml`, `s-tablero`. Mover la prioridad porque no se cumple el plazo mejora el número sin mejorar el servicio, y contradice `s-acuerdo` (la prioridad sale de impacto y urgencia). En una entrevista juega en contra. Además ningún plazo da «nunca»: el peor es la respuesta de prioridad 2, con 42 %.

**Actual:**

```text
mover una prioridad cuyo plazo nunca se cumple.
```

**Nuevo:**

```text
cambiar cómo se reparte la atención si una prioridad casi no llega a su plazo (bajarle la prioridad a los tickets solo maquilla el número).
```

## Lo que miré y está bien

- **backup-probado**, desde carpeta vacía: práctica `IGUALES`; el corte sale 137 y deja `.parcial-` sin tocar la copia anterior; `PAPEL=1` restaura con la frase tipeada.
- **mesa-profesional-simulada**, desde carpeta vacía: 200 tickets, copia `ok`, `EQ-12` con 19 `no imprime` desde la semana 3 y 5 reabiertos (26 %), quince tickets en la muestra, 6 garantías por vencer. Con 62 en vez de 81, la espera de prioridad 5 pasa de 225 a 929 minutos.
- **informe-diario-del-equipo**: el parte y `vigia.sh` corridos con `HOME` temporal y notificador falso.
- **Seguridad, leyendo:** en el laboratorio, SSH no se endurece sin probar antes la clave y con el teclado a mano; la regla del puerto 22 va antes de `ufw enable`; `fstab` lleva copia, `nofail` y prueba de montaje; Docker escucha solo en `127.0.0.1`; se apaga antes de desenchufar y no se abre nada. En el pendrive, frenos y clave de BitLocker antes de tocar el arranque. En la mesa familiar, ninguna clave se anota.
- **Honestidad:** cada paso con órdenes no probadas en máquina real lo dice ahí mismo.
- **Horas y costo:** creíbles a criterio; no hay medición.
- **Fuentes abiertas:** systemd.unit (`OnFailure=`), loginctl (`enable-linger`), gpg (`--passphrase-file`, `--no-symkey-cache`), bash (`pipefail`), Prometheus (cláusula `for`, Alertmanager), mount (`nofail`; `ro,noload`), hashlib (`file_digest`), NIST 800-63B-4 (red telefónica restringida, resistencia al phishing), «Dial One for Scam» (60 estafadores) y sqlite3 de Python (`mode=ro`, `backup`). Sostienen lo que se les atribuye. SRE cap. 12 abrió, pero solo busqué «What touched it last»; de KCS, solo el índice del Solve Loop.
- **Conceptos:** por búsqueda en los temas de las dos áreas (3-2-1, copia desconectada, incidente, problema y error conocido, tipos de cambio, falso soporte, `for` en alertas), sin contradicciones salvo B2.

## Lo que no comprobé

- Nada en máquinas reales: discos, pendrives, instalación, SSH, `ufw`, `fstab`, libvirt, Docker, DNS, medidor, Asistencia rápida, Windows ni macOS.
- Unidades de systemd: ninguna se activó. Que un `ExecStart=` fallido saltea los siguientes sale del manual.
- Los scripts del laboratorio, `copiar.py` y `mesa.py` los leí; no repetí las corridas del verificador.
- Que existan las etiquetas de las imágenes de Prometheus y Grafana que pide el laboratorio.

## Cierre (2026-12-25, director)

Los 17 cambios, aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
