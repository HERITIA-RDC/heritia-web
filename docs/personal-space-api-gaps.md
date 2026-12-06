# Espace personnel HERITIA — contrats API à compléter

L’interface de `heritia-web` n’affiche que les données disponibles. Les chiffres
de la progression proviennent de `GET /players/me` via
`playerApi.getPlayerOverview`. Les communications institutionnelles, les
notifications et les demandes de rattachement utilisent leurs routes joueur
existantes. Le parcours d’expédition et le Gardien sont actuellement conservés
dans `localStorage`, séparément par identifiant de compte.

Pour terminer la synchronisation promise dans le prompt commun aux projets,
les services suivants sont encore nécessaires :

1. Mise à jour du nom, des autres données personnelles et de la photo de profil.
   `AuthContext` expose ces opérations, mais elles lèvent actuellement une
   erreur « service de profil HERITIA API ».
2. Lecture et enregistrement du Gardien choisi parmi les quinze avatars
   officiels, avec une référence stable à l’avatar et une séparation de la photo
   de profil. Le choix local reste fonctionnel sur cet appareil.
3. Synchronisation des expéditions commencées, étapes validées et événements
   d’activité, avec reprise entre appareils et protection contre les doublons.
4. Historique des tentatives de quiz, scores par catégorie et séries d’activité.
   L’API renvoie seulement des compteurs agrégés dans `PlayerStatistics`.
5. Collection de favoris du joueur avec création et suppression persistantes.
6. Territoires, patrimoines consultés et marqueurs de carte culturelle liés au
   compte. Aucun pourcentage de mémoire ne doit être déduit de données absentes.
7. Liste et révocation des sessions actives. Le parcours de récupération du mot
   de passe est déjà disponible ; aucun formulaire de changement direct n’est
   affiché sans route correspondante.

Les états d’indisponibilité de ces sections sont visibles dans l’interface. Les
maquettes Superdesign restent des références de composition et leurs chiffres
éventuels ne sont pas des données de production.
