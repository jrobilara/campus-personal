// AM y FM con un tono: la moduladora, la onda modulada (con la portadora achicada) y el espectro.
import { useState } from 'react';
import { Boton, Botones, Leyenda, Lecturas, Selector, Slider } from '../ui';
import { num } from '../formato';
import { corto, prefijo } from '../circuito/formato';
import Grafica, { marcasLineales } from '../circuito/grafica';
import { modulacion, modulada } from './calculo';

const CICLOS = 20, PUNTOS = 800, CERO_J0 = 2.4048;
const curva = (f: (u: number) => number, puntos = PUNTOS): [number, number][] =>
  Array.from({ length: puntos + 1 }, (_, i) => { const u = (2 * i) / puntos; return [u, f(u)]; });
const ejeT = { min: 0, max: 2, marcas: [0, 0.5, 1, 1.5, 2], formato: (v: number) => num(v, v % 1 ? 1 : 0), titulo: 'períodos de la moduladora' };

export default function ModoModulacion(props: { tipo: 'am' | 'fm'; indice: number; portadoraKhz: number; moduladoraKhz: number }) {
  const [tipo, setTipo] = useState(props.tipo);
  const [indice, setIndice] = useState(props.indice);
  const [fp, setFp] = useState(props.portadoraKhz);
  const [fm, setFm] = useState(props.moduladoraKhz);
  const am = tipo === 'am';
  const r = modulacion({ tipo, indice, moduladoraKhz: fm });
  const alto = am ? 1 + indice : 1;
  const k = am ? 2 : 12;
  const cambiarTipo = (t: 'am' | 'fm') => { setTipo(t); if (t === 'am') setIndice((v) => Math.min(2, v)); };
  const envolvente = curva((u) => 1 + indice * Math.cos(2 * Math.PI * u), 200);

  return (
    <div className="sim-cuerpo" data-modo="modulacion">
      <div className="sim-lienzo sim-senal-par">
        <div className="sim-senal-ancho">
          <p className="sim-circuito-titulo">Moduladora (el mensaje, {prefijo(fm * 1000, 'Hz', 4)})</p>
          <Grafica alto={120} etiqueta={`Moduladora: un tono de ${corto(fm)} kilohertz.`} x={ejeT}
            y={{ min: -1.3, max: 1.3, marcas: [-1, 0, 1], formato: (v) => String(v), titulo: 'amplitud' }}
            series={[{ puntos: curva((u) => Math.cos(2 * Math.PI * u), 200), color: 'var(--sf-naranja)' }]} />
        </div>
        <div>
          <p className="sim-circuito-titulo">Onda modulada en {am ? 'amplitud (AM)' : 'frecuencia (FM)'}</p>
          <Grafica etiqueta={am ? `La amplitud de la portadora sube y baja con el mensaje, entre ${num(1 - indice, 2)} y ${num(1 + indice, 2)}.` : 'La amplitud no cambia: la portadora se aprieta y se estira con el mensaje.'}
            x={ejeT} y={{ min: -alto * 1.2, max: alto * 1.2, marcas: marcasLineales(-alto, alto, 4), formato: (v) => corto(v, 1), titulo: 'amplitud' }}
            series={[
              { puntos: curva((u) => modulada(tipo, indice, u, CICLOS)), color: 'var(--color-area)', grosor: 1.2 },
              ...(am ? [
                { puntos: envolvente, color: 'var(--sf-naranja)', guiones: true, grosor: 1.5 },
                { puntos: envolvente.map(([u, v]): [number, number] => [u, -v]), color: 'var(--sf-naranja)', guiones: true, grosor: 1.5 },
              ] : []),
            ]} />
          {am && <Leyenda items={[{ color: 'var(--color-area)', texto: 'onda que sale', trazo: 'continuo' }, { color: 'var(--sf-naranja)', texto: 'envolvente', trazo: 'guiones' }]} />}
        </div>
        <div>
          <p className="sim-circuito-titulo">Espectro alrededor de la portadora</p>
          <Grafica
            etiqueta={`Líneas del espectro separadas de a ${corto(fm)} kilohertz alrededor de ${corto(fp)} kilohertz. La banda ocupada es de ${corto(r.bandaKhz)} kilohertz.`}
            x={{ min: -k - 0.4, max: k + 0.4, marcas: am ? [-1, 0, 1] : [-10, -5, 0, 5, 10], formato: (v) => (v === 0 ? 'fp' : `${v > 0 ? '+' : '−'}${corto(Math.abs(v) * fm, 1)}`), titulo: 'desde la portadora (kHz)' }}
            y={{ min: 0, max: 1.2, marcas: [0, 0.5, 1], formato: (v) => num(v, 1), titulo: 'amplitud' }}
            series={r.lineas.filter((l) => l.amplitud > 0.001).map((l) => ({ puntos: [[l.k, 0], [l.k, l.amplitud]] as [number, number][], color: 'var(--color-area)', grosor: am ? 5 : 3.5 }))}
          />
        </div>
      </div>
      {!am && <Botones><Boton clave="cero-j0" onClick={() => setIndice(CERO_J0)}>Ir al primer cero de J₀</Boton></Botones>}
      <div className="sim-controles sim-circuito-controles">
        <Selector etiqueta="Tipo" clave="tipo" valor={tipo} onChange={cambiarTipo} opciones={[{ valor: 'am', texto: 'AM' }, { valor: 'fm', texto: 'FM' }]} />
        <Slider etiqueta={am ? 'Índice m' : 'Índice β'} clave="indice" valor={indice} min={0} max={am ? 2 : 8} paso={0.01} formato={(v) => corto(v, 4)} onChange={setIndice} />
        <Slider etiqueta="Portadora" clave="portadoraKhz" valor={fp} min={100} max={2000} paso={10} formato={(v) => prefijo(v * 1000, 'Hz', 4)} onChange={setFp} />
        <Slider etiqueta="Moduladora" clave="moduladoraKhz" valor={fm} min={0.1} max={20} paso={0.1} formato={(v) => prefijo(v * 1000, 'Hz', 4)} onChange={setFm} />
      </div>
      <Lecturas items={r.tipo === 'am' ? [
        { clave: 'banda-khz', etiqueta: 'Banda ocupada', valor: num(r.bandaKhz, 1), unidad: 'kHz' },
        { clave: 'lateral', etiqueta: 'Cada banda lateral', valor: num(r.lateral, 3) },
        { clave: 'eficiencia-pct', etiqueta: 'Potencia en las laterales', valor: num(r.eficienciaPct, 2), unidad: '%' },
        { clave: 'sobremodula', etiqueta: 'Sobremodula', valor: r.sobremodula ? 'sí' : 'no', tono: r.sobremodula ? 'alerta' : undefined },
      ] : [
        { clave: 'banda-khz', etiqueta: 'Banda (regla de Carson)', valor: num(r.bandaKhz, 1), unidad: 'kHz' },
        { clave: 'desviacion-khz', etiqueta: 'Desviación', valor: num(r.desviacionKhz, 1), unidad: 'kHz' },
        { clave: 'j0', etiqueta: 'J₀ (portadora)', valor: num(r.j0, 4) },
        { clave: 'j1', etiqueta: 'J₁ (primera lateral)', valor: num(r.j1, 4) },
      ]} />
      <p className="sim-nota">
        Dibujo con la portadora achicada a {CICLOS} ciclos por cada ciclo del mensaje; en la real entran {corto(fp / fm, 1)}.
        {am ? ' Las amplitudes son respecto de la portadora (que vale 1).' : ' En el espectro cada línea se dibuja sin el signo.'}
      </p>
    </div>
  );
}
