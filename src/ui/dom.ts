const INSECABLE = '\u00a0';

/** Typographie française : jamais de « ? » ou de guillemet seul en début de ligne. */
function espaces(html: string): string {
  return html.replace(/ ([?!:;»%€])/g, `${INSECABLE}$1`).replace(/« /g, `«${INSECABLE}`);
}

/** Construit un élément à partir d'un gabarit HTML. */
export function el(html: string): HTMLElement {
  const gabarit = document.createElement('template');
  gabarit.innerHTML = espaces(html.trim());
  const premier = gabarit.content.firstElementChild;
  if (!(premier instanceof HTMLElement)) throw new Error('Gabarit vide');
  return premier;
}

export function trouve(racine: ParentNode, selecteur: string): HTMLElement {
  const e = racine.querySelector(selecteur);
  if (!(e instanceof HTMLElement)) throw new Error(`Introuvable : ${selecteur}`);
  return e;
}

export function tous(racine: ParentNode, selecteur: string): HTMLElement[] {
  return [...racine.querySelectorAll<HTMLElement>(selecteur)];
}

export const attends = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

/** Relance une animation CSS portée par une classe. */
export function rejoue(e: Element, classe: string): void {
  e.classList.remove(classe);
  void (e as HTMLElement).offsetWidth;
  e.classList.add(classe);
}

export const mouvementReduit = (): boolean =>
  matchMedia('(prefers-reduced-motion: reduce)').matches;

const nombre = new Intl.NumberFormat('fr-FR');
export const euros = (n: number): string => `${nombre.format(n)} €`;
