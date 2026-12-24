// Cuentas de SimMuestreo (CONTRATO-V2 §9.7), sin redondear.

/** Conversor de N bits con referencia `ref`: trunca hacia abajo y recorta la entrada a [0, ref]. */
export function adc(bits: number, ref: number, entradaPedida: number) {
  const niveles = 2 ** bits;
  const entrada = Math.min(ref, Math.max(0, entradaPedida));
  const lsb = ref / niveles;
  // 1e-9: que un borde exacto no caiga en el escalón de abajo por el punto flotante
  const codigo = Math.min(niveles - 1, Math.floor((entrada / ref) * niveles + 1e-9));
  const reconstruida = codigo * lsb;
  return { entrada, niveles, lsb, codigo, reconstruida, error: entrada - reconstruida };
}

/** Frecuencia que se "ve" al muestrear `f` a `fs`. `conSigno` sirve para dibujar la senoidal que pasa por las muestras. */
export function aliasing(f: number, fs: number) {
  const conSigno = f - fs * Math.round(f / fs);
  return { nyquist: fs / 2, conSigno, aparente: Math.abs(conSigno), alcanza: fs > 2 * f };
}

export function pwm(cicloUtil: number, frecuencia: number, tension: number) {
  const d = cicloUtil / 100;
  const periodoUs = 1e6 / frecuencia;
  return { media: d * tension, eficaz: tension * Math.sqrt(d), periodoUs, altoUs: d * periodoUs };
}

/** Vértices [t en períodos, volts] de la onda cuadrada durante `periodos` períodos. */
export function ondaPwm(cicloUtil: number, tension: number, periodos: number): [number, number][] {
  const d = cicloUtil / 100;
  if (d <= 0) return [[0, 0], [periodos, 0]];
  if (d >= 1) return [[0, tension], [periodos, tension]];
  const v: [number, number][] = [];
  for (let k = 0; k < periodos; k++) v.push([k, tension], [k + d, tension], [k + d, 0], [k + 1, 0]);
  return v;
}
