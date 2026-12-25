# Proyecto: backup-probado
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `6f63b33`.
Armado desde una carpeta vacía con los bloques del YAML, `HOME` temporal, Ubuntu 24.04. No se probó disco USB real, desconexión a mitad, FAT32/exFAT/NTFS, unidades activadas ni nube. `systemd-analyze verify` sobre las tres unidades no lo leo como prueba: no se activaron.

## Lo que hice y dio
- Práctica: copia, restauración y `diff` → `IGUALES`. Restaurar sobre `vuelta` se niega; clave mala no abre (deja la carpeta nueva vacía y sin el renglón «MAL:»).
- Corte con `KILL`: 137, queda `.parcial-`, `restaurar.sh` la rechaza, la siguiente copia sale completa y `comprobar.sh` avisa la que quedó a medias.
- Disco lleno (simulado con límite de tamaño de archivo, no con un disco): falla, queda `.parcial-`, no hay copia con fecha.
- Sin marca, origen dentro de destino y al revés, origen vacío: se niega. Frase vacía: gpg se niega (queda `.parcial-`).
- Archivo cambiado y archivo nuevo entre las sumas y `tar`: dice **«copia completa»** y después `restaurar.sh` da `MAL` (H2).

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| 3-2-1 | PDF de CISA, texto extraído | ✅ |
| `Persistent=` corre lo que se perdió apagado | systemd.timer(5), cita | ✅ |
| Opciones de gpg y tar, `set` de bash | no las abrí; se probaron corriendo | sin verificar en la fuente |

## Hallazgos
**H1 (grave): la frase se tipea una sola vez, a ciegas, y ninguna prueba usa el papel.** Un error de tecleo queda en el archivo; la copia y todas las restauraciones del proyecto leen ese archivo y salen bien. Cuando se pierde la notebook, la frase del papel no abre nada.

En `s-clave`, actual:
```
mkdir -p ~/.config/respaldo
(umask 077; set -C; read -rsp 'Frase: ' f; echo; printf '%s\n' "$f" > ~/.config/respaldo/frase)
```
nuevo (probado: coincide, no coincide, vacía y archivo existente):
```
mkdir -p ~/.config/respaldo
(umask 077; set -C; read -rsp 'Frase: ' f; echo; read -rsp 'Otra vez: ' g; echo
 if [[ -n $f && $f == "$g" ]]; then printf '%s\n' "$f" > ~/.config/respaldo/frase; else echo 'no coinciden: no guardé nada'; fi)
```
En `s-real`, agregar al final (probado: pide la frase; con la buena sale 0, con otra 2):
> Ahora probá **el papel**, no el archivo. Esta orden pide la frase: tipeala leyéndola de la hoja. `gpg --no-symkey-cache --pinentry-mode loopback -d "/media/TU_USUARIO/NOMBRE/respaldos/copias/FECHA/sumas.gpg" >/dev/null && echo "EL PAPEL ABRE"`. Si no aparece `EL PAPEL ABRE`, las copias dependen solo de la notebook: corregí el papel, o elegí otra frase y hacé una copia nueva.

En `listoCuando`: actual «La frase está escrita en un lugar distinto de la PC y del disco, y hay una copia fuera de tu casa» → nuevo «Abriste una copia tipeando la frase desde el papel; el papel está en un lugar distinto de la PC y del disco, y hay una copia fuera de tu casa».

**H2 (medio): «copia completa» no compara.** La comprobación solo lista el `tar`. Si algo cambia o se agrega entre `sha256sum` y `tar` (minutos, con 40 GB), se nombra con fecha y recién falla al restaurar. `s-real` dice además que el script falla si algo cambia mientras se copia; solo pasa si cambia mientras `tar` lee ese archivo.

En `s-copiar-2`, actual:
```
(cd "$origen" && find . -type f -print0 | sort -z | xargs -0 sha256sum) |
  gpg_ --symmetric --cipher-algo AES256 -o "$parcial/sumas.gpg"
```
nuevo:
```
huellas() { (cd "$origen" && find . -type f -print0 | sort -z | xargs -0 sha256sum); }
antes=$(huellas)
printf '%s\n' "$antes" | gpg_ --symmetric --cipher-algo AES256 -o "$parcial/sumas.gpg"
```
y antes de `sync -f "$parcial"` agregar:
```
[[ $(huellas) == "$antes" ]] || fallar "algún archivo cambió mientras copiaba"
```
Probado: con cambio, `NO SE HIZO` y queda `.parcial-`; sin cambio, copia y restaura. Lee el origen dos veces: tarda más.
En `s-real`: actual «(si un archivo cambia mientras se copia, `tar` avisa y el script falla: es correcto)» → nuevo «(si un archivo cambia o aparece mientras se copia, el script falla y deja la copia como `.parcial-`: es correcto)».

**H3 (medio): la receta de emergencia del papel no funciona como está escrita.** Dentro de una carpeta vacía no está `datos.tar.gpg` (probado: «No existe el archivo»). En `s-restaurar`, actual: «cómo abrir sin el script: `gpg -d datos.tar.gpg | tar -xf -` (pide la frase), dentro de una carpeta vacía.» → nuevo: «cómo abrir sin el script: entrá a una carpeta nueva y vacía y corré `gpg -d /ruta/de/la/copia/datos.tar.gpg | tar -xf -` (pide la frase).»

**H4 (menor): FAT32.** La copia es un solo archivo: en un disco FAT32 no pasa de 4 GB y falla. En `s-destino`, agregar: «Si `lsblk -f` dice `vfat` para ese disco, no sirve para copias de más de 4 GB.»

**H5 (menor):** en `s-practicar`, si `~/practica` ya existe, `mkdir ~/practica && cd ~/practica` no entra y los renglones siguientes escriben (`frase`, `origen/`) donde estés. Agregar: «Si `mkdir` dice que ya existe, frená y usá otro nombre.»

Estado del proyecto: OBSERVADO (1 grave, 2 medios, 2 menores abiertos)

## Respuesta del autor
- **H1:** la frase se pide dos veces y se compara; `restaurar.sh` suma `PAPEL=1` (pide la frase, no usa el archivo) y `s-real` restaura así antes de confiar; queda la orden sobre `sumas.gpg` si no hay lugar. «Está listo cuando» actualizado.
- **H2:** aplicado (huellas antes y después). **H3, H4, H5:** aplicados.
- `restaurar.sh` quedó en dos pasos (`s-restaurar`, `s-restaurar-2`) por el tope.

Probado desde carpeta vacía con los bloques del YAML: clave distinta, vacía, buena y existente; `PAPEL=1` bien y mal; archivo agregado y cambiado mientras copia (no dice «copia completa»); receta manual; `EL PAPEL ABRE`.

## Cierre de ronda 2
Sobre `73aff88` (2026-12-25). Armado de nuevo desde una carpeta vacía, `HOME` temporal.
- H1 **cerrado**: `PAPEL=1` sin archivo de frase y frase bien tipeada restaura; mal tipeada, con el archivo correcto presente, no abre (vacía tampoco). `EL PAPEL ABRE` solo con la buena. La frase doble guarda si coinciden.
- H2 **cerrado**: archivo nuevo durante la copia → `NO SE HIZO`, queda `.parcial-`; sin cambios, copia. Corte con `KILL` igual que antes.
- H3, H4, H5 **cerrados** (ruta completa; `vfat`; aviso de `mkdir`). La receta, desde carpeta vacía, ver H7.

Nuevos:
- **H6 (menor):** un error al tipear deja la carpeta creada y sin renglón «MAL:»; repetir da «ya existe», y el texto puede llevar a cambiar la frase sin necesidad. En `s-real`, actual «Si no abre, las copias dependen solo de la notebook:» → nuevo «Si te equivocaste al tipear, repetí con otro nombre (`~/prueba-vuelta-2`). Si con la frase del papel no abre, las copias dependen solo de la notebook:».
- **H7 (menor):** sin escritorio gráfico, `gpg -d … | tar` no llegó a pedir la frase (probado); con `loopback` la pide y restaura. En escritorio no lo probé. En `s-restaurar-2`, actual `gpg -d /ruta/de/la/copia/datos.tar.gpg | tar -xf -` → nuevo `gpg --pinentry-mode loopback -d /ruta/de/la/copia/datos.tar.gpg | tar -xf -`.

Estado del tema: OBSERVADO · 2 abiertos (menores H6 y H7)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto del verificador (acortado donde se pasaba del tope).

Estado del tema: APROBADO · 0 abiertos
