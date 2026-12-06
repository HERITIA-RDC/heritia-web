# Espace personnel HERITIA — audit de conception

## Références visuelles

Les quatre captures « MacBook Air » fournies le 3 décembre 2026 servent de
référence principale. Les trois autres captures détaillent les graphiques et
cartes de statistiques ; leurs chiffres et noms sont illustratifs et ne doivent
pas être intégrés comme données réelles.

La maquette utilise une sidebar bleu nuit d'environ 280 px, repliée à environ
78 px, un header blanc d'environ 74 px et un fond de travail gris bleuté clair.
Les surfaces sont blanches, avec une bordure bleu gris fine et des coins de 20 à
24 px. Le texte principal est bleu profond. Le vert identifie les actions et
la progression. Les textes secondaires et certains graphiques utilisent un
bleu moyen. La police du projet, Geist Variable, correspond à la géométrie des
captures. Les captures de statistiques montrent des cartes compactes, des
graphiques lisibles et un commentaire de progression fondé sur des données.

Le logo HERITIA est visible en haut de la sidebar. Le compte, la navigation et
les paramètres restent dans celle-ci. Le header contient le contexte de page,
un contrôle de réduction et les notifications. La version repliée conserve les
icônes et l'accès aux sections, sans laisser une vaste zone vide dans le contenu
final. Le dashboard principal dispose de quatre compteurs, d'un parcours en
cours, de l'activité récente et de cartes secondaires. Le Passeport présente
une identité culturelle et des mesures réellement acquises. Les chiffres de la
maquette de statistiques ne constituent pas une source de vérité.

## Comparaison avec le code actuel

L'espace personnel actuel est rendu par `UserLayout` avec la navbar, les
breadcrumbs et le footer publics. Sa navigation est une bande horizontale sur
petit écran et une colonne de 225 px sur grand écran. Les pages utilisent
principalement des verts et des gris. Il manque une coque autonome, un menu
repliable, un header propre au dashboard et un retour explicite au site public.

HERITIA Admin fournit des principes réutilisables : sidebar persistante,
navigation par permissions, menu de compte, header compact, cartes sans ombre
forte et états de travail. Le Web doit garder la composition et les couleurs
des maquettes jointes comme référence principale.

## Inventaire des routes personnelles actuelles

| Route | Fonction actuelle | Données / actions | Maquette jointe |
| --- | --- | --- | --- |
| `/profile` | Vue générale joueur | `GET /players/me`, progression locale, activation du mode joueur | Oui, vue générale |
| `/profile/passport` | Passeport culturel | Profil et progression locale | Oui, passeport |
| `/profile/badges` | Badges | Progression locale | Non |
| `/profile/expeditions` | Parcours | Catalogue public et progression locale | Non |
| `/profile/institution` | Espace institutionnel | `GET /players/me/institution` | Non |
| `/profile/messages` | Messagerie | `GET/POST /players/me/messages` | Non |
| `/profile/notifications` | Centre de notifications | Routes `/players/me/notifications` | Non |
| `/profile/settings` | Identité, affiliation, Gardien et préférences | API joueur partielle, préférences locales | Non |
| `/help` | Centre d'aide | Réponses éditoriales locales | Non |

Le menu de la maquette mentionne « Équipe » et « Carte de vie ». Aucun service
Web correspondant n'est établi dans le projet. Les pages Statistiques, Quiz,
Activités, Favoris et Gardien dédiées demandent une conception complémentaire.
Leur contenu final doit rester limité aux données réellement disponibles.

## Contrats et limites à traiter pendant l'intégration

`GET /players/me` fournit des totaux personnels mais pas de séries pour les
graphiques de la maquette. Les routes joueur ne sont pas encore présentes dans
le dépôt API examiné lors de l'audit précédent. Le contexte `JourneyContext`
conserve encore la progression sur l'appareil. Les préférences du Gardien et
plusieurs réglages du compte sont locaux ou indisponibles. Un graphique, une
confirmation ou une valeur zéro ne doivent jamais masquer ces absences.

## Avatars

Le dossier contient 18 PNG en RGB, tous de 1672 × 941 px, d'environ 1,6 Mo
chacun. Le fichier sans suffixe numérique est un doublon exact du `-2`.
Les suffixes `-2` à `-16` constituent un ensemble stable de 15 fichiers pour
le catalogue officiel demandé. Les suffixes `-17` et `-18` restent préservés
comme ressources supplémentaires. Les images sont horizontales et opaques :
les afficher avec `object-contain` dans un cadre adapté pour conserver les
personnages entiers. Les identifiants persistants seront `heritia-avatar-02`
à `heritia-avatar-16`, jamais les chemins produits par Vite.
