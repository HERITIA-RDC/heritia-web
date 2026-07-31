# HERITIA Web

> Frontend officiel de la plateforme HERITIA.

HERITIA est une plateforme numérique dédiée à la découverte, la préservation et la valorisation du patrimoine culturel de la République Démocratique du Congo.

Ce dépôt contient l'application web officielle de HERITIA ainsi que l'ensemble de son interface utilisateur.

---

# Objectifs

- Offrir une expérience utilisateur moderne, fluide et accessible.
- Permettre l'exploration du patrimoine congolais.
- Donner accès aux différentes fonctionnalités de la plateforme.
- Respecter les standards définis dans le dépôt **heritia-design**.

---

# Technologies

Le projet est développé avec les technologies suivantes :

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Lucide Icons
- Heroicons
- Phosphor Icons
- Recharts

---

# Structure du projet

```text
src/

├── core/
├── modules/
├── services/
├── shared/
└── tests/
```

---

# Modules

Le projet est organisé autour des principaux modules fonctionnels de HERITIA.

- Accueil
- Authentification
- Navigation
- Exploration
- Chronologie
- Musée
- Articles
- Expéditions
- Passeport Culturel
- Communauté
- Recherche
- Gardien de la Mémoire
- Profil
- Administration

---

# Installation

Cloner le dépôt :

```bash
git clone https://github.com/Heritia-RDC/heritia-web.git
```

Installer les dépendances :

```bash
npm install
```

Lancer le serveur de développement :

```bash
npm run dev
```

Créer une version de production :

```bash
npm run build
```

---

# Branches

Le développement suit la stratégie suivante :

- `main` → Production
- `develop` → Développement principal
- `feature/*` → Développement des fonctionnalités

---

# Design

Toutes les interfaces de HERITIA sont conçues conformément aux standards définis dans le dépôt **heritia-design**.

---

# Contribution

Toute contribution doit respecter :

- les standards de développement ;
- le Design System ;
- les conventions Git du projet.

---

# Licence

Ce projet est la propriété de l'organisation **HERITIA**.

Tous droits réservés.