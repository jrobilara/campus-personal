// Cuentas de SimLineaTiempo (CONTRATO-V2 §9.15). Los eventos vienen en orden cronológico.
export const textoAnio = (a: number) => (a < 0 ? `${-a} a. C.` : String(a));
export const desdeAnterior = (ev: { anio: number }[], i: number) => (i === 0 ? null : ev[i]!.anio - ev[i - 1]!.anio);

export function posiciones(ev: { anio: number }[]) {
  const min = ev[0]!.anio, max = ev.at(-1)!.anio;
  return ev.map((e) => (max === min ? 0.5 : (e.anio - min) / (max - min)));
}

interface Conectado { id: string; conecta: string[] }
export const antecedentes = <T extends Conectado>(ev: T[], i: number) => ev[i]!.conecta.flatMap((c) => ev.filter((e) => e.id === c));
export const consecuencias = <T extends Conectado>(ev: T[], i: number) => ev.filter((e) => e.conecta.includes(ev[i]!.id));
