interface Braise {
  x: number;
  y: number;
  vitesse: number;
  taille: number;
  phase: number;
}

const NOMBRE_MAX = 70;

/** Braises qui montent en fond. Plus on descend, plus il y en a. */
export class Braises {
  readonly canvas = document.createElement('canvas');
  private readonly pinceau = this.canvas.getContext('2d');
  private braises: Braise[] = [];
  private intensite = 0;
  private couleur = '#ff7a3c';
  private avant = 0;
  private l = 0;
  private h = 0;

  constructor(private readonly fige: boolean) {
    this.canvas.className = 'braises';
    addEventListener('resize', () => this.taille());
  }

  demarre(): void {
    this.taille();
    if (this.fige) return;
    this.braises = Array.from({ length: NOMBRE_MAX }, () => ({
      x: Math.random(),
      y: Math.random(),
      vitesse: 0.03 + Math.random() * 0.09,
      taille: 1 + Math.random() * 2.6,
      phase: Math.random() * 6.28,
    }));
    requestAnimationFrame((t) => this.image(t));
  }

  regle(intensite: number, couleur: string): void {
    this.intensite = intensite;
    this.couleur = couleur;
  }

  private taille(): void {
    this.l = innerWidth;
    this.h = innerHeight;
    this.canvas.width = this.l;
    this.canvas.height = this.h;
  }

  private image(t: number): void {
    const dt = Math.min(0.05, (t - this.avant) / 1000);
    this.avant = t;
    const p = this.pinceau;
    if (p && !document.hidden) {
      p.clearRect(0, 0, this.l, this.h);
      p.fillStyle = this.couleur;
      const visibles = Math.round(NOMBRE_MAX * this.intensite);
      for (const b of this.braises.slice(0, visibles)) {
        b.y -= b.vitesse * dt;
        if (b.y < -0.02) b.y = 1.02;
        const x = (b.x + Math.sin(t / 1400 + b.phase) * 0.012) * this.l;
        p.globalAlpha = Math.min(1, b.y * 1.4) * (0.45 + 0.4 * Math.sin(t / 300 + b.phase));
        p.fillRect(x, b.y * this.h, b.taille, b.taille);
      }
    }
    requestAnimationFrame((s) => this.image(s));
  }
}
