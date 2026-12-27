// Forma de los datos que consumen las islas y las métricas. Viajan partidos (CONTRATO-V2 §8):
// /catalogo.json (todas las páginas, sin HTML) y /tarjetas.json (solo el repaso).
export type Magnitud = 'chico' | 'mediano' | 'grande';
export interface CatalogoArea { id: string; nombre: string; orden: number; color: string; colorOscuro: string; exigeCasoDeGuardia: boolean }
export interface CatalogoTema { id: string; area: string; titulo: string; orden: number }
export interface CatalogoTarjeta { id: string; tema: string; area: string }
export interface CatalogoPieza { id: string; tema: string; area: string }
export interface CatalogoProyecto { id: string; titulo: string; area: string; magnitud: Magnitud; temas: string[]; pasos: string[] }
export interface CatalogoProblema { id: string; titulo: string; area: string; minutos: number }
export interface Catalogo {
  areas: CatalogoArea[];
  temas: CatalogoTema[];
  /** en orden: área, tema y posición en practica.yaml */
  tarjetas: CatalogoTarjeta[];
  ejercicios: CatalogoPieza[];
  casos: CatalogoPieza[];
  preguntas: CatalogoPieza[];
  proyectos: CatalogoProyecto[];
  /** `expandirCatalogo` siempre lo llena */
  problemas?: CatalogoProblema[];
}
/** Lo que viaja en catalogo.json: ids locales por tema; `area` solo en el ejemplo (su carpeta no es su área). */
export interface CatalogoRed {
  areas: CatalogoArea[];
  temas: { id: string; titulo: string; orden: number; area?: string; t: string[]; e: string[]; c: string[]; q: string[] }[];
  proyectos: CatalogoProyecto[];
  /** puede faltar en la copia sin conexión de una versión anterior */
  problemas?: CatalogoProblema[];
}
/** tarjetas.json: id global → [frente en HTML, dorso en HTML] */
export type TarjetasRed = Record<string, [string, string]>;
