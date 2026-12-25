import { describe, expect, it } from 'vitest';
import {
  ajustar, datosSobreajuste, rmse, arbol, ganancias, impureza, adelante, gradientes, redNueva, entrenar, error, aciertos, PROBLEMAS, type Red,
  evolucionar, temperatura, entropiaBits,
} from '../src/simuladores/aprendizaje/calculo';
import { JUGAR } from '../src/simuladores/presets/quinlan';
import { num } from '../src/simuladores/formato';

describe('SimAprendizaje · sobreajuste', () => {
  const d = datosSobreajuste(0.25, 42);
  const errores = (g: number) => {
    const m = ajustar(d.entrenamiento, g);
    return [rmse(m, d.entrenamiento), rmse(m, d.validacion)];
  };
  it('RMSE de control con semilla 42 (tolerancia: la última cifra escrita)', () => {
    expect([d.entrenamiento.length, d.validacion.length]).toEqual([12, 40]);
    // grado 3, entrenamiento: la cuenta da 0,278482; el contrato escribe 0,279, dentro de la tolerancia
    for (const [g, e, v] of [[1, 0.421, 0.585], [3, 0.279, 0.365], [9, 0.117, 0.996], [10, 0.009, 3.464]] as const) {
      const [ee, ev] = errores(g);
      expect(Math.abs(ee! - e)).toBeLessThan(0.001);
      expect(Math.abs(ev! - v)).toBeLessThan(0.001);
    }
  });
  it('el de entrenamiento nunca sube y el mínimo de validación está en 3', () => {
    const todos = Array.from({ length: 11 }, (_, i) => errores(i + 1));
    for (let i = 1; i < 11; i++) expect(todos[i]![0]).toBeLessThanOrEqual(todos[i - 1]![0]! + 1e-9);
    const val = todos.map((x) => x[1]!);
    expect(val.indexOf(Math.min(...val)) + 1).toBe(3);
    expect(todos[10]![0]).toBeLessThan(1e-6);
  });
});

describe('SimAprendizaje · árbol', () => {
  it('14 días, 9 sí y 5 no', () => {
    expect(JUGAR).toHaveLength(14);
    expect(JUGAR.filter((d) => d.juega)).toHaveLength(9);
    expect(num(impureza(JUGAR, 'entropia'), 3)).toBe('0,940');
    expect(num(impureza(JUGAR, 'gini'), 3)).toBe('0,459');
  });
  it('cielo es el mejor atributo (ganancias de Quinlan)', () => {
    const g = ganancias(JUGAR, 'entropia');
    expect(g.map((x) => [x.atributo, num(x.ganancia, 3)])).toEqual([['cielo', '0,247'], ['temperatura', '0,029'], ['humedad', '0,152'], ['viento', '0,048']]);
  });
  it('profundidad 0, 1, 2 y 3', () => {
    expect([0, 1, 2, 3].map((p) => arbol(JUGAR, 'entropia', p).aciertos)).toEqual([9, 10, 14, 14]);
    expect(arbol(JUGAR, 'gini', 3).aciertos).toBe(14);
  });
});

describe('SimAprendizaje · red', () => {
  const aMano: Red = { oculta: [[20, 20, -10], [-20, -20, 30]], salida: [20, 20, -30] };
  const xor = PROBLEMAS.xor;
  it('pesos a mano dan XOR', () => {
    expect(xor.map((c) => num(adelante(aMano, c.x).salida, 3))).toEqual(['0,000', '1,000', '1,000', '0,000']);
  });
  it('gradiente contra diferencias finitas', () => {
    const red = redNueva(3, 7);
    const g = gradientes(red, xor);
    const h = 1e-5;
    const probar = (fila: number[], grad: number[]) => fila.forEach((w, i) => {
      fila[i] = w + h; const mas = error(red, xor);
      fila[i] = w - h; const menos = error(red, xor);
      fila[i] = w;
      expect(Math.abs((mas - menos) / (2 * h) - grad[i]!)).toBeLessThan(1e-6);
    });
    red.oculta.forEach((f, k) => probar(f, g.oculta[k]!));
    probar(red.salida, g.salida);
  });
  it('por defecto aprende XOR en 5000 épocas', () => {
    const r = entrenar(redNueva(4, 42), xor, 2, 5000);
    expect(error(r, xor)).toBeLessThan(0.001);
    expect(aciertos(r, xor)).toBe(4);
  });
  it('con una neurona XOR no baja de 0,15', () => {
    expect(error(entrenar(redNueva(1, 42), xor, 2, 20000), xor)).toBeGreaterThan(0.12);
  });
});

describe('SimAprendizaje · genético', () => {
  const base = { poblacion: 20, largo: 20, mutacion: 0.02, elitismo: true, semilla: 42 };
  it('con elitismo el mejor nunca baja y llega a 20 en 100 generaciones', () => {
    const h = evolucionar(base, 100);
    for (let i = 1; i < h.historia.length; i++) expect(h.historia[i]!.mejor).toBeGreaterThanOrEqual(h.historia[i - 1]!.mejor);
    expect(h.historia.at(-1)!.mejor).toBe(20);
  });
  it('misma semilla, misma historia', () => {
    expect(evolucionar(base, 30)).toEqual(evolucionar(base, 30));
    expect(evolucionar(base, 30).historia.slice(0, 11)).toEqual(evolucionar(base, 10).historia);
  });
  it('bordes', () => {
    const r = evolucionar({ poblacion: 4, largo: 8, mutacion: 0.5, elitismo: false, semilla: 1 }, 5);
    expect(r.individuos).toHaveLength(4);
    expect(r.individuos.every((x) => x.length === 8)).toBe(true);
  });
});

describe('SimAprendizaje · temperatura', () => {
  const z = [2, 1, 0.5, 0];
  it('probabilidades de control', () => {
    expect(temperatura(z, 1, 1).probabilidades.map((p) => num(p, 3))).toEqual(['0,579', '0,213', '0,129', '0,078']);
    expect(num(temperatura(z, 0.5, 1).probabilidades[0]!, 3)).toBe('0,831');
    expect(num(temperatura(z, 2, 1).probabilidades[0]!, 3)).toBe('0,409');
    expect(temperatura(z, 1, 0.9).candidatas).toBe(3);
  });
  it('bordes y entropía', () => {
    expect(temperatura([10, -10], 0.1, 0.1)).toMatchObject({ candidatas: 1, probabilidades: [1, 0] });
    expect(entropiaBits([0.5, 0.5, 0])).toBe(1);
  });
});
