/** Lecture et écriture locales qui n'échouent jamais (navigation privée, quota…). */
export function lis<T extends object>(cle: string, defaut: T): T {
  try {
    const brut = localStorage.getItem(cle);
    if (!brut) return defaut;
    const lu: unknown = JSON.parse(brut);
    return typeof lu === 'object' && lu !== null ? { ...defaut, ...lu } : defaut;
  } catch {
    return defaut;
  }
}

export function ecris(cle: string, valeur: object): void {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
  } catch {
    // Pas de stockage : la partie continue, sans mémoire.
  }
}
