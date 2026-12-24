// trivia.json (CONTRATO-V2 §8): el banco completo, solo lo pide /desafio/.
export interface PreguntaBanco {
  id: string;
  /** 0 básico, 1 intermedio, 2 avanzado */
  dif: 0 | 1 | 2;
  p: string;
  o: [string, string, string, string];
  /** índice de la correcta en `o` (la app mezcla las opciones) */
  c: 0 | 1 | 2 | 3;
  x: string;
  /** clave de `fuentes` */
  f: string;
  u?: string;
  /** solo en el ejemplo: su carpeta no es su área */
  area?: string;
}
export interface BancoTrivia {
  /** "<temaId>#<idFuente>" → "Ross, Introduction to Probability…, cap. 2" */
  fuentes: Record<string, string>;
  preguntas: PreguntaBanco[];
}
