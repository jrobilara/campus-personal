// Qué se le dice al usuario según cómo esté lo guardado. Lo comparten Repaso, Ajustes, Progreso y el desafío.
import type { EstadoGuardado } from './store';

export const AVISOS: Record<Exclude<EstadoGuardado, 'ok'>, string> = {
  futuro: 'Tu progreso es de una versión más nueva de la app. Recargá la página.',
  danado: 'El progreso guardado en este navegador está dañado y no lo pude leer. Antes de escribir encima guardo una copia aparte; este aviso queda mientras esa copia exista (se borra al reiniciar el progreso).',
  ilegible: 'No pude leer tu progreso en este navegador, así que lo que ves vacío no es tu progreso real. Recargá la página.',
};
