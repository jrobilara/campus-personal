// SimCripto (CONTRATO-V2 §9.13): hash, Diffie-Hellman y RSA con números a la vista. Solo didáctico.
import { useId, useState } from 'react';
import { Lecturas, Selector, Slider } from './ui';
import { num } from './formato';
import type { PropsSimCripto } from './props';
import { bitsDistintos, CLAVES_RSA, diffieHellman, GENERADOR, rsa, sha256 } from './cripto/calculo';
import './cripto/cripto.css';

type De<M> = Extract<PropsSimCripto, { modo: M }>;

export default function SimCripto(props: PropsSimCripto) {
  if (props.modo === 'hash') return <Hash {...props} />;
  if (props.modo === 'diffie-hellman') return <Intercambio {...props} />;
  return <Rsa {...props} />;
}

const Aviso = () => (
  <p className="sim-cripto-aviso">Números chicos para ver la cuenta: así no protege nada. Es solo para aprender, no lo uses para nada real.</p>
);

function Texto({ etiqueta, clave, valor, onChange }: { etiqueta: string; clave: string; valor: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <div className="sim-control">
      <label htmlFor={id}><span>{etiqueta}</span></label>
      <input id={id} className="sim-cripto-texto" data-control={clave} value={valor} maxLength={60} autoComplete="off" spellCheck={false} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function Hash(p: De<'hash'>) {
  const [a, setA] = useState(p.textoA);
  const [b, setB] = useState(p.textoB);
  const ha = sha256(a), hb = sha256(b);
  const dif = bitsDistintos(ha, hb);
  const n = dif.filter(Boolean).length;
  const resumen = n === 0 ? 'Textos iguales dan exactamente el mismo resumen.' : `Cambiaron ${n} de los 256 bits: el resumen no deja adivinar cuánto se parecen los textos.`;
  return (
    <div className="sim-cuerpo">
      <Aviso />
      <div className="sim-controles">
        <Texto etiqueta="Texto A" clave="textoA" valor={a} onChange={setA} />
        <Texto etiqueta="Texto B" clave="textoB" valor={b} onChange={setB} />
      </div>
      <div>
        <p className="sim-nota">Los 256 bits del resumen. En rojo, los que cambian entre A y B.</p>
        <div className="sim-cripto-bits" role="img" aria-label={`${n} de 256 bits distintos entre los dos resúmenes.`}>
          {dif.map((d, i) => <i key={i} className={d ? 'distinto' : undefined} />)}
        </div>
      </div>
      <Lecturas items={[
        { clave: 'hash-a', etiqueta: 'SHA-256 de A', valor: ha },
        { clave: 'hash-b', etiqueta: 'SHA-256 de B', valor: hb },
        { clave: 'bits-distintos', etiqueta: 'Bits distintos', valor: n, unidad: 'de 256' },
        { clave: 'porcentaje', etiqueta: 'Porcentaje', valor: num((n / 256) * 100, 1), unidad: '%' },
      ]} />
      <p className="sim-cripto-resumen">{resumen}</p>
    </div>
  );
}

function Intercambio(p: De<'diffie-hellman'>) {
  const [primo, setPrimo] = useState(p.p);
  const [a, setA] = useState(p.secretoA);
  const [b, setB] = useState(p.secretoB);
  const r = diffieHellman(primo, a, b);
  const g = GENERADOR;
  return (
    <div className="sim-cuerpo">
      <Aviso />
      <p className="sim-cripto-resumen">Público para todos: el primo p = {primo} y el generador g = {g}.</p>
      <div className="sim-cripto-partes">
        <section className="sim-cripto-parte">
          <h4>Ana</h4>
          <p>secreto a = {a}</p>
          <p>manda A = {g}^{a} mod {primo} = {r.publicoA}</p>
          <p>clave = {r.publicoB}^{a} mod {primo} = {r.compartidoA}</p>
        </section>
        <section className="sim-cripto-parte">
          <h4>Quien escucha</h4>
          <p>ve p = {primo}, g = {g}, A = {r.publicoA}, B = {r.publicoB}</p>
          <p>no ve a ni b, y sin uno de los dos tiene que probar</p>
        </section>
        <section className="sim-cripto-parte">
          <h4>Beto</h4>
          <p>secreto b = {b}</p>
          <p>manda B = {g}^{b} mod {primo} = {r.publicoB}</p>
          <p>clave = {r.publicoA}^{b} mod {primo} = {r.compartidoB}</p>
        </section>
      </div>
      <Lecturas items={[
        { clave: 'publico-a', etiqueta: 'Ana publica', valor: r.publicoA },
        { clave: 'publico-b', etiqueta: 'Beto publica', valor: r.publicoB },
        { clave: 'compartido-a', etiqueta: 'Clave que calcula Ana', valor: r.compartidoA, tono: 'buena' },
        { clave: 'compartido-b', etiqueta: 'Clave que calcula Beto', valor: r.compartidoB, tono: 'buena' },
      ]} />
      <p className="sim-cripto-resumen">Los dos llegan a {r.compartidoA} sin haberlo mandado nunca. Con primos de miles de bits, probar todos los secretos no es viable.</p>
      <div className="sim-controles">
        <Selector clave="p" etiqueta="Primo p" valor={primo} opciones={([23, 47, 97] as const).map((v) => ({ valor: v, texto: String(v) }))} onChange={setPrimo} />
        <Slider clave="secretoA" etiqueta="Secreto de Ana" valor={a} min={2} max={95} paso={1} onChange={setA} />
        <Slider clave="secretoB" etiqueta="Secreto de Beto" valor={b} min={2} max={95} paso={1} onChange={setB} />
      </div>
    </div>
  );
}

function Rsa(p: De<'rsa'>) {
  const [clave, setClave] = useState(p.clave);
  const [mensaje, setMensaje] = useState(p.mensaje);
  const max = Math.min(142, CLAVES_RSA[clave].n - 1);
  const m = Math.min(mensaje, max);
  const r = rsa(clave, m);
  return (
    <div className="sim-cuerpo">
      <Aviso />
      <div className="sim-cripto-partes">
        <section className="sim-cripto-parte">
          <h4>1. Armar las claves</h4>
          <p>primos p = {r.p}, q = {r.q}</p>
          <p>n = p × q = {r.n}</p>
          <p>φ = (p−1)(q−1) = {r.phi}</p>
          <p>pública: (n, e = {r.e})</p>
          <p>privada: d = {r.d}, porque e × d mod φ = {(r.e * r.d) % r.phi}</p>
        </section>
        <section className="sim-cripto-parte">
          <h4>2. Cifrar con la pública</h4>
          <p>c = {m}^{r.e} mod {r.n} = {r.cifrado}</p>
        </section>
        <section className="sim-cripto-parte">
          <h4>3. Descifrar con la privada</h4>
          <p>m = {r.cifrado}^{r.d} mod {r.n} = {r.descifrado}</p>
        </section>
      </div>
      <Lecturas items={[
        { clave: 'n', etiqueta: 'Módulo n', valor: r.n },
        { clave: 'e', etiqueta: 'Exponente público e', valor: r.e },
        { clave: 'd', etiqueta: 'Exponente privado d', valor: r.d },
        { clave: 'cifrado', etiqueta: 'Mensaje cifrado', valor: r.cifrado },
        { clave: 'descifrado', etiqueta: 'Descifrado', valor: r.descifrado, tono: r.descifrado === m ? 'buena' : 'alerta' },
      ]} />
      <p className="sim-cripto-resumen">El {m} viaja como {r.cifrado} y vuelve a ser {r.descifrado}. La seguridad real depende de que factorizar n sea impracticable; {r.n} se factoriza a mano.</p>
      <div className="sim-controles">
        <Selector clave="clave" etiqueta="Primos" valor={clave} opciones={(['61x53', '11x13', '17x11'] as const).map((v) => ({ valor: v, texto: v.replace('x', ' × ') }))} onChange={setClave} />
        <Slider clave="mensaje" etiqueta="Mensaje (un número)" valor={m} min={2} max={max} paso={1} onChange={setMensaje} />
      </div>
    </div>
  );
}
