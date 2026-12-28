# Consignes

- Lire `README.md` d'abord : règles du jeu, direction artistique, architecture.
- `npm run check` doit passer avant chaque livraison.
- À chaque livraison : incrémenter `version` dans `package.json`, lancer `npm run build`, committer les fichiers générés à la racine.
- 300 lignes maximum par fichier, TypeScript strict, pas de `any`. Noms, textes et commentaires en français.
- Une jauge haute est toujours bonne, une jauge basse toujours mauvaise. Ne jamais inverser.
- Pas de texte explicatif à l'écran : raccourcir, ou montrer.
- Après un changement de cartes ou de réglages : `npm run equilibrage`. Cible : un joueur attentif gagne environ une partie sur cinq avec les recrues de départ.
