// Tiempo de las animaciones de SimMovimiento: nunca arranca solo; con menos movimiento solo hay paso a paso.
import { useState, type RefObject } from 'react';
import { Boton, Botones, Slider, useBucle, useVisible } from '../ui';
import { num } from '../formato';
import { useMenosMovimiento } from '../../lib/tema';

export function useReloj(duracion: number, raiz: RefObject<Element | null>) {
  const [t, setT] = useState(0);
  const [andando, setAndando] = useState(false);
  const menos = useMenosMovimiento();
  const visible = useVisible(raiz);
  const ahora = Math.min(t, duracion);
  const corre = andando && !menos && ahora < duracion;
  useBucle((dt) => setT((x) => Math.min(duracion, x + dt)), { pausado: !corre, pasoMs: 40, visible });
  const controles = (
    <>
      <Botones>
        {!menos && <Boton clave="animar" activo={corre} onClick={() => { if (ahora >= duracion) setT(0); setAndando(!corre); }}>Animar</Boton>}
        <Boton clave="paso" onClick={() => { setAndando(false); setT(ahora >= duracion ? 0 : Math.min(duracion, ahora + duracion / 10)); }}>Paso</Boton>
        <Boton clave="reiniciar" onClick={() => { setAndando(false); setT(0); }}>Reiniciar</Boton>
      </Botones>
      <div className="sim-controles">
        <Slider clave="tiempo" etiqueta="Momento" valor={ahora} min={0} max={duracion} paso={duracion / 200} formato={(v) => `${num(v, 2)} s`}
          onChange={(v) => { setAndando(false); setT(v); }} />
      </div>
    </>
  );
  return { t: ahora, controles };
}
