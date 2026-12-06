# Intégration joueur HERITIA Web

## État du frontend

HERITIA Web utilise l'authentification centrale de HERITIA API et refuse les
comptes portant un rôle administratif. Le jeton de renouvellement reste limité
à la session du navigateur et le jeton d'accès n'est conservé qu'en mémoire.

Le parcours Web prépare et transmet au service d'inscription joueur les données
nécessaires :

- type de profil indépendant, élève ou étudiant ;
- identité et informations académiques ;
- identifiant PostgreSQL de l'institution sélectionnée ;
- établissement déclaré lorsqu'il n'est pas enregistré ;
- métadonnées et fichiers des justificatifs selon le parcours ;
- mode initial `EXPLORER` ou `PLAYER`.

Les espaces suivants sont branchés sur des contrats API réels, sans données
de démonstration :

- tableau de bord et statistiques du joueur ;
- activation du mode joueur indépendant ;
- demande ultérieure de rattachement ;
- notifications, compteur non lu et marquage de lecture ;
- conversations institutionnelles, réponses dans le même fil et lecture ;
- préférence locale pour le signal sonore des nouvelles notifications.

## Contrats API consommés

| Méthode | Route | Résultat attendu |
| --- | --- | --- |
| `POST` | `/player-auth/registrations` | Création du défi OTP, sans création définitive du compte |
| `POST` | `/player-auth/registrations/:id/verify` | Validation OTP, création du compte et session |
| `POST` | `/player-auth/registrations/:id/resend` | Renvoi du code OTP |
| `GET` | `/players/me` | États, affiliation et statistiques persistantes |
| `POST` | `/players/me/player-mode` | Activation idempotente du mode `PLAYER` |
| `POST` | `/players/me/affiliations` | Rattachement déclaré et notification institutionnelle |
| `GET` | `/players/me/notifications` | `{ items: PlayerNotification[] }` |
| `PATCH` | `/players/me/notifications/:id` | Notification mise à jour |
| `POST` | `/players/me/notifications/mark-all` | Nombre de notifications mises à jour |
| `GET` | `/players/me/messages` | `{ items: PlayerConversation[] }` |
| `POST` | `/players/me/messages` | Message créé dans un fil autorisé |
| `POST` | `/players/me/messages/:id/read` | Message marqué comme lu |
| `GET` | `/players/me/institution` | Établissement affilié, annonces et ressources autorisées |

Tous les endpoints protégés reçoivent un Bearer token. L'institution et le
périmètre de lecture doivent toujours être vérifiés par HERITIA API ; le
frontend ne constitue jamais une autorité d'accès.

La route historique `/auth/register` ne prend que l'adresse e-mail, le nom
d'utilisateur et le mot de passe. Son schéma supprime `playerProfile` et elle
crée le compte avant la vérification de l'e-mail. HERITIA Web ne l'utilise
plus pour l'inscription : cela évite de créer des comptes joueurs sans
affiliation ni justificatifs. L'authentification des comptes existants reste
configurée séparément par `VITE_HERITIA_PLAYER_AUTH_PATH`. L'API d'inscription
est configurable par `VITE_HERITIA_PLAYER_REGISTRATION_PATH`.

## Réponse de `GET /players/me`

La réponse attendue utilise des états indépendants :

```json
{
  "profileType": "pupil",
  "accountStatus": "ACTIVE",
  "emailVerificationStatus": "VERIFIED",
  "playerMode": "PLAYER",
  "affiliation": {
    "id": "affiliation-id",
    "status": "DECLARED",
    "registeredInstitution": true,
    "institution": {
      "id": "institution-id",
      "name": "École Gardien de la Mémoire Congolaise",
      "type": "SCHOOL",
      "country": "RDC",
      "city": "Kinshasa"
    }
  },
  "documentVerificationStatus": "PENDING_REVIEW",
  "statistics": {
    "experiencePoints": 0,
    "level": 1,
    "levelProgress": 0,
    "quizAttempts": 0,
    "quizAverage": 0,
    "expeditionsStarted": 0,
    "expeditionsCompleted": 0,
    "badgesEarned": 0,
    "activitiesCompleted": 0
  }
}
```

## Travail requis dans HERITIA API

La transaction d'inscription doit créer `PlayerProfile`, initialiser
`PlayerProgression` pour tout mode `PLAYER`, créer `PlayerAffiliation` et ses
justificatifs, puis notifier les administrateurs autorisés de l'institution.
L'inscription indépendante ne crée ni affiliation ni attente administrative.

La liste Admin et les statistiques doivent être calculées depuis ces relations
normalisées. La collection JSON administrative `players` ne doit plus être une
source concurrente.

## État de vérification

Les tests du dépôt Web vérifient la construction des requêtes et les états
frontend avec des réponses simulées. Ils ne démontrent pas la persistance dans
PostgreSQL. Dans le dépôt API examiné, les routes `/player-auth/registrations`
et `/players/me` ainsi que les modèles joueur ne sont pas encore présents.
Le parcours visuel complet, la reprise des comptes existants et les échanges
avec HERITIA Admin restent à vérifier après leur implémentation côté API.
