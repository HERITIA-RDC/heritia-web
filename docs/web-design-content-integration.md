# HERITIA Web — diagnostic et état de validation

## Référence visuelle

HERITIA Admin utilise Geist, des surfaces claires, des bordures discrètes et
des retours d'action lisibles. HERITIA Web reprend ces principes de finition
tout en conservant le vert comme couleur principale. Le bleu sert uniquement
aux informations ; l'ambre et le rouge signalent les avertissements et erreurs.

La section « Commencez votre exploration » propose dix destinations dont les
fonds d'icônes utilisent des accents doux et distincts. Les cartes gardent une
surface blanche et des interactions sobres.

## Architecture actuelle

- Le routeur React charge les espaces publics et privés de façon différée.
- L'authentification Web conserve des profils et une session dans le stockage
  local du navigateur. Elle n'utilise pas encore les routes d'authentification
  de `heritia-api` ; aucun contrat n'a été changé dans cette passe.
- Les articles utilisent un service qui lit soit un snapshot local, soit la
  route publique `/api/v1/content/contributions` selon la configuration.
- Les expéditions et la chronologie utilisent encore des snapshots locaux.
  Le Musée affiche déjà un état vide sans créer de fiches fictives.
- `heritia-api` expose des routes publiques pour les contributions,
  expéditions et ressources documentaires. Les requêtes sont filtrées côté
  serveur sur les publications visibles sur Web.
- Les données personnelles du passeport, des badges et de la progression ont
  leur propre stockage et ne relèvent pas de HERITIA Docs.

## Écarts identifiés

1. Des statistiques fixes sont affichées sur l'accueil sans source réelle.
2. Le mode local des articles et les expéditions affichent encore du contenu
   de démonstration. La chronologie utilise aussi un jeu de données local.
3. La récupération des contributions est limitée à une page de 100 éléments.
   La recherche et le détail restent côté navigateur dans ce module.
4. Les tests des articles supposent des données de démonstration et échouent
   en mode API si le service n'est pas disponible.
5. L'accès HTTP au serveur Vite local est bloqué depuis le navigateur intégré
   de cette session. La revue visuelle responsive et les interactions doivent
   être vérifiées via une URL de prévisualisation accessible.
6. La source documentaire réelle, les médias, CORS et les routes profondes en
   production n'ont pas encore été vérifiés en situation déployée.

## Vérifications de la phase visuelle

- TypeScript et build de production : réussis.
- ESLint : réussi.
- Tests en mode démonstration : 20 réussis.
- Serveur de développement : démarré, mais inaccessible au navigateur intégré.
- Revue des pages, tailles d'écran et interactions : en attente d'une URL
  accessible.
- Les toasts limitent les doublons visibles et les fenêtres de confirmation
  distinguent les actions ordinaires des actions destructives.
- Les formulaires de connexion et d'inscription montrent un état de traitement
  pendant l'opération et bloquent une deuxième soumission.

La phase d'intégration des données réelles commencera après cette revue
fonctionnelle et visuelle, conformément au brief.
