import { describe, expect, it } from 'vitest';
import { filtrar, filtroQueSacar, materiasDelProyecto, rutaTema, textoCosto, textoHoras, textoMes, SIN_FILTROS } from '../src/lib/proyectos';

const fichas = [
  { id: 'a', area: 'servidores', magnitud: 'chico', dificultad: 'basico', tipo: 'software' },
  { id: 'b', area: 'servidores', magnitud: 'grande', dificultad: 'avanzado', tipo: 'hardware' },
  { id: 'c', area: 'soporte', magnitud: 'chico', dificultad: 'basico', tipo: 'datos' },
];

describe('filtros de proyectos', () => {
  it('sin filtros pasan todos y con filtros se cruzan', () => {
    expect(filtrar(fichas, SIN_FILTROS)).toEqual(['a', 'b', 'c']);
    expect(filtrar(fichas, { ...SIN_FILTROS, area: 'servidores', magnitud: 'chico' })).toEqual(['a']);
  });
  it('con cero resultados dice qué filtro sacar: el que más proyectos devuelve', () => {
    expect(filtroQueSacar(fichas, { ...SIN_FILTROS, area: 'soporte', tipo: 'hardware' })).toBe('area'); // empate: el primero
    expect(filtroQueSacar(fichas, { ...SIN_FILTROS, area: 'servidores', tipo: 'datos' })).toBe('tipo'); // sacando tipo vuelven 2; sacando área, 1
    expect(filtroQueSacar(fichas, { ...SIN_FILTROS, area: 'servidores' })).toBeNull(); // hay resultados
  });
  it('si sacando uno solo no alcanza, devuelve null', () => {
    expect(filtroQueSacar(fichas, { area: 'soporte', magnitud: 'grande', tipo: 'software', dificultad: '' })).toBeNull();
  });
});

describe('textos de la ficha', () => {
  it('horas, costo y mes', () => {
    expect(textoHoras({ min: 2, max: 4 })).toBe('2 a 4 horas');
    expect(textoHoras({ min: 1, max: 1 })).toBe('1 hora');
    expect(textoHoras({ min: 1.5, max: 3 })).toBe('1,5 a 3 horas');
    expect(textoCosto({ usdMin: 0, usdMax: 0 })).toBe('Sin costo');
    expect(textoCosto({ usdMin: 0, usdMax: 10 })).toBe('USD 0 a 10');
    expect(textoCosto({ usdMin: 15, usdMax: 15 })).toBe('USD 15');
    expect(textoMes('2026-12')).toBe('diciembre de 2026');
  });
});

it('las materias de un proyecto unen las de sus temas y las propias, sin repetir', () => {
  const plan = [
    { codigo: '3651', nombre: 'Probabilidad', carrera: 'ing-informatica' },
    { codigo: '3670', nombre: 'Ciencia de Datos', carrera: 'ing-informatica' },
  ];
  const temas = [{ data: { materias: [{ codigo: '3670' }] } }, { data: { materias: [{ codigo: '3670' }] } }];
  expect(materiasDelProyecto(temas, ['3651', '3670', '9999'], plan).map((m) => m.codigo)).toEqual(['3651', '3670']);
});

it('el tema de ejemplo vive en /ejemplo/', () => {
  expect(rutaTema({ id: 'soporte/sla', data: { ejemplo: false } })).toBe('soporte/sla/');
  expect(rutaTema({ id: 'ejemplo/media-y-mediana', data: { ejemplo: true } })).toBe('ejemplo/');
});
