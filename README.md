# HERITIA Web

> Le Jeu de Mémoire — Explorer, comprendre et transmettre le patrimoine congolais.

![Status](https://img.shields.io/badge/Status-Active%20Development-2563EB)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![Render](https://img.shields.io/badge/Deployment-Render-46E3B7)
![License](https://img.shields.io/badge/License-HPSL%201.0-orange)

## Présentation

HERITIA est une plateforme numérique consacrée à la découverte, à la préservation, à la transmission et à la valorisation du patrimoine historique, culturel et éducatif de la République démocratique du Congo.

À travers son expérience principale, Le Jeu de Mémoire, HERITIA propose une nouvelle manière d'explorer l'histoire, les cultures, les peuples, les langues, les traditions et les connaissances qui constituent le patrimoine congolais.

La plateforme associe documentation, exploration interactive, narration, apprentissage et mécanismes de progression afin de rendre ces connaissances accessibles à différentes générations.

HERITIA Web constitue l'interface publique et utilisateur de cet écosystème.

Elle s'adresse notamment aux élèves, aux étudiants, aux enseignants, aux passionnés d'histoire, aux communautés congolaises et à toute personne souhaitant découvrir le patrimoine de la République démocratique du Congo.

Site officiel : [heritia.org](https://heritia.org)

Organisation GitHub : [HERITIA-RDC](https://github.com/HERITIA-RDC)

## Table des matières

- [Vision et objectifs](#vision-et-objectifs)
- [Le Jeu de Mémoire](#le-jeu-de-mémoire)
- [Écosystème HERITIA](#écosystème-heritia)
- [Première version](#première-version)
- [Technologies utilisées](#technologies-utilisées)
- [Architecture frontend](#architecture-frontend)
- [Structure du projet](#structure-du-projet)
- [Modules fonctionnels](#modules-fonctionnels)
- [Modes d'exploration](#modes-dexploration)
- [Gardien de la Mémoire](#gardien-de-la-mémoire)
- [Passeport culturel](#passeport-culturel)
- [Expérience pédagogique](#expérience-pédagogique)
- [Utilisateurs et joueurs](#utilisateurs-et-joueurs)
- [Authentification](#authentification)
- [Affiliation institutionnelle](#affiliation-institutionnelle)
- [Communication avec HERITIA API](#communication-avec-heritia-api)
- [Navigation](#navigation)
- [Design System](#design-system)
- [Internationalisation](#internationalisation)
- [Accessibilité et responsive](#accessibilité-et-responsive)
- [Offline-first et faible connectivité](#offline-first-et-faible-connectivité)
- [Performances](#performances)
- [Installation](#installation)
- [Variables d'environnement](#variables-denvironnement)
- [Commandes disponibles](#commandes-disponibles)
- [Docker](#docker)
- [Infrastructure et déploiement](#infrastructure-et-déploiement)
- [Gestion des branches](#gestion-des-branches)
- [Intégration continue](#intégration-continue)
- [Tests et validation](#tests-et-validation)
- [Sécurité](#sécurité)
- [Protection des données](#protection-des-données)
- [Conventions de développement](#conventions-de-développement)
- [Documentation](#documentation)
- [Contributions](#contributions)
- [Licence](#licence)
- [Contact](#contact)

## Vision et objectifs

HERITIA part du principe que la transmission du patrimoine peut être enrichie par des outils numériques capables de rendre les connaissances plus accessibles, interactives et durables.

La plateforme poursuit plusieurs objectifs :

- Faciliter l'accès à l'histoire et au patrimoine congolais.
- Encourager la découverte des cultures et traditions.
- Préserver et transmettre les connaissances entre générations.
- Proposer une expérience pédagogique interactive.
- Valoriser les langues et les diversités culturelles.
- Accompagner les institutions dans leurs activités éducatives.
- Encourager la curiosité, la recherche et l'apprentissage.
- Faciliter l'accès aux connaissances dans les environnements à faible connectivité.
- Construire un écosystème numérique maintenable et évolutif.

HERITIA ne cherche pas à remplacer les institutions éducatives, les musées, les chercheurs ou les communautés qui transmettent ces connaissances.

La plateforme vise à leur fournir un environnement complémentaire de découverte, de transmission et de collaboration.

## Le Jeu de Mémoire

Le Jeu de Mémoire constitue l'expérience interactive principale de HERITIA.

Il transforme l'exploration du patrimoine en un parcours de découverte dans lequel l'utilisateur peut apprendre, consulter des ressources, répondre à des questions, participer à des activités et suivre sa progression.

L'expérience s'articule autour de plusieurs dimensions :

| Dimension | Objectif |
| :--- | :--- |
| Exploration | Découvrir les connaissances historiques et culturelles |
| Mémoire | Comprendre et retenir les connaissances acquises |
| Narration | Découvrir les histoires à travers des parcours structurés |
| Interaction | Participer à des activités et expériences pédagogiques |
| Progression | Suivre son apprentissage |
| Récompenses | Reconnaître les étapes franchies |
| Transmission | Encourager le partage des connaissances |
| Communauté | Favoriser les échanges culturels et éducatifs |

La progression dans HERITIA doit rester liée à la découverte et à l'apprentissage.

Les mécanismes de jeu sont conçus pour accompagner l'expérience culturelle et non pour remplacer son contenu pédagogique.

## Écosystème HERITIA

HERITIA repose sur plusieurs applications indépendantes qui communiquent à travers une infrastructure commune.

| Projet | Responsabilité | Dépôt |
| :--- | :--- | :--- |
| HERITIA Web | Plateforme publique et expérience utilisateur | [heritia-web](https://github.com/HERITIA-RDC/heritia-web) |
| HERITIA Admin | Administration, institutions et professionnels | [heritia-admin](https://github.com/HERITIA-RDC/heritia-admin) |
| HERITIA API | Backend, authentification et services métier | [heritia-api](https://github.com/HERITIA-RDC/heritia-api) |
| HERITIA Docs | Documentation technique et fonctionnelle | [heritia-docs](https://github.com/HERITIA-RDC/heritia-docs) |
| HERITIA Standards | Standards, conventions et gouvernance | [heritia-standards](https://github.com/HERITIA-RDC/heritia-standards) |
| HERITIA Infrastructure | Infrastructure et automatisation DevOps | Dépôt prévu |

### Architecture générale

```mermaid
flowchart TD
    U[Utilisateurs et joueurs]
    I[Institutions et professionnels]

    W[HERITIA Web]
    A[HERITIA Admin]
    API[HERITIA API]

    DB[(PostgreSQL)]
    R2[Stockage des ressources]
    D[HERITIA Docs]
    S[HERITIA Standards]

    U --> W
    I --> A

    W --> API
    A --> API

    API --> DB
    API --> R2

    D -. Documentation .-> W
    D -. Documentation .-> A
    D -. Documentation .-> API

    S -. Standards .-> W
    S -. Standards .-> A
    S -. Standards .-> API
```

HERITIA Web ne dépend pas directement du code source de HERITIA Admin.

Les deux applications utilisent HERITIA API pour communiquer avec les services métier et accéder aux données autorisées.

## Première version

La première publication officielle de HERITIA Web est destinée à établir les fondations de l'expérience publique et pédagogique de la plateforme.

**Version cible : 1.0.0**

Le périmètre fonctionnel de cette première version comprend notamment :

- Une architecture frontend modulaire.
- Une identité visuelle commune.
- Une navigation structurée.
- Les interfaces d'inscription et de connexion.
- La gestion des profils utilisateurs.
- L'exploration des connaissances historiques et culturelles.
- Les interfaces du musée numérique.
- La consultation des articles.
- Les chronologies historiques.
- Les expéditions.
- Les expériences pédagogiques et interactives.
- Le Gardien de la Mémoire.
- Le Passeport culturel.
- Les mécanismes de progression.
- Les affiliations institutionnelles.
- L'intégration avec HERITIA API.
- Les notifications.
- Les interfaces multilingues.
- Les adaptations responsive.

Le développement de ces fonctionnalités suit un processus progressif d'implémentation, d'intégration et de validation.

Les fonctionnalités présentées dans ce document constituent le périmètre de référence du projet. Leur disponibilité effective dépend de leur état d'avancement et des résultats des tests.

La version actuellement installée est définie dans le fichier `package.json`. Le passage à la version `1.0.0` intervient lors de la première publication officielle validée.

## Technologies utilisées

HERITIA Web utilise un environnement frontend moderne organisé autour de React et TypeScript.

### Développement frontend

| Technologie | Responsabilité |
| :--- | :--- |
| React | Construction des interfaces utilisateur |
| TypeScript | Typage, maintenabilité et fiabilité du code |
| Vite | Développement et compilation |
| React Router | Organisation des routes et navigation |
| Tailwind CSS | Gestion des styles |
| shadcn/ui | Composants d'interface réutilisables |
| Base UI | Fondations de composants accessibles |
| Framer Motion / Motion | Animations et transitions |
| Recharts | Visualisation des données |
| REST API | Communication avec HERITIA API |

### Ressources graphiques

| Technologie | Responsabilité |
| :--- | :--- |
| Lucide Icons | Iconographie des interfaces |
| Heroicons | Icônes complémentaires |
| Phosphor Icons | Ressources iconographiques |
| SVG | Illustrations et éléments vectoriels |
| Figma | Conception et prototypage |
| Blender | Création de ressources visuelles et modèles 3D |

Figma et Blender interviennent dans la production des ressources graphiques. Ils ne constituent pas des dépendances d'exécution du frontend.

Les bibliothèques effectivement installées et leurs versions sont définies dans les fichiers `package.json` et `package-lock.json`.

### Infrastructure et développement

| Technologie | Responsabilité |
| :--- | :--- |
| Git | Gestion des versions |
| GitHub | Hébergement du code source |
| GitHub Actions | Intégration continue |
| Docker | Conteneurisation |
| GitHub Container Registry | Registre des images Docker |
| Render | Hébergement frontend |
| Cloudflare | DNS, CDN et distribution des ressources |

## Architecture frontend

HERITIA Web repose sur une architecture modulaire permettant de faire évoluer les différentes fonctionnalités sans compromettre la stabilité de l'ensemble de l'application.

L'organisation du frontend repose principalement sur :

- Le noyau de l'application.
- Les modules fonctionnels.
- Les services.
- Les composants partagés.
- La gestion des états.
- La navigation.
- Les mécanismes de sécurité frontend.
- Les tests.

### Organisation des couches

```mermaid
flowchart TD
    UI[Pages et composants UI]
    M[Modules fonctionnels]
    H[Hooks et gestion des etats]
    S[Services frontend]
    API[HERITIA API]
    DB[(PostgreSQL)]

    UI --> M
    M --> H
    H --> S
    S --> API
    API --> DB
```

Les composants d'interface sont responsables de la présentation et des interactions utilisateur.

Les modules organisent les fonctionnalités selon leurs responsabilités.

Les services assurent la communication avec les sources de données et HERITIA API.

La logique métier nécessitant une validation de sécurité ou une persistance définitive doit être exécutée par le backend.

## Structure du projet

La structure générale du frontend repose sur les répertoires suivants :

```text
heritia-web/
│
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
│
├── public/
│
├── src/
│   ├── core/
│   ├── modules/
│   ├── services/
│   ├── shared/
│   └── tests/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.ts
├── LICENSE.md
└── README.md
```

Cette arborescence représente l'organisation de référence. Certains fichiers et sous-répertoires peuvent évoluer selon l'implémentation réelle du projet.

### Core

```text
src/core/
```

Le noyau de l'application centralise les éléments nécessaires à son fonctionnement général :

- Configuration.
- Routage.
- Providers.
- Layouts.
- Gestion globale des états.
- Initialisation de l'application.
- Mécanismes de protection des routes.

### Modules

```text
src/modules/
```

Les modules regroupent les fonctionnalités propres à HERITIA.

Chaque module doit rester organisé autour de son domaine fonctionnel.

Un module peut contenir ses propres pages, composants, types, Hooks, services spécialisés et fonctions utilitaires.

Les fonctionnalités communes à plusieurs modules doivent être extraites vers des composants ou services partagés lorsque cela est pertinent.

### Services

```text
src/services/
```

Les services assurent notamment :

- La communication HTTP.
- L'authentification.
- La gestion des sessions.
- L'accès aux données.
- La gestion des erreurs.
- Les opérations de synchronisation.
- Les interactions avec les services externes autorisés.

### Shared

```text
src/shared/
```

Ce répertoire centralise les éléments réutilisables :

- Composants UI.
- Composants de navigation.
- Formulaires.
- Hooks.
- Types.
- Fonctions utilitaires.
- Constantes.
- Ressources communes.

### Tests

```text
src/tests/
```

Ce répertoire accueille les tests et configurations de validation selon l'organisation technique du projet.

Les tests spécifiques à un module peuvent également être conservés à proximité du code concerné.

## Modules fonctionnels

HERITIA Web s'organise autour de plusieurs domaines complémentaires.

| Module | Responsabilité |
| :--- | :--- |
| Accueil | Introduction à HERITIA et accès aux principales expériences |
| Authentification | Inscription, connexion et gestion des sessions |
| Navigation | Orientation dans l'ensemble de la plateforme |
| Explorer | Découverte de l'histoire et des cultures |
| Chronologie | Exploration des événements et périodes historiques |
| Musée | Consultation des collections et ressources patrimoniales |
| Articles | Lecture de contenus historiques, culturels et pédagogiques |
| Expéditions | Parcours de découverte structurés |
| Interactive | Activités et expériences interactives |
| Quiz | Évaluation et consolidation des connaissances |
| Badges | Reconnaissance des objectifs atteints |
| Passeport culturel | Suivi du parcours de découverte |
| Gardien de la Mémoire | Accompagnement de l'utilisateur |
| Recherche | Accès transversal aux connaissances |
| Communautés | Échanges culturels et éducatifs |
| Notifications | Informations relatives aux activités et au compte |
| Profil | Informations personnelles et progression |
| Tableau de bord | Synthèse des activités du joueur |
| Paramètres | Préférences, confidentialité et personnalisation |

L'administration institutionnelle et la gestion des contenus relèvent principalement de HERITIA Admin.

HERITIA Web peut présenter des points d'accès vers les espaces administratifs autorisés sans reproduire leurs fonctionnalités de gestion.

### Accueil

La page d'accueil constitue le point d'entrée principal de HERITIA.

Elle présente les différentes dimensions de la plateforme et facilite l'accès aux expériences proposées.

Son organisation doit permettre à un nouvel utilisateur de comprendre la finalité de HERITIA sans devoir créer immédiatement un compte pour consulter les ressources publiques.

### Explorer

Le module Explorer constitue l'un des espaces centraux de HERITIA.

Il permet d'organiser les connaissances autour de plusieurs catégories :

- Histoires.
- Royaumes.
- Peuples.
- Langues.
- Traditions.
- Personnages historiques.
- Territoires.
- Patrimoine culturel.

Les catégories peuvent évoluer selon les contenus disponibles et leur organisation documentaire.

Les ressources doivent être présentées de manière structurée, avec leurs références et leur contexte historique lorsque ceux-ci sont disponibles.

### Chronologie

La Chronologie permet d'explorer les événements historiques selon leur organisation temporelle.

Elle vise à faciliter la compréhension :

- Des périodes historiques.
- Des événements.
- Des transformations politiques.
- Des évolutions sociales.
- Des relations entre les différentes périodes.
- Des continuités et ruptures historiques.

La chronologie doit permettre de naviguer entre les événements et les ressources complémentaires disponibles.

### Musée

Le Musée numérique constitue un espace de découverte du patrimoine matériel et immatériel.

Il peut accueillir différents types de ressources :

- Objets patrimoniaux.
- Collections.
- Illustrations.
- Photographies.
- Archives.
- Descriptions historiques.
- Ressources multimédias.
- Modèles 3D.

Les contenus doivent respecter leur provenance, leurs droits d'utilisation et leur contexte culturel.

### Articles

Le module Articles permet de consulter des publications historiques, scientifiques, culturelles et pédagogiques.

Les articles peuvent être préparés par des contributeurs autorisés, des institutions ou des professionnels.

Leur création, leur vérification et leur publication sont gérées à travers les services éditoriaux de HERITIA Admin et HERITIA API.

Le frontend public ne doit afficher que les contenus dont la consultation est autorisée.

### Expéditions

Les Expéditions proposent des parcours de découverte organisés autour d'un sujet, d'une région, d'une période historique ou d'un ensemble de connaissances.

Une expédition peut associer :

- Des contenus documentaires.
- Des illustrations.
- Des étapes de découverte.
- Des questions.
- Des activités.
- Des objectifs pédagogiques.
- Des récompenses culturelles.

La progression doit être enregistrée selon les mécanismes définis par HERITIA API.

### Interactive

Le module Interactive rassemble les expériences destinées à renforcer l'apprentissage par la participation.

Les activités peuvent prendre différentes formes :

- Quiz.
- Questions de compréhension.
- Défis de mémoire.
- Exercices d'association.
- Parcours narratifs.
- Activités de découverte.
- Expériences visuelles interactives.

Les mécanismes interactifs doivent rester cohérents avec les objectifs pédagogiques de HERITIA.

### Recherche

La recherche permet d'accéder aux ressources disponibles à travers plusieurs modules.

Elle doit évoluer vers une organisation capable de rechercher des contenus selon leur titre, leur catégorie, leur période historique, leur contexte culturel et les métadonnées disponibles.

Les résultats doivent respecter les conditions de publication et les autorisations de consultation.

### Communautés

Les Communautés constituent des espaces d'échange autour des connaissances et des expériences proposées par HERITIA.

Leur développement doit respecter les principes de modération, de protection des utilisateurs et de qualité des échanges.

Les informations privées des utilisateurs ne doivent pas être automatiquement exposées dans ces espaces.

## Modes d'exploration

HERITIA propose une approche dans laquelle un même domaine de connaissances peut être exploré de différentes manières.

### Mode Lecture

Le Mode Lecture privilégie la consultation directe des connaissances.

Il est destiné aux utilisateurs souhaitant découvrir un sujet à leur propre rythme, consulter des documents et approfondir leur compréhension.

### Mode Gardien

Le Mode Gardien repose sur une expérience accompagnée par le Gardien de la Mémoire.

Il vise à faciliter la compréhension, l'orientation et la découverte progressive des ressources.

### Mode Jeu

Le Mode Jeu privilégie l'apprentissage à travers des activités interactives, des questions, des défis et des mécanismes de progression.

### Organisation de l'expérience

```mermaid
flowchart TD
    E[Explorer]

    H[Histoires]
    R[Royaumes]
    L[Langues]
    P[Peuples]

    LR[Mode Lecture]
    G[Mode Gardien]
    J[Mode Jeu]

    E --> H
    E --> R
    E --> L
    E --> P

    H --> LR
    H --> G
    H --> J

    R --> LR
    R --> G
    R --> J

    L --> LR
    L --> G
    L --> J

    P --> LR
    P --> G
    P --> J
```

Ces modes constituent le modèle d'expérience prévu pour les catégories compatibles.

Ils ne doivent pas dupliquer inutilement les données documentaires.

Une même connaissance doit pouvoir être réutilisée dans plusieurs expériences selon les besoins du module.

## Gardien de la Mémoire

Le Gardien de la Mémoire constitue une composante identitaire et interactive de HERITIA.

Il accompagne l'utilisateur dans son parcours de découverte et contribue à créer une expérience cohérente entre les différents modules.

Ses responsabilités fonctionnelles peuvent comprendre :

- L'accueil de l'utilisateur.
- L'orientation dans la plateforme.
- L'accompagnement des parcours de découverte.
- L'explication des activités.
- La présentation des objectifs.
- L'accompagnement de la progression.
- La transmission de messages contextuels.

### Identité visuelle

Les Gardiens de la Mémoire s'inscrivent dans l'univers graphique original de HERITIA.

Leur conception mobilise notamment :

- Des personnages.
- Des avatars.
- Des illustrations.
- Des ressources vectorielles.
- Des modèles 3D.
- Des animations.

Les représentations doivent respecter la cohérence graphique de l'écosystème et les références culturelles utilisées.

Les personnages et créations originales sont soumis aux conditions de propriété intellectuelle applicables à HERITIA.

## Passeport culturel

Le Passeport culturel constitue l'espace de suivi du parcours de découverte de l'utilisateur.

Il permet de rassembler les informations relatives aux connaissances explorées et aux activités réalisées.

Son périmètre fonctionnel comprend notamment :

- Les découvertes effectuées.
- Les expéditions terminées.
- Les activités réalisées.
- Les quiz complétés.
- Les badges obtenus.
- Les étapes de progression.
- Les objectifs pédagogiques.
- L'historique des expériences.

Les données du Passeport culturel doivent correspondre aux activités réellement enregistrées dans le système.

La progression ne doit pas être considérée comme définitivement enregistrée tant que HERITIA API n'a pas confirmé sa persistance.

### Badges et récompenses

Les badges permettent de reconnaître certaines étapes du parcours culturel.

Ils peuvent être associés à :

- Une connaissance découverte.
- Une activité terminée.
- Une expédition complétée.
- Un objectif pédagogique atteint.
- Un ensemble de ressources explorées.

Les conditions d'obtention doivent être définies et contrôlées par les services métier appropriés.

## Expérience pédagogique

HERITIA est conçu pour accompagner plusieurs formes d'apprentissage.

La plateforme peut être utilisée dans un cadre individuel ou institutionnel.

### Apprentissage individuel

Les utilisateurs peuvent explorer librement les contenus accessibles, participer aux activités et suivre leur progression personnelle.

### Apprentissage institutionnel

Les écoles, universités et autres institutions peuvent accompagner des groupes de joueurs à travers les fonctionnalités autorisées de l'écosystème.

Les administrateurs institutionnels et les enseignants utilisent HERITIA Admin pour accéder aux outils de gestion et de suivi correspondant à leurs responsabilités.

### Qualité documentaire

Les contenus pédagogiques doivent privilégier :

- La rigueur historique.
- La clarté des explications.
- L'identification des sources.
- Le respect des communautés.
- La contextualisation des connaissances.
- L'accessibilité pédagogique.
- La distinction entre faits documentés, interprétations et traditions orales.

La présence d'un contenu dans HERITIA ne doit pas dispenser de l'examen critique de ses sources.

## Utilisateurs et joueurs

HERITIA Web accueille plusieurs catégories d'utilisateurs.

| Catégorie | Description |
| :--- | :--- |
| Visiteur | Consultation des ressources publiques sans compte |
| Utilisateur indépendant | Utilisation de la plateforme sans affiliation obligatoire |
| Joueur | Participation aux expériences et mécanismes de progression |
| Élève | Joueur associé à un établissement scolaire |
| Étudiant | Joueur associé à un établissement universitaire |
| Membre institutionnel | Utilisateur rattaché à une institution compatible |

Les catégories exactes et leurs autorisations sont définies par les modèles métier de HERITIA API.

### Utilisateurs indépendants

Les utilisateurs indépendants peuvent accéder aux fonctionnalités autorisées sans être obligatoirement rattachés à une institution.

Leur espace personnel doit permettre de distinguer la consultation générale de la plateforme et la participation aux expériences de jeu.

Le passage au Mode Joueur ne doit pas imposer automatiquement une affiliation institutionnelle.

### Joueurs institutionnels

Les utilisateurs inscrits dans une catégorie institutionnelle doivent être orientés vers le processus d'affiliation correspondant.

Leur inscription doit permettre d'identifier l'établissement auquel ils appartiennent.

Les joueurs affiliés peuvent bénéficier des activités et fonctionnalités institutionnelles auxquelles ils sont autorisés.

## Authentification

HERITIA Web utilise le domaine d'authentification destiné aux utilisateurs et joueurs de la plateforme.

L'écosystème distingue deux domaines :

| Domaine | Application |
| :--- | :--- |
| Player Auth | HERITIA Web |
| Admin Auth | HERITIA Admin |

Cette séparation permet d'organiser les sessions, les accès et les responsabilités selon la catégorie d'utilisateur.

### Fonctionnalités

Le périmètre de l'authentification utilisateur comprend :

- L'inscription.
- La connexion.
- La déconnexion.
- La vérification de l'adresse électronique.
- La récupération du mot de passe.
- La réinitialisation du mot de passe.
- La gestion des sessions.
- La consultation du profil.
- La protection des routes privées.

### Inscription

Le processus d'inscription doit collecter uniquement les informations nécessaires à la création du compte et à l'utilisation des services.

Les formulaires peuvent notamment permettre de renseigner :

- Les informations d'identification.
- Les coordonnées nécessaires.
- Les informations de profil.
- La catégorie d'utilisateur.
- L'établissement d'affiliation lorsque cela est nécessaire.
- Les préférences initiales.
- Les consentements applicables.

Les données collectées doivent respecter les principes de protection de la vie privée, notamment lorsque les utilisateurs sont mineurs.

### Gestion des sessions

HERITIA API est responsable de la validation des identifiants et de l'autorisation des sessions.

Le frontend doit gérer correctement :

- L'expiration des sessions.
- Les accès refusés.
- Les erreurs d'authentification.
- La déconnexion.
- La restauration sécurisée des sessions lorsque cela est prévu.

Aucun mot de passe ou secret serveur ne doit être conservé dans le code frontend.

## Affiliation institutionnelle

L'affiliation institutionnelle constitue un mécanisme central de communication entre HERITIA Web, HERITIA API et HERITIA Admin.

Elle permet d'associer un joueur à son établissement et d'organiser sa prise en charge institutionnelle.

### Processus d'affiliation

```mermaid
sequenceDiagram
    participant U as Utilisateur
    participant W as HERITIA Web
    participant API as HERITIA API
    participant DB as PostgreSQL
    participant A as HERITIA Admin

    U->>W: Inscription et choix de institution
    W->>API: Transmission des informations
    API->>DB: Creation du compte
    API->>DB: Creation de la demande affiliation
    API-->>W: Confirmation et statut
    API-->>A: Mise a disposition de la demande
    A->>API: Validation ou refus
    API->>DB: Actualisation de affiliation
    W->>API: Consultation du statut
    API-->>W: Statut actualise
```

### Règles fonctionnelles

Lorsqu'un utilisateur choisit une catégorie nécessitant un rattachement institutionnel :

1. Il identifie son établissement lors de l'inscription.
2. HERITIA API enregistre les informations du compte.
3. Une demande d'affiliation est automatiquement créée.
4. L'administrateur de l'institution peut consulter cette demande.
5. La demande est traitée selon les permissions applicables.
6. Le joueur est officiellement rattaché à l'établissement après validation.

La validation ne doit pas dépendre exclusivement du Super Admin HERITIA.

L'administrateur institutionnel habilité doit pouvoir traiter les demandes concernant son propre établissement.

### Institutions non disponibles

Lorsqu'un établissement n'est pas présent dans la liste proposée, l'utilisateur doit pouvoir renseigner son nom.

Ce cas doit être traité par un processus adapté permettant d'identifier ou d'enregistrer ultérieurement l'établissement.

L'absence d'une institution dans la liste ne doit pas systématiquement empêcher la création du compte.

### Cohérence des données

Les compteurs, statistiques et listes de joueurs doivent refléter les affiliations réellement enregistrées dans PostgreSQL.

Une affiliation en attente ne doit pas être présentée comme définitivement approuvée.

Les utilisateurs doivent pouvoir consulter l'état de leur demande selon les fonctionnalités disponibles.

## Communication avec HERITIA API

HERITIA Web utilise HERITIA API pour communiquer avec les services métier de l'écosystème.

### Architecture de communication

```mermaid
flowchart TD
    W[HERITIA Web]
    S[Services frontend]
    H[Client HTTP]
    API[HERITIA API]

    AUTH[Player Auth]
    U[Utilisateurs]
    I[Institutions]
    A[Affiliations]
    C[Contenus]
    P[Progression]
    N[Notifications]

    DB[(PostgreSQL)]
    R2[Stockage des ressources]

    W --> S
    S --> H
    H --> API

    API --> AUTH
    API --> U
    API --> I
    API --> A
    API --> C
    API --> P
    API --> N

    API --> DB
    API --> R2
```

### Responsabilités

HERITIA Web assure :

- La présentation des données.
- La navigation.
- La validation initiale des formulaires.
- La gestion des interactions.
- La présentation des résultats.
- La gestion des états de chargement et d'erreur.

HERITIA API assure :

- L'authentification.
- Les autorisations.
- La validation définitive des données.
- La logique métier.
- La gestion des affiliations.
- La gestion de la progression.
- La persistance des données.
- La communication avec les services externes.

### Source de vérité

PostgreSQL constitue la source de vérité des données persistantes de HERITIA.

Les simulations locales utilisées durant le développement ne doivent pas remplacer silencieusement les services réels.

Le frontend ne doit pas afficher une opération comme réussie lorsqu'elle a échoué au niveau de HERITIA API.

### Gestion des erreurs

Les services doivent prévoir une gestion cohérente :

- Des erreurs réseau.
- Des services indisponibles.
- Des réponses invalides.
- Des accès refusés.
- Des sessions expirées.
- Des ressources introuvables.
- Des interruptions de synchronisation.

Les messages destinés à l'utilisateur doivent rester compréhensibles et ne pas exposer les détails sensibles de l'infrastructure.

## Navigation

HERITIA couvre un ensemble important de modules, de catégories et de parcours culturels.

La navigation constitue par conséquent une composante stratégique de l'application.

### Menu

Le Menu principal doit permettre d'accéder aux différents espaces de HERITIA tout en maintenant une organisation compréhensible.

Il doit notamment prendre en compte :

- Les fonctionnalités disponibles.
- Le statut de connexion.
- La catégorie de l'utilisateur.
- Les permissions.
- Le contexte de navigation.
- La taille de l'écran.

Le Menu ne doit pas devenir une accumulation de liens sans organisation fonctionnelle.

### Breadcrumb

Le Breadcrumb constitue un composant central d'orientation.

Il doit permettre à l'utilisateur de comprendre :

- Où il se trouve.
- Le contexte de la page actuelle.
- Le chemin hiérarchique correspondant.
- Les sections auxquelles il peut revenir.

Exemple :

```text
Accueil
  / Explorer
    / Royaumes
      / Royaume du Kongo
```

Autre exemple :

```text
Accueil
  / Musée
    / Collections
      / Objets patrimoniaux
```

Le Breadcrumb doit évoluer avec le système de routage et rester cohérent avec les modules accessibles.

Toute modification importante de la navigation doit prendre en compte le Menu et le Breadcrumb.

### Navigation contextuelle

Les modules peuvent proposer des mécanismes complémentaires permettant de passer d'une ressource à une autre.

Cela peut notamment concerner :

- Les contenus associés.
- Les événements historiques liés.
- Les articles complémentaires.
- Les étapes d'une expédition.
- Les activités pédagogiques.
- Les catégories d'exploration.

## Design System

HERITIA Web repose sur une identité visuelle commune destinée à créer une expérience cohérente dans l'ensemble de la plateforme.

Les standards graphiques doivent être appliqués à travers des composants réutilisables plutôt que par la création répétée de styles indépendants.

### Identité visuelle

Le système de design couvre notamment :

- Les logos.
- Les couleurs.
- Les typographies.
- Les espacements.
- Les icônes.
- Les illustrations.
- Les personnages.
- Les composants.
- Les animations.
- Les états interactifs.

Les couleurs principales de l'identité HERITIA comprennent le bleu, l'orange, le blanc et les couleurs neutres complémentaires définies dans les références graphiques du projet.

### Composants

Les composants doivent être conçus pour répondre à plusieurs contextes d'utilisation.

Les principaux domaines comprennent :

- Boutons.
- Champs de formulaire.
- Cartes.
- Menus.
- Breadcrumbs.
- Fenêtres de dialogue.
- Notifications.
- Tableaux.
- Indicateurs de progression.
- Composants de lecture.
- Composants interactifs.
- Composants de navigation.

Les composants existants doivent être réutilisés avant d'introduire une nouvelle implémentation.

### Thèmes

HERITIA prévoit une gestion cohérente des thèmes d'affichage.

Les interfaces doivent préserver leur lisibilité et leur identité visuelle lorsque l'utilisateur change de thème.

Les ressources graphiques et les contrastes doivent être adaptés aux différents modes disponibles.

### Animations

Les animations doivent contribuer à l'orientation, à la compréhension et à l'immersion de l'utilisateur.

Elles ne doivent pas compromettre :

- Les performances.
- L'accessibilité.
- La lisibilité.
- La fluidité.
- La navigation.
- L'utilisation sur des appareils moins puissants.

Les préférences de réduction des animations doivent être respectées lorsque cela est possible.

### Documentation graphique

Les références graphiques sont maintenues dans les ressources de design autorisées et dans la documentation commune de HERITIA.

Les conventions transversales sont centralisées dans [HERITIA Standards](https://github.com/HERITIA-RDC/heritia-standards).

## Internationalisation

HERITIA accorde une importance particulière à l'accessibilité linguistique des connaissances.

L'architecture frontend doit permettre de gérer plusieurs langues sans reconstruire les interfaces.

### Langues de référence

| Langue | Orientation |
| :--- | :--- |
| Français | Langue principale de référence |
| Anglais | Accessibilité internationale |
| Lingala | Extension linguistique envisagée |
| Kiswahili | Extension linguistique envisagée |
| Kikongo | Extension linguistique envisagée |
| Tshiluba | Extension linguistique envisagée |

La disponibilité réelle de chaque langue dépend de l'état des traductions et de leur validation.

### Principes

Les textes d'interface doivent être séparés de leur présentation lorsque cela est nécessaire.

L'internationalisation doit prendre en compte :

- Les textes des interfaces.
- La navigation.
- Les formulaires.
- Les notifications.
- Les messages d'erreur.
- Les dates.
- Les formats numériques.
- Les contenus documentaires.
- Les préférences linguistiques.

La traduction des contenus historiques et culturels doit préserver leur sens, leur terminologie et leur contexte.

## Accessibilité et responsive

HERITIA doit rester accessible sur différents types d'appareils.

Les interfaces sont destinées à fonctionner sur :

- Ordinateurs de bureau.
- Ordinateurs portables.
- Tablettes.
- Smartphones.

### Principes responsive

Les adaptations doivent prendre en compte :

- La navigation.
- La taille des textes.
- Les espacements.
- Les formulaires.
- Les cartes.
- Les illustrations.
- Les contenus historiques.
- Les activités interactives.
- Les ressources multimédias.

Une adaptation mobile ne doit pas dégrader inutilement une interface déjà validée sur ordinateur.

### Accessibilité

Les interfaces doivent privilégier :

- La navigation au clavier.
- Des contrastes suffisants.
- Des textes lisibles.
- Des alternatives textuelles aux images informatives.
- Des formulaires correctement identifiés.
- Des composants accessibles.
- Des messages d'erreur compréhensibles.
- Une hiérarchie sémantique cohérente.
- Des interactions ne reposant pas uniquement sur la couleur.

Les standards d'accessibilité doivent être intégrés progressivement au processus de conception et de validation.

## Offline-first et faible connectivité

HERITIA est conçu en tenant compte des réalités de connectivité rencontrées en République démocratique du Congo.

L'approche Offline-first constitue un axe stratégique d'évolution de l'application.

L'objectif est de réduire la dépendance à une connexion permanente et de faciliter l'accès aux connaissances dans les environnements où Internet est limité, instable ou coûteux.

### Principes architecturaux

L'architecture cible prévoit :

- La détection de l'état de la connexion.
- La mise en cache des ressources autorisées.
- Le stockage local des contenus compatibles.
- La consultation des contenus préalablement disponibles.
- La conservation temporaire de certaines activités.
- La reprise des opérations interrompues.
- La synchronisation des données.
- La gestion des conflits.
- La prévention des duplications.

### Architecture de référence

```mermaid
flowchart TD
    U[Utilisateur]
    W[HERITIA Web]
    N{Connexion disponible}

    L[(Stockage local)]
    Q[Operations en attente]
    S[Service de synchronisation]
    API[HERITIA API]
    DB[(PostgreSQL)]

    U --> W
    W --> N

    N -->|Oui| API
    N -->|Non| L

    L --> Q
    Q --> S
    S -->|Connexion retablie| API

    API --> DB
```

### Stockage local

Le stockage local peut être utilisé pour les préférences, les ressources mises en cache et les opérations compatibles avec une utilisation hors connexion.

Les technologies envisagées peuvent comprendre :

- IndexedDB.
- Cache API.
- Service Workers.
- Stockage local pour les préférences non sensibles.

Ces mécanismes doivent être sélectionnés selon les besoins réels de l'application.

Les ressources volumineuses ne doivent pas être stockées de manière inappropriée dans `localStorage`.

### Synchronisation

Les opérations effectuées hors connexion doivent être identifiables comme non synchronisées.

Lors du rétablissement de la connexion, les services concernés doivent vérifier les données et enregistrer les opérations compatibles.

Le système doit éviter de comptabiliser plusieurs fois une même activité.

### Limites

Certaines fonctionnalités nécessitent une communication directe avec HERITIA API.

Cela concerne notamment :

- L'authentification initiale.
- La vérification des comptes.
- Les opérations sensibles.
- Les changements de permissions.
- Les validations institutionnelles.
- Les modifications nécessitant une confirmation du serveur.

Les fonctionnalités Offline-first doivent être validées dans des conditions réelles avant d'être considérées comme opérationnelles.

## Performances

Les performances constituent un élément important de l'accessibilité de HERITIA.

L'application doit rester utilisable sur des appareils et connexions présentant des capacités différentes.

### Optimisation des ressources

Les ressources graphiques doivent être adaptées à leur contexte d'utilisation.

Les optimisations peuvent comprendre :

- La compression des images.
- L'utilisation de formats modernes.
- Le chargement différé des ressources.
- L'adaptation de la résolution.
- L'optimisation des fichiers SVG.
- La réduction du poids des animations.
- Le chargement progressif des modèles 3D.
- La mise en cache des ressources publiques.

### Optimisation du frontend

Le développement doit également prendre en compte :

- Le découpage du bundle.
- Le chargement différé des modules.
- La réduction des dépendances inutiles.
- La limitation des rendus non nécessaires.
- La pagination.
- La réutilisation des données déjà disponibles.
- L'optimisation des requêtes API.

### Configuration Vite

Les avertissements liés à la taille des bundles doivent être analysés pendant le développement.

Le paramètre suivant peut être ajusté lorsque cela est justifié :

```ts
build: {
  chunkSizeWarningLimit: 1000
}
```

La valeur présentée est un exemple et ne constitue pas une configuration obligatoire.

L'augmentation de la limite ne réduit pas le poids réel des fichiers générés.

Le découpage des modules et l'analyse du bundle doivent rester prioritaires.

La variable suivante peut également être examinée lorsque le warning correspondant est rencontré :

```env
VITE_CONFIG_NATIVE_IGNORE_WARNING=true
```

Son utilisation dépend de la version et de la configuration réelle de Vite.

## Installation

L'installation et l'exécution du projet sont réservées aux collaborateurs autorisés conformément à la licence HERITIA.

### Prérequis

- Git.
- Node.js dans une version compatible avec le projet.
- npm.
- Un accès autorisé à HERITIA API.
- Docker Desktop ou Docker Engine pour les environnements conteneurisés.

Node.js 24 constitue la version cible de standardisation de l'écosystème, sous réserve de validation des dépendances et des environnements de déploiement.

### 1. Cloner le dépôt

```bash
git clone https://github.com/HERITIA-RDC/heritia-web.git

cd heritia-web
```

### 2. Installer les dépendances

Lorsque le fichier de verrouillage est disponible :

```bash
npm ci
```

Pour une installation de développement nécessitant une mise à jour des dépendances :

```bash
npm install
```

Le fichier `package-lock.json` doit rester versionné dans le dépôt.

Il permet de reproduire les installations entre les différents environnements.

### 3. Configurer les variables d'environnement

Sous Windows PowerShell :

```powershell
Copy-Item .env.example .env
```

Sous Linux ou macOS :

```bash
cp .env.example .env
```

Les fichiers doivent être créés ou adaptés selon la configuration disponible dans le projet.

### 4. Démarrer HERITIA API

Les fonctionnalités connectées nécessitent un accès à HERITIA API.

Consulter les instructions disponibles dans :

[HERITIA API](https://github.com/HERITIA-RDC/heritia-api)

### 5. Démarrer le frontend

```bash
npm run dev
```

Vite affiche l'adresse du serveur de développement dans le terminal.

Le port utilisé dépend de la configuration locale.

### 6. Compiler l'application

```bash
npm run build
```

Cette commande génère les fichiers destinés au déploiement.

### 7. Prévisualiser la compilation

Lorsque le script est disponible :

```bash
npm run preview
```

## Variables d'environnement

Les variables nécessaires au frontend doivent être documentées dans :

```text
.env.example
```

### Environnement local

Exemple de configuration :

```env
VITE_API_BASE_URL=http://localhost:3001/api/v1
```

### Environnement de production

Adresse cible :

```env
VITE_API_BASE_URL=https://api.heritia.org/api/v1
```

Les noms des variables et les préfixes des routes doivent correspondre à l'implémentation réelle des services frontend.

Le préfixe `/api/v1` ne doit pas être ajouté deux fois.

### Sécurité

Les variables préfixées par `VITE_` sont susceptibles d'être intégrées au code JavaScript accessible depuis le navigateur.

Elles ne doivent jamais contenir :

- Des secrets JWT.
- Des mots de passe.
- Des identifiants PostgreSQL.
- Des clés privées.
- Des tokens GitHub.
- Des clés Cloudflare R2.
- Des clés API Resend.
- Des identifiants administratifs.
- Des secrets DigitalOcean.

Les informations confidentielles doivent rester dans les environnements backend et infrastructure.

## Commandes disponibles

Les scripts de référence sont les suivants :

| Commande | Description |
| :--- | :--- |
| `npm install` | Installation ou mise à jour des dépendances |
| `npm ci` | Installation reproductible des dépendances |
| `npm run dev` | Démarrage du serveur de développement |
| `npm run build` | Compilation du frontend |
| `npm run preview` | Prévisualisation du build |
| `npm run lint` | Analyse de la qualité du code |
| `npm run typecheck` | Vérification des types TypeScript |

La disponibilité exacte des scripts est définie dans le fichier `package.json`.

### Configuration du package

La configuration commune des projets Node.js HERITIA prévoit notamment :

```json
{
  "name": "heritia-web",
  "private": true,
  "license": "SEE LICENSE IN LICENSE.md",
  "engines": {
    "node": "24.x"
  }
}
```

Cet exemple représente uniquement les propriétés communes.

La version actuelle, le système de modules, les scripts et les dépendances existantes doivent être conservés.

La version Node.js déclarée doit être compatible avec l'ensemble du projet.

## Docker

Docker permet de standardiser les environnements d'exécution et de faciliter la distribution de HERITIA Web.

La conteneurisation doit produire une image contenant les ressources nécessaires à l'exécution de l'application sans exposer les secrets de l'infrastructure.

### Construction de l'image

Lorsque le Dockerfile correspondant est disponible :

```bash
docker build -t heritia-web:local .
```

Pour une version officiellement validée :

```bash
docker build -t heritia-web:1.0.0 .
```

### Registre des images

HERITIA prévoit l'utilisation de GitHub Container Registry.

Convention de nommage :

```text
ghcr.io/heritia-rdc/heritia-web:<version>
```

Exemple :

```text
ghcr.io/heritia-rdc/heritia-web:1.0.0
```

Les images destinées à la production doivent être associées à une version identifiable.

La visibilité des images Docker doit être définie indépendamment de la visibilité publique des dépôts GitHub.

### Configuration frontend

Les variables nécessaires au build Vite doivent être disponibles au moment de la compilation de l'application.

Une modification des variables d'environnement du conteneur ne modifie pas automatiquement les valeurs déjà intégrées au bundle JavaScript.

Le mécanisme de configuration doit être défini en fonction du mode de déploiement utilisé.

## Infrastructure et déploiement

HERITIA adopte une infrastructure hybride séparant les interfaces utilisateur, le backend, les données et les ressources multimédias.

### Infrastructure de référence

| Service | Fournisseur ou technologie |
| :--- | :--- |
| HERITIA Web | Render |
| HERITIA Admin | Render |
| HERITIA API | DigitalOcean |
| Système serveur | Ubuntu LTS |
| Base de données | DigitalOcean Managed PostgreSQL |
| Cache et files d'attente | DigitalOcean Managed Valkey |
| Répartition de charge | DigitalOcean Load Balancer |
| Stockage des ressources | Cloudflare R2 |
| DNS et CDN | Cloudflare |
| Certificats | TLS / HTTPS |
| Emails professionnels | Zoho Mail |
| Emails transactionnels | Resend |
| Gestion du code | GitHub |
| CI/CD | GitHub Actions |
| Conteneurisation | Docker |
| Registre des images | GitHub Container Registry |

Cette configuration représente l'infrastructure cible de HERITIA.

Les services peuvent être provisionnés progressivement selon les besoins du projet et les validations techniques.

### Architecture de production

```mermaid
flowchart TD
    U[Utilisateurs]
    CF[Cloudflare DNS et CDN]

    W[HERITIA Web - Render]
    A[HERITIA Admin - Render]

    LB[DigitalOcean Load Balancer]
    API[HERITIA API - Docker]

    DB[(Managed PostgreSQL)]
    VK[(Managed Valkey)]
    R2[Cloudflare R2]
    E[Resend]

    U --> CF

    CF --> W
    CF --> A
    CF --> LB

    W -->|Requetes HTTPS| CF
    A -->|Requetes HTTPS| CF

    LB --> API

    API --> DB
    API --> VK
    API --> R2
    API --> E
```

### Domaines

| Application | Adresse cible |
| :--- | :--- |
| HERITIA Web | `https://heritia.org` |
| HERITIA Admin | `https://admin.heritia.org` |
| HERITIA API | `https://api.heritia.org` |
| HERITIA Docs | `https://docs.heritia.org` |
| Ressources publiques | `https://assets.heritia.org` |

Les adresses dépendent de l'activation et de la configuration des services associés.

### Déploiement sur Render

HERITIA Web utilise Render comme solution d'hébergement frontend.

Configuration indicative pour un déploiement statique Vite :

| Paramètre | Configuration |
| :--- | :--- |
| Type de service | Static Site |
| Branche de production | `main` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| Version Node.js cible | 24 |

La configuration réelle doit correspondre aux fichiers et scripts présents dans le dépôt.

### Routage SPA

Les applications utilisant un routeur côté navigateur doivent permettre l'accès direct aux routes internes.

Exemple de règle de réécriture pour Render :

```text
Source: /*
Destination: /index.html
Action: Rewrite
```

Cette configuration permet au routeur frontend de traiter les chemins lorsque l'utilisateur actualise directement une page.

### Distribution des ressources

Cloudflare R2 constitue la solution de stockage prévue pour les ressources multimédias de HERITIA.

Les ressources publiques peuvent être distribuées à travers une configuration CDN adaptée.

Les ressources privées doivent rester protégées par les mécanismes d'autorisation définis par HERITIA API.

## Gestion des branches

HERITIA adopte une organisation commune pour ses dépôts.

| Branche | Responsabilité |
| :--- | :--- |
| `main` | Version stable et production |
| `develop` | Développement et intégration |
| `feature/*` | Nouvelles fonctionnalités |
| `fix/*` | Corrections |
| `hotfix/*` | Corrections urgentes |
| `release/*` | Préparation des versions |
| `docs/*` | Documentation |
| `refactor/*` | Réorganisation du code |

La branche `main` constitue la branche par défaut du modèle de développement HERITIA.

Les nouvelles fonctionnalités sont intégrées progressivement dans `develop` avant leur publication officielle.

```mermaid
flowchart LR
    F[Feature ou Fix]
    PR[Pull Request]
    D[Develop]
    T[Tests et validation]
    M[Main]
    P[Production]

    F --> PR
    PR --> D
    D --> T
    T --> M
    M --> P
```

### Versionnement

Les publications officielles suivent le versionnement sémantique :

```text
MAJOR.MINOR.PATCH
```

Exemples :

```text
1.0.0
1.1.0
1.1.1
2.0.0
```

Une version officielle doit correspondre à un état validé du projet et être identifiable par un tag Git.

## Intégration continue

GitHub Actions permet d'automatiser les principales vérifications du frontend.

Les workflows doivent être organisés selon les scripts et configurations réellement disponibles.

### Pipeline de validation

```mermaid
flowchart TD
    C[Commit ou Pull Request]
    G[Checkout repository]
    V[Verification des fichiers]
    N[Configuration Node.js]
    I[Installation des dependances]
    T[Verification TypeScript]
    L[Analyse du code]
    B[Compilation]
    R[Resultats de validation]

    C --> G
    G --> V
    V --> N
    N --> I
    I --> T
    T --> L
    L --> B
    B --> R
```

### Gestion des dépendances

Les fichiers suivants doivent être présents dans les branches utilisées par les workflows npm :

```text
package.json
package-lock.json
```

Le cache npm de GitHub Actions doit utiliser le fichier de verrouillage correspondant au projet.

Lorsque celui-ci est situé à la racine :

```yaml
cache: npm
cache-dependency-path: package-lock.json
```

L'installation reproductible des dépendances doit privilégier :

```bash
npm ci
```

Le fichier `package-lock.json` ne doit pas être exclu du dépôt.

### Déploiement

Le déploiement en production doit intervenir à partir d'une version identifiée et validée.

Les workflows de publication Docker, les déploiements Render et les vérifications GitHub Actions doivent rester cohérents avec la stratégie de gestion des branches.

Une modification documentaire ne doit pas nécessairement déclencher un déploiement applicatif lorsque la configuration permet de l'éviter sans bloquer les vérifications obligatoires.

## Tests et validation

Les fonctionnalités de HERITIA Web doivent être validées depuis les interfaces réelles et les services auxquels elles sont connectées.

Une compilation réussie ne suffit pas à démontrer qu'un parcours utilisateur fonctionne correctement.

### Vérifications techniques

Selon les scripts disponibles :

```bash
npm run typecheck

npm run lint

npm run build
```

### Tests fonctionnels

Les principaux scénarios comprennent :

- Inscription.
- Connexion.
- Déconnexion.
- Vérification du compte.
- Gestion du profil.
- Navigation.
- Fonctionnement du Menu.
- Fonctionnement du Breadcrumb.
- Consultation des contenus.
- Recherche.
- Exploration culturelle.
- Activités interactives.
- Progression du joueur.
- Passeport culturel.
- Notifications.
- Affiliation institutionnelle.
- Gestion des préférences.

### Tests entre applications

Les fonctionnalités connectées doivent être testées de bout en bout.

Exemple :

```mermaid
flowchart TD
    W[Inscription depuis HERITIA Web]
    API[Creation du compte par HERITIA API]
    DB[(Enregistrement PostgreSQL)]
    A[Demande dans HERITIA Admin]
    V[Validation institutionnelle]
    R[Actualisation dans HERITIA Web]

    W --> API
    API --> DB
    DB --> A
    A --> V
    V --> R
```

Les tests doivent vérifier la cohérence des informations affichées dans les deux interfaces et des données enregistrées par le backend.

### Tests responsive

Les interfaces doivent être vérifiées sur différentes tailles d'écran.

Une attention particulière doit être accordée aux formulaires, aux menus, aux contenus documentaires, aux expériences interactives et aux éléments de navigation.

### Tests de connectivité

Les fonctionnalités compatibles avec une utilisation hors connexion doivent être vérifiées dans plusieurs situations :

- Connexion normale.
- Connexion lente.
- Connexion interrompue.
- Perte temporaire du réseau.
- Reprise de la connexion.
- Synchronisation des activités.
- Échec de synchronisation.

### Tests de non-régression

Toute correction importante doit être accompagnée de vérifications permettant de préserver les fonctionnalités existantes.

Les résultats doivent distinguer :

- Les fonctionnalités vérifiées.
- Les fonctionnalités partiellement opérationnelles.
- Les anomalies identifiées.
- Les corrections réalisées.
- Les fonctionnalités manquantes.
- Les tests restant à effectuer.

## Sécurité

HERITIA applique des principes de sécurité communs à l'ensemble de ses applications.

### Principes fondamentaux

- Utiliser HTTPS en production.
- Protéger les sessions.
- Valider les données côté serveur.
- Vérifier les autorisations.
- Limiter les données exposées.
- Protéger les informations personnelles.
- Maintenir les dépendances.
- Éviter l'exposition des secrets.
- Traiter les erreurs sans divulguer les informations sensibles.

### Sécurité frontend

Les interfaces doivent prendre en compte les risques liés notamment :

- Aux injections de scripts.
- Aux redirections non autorisées.
- Au détournement de sessions.
- Aux requêtes non autorisées.
- À l'exposition des informations privées.
- À la manipulation des données côté navigateur.

Le frontend ne doit jamais être considéré comme l'autorité définitive des permissions.

Les opérations protégées doivent être validées par HERITIA API.

### Dépendances

Les bibliothèques utilisées doivent être examinées selon leur provenance, leur maintenance, leur sécurité et leur licence.

Les mises à jour importantes doivent faire l'objet de tests avant leur intégration.

### Signalement des vulnérabilités

Les vulnérabilités doivent être signalées de manière responsable à :

[security@heritia.org](mailto:security@heritia.org)

Les détails sensibles d'une vulnérabilité non corrigée ne doivent pas être publiés directement dans une Issue publique.

## Protection des données

HERITIA accueille des utilisateurs individuels, des élèves, des étudiants et des membres d'institutions.

La gestion des données doit tenir compte de cette diversité.

### Informations personnelles

La collecte des informations doit rester limitée aux besoins réels de la plateforme.

Les utilisateurs doivent pouvoir comprendre la finalité des informations demandées.

Les données relatives aux mineurs nécessitent une protection particulière.

### Informations publiques

Les informations destinées aux profils publics ou aux Communautés doivent respecter les paramètres de confidentialité et les autorisations applicables.

La création d'un compte ne signifie pas que toutes ses informations doivent être publiquement accessibles.

### Informations confidentielles

Les informations suivantes ne doivent pas être exposées publiquement :

- Mots de passe.
- Informations d'authentification.
- Coordonnées privées.
- Données personnelles non autorisées.
- Documents institutionnels confidentiels.
- Communications privées.
- Informations sensibles concernant les mineurs.

Les données réelles des utilisateurs ne doivent pas être intégrées dans les dépôts publics ou les fichiers de démonstration.

## Conventions de développement

HERITIA Web respecte les standards définis pour l'ensemble de l'écosystème.

### TypeScript

- Privilégier le typage strict.
- Éviter les utilisations inutiles de `any`.
- Éviter les contournements injustifiés du compilateur.
- Maintenir des types cohérents.
- Respecter les contrats API.
- Vérifier les types avant l'intégration.

### Architecture

- Respecter la séparation des responsabilités.
- Organiser le code par domaine fonctionnel.
- Réutiliser les composants existants.
- Éviter les duplications inutiles.
- Centraliser les services communs.
- Séparer les ressources de développement des données de production.

### Formatage

Le code doit être présenté de manière verticale avec des lignes courtes et lisibles.

Les expressions complexes doivent être réparties sur plusieurs lignes lorsque cela facilite leur compréhension.

Les noms des composants, fonctions et variables doivent rester explicites.

### Commentaires

Les commentaires doivent être rédigés en français dans un langage naturel, clair et professionnel.

Ils doivent expliquer les comportements importants, les sections complexes et les décisions techniques nécessitant une clarification.

Les commentaires évidents, les emojis, les dessins et les éléments décoratifs doivent être évités.

### Composants stratégiques

Une attention particulière doit être accordée :

- Au Menu.
- Au Breadcrumb.
- Aux Layouts.
- Au système de routage.
- Aux mécanismes d'authentification.
- Aux composants partagés.
- Aux services de communication avec HERITIA API.

Les modifications de ces éléments doivent préserver la cohérence des différents modules.

### Messages de commit

Les messages de commit doivent identifier clairement la nature des modifications.

```text
feat: add cultural exploration module
feat: implement player affiliation workflow
fix: correct registration form validation
fix: improve mobile navigation
refactor: improve shared components
docs: update HERITIA Web documentation
test: validate player registration flow
perf: optimize cultural media resources
ci: improve frontend validation workflow
```

Chaque commit doit correspondre à une modification cohérente.

## Documentation

La documentation de HERITIA Web est répartie entre les références spécifiques du projet et les référentiels communs de l'organisation.

| Référentiel | Responsabilité |
| :--- | :--- |
| HERITIA Web | Documentation spécifique du frontend |
| HERITIA API | Contrats API et services backend |
| HERITIA Admin | Fonctionnalités administratives et institutionnelles |
| HERITIA Docs | Documentation transversale |
| HERITIA Standards | Standards, conventions et gouvernance |

Les modifications importantes doivent être accompagnées d'une mise à jour de la documentation concernée.

Références :

- [HERITIA API](https://github.com/HERITIA-RDC/heritia-api)
- [HERITIA Admin](https://github.com/HERITIA-RDC/heritia-admin)
- [HERITIA Docs](https://github.com/HERITIA-RDC/heritia-docs)
- [HERITIA Standards](https://github.com/HERITIA-RDC/heritia-standards)

## Contributions

HERITIA adopte un modèle de développement collaboratif à accès contrôlé.

La publication du code source permet de consulter et de comprendre l'organisation technique de la plateforme.

Elle ne constitue pas une invitation générale à contribuer au développement officiel.

Les contributions officielles sont réservées aux collaborateurs expressément invités ou autorisés par les responsables habilités de HERITIA.

### Processus de contribution

1. Consulter les standards de développement.
2. Identifier une tâche autorisée.
3. Vérifier ses dépendances.
4. Créer une branche appropriée.
5. Développer la fonctionnalité.
6. Respecter le Design System.
7. Exécuter les vérifications techniques.
8. Réaliser les tests fonctionnels.
9. Mettre à jour la documentation concernée.
10. Ouvrir une Pull Request.
11. Demander une revue.
12. Intégrer les modifications après validation.

Les collaborateurs doivent respecter les conventions techniques, les accords de confidentialité et les dispositions applicables à la propriété intellectuelle.

### Contributions culturelles et scientifiques

HERITIA reste ouvert aux collaborations avec les institutions, chercheurs, enseignants, historiens, professionnels du patrimoine et organisations culturelles.

Ces collaborations peuvent concerner la recherche, la vérification des contenus, la transmission des connaissances et la production de ressources pédagogiques.

Elles sont organisées dans le cadre des autorisations et accords applicables.

## Licence

HERITIA Web est soumis à la **HERITIA Proprietary Software License (HPSL 1.0)** pour les éléments propriétaires relevant de son champ d'application.

Le code source est accessible publiquement à des fins de consultation, de transparence et de compréhension technique.

HERITIA demeure un logiciel propriétaire et ne constitue pas un projet Open Source.

Toute réutilisation, redistribution ou exploitation des éléments propriétaires en dehors des permissions expressément accordées nécessite une autorisation écrite du titulaire des droits.

Les permissions accordées par les conditions d'utilisation de GitHub demeurent applicables.

### Ressources graphiques et culturelles

Les créations originales de HERITIA, notamment les personnages, les Gardiens de la Mémoire, les illustrations, les animations, les logos et les éléments graphiques, peuvent faire l'objet de protections distinctes.

La consultation publique du code ne constitue pas une autorisation générale d'exploitation de ces créations.

HERITIA ne revendique aucun droit exclusif sur les connaissances historiques, les traditions, les cultures ou les ressources relevant du domaine public.

Les contenus et ressources provenant de tiers restent soumis à leurs droits et conditions d'utilisation respectifs.

### Dépendances externes

Les bibliothèques et composants externes utilisés par HERITIA Web restent soumis à leurs licences respectives.

La licence propriétaire HERITIA ne remplace pas les licences applicables aux composants tiers.

Consulter les conditions complètes :

[HERITIA Proprietary Software License 1.0](./LICENSE.md)

## Contact

| Information | Coordonnées |
| :--- | :--- |
| Organisation | HERITIA |
| Site officiel | [heritia.org](https://heritia.org) |
| Organisation GitHub | [HERITIA-RDC](https://github.com/HERITIA-RDC) |
| Contact général | [contact@heritia.org](mailto:contact@heritia.org) |
| Assistance | [support@heritia.org](mailto:support@heritia.org) |
| Sécurité | [security@heritia.org](mailto:security@heritia.org) |

---

## HERITIA — Le Jeu de Mémoire

Explorer le passé. Comprendre le présent. Transmettre aux générations futures.

HERITIA contribue à la construction d'un patrimoine numérique congolais accessible, structuré et durable à travers la technologie, l'éducation et la transmission des connaissances.

**Copyright © 2026 HERITIA. Tous droits réservés.**

HERITIA Proprietary Software License, version 1.0.
