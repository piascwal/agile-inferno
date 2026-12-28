const DELAI_MAX = 4000;

/** Vrai si `distante` est strictement plus récente que `locale` (semver simple). */
export function plusRecente(distante: string, locale: string): boolean {
  const a = distante.split('.').map(Number);
  const b = locale.split('.').map(Number);
  if ([...a, ...b].some(Number.isNaN)) return false;
  for (let i = 0; i < 3; i++) {
    const ecart = (a[i] ?? 0) - (b[i] ?? 0);
    if (ecart !== 0) return ecart > 0;
  }
  return false;
}

/** Interroge version.json en tâche de fond. Tout échec est silencieux. */
export async function miseAJourDisponible(): Promise<boolean> {
  const arret = new AbortController();
  const minuteur = setTimeout(() => arret.abort(), DELAI_MAX);
  try {
    const reponse = await fetch(`./version.json?t=${Date.now()}`, {
      cache: 'no-store',
      signal: arret.signal,
    });
    const lu = (await reponse.json()) as { version?: unknown };
    return typeof lu.version === 'string' && plusRecente(lu.version, __VERSION__);
  } catch {
    return false;
  } finally {
    clearTimeout(minuteur);
  }
}
