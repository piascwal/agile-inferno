/** Renvoie un nombre dans [0, 1[. */
export type Alea = () => number;

/** Générateur à graine (mulberry32) : une même graine redonne la même partie. */
export function creeAlea(graine: number): Alea {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function melange<T>(liste: readonly T[], alea: Alea): T[] {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(alea() * (i + 1));
    const a = copie[i] as T;
    copie[i] = copie[j] as T;
    copie[j] = a;
  }
  return copie;
}
