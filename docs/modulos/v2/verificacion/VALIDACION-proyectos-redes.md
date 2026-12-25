# Validación final: los 4 proyectos de redes y seguridad

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** 3f615b4

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| red-de-oficina-en-laboratorio | 0 | 2 | 2 |
| boveda-de-notas | 0 | 1 | 1 |
| radiografia-de-tu-red | 0 | 1 | 1 |
| el-pendrive-misterioso | 0 | 0 | 1 |

Los bloques son literales, con su sangría. Por script: cada «Actual» aparece una sola vez en su archivo, y los cuatro archivos con todos los cambios puestos pasan `esquemaProyecto` (paso más largo: 1188 de 1200). El cambio de código (B1) se corrió aplicado en una copia.

## Hallazgos

### R1 · MEDIO · Con virt-manager, borrar la VM no deshace todo

`src/content/proyectos/red-de-oficina-en-laboratorio.yaml`, `s-vm` y `seguridad`. «Todo se deshace borrando la VM» no es cierto para la PC del lector. libvirt, que usa virt-manager, crea la red `default` (`virbr0`) con reglas de cortafuegos y un `dnsmasq`, y al levantar una red NAT pone `net.ipv4.ip_forward` en 1; en lo leído de su código (`networkEnableIPForwarding`, en `bridge_driver.c`) nada lo vuelve atrás al apagarla. En un Ubuntu con libvirt 10.0.0 vi esa red en autoarranque y su `dnsmasq` corriendo. `net-destroy` y `net-autostart --disable` están en virsh(1); no las ejecuté. Son dos cambios.

**Actual:**

```text
      La última línea deja la marca de laboratorio (tiene que imprimir el nombre del virtualizador): sin ella los scripts no hacen nada. No la crees en tu PC. Todo se deshace borrando la VM con su disco.
```

**Nuevo:**

```text
      La última línea deja la marca de laboratorio (tiene que imprimir el nombre del virtualizador): sin ella los scripts no hacen nada. No la crees en tu PC. Lo de adentro se deshace borrando la VM con su disco; el programa queda en tu PC, y virt-manager deja además una red virtual activa (cómo apagarla, en Seguridad).
```

**Actual:**

```text
  - No abras puertos en tu router; la VPN es entre dos espacios de la misma VM
```

**Nuevo:**

```text
  - No abras puertos en tu router; la VPN es entre dos espacios de la misma VM
  - "virt-manager deja en tu PC una red con reglas, reenvío y un dnsmasq. Al terminar, si no tenés otras VM: `sudo virsh net-destroy default`, `sudo virsh net-autostart default --disable` y reiniciá"
```

### R2 · MEDIO · No dice cómo pasar archivos entre la PC y la VM

`src/content/proyectos/red-de-oficina-en-laboratorio.yaml`, `s-vm`. Ubuntu Server arranca en una consola de texto: sin SSH hay que tipear los scripts a mano, y al final se pide «copiá tus archivos fuera de la VM» y borrarla, sin decir cómo: ahí se puede perder el informe. En VirtualBox con NAT hace falta un reenvío, y con la IP anfitrión vacía escucha en todas las interfaces (manual de VirtualBox, cap. 6). No probado en una VM.

**Actual:**

```text
con red NAT, nunca en modo puente. Tu PC necesita 8 GB o más.
```

**Nuevo:**

```text
con red NAT, nunca en modo puente. Al instalar, marcá OpenSSH: desde tu PC entrás con `ssh` para pegar los scripts y sacás archivos con `scp`. En VirtualBox eso pide un reenvío de puertos con IP anfitrión 127.0.0.1 (vacía, queda abierto a tu red). Tu PC necesita 8 GB o más.
```

### R3 · MENOR · El informe no se puede guardar donde quedó parado el lector

`src/content/proyectos/red-de-oficina-en-laboratorio.yaml`, `s-informe`. El paso empieza con `cd ~/oficina/evidencia`, carpeta que `servicios.sh` creó con sudo y es de root: guardar ahí `incidente.md` da permiso denegado. Sale de leer los scripts.

**Actual:**

```text
      Escribí `incidente.md`: línea de tiempo
```

**Nuevo:**

```text
      En `~/oficina` (la carpeta `evidencia` es de root) escribí `incidente.md`: línea de tiempo
```

### R4 · MENOR · Las horas no aclaran qué suponen

`src/content/proyectos/red-de-oficina-en-laboratorio.yaml`, `resumen`. 35 a 50 h con todos los scripts publicados solo es creíble si se intenta antes de copiar. Es criterio, no una medición; los proyectos de informática ya lo aclaran así.

**Actual:**

```text
dentro de una máquina virtual, sin comprar un solo switch.
```

**Nuevo:**

```text
dentro de una máquina virtual, sin comprar un solo switch. Las horas suponen que intentás cada paso antes de mirar el código.
```

### B1 · MEDIO · Dos terminales a la vez: una nota se pierde y el programa dice «guardado»

`src/content/proyectos/boveda-de-notas.yaml`, `s-comandos-2`, `s-comandos-3` y `s-comandos-4`. Cada comando lee la bóveda al empezar y la reescribe entera al final. Reproducido: con un `agregar` esperando el texto, otro `agregar` guardó la nota B; al terminar el primero, los dos dijeron «guardado» y quedó solo A. B sobrevive en `.anterior` hasta el próximo guardado. Igual puede deshacerse un cambio de contraseña. Con el cambio, el segundo se niega: corrido, queda B y avisa. Son tres cambios.

**Actual:**

```text
      def main():
```

**Nuevo:**

```text
      def sin_cambios(datos):   # otra terminal pudo guardar mientras escribías
          with open(ARCHIVO, "rb") as f:
              if f.read() != datos:
                  sys.exit("la bóveda cambió mientras tanto; no guardé: repetí el comando")

      def main():
```

**Actual:**

```text
              guardar(sellar(cabeza(pedir_nueva(), llave), llave, notas))
```

**Nuevo:**

```text
              cab = cabeza(pedir_nueva(), llave)
              sin_cambios(datos)
              guardar(sellar(cab, llave, notas))
```

**Actual:**

```text
              del notas[titulo]
```

**Nuevo:**

```text
              del notas[titulo]
          sin_cambios(datos)
```

### B2 · MENOR · Las horas no aclaran qué suponen

`src/content/proyectos/boveda-de-notas.yaml`, `resumen`. Igual que R4, con 12 a 16 h.

**Actual:**

```text
entender de qué te protege y de qué no.
```

**Nuevo:**

```text
entender de qué te protege y de qué no. Las horas suponen que intentás cada paso antes de copiar.
```

### T1 · MEDIO · Filtrar por la IP puede esconder conexiones

`src/content/proyectos/radiografia-de-tu-red.yaml`, `s-comparar`. `example.com` responde hoy con dos IPv4, y el orden cambió entre consultas (visto en seis seguidas): `vez1`, `vez2` y el pedido doble pueden ir a IP distintas. Quien filtre por una sola, como dice el paso, puede contar 1 o 2 y no las 3 esperadas. El nombre del ClientHello las junta a todas; el campo ya lo usa `s-tls`. El filtro no se probó en Wireshark.

**Actual:**

```text
(puede haber más si otro programa usó el 443: filtrá por la IP)
```

**Nuevo:**

```text
(si otro programa usó el 443 puede haber más; no filtres por una IP, porque el sitio tiene varias y pueden cambiar entre pedidos: contá los ClientHello con `tls.handshake.extensions_server_name == "example.com"`)
```

### T2 · MENOR · El nombre de una placa USB lleva la MAC

`src/content/proyectos/radiografia-de-tu-red.yaml`, `s-limpiar`. Ubuntu nombra las placas de red USB por su MAC (`73-usb-net-by-mac.link`, `NamePolicy=mac`): `wlx` o `enx` y los 12 dígitos. El comando de captura lo imprime en `placa:`, y no está en la lista de qué tapar.

**Actual:**

```text
y tu usuario y equipo (terminal, rutas y título).
```

**Nuevo:**

```text
tu usuario y equipo (terminal, rutas y título) y el nombre de la placa si empieza con `wlx` o `enx`: lleva la MAC.
```

### P1 · MENOR · Las horas no aclaran qué suponen

`src/content/proyectos/el-pendrive-misterioso.yaml`, `resumen`. Igual que R4, con 8 a 10 h.

**Actual:**

```text
qué queda de un archivo cuando creés que lo borraste.
```

**Nuevo:**

```text
qué queda de un archivo cuando creés que lo borraste. Las horas suponen que intentás cada paso antes de copiar.
```

## Lo que miré y está bien

- **Freno:** corridos sin sudo en esta PC, los siete scripts que se lanzan a mano se niegan con código 1, antes de tocar nada. Leído: `rm -rf` va solo a `/run/oficina`; `ip_forward`, `nft flush` y las reglas van con `ip netns exec`, que falla si el espacio no existe; los servicios escuchan en direcciones de la red simulada. No hay `trap`: si algo se corta, `bajar` limpia (probado por el verificador).
- **Cifrado de la bóveda:** Argon2id con t=3, p=4 y 64 MiB (`memory_cost` va en KiB), por encima del mínimo de OWASP; sal de 16 bytes; AES-GCM con nonce de 12 bytes nuevo en cada cifrado y la cabecera autenticada. Contrastado con la documentación de `cryptography` y la hoja de OWASP; el RFC 9106 lo leyó el verificador. Cambiar la contraseña no cambia la llave de datos, y el paso lo dice con su remedio.
- **Guardado:** archivo aparte, `fsync`, copia `.anterior` y reemplazo. Si falla la escritura o la copia, la bóveda vigente no se tocó. `crear` no pisa.
- **Uso indebido:** la captura filtra por la MAC propia y sin modo promiscuo; el ruido del incidente va a direcciones fijas del laboratorio; los programas forenses rechazan dispositivos.
- **Datos personales:** no vi datos de una máquina real en las salidas pegadas.
- **Afirmaciones:** saludo TCP, caché y TTL, SNI y ECH, WPA2 con contraseña compartida, WPA3 y OWE, desplazamientos y borrado en FAT16, TRIM, custodia y túnel WireGuard. Coherentes con los temas del área.

## Lo que no comprobé

- Una VM real, VirtualBox, `sudo`, `apt`, `pip`, `wg` real, Wireshark y una captura en una red real.
- `cryptography` 51.0.1: B1 se probó con la 41 y otra función de derivación en lugar de Argon2id, que no interviene en el guardado.
- Que `bajar` mate los `tcpdump`: sigue sin verificar.
- No repetí el armado completo de la oficina ni el del pendrive: me apoyo en el verificador.
- Las horas, con un lector.

## Veredicto

**Publicables con estos cambios.** Ninguno es grave. Antes de publicar, los medios: R1, R2, B1 y T1. Aplicados con esta redacción, no hace falta otra vuelta.

Estado: APROBADOS CON ARREGLOS · 9 abiertos (0 graves, 4 medios, 5 menores)

## Cierre (2026-12-25, director)

Los 9 hallazgos: aplicados con el texto exacto (12 reemplazos).

Estado: APROBADA · 0 abiertos
