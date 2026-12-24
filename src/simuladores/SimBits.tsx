// SimBits (CONTRATO-V2 §9.9): enteros en complemento a dos, binary32, subredes y trama UART.
import { useId, useState } from 'react';
import { Boton, Botones, Interruptor, Lecturas, Selector, Slider, type ItemLectura } from './ui';
import { num } from './formato';
import type { PropsSimBits } from './props';
import { aBinario, aHex, conSigno, esIp, flotante, ipANumero, sinSigno, subred, sumar, trama } from './bits/calculo';
import { corto, limitar, useAnchoLienzo } from './muestreo/comun';
import './muestreo/muestreo.css';
import './bits/bits.css';

type De<M> = Extract<PropsSimBits, { modo: M }>;

export default function SimBits(props: PropsSimBits) {
  if (props.modo === 'entero') return <Entero {...props} />;
  if (props.modo === 'flotante') return <Flotante {...props} />;
  if (props.modo === 'subred') return <Subred {...props} />;
  return <Uart {...props} />;
}

function Entero(p: De<'entero'>) {
  const [bits, setBits] = useState<8 | 16>(p.bits);
  const [valor, setValor] = useState(p.valor);
  const [conSumando, setConSumando] = useState(p.sumando !== undefined);
  const [sumando, setSumando] = useState(p.sumando ?? 1);
  const min = -(2 ** (bits - 1)), max = 2 ** (bits - 1) - 1;
  const v = limitar(valor, min, max), s = limitar(sumando, min, max);
  const patron = sinSigno(v, bits);
  const texto = aBinario(patron, bits);
  const suma = conSumando ? sumar(v, s, bits) : null;
  const items: ItemLectura[] = [
    { clave: 'binario', etiqueta: 'Binario', valor: texto },
    { clave: 'hex', etiqueta: 'Hexadecimal', valor: aHex(patron, bits) },
    { clave: 'sin-signo', etiqueta: 'Leído sin signo', valor: patron },
    { clave: 'con-signo', etiqueta: 'Leído con signo', valor: conSigno(patron, bits) },
    ...(suma ? [
      { clave: 'resultado', etiqueta: `${v} + ${s} da`, valor: suma.resultado, tono: suma.desborde ? 'alerta' as const : undefined },
      { clave: 'desborde', etiqueta: '¿Desbordó?', valor: suma.desborde ? 'sí' : 'no', tono: suma.desborde ? 'alerta' as const : 'buena' as const },
    ] : []),
  ];
  const grupos = Array.from({ length: bits / 4 }, (_, g) => g * 4);
  return (
    <div className="sim-cuerpo">
      <div>
        <p className="sim-bits-rotulo">Tocá un bit para invertirlo (el de la izquierda es el signo)</p>
        <div className="sim-bits-fila">
          {grupos.map((g) => (
            <div className="sim-bits-grupo" key={g}>
              {texto.slice(g, g + 4).split('').map((b, j) => {
                const peso = bits - 1 - (g + j);
                return (
                  <button type="button" key={peso} className={`sim-bits-bit${b === '1' ? ' uno' : ''}${peso === bits - 1 ? ' sim-bits-signo' : ''}`}
                    aria-pressed={b === '1'} aria-label={`Bit ${peso}: ${b}`} data-bit={peso}
                    onClick={() => setValor(conSigno(patron ^ (1 << peso), bits))}>
                    {b}<small>{peso}</small>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <Lecturas items={items} />
      <p className="sim-bits-resumen">
        {suma?.desborde
          ? `${v} + ${s} no entra en ${bits} bits con signo (${min} a ${max}): el resultado da la vuelta y cae en ${suma.resultado}.`
          : `Con ${bits} bits los mismos ceros y unos valen ${patron} sin signo y ${v} con signo.`}
      </p>
      <div className="sim-controles">
        <Selector clave="bits" etiqueta="Bits" valor={bits} opciones={[{ valor: 8, texto: '8 bits' }, { valor: 16, texto: '16 bits' }]} onChange={setBits} />
        <Slider clave="valor" etiqueta="Número" valor={v} min={min} max={max} paso={1} onChange={setValor} />
        <Interruptor etiqueta="Sumarle otro número" activo={conSumando} onChange={setConSumando} />
        {conSumando && <Slider clave="sumando" etiqueta="Sumando" valor={s} min={min} max={max} paso={1} onChange={setSumando} />}
      </div>
    </div>
  );
}

const SUPER: Record<string, string> = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
/** Hasta 11 cifras significativas, con coma; muy grande o muy chico va con potencia de 10. */
function cifras(n: number, sig = 11): string {
  if (n === 0) return '0';
  const [m, e] = Number(n.toPrecision(sig)).toString().split('e');
  const base = m!.replace('.', ',');
  return e === undefined ? base : `${base} × 10${[...String(Number(e))].map((c) => SUPER[c] ?? '').join('')}`;
}

/** Campo de texto que solo avisa hacia afuera cuando lo escrito es válido. */
function Campo({ etiqueta, clave, inicial, leer, error, maximo, modoTeclado }: {
  etiqueta: string; clave: string; inicial: string; leer: (t: string) => boolean; error: string; maximo?: number; modoTeclado?: 'decimal' | 'text';
}) {
  const id = useId();
  const [t, setT] = useState(inicial);
  const [mal, setMal] = useState(false);
  return (
    <div className="sim-control">
      <label htmlFor={id}><span>{etiqueta}</span></label>
      <input id={id} className="sim-bits-texto" data-control={clave} value={t} maxLength={maximo} inputMode={modoTeclado}
        spellCheck={false} autoComplete="off" aria-invalid={mal}
        onChange={(e) => { setT(e.target.value); setMal(!leer(e.target.value)); }} />
      {mal && <p className="sim-bits-error" role="status">{error}</p>}
    </div>
  );
}

function Flotante(p: De<'flotante'>) {
  const [valor, setValor] = useState(p.valor);
  const [version, setVersion] = useState(0);
  const r = flotante(valor);
  const partes = [
    { nombre: 'Signo (1 bit)', desde: 0, hasta: 1, clase: 'sim-bits-signo' },
    { nombre: 'Exponente (8 bits)', desde: 1, hasta: 9, clase: 'sim-bits-exp' },
    { nombre: 'Mantisa (23 bits)', desde: 9, hasta: 32, clase: 'sim-bits-man' },
  ];
  return (
    <div className="sim-cuerpo">
      <div>
        {partes.map((x) => (
          <div key={x.clase}>
            <p className="sim-bits-rotulo">{x.nombre}</p>
            <div className="sim-bits-fila" style={{ gap: 2 }}>
              {r.binario.slice(x.desde, x.hasta).split('').map((b, i) => (
                <span key={i} className={`sim-bits-bit sim-bits-mini ${x.clase}${b === '1' ? ' uno' : ''}`}>{b}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Lecturas items={[
        { clave: 'binario', etiqueta: 'Los 32 bits', valor: r.binario },
        { clave: 'exponente', etiqueta: r.clase === 'subnormal' ? 'Exponente (subnormal)' : 'Exponente (sin el sesgo 127)', valor: r.exponente ?? '—' },
        { clave: 'guardado', etiqueta: 'Lo que queda guardado', valor: cifras(r.guardado) },
        { clave: 'error', etiqueta: 'Error (guardado − pedido)', valor: cifras(r.error, 3), tono: r.error === 0 ? 'buena' : 'alerta' },
      ]} />
      <p className="sim-bits-resumen">
        {r.error === 0 ? `${cifras(valor)} entra exacto en 32 bits.` : `${cifras(valor)} no tiene escritura exacta con 23 bits de mantisa: se guarda el vecino más cercano.`}
      </p>
      <div className="sim-controles">
        <Campo key={version} clave="valor" etiqueta="Número (podés usar coma)" inicial={String(valor).replace('.', ',')} modoTeclado="text"
          error="Escribí un número entre -1e38 y 1e38."
          leer={(t) => {
            const n = Number(t.trim().replace(',', '.'));
            const ok = t.trim() !== '' && Number.isFinite(n) && Math.abs(n) <= 1e38;
            if (ok) setValor(n);
            return ok;
          }} />
        <Botones>
          {[0.1, 0.5, -6.5, 1000000.1].map((n) => (
            <Boton key={n} onClick={() => { setValor(n); setVersion((x) => x + 1); }}>{String(n).replace('.', ',')}</Boton>
          ))}
        </Botones>
      </div>
    </div>
  );
}

function Subred(p: De<'subred'>) {
  const [ip, setIp] = useState(p.ip);
  const [prefijo, setPrefijo] = useState(p.prefijo);
  const r = subred(ip, prefijo);
  const bits = aBinario(ipANumero(ip), 32);
  const octetos = ip.split('.');
  return (
    <div className="sim-cuerpo">
      <div>
        <p className="sim-bits-rotulo">Borde lleno: parte de red. Borde de guiones: parte de equipo (host).</p>
        <div className="sim-bits-fila">
          {[0, 1, 2, 3].map((o) => (
            <div key={o}>
              <p className="sim-bits-rotulo">{octetos[o]}</p>
              <div className="sim-bits-grupo">
                {bits.slice(o * 8, o * 8 + 8).split('').map((b, i) => (
                  <span key={i} className={`sim-bits-bit sim-bits-mini ${o * 8 + i < prefijo ? 'sim-bits-man uno' : 'sim-bits-host'}`}>{b}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Lecturas items={[
        { clave: 'mascara', etiqueta: 'Máscara', valor: r.mascara },
        { clave: 'red', etiqueta: 'Dirección de red', valor: r.red },
        { clave: 'broadcast', etiqueta: 'Broadcast', valor: r.broadcast ?? '—' },
        { clave: 'primero', etiqueta: 'Primer host', valor: r.primero },
        { clave: 'ultimo', etiqueta: 'Último host', valor: r.ultimo },
        { clave: 'hosts', etiqueta: 'Hosts que entran', valor: r.hosts },
      ]} />
      <p className="sim-bits-resumen">Con /{prefijo} quedan {32 - prefijo} bits para equipos: {r.hosts} direcciones usables.</p>
      <div className="sim-controles">
        <Campo clave="ip" etiqueta="Dirección IPv4" inicial={p.ip} modoTeclado="decimal" error="Escribí cuatro números de 0 a 255 separados por puntos."
          leer={(t) => { const ok = esIp(t); if (ok) setIp(t); return ok; }} />
        <Slider clave="prefijo" etiqueta="Prefijo" valor={prefijo} min={8} max={32} paso={1} formato={(v) => `/${v}`} onChange={setPrefijo} />
      </div>
    </div>
  );
}

function Uart(p: De<'trama'>) {
  const [caracter, setCaracter] = useState(p.caracter);
  const [baudios, setBaudios] = useState(p.baudios);
  const [paridad, setParidad] = useState(p.paridad);
  const [parada, setParada] = useState(p.bitsParada);
  const t = trama(caracter, baudios, paridad, parada);
  const [ref, ancho] = useAnchoLienzo();
  const n = t.bits.length + 2; // un bit de reposo a cada lado
  const celda = (ancho - 8) / n;
  const x = (i: number) => 4 + i * celda;
  const y = (b: number) => (b ? 30 : 70);
  const niveles = [1, ...t.bits, 1];
  const onda = niveles.map((b, i) => `${i ? 'V' : 'M'}${i ? '' : `${x(0)},`}${y(b)}H${x(i + 1)}`).join('');
  const secuencia = t.bits.join('');
  return (
    <div className="sim-cuerpo">
      <div ref={ref} className="sim-lienzo">
        <p className="sim-muestreo-titulo">La línea en el tiempo (arriba es 1, abajo es 0)</p>
        <svg className="sim-muestreo-grafico" viewBox={`0 0 ${ancho} 104`} role="img" aria-label={`Trama de la letra ${caracter}: ${secuencia}, en orden de salida.`}>
          {niveles.map((_, i) => <line key={i} className="sim-muestreo-guia" x1={x(i)} x2={x(i)} y1={20} y2={80} />)}
          <path className="sim-bits-nivel" d={onda} />
          {t.bits.map((b, i) => (
            <g key={i}>
              <text x={x(i + 1.5)} y={14} textAnchor="middle">{b}</text>
              <text x={x(i + 1.5)} y={96} textAnchor="middle">{t.nombres[i]}</text>
            </g>
          ))}
        </svg>
        <p className="sim-nota">I: inicio. D0 a D7: datos, D0 sale primero. P: paridad. S: parada. Antes y después, la línea en reposo.</p>
      </div>
      <Lecturas items={[
        { clave: 'bits', etiqueta: 'Bits, en orden de salida', valor: secuencia },
        { clave: 'total-bits', etiqueta: 'Bits por byte', valor: t.bits.length },
        { clave: 'bit-us', etiqueta: 'Dura cada bit', valor: num(t.bitUs, 2), unidad: 'µs' },
        { clave: 'duracion-us', etiqueta: 'Dura la trama', valor: num(t.duracionUs, 1), unidad: 'µs' },
        { clave: 'bytes-por-segundo', etiqueta: 'Caudal máximo', valor: corto(Math.floor(t.bytesPorSegundo), 0), unidad: 'bytes/s' },
      ]} />
      <p className="sim-bits-resumen">De {t.bits.length} bits que viajan, 8 son dato: a {baudios} baudios entran {Math.floor(t.bytesPorSegundo)} bytes por segundo.</p>
      <div className="sim-controles">
        <Campo clave="caracter" etiqueta="Carácter" inicial={p.caracter} maximo={1} error="Un solo carácter ASCII (sin tildes ni eñe)."
          leer={(v) => { const ok = /^[\x20-\x7e]$/.test(v); if (ok) setCaracter(v); return ok; }} />
        <Selector clave="baudios" etiqueta="Velocidad" valor={baudios} opciones={([9600, 19200, 57600, 115200] as const).map((b) => ({ valor: b, texto: `${b} baudios` }))} onChange={setBaudios} />
        <Selector clave="paridad" etiqueta="Paridad" valor={paridad} opciones={(['ninguna', 'par', 'impar'] as const).map((v) => ({ valor: v, texto: v }))} onChange={setParidad} />
        <Selector clave="bitsParada" etiqueta="Bits de parada" valor={parada} opciones={([1, 2] as const).map((v) => ({ valor: v, texto: String(v) }))} onChange={setParada} />
      </div>
    </div>
  );
}
