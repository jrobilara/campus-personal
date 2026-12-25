# Validación final: los 4 proyectos de informática

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** f3697ed

| Proyecto | Graves | Medios | Menores |
|---|---|---|---|
| mensaje-escondido | 0 | 2 | 2 |
| medir-la-cache | 0 | 0 | 1 |
| vida-en-paralelo | 0 | 1 | 1 |
| tu-propio-lenguaje | 0 | 1 | 2 |

Los bloques son literales, con su sangría. Por script: cada «Actual» aparece una sola vez en su archivo, y los cuatro archivos con todos los cambios puestos pasan `esquemaProyecto` (paso más largo: 1197 de 1200). Los cambios de código (M1, M2, L1) se corrieron aplicados en una copia.

## Hallazgos

### M1 · MEDIO · Puede pisar la foto original

`src/content/proyectos/mensaje-escondido.yaml`, `s-foto`. Con `preparar.py mi-foto.jpg mi-foto.jpg`, o si la original ya se llama `foto.png`, `save` la reemplaza sin avisar: se pierden la original y sus metadatos (fecha, lugar). Reproducido: el .jpg quedó convertido en PNG. Con el cambio corta antes de escribir.

**Actual:**

```text
      from PIL import Image, ImageOps

      origen, destino = sys.argv[1:]
```

**Nuevo:**

```text
      from pathlib import Path
      from PIL import Image, ImageOps

      origen, destino = sys.argv[1:]
      if Path(destino).exists():
          sys.exit(f"Ya existe {destino}: elegí otro nombre")
```

### M2 · MEDIO · `esconder` pisa lo que haya en la salida

`src/content/proyectos/mensaje-escondido.yaml`, `s-esconder`. Repetir el nombre de la foto, o poner `carta.txt` como salida, destruye ese archivo. Reproducido: `carta.txt` quedó convertida en PNG. Son dos cambios en el mismo paso. Al repetir la prueba hay que usar otro nombre de salida, y el mensaje lo dice.

**Actual:**

```text
          img = Image.open(foto).convert("RGB")
          cuerpo = cifrar(
```

**Nuevo:**

```text
          if Path(salida).exists():
              sys.exit(f"Ya existe {salida}: elegí otro nombre")
          img = Image.open(foto).convert("RGB")
          cuerpo = cifrar(
```

**Actual:**

```text
      from getpass import getpass
```

**Nuevo:**

```text
      from getpass import getpass
      from pathlib import Path
```

### M3 · MENOR · Coma doble

`src/content/proyectos/mensaje-escondido.yaml`, `s-cifrar`. El informe del verificador lo da por cerrado (H3), pero sigue en el archivo.

**Actual:**

```text
en la prueba),, así
```

**Nuevo:**

```text
en la prueba), así
```

### M4 · MENOR · La carta queda sin cifrar en el disco

`src/content/proyectos/mensaje-escondido.yaml`, `seguridad`. Se cifra la copia que va en la foto; el texto original sigue legible y nada lo dice.

**Actual:**

```text
  - Usá fotos propias, y no publiques la foto original junto a la que lleva el mensaje
```

**Nuevo:**

```text
  - "Usá fotos propias, y no publiques la foto original junto a la que lleva el mensaje. Tu carta.txt queda en el disco sin cifrar: borrala si no querés que otro la lea"
```

### V1 · MEDIO · Un error en las franjas deja el programa colgado

`src/content/proyectos/vida-en-paralelo.yaml`, `s-igual`. El paso invita a buscar errores en `desde` y `hasta`, pero si un hilo se sale del arreglo, los otros esperan en la barrera para siempre. Reproducido con `hasta + 1`: imprime `ArrayIndexOutOfBoundsException` y no termina (lo cortó un límite de 8 s).

**Actual:**

```text
Si falla solo con varios hilos, revisá los límites `desde` y `hasta`.
```

**Nuevo:**

```text
Si falla solo con varios hilos, revisá los límites `desde` y `hasta`. Si muestra un error y no termina, un hilo se cayó y los demás lo esperan en la barrera para siempre: cortalo con Ctrl+C.
```

### V2 · MENOR · Las horas no aclaran qué suponen

`src/content/proyectos/vida-en-paralelo.yaml`, `resumen`. 10 a 14 h con todo el código publicado solo es creíble si se intenta antes de copiar. `tu-propio-lenguaje` ya lo aclara así. Es criterio, no una medición.

**Actual:**

```text
midiendo cuánto acelera de verdad.
```

**Nuevo:**

```text
midiendo cuánto acelera. Las horas suponen que intentás cada paso antes de mirar el código.
```

### C1 · MENOR · Las horas no aclaran qué suponen

`src/content/proyectos/medir-la-cache.yaml`, `resumen`. Igual que V2, con 8 a 12 h.

**Actual:**

```text
puede tardar quince veces más.
```

**Nuevo:**

```text
puede tardar quince veces más. Las horas suponen que intentás cada paso antes de copiar.
```

### L1 · MEDIO · El lenguaje ignora en silencio una función del lector

`src/content/proyectos/tu-propio-lenguaje.yaml`, `s-correr`. Definir `funcion azar(a, b) { devolver 7 }` se acepta, pero se ejecuta la interna: `azar(1, 100)` dio 30. Con `numero` de dos parámetros el error dice que recibe 1 dato. Dos funciones con el mismo nombre también pasan, y gana la última. Contradice la promesa de errores claros.

**Actual:**

```text
              self.funciones[n[2]] = n
```

**Nuevo:**

```text
              if n[2] in INTERNAS or n[2] in self.funciones:
                raise ErrorChispa(n[1], f"ya hay una función '{n[2]}'")
              self.funciones[n[2]] = n
```

### L2 · MENOR · Con Python 3.10 la recursión sin fin puede cerrar Python de golpe

`src/content/proyectos/tu-propio-lenguaje.yaml`, `materiales`. `chispa.py` sube el límite a 10.000. La documentación de `sys.setrecursionlimit` avisa que un límite demasiado alto puede hacer caer a Python, y recién desde 3.11 las llamadas entre funciones de Python casi no gastan pila de C («What's New in Python 3.11», Inlined Python function calls). Sale de la documentación: no había un 3.10 para probarlo.

**Actual:**

```text
PC con Linux o Windows y Python 3.10 o posterior
```

**Nuevo:**

```text
PC con Linux o Windows y Python 3.11 o posterior
```

### L3 · MENOR · `no` con comparaciones da un error que desconcierta

`src/content/proyectos/tu-propio-lenguaje.yaml`, `s-sint-expresiones`. `mostrar no x == 4` dio `'no' necesita verdadero o falso y recibió '3'`. Es coherente con la gramática, pero al revés que en Python, el lenguaje que el lector ya usa, y quien lea solo el manual no tiene cómo saberlo (primer «está listo cuando»).

**Actual:**

```text
y `10 - 4 - 3` resta de izquierda a derecha.
```

**Nuevo:**

```text
y `10 - 4 - 3` resta de izquierda a derecha. Ojo: `no` pega más que las comparaciones (al revés que en Python), así que `no x == 4` se lee `(no x) == 4` y da error; se escribe `no (x == 4)`. Anotalo en tu `MANUAL.md`.
```

## Lo que miré y está bien

- **Daño al lector:** ninguna orden borra archivos ni deja cambios permanentes en la configuración; lo único que se instala en el sistema son gcc, el JDK y python3-venv. `Set-ExecutionPolicy` va con `-Scope Process`. La memoria pedida (unos 300 MiB en `escalera`, unos 112 MiB en `lista`, 128 MiB en scrypt) coincide con lo avisado.
- **Cifrado:** AES-GCM con nonce de 12 bytes y etiqueta de 16, sal de 16 bytes, y clave derivada con scrypt n=2¹⁷, r=8, p=1, dentro de lo que cita la documentación de `cryptography`. Sal y nonce nuevos en cada mensaje. La clave entra por `getpass`: no queda en el historial. El texto dice que esconder no es cifrar y que el largo va a la vista.
- **Caché:** ciclo único al azar con accesos dependientes, una línea por nodo, L3 compartida y TLB. Coherente con el tema `memoria-y-cache`.
- **Concurrencia:** la carrera, la barrera y las cuentas de Amdahl (0,20; 1,66; 3,29) dan. Lo dicho del GIL y de `Py_GIL_DISABLED` coincide con la guía oficial y con el tema `planificacion-y-concurrencia`.
- **Intérprete:** precedencia, asociatividad, cortocircuito y alcance hacen lo que dicen las reglas del manual.

## Lo que no comprobé

- Windows, WSL, Python 3.10 y Python sin GIL.
- Una foto real de celular, y el envío por una aplicación de mensajes.
- Las horas, con un lector; y el «está listo cuando» que pide otra persona.
- No volví a correr `escalera`, `matriz`, `lista`, `Medir` ni `hilos.py`: me apoyo en el verificador.

## Veredicto

**Publicable con estos cambios.** Ninguno es grave. Antes de publicar, los medios: M1, M2, V1 y L1. Aplicados con esta redacción, no hace falta otra vuelta.

Estado: APROBADOS CON ARREGLOS · 10 abiertos (0 graves, 4 medios, 6 menores)

## Cierre (2026-12-25, director)

Los 10 hallazgos: aplicados con el texto exacto (11 reemplazos).

Estado: APROBADA · 0 abiertos
