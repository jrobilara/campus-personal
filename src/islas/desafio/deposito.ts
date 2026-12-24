/** sessionStorage, o `null` si el navegador no deja ni tocarlo. */
export function deposito(): Storage | null {
  try { return globalThis.sessionStorage ?? null; } catch { return null; }
}
