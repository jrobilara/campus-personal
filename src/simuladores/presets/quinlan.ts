// Table 1 ("A small training set") de J. R. Quinlan, "Induction of Decision Trees", Machine Learning 1, 1986, pág. 86.
// Transcripta y verificada contra el artículo (https://hunch.net/~coms-4771/quinlan.pdf). P = sí se juega, N = no.
export interface Dia { cielo: string; temperatura: string; humedad: string; viento: string; juega: boolean }

const d = (cielo: string, temperatura: string, humedad: string, viento: string, juega: boolean): Dia => ({ cielo, temperatura, humedad, viento, juega });

export const JUGAR: Dia[] = [
  d('soleado', 'calor', 'alta', 'no', false),
  d('soleado', 'calor', 'alta', 'sí', false),
  d('nublado', 'calor', 'alta', 'no', true),
  d('lluvia', 'templado', 'alta', 'no', true),
  d('lluvia', 'fresco', 'normal', 'no', true),
  d('lluvia', 'fresco', 'normal', 'sí', false),
  d('nublado', 'fresco', 'normal', 'sí', true),
  d('soleado', 'templado', 'alta', 'no', false),
  d('soleado', 'fresco', 'normal', 'no', true),
  d('lluvia', 'templado', 'normal', 'no', true),
  d('soleado', 'templado', 'normal', 'sí', true),
  d('nublado', 'templado', 'alta', 'sí', true),
  d('nublado', 'calor', 'normal', 'no', true),
  d('lluvia', 'templado', 'alta', 'sí', false),
];
