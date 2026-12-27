// Piezas que comparten el cuaderno y la guía: el campo con tope, el borrador y los errores a la vista.
import { useId, useRef, useState } from 'react';
import { guardarBorrador, leerBorrador, limitar } from '../lib/cuaderno';
import { AVISOS } from '../progreso/avisos';
import { ErrorDatoInvalido } from '../progreso/acciones';
import { ErrorVersionFutura } from '../progreso/migrar';

export function textoError(e: unknown): string {
  console.warn('[cuaderno] no pude guardar', e);
  if (e instanceof ErrorVersionFutura) return `${AVISOS.futuro} Lo que escribiste sigue acá.`;
  if (e instanceof ErrorDatoInvalido) return e.message;
  return 'No pude guardar en este navegador. Lo que escribiste sigue acá: probá de nuevo.';
}

export function bajar(nombre: string, texto: string, tipo: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([texto], { type: tipo }));
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Para los botones que escriben: mientras uno está en marcha, otro clic no hace nada (la referencia corta hasta el doble clic). */
export function useUnaVez() {
  const corriendo = useRef(false);
  const [ocupado, setOcupado] = useState(false);
  const unaVez = async (f: () => Promise<void>) => {
    if (corriendo.current) return;
    corriendo.current = true;
    setOcupado(true);
    try { await f(); } finally { corriendo.current = false; setOcupado(false); }
  };
  return [ocupado, unaVez] as const;
}

/** Campos de texto de un formulario, guardados en el acto para que no se pierdan al salir. */
export function useBorrador(casillero: string, inicial: () => Record<string, string>) {
  const [v, setV] = useState<Record<string, string>>(() => {
    const x = leerBorrador(casillero);
    const base = inicial();
    if (x && typeof x === 'object') for (const k of Object.keys(base)) {
      const y = (x as Record<string, unknown>)[k];
      if (typeof y === 'string') base[k] = y;
    }
    return base;
  });
  const [sinBorrador, setSinBorrador] = useState(false);
  const poner = (x: Record<string, string>) => {
    setV(x);
    const limpio = Object.entries(x).every(([k, y]) => k === 'fecha' || y === '');
    setSinBorrador(!guardarBorrador(casillero, limpio ? null : x));
  };
  return { v, poner, sinBorrador };
}

interface PropsCampo {
  etiqueta: string;
  valor: string;
  onCambio: (v: string) => void;
  tope?: number;
  largo?: boolean;
  tipo?: 'text' | 'date';
  decimal?: boolean;
  lista?: string;
  onBlur?: () => void;
  onEnter?: () => void;
}
/** Corta en el tope y lo dice (nada de `maxLength`, que recorta lo pegado sin avisar). */
export function Campo({ etiqueta, valor, onCambio, tope, largo, tipo = 'text', decimal, lista, onBlur, onEnter }: PropsCampo) {
  const [cortado, setCortado] = useState<'' | 'parte' | 'nada'>('');
  const aviso = useId();
  const cambiar = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const r = tope ? limitar(valor, el.value, tope) : null;
    setCortado(r?.cortado ?? '');
    if (r?.cortado) {
      el.value = r.texto;
      el.setSelectionRange(r.cursor, r.cursor);
    }
    const texto = r ? r.texto : el.value;
    if (texto !== valor) onCambio(texto);
  };
  const comunes = { value: valor, onBlur, 'aria-describedby': cortado ? aviso : undefined };
  return (
    <div className="cua-campo">
      <label>
        <span>{etiqueta}</span>
        {largo
          ? <textarea rows={2} {...comunes} onChange={(e) => cambiar(e.target)} />
          : <input type={tipo} inputMode={decimal ? 'decimal' : undefined} list={lista} autoComplete="off" {...comunes} onChange={(e) => cambiar(e.target)}
              onKeyDown={onEnter ? (e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter(); } } : undefined} />}
      </label>
      {cortado && <p className="cua-error" id={aviso} role="alert">Máximo {tope} caracteres: lo que agregaste {cortado === 'nada' ? 'no entró' : 'entró solo una parte'}. Lo que ya estaba no se tocó.</p>}
    </div>
  );
}
