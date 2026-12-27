// Lo puro de las pantallas de problemas (CONTRATO-V3 §4).
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  estadoDe, filtrarProblemas, guardarBorradorIdea, leerBorradorIdea, ordenarProblemas, pistasALaVista, tieneIdea, textoMarcadas, tituloSalidas, problemasDelTema,
} from '../src/lib/problemas';
import { anotarIdea, pausarProblema, pedirPista, verSalidas, resolverProblema } from '../src/progreso/acciones';
import { progresoVacio, VERSION_ACTUAL } from '../src/progreso/esquema';
import { almacenEnMemoria, CLAVE_PROBLEMAS_BORRADORES, CLAVE_PROGRESO, reiniciarProgreso } from '../src/progreso/importar';
import { ErrorVersionFutura } from '../src/progreso/migrar';

const est = (cambios: Partial<Parameters<typeof estadoDe>[0] & object> = {}) =>
  ({ ideas: [], pistas: 0, vioSalidas: false, estado: 'abierto' as const, actualizadoEn: '2026-12-27T00:00:00.000Z', ...cambios });
const idea = (texto: string) => ({ texto, en: '2026-12-27T00:00:00.000Z', noEstaba: false });

describe('estado de un problema', () => {
  it('sin nada guardado es "sin empezar"', () => {
    expect(estadoDe(undefined)).toBe('sin');
    expect(estadoDe(est())).toBe('sin');
  });
  it('con ideas, pistas o salidas vistas es "empezado"', () => {
    expect(estadoDe(est({ ideas: [idea('hielo')] }))).toBe('empezado');
    expect(estadoDe(est({ pistas: 1 }))).toBe('empezado');
    expect(estadoDe(est({ vioSalidas: true }))).toBe('empezado');
  });
  it('pausa y resuelto mandan', () => {
    expect(estadoDe(est({ estado: 'pausa' }))).toBe('pausa');
    expect(estadoDe(est({ estado: 'resuelto', ideas: [idea('x')] }))).toBe('resuelto');
  });
});

describe('habilitar pistas y salidas', () => {
  it('hace falta una idea que no esté en blanco', () => {
    expect(tieneIdea([])).toBe(false);
    expect(tieneIdea([idea('  \n ')])).toBe(false);
    expect(tieneIdea([idea(' '), idea('hielo')])).toBe(true);
  });
  it('las pistas a la vista son lo guardado o lo pedido ahora, sin pasarse de las que hay', () => {
    expect(pistasALaVista(0, 0, 3)).toBe(0);
    expect(pistasALaVista(2, 1, 3)).toBe(2);
    expect(pistasALaVista(1, 2, 3)).toBe(2);
    expect(pistasALaVista(9, 0, 3)).toBe(3);
  });
});

describe('lista', () => {
  const fichas = [
    { id: 'b', titulo: 'Beta', area: 'redes', minutos: 10 },
    { id: 'a', titulo: 'Alfa', area: 'energia', minutos: 20 },
    { id: 'c', titulo: 'Ce', area: 'energia', minutos: 10 },
  ];
  it('ordena por área, minutos y título', () => {
    expect(ordenarProblemas(fichas, ['energia', 'redes']).map((f) => f.id)).toEqual(['c', 'a', 'b']);
  });
  it('filtra por área y por estado', () => {
    const estados = { a: 'pausa' as const };
    expect(filtrarProblemas(fichas, { area: '', estado: '' }, estados)).toEqual(['b', 'a', 'c']);
    expect(filtrarProblemas(fichas, { area: 'energia', estado: '' }, estados)).toEqual(['a', 'c']);
    expect(filtrarProblemas(fichas, { area: '', estado: 'sin' }, estados)).toEqual(['b', 'c']);
    expect(filtrarProblemas(fichas, { area: 'redes', estado: 'pausa' }, estados)).toEqual([]);
    expect(filtrarProblemas([], { area: '', estado: '' }, {})).toEqual([]);
  });
});

describe('textos', () => {
  it('título de las salidas', () => {
    expect(tituloSalidas(3)).toBe('Tres salidas distintas');
    expect(tituloSalidas(4)).toBe('Cuatro salidas distintas');
    expect(tituloSalidas(5)).toBe('Cinco salidas distintas');
  });
  it('lo que se dice de las ideas marcadas', () => {
    expect(textoMarcadas(0)).toBe('Marcá las tuyas que no aparecen arriba.');
    expect(textoMarcadas(1)).toBe('1 de tus ideas no estaba. Vale la pena pensar cuánto gana y cuánto cuesta.');
    expect(textoMarcadas(2)).toBe('2 de tus ideas no estaban. Vale la pena pensar cuánto ganan y cuánto cuestan.');
  });
  it('los problemas de un tema', () => {
    const ps = [{ id: 'x', data: { temas: ['a/b', 'c/d'] } }, { id: 'y', data: { temas: ['c/d'] } }];
    expect(problemasDelTema(ps, 'a/b').map((p) => p.id)).toEqual(['x']);
    expect(problemasDelTema(ps, 'z/z')).toEqual([]);
  });
});

describe('retomar un problema en pausa', () => {
  const AHORA = new Date('2026-12-27T12:00:00.000Z');
  const enPausa = () => pausarProblema(pedirPista(anotarIdea(progresoVacio(), 'x', 'hielo', AHORA), 'x', 1, AHORA), 'x', AHORA);
  const estado = (p: ReturnType<typeof enPausa>) => p.problemas.x!.estado;
  it('pedir una pista o ver las salidas lo retoma', () => {
    expect(estado(enPausa())).toBe('pausa');
    expect(estado(pedirPista(enPausa(), 'x', 2, AHORA))).toBe('abierto');
    expect(estado(verSalidas(enPausa(), 'x', AHORA))).toBe('abierto');
    // también si las salidas ya se habían visto antes de la pausa
    expect(estado(verSalidas(pausarProblema(verSalidas(enPausa(), 'x', AHORA), 'x', AHORA), 'x', AHORA))).toBe('abierto');
  });
  it('uno resuelto sigue resuelto', () => {
    const r = resolverProblema(enPausa(), 'x', AHORA);
    expect(estado(verSalidas(pedirPista(r, 'x', 3, AHORA), 'x', AHORA))).toBe('resuelto');
  });
});

describe('borradores de ideas y reinicio', () => {
  afterEach(() => vi.unstubAllGlobals());
  const conLocalStorage = () => {
    const m = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) });
    return m;
  };
  it('se guardan por problema y lo vacío se borra', () => {
    const m = conLocalStorage();
    guardarBorradorIdea('a', 'media idea');
    guardarBorradorIdea('b', 'otra');
    expect(leerBorradorIdea('a')).toBe('media idea');
    guardarBorradorIdea('a', '  ');
    expect(leerBorradorIdea('a')).toBe('');
    expect(leerBorradorIdea('b')).toBe('otra');
    guardarBorradorIdea('b', '');
    expect(m.size).toBe(0);
  });
  it('sin almacenamiento o con basura no rompe', () => {
    expect(leerBorradorIdea('a')).toBe('');
    const m = conLocalStorage();
    m.set(CLAVE_PROBLEMAS_BORRADORES, '{roto');
    expect(leerBorradorIdea('a')).toBe('');
  });
  it('reiniciar el progreso borra también los borradores', async () => {
    conLocalStorage();
    guardarBorradorIdea('a', 'media idea');
    await reiniciarProgreso(almacenEnMemoria({ [CLAVE_PROGRESO]: progresoVacio() }));
    expect(leerBorradorIdea('a')).toBe('');
  });
  it('un progreso de una versión más nueva no se borra: avisa que hay que recargar', async () => {
    conLocalStorage();
    guardarBorradorIdea('a', 'media idea');
    const futuro = { ...progresoVacio(), version: VERSION_ACTUAL + 1 };
    const almacen = almacenEnMemoria({ [CLAVE_PROGRESO]: futuro });
    await expect(reiniciarProgreso(almacen)).rejects.toThrow(ErrorVersionFutura);
    await expect(reiniciarProgreso(almacen)).rejects.toThrow(/Recargá/);
    expect(almacen.datos.get(CLAVE_PROGRESO)).toEqual(futuro);
    expect(leerBorradorIdea('a')).toBe('media idea');
  });
});

describe('la misma idea dos veces (dos pestañas)', () => {
  const AHORA = new Date('2026-12-27T12:00:00.000Z');
  const textos = (p: ReturnType<typeof progresoVacio>) => p.problemas.x!.ideas.map((i) => i.texto);
  it('no se anota si es idéntica a la última, y sí si hubo otra en el medio', () => {
    const una = anotarIdea(progresoVacio(), 'x', 'hielo', AHORA);
    expect(textos(anotarIdea(una, 'x', ' hielo ', AHORA))).toEqual(['hielo']);
    expect(textos(anotarIdea(anotarIdea(una, 'x', 'otra', AHORA), 'x', 'hielo', AHORA))).toEqual(['hielo', 'otra', 'hielo']);
  });
  it('repetirla en un problema en pausa lo retoma', () => {
    const p = pausarProblema(anotarIdea(progresoVacio(), 'x', 'hielo', AHORA), 'x', AHORA);
    expect(anotarIdea(p, 'x', 'hielo', AHORA).problemas.x!.estado).toBe('abierto');
  });
});
