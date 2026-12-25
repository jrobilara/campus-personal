# Verificación F4: Virtualización y nube

- **Tema:** `servidores/virtualizacion-y-nube` (commit `1b0fef6`)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** NIST 800-125 y 800-145, OSTEP, KVM y Clark con pdftotext; Proxmox, cgroup v2, md(4), qemu-img, AWS, Azure, Terraform y el diccionario de SNIA bajados y buscados. `aislado.sh`, el tope con `systemd-run`, `disco.sh` y `raid.py` corridos tal cual. Simuladores recalculados con `balanceador.ts` y `series.ts`. No probé máquinas virtuales ni P2V. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué hice |
|---|---|---|---|---|
| 1 | Tipo 1 y 2; atrapar y emular; VT-x, AMD-V, KVM | NIST 800-125; OSTEP; KVM | ✅ | fragmento buscado |
| 2 | Sobreasignación, balloon, OOM; migración con copia previa | Proxmox; Clark | ✅ | fragmento buscado |
| 3 | Espacios de nombres, `memory.max` | cgroup v2 | ✅ | pasaje leído y ejecutado (137) |
| 4 | Capas | ejecución | ✅ | salida coincide; sin la base no abre |
| 5 | RAID 1, 5, 6, 10 | OSTEP §38.5-38.7; md(4) | ✅ | pasaje leído; `raid.py` idéntico |
| 6 | NAS archivos, SAN bloques | proxmox-storage | ⚠️ | ver M2; SNIA lo confirma |
| 7 | Cinco características, IaaS/PaaS/SaaS | NIST 800-145 | ✅ | pasaje leído |
| 8 | Responsabilidad compartida; zonas; IaC | AWS; Azure; Terraform | ✅ | pasaje leído |
| 9 | Apagar y disco; aviso con demora | AWS | ✅ | pasaje leído |
| 10 | Simulador de balanceador | `balanceador.ts` | ❌ | ver G1 |
| 11 | Simulador de carga (load1 contra load5) | `series.ts` | ✅ | con 5 min, una alerta en cada uno |
| 12 | Numéricos (6 TB; 24,5), `ordenar`, `emparejar`, trivia | — | ✅ | pares vecinos probados; sin opción incorrecta defendible. Ninguna cifra real de precio |
| 13 | Factura con precios reales | AWS | ✅ con nota | no la hice: el enunciado alcanza (ver m2) |

## Hallazgos abiertos

**G1 (grave): la consigna no da los números del texto.** Con `Adelantar 10 s` cuatro veces tras reiniciar (t=40 s), 4 servidores dan p95 = **1035 ms** (en rojo), no "cerca de medio segundo", y 6 dan 397 ms. A los 60 s: 508 y 317 ms. Como el simulador corre solo entre clics, la lectura cambia según lo que tardes.
- Consigna, actual: `Apretá Adelantar 10 s cuatro veces y mirá p95 y rechazados. Poné 4 servidores, reiniciá, repetí y compará. Después probá 6.`
- Nueva: `Apretá Adelantar 10 s seis veces y mirá p95 y rechazados. Poné 4 servidores, reiniciá, repetí y compará. Después hacé lo mismo con 6.`
- Texto, actual: `Con 4 el p95 baja a cerca de medio segundo. Con 6 mejora poco y pagás dos máquinas más.`
- Nuevo: `Con 4 el p95 queda alrededor de medio segundo. Con 6 baja a unos 300 a 450 ms: mucho menos que lo que ganaste de 2 a 4, y pagás dos máquinas más.`

**M1 (medio): sacar la materia 3660.** El único respaldo es "herramientas cloud", una mención dentro de una unidad de SOA y web services; el tema es infraestructura y no enseña herramientas. 3654 lo cubre entero. El plan pide omitir la candidata si no la respalda.
- `tema.mdx`, borrar: `- carrera: ing-informatica` / `codigo: "3660"` / `nombre: Sistemas Operativos Avanzados`.

**M2 (medio): la fuente citada no dice qué es NAS ni SAN.** Proxmox habla de nivel archivo y bloque.
- Agregar fuente: `id: snia-dic`, doc-oficial, SNIA, "Online Dictionary: Network Attached Storage y Storage Area Network", `https://www.snia.org/education/online-dictionary/term/network-attached-storage` y `.../term/storage-area-network`.
- Texto, actual: `Un **NAS** ofrece archivos por la red; una **SAN**, bloques que el servidor usa como discos<Cita f="proxmox-storage" />.`
- Nuevo: `Un **NAS** ofrece archivos por la red<Cita f="snia-dic" />; una **SAN** es una red dedicada al almacenamiento, que por lo general entrega bloques que el servidor usa como discos<Cita f="snia-dic" />.` Y en `t-vn-nas-san`, `fuente: snia-dic`.

**M3 (medio): nunca dice qué no aísla una máquina virtual,** y la tabla la recomienda para "aislar de verdad". NIST 800-125 §3.1 y glosario describen el escape del invitado.
- Agregar tras el párrafo del tope de memoria: `Una máquina virtual aísla más, pero no del todo: depende del hipervisor y del mismo equipo físico. Una falla del hipervisor puede permitir que un invitado se escape, y si se rompe el equipo caen todas<Cita f="nist-800-125" loc="§3.1" />.`
- Tabla, actual: `o aislar de verdad` → nuevo: `o un aislamiento más fuerte que el de un contenedor`.

**M4 (medio): la salida publica datos de la máquina donde se probó** (versión de kernel y cantidad de procesos).
- Reemplazar en el bloque de salida la cantidad de procesos por `procesos visibles: (cientos)` y las dos líneas de kernel por `kernel: (tu versión)` y `kernel: (la misma)`; antes del bloque: `Salida, sin los datos propios de la máquina:`.

**m1 (menor): Terraform se nombra sin decir que no se probó.** Agregar: `Acá no se corrió ningún ejemplo de Terraform.`

**m2 (menor): el precio del disco no está en la página citada** (remite a la de EBS).
- `p-vn-factura`, `ubicacion`: `"On-Demand Pricing y Data Transfer"` → `"On-Demand Pricing y Data Transfer; el disco, en la página de precios de Amazon EBS"`.

Estado del tema: OBSERVADO · 7 abiertos

## Cierre de ronda 2
Revisado `f38103c`. G1, M1 a M4, m1 y m2 cerrados.

- Consigna desde Pausar y Reiniciar, seis adelantos (t = 60 s), con el motor del repo: 2 servidores p95 11125 ms y 415 rechazados; 4, **508 ms**; 6, **317 ms**. Coincide con el texto. No probado en pantalla.
- `snia-dic`: las dos entradas ya leídas en ronda 1 respaldan la frase. Escape del invitado: NIST 800-125 §3.1.
- Materia 3660 quitada; sin citas sueltas ni fuentes sin uso en los cuatro temas.
- Datos de la máquina: ninguno en los cuatro temas ni en el archivo de fuentes (búsqueda de versión de kernel, conteo de procesos, usuario y rutas). Este informe ya no repite los valores.

Estado del tema: APROBADO · 0 abiertos
