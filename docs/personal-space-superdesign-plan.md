# Plan de conception Superdesign — espace personnel HERITIA

## Projet et références

Canvas : https://superdesign.dev/teams/f09df36c-4789-4362-a012-13ffb5198cc9/projects/cc9cc66a-90a2-459f-827f-8a973e0fd2c5

Les quatre captures principales sont importées comme références distinctes :
vue générale, sidebar réduite, passeport et statistiques. Une capture de
graphique détaillé et le logo officiel sont également importés. Les maquettes
restent intactes sur le canvas. Le nouveau design system personnel est décrit
dans `.superdesign/design-system.md` ; son périmètre ne couvre pas le site
public.

## Écrans à harmoniser

Chaque écran reprend la même sidebar bleu nuit, le header blanc et les cartes
à bordure fine. Les états vide, chargement, erreur, accès restreint et mobile
sont prévus dans chaque groupe. Les exemples chiffrés des références restent
des données de conception uniquement.

| Groupe | Écrans et route cible | Source visuelle / contenu |
| --- | --- | --- |
| Coque | Sidebar ouverte, réduite et mobile ; header ; retour au site | Captures 1 et 2, AdminShell |
| Accueil personnel | Vue générale `/profile` | Capture 1, compteurs réels et actions existantes |
| Profil | Identité, données personnelles `/profile/account` | Coque commune, profil existant |
| Gardien | Personnage et personnalisation `/profile/guardian` | Coque commune, 15 avatars officiels |
| Progression | Niveau et activité `/profile/progress` | Captures 4 et 7, données serveur uniquement |
| Expéditions | Liste, parcours actif, historique `/profile/expeditions` | Coque commune, catalogue et progression existants |
| Quiz | Résultats et disponibilité `/profile/quiz` | Coque commune, état vide si API absente |
| Badges | Acquis et objectifs `/profile/badges` | Coque commune, badges existants |
| Passeport | Identité, territoires et distinctions `/profile/passport` | Capture 3, sans chiffres inventés |
| Activités | Historique `/profile/activities` | Coque commune, traces persistées seulement |
| Institution | Fiche, contenus et communications `/profile/institution` | API institutionnelle et statut réel |
| Favoris | Contenus enregistrés `/profile/favorites` | État vide ou contenu réel |
| Messagerie | Liste et conversation `/profile/messages` | Même fil, badges non lus, mobile à deux vues |
| Notifications | Centre `/profile/notifications` | Liste, filtres et lecture réels |
| Paramètres | Vue générale et sections `/profile/settings` | Identité, préférences, affiliation, Gardien |
| Sécurité | Mot de passe et sessions `/profile/settings/security` | Uniquement les actions API disponibles |
| Aide | Recherche et FAQ `/help` | Contenu d'aide existant |

Les destinations nouvelles ne seront exposées dans la navigation que lorsque
leur page et ses données ou états d'indisponibilité sont intégrés. « Équipe » et
« Carte de vie » dans les captures ne correspondent pas encore à des services
Web établis ; leurs fonctionnalités ne doivent pas être inventées.

## Ordre de conception

1. Reproduire la vue générale actuelle pour établir la comparaison.
2. Concevoir la nouvelle coque et la vue générale depuis les captures Figma.
3. Prolonger la même direction vers Passeport et Statistiques.
4. Étendre les écrans fonctionnels existants : profil, expéditions, badges,
   institution, messagerie, notifications, paramètres et aide.
5. Compléter les sections Gardien, progression, quiz, activités, favoris et
   sécurité avec des états correspondant aux services réellement disponibles.
6. Prévoir les versions tablette et mobile, notamment la sidebar et la
   navigation de messagerie.

## Ressources source nécessaires à la reproduction initiale

La commande Superdesign préparée utiliserait ces neuf fichiers locaux :

1. `.superdesign/design-system.md`
2. `src/index.css`
3. `src/features/user/components/UserLayout.tsx`
4. `src/features/user/components/UserParts.tsx`
5. `src/features/user/pages/ProfilePage.tsx`
6. `src/features/user/components/dashboard/PlayerDashboard.tsx`
7. `src/features/user/data/user-content.ts`
8. `src/shared/components/navigation/Navbar/Navbar.tsx`
9. `src/shared/components/navigation/Footer/Footer.tsx`

Ces neuf fichiers d’interface ont été transmis à Superdesign après autorisation
explicite de l’utilisateur. Le plan des pages a également été validé. La
reproduction initiale et la nouvelle vue générale ont été générées sur le
canevas. Les quinze autres écrans ont été rédigés puis importés sans crédit de
génération, car la génération automatique des pages liées était bloquée par le
solde de crédits Superdesign. Tous les imports ont été acceptés sans avertissement.

## Maquettes livrées

Vue générale : https://p.superdesign.dev/draft/dd344305-2087-402e-8e2e-d3da9eacf5e3

Les identifiants et URL des quinze autres maquettes sont enregistrés dans
`.superdesign/resume.json`, cible `personal-space`, et dans le manifeste local
`.superdesign/tmp/personal-imports.json`. Les données présentées dans ces
maquettes sont des repères de composition et ne constituent pas des résultats
persistés par HERITIA API.
