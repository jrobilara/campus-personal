// src/simuladores/props.ts — esquemas Zod de las props de los 29 simuladores (SIMULADORES.md §2 y CONTRATO-V2 §9).
// No importa `astro:content`: lo usan los envoltorios .astro, la regla I9 y Vitest.
import { z } from 'astro/zod';

const base = {
  consigna: z.string().trim().min(1, 'no puede estar vacía').max(240, 'máximo 240 caracteres'),
  titulo: z.string().trim().min(1).max(80, 'máximo 80 caracteres').optional(),
};
const semilla = z.number().int().optional();
const num = (min: number, max: number) => z.number().min(min).max(max);

// 2.1 SimFuncion
const funcionPreset = z.enum(['cuadratica', 'cubica', 'seno', 'exponencial', 'logistica', 'doble-pozo', 'error-cuadratico']);
export const propsSimFuncion = z.discriminatedUnion('modo', [
  z.strictObject({
    ...base, semilla, modo: z.literal('tangente'), funcion: funcionPreset,
    x0: z.number().optional(), mostrarSecante: z.boolean().optional(),
    rango: z.tuple([z.number(), z.number()]).optional(),
  }),
  z.strictObject({
    ...base, semilla, modo: z.literal('descenso'), funcion: z.enum(['cuadratica', 'doble-pozo', 'error-cuadratico']),
    x0: z.number().optional(), tasa: z.number().positive().optional(), pasosMax: z.number().int().min(1).max(500).optional(),
  }),
  z.strictObject({
    ...base, semilla, modo: z.literal('senal'),
    componentes: z.array(z.strictObject({ frecuencia: num(1, 20), amplitud: num(0, 2) })).min(1).max(3),
    ruido: num(0, 1).optional(), muestreo: z.boolean().optional(),
    frecuenciaMuestreo: num(2, 60).optional(), filtro: z.boolean().optional(),
  }),
]);

// 2.2 SimTransformacion2D
const fila = z.tuple([z.number(), z.number()]);
export const propsSimTransformacion2D = z.strictObject({
  ...base,
  preset: z.enum(['identidad', 'rotacion-90', 'escala', 'cizalla', 'reflexion', 'proyeccion']).optional(),
  matriz: z.tuple([fila, fila]).optional(),
  editable: z.boolean().optional(),
  mostrarAutovectores: z.boolean().optional(),
  vector: z.tuple([z.number(), z.number()]).optional(),
});

// 2.3 SimDistribucion
export const propsSimDistribucion = z.strictObject({
  ...base,
  distribucion: z.enum(['binomial', 'poisson', 'normal', 'exponencial', 'uniforme']),
  parametros: z
    .strictObject({
      n: z.number().int().min(1).max(100).optional(), p: num(0, 1).optional(), lambda: num(0.1, 20).optional(),
      mu: num(-5, 5).optional(), sigma: num(0.1, 5).optional(), a: z.number().optional(), b: z.number().optional(),
    })
    .optional(),
  mostrarIntervalo: z.boolean().optional(),
  aproximacionNormal: z.boolean().optional(),
  permitirCambiarDistribucion: z.boolean().optional(),
});

// 2.4 SimInferencia
const poblacion = z.enum(['uniforme', 'exponencial', 'bimodal', 'dado']);
export const propsSimInferencia = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, semilla, modo: z.literal('tcl'), poblacion, n: z.number().int().min(1).max(100).optional() }),
  z.strictObject({
    ...base, semilla, modo: z.literal('intervalos'), poblacion, n: z.number().int().min(2).max(100).optional(),
    confianza: z.union([z.literal(0.9), z.literal(0.95), z.literal(0.99)]).optional(),
  }),
  z.strictObject({
    ...base, semilla, modo: z.literal('ab'), tasaA: num(0.01, 0.99).optional(), tasaB: num(0.01, 0.99).optional(),
    nPorGrupo: z.number().int().min(100).max(20000).optional(),
    alfa: z.union([z.literal(0.01), z.literal(0.05), z.literal(0.1)]).optional(),
  }),
]);

// 2.5 SimBayes
export const propsSimBayes = z.strictObject({
  ...base,
  prevalencia: num(0.001, 0.5).optional(),
  sensibilidad: num(0.5, 0.999).optional(),
  especificidad: num(0.5, 0.999).optional(),
  poblacion: z.union([z.literal(1000), z.literal(10000)]).optional(),
  contexto: z.enum(['medico', 'alerta-seguridad', 'spam']).optional(),
});

// 2.6 SimDatos
const vista = z.enum(['tabla', 'histograma', 'caja', 'barras', 'lineas', 'dispersion', 'torta']);
export const propsSimDatos = z
  .strictObject({
    ...base, semilla,
    dataset: z.enum(['tickets-sucios', 'ventas-mensuales', 'latencias', 'anscombe', 'confusora-temperatura', 'horas-y-notas']),
    vistas: z.array(vista).min(1).max(4),
    vistaInicial: vista.optional(),
    limpieza: z.boolean().optional(),
    regresion: z.boolean().optional(),
    veredictos: z
      .partialRecord(vista, z.strictObject({ nota: z.enum(['bien', 'regular', 'mal']), porque: z.string().trim().min(1) }))
      .optional(),
  })
  .superRefine((p, ctx) => {
    if (p.vistaInicial && !p.vistas.includes(p.vistaInicial)) {
      ctx.addIssue({ code: 'custom', path: ['vistaInicial'], message: 'vistaInicial tiene que estar en vistas' });
    }
  });

// 2.7 SimTablaSQL
export const propsSimTablaSQL = z
  .strictObject({
    ...base,
    tabla: z.enum(['ventas', 'tickets', 'logins']),
    operacion: z.enum(['group-by', 'ventana']),
    funcion: z.enum(['count', 'sum', 'avg', 'max', 'row_number', 'rank', 'lag', 'suma-acumulada', 'promedio-movil']).optional(),
    particionarPor: z.string().min(1).optional(),
    ordenarPor: z.string().min(1).optional(),
    marco: z.number().int().min(1).max(5).optional(),
    editable: z.boolean().optional(),
  })
  .superRefine((p, ctx) => {
    if (!p.funcion) return;
    const agregadas = ['count', 'sum', 'avg', 'max'];
    const ok = p.operacion === 'group-by' ? agregadas.includes(p.funcion) : !agregadas.includes(p.funcion);
    if (!ok) {
      ctx.addIssue({
        code: 'custom', path: ['funcion'],
        message: p.operacion === 'group-by' ? 'group-by admite count, sum, avg o max' : 'ventana admite row_number, rank, lag, suma-acumulada o promedio-movil',
      });
    }
  });

// 2.8 SimFlujo
export const propsSimFlujo = z.discriminatedUnion('modo', [
  z.strictObject({
    ...base, semilla, modo: z.literal('balanceador'),
    servidores: z.number().int().min(1).max(8).optional(),
    algoritmo: z.enum(['round-robin', 'menos-conexiones', 'aleatorio']).optional(),
    tasaLlegada: z.number().positive().optional(), capacidadPorServidor: z.number().positive().optional(),
    servidorLento: z.boolean().optional(), cache: z.boolean().optional(), aciertoCache: num(0, 0.95).optional(),
  }),
  z.strictObject({
    ...base, semilla, modo: z.literal('cola'),
    tasaLlegada: z.number().positive().optional(), consumidores: z.number().int().min(1).optional(),
    tiempoProceso: z.number().positive().optional(), capacidadCola: z.number().int().min(1).optional(),
    etiquetas: z.enum(['mensajes', 'tickets']).optional(), slaMinutos: z.number().positive().optional(), kb: z.boolean().optional(),
  }),
  z.strictObject({ ...base, semilla, modo: z.literal('sincrono-vs-asincrono'), latenciaServicioB: num(50, 3000).optional() }),
  z.strictObject({
    ...base, semilla, modo: z.literal('cadena'),
    saltos: z.number().int().min(1).max(8).optional(), latenciaPorSalto: z.number().positive().optional(),
    disponibilidadPorServicio: num(0.9, 0.99999).optional(),
  }),
]);

// 2.9 SimMaquinaEstados
export const propsSimMaquinaEstados = z.strictObject({
  ...base, semilla,
  preset: z.enum(['circuit-breaker', 'unidad-systemd', 'proceso-linux', 'contenedor-docker', 'incidente-itil']),
  mostrarLog: z.boolean().optional(),
});

// 2.10 SimSerieTemporal
export const propsSimSerieTemporal = z.discriminatedUnion('modo', [
  z.strictObject({
    ...base, semilla, modo: z.literal('alertas'),
    escenario: z.enum(['pico-breve', 'fuga-memoria', 'disco-llenandose', 'carga-sostenida']),
    nucleos: z.number().int().min(1).max(64).optional(), umbral: z.number().optional(), duracionMin: num(0, 30).optional(),
  }),
  z.strictObject({
    ...base, semilla, modo: z.literal('respaldo'),
    frecuenciaHoras: num(1, 48).optional(), rpoObjetivoHoras: z.number().positive().optional(),
    rtoObjetivoHoras: z.number().positive().optional(), duracionRestauracionHoras: num(0.5, 12).optional(),
    respaldoProbado: z.boolean().optional(),
  }),
]);

// 2.11 SimGrafo
export const propsSimGrafo = z
  .strictObject({
    ...base, semilla,
    grafo: z.enum(['red-ciudad', 'dependencias-paquetes', 'microservicios-tienda', 'cadena-red']),
    modo: z.enum(['recorrido', 'camino-minimo', 'orden-topologico', 'propagar-falla', 'buscar-falla']),
  })
  .superRefine((p, ctx) => {
    const validos: Record<string, string[]> = {
      'red-ciudad': ['recorrido', 'camino-minimo'],
      'dependencias-paquetes': ['orden-topologico'],
      'microservicios-tienda': ['propagar-falla'],
      'cadena-red': ['buscar-falla'],
    };
    if (!validos[p.grafo]!.includes(p.modo)) {
      ctx.addIssue({ code: 'custom', path: ['modo'], message: `el grafo "${p.grafo}" admite los modos: ${validos[p.grafo]!.join(', ')}` });
    }
  });

// 2.12 SimMatrizPrioridad
const sla = z.strictObject({ respuestaMin: z.number().positive(), resolucionMin: z.number().positive() });
export const propsSimMatrizPrioridad = z.strictObject({
  ...base,
  tickets: z.enum(['mesa-lunes', 'caida-parcial']).optional(),
  slas: z.strictObject({ P1: sla, P2: sla, P3: sla, P4: sla, P5: sla }).optional(),
});

// ---------- v2 (CONTRATO-V2 §9.1): los valores por defecto viven en el esquema ----------
const ent = (min: number, max: number) => z.number().int().min(min).max(max);
const semillaV2 = z.number().int().default(42);
const refF = z.string().max(30).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'id de una fuente del frontmatter');

export const propsSimCircuito = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('ohm'), tension: num(0.5, 24).default(12), resistencia: num(1, 1e6).default(4000) }),
  z.strictObject({ ...base, modo: z.literal('divisor'), tension: num(0.5, 24).default(12), r1: num(1, 1e6).default(1000), r2: num(1, 1e6).default(2000), carga: num(10, 1e6).nullable().default(null) }),
  z.strictObject({ ...base, modo: z.literal('serie-paralelo'), tension: num(0.5, 24).default(9), resistencias: z.array(num(1, 1e6)).min(2).max(4).default([100, 200, 300]), conexion: z.enum(['serie', 'paralelo']).default('serie') }),
  z.strictObject({ ...base, modo: z.literal('led'), tension: num(3, 12).default(5), caida: num(1.6, 3.6).default(2), corrienteMa: num(1, 30).default(10), resistencia: num(10, 10000).default(330) }),
]);

export const propsSimTransitorio = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('rc'), tension: num(1, 12).default(5), resistencia: num(100, 1e6).default(10000), capacidadUf: num(0.01, 4700).default(100), fase: z.enum(['carga', 'descarga']).default('carga') }),
  z.strictObject({ ...base, modo: z.literal('rl'), tension: num(1, 12).default(12), resistencia: num(1, 10000).default(100), inductanciaMh: num(0.1, 10000).default(100), fase: z.enum(['carga', 'descarga']).default('carga') }),
  z.strictObject({ ...base, modo: z.literal('filtro'), tipo: z.enum(['pasa-bajos', 'pasa-altos']).default('pasa-bajos'), resistencia: num(10, 1e6).default(1000), capacidadNf: num(0.1, 1e5).default(100), frecuencia: num(1, 1e6).default(1000) }),
]);

export const propsSimAlterna = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('rlc'), tensionEficaz: num(1, 24).default(10), resistencia: num(1, 10000).default(100), inductanciaMh: num(0.1, 10000).default(100), capacidadUf: num(0.01, 4700).default(10), frecuencia: num(1, 10000).default(50) }),
  z.strictObject({ ...base, modo: z.literal('potencia'), tensionEficaz: num(100, 400).default(220), frecuencia: z.union([z.literal(50), z.literal(60)]).default(50), potenciaKw: num(0.1, 20).default(2), factorPotencia: num(0.3, 1).default(0.7), capacitorUf: num(0, 1000).default(0) }),
  z.strictObject({ ...base, modo: z.literal('trifasica'), tensionFase: num(100, 400).default(220), resistencias: z.tuple([num(5, 1000).nullable(), num(5, 1000).nullable(), num(5, 1000).nullable()]).default([48.4, 48.4, 48.4]) }),
]);

export const propsSimSemiconductor = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('diodo'), tension: num(-5, 12).default(5), resistencia: num(10, 10000).default(330) }),
  z.strictObject({ ...base, modo: z.literal('rectificador'), tensionEficaz: num(3, 12).default(12), tipo: z.enum(['media-onda', 'puente']).default('puente'), capacidadUf: num(0, 4700).default(1000), corrienteMa: num(1, 1000).default(100) }),
  z.strictObject({ ...base, modo: z.literal('mosfet'), tensionPuerta: num(0, 12).default(5), tensionUmbral: num(0.5, 4).default(2), k: num(0.01, 5).default(0.5), tensionFuente: num(3, 12).default(12), resistencia: num(1, 10000).default(100) }),
  z.strictObject({ ...base, modo: z.literal('opamp'), configuracion: z.enum(['inversor', 'no-inversor', 'seguidor', 'comparador']).default('inversor'), rEntrada: num(100, 1e6).default(1000), rRealimentacion: num(100, 1e6).default(10000), entrada: num(-5, 5).default(0.5), alimentacion: num(3, 12).default(12) }),
]);

export const propsSimLogica = z
  .discriminatedUnion('modo', [
    z.strictObject({ ...base, modo: z.literal('compuertas'), compuerta: z.enum(['and', 'or', 'not', 'nand', 'nor', 'xor', 'xnor']).default('and'), a: z.boolean().default(false), b: z.boolean().default(false) }),
    z.strictObject({ ...base, modo: z.literal('sumador'), bits: ent(1, 8).default(4), a: ent(0, 255).default(5), b: ent(0, 255).default(3), acarreoInicial: z.boolean().default(false) }),
    z.strictObject({ ...base, modo: z.literal('flip-flop'), tipo: z.enum(['sr', 'd', 'jk', 't']).default('d') }),
    z.strictObject({ ...base, modo: z.literal('contador'), bits: ent(2, 4).default(3), modulo: ent(2, 16).optional(), sentido: z.enum(['sube', 'baja']).default('sube') }),
  ])
  .superRefine((p, ctx) => {
    if (p.modo === 'sumador') (['a', 'b'] as const).forEach((c) => {
      if (p[c] >= 2 ** p.bits) ctx.addIssue({ code: 'custom', path: [c], message: `no entra en ${p.bits} bits (máximo ${2 ** p.bits - 1})` });
    });
    if (p.modo === 'contador' && p.modulo !== undefined && p.modulo > 2 ** p.bits) ctx.addIssue({ code: 'custom', path: ['modulo'], message: `con ${p.bits} bits el módulo máximo es ${2 ** p.bits}` });
  });

export const propsSimMuestreo = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('adc'), bits: ent(1, 12).default(8), referencia: num(1, 5).default(5), entrada: num(0, 5).default(3.3) }),
  z.strictObject({ ...base, modo: z.literal('aliasing'), frecuencia: num(1, 40).default(10), frecuenciaMuestreo: num(2, 100).default(12) }),
  z.strictObject({ ...base, modo: z.literal('pwm'), cicloUtil: num(0, 100).default(25), frecuencia: num(1, 20000).default(1000), tension: num(1, 12).default(5) }),
]);

export const propsSimRedElectrica = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('balance'), baseMw: num(100, 50000).default(20000), inerciaS: num(1, 10).default(5), escalonMw: num(-5000, 5000).default(1000), estatismo: num(0.02, 0.1).default(0.05), constanteTurbinaS: num(1, 20).default(8), corteAutomatico: z.boolean().default(false), umbralCorteHz: num(47, 49.8).default(49), porcentajeCorte: num(1, 20).default(5) }),
  z.strictObject({ ...base, modo: z.literal('transporte'), potenciaMw: num(1, 2000).default(100), tensionKv: z.union([z.literal(13.2), z.literal(33), z.literal(66), z.literal(132), z.literal(220), z.literal(330), z.literal(500)]).default(132), resistenciaOhm: num(0.1, 100).default(10), factorPotencia: num(0.7, 1).default(1) }),
  z.strictObject({ ...base, modo: z.literal('solar-bateria'), panelesKwp: num(0, 10).default(2), bateriaKwh: num(0, 20).default(5), rendimientoSistema: num(0.5, 1).default(0.75), eficienciaBateria: num(0.6, 1).default(0.9) }),
]);

export const propsSimBits = z
  .discriminatedUnion('modo', [
    z.strictObject({ ...base, modo: z.literal('entero'), bits: z.union([z.literal(8), z.literal(16)]).default(8), valor: ent(-32768, 32767).default(-5), sumando: ent(-32768, 32767).optional() }),
    z.strictObject({ ...base, modo: z.literal('flotante'), valor: num(-1e38, 1e38).default(0.1) }),
    z.strictObject({ ...base, modo: z.literal('subred'), ip: z.ipv4('dirección IPv4, ej. "192.168.10.77"').default('192.168.10.77'), prefijo: ent(8, 32).default(26) }),
    z.strictObject({ ...base, modo: z.literal('trama'), caracter: z.string().regex(/^[\x20-\x7e]$/, 'un solo carácter ASCII imprimible').default('A'), baudios: z.union([z.literal(9600), z.literal(19200), z.literal(57600), z.literal(115200)]).default(9600), paridad: z.enum(['ninguna', 'par', 'impar']).default('ninguna'), bitsParada: z.union([z.literal(1), z.literal(2)]).default(1) }),
  ])
  .superRefine((p, ctx) => {
    if (p.modo !== 'entero') return;
    const max = 2 ** (p.bits - 1);
    (['valor', 'sumando'] as const).forEach((c) => {
      const v = p[c];
      if (v !== undefined && (v < -max || v >= max)) ctx.addIssue({ code: 'custom', path: [c], message: `fuera del rango con signo de ${p.bits} bits (${-max} a ${max - 1})` });
    });
  });

const funcionCosto = z.enum(['1', 'log n', 'n', 'n log n', 'n²', '2ⁿ']);
export const propsSimAlgoritmo = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('ordenar'), algoritmo: z.enum(['burbuja', 'insercion', 'mezcla', 'rapido']).default('burbuja'), datos: z.array(ent(1, 99)).min(3).max(12).default([5, 2, 8, 1, 9, 3]) }),
  z.strictObject({ ...base, modo: z.literal('buscar'), metodo: z.enum(['lineal', 'binaria']).default('binaria'), n: ent(8, 1000).default(64), objetivo: ent(1, 1000).default(50) }),
  z.strictObject({ ...base, modo: z.literal('crecimiento'), n: ent(1, 1000).default(20), funciones: z.array(funcionCosto).min(2).max(6).default(['log n', 'n', 'n log n', 'n²', '2ⁿ']) }),
  z.strictObject({ ...base, modo: z.literal('estructura'), estructura: z.enum(['pila', 'cola', 'arbol-binario', 'tabla-hash']).default('arbol-binario'), datos: z.array(ent(1, 99)).min(1).max(12).default([50, 30, 70, 20, 40, 60, 80]), cubetas: ent(3, 13).default(7) }),
]);

export const propsSimMemoria = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('cache'), lado: z.union([z.literal(8), z.literal(16), z.literal(32)]).default(16), lineas: z.union([z.literal(4), z.literal(8), z.literal(16), z.literal(32)]).default(8), bytesPorLinea: z.union([z.literal(8), z.literal(16), z.literal(32), z.literal(64)]).default(16), vias: z.union([z.literal(1), z.literal(2), z.literal(4)]).default(1), recorrido: z.enum(['filas', 'columnas']).default('filas') }),
  z.strictObject({ ...base, modo: z.literal('paginas'), algoritmo: z.enum(['fifo', 'lru', 'optimo']).default('fifo'), marcos: ent(1, 7).default(3), secuencia: z.array(ent(0, 9)).min(4).max(24).default([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]) }),
  z.strictObject({
    ...base, modo: z.literal('planificador'), algoritmo: z.enum(['fcfs', 'sjf', 'srtf', 'round-robin']).default('fcfs'), quantum: ent(1, 10).default(4),
    procesos: z.array(z.strictObject({ nombre: z.string().min(1).max(4), llegada: ent(0, 30), rafaga: ent(1, 20) })).min(2).max(6)
      .default([{ nombre: 'P1', llegada: 0, rafaga: 8 }, { nombre: 'P2', llegada: 1, rafaga: 4 }, { nombre: 'P3', llegada: 2, rafaga: 9 }, { nombre: 'P4', llegada: 3, rafaga: 5 }]),
  }),
]);

export const propsSimAprendizaje = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, semilla: semillaV2, modo: z.literal('sobreajuste'), grado: ent(1, 11).default(3), ruido: num(0, 1).default(0.25) }),
  z.strictObject({ ...base, modo: z.literal('arbol'), criterio: z.enum(['entropia', 'gini']).default('entropia'), profundidadMax: ent(0, 3).default(1) }),
  z.strictObject({ ...base, semilla: semillaV2, modo: z.literal('red'), problema: z.enum(['and', 'or', 'xor']).default('xor'), neuronas: ent(1, 6).default(4), tasa: num(0.1, 10).default(2) }),
  z.strictObject({ ...base, semilla: semillaV2, modo: z.literal('genetico'), poblacion: ent(4, 50).default(20), largo: ent(8, 32).default(20), mutacion: num(0, 0.5).default(0.02), elitismo: z.boolean().default(true) }),
  z.strictObject({
    ...base, semilla: semillaV2, modo: z.literal('temperatura'), temperatura: num(0.1, 3).default(1), topP: num(0.1, 1).default(1),
    opciones: z.array(z.strictObject({ texto: z.string().trim().min(1).max(20), puntaje: num(-10, 10) })).min(2).max(8)
      .default([{ texto: 'mate', puntaje: 2 }, { texto: 'café', puntaje: 1 }, { texto: 'té', puntaje: 0.5 }, { texto: 'nafta', puntaje: 0 }]),
  }),
]);

export const propsSimCripto = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('hash'), textoA: z.string().max(60).default('hola'), textoB: z.string().max(60).default('holb') }),
  z.strictObject({ ...base, modo: z.literal('diffie-hellman'), p: z.union([z.literal(23), z.literal(47), z.literal(97)]).default(23), secretoA: ent(2, 95).default(6), secretoB: ent(2, 95).default(15) }),
  z.strictObject({ ...base, modo: z.literal('rsa'), clave: z.enum(['61x53', '11x13', '17x11']).default('61x53'), mensaje: ent(2, 142).default(65) }),
]);

export const propsSimMovimiento = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('proyectil'), velocidad: num(1, 50).default(20), angulo: num(5, 85).default(45), gravedad: num(1.6, 25).default(9.81), rozamientoAire: z.boolean().default(false) }),
  z.strictObject({ ...base, modo: z.literal('plano'), angulo: num(0, 60).default(30), mu: num(0, 1).default(0.2), masa: num(0.1, 20).default(1), largo: num(1, 20).default(5) }),
  z.strictObject({ ...base, modo: z.literal('oscilador'), masa: num(0.1, 10).default(1), rigidez: num(1, 200).default(25), amortiguamiento: num(0, 40).default(1), amplitud: num(0.05, 1).default(0.5) }),
]);

export const propsSimEscala = z.strictObject({
  ...base,
  unidad: z.string().trim().min(1).max(12), // "s", "m", "W", "bytes"
  items: z.array(z.strictObject({ nombre: z.string().trim().min(1).max(50), valor: z.number().positive(), f: refF, nota: z.string().trim().max(160).optional() })).min(3).max(14),
});

export const propsSimLineaTiempo = z
  .strictObject({
    ...base,
    eventos: z.array(z.strictObject({
      id: z.string().max(40).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'id en kebab-case'),
      anio: ent(-3000, 2100), fecha: z.string().trim().max(30).optional(), // "20 de julio de 1969"
      titulo: z.string().trim().min(1).max(70), detalle: z.string().trim().min(1).max(280),
      conecta: z.array(z.string()).max(3).default([]), f: refF,
    })).min(4).max(16),
  })
  .superRefine((p, ctx) => {
    const anios = new Map(p.eventos.map((e) => [e.id, e.anio]));
    if (anios.size !== p.eventos.length) ctx.addIssue({ code: 'custom', path: ['eventos'], message: 'hay ids de evento repetidos' });
    p.eventos.forEach((e, i) => {
      if (i > 0 && e.anio < p.eventos[i - 1]!.anio) ctx.addIssue({ code: 'custom', path: ['eventos', i, 'anio'], message: 'los eventos van en orden cronológico' });
      e.conecta.forEach((c, j) => {
        const a = anios.get(c);
        if (a === undefined || c === e.id || a > e.anio) ctx.addIssue({ code: 'custom', path: ['eventos', i, 'conecta', j], message: `"${c}" tiene que ser el id de un evento anterior` });
      });
    });
  });

// SPEC-2. PENDIENTE: las props definitivas las define un anexo del contrato; por ahora, solo consigna y modo.
// PLAN-spec2 (d): señales y control.
export const propsSimSenal = z
  .discriminatedUnion('modo', [
    z.strictObject({ ...base, modo: z.literal('convolucion'), entrada: z.enum(['impulso', 'pulso', 'escalon']).default('pulso'), largoPulso: ent(1, 16).default(5), respuesta: z.enum(['promedio', 'exponencial']).default('promedio'), largoRespuesta: ent(1, 16).default(5), a: num(0.1, 0.95).default(0.8) }),
    z.strictObject({ ...base, modo: z.literal('espectro'), onda: z.enum(['cuadrada', 'triangular', 'diente']).default('cuadrada'), armonicos: ent(1, 49).default(9), frecuencia: num(1, 20000).default(50) }),
    z.strictObject({ ...base, modo: z.literal('modulacion'), tipo: z.enum(['am', 'fm']).default('am'), indice: num(0, 8).default(0.5), portadoraKhz: num(100, 2000).default(1000), moduladoraKhz: num(0.1, 20).default(5) }),
    z.strictObject({ ...base, modo: z.literal('linea'), z0: num(10, 600).default(50), cargaOhm: num(0, 10000).nullable().default(100), frecuenciaMhz: num(1, 3000).default(100), largoM: num(0.01, 100).default(1), factorVelocidad: num(0.5, 1).default(0.66) }),
  ])
  .superRefine((p, ctx) => {
    if (p.modo === 'modulacion' && p.tipo === 'am' && p.indice > 2) ctx.addIssue({ code: 'custom', path: ['indice'], message: 'en AM el índice llega hasta 2 (con más de 1 ya hay sobremodulación)' });
  });
export const propsSimControl = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('lazo'), lazo: z.enum(['abierto', 'cerrado']).default('cerrado'), kp: num(0.1, 50).default(4), gananciaPlanta: num(0.1, 10).default(1), tauS: num(1, 60).default(10), referencia: num(0, 100).default(50), perturbacion: num(-20, 20).default(-10) }),
  z.strictObject({ ...base, modo: z.literal('pid'), kp: num(0, 20).default(3), ki: num(0, 5).default(0.3), kd: num(0, 10).default(0), gananciaPlanta: num(0.1, 10).default(1), tauS: num(1, 20).default(10), retardoS: num(0, 5).default(2), limite: num(1, 20).default(10), antiWindup: z.boolean().default(true) }),
]);

export const ESQUEMAS_SIMULADORES = {
  SimFuncion: propsSimFuncion,
  SimTransformacion2D: propsSimTransformacion2D,
  SimDistribucion: propsSimDistribucion,
  SimInferencia: propsSimInferencia,
  SimBayes: propsSimBayes,
  SimDatos: propsSimDatos,
  SimTablaSQL: propsSimTablaSQL,
  SimFlujo: propsSimFlujo,
  SimMaquinaEstados: propsSimMaquinaEstados,
  SimSerieTemporal: propsSimSerieTemporal,
  SimGrafo: propsSimGrafo,
  SimMatrizPrioridad: propsSimMatrizPrioridad,
  SimCircuito: propsSimCircuito,
  SimTransitorio: propsSimTransitorio,
  SimAlterna: propsSimAlterna,
  SimSemiconductor: propsSimSemiconductor,
  SimLogica: propsSimLogica,
  SimMuestreo: propsSimMuestreo,
  SimRedElectrica: propsSimRedElectrica,
  SimBits: propsSimBits,
  SimAlgoritmo: propsSimAlgoritmo,
  SimMemoria: propsSimMemoria,
  SimAprendizaje: propsSimAprendizaje,
  SimCripto: propsSimCripto,
  SimMovimiento: propsSimMovimiento,
  SimEscala: propsSimEscala,
  SimLineaTiempo: propsSimLineaTiempo,
  SimSenal: propsSimSenal,
  SimControl: propsSimControl,
} as const;

export type NombreSimulador = keyof typeof ESQUEMAS_SIMULADORES;
/** Catálogo de nombres para la regla I9 de integridad. */
export const NOMBRES_SIMULADORES = Object.keys(ESQUEMAS_SIMULADORES) as NombreSimulador[];

/**
 * Valida las props de un simulador. Si son inválidas, tira un Error con el archivo del tema,
 * el simulador y la prop (`[contenido] <archivo> → <Sim>.<prop>: …`).
 */
export function validarPropsSimulador(nombre: NombreSimulador, props: unknown, archivo = 'tema.mdx'): Record<string, unknown> {
  const r = ESQUEMAS_SIMULADORES[nombre].safeParse(props);
  if (r.success) return r.data as Record<string, unknown>;
  const lineas = r.error.issues.map((i) => {
    const prop = i.path.length ? i.path.join('.') : '(props)';
    return `[contenido] ${archivo} → <${nombre}> prop "${prop}": ${i.message}`;
  });
  throw new Error(lineas.join('\n'));
}

// Tipos de props de cada isla (las islas importan estos, no cambian el contrato).
export type PropsSimFuncion = z.infer<typeof propsSimFuncion>;
export type PropsSimTransformacion2D = z.infer<typeof propsSimTransformacion2D>;
export type PropsSimDistribucion = z.infer<typeof propsSimDistribucion>;
export type PropsSimInferencia = z.infer<typeof propsSimInferencia>;
export type PropsSimBayes = z.infer<typeof propsSimBayes>;
export type PropsSimDatos = z.infer<typeof propsSimDatos>;
export type PropsSimTablaSQL = z.infer<typeof propsSimTablaSQL>;
export type PropsSimFlujo = z.infer<typeof propsSimFlujo>;
export type PropsSimMaquinaEstados = z.infer<typeof propsSimMaquinaEstados>;
export type PropsSimSerieTemporal = z.infer<typeof propsSimSerieTemporal>;
export type PropsSimGrafo = z.infer<typeof propsSimGrafo>;
export type PropsSimMatrizPrioridad = z.infer<typeof propsSimMatrizPrioridad>;
export type PropsSimCircuito = z.infer<typeof propsSimCircuito>;
export type PropsSimTransitorio = z.infer<typeof propsSimTransitorio>;
export type PropsSimAlterna = z.infer<typeof propsSimAlterna>;
export type PropsSimSemiconductor = z.infer<typeof propsSimSemiconductor>;
export type PropsSimLogica = z.infer<typeof propsSimLogica>;
export type PropsSimMuestreo = z.infer<typeof propsSimMuestreo>;
export type PropsSimRedElectrica = z.infer<typeof propsSimRedElectrica>;
export type PropsSimBits = z.infer<typeof propsSimBits>;
export type PropsSimAlgoritmo = z.infer<typeof propsSimAlgoritmo>;
export type PropsSimMemoria = z.infer<typeof propsSimMemoria>;
export type PropsSimAprendizaje = z.infer<typeof propsSimAprendizaje>;
export type PropsSimCripto = z.infer<typeof propsSimCripto>;
export type PropsSimMovimiento = z.infer<typeof propsSimMovimiento>;
export type PropsSimEscala = z.infer<typeof propsSimEscala>;
export type PropsSimLineaTiempo = z.infer<typeof propsSimLineaTiempo>;
export type PropsSimSenal = z.infer<typeof propsSimSenal>;
export type PropsSimControl = z.infer<typeof propsSimControl>;
