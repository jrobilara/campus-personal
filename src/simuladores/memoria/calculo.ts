// Cuentas de SimMemoria (CONTRATO-V2 §9.11).

export interface Acceso { i: number; j: number; bloque: number; conjunto: number; acierto: boolean; lineas: number[][] }

/** Recorre una matriz lado×lado de enteros de 4 bytes con una caché asociativa por conjuntos y reemplazo LRU. */
export function cache(lado: number, lineas: number, bytesPorLinea: number, vias: number, recorrido: 'filas' | 'columnas') {
  const conjuntos = lineas / vias;
  // cada conjunto: bloques del más viejo al más usado hace poco
  let estado: number[][] = Array.from({ length: conjuntos }, () => []);
  const accesos: Acceso[] = [];
  let aciertos = 0;
  for (let a = 0; a < lado * lado; a++) {
    const x = Math.floor(a / lado), y = a % lado;
    const [i, j] = recorrido === 'filas' ? [x, y] : [y, x];
    const bloque = Math.floor(((i * lado + j) * 4) / bytesPorLinea);
    const conjunto = bloque % conjuntos;
    const c = estado[conjunto]!;
    const acierto = c.includes(bloque);
    if (acierto) aciertos++;
    const nuevo = [...c.filter((b) => b !== bloque), bloque].slice(-vias);
    estado = estado.map((v, k) => (k === conjunto ? nuevo : v));
    accesos.push({ i, j, bloque, conjunto, acierto, lineas: estado });
  }
  return { accesos, conjuntos, aciertos, fallos: accesos.length - aciertos };
}

export type AlgoritmoPaginas = 'fifo' | 'lru' | 'optimo';

export function paginas(algoritmo: AlgoritmoPaginas, marcos: number, secuencia: readonly number[]) {
  const mem: number[] = []; // en orden de marco
  const cargada = new Map<number, number>(), usada = new Map<number, number>();
  const columnas = secuencia.map((pag, t) => {
    const fallo = !mem.includes(pag);
    if (fallo) {
      if (mem.length < marcos) mem.push(pag);
      else {
        // menor puntaje sale; en empate, la que está primera en los marcos
        const puntaje = (p: number) => {
          if (algoritmo === 'fifo') return cargada.get(p)!;
          if (algoritmo === 'lru') return usada.get(p)!;
          const prox = secuencia.indexOf(p, t + 1);
          return prox < 0 ? -Infinity : -prox;
        };
        let victima = 0;
        for (let k = 1; k < mem.length; k++) if (puntaje(mem[k]!) < puntaje(mem[victima]!)) victima = k;
        mem[victima] = pag;
      }
      cargada.set(pag, t);
    }
    usada.set(pag, t);
    return { pagina: pag, fallo, marcos: [...mem] };
  });
  const fallos = columnas.filter((c) => c.fallo).length;
  return { columnas, fallos, aciertos: secuencia.length - fallos };
}

export type Planificacion = 'fcfs' | 'sjf' | 'srtf' | 'round-robin';
export interface Proceso { nombre: string; llegada: number; rafaga: number }

/** Simula de a una unidad de tiempo. En empate gana el que está primero en la lista. */
export function planificar(algoritmo: Planificacion, procesos: readonly Proceso[], quantum: number) {
  const resto = procesos.map((p) => p.rafaga);
  const fin = procesos.map(() => 0);
  const cola: number[] = [];
  const linea: (number | null)[] = [];
  let actual: number | null = null, usado = 0;
  const llegan = (t: number) => procesos.forEach((p, i) => { if (p.llegada === t) cola.push(i); });
  llegan(0);
  for (let t = 0; resto.some((r) => r > 0); t++) {
    if (algoritmo === 'srtf' || actual === null) {
      const listos = procesos.map((_, i) => i).filter((i) => resto[i]! > 0 && procesos[i]!.llegada <= t);
      if (algoritmo === 'srtf' || algoritmo === 'sjf') {
        actual = listos.sort((a, b) => resto[a]! - resto[b]! || a - b)[0] ?? null;
      } else {
        actual = cola.shift() ?? null;
        usado = 0;
      }
    }
    linea.push(actual);
    // los que llegan en t + 1 entran a la cola antes que el desalojado
    llegan(t + 1);
    if (actual === null) continue;
    resto[actual]!--;
    usado++;
    if (resto[actual] === 0) { fin[actual] = t + 1; actual = null; }
    else if (algoritmo === 'round-robin' && usado >= quantum) { cola.push(actual); actual = null; }
  }
  const tramos: { nombre: string | null; desde: number; hasta: number }[] = [];
  linea.forEach((i, t) => {
    const nombre = i === null ? null : procesos[i]!.nombre;
    const ultimo = tramos.at(-1);
    if (ultimo && ultimo.nombre === nombre) ultimo.hasta = t + 1;
    else tramos.push({ nombre, desde: t, hasta: t + 1 });
  });
  const corridos = tramos.filter((x) => x.nombre !== null);
  const cambios = corridos.filter((x, i) => i > 0 && x.nombre !== corridos[i - 1]!.nombre).length;
  const tabla = procesos.map((p, i) => ({ ...p, fin: fin[i]!, retorno: fin[i]! - p.llegada, espera: fin[i]! - p.llegada - p.rafaga }));
  const media = (k: 'espera' | 'retorno') => tabla.reduce((a, x) => a + x[k], 0) / tabla.length;
  return { tramos, tabla, cambios, esperaMedia: media('espera'), retornoMedio: media('retorno'), total: linea.length };
}
