// SimMuestreo (CONTRATO-V2 §9.7): cuantización de un ADC, aliasing y PWM.
import { useState } from 'react';
import { Lecturas, Leyenda, Slider } from './ui';
import { num } from './formato';
import type { PropsSimMuestreo } from './props';
import { adc, aliasing, ondaPwm, pwm } from './muestreo/calculo';
import { camino, corto, Grafico, limitar, redondearLog } from './muestreo/comun';
import './muestreo/muestreo.css';

type De<M> = Extract<PropsSimMuestreo, { modo: M }>;

export default function SimMuestreo(props: PropsSimMuestreo) {
  if (props.modo === 'adc') return <Adc {...props} />;
  if (props.modo === 'aliasing') return <Aliasing {...props} />;
  return <Pwm {...props} />;
}

function Adc(p: De<'adc'>) {
  const [bits, setBits] = useState(p.bits);
  const [ref, setRef] = useState(p.referencia);
  const [entrada, setEntrada] = useState(p.entrada);
  const r = adc(bits, ref, entrada);
  // Zoom: unos pocos escalones alrededor de la entrada, así se ven con 1 bit y con 12.
  const ventana = Math.min(r.niveles, 8);
  const desde = limitar(r.codigo - 4, 0, r.niveles - ventana);
  const hasta = desde + ventana;
  const escalera: [number, number][] = [];
  for (let k = desde; k < hasta; k++) escalera.push([k * r.lsb, k * r.lsb], [(k + 1) * r.lsb, k * r.lsb]);
  // Una senoidal que recorre todo el rango, cuantizada muestra por muestra.
  const N = 240;
  const seno = Array.from({ length: N + 1 }, (_, i): [number, number] => [i / N, (ref / 2) * (1 + Math.sin((2 * Math.PI * i) / N))]);
  const cuantizada = seno.flatMap(([t, v], i): [number, number][] => {
    const q = adc(bits, ref, v).reconstruida;
    return i < N ? [[t, q], [(i + 1) / N, q]] : [];
  });
  const mv = (v: number) => num(v * 1000, 2);
  // Lo que se pierde en cada muestra de esa senoidal: señal menos valor reconstruido, entre 0 y un escalón.
  const errorSeno = seno.map(([t, v]): [number, number] => [t, v - adc(bits, ref, v).reconstruida]);
  const baja = r.codigo > 0 ? `baja al ${r.codigo - 1} si la entrada cae por debajo de ${num(r.codigo * r.lsb, 4)} V` : 'ya está en el código más bajo';
  const sube = r.codigo < r.niveles - 1 ? `sube al ${r.codigo + 1} recién al llegar a ${num((r.codigo + 1) * r.lsb, 4)} V` : 'ya está en el código más alto';
  return (
    <div className="sim-cuerpo">
      <Grafico
        titulo="La escalera, de cerca (entrada → tensión que entiende el conversor)"
        etiqueta={`Escalones de ${mv(r.lsb)} mV. La entrada de ${num(r.entrada, 3)} V cae en el código ${r.codigo}.`}
        dx={[desde * r.lsb, hasta * r.lsb]} dy={[desde * r.lsb, hasta * r.lsb]}
        marcasX={[desde, desde + ventana / 2, hasta].map((k) => ({ v: k * r.lsb, t: `${num(k * r.lsb, 3)} V` }))}
        marcasY={[desde, desde + ventana / 2, hasta].map((k) => ({ v: k * r.lsb, t: num(k * r.lsb, 3) }))}
      >
        {(c) => (
          <>
            <path className="sim-muestreo-ideal" d={camino(c, [[desde * r.lsb, desde * r.lsb], [hasta * r.lsb, hasta * r.lsb]])} />
            <path className="sim-muestreo-real" d={camino(c, escalera)} />
            {r.entrada <= hasta * r.lsb && <>
              <path className="sim-muestreo-otra" d={camino(c, [[r.entrada, r.reconstruida], [r.entrada, r.entrada]])} />
              <circle className="sim-muestreo-punto" cx={c.x(r.entrada)} cy={c.y(r.entrada)} r={4.5} />
            </>}
          </>
        )}
      </Grafico>
      <Grafico
        titulo="Una senoidal completa, cuantizada"
        etiqueta={`Senoidal de 0 a ${num(ref, 1)} V cuantizada en ${r.niveles} niveles.`}
        dx={[0, 1]} dy={[0, ref]} alto={150}
        marcasX={[{ v: 0, t: 'tiempo' }, { v: 1, t: 'un período' }]}
        marcasY={[0, ref / 2, ref].map((v) => ({ v, t: `${corto(v)} V` }))}
      >
        {(c) => (
          <>
            <path className="sim-muestreo-ideal" d={camino(c, seno)} />
            <path className="sim-muestreo-real" d={camino(c, cuantizada)} />
          </>
        )}
      </Grafico>
      <Grafico
        titulo="El error en esa senoidal (señal menos lo que entiende el conversor)"
        etiqueta={`Error de cuantización a lo largo del período: entre 0 y un escalón de ${mv(r.lsb)} mV.`}
        dx={[0, 1]} dy={[0, r.lsb]} alto={110}
        marcasX={[{ v: 0, t: 'tiempo' }, { v: 1, t: 'un período' }]}
        marcasY={[0, r.lsb].map((v) => ({ v, t: v ? `${corto(v * 1000, v < 0.01 ? 2 : 0)} mV` : '0' }))}
      >
        {(c) => <path className="sim-muestreo-error" d={camino(c, errorSeno)} />}
      </Grafico>
      <Leyenda items={[
        { color: 'var(--color-area)', texto: 'Lo que entiende el conversor', trazo: 'continuo' },
        { color: 'var(--suave)', texto: 'Señal real', trazo: 'puntos' },
        { color: 'var(--mal)', texto: 'Error', trazo: 'continuo' },
      ]} />
      <Lecturas items={[
        { clave: 'lsb-mv', etiqueta: 'Escalón (LSB)', valor: num(r.lsb * 1000, 3), unidad: 'mV' },
        { clave: 'codigo', etiqueta: `Código (0 a ${r.niveles - 1})`, valor: r.codigo },
        { clave: 'reconstruida-v', etiqueta: 'Reconstruida', valor: num(r.reconstruida, 3), unidad: 'V' },
        { clave: 'error-mv', etiqueta: 'Error', valor: mv(r.error), unidad: 'mV' },
      ]} />
      <p className="sim-muestreo-resumen">Con {bits} bits hay {r.niveles} escalones: el código {sube}, y {baja}.</p>
      <div className="sim-controles">
        <Slider clave="bits" etiqueta="Bits" valor={bits} min={1} max={12} paso={1} onChange={setBits} />
        <Slider clave="referencia" etiqueta="Referencia" valor={ref} min={1} max={5} paso={0.1} formato={(v) => `${num(v, 1)} V`}
          onChange={(v) => { setRef(v); setEntrada((e) => Math.min(e, v)); }} />
        <Slider clave="entrada" etiqueta="Entrada" valor={r.entrada} min={0} max={ref} paso={0.01} formato={(v) => `${num(v, 2)} V`} onChange={setEntrada} />
      </div>
    </div>
  );
}

function Aliasing(p: De<'aliasing'>) {
  const [f, setF] = useState(p.frecuencia);
  const [fs, setFs] = useState(p.frecuenciaMuestreo);
  const r = aliasing(f, fs);
  const onda = (hz: number) => Array.from({ length: 801 }, (_, i): [number, number] => [i / 800, Math.sin((2 * Math.PI * hz * i) / 800)]);
  const muestras = Array.from({ length: Math.floor(fs) + 1 }, (_, n) => n / fs);
  const resumen = r.alcanza
    ? `Alcanza: se muestrea a más del doble de ${corto(f)} Hz y las muestras cuentan la frecuencia de verdad.`
    : r.aparente === f
      ? `No alcanza: justo al doble, las muestras pueden caer todas en cero y la señal se pierde.`
      : `No alcanza: las muestras dibujan una señal falsa de ${num(r.aparente, 1)} Hz.`;
  return (
    <div className="sim-cuerpo">
      <Grafico
        titulo="Un segundo de señal"
        etiqueta={`Señal real de ${corto(f)} Hz muestreada a ${corto(fs)} muestras por segundo. ${resumen}`}
        dx={[0, 1]} dy={[-1.15, 1.15]} alto={220}
        marcasX={[0, 0.5, 1].map((v) => ({ v, t: `${corto(v)} s` }))}
        marcasY={[-1, 0, 1].map((v) => ({ v, t: String(v) }))}
      >
        {(c) => (
          <>
            <path className="sim-muestreo-real" d={camino(c, onda(f))} />
            {!(r.alcanza) && <path className="sim-muestreo-otra" d={camino(c, onda(r.conSigno))} />}
            {muestras.map((t) => <circle key={t} className="sim-muestreo-punto" cx={c.x(t)} cy={c.y(Math.sin(2 * Math.PI * f * t))} r={3.5} />)}
          </>
        )}
      </Grafico>
      <Leyenda items={[
        { color: 'var(--color-area)', texto: 'Señal real', trazo: 'continuo' },
        { color: 'var(--tinta)', texto: 'Muestras' },
        ...(r.alcanza ? [] : [{ color: 'var(--mal)', texto: 'Señal aparente', trazo: 'guiones' as const }]),
      ]} />
      <Lecturas items={[
        { clave: 'nyquist-hz', etiqueta: 'Nyquist (fs / 2)', valor: num(r.nyquist, 1), unidad: 'Hz' },
        { clave: 'aparente-hz', etiqueta: 'Frecuencia aparente', valor: num(r.aparente, 1), unidad: 'Hz', tono: r.alcanza ? 'buena' : 'alerta' },
        { clave: 'alcanza', etiqueta: '¿Alcanza el muestreo?', valor: r.alcanza ? 'sí' : 'no', tono: r.alcanza ? 'buena' : 'alerta' },
      ]} />
      <p className="sim-muestreo-resumen">{resumen}</p>
      <div className="sim-controles">
        <Slider clave="frecuencia" etiqueta="Señal" valor={f} min={1} max={40} paso={1} formato={(v) => `${corto(v)} Hz`} onChange={setF} />
        <Slider clave="frecuenciaMuestreo" etiqueta="Muestreo (fs)" valor={fs} min={2} max={100} paso={1} formato={(v) => `${corto(v)} Hz`} onChange={setFs} />
      </div>
    </div>
  );
}

const tiempo = (us: number) => (us >= 1000 ? `${corto(us / 1000)} ms` : `${corto(us, 1)} µs`);

function Pwm(p: De<'pwm'>) {
  const [duty, setDuty] = useState(p.cicloUtil);
  const [f, setF] = useState(p.frecuencia);
  const [v, setV] = useState(p.tension);
  const r = pwm(duty, f, v);
  const P = 4;
  return (
    <div className="sim-cuerpo">
      <Grafico
        titulo="La salida del pin, cuatro períodos"
        etiqueta={`Onda que vale 0 o ${num(v, 1)} V, prendida el ${corto(duty)} % del tiempo. Promedio ${num(r.media, 3)} V.`}
        dx={[0, P]} dy={[0, v * 1.12]}
        marcasX={[0, 2, 4].map((k) => ({ v: k, t: tiempo(k * r.periodoUs) }))}
        marcasY={[0, v / 2, v].map((y) => ({ v: y, t: `${corto(y)} V` }))}
      >
        {(c) => (
          <>
            <path className="sim-muestreo-real" d={camino(c, ondaPwm(duty, v, P))} />
            <path className="sim-muestreo-otra" d={camino(c, [[0, r.media], [P, r.media]])} />
            <path className="sim-muestreo-ideal" d={camino(c, [[0, r.eficaz], [P, r.eficaz]])} />
          </>
        )}
      </Grafico>
      <Leyenda items={[
        { color: 'var(--color-area)', texto: 'Salida', trazo: 'continuo' },
        { color: 'var(--mal)', texto: 'Promedio', trazo: 'guiones' },
        { color: 'var(--suave)', texto: 'Valor eficaz', trazo: 'puntos' },
      ]} />
      <div className="sim-muestreo-led">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <circle className="luz" cx="20" cy="20" r="15" opacity={duty / 100} />
          <circle className="aro" cx="20" cy="20" r="15" />
        </svg>
        <span>LED al {corto(duty)} %: parpadea tan rápido que el ojo ve un brillo parejo.</span>
      </div>
      <Lecturas items={[
        { clave: 'v-media', etiqueta: 'Tensión promedio', valor: num(r.media, 3), unidad: 'V' },
        { clave: 'v-eficaz', etiqueta: 'Tensión eficaz', valor: num(r.eficaz, 3), unidad: 'V' },
        { clave: 'periodo-us', etiqueta: 'Período', valor: corto(r.periodoUs, 1), unidad: 'µs' },
        { clave: 'alto-us', etiqueta: 'Tiempo en alto', valor: corto(r.altoUs, 1), unidad: 'µs' },
      ]} />
      <p className="sim-muestreo-resumen">La señal solo vale 0 o {corto(v)} V; el promedio de {num(r.media, 2)} V sale de cuánto tiempo pasa en cada uno.</p>
      <div className="sim-controles">
        <Slider clave="cicloUtil" etiqueta="Ciclo útil" valor={duty} min={0} max={100} paso={1} formato={(x) => `${corto(x)} %`} onChange={setDuty} />
        <Slider clave="frecuencia" etiqueta="Frecuencia" valor={f} min={1} max={20000} log formato={(x) => `${corto(x, 0)} Hz`} onChange={(x) => setF(redondearLog(f, x, 1, 20000))} />
        <Slider clave="tension" etiqueta="Tensión del pin" valor={v} min={1} max={12} paso={0.1} formato={(x) => `${num(x, 1)} V`} onChange={setV} />
      </div>
    </div>
  );
}
