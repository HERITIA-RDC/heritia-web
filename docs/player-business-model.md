# Modèle métier des utilisateurs et joueurs HERITIA

## Principes

Un compte utilisateur, le mode joueur, l'affiliation institutionnelle et la
vérification documentaire sont quatre dimensions distinctes. L'une ne doit
jamais être déduite implicitement de l'autre.

- Un utilisateur indépendant est créé sans institution et commence en mode
  `EXPLORER`.
- Un élève ou un étudiant est créé directement en mode `PLAYER`.
- Une institution sélectionnée dans l'annuaire produit immédiatement une
  affiliation `DECLARED` vers son identifiant PostgreSQL.
- Un établissement saisi librement reste une déclaration non enregistrée. Il
  ne crée pas une institution approuvée.
- L'affiliation rend le joueur visible à l'institution dès l'inscription. La
  vérification des justificatifs reste une opération séparée.

## États persistants

| Dimension | États | Responsable des transitions |
| --- | --- | --- |
| Compte | `ACTIVE`, `SUSPENDED`, `DISABLED` | HERITIA API et administrateurs autorisés |
| E-mail | `UNVERIFIED`, `VERIFIED` | HERITIA API après OTP |
| Mode | `EXPLORER`, `PLAYER` | Utilisateur indépendant ou inscription institutionnelle |
| Affiliation | `NONE`, `DECLARED`, `VERIFIED`, `REVOKED` | Institution concernée, avec intervention HERITIA exceptionnelle |
| Documents | `NOT_REQUIRED`, `PENDING_REVIEW`, `VERIFIED`, `REVISION_REQUIRED`, `REJECTED` | Institution concernée |

Un compte actif ne doit pas être présenté comme « en attente » uniquement
parce que son e-mail ou ses documents sont encore à vérifier. L'interface doit
nommer la dimension et le responsable exacts.

## Parcours d'inscription

L'inscription Web envoie l'identité, le type de profil, l'institution et les
justificatifs au service joueur de HERITIA API. La transaction serveur crée ou
relie les éléments suivants :

1. `User`, `Profile`, `Credential` et rôle `LEARNER` ;
2. profil joueur et mode initial ;
3. progression initiale pour les joueurs ;
4. affiliation vers l'identifiant réel de l'institution, ou déclaration libre ;
5. métadonnées des justificatifs privés ;
6. notification destinée aux administrateurs de l'institution ;
7. session utilisateur et défi OTP selon la configuration.

La transaction ne doit jamais créer une ligne administrative `players`
indépendante de la relation joueur. La liste Admin et ses statistiques doivent
être calculées depuis les tables normalisées.

## Contrat Web attendu

HERITIA Web consomme les routes protégées suivantes :

| Méthode | Route | Usage |
| --- | --- | --- |
| `GET` | `/players/me` | États, affiliation et statistiques persistantes |
| `POST` | `/players/me/player-mode` | Activation explicite du mode joueur indépendant |
| `POST` | `/players/me/affiliations` | Demande ultérieure de rattachement |
| `GET` | `/players/me/notifications` | Notifications du joueur |
| `GET` | `/players/me/messages` | Conversations autorisées |

L'activation du mode joueur est idempotente. Elle conserve le compte, le
profil, les préférences et l'historique, initialise la progression si elle
n'existe pas et n'attribue aucune institution.

## Isolation institutionnelle

HERITIA API détermine toujours le périmètre institutionnel depuis la session
administrative. Un identifiant d'institution envoyé par le frontend ne suffit
jamais à accorder un accès. Un administrateur institutionnel ne peut lire et
modifier que les affiliations, documents, messages et statistiques de ses
propres joueurs.

Les administrateurs HERITIA disposent d'une vue globale contrôlée et auditée.
Leur intervention sur une affiliation ou un document reste exceptionnelle et
ne transforme pas tous les comptes en super-administrateurs.

## Statistiques

Les compteurs utilisent la même source de vérité que les listes.

- Un joueur `DECLARED` est compté dans le total de son institution et dans le
  sous-total « vérification à effectuer ».
- Un joueur `VERIFIED` est compté dans le total et dans le sous-total vérifié.
- Un utilisateur indépendant en mode `EXPLORER` n'est pas compté comme joueur.
- Un utilisateur indépendant en mode `PLAYER` est compté une seule fois comme
  joueur indépendant.
- Une erreur de chargement est affichée comme une erreur et jamais comme zéro.

## Compatibilité et reprise des données

La migration de reprise doit rechercher les comptes `LEARNER` existants sans
profil joueur, les profils institutionnels sans affiliation et les documents
sans responsable. Elle conserve les identifiants, sessions, profils et
historiques existants. Les justificatifs non examinés restent
`PENDING_REVIEW` ; aucune migration ne les approuve automatiquement.
