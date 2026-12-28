# Consignes

- Lire `README.md` d'abord : règles du jeu, direction artistique, architecture.
- `npm run check` doit passer avant chaque livraison.
- À chaque livraison : incrémenter `version` dans `package.json`, lancer `npm run build`, committer les fichiers générés à la racine.
- 300 lignes maximum par fichier, TypeScript strict, pas de `any`. Noms, textes et commentaires en français.
- Une jauge haute est toujours bonne, une jauge basse toujours mauvaise. Ne jamais inverser.
- Pas de texte explicatif à l'écran : montrer. Mais les situations et les réponses sont des phrases complètes, claires, jamais télégraphiques.
- Pas de défilement, pas de carte à glisser. La pression vient du temps, des messages et des collègues.
- Après un changement de dossiers, de messages ou de réglages : `npm run equilibrage`. Cible : un joueur attentif gagne environ une partie sur cinq avec les recrues de départ.
