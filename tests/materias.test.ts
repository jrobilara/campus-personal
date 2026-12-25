import { describe, expect, it } from 'vitest';
import { agruparPlan, explicarMateria, materiasPorRotulo, temasDeMateria, unirConY } from '../src/lib/materias';

const m = (codigo: string, carrera: string, anio: number | null, cuatrimestre: 1 | 2 | null) => ({ codigo, carrera, anio, cuatrimestre, nombre: codigo });

describe('agrupar el plan', () => {
  const plan = [m('3', 'lic-gestion-tecnologia', 1, 1), m('901', 'ing-informatica', null, null), m('2', 'ing-informatica', 1, 2), m('1', 'ing-informatica', 1, 1), m('4', 'ing-informatica', 5, null)];
  it('por carrera (Informática, Electrónica, Licenciatura), año y cuatrimestre; lo sin año va al final', () => {
    const g = agruparPlan(plan);
    expect(g.map((c) => c.id)).toEqual(['ing-informatica', 'lic-gestion-tecnologia']);
    expect(g[0]!.periodos.map((p) => p.titulo)).toEqual(['1.º año, 1.er cuatrimestre', '1.º año, 2.º cuatrimestre', '5.º año, anuales', 'Sin año fijo']);
    expect(g[0]!.periodos[0]!.materias.map((x) => x.codigo)).toEqual(['1']);
  });
});

it('los temas de una materia se buscan por carrera y código', () => {
  const temas = [
    { id: 'a/b', data: { materias: [{ carrera: 'ing-informatica', codigo: '3651' }] } },
    { id: 'c/d', data: { materias: [] } },
  ];
  expect(temasDeMateria(temas, m('3651', 'ing-informatica', 3, 2)).map((t) => t.id)).toEqual(['a/b']);
  expect(temasDeMateria(temas, m('3651', 'ing-electronica', 3, 2))).toEqual([]);
});

describe('qué se dice de cada materia', () => {
  it('programa sin verificar: se avisa con o sin temas', () => {
    const x = { exigeCobertura: false, motivo: 'programa-sin-relevar' } as const;
    expect(explicarMateria(x, 0)).toMatch(/Falta leer su programa/);
    expect(explicarMateria(x, 2)).toMatch(/Programa sin verificar/);
  });
  it('sin temas: el motivo en palabras, o "todavía no hay temas" si exige cobertura', () => {
    expect(explicarMateria({ exigeCobertura: true }, 0)).toBe('Todavía no hay temas.');
    expect(explicarMateria({ exigeCobertura: false, motivo: 'idioma' }, 0)).toMatch(/idioma/i);
    expect(explicarMateria({ exigeCobertura: false, motivo: 'solo-por-nombre' }, 0)).toBe('Todavía no hay temas.');
    expect(explicarMateria({ exigeCobertura: false, motivo: 'fuera-de-alcance' }, 0)).toBe('Queda fuera del campus: no lleva temas.');
  });
  it('con temas no hace falta explicar, salvo que el vínculo sea solo por nombre', () => {
    expect(explicarMateria({ exigeCobertura: true }, 3)).toBeNull();
    expect(explicarMateria({ exigeCobertura: false, motivo: 'solo-por-nombre' }, 1)).toMatch(/solo por nombre/i);
  });
});

it('en un tema, las materias de Electrónica no van bajo el rótulo de la UNLaM', () => {
  const x = (carrera: string, codigo: string) => ({ carrera, codigo });
  expect(materiasPorRotulo([x('ing-informatica', '3634'), x('ing-electronica', 'E11'), x('lic-gestion-tecnologia', '1315')])).toEqual([
    { rotulo: 'UNLaM', materias: [x('ing-informatica', '3634'), x('lic-gestion-tecnologia', '1315')] },
    { rotulo: 'Electrónica, solo por nombre', materias: [x('ing-electronica', 'E11')] },
  ]);
  expect(materiasPorRotulo([x('ing-electronica', 'E11')]).map((g) => g.rotulo)).toEqual(['Electrónica, solo por nombre']);
  expect(materiasPorRotulo([])).toEqual([]);
});

it('las correlativas se leen como una frase', () => {
  expect([unirConY(1), unirConY(2), unirConY(3)]).toEqual([[''], ['', ' y '], ['', ', ', ' y ']]);
});
