import { useState } from 'react';
import { Selector, Lecturas, Slider } from '../ui';
import { calcularSerieParalelo } from './calculo';
import { Aviso, SliderLog } from './comun';
import { Cable, Fuente, Resistencia } from './dibujo';
import { corto, fijo, prefijo } from './formato';

export default function ModoSerieParalelo(props: { tension: number; resistencias: number[]; conexion: 'serie' | 'paralelo' }) {
  const [v, setV] = useState(props.tension);
  const [rs, setRs] = useState(() => [...props.resistencias]);
  const [conexion, setConexion] = useState(props.conexion);
  const c = calcularSerieParalelo(v, rs, conexion);
  const serie = conexion === 'serie';
  const pMax = Math.max(...rs.map((_, i) => c.tensiones[i]! * c.corrientes[i]!));
  const n = rs.length;
  // En serie las resistencias van apiladas sobre la rama derecha; en paralelo, una rama por resistencia.
  const alto = serie ? 40 + n * 52 : 200;
  const xRama = (i: number) => 110 + i * (180 / Math.max(1, n - 1));

  return (
    <div className="sim-cuerpo" data-modo="serie-paralelo">
      <div className="sim-lienzo">
        <svg viewBox={`0 0 320 ${alto}`} className="sim-circuito-svg" role="img"
          aria-label={`${n} resistencias en ${conexion} sobre ${corto(v)} volts: ${rs.map((r, i) => `R${i + 1} de ${prefijo(r, 'ohms')} con ${corto(c.tensiones[i]!)} volts y ${prefijo(c.corrientes[i]!, 'amperes')}`).join('; ')}.`}>
          {serie ? (
            <>
              <Cable d={`M40 20H130V${alto - 20}H40Z`} />
              <Fuente x={40} y={alto / 2} />
              <text x={58} y={alto / 2 + 4}>{prefijo(v, 'V')}</text>
              {rs.map((r, i) => (
                <g key={i}>
                  <Resistencia x={130} y={46 + i * 52} vertical />
                  <text x={146} y={42 + i * 52}>R{i + 1} {prefijo(r, 'Ω')}</text>
                  <text x={146} y={56 + i * 52} className="sim-circuito-chico">{prefijo(c.tensiones[i]!, 'V')} · {prefijo(c.corrientes[i]!, 'A')}</text>
                </g>
              ))}
            </>
          ) : (
            <>
              <Cable d={`M40 100V25H${xRama(n - 1)}M40 100V150H${xRama(n - 1)}`} />
              <Fuente x={40} y={90} />
              <text x={40} y={172} textAnchor="middle">{prefijo(v, 'V')}</text>
              {rs.map((r, i) => (
                <g key={i}>
                  <Cable d={`M${xRama(i)} 25V150`} />
                  <Resistencia x={xRama(i)} y={85} vertical />
                  <text x={xRama(i) - 2} y={16} textAnchor="middle">R{i + 1}</text>
                  <text x={xRama(i)} y={164} textAnchor="middle" className="sim-circuito-chico">{prefijo(r, 'Ω')}</text>
                  <text x={xRama(i)} y={178} textAnchor="middle" className="sim-circuito-chico">{prefijo(c.tensiones[i]!, 'V')}</text>
                  <text x={xRama(i)} y={192} textAnchor="middle" className="sim-circuito-chico">{prefijo(c.corrientes[i]!, 'A')}</text>
                </g>
              ))}
            </>
          )}
        </svg>
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Selector etiqueta="Conexión" clave="conexion" valor={conexion} onChange={setConexion}
          opciones={[{ valor: 'serie', texto: 'En serie' }, { valor: 'paralelo', texto: 'En paralelo' }]} />
        <Slider etiqueta="Tensión" clave="tension" valor={v} min={0.5} max={24} paso={0.5} formato={(x) => `${corto(x)} V`} onChange={setV} />
        {rs.map((r, i) => (
          <SliderLog key={i} etiqueta={`R${i + 1}`} clave={`resistencias-${i + 1}`} valor={r} min={1} max={1e6}
            formato={(x) => prefijo(x, 'Ω')} onChange={(x) => setRs((a) => a.map((y, j) => (j === i ? x : y)))} />
        ))}
      </div>
      <Lecturas items={[
        { clave: 'r-equivalente', etiqueta: 'R equivalente', valor: corto(c.equivalente), unidad: 'Ω' },
        { clave: 'corriente-ma', etiqueta: 'Corriente total', valor: fijo(c.corriente * 1000, 1), unidad: 'mA' },
        ...rs.flatMap((_, i) => [
          { clave: `v-${i + 1}`, etiqueta: `Tensión en R${i + 1}`, valor: fijo(c.tensiones[i]!, 2), unidad: 'V' },
          { clave: `i-${i + 1}`, etiqueta: `Corriente en R${i + 1}`, valor: fijo(c.corrientes[i]! * 1000, 1), unidad: 'mA' },
        ]),
      ]} />
      <Aviso>{pMax > 0.25 && `Alguna resistencia disipa ${prefijo(pMax, 'W')}: una común de 1/4 W se quema.`}</Aviso>
    </div>
  );
}
