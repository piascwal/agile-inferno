# Agile Inferno

BigCorp est l'enfer. Littéralement. Tu prends l'ascenseur, neuf étages à descendre pour livrer Phoenix, une appli qui réserve une salle de réunion.

**Jouer :** https://piascwal.github.io/agile-inferno/

## Règles

- **Un étage, une journée de bureau** : 9 h, 17 h 58, puis la mise en prod. Quatre dossiers à trancher, et tout le reste qui tombe en même temps.
- **Trois jauges** : Équipe, Code, Direction. Une jauge à zéro et c'est la porte. Les flèches sur chaque réponse disent ce qu'elle fait.
- **Le bureau** : une situation, trois réponses, toutes mauvaises à leur façon. La mèche brûle : si elle s'éteint, la pire réponse part toute seule. Certains dossiers demandent un nom : on choisit un visage.
- **Chlack** : la hiérarchie et les collègues écrivent pendant ce temps-là. Un message sans réponse est une réponse, la pire. Le téléphone, lui, coupe la parole à tout le monde.
- **L'équipe** : chacun a un pouvoir et un anneau de calme. Tendu, il échoue une fois sur deux. À bout, toujours. À zéro, burn-out. Deux gestes par jour : café, congé, dénonciation, licenciement. Un collègue dénoncé n'oublie pas.
- **Le plan social** : trois épisodes, aux étages 4, 6 et 8. Ce que tu as dit au début compte à la fin.
- **La mise en prod** : elle dépend de la jauge Code. Une nuit blanche l'améliore, aux frais des nerfs.
- Chaque partie finie débloque une recrue. Une défaite donne un bonus sur la jauge qui t'a perdu. La partie est gardée au début de chaque étage.

## Direction artistique

Trois mots : **franc, infernal, pince-sans-rire.**

- **Dessin** : portraits vectoriels construits en code (`src/ui/portraits/`), aplats, ombre franche à droite, lueur rouge venue du bas. Aucune image dans le dépôt.
- **Cornes** : la direction en a, l'équipe a des cernes. Personne n'en parle jamais.
- **Couleurs** : encre `#1c0a16`, os `#fff1df`, feu `#ff4a1c` ; Équipe `#ffc83d`, Code `#3de0b0`, Direction `#ff7eb6`. Chaque étage a sa lumière (`src/ui/decor.ts`).
- **Typographie** : Archivo, très étroite et très grasse pour ce qui claque ; Doto pour le cadran de l'ascenseur.
- **Textes** : de vraies phrases, une situation qu'on comprend sans connaître le jeu, puis la chute. 290 caractères au plus pour un dossier, 70 pour une réponse, 130 pour un résultat. Un test le vérifie. Le ton est cynique et vise l'entreprise, jamais ceux qui la subissent.

## Architecture

| Dossier       | Rôle                                                               |
| ------------- | ------------------------------------------------------------------ |
| `src/jeu/`    | Règles, dossiers, messages, équipe. Logique pure, testée.          |
| `src/moteur/` | Son synthétisé, musique, braises, hasard, stockage, version.       |
| `src/ui/`     | Volets, portraits, décor. `app.ts` enchaîne, `journee.ts` cadence. |
| `tests/`      | Règles, longueur des textes, progression, simulation d'équilibre.  |

Pour ajouter un dossier : `src/jeu/dossiers/`. Un message Chlack : `src/jeu/messages/`. Les textes acceptent `{cible}`, `{de cible}` et `[masculin|féminin]`. Pour régler la difficulté : `src/jeu/reglages.ts`, puis `npm run equilibrage`.

## Commandes

```sh
npm install
npm run dev          # développement
npm run check        # types, lint, format, tests
npm run equilibrage  # 4 800 parties simulées
npm run build        # construit et publie à la racine
```

GitHub Pages sert la racine de `main`. `index.html`, `version.json`, `icone.svg` et `manifest.webmanifest` à la racine sont **générés** par `npm run build` : ne pas les modifier à la main.
