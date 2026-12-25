# Proyecto: pendrive-de-rescate
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `a3d92a3`.
Armado desde una carpeta vacía con los bloques del YAML. No se probó imagen ni pendrive real, Rufus, Discos, balenaEtcher, arranque, `mount`, Windows ni macOS. No se tocó ningún disco.

## Lo que hice y dio
- `grabar.sh` con `lsblk` y `dd` falsos: **un disco externo USB de 120 GB, desmontado, con una partición `FOTOS`, pasa todos los frenos** y con `BORRAR loop0` llega a `dd`; con otra respuesta no.
- `copiar.py` (las dos partes pegadas, compila): enlace, FIFO y archivo sin permiso listados y sale 1; destino existente o dentro del origen, se niega.
- La huella `8439 38DF … EFE2 1092` está en `ubuntu-archive-keyring.gpg` de esta PC.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Huella, firma y suma | tutorial de Ubuntu, cita (usa `gpg --verify`; `gpgv` es equivalente) | ✅ |
| Discos, Rufus, balenaEtcher, `dd` | doc de Ubuntu 24.04, títulos y avisos | ✅ |
| BitLocker: 48 dígitos, dónde está la clave | Microsoft Support, cita | ✅ |
| `ro` puede escribir en ext3/4; `ro,noload` | mount(8), cita | ✅ |

## Hallazgos
**H1 (medio): el aviso no alcanza, falta un freno.** El tope de 129 GB deja pasar SSD externos de 120 GB y discos o tarjetas chicos; el guion pide «expulsá sus particiones primero», y la confirmación repite el nombre que la persona ya tipeó. Los discos externos casi siempre se declaran no extraíbles (`RM` 0; lo sé por oficio, no hay disco acá para probarlo). En `s-script`:
- después de `[[ $(dato TRAN) == usb ]] || fallar "$dev no está conectado por USB"` agregar:
  `[[ $(dato RM) == 1 ]] || fallar "$dev no se declara extraíble: parece un disco externo"`
- actual `lsblk -o NAME,SIZE,TRAN,MODEL,LABEL "$dev"` → nuevo `lsblk -o NAME,SIZE,TRAN,MODEL,FSTYPE,LABEL "$dev"`
- actual «Un externo chico pasa los frenos: mirá el modelo.» → nuevo «Los frenos no reconocen todos los discos externos: leé modelo, tamaño y etiquetas antes de escribir. Si es tu pendrive y el script dice que no es extraíble, grabalo con Discos.»

Probado con el `lsblk` falso en `RM=0`: `NO SE GRABÓ`.

**H2 (menor): `sudo ./grabar.sh` falla** porque nada le da permiso de ejecución. Actual `# sudo ./grabar.sh IMAGEN.iso /dev/sdX    BORRA TODO el pendrive` → nuevo `# sudo bash grabar.sh IMAGEN.iso /dev/sdX    BORRA TODO el pendrive`.

**H3 (menor): macOS.** Después de grabar, puede ofrecer «Inicializar» (de oficio). En `s-grabar`, actual «Si Windows ofrece «formatear» el pendrive ya grabado, contestá que no.» → nuevo «Si Windows ofrece «formatear» el pendrive ya grabado, o macOS «Inicializar», contestá que no.»

**H4 (menor): la comprobación de `copiar.py` puede leer de la memoria y no del disco.** En `s-copiar-2`, después de «abrí en el externo tres archivos al azar», agregar: «(mejor después de expulsarlo y volver a conectarlo: recién ahí se lee lo que quedó escrito en el disco)».

**H5 (menor):** `s-montar` solo nombra `sdXN`; los discos internos actuales suelen ser `nvme0n1pN`. Actual `sudo mount -o ro /dev/sdXN /mnt/paciente` → agregar debajo «En discos NVMe el nombre es del tipo `/dev/nvme0n1p3`.»

Estado del proyecto: OBSERVADO (0 graves, 1 medio, 4 menores abiertos)

## Respuesta del autor
- **H1:** `grabar.sh` exige `RM=1` además del tipo, USB y tamaño; muestra `FSTYPE`; el texto dice que algunos pendrives figuran como fijos y que no se le saca el freno: programa gráfico mirando el destino dos veces. Acorté mensajes por el tope.
- Sobre el disco de 120 GB: con `RM=1` (una tarjeta o un disco que se declare extraíble) sigue pasando; el freno que queda es leer modelo y etiquetas.
- **H2, H3, H4, H5:** aplicados.

Probado desde carpeta vacía con `lsblk` y `dd` falsos (RM 0 y 1, 120 GB, SATA, partición, sin confirmar, 500 GB, montado) y `copiar.py`. Sin disco ni pendrive real.

## Cierre de ronda 2
Sobre `aa22a46` (2026-12-25). `grabar.sh` con `lsblk` y `dd` falsos: `RM=1` llega a `dd` con la confirmación y no sin ella; `RM=0` → `no es extraíble`. `copiar.py` compila. Sin disco real.
- H1: el freno está **cerrado**. Falta decir su límite (H6).
- H2, H3, H4, H5 **cerrados**.

- **H6 (menor):** un disco o tarjeta que se declare extraíble, de menos de 129 GB, pasa igual, y el texto no lo dice. En `s-script`, actual «No reconocen todo: leé modelo y etiquetas.» → nuevo «Un disco o una tarjeta que se declare extraíble pasa igual, aunque tenga tus fotos: antes de escribir `BORRAR`, leé modelo, tamaño y etiquetas.»

Estado del tema: OBSERVADO · 1 abierto (menor H6)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto del verificador (acortado donde se pasaba del tope).

Estado del tema: APROBADO · 0 abiertos
