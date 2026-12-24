// Lo que comparten las tres pantallas de "Ponete a prueba".
import { useEffect, useRef, type ReactNode } from 'react';
import { url } from '../../lib/url';
import { areaDe, ordenOpciones, temaDe } from '../../desafio/seleccion';
import type { BancoTrivia, PreguntaBanco } from '../../desafio/tipos';
import type { Catalogo } from '../../progreso/tipos';

export interface Datos { banco: BancoTrivia; porId: Map<string, PreguntaBanco>; cat: Catalogo }

export const LETRAS = ['A', 'B', 'C', 'D'] as const;
export const nombreArea = (cat: Catalogo, id: string) => cat.areas.find((a) => a.id === id)?.nombre ?? id;
export const nombreTema = (cat: Catalogo, id: string) => cat.temas.find((t) => t.id === id)?.titulo ?? id;
/** El tema de ejemplo vive en /ejemplo/, no bajo su carpeta. */
export const urlTema = (id: string) => url(id.startsWith('ejemplo/') ? 'ejemplo/' : `${id}/`);

export const Html = ({ html, clase }: { html: string; clase?: string }) => <div className={clase} dangerouslySetInnerHTML={{ __html: html }} />;

/** Título de pantalla: recibe el foco cada vez que cambia `clave`. */
export function Titulo({ clave, nivel = 1, children }: { clave: string | number; nivel?: 1 | 2; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus(); }, [clave]);
  const H = nivel === 1 ? 'h1' : 'h2';
  return <H ref={ref} tabIndex={-1} className="des-titulo">{children}</H>;
}

export function Fuente({ datos, q }: { datos: Datos; q: PreguntaBanco }) {
  const fuente = datos.banco.fuentes[q.f] ?? '';
  return <p className="meta">Fuente: {fuente}{q.u && !fuente.includes(q.u) ? `, ${q.u}` : ''}</p>;
}

export const Enlace = ({ datos, id }: { datos: Datos; id: string }) => <a href={urlTema(temaDe(id))}>{nombreTema(datos.cat, temaDe(id))}</a>;

interface PropsOpciones {
  q: PreguntaBanco;
  semilla: number;
  elegida: number | null;
  /** con `corregida` se marcan la correcta y la elegida, y ya no se puede cambiar */
  corregida?: boolean;
  elegir: (i: number) => void;
  nombre: string;
}
/** Las 4 opciones como radios: se recorren con las flechas. El valor es la posición en pantalla, para no delatar nada. */
export function Opciones({ q, semilla, elegida, corregida = false, elegir, nombre }: PropsOpciones) {
  return (
    <fieldset className="des-campo">
      <legend className="solo-lectores">Elegí una opción</legend>
      <div className="opciones">
        {ordenOpciones(q.id, semilla).map((i, pos) => {
          const marca = !corregida ? '' : i === q.c ? 'correcta' : i === elegida ? 'incorrecta' : '';
          return (
            <label key={`${q.id}-${i}`} className={`opcion ${marca}`}>
              <input type="radio" name={nombre} value={pos} checked={elegida === i} disabled={corregida} onChange={() => elegir(i)} />
              <b aria-hidden="true">{LETRAS[pos]}</b>
              <Html html={q.o[i]!} />
              {marca && <span className="des-marca">{marca === 'correcta' ? '✓ Correcta' : '✗ Tu respuesta'}</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export const areaDeLaPregunta = (datos: Datos, q: PreguntaBanco) => nombreArea(datos.cat, areaDe(q));
