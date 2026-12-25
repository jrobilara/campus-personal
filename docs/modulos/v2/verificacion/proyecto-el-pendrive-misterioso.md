# Proyecto: el-pendrive-misterioso
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md` · sobre `ed11964`.

## Qué hice
Desde un HOME vacío, extraje los bloques tal cual y corrí todo menos `apt install` (Python 3.12.3, mkfs.fat 4.2, 7-Zip 23.01).

| Qué | Resultado |
|---|---|
| Armado, guion, imagen, hashes, `7z l`, `perito.py`, recuperar, pisar | ✅ corrido; filas y hashes idénticos a los pegados |
| `caso.py`/`perito.py` sobre `/dev/null` y un enlace a `/dev/loop0` | ✅ se niegan |
| Ninguna orden apunta a un dispositivo; `mkfs -C` no pisa | ✅ |
| Espacio | 65 MB usados: «unos 100 MB» ✅ |
| FAT: 0xE5, fecha y hora, `BS_FilSysType` | PDF pasado por `pdftotext` ✅ (la cadena «FAT16» es informativa; el script la usa solo como control) |
| RFC 3227 §2–4 (copia y cadena de custodia) | fragmento buscado en el original ✅ |
| `mkfs.fat(8)` | no releída; el comportamiento sí se vio |

El lector lo resuelve sin adivinar ✅. Coherente con el tema de forensia (TRIM, borrado). Sin datos personales ✅.

## Hallazgos
**H1 (medio): el FAT16 no se explica** (ni acá ni en el tema): se usa «cluster», «tabla» y «directorio» sin decir qué son. En `s-caso-3`, antes de «Sigue dentro del `copiar`.» agregar: «FAT16 en tres piezas: el disco se parte en bloques (clusters, acá de 2 KiB); la tabla FAT dice cuál sigue a cada uno; el directorio guarda nombre, fechas, tamaño y el primero.»

**H2 (menor):** «para rehacer: `rm -f caso.img`» no alcanza: `perito/caso.img` quedó sin escritura y el `cp` falla (corrido: «Permiso denegado»), pero sí copia los hashes nuevos sobre la imagen vieja. En `s-imagen`: `rm -f caso.img` → `rm -f caso.img ../perito/*.img`.

**H3 (menor):** la copia de trabajo no se comprueba. En `s-mirar`, debajo del `cp` agregar: `cmp caso.img trabajo.img && echo "copia idéntica"`

Estado del proyecto: OBSERVADO · 3 abiertos (0 graves, 1 medio, 2 menores)
