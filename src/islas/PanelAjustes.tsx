import { useEffect, useRef, useState } from 'react';
import { cargarCatalogoPublicado, useCatalogo } from '../progreso/catalogo-cliente';
import { guardarAjustes, leerAjustes, type Areas, type TemaPreferido } from '../progreso/ajustes';
import {
  analizarImport, confirmarImport, contarHuerfanos, deshacerImportacion, exportarProgreso, hayCopiaPrevia, limpiarHuerfanos,
  reiniciarProgreso, ErrorProgresoDanado, leerParaExportar, resumir, unirCatalogos, type ResumenImport,
} from '../progreso/importar';
import { AVISOS } from '../progreso/avisos';
import AvisoGuardado from './AvisoGuardado';
import AreasAjustes from './AreasAjustes';
import { ErrorVersionFutura } from '../progreso/migrar';
import { almacenIdb, avisarCambioExterno, leerProgreso, mutar, useProgreso } from '../progreso/store';
import type { Progreso } from '../progreso/esquema';

const contar = (n: number, uno: string, muchos: string) => `${n} ${n === 1 ? uno : muchos}`;
type Extras = Pick<ResumenImport, 'preguntas' | 'simulacros' | 'proyectos' | 'cuadernos' | 'propios' | 'problemas'>;
/** ", 3 preguntas de trivia, 1 simulacro": solo lo que hay, para no tocar el texto de siempre. */
const extras = (r: Extras) =>
  [
    r.preguntas > 0 && contar(r.preguntas, 'pregunta de trivia', 'preguntas de trivia'),
    r.simulacros > 0 && contar(r.simulacros, 'simulacro', 'simulacros'),
    r.proyectos > 0 && contar(r.proyectos, 'proyecto empezado', 'proyectos empezados'),
    r.cuadernos > 0 && contar(r.cuadernos, 'cuaderno', 'cuadernos'),
    r.propios > 0 && contar(r.propios, 'proyecto propio', 'proyectos propios'),
    r.problemas > 0 && contar(r.problemas, 'problema trabajado', 'problemas trabajados'),
  ].filter(Boolean).map((x) => `, ${x}`).join('');
const fmtFecha = (iso: string | null) => (iso ? new Date(iso).toLocaleString('es-AR', { dateStyle: 'medium', timeStyle: 'short' }) : 'sin fecha');

export default function PanelAjustes() {
  const cat = useCatalogo();
  const progreso = useProgreso();
  const [ajustes, setAjustes] = useState(() => leerAjustes());
  const [nuevas, setNuevas] = useState(String(ajustes.nuevasPorDia));
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'mal' | 'info'; texto: string } | null>(null);
  const [pendiente, setPendiente] = useState<{ progreso: Progreso; resumen: ResumenImport; actual: ResumenImport } | null>(null);
  const [hayCopia, setHayCopia] = useState(false);
  const [textoReiniciar, setTextoReiniciar] = useState('');
  const [confirmaHuerfanos, setConfirmaHuerfanos] = useState(false);
  const [confirmaDeshacer, setConfirmaDeshacer] = useState(false);
  const archivo = useRef<HTMLInputElement>(null);

  useEffect(() => { void hayCopiaPrevia(almacenIdb).then(setHayCopia); }, [progreso]);
  // otra pestaña cambió los ajustes: sin esto, el próximo cambio desde acá los pisaría
  useEffect(() => {
    const mirar = () => { const a = leerAjustes(); setAjustes(a); setNuevas(String(a.nuevasPorDia)); };
    window.addEventListener('storage', mirar);
    return () => window.removeEventListener('storage', mirar);
  }, []);
  const huerfanos = cat && progreso ? contarHuerfanos(progreso, cat) : 0;

  const cambiarTema = (tema: TemaPreferido) => setAjustes(guardarAjustes({ tema }));
  const cambiarNuevas = (v: string) => {
    setNuevas(v);
    const n = Number(v);
    if (v.trim() !== '' && Number.isInteger(n) && n >= 0 && n <= 50) setAjustes(guardarAjustes({ nuevasPorDia: n }));
  };
  const cambiarAreas = (areas: Areas) => {
    setAjustes(guardarAjustes({ areas }));
    const quedo = JSON.stringify(leerAjustes().areas) === JSON.stringify(areas);
    setMensaje(quedo ? null : { tipo: 'mal', texto: 'No pude guardar tus áreas en este navegador: el repaso va a seguir como antes.' });
  };
  const nuevasInvalido = nuevas.trim() === '' || !Number.isInteger(Number(nuevas)) || Number(nuevas) < 0 || Number(nuevas) > 50;

  /** Nada de lo de abajo puede fallar en silencio: si no se pudo, se dice y no se cambia nada. */
  const fallo = (e: unknown) => {
    console.warn('[ajustes] no pude completar la acción', e);
    setMensaje({ tipo: 'mal', texto: e instanceof ErrorVersionFutura ? AVISOS.futuro : 'No pude guardar en este navegador. Probá de nuevo.' });
  };
  async function exportar() {
    let p: Progreso;
    try { p = await leerParaExportar(almacenIdb); } catch (e) {
      console.warn('[ajustes] no pude leer el progreso para exportar', e);
      const texto = e instanceof ErrorVersionFutura ? AVISOS.futuro
        : e instanceof ErrorProgresoDanado ? 'No exporté nada: el progreso guardado está dañado y el archivo saldría vacío.'
        : 'No exporté nada: no pude leer tu progreso en este navegador. Recargá la página y probá de nuevo.';
      setMensaje({ tipo: 'mal', texto });
      return;
    }
    const { nombre, texto } = exportarProgreso(p, new Date());
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([texto], { type: 'application/json' }));
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMensaje({ tipo: 'ok', texto: `Exportaste tu progreso en ${nombre}.` });
  }

  async function elegirArchivo(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    setPendiente(null);
    let texto: string;
    try { texto = await f.text(); } catch { setMensaje({ tipo: 'mal', texto: 'No pude leer el archivo. Tu progreso sigue igual.' }); return; }
    const a = analizarImport(texto, cat ?? undefined);
    if (!a.ok) { setMensaje({ tipo: 'mal', texto: `No importé nada y tu progreso sigue igual. ${a.error}` }); return; }
    const actual = await leerProgreso();
    setMensaje(null);
    setPendiente({ progreso: a.progreso, resumen: a.resumen, actual: resumir(actual) });
  }
  async function confirmar() {
    if (!pendiente) return;
    try { await confirmarImport(pendiente.progreso, almacenIdb); } catch (e) { setPendiente(null); fallo(e); return; }
    await avisarCambioExterno();
    setPendiente(null);
    setMensaje({ tipo: 'ok', texto: 'Listo: importé el progreso. Si te equivocaste de archivo, podés deshacer la importación.' });
  }
  async function deshacer() {
    setConfirmaDeshacer(false);
    let ok: boolean;
    try { ok = await deshacerImportacion(almacenIdb); } catch (e) { fallo(e); return; }
    await avisarCambioExterno();
    setMensaje(ok ? { tipo: 'ok', texto: 'Volví a tu progreso de antes de importar.' } : { tipo: 'info', texto: 'No hay nada que deshacer.' });
  }
  async function limpiar() {
    if (!cat) return;
    setConfirmaHuerfanos(false);
    // una copia vieja de la app toma por huérfano lo que todavía no conoce: antes de borrar se pregunta a la publicada
    let conocido;
    try { conocido = unirCatalogos(cat, await cargarCatalogoPublicado()); } catch (e) {
      console.warn('[ajustes] no pude consultar el catálogo publicado', e);
      setMensaje({ tipo: 'mal', texto: 'No borré nada: para limpiar necesito internet, porque algo de esto puede ser de un tema que esta copia de la app todavía no conoce.' });
      return;
    }
    let habia = 0;
    try {
      await mutar((p) => { habia = contarHuerfanos(p, conocido); return limpiarHuerfanos(p, conocido); });
    } catch (e) { fallo(e); return; }
    setMensaje(habia > 0
      ? { tipo: 'ok', texto: 'Borré los elementos de temas que ya no existen.' }
      : { tipo: 'info', texto: 'No borré nada: son de una versión más nueva de la app. Recargá la página.' });
  }
  async function reiniciar() {
    try { await reiniciarProgreso(almacenIdb); } catch (e) { fallo(e); return; }
    await avisarCambioExterno();
    setTextoReiniciar('');
    setMensaje({ tipo: 'ok', texto: 'Reinicié tu progreso. Tus ajustes quedaron como estaban.' });
  }

  return (
    <div className="ajustes">
      <div role="status" aria-live="polite">
        {mensaje && <div className={`aviso ${mensaje.tipo}`} data-testid="mensaje-ajustes"><p style={{ whiteSpace: 'pre-line' }}>{mensaje.texto}</p></div>}
      </div>

      <AvisoGuardado />

      <section className="bloque" aria-labelledby="tema-t">
        <h2 id="tema-t">Tema</h2>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="solo-lectores">Tema de colores</legend>
          <div className="segmentos" role="radiogroup">
            {([['claro', 'Claro'], ['oscuro', 'Oscuro'], ['sistema', 'Del sistema']] as const).map(([v, t]) => (
              <label key={v}><input type="radio" name="tema" value={v} checked={ajustes.tema === v} onChange={() => cambiarTema(v)} /><span>{t}</span></label>
            ))}
          </div>
        </fieldset>
      </section>

      <section className="bloque" aria-labelledby="nuevas-t">
        <h2 id="nuevas-t">Tarjetas nuevas por día</h2>
        <p className="meta">Cuántas tarjetas que nunca viste entran al repaso cada día (de 0 a 50). Más es más carga.</p>
        <label className="fila-acciones" style={{ marginTop: 0 }}>
          <input className="campo-simple" type="number" inputMode="numeric" min={0} max={50} value={nuevas} onChange={(e) => cambiarNuevas(e.target.value)} aria-invalid={nuevasInvalido} />
          <span>por día</span>
        </label>
        {nuevasInvalido && <p className="error-campo" role="alert">Poné un número entero de 0 a 50.</p>}
      </section>

      <AreasAjustes catalogo={cat} progreso={progreso} areas={ajustes.areas} nuevasPorDia={ajustes.nuevasPorDia} onCambiar={cambiarAreas} />

      <section className="bloque" aria-labelledby="pasar-t">
        <h2 id="pasar-t">Pasar el progreso a otro dispositivo</h2>
        <p className="meta">Exportá un archivo y abrilo en el otro dispositivo con “Importar progreso”. Importar reemplaza el progreso que tengas ahí.</p>
        <div className="fila-acciones">
          <button type="button" className="btn btn-marca" onClick={exportar}>Exportar progreso</button>
          <button type="button" className="btn" onClick={() => archivo.current?.click()}>Importar progreso</button>
          <input ref={archivo} className="archivo-oculto" type="file" accept="application/json,.json" onChange={elegirArchivo} data-testid="archivo-importar" aria-label="Archivo de progreso a importar" tabIndex={-1} />
          {hayCopia && <button type="button" className="btn" onClick={() => setConfirmaDeshacer(true)}>Deshacer la importación</button>}
        </div>
        {hayCopia && confirmaDeshacer && (
          <div className="aviso info" data-testid="confirmar-deshacer" role="alertdialog" aria-label="Confirmar que se deshace la importación">
            <p>Volvés al progreso que tenías antes de importar. Lo que estudiaste desde entonces se pierde, y no hay vuelta atrás.</p>
            <div className="fila-acciones">
              <button type="button" className="btn btn-peligro" onClick={deshacer}>Sí, deshacer</button>
              <button type="button" className="btn" onClick={() => setConfirmaDeshacer(false)} autoFocus>Cancelar</button>
            </div>
          </div>
        )}
        {pendiente && (
          <div className="aviso info" data-testid="confirmar-importacion" role="alertdialog" aria-label="Confirmar importación">
            <p>
              Vas a reemplazar tu progreso actual ({pendiente.actual.tarjetas} tarjetas, {pendiente.actual.dias} días{extras(pendiente.actual)}) por el del archivo
              ({pendiente.resumen.tarjetas} tarjetas, {pendiente.resumen.dias} días{extras(pendiente.resumen)}, exportado el {fmtFecha(pendiente.resumen.exportadoEn)}). ¿Seguir?
            </p>
            {pendiente.resumen.huerfanos > 0 && <p>{pendiente.resumen.huerfanos} elementos son de temas que ya no existen: se guardan, pero no cuentan.</p>}
            <div className="fila-acciones">
              <button type="button" className="btn btn-marca" onClick={confirmar}>Reemplazar mi progreso</button>
              <button type="button" className="btn" onClick={() => setPendiente(null)}>Cancelar</button>
            </div>
          </div>
        )}
      </section>

      {huerfanos > 0 && (
        <section className="bloque" aria-labelledby="huer-t">
          <h2 id="huer-t">Elementos huérfanos</h2>
          <p className="meta">Tenés {huerfanos} elementos de temas que ya no existen. No cuentan en el panel ni entran al repaso.</p>
          <div className="fila-acciones">
            {confirmaHuerfanos ? (
              <>
                <button type="button" className="btn btn-peligro" onClick={limpiar}>Sí, borrarlos</button>
                <button type="button" className="btn" onClick={() => setConfirmaHuerfanos(false)}>Cancelar</button>
              </>
            ) : (
              <button type="button" className="btn" onClick={() => setConfirmaHuerfanos(true)}>Limpiar elementos huérfanos</button>
            )}
          </div>
        </section>
      )}

      <section className="bloque" aria-labelledby="reini-t">
        <h2 id="reini-t">Reiniciar progreso</h2>
        <p className="meta">Borra tus tarjetas, ejercicios, casos, trivia, simulacros, proyectos, cuadernos, proyectos propios, problemas y días de estudio de este navegador. No se puede deshacer: exportá antes si querés guardar una copia. Para confirmar, escribí <code>REINICIAR</code>.</p>
        <div className="fila-acciones">
          <input className="campo-simple" style={{ width: '11rem' }} value={textoReiniciar} onChange={(e) => setTextoReiniciar(e.target.value)} aria-label="Escribí REINICIAR para confirmar" autoComplete="off" spellCheck={false} />
          <button type="button" className="btn btn-peligro" disabled={textoReiniciar !== 'REINICIAR'} onClick={reiniciar}>Reiniciar progreso</button>
        </div>
      </section>
    </div>
  );
}
