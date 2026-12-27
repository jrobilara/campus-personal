// Ids de cuadernos y proyectos propios (CONTRATO-V3 §2). Fuera de las acciones puras: usa azar.
const LETRAS = 'abcdefghijklmnopqrstuvwxyz0123456789';
export const nuevoIdRenglon = (): string => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => LETRAS[b % LETRAS.length]).join('');
export const nuevoIdPropio = (): string => `mio-${nuevoIdRenglon()}`;
