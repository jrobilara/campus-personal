// Lo puro de "Inventá tu proyecto" (CONTRATO-V3 §6): pasos, freno de seguridad, menciones y la ficha que se guarda.
import { describe, expect, it } from 'vitest';
import { aDatos, borradorVacio, costoAComprar, desdePropio, falta, menciones, primerPasoIncompleto, sanear, type Borrador } from '../src/lib/inventar';
import { esquemaPropio } from '../src/progreso/esquema';

const completo = (x: Partial<Borrador> = {}): Borrador => ({
  ...borradorVacio(), problema: 'La pieza se calienta', sabe: 'Le da el sol', medir: 'La temperatura', ideas: ['Registrar', 'Cortina', 'Ventilar de noche'], elegida: 1,
  materiales: [{ nombre: 'Placa', usd: 9, tengo: true }, { nombre: 'Sensor', usd: 4, tengo: false }], criterio: { que: 'Temperatura a las 17', valor: '27,5', unidad: '°C' }, seguro: true, ...x,
});

describe('falta', () => {
  it('pide lo de cada paso', () => {
    const v = borradorVacio();
    for (const paso of [0, 1, 2, 4, 5]) expect(falta(v, paso)).not.toBe('');
    expect(falta(v, 3)).toBe(''); // sin materiales se puede seguir
    for (let paso = 0; paso < 6; paso++) expect(falta(completo(), paso)).toBe('');
  });
  it('las tres ideas tienen que ser distintas', () => {
    expect(falta(completo({ ideas: ['a', ' A ', 'b'] }), 2)).toContain('iguales');
    expect(falta(completo({ ideas: ['a', 'b', ''] }), 2)).toContain('tres');
  });
  it('el número del criterio se lee como en el cuaderno', () => {
    expect(falta(completo({ criterio: { que: 'a', valor: 'mucho', unidad: 'x' } }), 4)).not.toBe('');
  });
  it('un material a medio agregar no se pierde en silencio', () => {
    expect(falta(completo({ otro: { nombre: 'Cable', precio: '' } }), 3)).toContain('Agregar material');
  });
});

describe('seguridad', () => {
  it('con un riesgo marcado no hay forma de terminar, aunque esté "Nada de eso"', () => {
    for (const k of ['220', 'litio', 'volt'] as const) {
      const b = completo({ riesgos: [k], seguro: true });
      expect(falta(b, 5)).not.toBe('');
      expect(primerPasoIncompleto(b)).toBe(5);
      expect(() => aDatos(b)).toThrow();
    }
  });
  it('sin "Nada de eso" tampoco', () => {
    expect(falta(completo({ seguro: false }), 5)).toContain('USB');
    expect(() => aDatos(completo({ seguro: false }))).toThrow();
  });
  it.each(['lo enchufo a 220V', 'mido en el Tablero', 'al ENCHUFE de la pared', 'una batería de litio', 'una celda 18650', 'con 24 V', 'uso 13,8 voltios'])('menciona: %s', (t) => {
    expect(menciones(completo({ problema: t }))).toEqual([t]);
  });
  it.each(['con 12 V', 'una resistencia de 2200 ohm', '5 V por USB', 'la política'])('no menciona: %s', (t) => expect(menciones(completo({ problema: t }))).toEqual([]));
  it('mira todos los textos, también los materiales y el criterio', () => {
    expect(menciones(completo({ materiales: [{ nombre: 'Pila de litio', usd: 1, tengo: false }] }))).toEqual(['Pila de litio']);
    expect(menciones(completo({ criterio: { que: 'consumo del tablero', valor: '1', unidad: 'W' } }))).toEqual(['consumo del tablero']);
  });
});

describe('qué pregunta y qué no', () => {
  it.each([
    '24 VCC', '48Vdc', 'una fuente VDC', 'algo en VAC', 'mido los voltios', '1.000 V', '12.000 voltios', '13,2 kV', 'una batería li-ion', 'pack li-po', 'LITIO',
    'la toma corriente', 'un tomacorriente', 'la red eléctrica', 'va a 220', 'lo conecto a 220 directo', 'de 220.', '220V', '220 voltios', '12 a 24 V', '13,8 volts', '24-volt', '24 volts', 'fuente 24/12 V', '12/24 V', '220', '(220)', '220, por ahora', '220/380',
    'los 220 de la pared', 'tiene 220 en la pieza', '220 y tierra', '220 o más', '220 con llave', '220 para la bomba', '220 por el techo', '220 que entra', '220 alterna', '220 domiciliaria', '220 del medidor',
    'el 220 me da miedo', 'el 220 está al lado', 'lo alimento con 220 nomás', 'uso 220 porque sí', 'usa 220 siempre', 'voy al 220 directo', 'del 220 salen chispas', 'los 220 matan', 'le mando a 220 derecho', 'una línea de 220 nueva',
  ])('sí: %s', (t) => expect(menciones(completo({ problema: t }))).toEqual([t]));
  it.each([
    '5 V', '12 V', '3,3V', '9 V', '500 mV', 'mido en mV', '12 vueltas', '220 minutos', '220 ohm', '220 Ω', '220 µF', '220 μF', '2200', '1.220 datos', '3.300 mV', '9 voltios', 'una polilla', '220 °C', '220 ºC', '220 grados', '$ 220', 'US$ 220', 'US$220.', '220 US$', '220 u$s', '220 kilos', '220 centímetros', '220 meses', '220 personas', '220 %', '5/12 V',
    'tardé 220 minutos', 'con 220 ohm', 'el 220 °C del horno', 'de 220 gramos', 'a 220 metros', 'los 220 datos', 'uso 220 ml', 'del 220 US$', 'de 220 años', 'con 220 personas', 'al $ 220',
  ])('no: %s', (t) => expect(menciones(completo({ problema: t }))).toEqual([]));
  it.each([['48', 'V', true], ['13,2', 'kV', true], ['220', 'V', true], ['9', 'voltios', false], ['500', 'mV', false], ['220', 'ohm', false], ['12', 'V', false]])('criterio %s + %s', (valor, unidad, si) => {
    expect(menciones(completo({ criterio: { que: 'Tensión', valor, unidad } })).length > 0).toBe(si);
  });
});

describe('ficha', () => {
  it('lo que arma la guía pasa el esquema del progreso', () => {
    const d = aDatos(completo());
    expect(d).toMatchObject({ titulo: 'Cortina', criterio: { valor: 27.5 }, seguro: true });
    expect(esquemaPropio.safeParse({ ...d, creadoEn: '2026-12-26T10:00:00.000Z', actualizadoEn: '2026-12-26T10:00:00.000Z' }).success).toBe(true);
  });
  it('el título se corta a 80', () => expect(aDatos(completo({ ideas: ['a', 'x'.repeat(200), 'c'] })).titulo).toHaveLength(80));
  it('lo que ya tenés no suma', () => expect(costoAComprar(completo().materiales)).toBe(4));
  it('editar vuelve a pedir el control de seguridad', () => {
    const b = desdePropio({ ...aDatos(completo()), creadoEn: 'x', actualizadoEn: 'x' });
    expect(b.seguro).toBe(false);
    expect(b.criterio.valor).toBe('27,5');
    expect(falta(b, 5)).not.toBe('');
  });
  it('un borrador roto o viejo no rompe la guía', () => {
    for (const x of [null, 3, 'a', [], { paso: 99, ideas: ['a'], materiales: 'no', riesgos: ['otro'] }]) {
      const b = sanear(x);
      expect(b.ideas).toHaveLength(3);
      expect(b.paso).toBeLessThan(6);
      expect(b.materiales).toEqual([]);
      expect(b.riesgos).toEqual([]);
    }
    expect(sanear(completo({ paso: 3 }))).toEqual(completo({ paso: 3 }));
  });
});
