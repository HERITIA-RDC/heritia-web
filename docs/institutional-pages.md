# Maintenance des six pages publiques HERITIA

## Sources et fichiers

Les contenus français approuvés doivent rester identiques aux documents Word validés. Les copies utilisées par le site sont dans `src/content/fr/` : `about.md`, `mission.md`, `documentation.md`, `terms.md`, `privacy.md` et `faq.json`. Les traductions correspondantes sont dans `src/content/en/`, avec les mêmes noms de fichiers. Les identifiants des catégories et des questions de la FAQ doivent rester identiques dans les deux langues.

Le script `scripts/import-institutional-documents.py` peut reconstruire les fichiers français à partir des six fichiers Word. Il lit ces fichiers sans les modifier. Utiliser d'abord `--verify <dossier-des-docx>` pour comparer les copies du site aux sources sans les réécrire. N'importer qu'une nouvelle version validée, puis comparer chaque paragraphe et chaque question aux originaux avant publication. Un changement de contenu demande aussi la mise à jour et la relecture de la traduction anglaise. Les versions anglaises des documents juridiques nécessitent une validation juridique distincte.

## Interface

Les routes sont déclarées dans `src/core/router/router.tsx` et centralisées pour les contenus dans `src/features/institutional/content.ts`. Les six composants de page se trouvent dans `src/pages/`. Le rendu, la recherche, la navigation, la langue et les styles partagés se trouvent dans `src/features/institutional/`. Le footer et les liens des formulaires d'inscription pointent vers ces routes publiques.

Pour ajouter une question, placer son texte intégral dans la bonne catégorie de `src/content/fr/faq.json`, lui attribuer un identifiant stable, puis ajouter la traduction dans `src/content/en/faq.json` avec le même identifiant. La recherche de la FAQ parcourt localement les questions, les réponses et les titres de catégorie après normalisation des accents et de la casse.

Les titres Markdown de niveaux 2 et 3 génèrent les ancres du centre documentaire. Leur ordre détermine les identifiants (`section-01`, `section-01-01`, etc.) dans les deux langues. Réordonner une section change les liens profonds : vérifier les liens partagés lors d'une nouvelle version. La recherche documentaire parcourt les titres et les paragraphes, puis relie chaque résultat au chapitre ou à la sous-section concernée. Le sommaire suit la position de lecture au défilement.

## Métadonnées et statut juridique

Le titre, la version et les dates affichés pour les documents juridiques proviennent du Markdown ; conserver les champs entre crochets tant qu'ils ne sont pas officiellement confirmés. Les métadonnées SEO sont appliquées par `useDocumentSeo.ts`. Ajouter une URL canonique seulement lorsque le domaine de production est confirmé. Aucun sitemap ou fichier robots n'est actuellement présent dans ce dépôt.

Le statut de validation juridique est contrôlé par `legalReviewPending` dans `src/features/institutional/content.ts`. Après validation effective, modifier la valeur correspondante ; le badge provisoire et la directive `noindex` seront alors retirés. Vérifier en parallèle la version, les dates, les champs provisoires, la traduction et la décision d'indexation. Les boutons d'impression restent disponibles indépendamment du statut. Les règles `@media print` dans `institutional.css` masquent la navigation et conservent le titre, la version, les dates et les articles.

## Contrôles avant publication

Comparer chaque contenu français aux six sources validées, puis vérifier la parité des traductions. Tester les six URL directes, les liens du footer et de l'inscription, la recherche, les ancres et le changement de langue sur ordinateur et mobile. Vérifier le rendu imprimé des deux textes juridiques. Exécuter TypeScript, ESLint et le build. La disponibilité technique des textes provisoires ne constitue pas une validation juridique.

Le 4 décembre 2026, `--verify` a confirmé une correspondance exacte des six copies françaises avec les documents Word fournis : 31 paragraphes pour À propos, 34 pour la mission, 96 pour la FAQ, 141 pour la documentation, 135 pour les Conditions et 205 pour la Politique. Les fichiers Word comportent chacun un paragraphe vide supplémentaire, écarté par le script d'import. Les traductions conservent le nombre de blocs, les sections et les sous-sections ; cette vérification structurelle ne remplace pas une relecture linguistique et juridique.
