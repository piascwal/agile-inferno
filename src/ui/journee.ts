import type { IdPersonnage } from '../jeu/apparences';
import { decroche, enAttente, passeLeTemps, quitte, repondMessage, texteDe } from '../jeu/chlack';
import type { Evenement, Partie, Suite } from '../jeu/etat';
import { agit, type Geste } from '../jeu/gestes';
import { avance, dossierCourant, laisseFiler, repond } from '../jeu/partie';
import { PERSONNAGES } from '../jeu/personnages';
import { REGLAGES } from '../jeu/reglages';
import type { Alea } from '../moteur/hasard';
import { Appel } from './appel';
import type { Barre } from './barre';
import { Bureau } from './bureau';
import { Chlack } from './chlack';
import { ecoute } from './clavier';
import type { Contexte } from './contexte';
import { attends, el, tous, trouve } from './dom';
import { PanneauEquipe } from './equipe';
import { ICONES } from './icones';

const VOLETS = ['bureau', 'chlack', 'equipe'] as const;
export type Volet = (typeof VOLETS)[number];
const NOMS: Readonly<Record<Volet, string>> = {
  bureau: 'Bureau',
  chlack: 'Chlack',
  equipe: 'Équipe',
};
/** Pas du chronomètre, en secondes. Un retour d'arrière-plan ne compte jamais plus. */
const PAS = 0.1;
const CHUTE = 1400;

/** Une journée de travail : le bureau, Chlack et l'équipe avancent ensemble. */
export class Journee {
  readonly racine = el(`<div class="poste" data-actif="bureau">
      <nav class="dock">${VOLETS.map(
        (v) =>
          `<button data-vers="${v}" aria-label="${NOMS[v]}">${ICONES[v]}<b>${NOMS[v]}</b><span class="badge"></span></button>`,
      ).join('')}</nav></div>`);
  private readonly bureau = new Bureau({
    repond: (i) => this.repond(i),
    continue: () => this.continue(),
  });
  private readonly chlack = new Chlack((cle, i) => this.replique(cle, i));
  private readonly equipe = new PanneauEquipe(
    (g, id) => this.geste(g, id),
    () => this.dessine(),
  );
  private readonly appel: Appel;
  private p: Partie;
  private actif: Volet = 'bureau';
  private auTelephone = false;
  private termine: (p: Partie) => void = () => undefined;
  private dernierTic = 0;

  constructor(
    private readonly ctx: Contexte,
    private readonly barre: Barre,
    depart: Partie,
    private readonly alea: Alea,
  ) {
    this.p = depart;
    this.appel = new Appel(ctx, (i) => void this.telephone(i));
    this.racine.prepend(this.bureau.racine, this.chlack.racine, this.equipe.racine);
    this.racine.append(this.appel.racine);
    for (const b of tous(this.racine, '[data-vers]')) {
      b.addEventListener('click', () => this.va(b.dataset.vers as Volet));
    }
  }

  /** Se résout quand la journée est finie, ou la partie perdue. */
  joue(): Promise<Partie> {
    this.barre.ouvreEquipe = (id) => {
      this.equipe.choisis(id);
      this.va('equipe');
    };
    this.bureau.montreDossier(this.p);
    this.dessine();
    const detache = ecoute((action, rang) => this.touche(action, rang));
    const horloge = window.setInterval(() => {
      if (this.racine.isConnected) this.tic();
      else clearInterval(horloge);
    }, PAS * 1000);
    return new Promise((resolve) => {
      this.termine = (p) => {
        clearInterval(horloge);
        detache();
        this.appel.tais();
        this.barre.ouvreEquipe = undefined;
        this.barre.notifications.oublie();
        this.termine = () => undefined;
        resolve(p);
      };
    });
  }

  private touche(action: string, rang: number): boolean {
    if (action === 'choix') {
      ({ bureau: this.bureau, chlack: this.chlack, equipe: this.equipe })[this.actif].frappe(rang);
      return true;
    }
    if (action === 'suivant' || action === 'precedent') {
      const i = VOLETS.indexOf(this.actif) + (action === 'suivant' ? 1 : -1);
      this.va(VOLETS[(i + VOLETS.length) % VOLETS.length] ?? 'bureau');
      return true;
    }
    if (action !== 'suite') return false;
    if (this.p.repondu || this.p.phase !== 'journee') this.continue();
    else this.va('bureau');
    return true;
  }

  private va(volet: Volet): void {
    if (volet !== this.actif) this.ctx.son('touche');
    this.actif = volet;
    this.racine.dataset.actif = volet;
    this.dessine();
  }

  private get presse(): boolean {
    return this.ctx.preferences.urgences;
  }

  private tic(): void {
    const { p } = this;
    if (this.ctx.enPause || p.phase === 'fini' || p.phase === 'livraison' || !this.presse) return;
    if (this.auTelephone) return this.ticAppel();
    this.encaisse(passeLeTemps(p, PAS));
    if (this.p.phase !== 'journee' || this.p.repondu || this.p.reste === undefined) return;
    const reste = this.p.reste - PAS;
    this.p = { ...this.p, reste };
    this.bat(reste);
    if (reste <= 0) this.repond();
  }

  private ticAppel(): void {
    const { appel } = this.p;
    if (!appel) return;
    const reste = appel.reste - PAS;
    this.p = { ...this.p, appel: { ...appel, reste } };
    this.appel.meche(reste / REGLAGES.temps.appel);
    if (reste <= 0) void this.telephone();
  }

  /** Les dernières secondes s'entendent. */
  private bat(reste: number): void {
    const seconde = Math.ceil(reste);
    if (seconde !== this.dernierTic && seconde <= REGLAGES.temps.alerte && seconde > 0) {
      this.ctx.son('tic', seconde <= 3 ? 1 : 0.3);
    }
    this.dernierTic = seconde;
  }

  /** Range le nouvel état et raconte ce qui vient de se passer. */
  private encaisse(suite: Suite, discret = false): void {
    this.p = suite.partie;
    for (const e of suite.evenements) this.raconte(e, discret);
    this.dessine();
    if (this.p.phase === 'fini' && !discret) {
      this.racine.classList.add('perdu');
      void attends(CHUTE).then(() => this.termine(this.p));
    }
  }

  private raconte(e: Evenement, discret: boolean): void {
    const { notifications } = this.barre;
    const ouvre = (): void => this.va('chlack');
    if (e.type === 'appel') {
      this.auTelephone = true;
      this.appel.sonne(this.p);
    } else if ('cle' in e) {
      const m = this.p.chlack.find((x) => x.cle === e.cle);
      if (!m) return;
      const ignore = e.type === 'ignore';
      const texte = ignore ? (m.retour ?? '') : texteDe(m);
      notifications.pousse({
        qui: m.de,
        titre: PERSONNAGES[m.de].nom,
        texte,
        ouvre,
        grave: ignore,
      });
    } else if (!discret) this.barre.raconte([e]);
  }

  private dessine(): void {
    const { p } = this;
    this.barre.montre(p);
    this.chlack.montre(p);
    this.equipe.montre(p);
    const part = p.reste !== undefined && p.duree ? p.reste / p.duree : 1;
    this.bureau.meche(this.presse ? part : 1);
    this.racine.style.setProperty('--reste-dossier', String(p.repondu ? 0 : part));
    this.badge('chlack', enAttente(p).length);
    this.badge('bureau', this.actif !== 'bureau' && p.repondu ? '!' : 0);
    this.badge('equipe', p.equipe.filter((c) => c.nerfs >= REGLAGES.nerfs.bout).length);
    if (p.phase === 'depart') this.bureau.montreDepart(p);
  }

  private badge(volet: Volet, valeur: number | string): void {
    const badge = trouve(this.racine, `[data-vers=${volet}] .badge`);
    badge.textContent = valeur ? String(valeur) : '';
    badge.parentElement?.classList.toggle('signale', Boolean(valeur));
  }

  /** Sans indice : le temps a parlé. */
  private repond(indice?: number): void {
    if (this.p.repondu || this.p.phase !== 'journee' || this.auTelephone) return;
    const dossier = dossierCourant(this.p);
    const tard = indice === undefined;
    const r = tard ? laisseFiler(this.p, this.alea) : repond(this.p, indice, this.alea);
    const total = Object.values(r.effets).reduce((a, b) => a + b, 0);
    this.ctx.son('frappe');
    this.ctx.vibre(total < 0 ? [18, 30, 24] : 18);
    this.encaisse(r, true);
    const dernier = this.p.rang >= this.p.agenda.length - 1;
    const suite =
      r.partie.phase === 'fini' ? 'Aïe' : dernier ? 'Fin de journée' : 'Dossier suivant';
    this.bureau.montreResultat(dossier, r, tard, suite);
    this.laisseCourir();
  }

  /** Sans chronomètre, ce sont les décisions qui font avancer l'heure. */
  private laisseCourir(): void {
    if (this.presse || this.p.phase === 'fini') return;
    this.encaisse(passeLeTemps(this.p, REGLAGES.temps.parDecision));
  }

  private continue(): void {
    if (this.auTelephone) return;
    if (this.p.phase === 'fini') return this.termine(this.p);
    if (this.p.phase === 'depart') return this.pars();
    if (!this.p.repondu) return;
    this.p = avance(this.p);
    this.ctx.son('glisse');
    if (this.p.phase === 'depart' && enAttente(this.p).length === 0) return this.pars();
    if (this.p.phase === 'journee') this.bureau.montreDossier(this.p);
    this.dessine();
  }

  private pars(): void {
    this.encaisse(quitte(this.p));
    if (this.p.phase === 'livraison') this.termine(this.p);
  }

  private replique(cle: number, indice: number): void {
    if (this.p.phase === 'fini') return;
    this.ctx.son('frappe', 0.6);
    this.ctx.vibre(12);
    this.encaisse(repondMessage(this.p, cle, indice));
    this.bureau.actualise(this.p);
  }

  private geste(geste: Geste, id: IdPersonnage): void {
    if (this.p.phase === 'fini') return;
    this.ctx.son(geste === 'denonce' || geste === 'vire' ? 'danger' : 'recrue');
    this.ctx.vibre(20);
    this.encaisse(agit(this.p, geste, id));
    this.bureau.actualise(this.p);
  }

  private async telephone(indice?: number): Promise<void> {
    if (!this.p.appel) return;
    const avant = this.p;
    const r = decroche(avant, indice);
    this.encaisse(r, true);
    await this.appel.raccroche(avant, r, indice === undefined);
    this.auTelephone = false;
    if (this.p.phase === 'fini') this.termine(this.p);
  }
}
