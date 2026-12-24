// El tiempo se calcula contra una hora de vencimiento, no contando ticks: una pestaña en segundo plano los atrasa.
export const SEGUNDOS_POR_PREGUNTA = 20;

export const restante = (venceEn: number, ahora: number): number => Math.max(0, Math.ceil((venceEn - ahora) / 1000));
export const reloj = (segundos: number): string => `${Math.floor(segundos / 60)}:${String(segundos % 60).padStart(2, '0')}`;

/** Lo que se anuncia al lector de pantalla al pasar de `antes` a `ahora` segundos; '' si no hay nada que decir. */
export function avisoDeTiempo(antes: number, ahora: number): string {
  if (ahora <= 0 && antes > 0) return 'Se terminó el tiempo.';
  if (ahora <= 60 && antes > 60) return 'Queda 1 minuto.';
  if (ahora <= 300 && antes > 300) return 'Quedan 5 minutos.';
  return '';
}
