import type { Cote } from '../jeu/types';

const PART_POUR_VALIDER = 0.24;
const VITESSE_POUR_VALIDER = 0.55;

export interface Glisse {
  /** De -1 (gauche) à 1 (droite). */
  readonly bouge: (part: number) => void;
  readonly choisit: (cote: Cote) => void;
}

/** Rend une carte glissable au doigt ou à la souris. Renvoie de quoi tout débrancher. */
export function rendGlissable(carte: HTMLElement, { bouge, choisit }: Glisse): () => void {
  let depart: { x: number; y: number; t: number; id: number } | undefined;
  const largeur = (): number => Math.min(420, carte.offsetWidth);

  const appuie = (e: PointerEvent): void => {
    if (depart) return;
    depart = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId };
    carte.setPointerCapture(e.pointerId);
    carte.classList.add('tenue');
  };
  const deplace = (e: PointerEvent): void => {
    if (e.pointerId !== depart?.id) return;
    const dx = e.clientX - depart.x;
    const dy = (e.clientY - depart.y) * 0.25;
    const part = Math.max(-1, Math.min(1, dx / (largeur() * PART_POUR_VALIDER)));
    carte.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.045}deg)`;
    bouge(part);
  };
  const lache = (e: PointerEvent): void => {
    if (e.pointerId !== depart?.id) return;
    const dx = e.clientX - depart.x;
    const vitesse = Math.abs(dx) / Math.max(1, e.timeStamp - depart.t);
    depart = undefined;
    carte.classList.remove('tenue');
    const franc = Math.abs(dx) > largeur() * PART_POUR_VALIDER;
    const vif = vitesse > VITESSE_POUR_VALIDER && Math.abs(dx) > 40;
    if (e.type === 'pointerup' && (franc || vif)) choisit(dx < 0 ? 'gauche' : 'droite');
    else {
      carte.style.transform = '';
      bouge(0);
    }
  };

  carte.addEventListener('pointerdown', appuie);
  carte.addEventListener('pointermove', deplace);
  carte.addEventListener('pointerup', lache);
  carte.addEventListener('pointercancel', lache);
  return () => {
    carte.removeEventListener('pointerdown', appuie);
    carte.removeEventListener('pointermove', deplace);
    carte.removeEventListener('pointerup', lache);
    carte.removeEventListener('pointercancel', lache);
  };
}
