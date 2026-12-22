# Journaux

La section **« Journaux »** montre ce qui s'est passé dans le système. On y voit les fichiers journaux de `storage/logs/`, toutes les tentatives de connexion et les journaux qui sont tenus. La section est réservée à l'administrateur avec un accès complet.

---

## 1. Accueil (fichiers journaux)

Chaque ligne du tableau correspond à un fichier journal. Les archives des journaux n'entrent pas dans le tableau.

* **Titre** — le nom du journal. L'icône `(i)` placée devant ouvre une info-bulle avec le chemin du fichier.
* **Taille** — la taille du fichier avec une jauge. La jauge montre la part de la limite de fichier fixée dans les paramètres de la section.
* **Date** — l'heure de la dernière écriture dans le fichier.
* **Options** — le bouton à trois points déplie les actions :
  * **Voir** — ouvrir le journal (voir « Consultation d'un journal »).
  * **Télécharger** — obtenir le fichier entier. Le nom du fichier commence par la date du jour.
  * **Suppression d'un objet** — effacer le fichier. La ligne disparaît aussitôt, et l'action part vers le serveur au bout de 10 secondes. D'ici là, le bouton « Annuler » de la notification permet de l'annuler.

Le système recrée un journal supprimé dès sa première nouvelle entrée. Après la suppression, le panneau d'administration répond « L'objet a été supprimé avec succès. » La réponse « Erreur » signifie qu'au moins un fichier n'a pas pu être supprimé : il n'existe déjà plus, ou le serveur n'a pas le droit d'écrire dans `storage/logs/`.

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Il n'y a qu'une action, **Supprimer**, qui efface les fichiers journaux sélectionnés.

Les journaux se trouvent dans `storage/logs/`, et le nom du fichier indique son contenu : `error_*.log` contient ce que le système n'a pas pu faire, les autres ce qui s'est passé.

| Journal | Fichier | Contenu |
|---|---|---|
| Journaux des erreurs dynamiques, statiques et SQL | `error_php.log`, `error_site.log`, `error_sql.log` | les pannes du programme avec le contexte de la requête |
| Journal des erreurs de fichiers | `error_file.log` | les opérations sur les fichiers qui ont échoué : aucun décodeur, un fichier non supprimé |
| Journal des opérations sur les fichiers | `file.log` | les événements sur les fichiers sous le niveau d'erreur, par exemple une adresse externe refusée par la politique de téléversement |
| Journal des attaques, Journal des actions interdites | `hack.log`, `warn.log` | les requêtes arrêtées et les valeurs suspectes qui sont passées : la ligne nomme le champ, pas sa valeur |
| Journal des requêtes entrantes | `request.log` | chaque requête, tant que l'enregistrement des requêtes est activé dans les paramètres de la section |
| Journal des actions | `admin.log` | chaque modification dans le panneau d'administration et les connexions des administrateurs |
| Journal des connexions utilisateur | `user.log` | les connexions au site |
| Journal OAuth | `oauth.log` | les événements de connexion via Google et Microsoft : le début, les erreurs du service, la liaison et la dissociation, un nouveau compte |
| Journal des modifications de la base de données | `database.log` | les exécutions de la section « Base de données » : le début et le résultat de chaque bloc |
| Journal des fichiers modifiés | `filescan.log` | les modifications des fichiers du site trouvées par la tâche `filescan` |
| Structure des fichiers | `filescan_tree.log` | l'instantané des fichiers du site que la vérification suivante prend comme référence |

Chaque entrée n'aboutit que dans un seul fichier. Un journal plein part en archive à côté de lui-même, sous le nom `<nom>_<date>.log.zip` (ou `.gz`, `.bz2`, et sans archiveur — `.log.bak`) ; la « Structure des fichiers » est réécrite entièrement à chaque vérification.

> [!NOTE]
> Les journaux des erreurs, des attaques, des actions interdites et des opérations sur les fichiers conservent le contexte de la requête : l'adresse, les champs GET et POST. Les valeurs des champs dont le nom contient `pass`, `pwd`, `secret`, `token`, `key` ou `code` sont remplacées par le marqueur `[masked]`. La chaîne de requête de l'adresse et du référent est traitée de la même façon. Les noms des champs restent : on peut donc analyser un incident d'après le journal, sans qu'un mot de passe ou un code à usage unique y figure. Le journal des requêtes entrantes (`request.log`) s'écrit de la même façon. Des cookies et de la session, il ne garde que les noms. Les journaux des actions, des connexions, OAuth, de la base de données et des fichiers modifiés ne conservent que l'adresse IP, la méthode, l'URL, le référent et le navigateur de la requête, sans les champs du formulaire. C'est pourquoi ni le texte d'un bloc ou d'un e-mail, ni un dump de la base n'y figurent. Le mot de passe saisi à la connexion n'est jamais enregistré.

### Consultation d'un journal

« Voir » ouvre le journal sous forme de tableau, les entrées les plus récentes en haut, avec une pagination. Au-dessus du tableau figure le nom du journal. Les colonnes d'un journal ordinaire sont « Date », « Niveau », « Message » et « Adresse IP ». Un message long est coupé, l'icône de la cellule l'ouvre en entier. Les filtres :

* **Niveau** — les entrées du niveau choisi et au-dessus. Par exemple, « ≥ warning » affiche warning, error et critical. Les niveaux par ordre croissant : debug, info, notice, warning, error, critical. Pour le journal des erreurs de fichiers, la liste ne propose que error et critical.
* **Adresse IP** — les entrées d'une seule adresse. Le filtre ignore une adresse mal saisie.
* **Date du** et **Date au** — les jours de la période, tous deux inclus.

Si aucune entrée ne correspond au filtre, le tableau affiche « Aucun résultat ». Une ligne d'un autre format n'entre pas dans le tableau. Les archives du journal ne sont pas lues. La « Structure des fichiers » s'ouvre sous forme de texte. Un fichier `.log` absent du tableau ci-dessus s'ouvre de la même façon. Il figure dans la liste sous son propre nom.

Le journal des actions affiche l'heure, le niveau, l'administrateur, le module, l'action, l'objet, l'IP et le résultat. L'administrateur est indiqué par son nom et le numéro de son compte. L'action est désignée par l'un des mots « Ajouter », « Enregistrer », « Supprimer », « Statut », « Ordre » ; pour une connexion, c'est « Connexion ». Les autres actions figurent sous le nom technique de l'opération. Le résultat vient en dernier, sous forme d'icône, et l'info-bulle affiche le mot. Coche verte — effectué. Horloge — inachevé. Croix rouge — refusé. Cercle gris barré — l'entrée n'a pas de résultat. Aux filtres communs, le journal des actions ajoute les siens :

* **Type** — « Actions », « Connexions » ou « Tous ». Par défaut, les actions s'ouvrent ; les connexions des administrateurs s'affichent au choix.
* **Module** — les modifications d'une seule section du panneau d'administration.
* **Statut** — « Effectué », « Refusé » (le gestionnaire a renvoyé une erreur) ou « Inachevé » (le formulaire a été affiché de nouveau, sans réponse) ; pour les connexions, leur résultat.

Toutes les sections du panneau d'administration alimentent le journal, y compris les sections des modules installés plus tard. L'objet est le numéro de l'entrée, et pour une action groupée le premier numéro et le nombre des autres ; le titre et les anciennes valeurs ne sont pas conservés. Les modifications hors du panneau d'administration — modification rapide sur le site, connecteur API, tâches du planificateur, installation et mise à jour — n'y figurent pas.

Il n'y a qu'un journal pour tout le panneau d'administration. Le filtre **Module** sélectionne les actions d'une seule section. Seul l'administrateur avec un accès complet voit les journaux.

---

## 2. Connexions

Toutes les tentatives de connexion au site et au panneau d'administration, par mot de passe ou via un service externe, sont conservées dans une table de la base de données, et pas seulement dans un fichier. L'onglet les affiche sous forme de tableau, les plus récentes en haut. Les colonnes : « Date », « Profil », « Rôle », « Type », « Adresse IP », « Navigateur » et « Statut ». Les filtres :

* **Profil №** — le numéro du compte.
* **Rôle** — « Administrateur » pour les connexions au panneau d'administration ou « Utilisateur » pour les connexions au site.
* **Statut** — le résultat de la tentative, l'un des trois ci-dessous.
* **Type** — le mode de connexion : « Mot de passe » ou « Service externe ».
* **Date du** et **Date au** — les jours de la période, tous deux inclus.

Les résultats d'une tentative :

* **Connecté** ;
* **Nom ou mot de passe incorrect** ;
* **Arrêté par la protection** — le captcha avec sa limite de tentatives ou un formulaire périmé a refusé l'accès avant la vérification du mot de passe.

Dans le tableau, le résultat vient en dernier, sous forme d'icône. Coche verte — connexion réussie. Croix rouge — nom ou mot de passe incorrect, ou arrêt par la protection. L'info-bulle affiche le mot. La colonne **Rôle** indique s'il s'agit d'un administrateur ou d'un utilisateur. La colonne **Navigateur** nomme le navigateur et le système, l'info-bulle affiche la chaîne complète du navigateur. Si aucune entrée ne correspond au filtre, le tableau affiche « Aucun résultat ».

Une tentative avec un nom qui n'existe pas est enregistrée sans compte et n'est visible qu'ici. L'utilisateur voit ses connexions dans son profil, dans la section « Journal des connexions ». La table est toujours tenue, quels que soient les interrupteurs des journaux ; la tâche quotidienne `cachegc` supprime les entrées de plus de 90 jours. Le nombre de connexions échouées au panneau d'administration sur l'écran de surveillance vient aussi d'ici.

---

## 3. Configuration

Les paramètres sont stockés dans `config/security.php`.

* **Limite de taille de fichier de statistiques, en octets** — la limite au-delà de laquelle le journal part en archive, et le maximum de la jauge dans le tableau de l'onglet principal.
* **Activer le journal des erreurs ?** — les erreurs PHP dans `error_php.log`, les erreurs des requêtes à la base dans `error_sql.log` et les réponses du site avec une erreur dans `error_site.log`. Les pannes de sous-systèmes particuliers, par exemple du plan du site ou des types de contenu, aboutissent dans `error_site.log` même quand l'interrupteur est désactivé.
* **Tenir des statistiques des attaques ?** — le journal des attaques `hack.log`.
* **Tenir des statistiques des actions interdites ?** — le journal `warn.log`.
* **Tenir des statistiques de toute information reçue ?** — le journal des requêtes entrantes `request.log`. Il grossit vite, activez-le donc le temps d'une analyse.
* **Tenir le journal des actions et connexions des administrateurs ?** — le journal des actions `admin.log`.
* **Tenir des statistiques des connexions des utilisateurs ?** — le journal `user.log`.

Les journaux des erreurs de fichiers, des opérations sur les fichiers, OAuth et des modifications de la base de données sont toujours tenus, ils n'ont pas d'interrupteur.

Le bouton « Enregistrer » écrit les paramètres, et le panneau d'administration répond « Les modifications ont été enregistrées avec succès. » Si le formulaire est périmé, le panneau d'administration répond « Le jeton de sécurité ne correspond pas ! » Rouvrez l'onglet et recommencez. Si le fichier des paramètres n'a pas pu être écrit, le panneau d'administration répond « Une erreur s'est produite lors de l'écriture du fichier ! » Vérifiez les droits sur `config/security.php`. Une ligne au-dessus du formulaire avertit elle aussi des droits incorrects sur ce fichier. La réponse « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » signifie que l'écriture interrompue doit être restaurée. Ouvrez la section « Configuration » et suivez le lien « Restaurer la configuration » dans le même avertissement.

Ce qui n'en fait pas partie : les e-mails sur les attaques se paramètrent dans la section « Sécurité », le journal des fichiers modifiés dans le formulaire de la tâche `filescan` de la section « Planificateur ». La table du journal des connexions ne peut pas être désactivée.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut, 1048576 octets (1 Mo).

| Champ | De | À |
| --- | --- | --- |
| Limite de taille de fichier de statistiques, en octets | 1024 | 1073741824 |
