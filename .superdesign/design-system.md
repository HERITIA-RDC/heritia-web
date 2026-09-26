# HERITIA — Direction de design du module Articles

## Produit et intention

HERITIA est une plateforme de mémoire, culture et apprentissage sur le patrimoine congolais. Articles est sa couche éditoriale : il transforme les connaissances d’Explorer, Chronologie et Musée en récits structurés, puis reconduit le lecteur vers ces modules et le Gardien de la Mémoire.

Le module ne doit jamais ressembler à un blog générique. Le sentiment recherché est celui d’une revue culturelle contemporaine, calme et crédible, intégrée au produit HERITIA.

## Identité existante — contraintes strictes

- Utiliser uniquement `Geist Variable`, sans nouvelle police éditoriale.
- Palette dominante : blanc, emerald HERITIA et neutres slate.
- Ne pas ajouter de couleur de section forte ; laisser les images porter l’atmosphère.
- Réutiliser les boutons, inputs, cards, rayons et ombres existants.
- Largeur maximale `max-w-7xl`, gouttières mobile 1rem, tablette 1.5rem, desktop 2rem.
- Surfaces : radius 1 à 1.5rem, bordures slate très légères, ombres discrètes.
- Motion sobre : fade/translation légère, zoom image subtil, aucune carte bondissante.

## Dashboard Articles

1. Hero éditorial aéré avec un seul `h1`, un texte manifeste et un visuel significatif.
2. Navigation contextuelle sticky : Vue générale, À la une, Histoire, Culture & société, Patrimoine, Dossiers, Témoignages, Actualités du patrimoine. Mobile : scroll horizontal accessible.
3. Section À la une très présente, alimentée par la même donnée que le Trésor de la semaine sur la Home.
4. Grille éditoriale contrôlée : une carte majeure, deux cartes compactes adjacentes, puis grille standard. Pas de masonry aléatoire.
5. Zone de transition “Poursuivre l’exploration” reliant Explorer, Chronologie, Musée et Gardien seulement lorsque les relations existent.
6. EmptyState et Loader officiels pour tous les états.

## ArticleCard

Une seule abstraction avec variantes `featured`, `large`, `standard`, `compact`. Ratios stables, `object-fit: cover`, fallback, titres et résumés tronqués visuellement. Lien accessible couvrant la destination sans interactions imbriquées invalides.

## Lecture

Vraie page éditoriale et non carte agrandie : en-tête, sous-titre, métadonnées, image principale, introduction, corps à largeur de lecture confortable, médias ponctuels, sources, connexions HERITIA, puis contenus liés contextuels. Le Gardien reçoit le contexte de l’article.

## Responsive

- Desktop : asymétrie éditoriale structurée.
- Tablette : deux colonnes équilibrées.
- Mobile : une colonne, navigation contextuelle défilable, métadonnées simplifiées.
- Aucun overflow horizontal de 320 à 1440 px.

## Contenu et assets

Les mocks sont explicitement éditoriaux/démonstratifs et ne prétendent pas établir des faits historiques. Les assets Articles existants comprennent une couverture de roman dupliquée, un mémorial “Ne jamais trahir le Congo” et un portrait-citation de Patrice Lumumba. Ne pas répéter la même image dans plusieurs catégories pour remplir l’écran.
