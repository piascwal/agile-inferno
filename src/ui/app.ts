import type { IdPersonnage } from '../jeu/apparences';
import { candidats, carteCourante, commence, decide, descend, type Partie } from '../jeu/partie';
import {
  VIERGE,
  charge,
  cloture,
  disponibles,
  rencontre,
  sauve,
  type Progression,
} from '../jeu/progression';
import { Braises } from '../moteur/braises';
import { creeAlea, type Alea } from '../moteur/hasard';
import { miseAJourDisponible } from '../moteur/version';
import { Barre } from './barre';
import { montreVerdict, poseCarte } from './carte';
import { brancheClavier, ecoute, oublieEcouteurs } from './clavier';
import { Contexte } from './contexte';
import { Decor } from './decor';
import { attends, el, mouvementReduit, trouve } from './dom';
import { montreFin } from './fin';
import { metEnProd } from './livraison';
import { ouvreCollection, ouvreRecrue, ouvreReglages } from './panneaux';
import { Portes } from './portes';
import { choisitRecrue } from './recrutement';
import { montreTitre } from './titre';

const VERIFICATION_VERSION = 10 * 60 * 1000;
const CARTES_AVEC_AIDE = 2;

/** Enchaîne les écrans : titre, descente, fin, et on recommence. */
export class App {
  private readonly ctx = new Contexte();
  private readonly decor = new Decor();
  private readonly braises = new Braises(mouvementReduit());
  private readonly portes = new Portes(this.ctx);
  private readonly calque = el('<div class="calque"></div>');
  private readonly bandeau = el(
    '<button class="mise-a-jour" hidden>Nouvelle version<b>Mettre à jour</b></button>',
  );
  private zone = el('<main class="zone"></main>');
  private readonly table = el('<div class="table"></div>');
  private readonly barre = new Barre(
    this.ctx,
    () => this.pause(),
    (id) => ouvreRecrue(this.ctx, this.calque, id),
  );
  private progression: Progression = charge();
  private abandonne: (() => void) | undefined;

  monte(racine: HTMLElement): void {
    this.table.append(this.barre.racine, this.zone);
    racine.append(
      this.decor.racine,
      this.braises.canvas,
      this.table,
      this.portes.racine,
      this.calque,
      this.bandeau,
    );
    this.regleAmbiance(1);
    this.braises.demarre();
    brancheClavier();
    this.ecoutePause();
    this.surveilleVisibilite();
    this.surveilleVersion();
    void this.tourne();
  }

  private ecoutePause(): void {
    ecoute((action) => {
      if (action !== 'pause' || !this.abandonne) return false;
      this.pause();
      return true;
    });
  }

  private async tourne(): Promise<void> {
    while (true) {
      this.ctx.audio.ambiance(0);
      this.table.classList.remove('visible');
      await montreTitre(this.ctx, this.portes, this.progression, {
        collection: () => ouvreCollection(this.ctx, this.calque, this.progression),
        reglages: () => ouvreReglages(this.ctx, this.calque, { efface: () => this.efface() }),
      });
      while (await this.descente());
    }
  }

  /** Une partie complète. Vrai si le joueur en redemande une tout de suite. */
  private async descente(): Promise<boolean> {
    const alea = creeAlea(Math.floor(Math.random() * 2 ** 32));
    const depart = commence(
      {
        disponibles: disponibles(this.progression),
        premiereFois: this.progression.parties === 0,
        ...(this.progression.cicatrice && { cicatrice: this.progression.cicatrice }),
      },
      alea,
    );
    const abandon = new Promise<undefined>((resolve) => {
      this.abandonne = () => resolve(undefined);
    });
    const finie = await Promise.race([this.deroule(depart, alea), abandon]);
    this.abandonne = undefined;
    this.ctx.audio.ambiance(0);
    if (!finie) {
      this.oubliePartie();
      return false;
    }
    await this.portes.passe('fermees');
    const bilan = cloture(this.progression, finie);
    this.retiens(bilan.progression);
    return (await montreFin(this.ctx, this.calque, finie, bilan)) === 'rejouer';
  }

  private async deroule(depart: Partie, alea: Alea): Promise<Partie> {
    let p = depart;
    const jeton = this.nouveauJeton();
    this.barre.oublie();
    await this.portes.descend(p.etage, () => this.prepareEtage(p));
    while (p.phase !== 'fini') {
      if (!jeton.vivant) return p;
      this.barre.montre(p);
      if (p.phase === 'cartes' || p.phase === 'finale') p = await this.tour(p, alea);
      else if (p.phase === 'livraison')
        p = (await metEnProd(this.ctx, this.zone, this.barre, p, alea)).partie;
      else p = await this.change(p, alea);
    }
    if (jeton.vivant) await attends(700);
    return p;
  }

  /** La partie abandonnée garde son ancienne zone, hors de la page : elle ne peut plus rien afficher. */
  private oubliePartie(): void {
    const neuve = el('<main class="zone"></main>');
    this.zone.replaceWith(neuve);
    this.zone = neuve;
    oublieEcouteurs();
    this.ecoutePause();
  }

  private jeton = { vivant: false };

  /** Une partie abandonnée continue peut-être en coulisses : son jeton périmé l'arrête. */
  private nouveauJeton(): { vivant: boolean } {
    this.jeton.vivant = false;
    this.jeton = { vivant: true };
    return this.jeton;
  }

  private async tour(p: Partie, alea: Alea): Promise<Partie> {
    const carte = carteCourante(p);
    this.retiens(rencontre(this.progression, carte.qui));
    const aide = p.premiereFois && p.decisions < CARTES_AVEC_AIDE;
    this.table.classList.toggle('premiers-pas', aide);
    const cote = await poseCarte(this.ctx, this.zone, this.barre, p, carte, aide);
    const suite = decide(p, cote, alea);
    this.barre.montre(suite.partie);
    await montreVerdict(this.ctx, this.zone, carte.qui, suite);
    return suite.partie;
  }

  private async change(p: Partie, alea: Alea): Promise<Partie> {
    const choix = candidats(p, alea);
    let recrue: IdPersonnage | undefined;
    if (choix.length > 0) recrue = await choisitRecrue(this.ctx, this.zone, choix);
    const suite = descend(p, recrue, alea);
    await this.portes.descend(suite.partie.etage, () => this.prepareEtage(suite.partie, p));
    return suite.partie;
  }

  /** Pendant que les portes sont fermées, on change le décor sans toucher encore aux jauges. */
  private prepareEtage(p: Partie, avant: Partie = p): void {
    this.regleAmbiance(p.etage);
    this.table.classList.add('visible');
    this.zone.replaceChildren();
    this.barre.montre({ ...p, jauges: avant.jauges });
    this.ctx.audio.ambiance(p.etage);
  }

  private regleAmbiance(etage: number): void {
    this.braises.regle(0.15 + etage * 0.095, this.decor.montre(etage));
  }

  private pause(): void {
    if (this.ctx.enPause || !this.abandonne || this.portes.enTransit) return;
    ouvreReglages(this.ctx, this.calque, {
      abandonne: () => {
        this.jeton.vivant = false;
        this.abandonne?.();
      },
      efface: () => undefined,
    });
  }

  private retiens(p: Progression): void {
    this.progression = p;
    sauve(p);
  }

  private efface(): void {
    this.retiens(VIERGE);
    this.portes.devant.querySelector('.record')?.remove();
  }

  /** Hors de l'écran : silence, et la partie se met en pause. */
  private surveilleVisibilite(): void {
    const quitte = (): void => {
      this.ctx.audio.endort();
      this.pause();
    };
    document.addEventListener('visibilitychange', () => document.hidden && quitte());
    addEventListener('blur', quitte);
    addEventListener('pagehide', quitte);
    addEventListener('pointerup', () => this.ctx.audio.reveille());
    addEventListener('keydown', () => this.ctx.audio.reveille());
  }

  private surveilleVersion(): void {
    trouve(this.bandeau, 'b').addEventListener('click', () => location.reload());
    const verifie = async (): Promise<void> => {
      if (await miseAJourDisponible()) this.bandeau.hidden = false;
    };
    void verifie();
    setInterval(() => void verifie(), VERIFICATION_VERSION);
    document.addEventListener('visibilitychange', () => !document.hidden && void verifie());
  }
}
