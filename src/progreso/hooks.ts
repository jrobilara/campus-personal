// Hooks que combinan catálogo + progreso + reloj para las islas de portada, panel y repaso.
import { useEffect, useMemo, useState } from 'react';
import { useCatalogo } from './catalogo-cliente';
import { useProgreso } from './store';
import { contarParaHoy, construirCola } from './repaso';
import { calcularPanel, type Panel } from './metricas';
import { leerAjustes, type Ajustes } from './ajustes';

/** Reloj que se actualiza cada `ms` (para que las tarjetas en aprendizaje vuelvan a su hora) y al volver a la pestaña. */
export function useAhora(ms = 30_000): Date {
  const [ahora, setAhora] = useState(() => new Date());
  useEffect(() => {
    const mirar = () => setAhora(new Date());
    const t = setInterval(mirar, ms);
    // en segundo plano el navegador atrasa los intervalos: al volver se mira en el acto
    document.addEventListener('visibilitychange', mirar);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', mirar); };
  }, [ms]);
  return ahora;
}

/** Los ajustes al día: cambian en esta pestaña (`campus:ajustes`) o en otra (`storage`). */
export function useAjustes(): Ajustes {
  const [ajustes, setAjustes] = useState(leerAjustes);
  useEffect(() => {
    const mirar = () => setAjustes(leerAjustes());
    mirar(); // pudieron cambiar entre el primer dibujo y este efecto
    window.addEventListener('campus:ajustes', mirar);
    window.addEventListener('storage', mirar);
    return () => { window.removeEventListener('campus:ajustes', mirar); window.removeEventListener('storage', mirar); };
  }, []);
  return ajustes;
}

export function useParaHoy() {
  const cat = useCatalogo();
  const p = useProgreso();
  const ahora = useAhora();
  const { nuevasPorDia, areas } = useAjustes();
  return useMemo(() => {
    if (!cat || !p) return null;
    const cola = construirCola(cat, p, ahora, nuevasPorDia, {}, areas);
    return { total: contarParaHoy(cola), vencidas: cola.vencidas.length + cola.masTarde.length, nuevas: cola.nuevas.length };
  }, [cat, p, ahora, nuevasPorDia, areas]);
}

export function usePanel(): { panel: Panel | null; catalogo: ReturnType<typeof useCatalogo> } {
  const cat = useCatalogo();
  const p = useProgreso();
  const ahora = useAhora(60_000);
  const { nuevasPorDia, areas } = useAjustes();
  const [panel, setPanel] = useState<Panel | null>(null);
  useEffect(() => {
    if (!cat || !p) return;
    let vivo = true;
    calcularPanel(cat, p, ahora, nuevasPorDia, areas).then((x) => vivo && setPanel(x));
    return () => { vivo = false; };
  }, [cat, p, ahora, nuevasPorDia, areas]);
  return { panel, catalogo: cat };
}
