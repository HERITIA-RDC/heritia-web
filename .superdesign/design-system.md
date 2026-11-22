# HERITIA Web — Direction de design 2026

## Produit et intention

HERITIA est une plateforme publique de mémoire, culture et apprentissage consacrée au patrimoine de la République démocratique du Congo. L’expérience doit donner envie d’explorer, tout en restant crédible, accessible et calme. Le design associe la force d’une revue culturelle contemporaine à la clarté fonctionnelle des dashboards HERITIA Admin.

## Identité obligatoire

- Utiliser uniquement `Geist Variable`.
- Conserver le vert HERITIA comme couleur structurante : emerald-950 pour les fonds profonds, emerald-700/800 pour les actions, emerald-50/100 pour les surfaces légères.
- Utiliser principalement le blanc et les neutres slate. Les accents terre, ambre ou brique restent rares et servent à distinguer un statut ou une mémoire éditoriale.
- Utiliser le logo réel `src/assets/images/logo-Herita2.png` dans toute position de marque. Aucun monogramme, emoji, pictogramme générique ou logo inventé.
- Largeur principale `max-w-7xl`, gouttières de 1rem sur mobile, 1.5rem sur tablette et 2rem sur desktop.
- Rayons de 0.75 à 1.5rem. Bordures fines. Ombres très légères réservées à la séparation ou aux overlays.
- Cibles tactiles d’au moins 44 px, focus visible, contraste lisible et structure sémantique.
- Motion de 180 à 650 ms, easing fluide, translations courtes et zoom d’image subtil. Respecter `prefers-reduced-motion`.

## Principes repris de HERITIA Admin

- Les pages commencent par une hiérarchie claire : contexte, titre, description et action principale.
- Les statistiques utilisent une grille responsive de cartes sobres, avec libellé, valeur réelle, icône et destination existante.
- Les zones de travail associent une surface blanche, une bordure slate et un espacement régulier. Elles évitent les ombres décoratives.
- Les statuts utilisent une couleur fonctionnelle et un libellé explicite.
- Les formulaires présentent un label court, un champ compact, une aide optionnelle et un message d’erreur proche du champ.
- Les états vides expliquent ce qui manque et proposent une action uniquement lorsqu’une destination réelle existe.
- Les Toasts temporaires apparaissent en haut à droite sur desktop et sous la zone sûre sur mobile. Ils peuvent s’empiler et distinguent succès, erreur, avertissement et information.
- Les notifications persistantes sont présentées dans un panneau séparé du système de Toasts.

## Navigation, profil et footer

- La navbar est l’exception à la largeur principale `max-w-7xl` : son contenu utilise toute la largeur de l’écran, avec les gouttières globales de 1rem, 1.5rem et 2rem.
- Le Gardien de la mémoire reste visible directement dans la navbar à toutes les largeurs, y compris sur mobile. La recherche et les notifications peuvent se masquer sous 640 px afin de préserver cette action, le profil et le menu mobile sans débordement.
- Le bouton de profil réutilise le composant `Avatar` partagé. Lorsqu’une photo utilisateur existe, elle est affichée dans un cercle sans bordure, sans anneau, sans fond vert et sans ombre.
- Le footer conserve son vert profond historique (`emerald-950`). Ses panneaux secondaires utilisent `emerald-900/40` et ses séparateurs `emerald-800/70`, afin de garder davantage de profondeur que le Trésor de la semaine.

## Hero de l’accueil

- Composition inspirée de la référence fournie : texte compact et centré verticalement dans la colonne gauche, deux rubans d’images dans la colonne droite et fond blanc continu avec la page.
- Sur desktop, limiter le titre principal à environ 2.25–2.75rem. Sur mobile, viser 1.85–2.25rem. Le paragraphe reste à 0.9–1rem avec une largeur de lecture courte.
- Utiliser quatorze images réelles du dossier `src/assets/images`, réparties dans deux colonnes aux cartes verticales régulières. Aucun chiffre, avatar ou contenu fictif.
- Les deux rubans descendent lentement et en boucle continue, comme une ceinture. Les vitesses peuvent différer légèrement pour éviter un mouvement mécanique.
- Un masque court et des nappes de brume blanches légères aux bords supérieur et inférieur font apparaître puis disparaître les images dans la page. La zone pleinement visible couvre environ 88 % de la hauteur afin que l’effet reste discret.
- Sur mobile, le texte est centré puis les deux rubans apparaissent sous les actions dans une fenêtre plus courte. Le mouvement respecte `prefers-reduced-motion` et devient statique lorsque cette préférence est active.
- Le texte existant est conservé : redécouverte de l’histoire et du patrimoine de la RDC, mémoire collective, exploration et transmission.
- Deux actions réelles : descendre vers l’exploration et ouvrir Explorer.
- Ajouter des repères sobres issus du contenu réel, par exemple les grands domaines disponibles dans la navigation. Ne pas afficher de nombre de membres ou de statistique fictive.
- Desktop : grille texte/visuel ou scène plein cadre avec texte intégré, hauteur maîtrisée sous la navbar.
- Mobile : texte avant image, titres sans débordement, actions empilables et image principale au ratio stable.

## Authentification

- Sur desktop, image et formulaire doivent tenir ensemble dans la hauteur visible lorsque le contenu le permet.
- Le défilement appartient à la page. Éviter les colonnes avec `overflow-y-auto` et les scrolls imbriqués.
- Les formulaires denses peuvent utiliser deux colonnes pour les champs courts à partir de 768 px.
- Chaque étape garde la même structure : identité HERITIA, progression, titre, aide, formulaire, feedback et actions.
- Les pages courtes utilisent un panneau centré et compact. Les inscriptions longues gardent un flux de page naturel.
- Le modal documentaire devient une feuille responsive : en-tête compact, sections claires, zone de dépôt accessible, fichiers listés avec métadonnées, statut et suppression. Un seul conteneur peut défiler si la hauteur réelle l’exige.

## Trésor de la semaine

- Le « Trésor de la semaine » ne porte aucune marge supérieure. La respiration avec « Commencez votre exploration » vient du `padding-bottom` de 6rem appliqué au bloc d’exploration après ses cartes. Le trésor occupe toute la largeur disponible sans rayon extérieur.
- Sur desktop, la hauteur reste compacte, autour de 340 px : l’image occupe 30 % de la largeur et le contenu éditorial les 70 % restants.
- Les informations sont réparties en deux zones lisibles : titre, description, métadonnées et actions au centre ; résumé et repères hebdomadaires dans un panneau latéral discret.
- Le fond utilise un vert HERITIA adouci (`#0f5f4d`) et les accents autrefois jaunes deviennent orange. Les contrastes restent sobres et institutionnels.
- L’action « Ouvrir le trésor » est compacte, semi-transparente et intégrée au fond. Le favori reste une action secondaire.
- Les animations se limitent à un léger zoom de l’image et au déplacement court de la flèche, avec respect de `prefers-reduced-motion`.
- Sur mobile, l’image précède le contenu empilé. Aucun texte ne doit déborder entre 320 et 1440 px.

## Dashboard joueur

- En-tête d’identité compact avec avatar, rôle, accès aux paramètres et Passeport.
- Première rangée : expéditions commencées, expéditions terminées, étapes découvertes et badges obtenus, calculés depuis `JourneyState`.
- Afficher la progression du parcours actif, l’activité récente et les contributions communautaires de l’utilisateur lorsqu’elles existent.
- Les quiz restent en état indisponible tant qu’aucun résultat validé n’est relié au profil.
- Les favoris n’apparaissent que si la persistance existante permet de les identifier.
- Les cartes de progression doivent guider vers `/profile/expeditions`, `/profile/badges` ou `/profile/passport`.

## Dashboard institutionnel

- Détecter les profils `school`, `university` et `museum`.
- Présenter l’identité, l’adresse, l’année de création, la description, les liens, les documents et leurs vrais statuts.
- Calculer les contributions à partir des contributions communautaires du compte actif et regrouper leurs statuts réels.
- Afficher des états vides pour les indicateurs sans données. Ne jamais inventer publications, événements, expéditions proposées ou tendances.
- Donner accès aux paramètres du profil et aux contributions existantes, sans introduire des routes administratives.

## Feedback

- Toast horizontal compact de largeur maximale 24rem, avec bordure fine, fond très légèrement teinté, coins peu arrondis et texte court. Aucune icône, aucune barre latérale colorée et aucune ombre décorative.
- Le statut se distingue uniquement par la teinte du fond et de la bordure : vert pâle pour le succès, rouge pâle pour l’erreur, ambre pâle pour l’avertissement et neutre pour l’information.
- Un petit caractère `×` ferme le Toast à droite. L’entrée combine un fondu et une translation verticale courte depuis le haut sur 280 à 360 ms. Lorsqu’une pile est créée, les boîtes apparaissent du haut vers le bas avec un décalage progressif de 60 à 90 ms. La sortie utilise un fondu et une translation verticale légère. Aucune translation latérale, aucune animation permanente. Respecter `prefers-reduced-motion`.
- Position desktop : `top: navbar + 1rem`, droite 1.5rem. Position mobile : sous la zone sûre, largeur disponible avec 1rem de marge. Les Toasts s’empilent avec un espacement régulier et le plus récent apparaît en premier.
- Durée automatique de 4 à 6 secondes selon le niveau. Les erreurs importantes peuvent rester visibles jusqu’à leur fermeture manuelle.
- Panneau de notifications ancré à la cloche, largeur maximale 24rem, clairement séparé des Toasts temporaires. En absence de données, afficher un état vide compact.
- Dialogues de confirmation : titre précis, conséquence, annulation puis action principale.

## Responsive et performance

- Aucun débordement horizontal entre 320 et 1440 px.
- Les sidebars deviennent des navigations horizontales défilables sur petit écran.
- Les graphiques ne sont utilisés que lorsqu’une série réelle existe. Une barre de progression est préférable pour une seule valeur.
- Les images utilisent `object-fit: cover`, un cadrage explicite et un fallback accessible.
- Éviter les animations permanentes, les grands flous et les ombres lourdes.
