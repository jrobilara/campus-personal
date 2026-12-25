// Controles y piezas compartidas por los cinco simuladores del paquete D.
import { useId, type ReactNode } from 'react';
import { escalaLog, indiceEn } from './formato';

/**
 * Slider logarítmico que recorre una lista de valores redondos: cada flecha del teclado avanza un valor.
 * (El de ui.tsx redondea por posición y con redondeo encima se queda trabado.)
 */
export function SliderLog({ etiqueta, valor, min, max, onChange, formato, clave, deshabilitado }: {
  etiqueta: string; valor: number; min: number; max: number; onChange: (v: number) => void;
  formato: (v: number) => string; clave: string; deshabilitado?: boolean;
}) {
  const id = useId();
  const escala = escalaLog(min, max);
  return (
    <div className="sim-control">
      <label htmlFor={id}><span>{etiqueta}</span><output htmlFor={id}>{formato(valor)}</output></label>
      <input
        id={id} type="range" data-control={clave} disabled={deshabilitado} min={0} max={escala.length - 1} step={1}
        value={indiceEn(escala, valor)} aria-valuetext={formato(valor)}
        onChange={(e) => onChange(escala[Number(e.target.value)]!)}
      />
    </div>
  );
}

/** Botón que puede quedar sin efecto al usarlo: con `aria-disabled` (y no `disabled`) el foco no se pierde. */
export function BotonSuave({ children, onClick, apagado, clave }: { children: ReactNode; onClick: () => void; apagado: boolean; clave: string }) {
  return (
    <button type="button" className="sim-btn" data-control={clave} aria-disabled={apagado} onClick={() => { if (!apagado) onClick(); }}>
      {children}
    </button>
  );
}

export function Aviso({ children, tono = 'mal' }: { children: ReactNode; tono?: 'mal' | 'aviso' | 'ok' }) {
  // El contenedor queda siempre montado: así el lector de pantalla anuncia el cambio.
  return <div role="status">{children && <p className={`sim-circuito-aviso sim-circuito-${tono}`}>{children}</p>}</div>;
}
