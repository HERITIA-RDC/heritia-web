# HERITIA Web — inventaire de l'harmonisation visuelle

## Références et direction

- Références existantes : `.superdesign/design-system.md`, `docs/personal-space-design-audit.md` et les quatre captures Figma qui y sont décrites.
- Référence principale : l'espace personnel actuel (`PersonalShell`) : bleu profond `#0B3C5D`, vert d'action `#047857`, fond `#F7F9FC`, texte secondaire `#4A6FA5`, contours `#D7E2EC`, cartes blanches.
- Typographie : Geist Variable déjà chargé dans `src/index.css`.
- Le brief du 4 décembre 2026 étend cette direction à tout le Web. Les accents propres aux contenus historiques peuvent rester sémantiques, mais les éléments de navigation et d'interface doivent partager les mêmes règles.

## Inventaire des routes actives

| Zone | Routes et états | Composants structurants | Écart constaté |
| --- | --- | --- | --- |
| Site public | `/`, `/explorer`, `/explorer/:topicSlug`, `/chronologie`, `/chronologie/:periodSlug`, `/musee`, `/musee/:sectionId`, `/musee/:sectionId/:recordId`, `/guardian`, `/articles`, `/articles/lire/:articleSlug`, `/articles/:sectionSlug`, `/expeditions`, `/expeditions/parcours/:expeditionSlug`, `/expeditions/:sectionSlug`, `/communautes`, `/communautes/discussions/:discussionId`, `/communautes/:sectionSlug` | `PublicLayout`, `Navbar`, `Footer`, `Breadcrumbs`, pages de chaque module | Surfaces et accents vert émeraude dominants, nombreuses couleurs écrites en dur. |
| Navigation secondaire et système public | recherche, notifications, sous-menus, menu mobile, pages de ressources en préparation, page introuvable, états de chargement | `MegaMenu`, `MobileNavigation`, `UnavailablePage`, `NotFoundPage`, `RoutePending` | Espacements et couleurs distincts des composants personnels. |
| Authentification | `/auth`, `/auth/login`, `/auth/register`, `/auth/verify-email`, `/auth/forgot-password`, `/auth/oauth/callback`, ainsi que `/login` et `/register` | `AuthLayout`, `AuthHeader`, formulaires, composants de champs | Grand conteneur flottant et image animée ; les longs formulaires ont leur propre plafond de hauteur. |
| Espace personnel | `/profile`, `/profile/account`, `/profile/guardian`, `/profile/progress`, `/profile/quiz`, `/profile/activities`, `/profile/favorites`, `/profile/settings/security`, `/profile/passport`, `/profile/badges`, `/profile/expeditions`, `/profile/settings`, `/profile/notifications`, `/profile/messages`, `/profile/institution`, `/help` | `PersonalShell`, `UserLayout`, cartes et formulaires personnels | Direction visuelle déjà établie, mais valeurs encore codées localement. |
| Redirections | `/chronology`, `/communities`, `/museum`, `/passeport` et leurs variantes déclarées | Routeur | À préserver telles quelles. |

Les étapes historiques `first-login`, `personalization` et `account-created` partagent aussi `AuthLayout` via `AuthJourney`. Leurs routes ne sont pas actuellement montées dans le routeur : leur structure visuelle reste couverte par toute correction du layout partagé. Plusieurs fichiers de pages anciens sont hors du routeur ; ils ne servent pas de référence pour les parcours actifs.

## Composants partagés à traiter

- Fondations : `src/index.css`, alias de thème Tailwind/shadcn, polices, focus, sélection, boutons, cartes, champs et états.
- Navigation publique : `Navbar` et ses liens, sous-menus, recherche, notifications, menu utilisateur, menu mobile ; pied de page.
- Gardien : bouton de la navbar, `GuardianAvatar`, choix des quinze portraits dans `GuardianSettings`, panneau.
- Authentification : `AuthLayout` et tous ses écrans ; le panneau gauche doit rester statique sur ordinateur et le panneau droit doit porter seul le défilement des formulaires longs.
- Espace personnel : garder son organisation, reprendre ses couleurs dans les tokens communs.

## Points à vérifier avant le lancement

- Largeurs 360, 390, 768, 1024, 1280, 1440 et 1920 px ; aucun débordement horizontal, menu utilisable au clavier et au toucher.
- Texte et contrôles lisibles, focus visible, images avec alternatives adaptées, mouvement réduit pris en compte.
- Navigation réelle sur les routes publiques et personnelles, formulaires et états vides/erreur.
- `npm run build`, lint et tests existants ; le contrôle visuel navigateur reste à signaler explicitement s'il ne peut pas être exécuté.

## Réalisation et preuves du 4 décembre 2026

- Fondations : tokens bleus, verts et blancs centralisés dans `src/index.css`, couleurs de structure émeraude remplacées par le bleu commun dans les composants Web actifs. Le vert demeure la couleur des actions et des progrès.
- Navigation : liens et cibles tactiles du menu public harmonisés, sous-menu aligné immédiatement sous la navbar, rubrique Communautés accessible dans la navigation complète, menu compact utilisé jusqu'au seuil où tous les liens tiennent. Footer bleu sans flous décoratifs.
- Authentification : suppression du cadre flottant, image gauche statique, panneau droit seul défilant sur ordinateur ; défilement naturel sur mobile. Les champs et la validation n'ont pas été modifiés.
- Gardien : quinze images officielles en `object-cover` dans des cercles sans marge interne ; anneau de sélection externe. Chargement différé dans le sélecteur. Les fichiers sources et la persistance ne changent pas.
- Métadonnées : `lang="fr"`, titre et description HERITIA, favicon issu du logo existant.
- Validation : compilation de production et lint réussis ; 43 tests réussis après mise à jour de l'assertion visuelle qui attendait l'ancien fond émeraude. Brave a affiché l'inscription sur ordinateur avec défilement du panneau droit, l'accueil en grand écran et l'accueil simulé à 400 et 360 px.
- Limites de validation : le menu mobile n'a pas été contrôlé ouvert ; une interaction extérieure a interrompu l'essai. Les largeurs 390, 768, 1024, 1280, 1440 et 1920 px et toutes les routes ne disposent pas encore d'un contrôle visuel individuel. Aucun statut de prêt pour la production n'est déduit de ces seules vérifications.

## Complément du 4 décembre 2026 — recherche, logos, OAuth et Gardien

- Audit ciblé : le champ de recherche était remplacé par une icône et masqué sous 640 px ; la navbar compacte ne montrait pas d'accès direct au compte visiteur. Le footer et l'authentification plaçaient le logo vert sur des fonds bleus ou le recoloraient par filtre. Les boutons OAuth précédaient les formulaires et utilisaient des icônes génériques. Le Gardien conservait des bordures, anneaux, badges ou ombres autour de son portrait.
- Recherche : champ éditable directement visible dans la seconde ligne de la navbar sous `2xl`, intégré à la première ligne à partir de `2xl`. Requête partagée avec l'overlay existant, résultats et suggestions inchangés ; panneau déclaré comme dialogue et limité par la hauteur dynamique de l'écran. Sur la première ligne compacte : logo, menu, Gardien et accès au compte.
- Logos : `LogoMark` centralise les variantes officielles, original sur fond clair et `logo-Herita-blanc.ico` sur fond bleu. Footer, sidebar personnelle et panneau sombre de l'authentification utilisent la version blanche ; l'en-tête clair utilise l'original sans filtre.
- Authentification : icône Google multicolore, icône de marque Apple, boutons pleine largeur après le bouton principal et un séparateur sur la connexion et la première étape de l'inscription. Les appels OAuth existants restent identiques.
- Gardien : un portrait rond sans bordure, anneau, badge ni ombre dans la navbar, le sélecteur et le panneau. Le cadrage est fait en CSS ; les images et la persistance restent inchangées.
- Palette : ajout de variantes sémantiques au système CSS existant et remplacement de plusieurs valeurs locales dans la sidebar, le footer, le Trésor et les surfaces éditoriales. Le document du design system reflète ces règles et ne demande plus de masquer la recherche mobile.
- Contrôles techniques après ces modifications : `npm.cmd run build`, `npm.cmd run lint` et `npm.cmd test` réussis ; 43 tests passent.
- Limites : Superdesign a refusé les générations Gemini 3.1 Pro et Gemini Flash avec `insufficient_credits`. L'utilisateur a choisi de poursuivre uniquement les corrections locales ; aucune nouvelle maquette complète n'a donc été produite. La vérification visuelle interactive reste incomplète : l'outil de contrôle navigateur n'a pas pu établir l'URL de Brave avec assez de certitude et le navigateur intégré était indisponible. Les largeurs et parcours ci-dessus ne sont pas déclarés validés visuellement.

## Intervention suivante — accueil, navbar et mouvement

- La nouvelle référence locale est la capture `MacBook Air - 1.png` fournie par l'utilisateur. Son langage de cartes (surface blanche, bordure bleu pâle, coin arrondi, icône discrète et titre bleu) a guidé la section d'exploration. L'image reste locale à la demande explicite de l'utilisateur et n'a pas été envoyée à Superdesign.
- Navbar compacte : ordre logo, Gardien, compte, hamburger à l'extrême droite. La recherche conserve sa ligne visible. Pour les comptes connectés, notifications et messages sont accessibles dans le menu compact ; les contrôles du grand écran restent en place.
- Accueil : bouton blanc et texte bleu dans « Interroger le Gardien » ; cartes d'exploration blanches à bordure `--heritia-blue-line`, grille mobile en une colonne, agrandissement discret au survol et retour au toucher ; surface `--heritia-surface` sous l'exploration et la chronologie. Le Trésor de la semaine a été relu dans le code : sélection, image, contenu, boutons et liens n'ont pas été modifiés.
- Mouvement : `ScrollRevealScope` utilise un unique observateur par portée pour révéler une fois les sections publiques et les éléments explicitement marqués dans le tableau de bord. `StaggerContainer` et `StaggerItem` séquencent les cartes d'exploration. Les apparitions sont limitées à l'opacité, la translation courte ou l'échelle légère. Sans observateur et sous `prefers-reduced-motion`, les contenus restent visibles ; navbar, sidebar, menus, formulaires et messagerie ne reçoivent pas d'animation de défilement automatique.
- Superdesign : les crédits ont été annoncés disponibles, mais la revue automatique de l'outil a refusé l'exécution pour limite d'usage avant tout appel au service. Aucune nouvelle maquette ne peut être revendiquée pour cette intervention. Le navigateur intégré reste indisponible, donc les essais visuels et responsive ne sont pas validés.
- Validation technique finale : `npm.cmd run build`, `npm.cmd run lint` et `npm.cmd test` réussis, 43 tests sur 43. Les tests existants de la grille ont été actualisés pour sa nouvelle présentation mobile. Aucun FPS, score Web Vitals ou rendu par largeur n'a pu être mesuré dans le navigateur.
