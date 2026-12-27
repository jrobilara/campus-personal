// La herramienta de análisis (docs/modulos/v3/diseno/CONTRATO-HERRAMIENTA.md): se prueba el bloque puro del HTML.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { aCsv } from '../src/lib/cuaderno';

const html = readFileSync(resolve(import.meta.dirname, '../herramientas/analizar/index.html'), 'utf8');
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let A: any;
beforeAll(() => {
  const bloque = html.match(/<script id="calculo">([\s\S]*?)<\/script>/);
  new Function(bloque![1])();
  A = (globalThis as unknown as { Analizar: unknown }).Analizar;
});

const filas = (texto: string, opciones = {}) => {
  const r = A.leerArchivo(texto, opciones);
  expect(r.errores, r.errores?.join(' | ')).toBeUndefined();
  return r.filas;
};
const errores = (texto: string): string[] => A.leerArchivo(texto).errores;
const de = (valores: number[], extra: Record<string, unknown> = {}) =>
  valores.map((valor, i) => ({ nombre: `d${i + 1}`, que: '', fecha: '', dias: null, valor, unidad: 'kWh', ...extra }));
const KWH = [210, 195, 188, 175, 180, 230, 260, 245, 190, 410, 185, 200];

describe('el archivo HTML', () => {
  it('no sale a la red y trae la política que lo corta', () => {
    expect(html).not.toMatch(/http(?!-equiv)/i);
    expect(html).not.toMatch(/\bfetch\b|\bimport\b|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|innerHTML/);
    expect(html).not.toMatch(/\ssrc\s*=|<script[^>]*type=|url\(/);
    const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)![1];
    expect(csp).toContain("default-src 'none'");
    expect(csp).toContain("style-src 'unsafe-inline'");
    expect(csp).toContain("script-src 'unsafe-inline'");
    expect(csp).toContain('img-src data: blob:');
    expect(html).toContain('<html lang="es-AR">');
  });
});

describe('números', () => {
  it.each([
    ['12', 12], ['-3,5', -3.5], ['+4.25', 4.25], ['1,234', 1.234], ['1.234,5', 1234.5], ['1,234.5', 1234.5],
    ['1.234.567', 1234567], ['0.125', 0.125], ['1234.567', 1234.567], ['−2', -2], [' 7 ', 7],
  ])('%s es %d', (texto, valor) => expect(A.leerNumero(texto)).toEqual({ valor }));
  it('un punto solo seguido de tres cifras es ambiguo', () => {
    expect(A.leerNumero('1.234')).toEqual({ valor: 1.234, miles: 1234 });
    expect(A.leerNumero('-12.500')).toEqual({ valor: -12.5, miles: -12500 });
  });
  it.each(['', 'abc', 'NaN', 'Infinity', '0x1F', '1e5', '12kWh', '12 kWh', '1,2,3', '1.23.4', '12.34,5', '--1', '1 234', '9'.repeat(400)])(
    'rechaza «%s»', (texto) => expect(A.leerNumero(texto)).toBeNull());
});

describe('fechas', () => {
  it('lee aaaa-mm-dd y dd/mm/aaaa como el mismo día', () => {
    expect(A.leerFecha('2026-03-05')).toBe(A.leerFecha('05/03/2026'));
    expect(A.leerFecha('2026-03-06') - A.leerFecha('2026-03-05')).toBe(1);
  });
  it('las que no existen o no son fechas dan null', () => {
    for (const t of ['31/02/2026', '2026-02-29', '2026-13-01', '00/01/2026', 'ene 26', '05-03-2026', '31/02/26']) expect(A.leerFecha(t), t).toBeNull();
    expect(A.leerFecha('29/02/2028')).not.toBeNull();
    expect(A.leerFecha('1/2/26')).toBe(A.leerFecha('2026-02-01'));
  });
});

describe('leer un archivo', () => {
  it('nombre;valor, con o sin encabezado, con ; tabulación o coma', () => {
    for (const s of [';', '\t', ',']) {
      expect(filas(`a${s}1\n\nb${s}2\n`).map((f: { nombre: string; valor: number }) => [f.nombre, f.valor])).toEqual([['a', 1], ['b', 2]]);
      expect(filas(`Nombre${s}VALOR\r\na${s}1`)).toHaveLength(1);
    }
    expect(filas('a;1,5')[0].valor).toBe(1.5);
    expect(filas('a;1;;\n')).toHaveLength(1); // columnas vacías de más, como deja una planilla
  });
  it('con encabezado mandan los nombres, sin tildes ni mayúsculas y en cualquier orden', () => {
    const [f] = filas('Valor;Días;Nombre\n300;30;enero');
    expect(f).toMatchObject({ nombre: 'enero', dias: 30, valor: 300 });
    expect(filas('mes;consumo\nene;5')[0]).toMatchObject({ nombre: 'ene', valor: 5, unidad: 'kWh' });
  });
  it('lee lo que baja el cuaderno del campus, ida y vuelta', () => {
    const mediciones = [
      { fecha: '2026-01-05', que: 'Tensión; "de salida"', valor: 4.98, unidad: 'V' },
      { fecha: '2026-01-06', que: '=1+1', valor: -1234.5, unidad: '°C' },
      { fecha: '2026-01-07', que: 'dos\nrenglones', valor: 0.001, unidad: 'A' },
    ];
    expect(filas(aCsv(mediciones.map((m, i) => ({ ...m, id: String(i) })))).map((f: Record<string, unknown>) => ({ fecha: f.fecha, que: f.que, valor: f.valor, unidad: f.unidad }))).toEqual(mediciones);
    expect(filas("'-x;3")[0].nombre).toBe('-x');
    expect(filas("'hola';3")[0].nombre).toBe("'hola'");
  });
  it('si una línea está mal no carga nada y dice cuál', () => {
    const r = A.leerArchivo('nombre;valor\na;1\nb;2\n\nc;3\nd;4\ne;abc\nf;6');
    expect(r.filas).toBeUndefined();
    expect(r.errores).toEqual(['Línea 7: «abc» no es un número.']);
  });
  it('cuenta las líneas aunque haya un texto entre comillas de dos renglones', () => {
    expect(errores('nombre;valor\n"a\nb";1\nc;x')).toEqual(['Línea 4: «x» no es un número.']);
  });
  it('muestra hasta 5 líneas malas y cuántas más', () => {
    const e = errores(Array.from({ length: 8 }, (_, i) => `a${i};x`).join('\n'));
    expect(e).toHaveLength(6);
    expect(e[5]).toBe('Y 3 líneas más con problemas.');
  });
  it.each([
    ['a;', /Línea 1: falta el valor/],
    [';5', /Línea 1: falta el nombre/],
    ['solo', /Línea 1/],
    ['a;1;2', /sin encabezado/],
    ['nombre;valor\na;1;2', /Línea 2: tiene 3 columnas y esperaba 2/],
    ['fecha;que;valor;unidad\n31/02/2026;x;1;V', /Línea 2: «31\/02\/2026» no es una fecha/],
    ['31/02/2026;1', /Línea 1: «31\/02\/2026» no es una fecha/],
    ['nombre;dias;valor\na;0;5', /Línea 2: «0» no es una cantidad de días/],
    ['nombre;dias;valor\na;1,5;5', /cantidad de días/],
    ['nombre;unidad\na;V', /valor/],
    ['31/02/26;1', /no es una fecha/],
    ['a;"5\nb;6', /comilla/],
  ])('%j da un error claro', (texto, mensaje) => expect(errores(texto).join(' ')).toMatch(mensaje));
  it('no confunde una columna de números con coma decimal con «nombre,valor»', () => {
    expect(errores('1,5\n2,3\n10,25')[0]).toMatch(/coma decimal/);
    expect(filas('mes,consumo\n1,5')[0]).toMatchObject({ nombre: '1', valor: 5 });
    expect(filas('enero,5\n2,3')).toHaveLength(2);
  });
  it('vacío, solo encabezado, binario o demasiado grande: mensaje claro', () => {
    expect(errores('')[0]).toMatch(/vacío/);
    expect(errores('\uFEFF\n  \n')[0]).toMatch(/vacío/);
    expect(errores('nombre;valor\n')[0]).toMatch(/no tiene datos/);
    expect(errores(Array(20001).fill('a;1').join('\n'))[0]).toMatch(/20\.000/);
    expect(filas(Array(20000).fill('a;1').join('\n'))).toHaveLength(20000);
    expect(A.decodificar(new Uint8Array([80, 75, 3, 4, 0, 0])).error).toMatch(/binario/);
    expect(A.decodificar(new Uint8Array(2 * 1024 * 1024 + 1)).error).toMatch(/2 MB/);
  });
  it('lee UTF-8 y, si no valida, windows-1252', () => {
    expect(A.decodificar(new TextEncoder().encode('año;1')).texto).toBe('año;1');
    expect(A.decodificar(new Uint8Array([97, 0xf1, 111, 59, 49])).texto).toBe('año;1');
  });
  it('el número ambiguo: miles si el separador es ; y otra fila usa coma decimal', () => {
    expect(A.leerArchivo('a;1.234\nb;2,5')).toMatchObject({ ambiguos: 1, miles: true, filas: [{ valor: 1234 }, { valor: 2.5 }] });
    expect(A.leerArchivo('a;1.234\nb;2')).toMatchObject({ ambiguos: 1, miles: false, filas: [{ valor: 1.234 }, { valor: 2 }] });
    expect(A.leerArchivo('a\t1.234\nb\t2,5')).toMatchObject({ miles: false });
    expect(A.leerArchivo('a;1.234\nb;2', { miles: true }).filas[0].valor).toBe(1234);
    expect(A.leerArchivo('a;1.234\nb;2,5', { miles: false }).filas[0].valor).toBe(1.234);
    expect(A.leerArchivo('a;1').ambiguos).toBe(0);
  });
  it('separa mediciones y unidades: nunca se mezclan', () => {
    const s = A.series(filas('fecha;que;valor;unidad\n2026-01-01;Tensión;5;V\n2026-01-02;tensión ;5,1;V\n2026-01-03;Tensión;5100;mV\n2026-01-04;Corriente;1;A'));
    expect(s.map((x: { titulo: string; filas: unknown[] }) => [x.titulo, x.filas.length])).toEqual([['Tensión (V)', 2], ['Tensión (mV)', 1], ['Corriente (A)', 1]]);
    expect(A.series(filas('a;1\nb;2'))).toHaveLength(1);
  });
  it('lo cargado se baja y se vuelve a leer igual', () => {
    const casos = [
      de([210.5, 1234, 0.001]),
      de([300, 280], { dias: 30 }),
      [...de([300], { dias: 30 }), ...de([1.234])],
      [{ nombre: '=ene; "26"', que: '', fecha: '', dias: null, valor: -1.234, unidad: '' }],
      filas('fecha;que;valor;unidad\n05/01/2026;Luz;3,5;°C'),
    ];
    const sinLinea = (v: Record<string, unknown>[]) => v.map(({ linea: _, ...f }) => f);
    for (const datos of casos) expect(sinLinea(filas(A.aCsv(datos)))).toEqual(sinLinea(datos));
  });
});

describe('resumen y orden', () => {
  it('promedio, mediana, extremos y desvío con n − 1', () => {
    const r = A.analizar(de(KWH)).resumen;
    expect(r).toMatchObject({ n: 12, mediana: 197.5, min: 175, max: 410 });
    expect(r.promedio).toBeCloseTo(222.3333333, 6); // Python: statistics.mean
    expect(r.desvio).toBeCloseTo(64.8485414896, 8); // Python: statistics.stdev
    expect(A.analizar(de([5])).resumen.desvio).toBeNull();
  });
  it('con todas las filas fechadas ordena por fecha; si no, queda el orden del archivo', () => {
    const orden = (t: string) => A.analizar(filas(t)).puntos.map((p: { v: number }) => p.v);
    expect(orden('2026-03-01;3\n01/01/2026;1\n2026-02-01;2')).toEqual([1, 2, 3]);
    expect(orden('2026-03-01;3\nx;1\n2026-02-01;2')).toEqual([3, 1, 2]);
  });
});

describe('días del período', () => {
  const con = (dias: (number | null)[]) => A.analizar(dias.map((d, i) => ({ ...de([300 + i])[0], dias: d })));
  it('si todas las filas los traen, se analiza el consumo por día', () => {
    const a = con([30, 60]);
    expect(a).toMatchObject({ porDia: true, unidad: 'kWh por día', consumo: true });
    expect(a.puntos.map((p: { v: number }) => p.v)).toEqual([10, 301 / 60]);
  });
  it('si solo algunas, se analiza el total y se avisa', () => {
    const a = con([30, null]);
    expect(a).toMatchObject({ porDia: false, unidad: 'kWh' });
    expect(a.avisos.join(' ')).toMatch(/algunas filas/);
    expect(con([null, null]).avisos.join(' ')).not.toMatch(/días del período/);
  });
});

describe('valores raros', () => {
  const marcas = (v: number[]) => A.analizar(de(v)).puntos.map((p: { raro: boolean }) => p.raro);
  it('con menos de 5 datos no marca', () => {
    expect(marcas([10, 10, 10, 900])).toEqual([false, false, false, false]);
    expect(A.analizar(de([1, 2, 3, 4])).raros.regla).toBe('pocos');
  });
  it('más de 3,5 veces la MAD × 1,4826 (en el ejemplo: MAD 15, umbral 77,8365)', () => {
    const a = A.analizar(de(KWH));
    expect(a.raros).toMatchObject({ regla: 'mad', mad: 15 });
    expect(a.raros.umbral).toBeCloseTo(77.8365, 6); // Python: 3.5 * 1.4826 * 15
    expect(a.puntos.filter((p: { raro: boolean }) => p.raro).map((p: { etiqueta: string }) => p.etiqueta)).toEqual(['d10']);
    // mediana 10, MAD 1, umbral 5,1891
    expect(marcas([9, 10, 10, 11, 15.18])).toEqual([false, false, false, false, false]);
    expect(marcas([9, 10, 10, 11, 15.2]).at(-1)).toBe(true); // 5,2 contra 5,1891
  });
  it('con MAD 0, más del 40 % de la mediana', () => {
    expect(A.analizar(de([100, 100, 100, 100, 141])).raros).toMatchObject({ regla: '40', umbral: 40 });
    expect(marcas([100, 100, 100, 140, 100])).toEqual([false, false, false, false, false]);
    expect(marcas([-100, -100, -100, -100, -141]).at(-1)).toBe(true);
  });
  it('con MAD y mediana 0 no marca y lo dice', () => {
    const a = A.analizar(de([0, 0, 0, 0, 50]));
    expect(a.raros.regla).toBe('ninguna');
    expect(a.puntos.some((p: { raro: boolean }) => p.raro)).toBe(false);
  });
  it('dice cuánto se aleja; el porcentaje, solo si tiene sentido', () => {
    const texto = (v: number[], unidad: string) => A.analizar(de(v, { unidad })).raros.lista[0].texto;
    expect(texto(KWH, 'kWh')).toBe('212,5 kWh arriba del valor del medio (197,5 kWh), un 108 %');
    expect(texto([20, 20, 21, 19, 20, 2], 'V')).toBe('18 V abajo del valor del medio (20 V), un 90 %');
    expect(texto([20, 20, 21, 19, 20, 60], '°C')).not.toContain('%');
    expect(texto([20, 20, 21, 19, 20, 60], 'ºF')).not.toContain('%');
    expect(texto([20, 20, 21, 19, 20, 0], 'V')).not.toContain('%');
    expect(texto([-20, -20, -21, -19, -20, -60], 'V')).not.toContain('%');
  });
});

describe('tendencia', () => {
  const t = [0, 1, 2, 3, 4, 5, 6, 7];
  // Referencias: Python. S contando pares, varianza exacta de S sobre las 8! permutaciones (sin fórmula),
  // Z con corrección por continuidad; la pendiente, la mediana de las pendientes de todos los pares.
  it.each([
    ['con empates en los valores', t, [3, 5, 5, 4, 7, 7, 9, 8], 20, 63.3333333333, 2.3874672773, 0.7571428571, 'sube'],
    ['con fechas repetidas', [0, 1, 1, 2, 3, 3, 3, 4], [3, 5, 4, 4, 7, 6, 9, 9], 20, 58.9523809524, 2.4745881334, 1.5, 'sube'],
    ['que baja', t, [20, 18, 19, 15, 14, 11, 12, 9], -24, 65.3333333333, -2.845512041, -1.5357142857, 'baja'],
    ['puro vaivén', t, [5, 9, 4, 8, 5, 9, 4, 8], 0, 61.3333333333, 0, 0, 'vaiven'],
  ])('%s', (_, tiempos, y, S, varianza, z, pendiente, estado) => {
    const mk = A.mannKendall(tiempos, y);
    expect(mk.s).toBe(S);
    expect(mk.varianza).toBeCloseTo(varianza, 8);
    expect(mk.z).toBeCloseTo(z, 8);
    expect(A.theilSen(tiempos, y)).toBeCloseTo(pendiente, 8);
    expect(A.tendencia(tiempos, y).estado).toBe(estado);
  });
  it('con menos de 8 faltan datos; todo igual no se distingue', () => {
    expect(A.tendencia(t.slice(1), [1, 2, 3, 4, 5, 6, 7]).estado).toBe('faltan');
    expect(A.tendencia(t, Array(8).fill(4)).estado).toBe('vaiven');
    expect(A.tendencia(Array(8).fill(0), [1, 2, 3, 4, 5, 6, 7, 8]).estado).toBe('vaiven');
  });
  it('se calcula con todos los datos, raros incluidos, y usa la fecha', () => {
    expect(A.analizar(de([10, 11, 12, 13, 14, 15, 16, 900])).tendencia.estado).toBe('sube');
    const fechadas = [1, 3, 5, 7, 9, 11, 13, 15].map((d) => ({ ...de([d * 2])[0], fecha: `2026-01-${String(d).padStart(2, '0')}` }));
    expect(A.analizar(fechadas).tendencia).toMatchObject({ estado: 'sube', pendiente: 2 });
  });
  it('con series largas no traba la página', () => {
    const tiempos = Array.from({ length: 3000 }, (_, i) => i);
    const y = tiempos.map((i) => ((i * 7919) % 101) + i * 0.01);
    expect(A.mannKendall(tiempos, y).s).toBe(821782); // Python, contando todos los pares
    expect(A.theilSen(tiempos, y)).toBeCloseTo(0.01, 3);
    const enorme = Array.from({ length: 20000 }, (_, i) => i);
    const inicio = performance.now();
    expect(A.tendencia(enorme, enorme.map((i) => i % 977)).estado).toBeDefined();
    expect(performance.now() - inicio).toBeLessThan(3000);
  });
});

describe('conclusión', () => {
  const dicho = (datos: unknown[]) => {
    const a = A.analizar(datos);
    return { si: a.conclusion.join(' '), no: a.noConcluir.join(' '), n: a.conclusion.length };
  };
  it('dos o tres frases con lo calculado', () => {
    const c = dicho(de(KWH));
    expect(c.n).toBeGreaterThanOrEqual(2);
    expect(c.n).toBeLessThanOrEqual(3);
    expect(c.si).toContain('197,5 kWh');
    expect(c.si).toContain('no se distingue del vaivén');
    expect(c.si).toContain('d10');
    expect(dicho(de([1, 2, 3])).si).toContain('faltan datos');
  });
  it('lo que no se puede concluir depende del caso', () => {
    const consumo = dicho(de(KWH)).no;
    expect(consumo).toMatch(/causa/);
    expect(consumo).toMatch(/seguir igual/);
    expect(consumo).toMatch(/clima/);
    expect(consumo).toMatch(/días/);
    expect(consumo).not.toMatch(/instrumento|pocos datos/i);
    const sinTiempo = dicho(de(Array(30).fill(5))).no;
    expect(sinTiempo).toMatch(/clima.*no sé cuánto tiempo/);
    expect(sinTiempo).not.toMatch(/dos años hay|menos de dos años/);
    const dosAnios = Array.from({ length: 25 }, (_, i) => ({ ...de([5])[0], fecha: `${2024 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}-01` }));
    expect(dicho(dosAnios).no).not.toMatch(/clima/);
    expect(dicho(dosAnios.slice(0, 12)).no).toMatch(/menos de dos años/);
    expect(dicho(de(Array(12).fill(5), { dias: 61 })).no).not.toMatch(/clima|días/);
    const medicion = dicho(de([1, 2, 3], { unidad: 'V' })).no;
    expect(medicion).toMatch(/instrumento/);
    expect(medicion).toMatch(/pocos datos/i);
    expect(medicion).not.toMatch(/clima|días/);
  });
});

describe('panel y batería', () => {
  it('la cuenta del prototipo', () => {
    const r = A.panel('60', '3', '2', 0.5);
    expect(r.panel).toBeCloseTo(60 / (3 * 0.7), 10);
    expect(r.bateria).toBeCloseTo((60 * 2) / (0.5 * 0.9), 10);
    expect(A.panel('1,5', '12', '0.5', 0.8).bateria).toBeCloseTo((1.5 * 0.5) / 0.72, 10);
  });
  it.each([
    [['', '3', '2'], /Consumo diario/],
    [['0', '3', '2'], /Consumo diario/],
    [['60', '13', '2'], /Horas de sol/],
    [['60', 'x', '2'], /Horas de sol/],
    [['60', '3', '-1'], /Días sin sol/],
    [['1.234', '3', '2'], /Consumo diario/],
  ])('entrada inválida %j: dice cuál y no deja resultado', ([wh, horas, dias], mensaje) => {
    const r = A.panel(wh, horas, dias, 0.5);
    expect(r.error).toMatch(mensaje);
    expect(r.panel).toBeUndefined();
  });
});

describe('columnas del encabezado (revisión G1)', () => {
  const resumen = (t: string) => filas(t).map((f: Record<string, unknown>) => [f.nombre, f.que, f.valor]);
  it('los nombres obvios de medición separan las series', () => {
    for (const columna of ['Medición', 'Medida', 'Magnitud', 'Sensor']) {
      const f = filas(`Fecha;${columna};Valor\n2026-01-01;heladera;4\n2026-01-01;cocina;24`);
      expect(A.series(f), columna).toHaveLength(2);
    }
  });
  it('una sola columna de texto desconocida, sin «que», es la medición', () => {
    expect(resumen('Fecha;Ambiente;Valor\n2026-01-01;cocina;24\n2026-01-02;cocina;25')).toEqual([['', 'cocina', 24], ['', 'cocina', 25]]);
  });
  it('una primera columna desconocida que no es texto es el nombre', () => {
    expect(resumen('Año;Valor\n2024;310\n2025;290')).toEqual([['2024', '', 310], ['2025', '', 290]]);
    expect(resumen('Año,Valor\n2024,310')).toEqual([['2024', '', 310]]);
  });
  it.each([
    ['fecha;que;Ambiente;valor\n2026-01-01;t;cocina;1', '«Ambiente»'],
    ['Ambiente;Piso;valor\ncocina;bajo;1', '«Ambiente»'],
    ['Año;Mes;Valor\n2024;ene;1', '«Año»'],
    ['mes;valor;Nota\nene;1;ojo\nfeb;2;', '«Nota»'],
    ['mes;Temperatura 2;valor\nene;5;1', '«Temperatura 2»'],
    ['mes;valor;valor\nene;1;2', '«valor»'],
    ['mes;;valor\nene;dato;2', 'sin nombre'],
  ])('%j no carga nada y dice qué columna sobra', (texto, columna) => {
    const r = A.leerArchivo(texto);
    expect(r.filas).toBeUndefined();
    expect(r.errores[0]).toContain(columna);
    expect(r.errores[0]).toMatch(/fecha.*que.*nombre.*días.*valor.*unidad/);
  });
  it('una columna desconocida y vacía no estorba', () => {
    expect(resumen('nombre;valor;Observaciones;\na;1;;')).toEqual([['a', '', 1]]);
  });
  it('dice qué columna tomó para cada cosa', () => {
    expect(A.leerArchivo('Fecha;Sensor;Valor;Unidad\n2026-01-01;x;1;V').columnas).toBe('fecha: «Fecha»; medición: «Sensor»; valor: «Valor»; unidad: «Unidad»');
    expect(A.leerArchivo('mes;Consumo (kWh)\nene;1').columnas).toBe('nombre: «mes»; valor: «Consumo (kWh)»; unidad: kWh, por el encabezado');
    expect(A.leerArchivo('a;1').columnas).toBe('sin encabezado; nombre: la 1.ª columna; valor: la 2.ª columna');
    expect(A.leerArchivo('2026-01-01;t;1;V').columnas).toBe('sin encabezado; fecha: la 1.ª columna; medición: la 2.ª columna; valor: la 3.ª columna; unidad: la 4.ª columna');
  });
  it('los rótulos del formulario y los de una factura se entienden (m1)', () => {
    for (const dias of ['Días del período', 'Días facturados']) {
      expect(filas(`Mes;Consumo (kWh);${dias}\nene;300;30`)[0]).toMatchObject({ nombre: 'ene', valor: 300, dias: 30 });
    }
    expect(filas('valor\n1,5\n2,5').map((f: { valor: number }) => f.valor)).toEqual([1.5, 2.5]);
  });
  it('sin encabezado, las columnas vacías de una planilla no molestan (m2)', () => {
    expect(filas('05/03/2026;Tensión;4,9;V;;')[0]).toMatchObject({ que: 'Tensión', valor: 4.9, unidad: 'V' });
    expect(filas('05/03/2026;Tensión;4,9;;;')[0]).toMatchObject({ unidad: '' });
  });
});

describe('sin fechas para ordenar (revisión M2)', () => {
  const avisos = (t: string) => A.analizar(filas(t)).avisos.join(' ');
  const bajada = Array.from({ length: 12 }, (_, i) => `${String(12 - i).padStart(2, '0')}/01/26;${(12 - i) * 10}`).join('\n');
  it('con el año de dos cifras ordena por fecha', () => {
    expect(A.analizar(filas(bajada)).tendencia.estado).toBe('sube');
  });
  it('una fila sin fecha deja el orden del archivo y lo dice', () => {
    const a = A.analizar(filas(`fecha;valor\n${bajada}\n;5`));
    expect(a.avisos.join(' ')).toContain('No ordené por fecha: la línea 14 no tiene');
    expect(a.tendencia.estado).toBe('baja');
    expect(a.conclusion.join(' ')).toContain('según el orden del archivo');
  });
  it('sin ninguna fecha que entienda, también lo dice', () => {
    expect(avisos('05-03-2026;1\n04-03-2026;2')).toContain('Uso el orden del archivo');
    expect(avisos('2026-01-01;1\n2026-01-02;2')).toBe('');
  });
  it('lo cargado a mano no habla de un archivo', () => {
    const a = A.analizar(de([1, 2, 3, 4, 5, 6, 7, 8]), { deArchivo: false });
    expect(a.avisos).toEqual([]);
    expect(a.conclusion.join(' ')).toContain('según el orden en que están cargados');
  });
});

describe('lo que la revisión rompió sin que fallara nada (M3)', () => {
  it('el CSV que se baja escuda lo que una planilla tomaría como fórmula', () => {
    const datos = ['=1+1', '+54', '-x', '@a'].map((nombre) => ({ nombre, que: '', fecha: '', dias: null, valor: -1, unidad: '=V' }));
    expect(A.aCsv(datos)).toBe("\uFEFFnombre;valor;unidad\r\n'=1+1;-1;'=V\r\n'+54;-1;'=V\r\n'-x;-1;'=V\r\n'@a;-1;'=V\r\n");
  });
  it.each([[59, 'por día'], [60, 'por mes'], [1099, 'por mes'], [1100, 'por año']])('con %i días de lapso la pendiente va %s', (lapso, cada) => {
    const datos = [0, 1, 2, 3, 4, 5, 6, lapso].map((d, i) => ({ ...de([i])[0], fecha: new Date(Date.UTC(2020, 0, 1 + d)).toISOString().slice(0, 10) }));
    expect(A.analizar(datos).conclusion.join(' ')).toMatch(new RegExp(`sube .* ${cada}\\.`));
  });
});

describe('cómo se escribe (menores y capturas)', () => {
  it('las marcas del eje son números redondos que abarcan los datos', () => {
    expect(A.marcasEje(0, 410)).toEqual([0, 100, 200, 300, 400, 500]);
    expect(A.marcasEje(4, 12.5)).toEqual([4, 6, 8, 10, 12, 14]);
    expect(A.marcasEje(-0.3, 0.45)).toEqual([-0.4, -0.2, 0, 0.2, 0.4, 0.6]);
    expect(A.marcasEje(7, 7).length).toBeGreaterThan(1);
  });
  it('promedio, desvío y umbral, con a lo sumo un decimal más que los datos', () => {
    expect(A.analizar(de(KWH)).conclusion[0]).toContain('promedio, 222,3 kWh');
    expect(A.analizar(de(KWH)).decimales).toBe(1);
    expect(A.analizar(de([1.25, 2])).decimales).toBe(3);
    expect(A.analizar(de([300, 310], { dias: 31 })).decimales).toBe(2);
  });
  it('singulares y «cerca de 1» (m3)', () => {
    expect(A.analizar(de([1, 2, 3, 4, 5, 6, 7, 8])).conclusion.join(' ')).toContain('sube cerca de 1 kWh');
    expect(A.analizar(de([75, 75, 74, 76, 75, 127], { unidad: '' })).raros.lista[0].texto).toBe('52 arriba del valor del medio (75), un 69 %');
    expect(html).toContain("'consumos de 1 factura'");
  });
  it('en el eje, los nombres largos parecidos muestran lo que los distingue (m4)', () => {
    expect(A.nombresEje(['medición número 1', 'medición número 338'])).toEqual(['…1', '…338']);
    expect(A.nombresEje(['ene 26', 'feb 26'])).toEqual(['ene 26', 'feb 26']);
    expect(A.nombresEje(['heladera de la cocina', 'freezer'])).toEqual(['heladera …', 'freezer']);
    expect(A.nombresEje(['05/01/2026', '06/01/2026'])).toEqual(['05/01/26', '06/01/26']);
  });
  it('°C, ºC y ℃ son la misma unidad (m6)', () => {
    const s = A.series(filas('fecha;que;valor;unidad\n2026-01-01;t;1;°C\n2026-01-02;t;2;ºC\n2026-01-03;t;3;℃\n2026-01-04;t;4;° C'));
    expect(s).toHaveLength(1);
    expect(s[0].titulo).toBe('t (°C)');
  });
});

describe('una columna desconocida no siempre es la medición (revisión R1)', () => {
  const con = (columna: string, valores: string[]) => `fecha;${columna};valor\n${valores.map((v, i) => `2026-01-0${i + 1};${v};${i}`).join('\n')}`;
  it('lo es si sus valores se repiten', () => {
    expect(A.series(filas(con('Ambiente', ['cocina', 'living', 'cocina'])))).toHaveLength(2);
  });
  it.each([
    ['Ambiente', ['cocina', 'living', 'patio']],
    ['hora', ['10 h', '10 h', '11 h']],
    ['Horas', ['10 h', '10 h', '11 h']],
    ['Comentario', ['ok', 'ok', 'ok']],
    ['comentarios', ['ok', 'ok', 'ok']],
    ['NOTA', ['ok', 'ok', 'ok']],
    ['Notas', ['ok', 'ok', 'ok']],
    ['Observación', ['ok', 'ok', 'ok']],
    ['observaciones', ['ok', 'ok', 'ok']],
  ])('«%s» con %j no carga y dice qué hacer', (columna, valores) => {
    const [error] = errores(con(columna, valores));
    expect(error).toContain(`«${columna}»`);
    expect(error).toMatch(/[Bb]orrá.*otro nombre/);
  });
});

describe('fecha con hora', () => {
  const dia = (t: string) => A.leerFecha(t);
  it('cuenta la hora, con espacio o T, con o sin segundos, en los dos formatos', () => {
    for (const t of ['2026-03-05 14:30', '2026-03-05T14:30', '2026-03-05 14:30:00', '05/03/2026 14:30', '05/03/2026T14:30:00', '2026-03-05T14:30Z', '2026-03-05T14:30:00-03:00']) {
      expect(dia(t) - dia('2026-03-05'), t).toBeCloseTo(14.5 / 24, 8);
    }
    expect(dia('2026-03-05 00:00:36') - dia('2026-03-05')).toBeCloseTo(36 / 86400, 8);
  });
  it.each(['2026-03-05 24:00', '2026-03-05 12:60', '2026-03-05 12:00:61', '31/02/2026 10:00'])('%s no existe', (t) => {
    expect(dia(t)).toBeNull();
    expect(errores(`fecha;valor\n${t};1`)[0]).toMatch(/no es una fecha/);
  });
  it('el encabezado puede ser «fecha», «fecha y hora» o «fecha_hora»', () => {
    for (const columna of ['Fecha', 'Fecha y hora', 'fecha_hora']) {
      expect(filas(`${columna},valor\n2026-01-05 14:03,23.45`)[0]).toMatchObject({ fecha: '2026-01-05 14:03', valor: 23.45 });
    }
  });
  it('ordena, mide la pendiente y rotula con la hora', () => {
    const horas = [7, 0, 1, 2, 3, 4, 5, 6];
    const a = A.analizar(filas(`fecha;valor\n${horas.map((h) => `2026-01-05 0${h}:00;${h}`).join('\n')}`));
    expect(a.puntos.map((p: { v: number }) => p.v)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(a.puntos[1].etiqueta).toBe('05/01/2026 01:00');
    expect(a.conclusion.join(' ')).toContain('sube cerca de 1 por hora');
  });
  it('en el eje: la hora sola si es un solo día; si no, día y hora', () => {
    expect(A.nombresEje(['05/01/2026 01:00', '05/01/2026 02:00'])).toEqual(['01:00', '02:00']);
    expect(A.nombresEje(['05/01/2026 01:00', '06/01/2026 02:00'])).toEqual(['05/01 01:00', '06/01 02:00']);
  });
  it('una sola zona horaria en todo el archivo se ignora; si cambia, dice la línea', () => {
    expect(filas('fecha;valor\n2026-01-01T10:00-03:00;1\n2026-01-01T11:00-03:00;2\n2026-01-02;3')).toHaveLength(3);
    expect(filas('fecha;valor\n2026-01-01T10:00Z;1\n2026-01-01T11:00+00:00;2')).toHaveLength(2);
    for (const otra of ['Z', '-04:00', '']) {
      expect(errores(`fecha;valor\n2026-01-01T10:00-03:00;1\n2026-01-01T11:00${otra};2`)[0]).toMatch(/^Línea 3: .*zona horaria/);
    }
  });
});

describe('los decimales que traen los datos (revisión R2 y R3)', () => {
  const serie = (v: number[]) => A.analizar(de(v, { unidad: 'Hz' }));
  it('de 100 para arriba no se pierden', () => {
    const a = serie([100.25, 100.26, 100.27]);
    expect(a.conclusion[0]).toContain('el valor del medio es 100,26 Hz');
    expect(a.datosDec).toBe(2);
    expect([100.25, 100.27].map((v) => A.valor(v, a.datosDec))).toEqual(['100,25', '100,27']);
    expect(A.valor(197.5, 0)).toBe('197,5');
  });
  it('las marcas del eje llevan los decimales del paso', () => {
    for (const [lo, hi] of [[1000.01, 1000.03], [230.01, 230.04], [0.0000001, 0.0000004]]) {
      const textos = A.textosEje(A.marcasEje(lo, hi));
      expect(new Set(textos).size, textos.join(' ')).toBe(textos.length);
    }
    expect(A.textosEje([1000.01, 1000.015])).toEqual(['1.000,01', '1.000,015']);
  });
  it('la línea de la fila sin fecha es la del archivo', () => {
    const texto = 'fecha;que;valor\n2026-01-01;a;1\n2026-01-02;b;1\n;a;2';
    expect(A.analizar(A.series(filas(texto))[0].filas).avisos[0]).toContain('la línea 4 no tiene');
  });
});

describe('fecha con hora (revisión T1, T2 y T3)', () => {
  it('sin ninguna hora en los datos, la pendiente nunca va «por hora»', () => {
    const texto = (hora: string) => `fecha;valor\n${[20, 21, 22, 23, 24, 25, 26, 27].map((v, i) => `2026-01-0${i < 4 ? 5 : 6}${i === 0 ? hora : ''};${v}`).join('\n')}`;
    expect(A.analizar(filas(texto(''))).conclusion.join(' ')).toMatch(/sube .* por día\./);
    expect(A.analizar(filas(texto(' 00:00'))).conclusion.join(' ')).toMatch(/sube .* por hora\./);
  });
  it('sin encabezado, una primera columna que es toda fecha es la fecha', () => {
    const r = A.leerArchivo('2026-12-31 18:00;20\n2027-01-01T08:00:30Z;21'.replace('18:00;', '18:00Z;'));
    expect(r.filas.map((f: { nombre: string; fecha: string }) => [f.nombre, f.fecha])).toEqual([['', '2026-12-31 18:00Z'], ['', '2027-01-01T08:00:30Z']]);
    expect(r.columnas).toBe('sin encabezado; fecha: la 1.ª columna; valor: la 2.ª columna');
    expect(A.analizar(r.filas).puntos.map((p: { etiqueta: string }) => p.etiqueta)).toEqual(['31/12/2026 18:00', '01/01/2027 08:00:30']);
    expect(filas('2026-01-05;1\nenero;2')[0]).toMatchObject({ nombre: '2026-01-05', fecha: '' });
  });
  it('en el eje, con más de un año calendario la hora va con el año', () => {
    expect(A.nombresEje(['31/12/2026 18:00', '01/01/2027 08:00'])).toEqual(['31/12/26 18:00', '01/01/27 08:00']);
    expect(A.nombresEje(['30/12/2026 18:00', '31/12/2026 08:00'])).toEqual(['30/12 18:00', '31/12 08:00']);
  });
});
