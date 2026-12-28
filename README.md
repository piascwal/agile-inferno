# Agile Inferno

BigCorp est l'enfer. Littéralement. Tu prends l'ascenseur, neuf étages à descendre pour livrer Phoenix, une appli qui réserve une salle de réunion.

**Jouer :** https://piascwal.github.io/agile-inferno/

## Règles

- Une carte, deux réponses. Les flèches sur les boutons disent ce que chaque réponse fait aux jauges ; « ? ? ? » est un pari.
- Trois jauges : Équipe, Code, Direction. Une jauge à zéro et c'est la porte.
- Cinq cartes par étage, puis une mise en prod. Plus la jauge Code est haute, plus elle a de chances de passer.
- Après chaque mise en prod, une recrue parmi trois. Chacune a un pouvoir et ses propres ennuis.
- Chaque partie finie débloque une recrue. Une défaite donne aussi un bonus sur la jauge qui t'a perdu.

## Direction artistique

Trois mots : **franc, infernal, pince-sans-rire.**

- **Dessin** : portraits vectoriels construits en code (`src/ui/portraits/`), aplats, ombre franche à droite, lueur rouge venue du bas. Aucune image dans le dépôt.
- **Cornes** : la direction en a, l'équipe a des cernes. Personne n'en parle jamais.
- **Couleurs** : encre `#1c0a16`, os `#fff1df`, feu `#ff4a1c` ; Équipe `#ffc83d`, Code `#3de0b0`, Direction `#ff7eb6`. Chaque étage a sa lumière (`src/ui/decor.ts`).
- **Typographie** : Archivo, très étroite et très grasse pour ce qui claque ; Doto pour le cadran de l'ascenseur.
- **Textes** : une carte tient en 85 caractères, un choix en 26, une chute en 48. Un test le vérifie.

## Architecture

| Dossier       | Rôle                                                              |
| ------------- | ----------------------------------------------------------------- |
| `src/jeu/`    | Règles, cartes, personnages. Logique pure, testée.                |
| `src/moteur/` | Son synthétisé, musique, braises, hasard, stockage, version.      |
| `src/ui/`     | Écrans, portraits, décor, gestes. `app.ts` enchaîne le tout.      |
| `tests/`      | Règles, longueur des textes, progression, simulation d'équilibre. |

Pour ajouter une carte : `src/jeu/cartes/`. Pour régler la difficulté : `src/jeu/reglages.ts`, puis `npm run equilibrage`.

## Commandes

```sh
npm install
npm run dev          # développement
npm run check        # types, lint, format, tests
npm run equilibrage  # 12 000 parties simulées
npm run build        # construit et publie à la racine
```

GitHub Pages sert la racine de `main`. `index.html`, `version.json`, `icone.svg` et `manifest.webmanifest` à la racine sont **générés** par `npm run build` : ne pas les modifier à la main.
