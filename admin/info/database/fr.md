# Base de données

La section **Base de données** affiche les tables de la base du site, les vérifie et les optimise, et exécute des requêtes SQL. La section est réservée à l'administrateur avec un accès complet.

> [!WARNING]
> La section s'adresse à un administrateur expérimenté. Le vidage et la suppression d'une table dans l'onglet « Accueil » ainsi que les requêtes de l'onglet « Requête » sont irréversibles et peuvent effacer toutes les données du site. Avant de telles actions, faites une sauvegarde de la base. La tâche « Database backup » de la section « Planificateur » la crée, les détails se trouvent dans la partie 6 de son aide.

---

## 1. Accueil

L'onglet affiche toutes les tables de la base de données du site en une seule liste, sans pagination. Au-dessus figurent des tuiles de totaux : « Tables », « Lignes », « Taille totale » et « Espace perdu ».
**Colonnes :**
* **№** — le numéro d'ordre de la ligne.
* **Table** — le nom système (par exemple, `port_users`).
* **Type** — le moteur de stockage de la table, généralement `InnoDB`.
* **Interclassement** — la règle de comparaison et de tri des chaînes (collation), par exemple `utf8mb4_unicode_520_ci`.
* **Lignes** — le nombre exact d'enregistrements. Le panneau d'administration recompte chaque table à l'ouverture de l'onglet.
* **Date** — la date de création.
* **Taille** — la place occupée par les données et les index de la table.
* **Espace perdu** — « Espace libre » (Data Free). Pour des moteurs comme MyISAM, des restes de lignes supprimées peuvent s'y accumuler, et une valeur non nulle est mise en évidence en rouge. `InnoDB` garde cet espace pour de nouvelles lignes : la valeur s'affiche dans la couleur habituelle, et le zéro est atténué.
* **Options** — un bouton à trois points (info-bulle « Éditeur »). Le survol de ce bouton ouvre un menu avec deux actions irréversibles :
  * **Vider (TRUNCATE)** — supprime entièrement toutes les données de la table et remet à zéro les compteurs d'ID (seule la structure vide reste).
  * **Suppression d'un objet (DROP)** — supprime physiquement et définitivement la table choisie de la base de données.

  Les deux options demandent une confirmation avec le nom de la table. Après le vidage, le panneau d'administration répond « Les données ont été nettoyées avec succès. », après la suppression « L'objet a été supprimé avec succès. » Si la table n'existe plus ou si le serveur a refusé la commande, le panneau d'administration répond « Erreur ».

Juste après un lancement dans l'onglet **Maintenance**, la liste s'ouvre une seule fois avec un récapitulatif au-dessus des tuiles et deux colonnes à la place de **Options** : **Statut** (icône) et **Résultat** (texte). Le récapitulatif indique les actions effectuées et le nombre de tables, après une optimisation l'espace libéré et la taille totale avant et après, puis combien de tables ont reçu chaque résultat. Il est vert, et rouge si une seule table est endommagée ou s'est terminée par une erreur. La colonne **Résultat** se trie par espace libéré.

---

## 2. Maintenance

L'onglet affiche une explication et un formulaire avec deux interrupteurs — **Vérification** et **Optimisation**, tous deux sur « Non » par défaut. Le bouton **Exécuter l'action** lance le choix pour toutes les tables de la base à la fois et ramène à l'onglet **Accueil** avec la réponse « Les modifications ont été enregistrées avec succès. » et le récapitulatif. Si les deux interrupteurs sont sur « Non », le panneau d'administration reste sur l'onglet et répond « Choisissez une action : vérification ou optimisation. »

* **Vérification** passe en premier : `CHECK TABLE` sur chaque table. Une table `MyISAM` ou `Aria` endommagée est réparée aussitôt par la commande `REPAIR TABLE`. La commande `REPAIR TABLE` ne répare pas une table `InnoDB` (le serveur répond « OK » sans rien faire), c'est pourquoi une table `InnoDB` endommagée est seulement signalée : on la restaure depuis une sauvegarde.
* **Optimisation** (`ANALYZE TABLE` et `OPTIMIZE TABLE`) reconstruit les tables et met à jour leurs statistiques internes ; une table `InnoDB` est alors recréée entièrement, et la colonne **Date** prend l'heure de l'optimisation. La place de la table (données, index et espace libre) est mesurée avant et après. L'optimisation ne touche ni une table endommagée, ni une table qui n'a pas pu être réparée.

Le panneau d'administration lit la réponse du serveur ligne par ligne : une erreur dans une ligne de la réponse compte comme une erreur, même si la commande elle-même s'est exécutée.

Résultats :
* **Intacte** — la vérification n'a trouvé aucun dommage. Avec une optimisation, ce mot n'est pas répété dans la colonne, le récapitulatif le compte.
* **Réparée** — la table `MyISAM` ou `Aria` était endommagée et a été réparée ; ce que la vérification a trouvé suit le mot.
* **Endommagée** — une table `InnoDB` endommagée, avec le texte du serveur.
* **−16 KB** et similaires — l'optimisation a libéré autant d'espace. Le récapitulatif compte ces tables dans la ligne « Optimisée ».
* **Déjà optimisée** — après la reconstruction, la table n'est pas devenue plus petite.
* **Erreur** — le serveur a refusé la commande ; le texte du serveur suit le mot.

> [!TIP]
> Les tables `InnoDB` n'ont pas besoin d'une optimisation régulière. Il vaut la peine de la lancer après de gros changements (par exemple, une suppression massive d'enregistrements). La vérification est sans danger à tout moment : elle ne fait que lire les tables et ne répare que les tables `MyISAM` et `Aria` endommagées.

---

## 3. Requête

L'onglet exécute des requêtes SQL et des dumps entiers directement depuis le panneau d'administration, sans phpMyAdmin.

**Marqueurs :**
Dans le texte d'une requête, vous pouvez écrire des marqueurs à la place des vrais noms. Le panneau d'administration les remplace par les valeurs du site avant l'analyse et l'exécution :
* `{prefix}` — le préfixe des tables du site (par exemple, `port`).
* `{engine}` — le moteur de stockage des tables, tiré des paramètres de la base (par exemple, `InnoDB`).
* `{charset}` — l'encodage tiré des paramètres de la base (par exemple, `utf8mb4`).
* `{collate}` — l'interclassement tiré des paramètres de la base (par exemple, `utf8mb4_unicode_520_ci`).

**Boutons d'action :**
* **Vérifier le parsing** — montre en quels blocs le panneau d'administration découpera le texte, et n'exécute rien. Cette vérification ne cherche pas les erreurs SQL, c'est pourquoi chaque bloc reçoit le statut « OK ».
* **Exécuter l'action** — exécute les blocs dans l'ordre.

**Comment le panneau d'administration découpe le texte.** Un bloc est une commande jusqu'au point-virgule. Le panneau d'administration comprend les chaînes entre guillemets, les commentaires `--`, `#` et `/* */` et la commande `DELIMITER`. Un bloc fait uniquement de commentaires est ignoré. Un guillemet non fermé ou un commentaire `/*` non fermé arrête l'analyse. Le panneau d'administration répond `Unclosed quoted string in SQL input` ou `Unclosed block comment in SQL input` et n'exécute rien.

**Résultat.** Un récapitulatif apparaît au-dessus du formulaire. Il contient « Requête à la base de données » avec le nom de la base, « Mode » (« Analyse » ou « Exécution »), « Blocs », « OK », « Erreurs » et « Statut ». En dessous se trouve le tableau des blocs avec les colonnes « № », « Type », « Table », « Requête » et « Statut ». La colonne « Type » contient le premier mot de la commande (`SELECT`, `UPDATE`, `CREATE`…). La colonne « Table » contient la table sur laquelle la commande travaille, ou « Aucun » si le panneau d'administration ne l'a pas reconnue. Une longue requête est coupée à 160 caractères dans la colonne « Requête », mais elle s'exécute en entier. Pour un bloc en erreur, le statut contient le code et le texte de l'erreur du serveur. L'onglet n'affiche pas les lignes renvoyées par `SELECT`. Seul le statut du bloc est visible. Le texte de la requête reste dans le champ.

> [!CAUTION]
> L'exécution s'arrête au premier bloc en erreur, et le récapitulatif donne son numéro dans la ligne « Bloc d’arrêt ». Les blocs précédents sont déjà exécutés et ne sont pas annulés, les blocs suivants n'ont pas été lancés.

Aucun des boutons n'exécute une requête vide, et le panneau d'administration répond « Le champ de texte est vide ! » Si une autre exécution de requêtes est en cours au même moment, le panneau d'administration répond « Une autre exécution de requêtes est déjà en cours : attendez qu'elle se termine et relancez les requêtes. » Chaque exécution et chacun de ses blocs sont écrits dans le journal `database.log`. Il s'ouvre dans la section « Journaux » sous le nom « Journal des modifications de la base de données ».

### Exemples de requêtes

**1. Suppression des utilisateurs inactifs (qui ne se sont pas connectés depuis une date donnée) :**
```sql
DELETE FROM `{prefix}_users` WHERE lastvis < "2020-02-29 18:15:00";
```

**2. Suppression des robots de spam par l'adresse IP de la dernière visite :**
```sql
DELETE FROM `{prefix}_users` WHERE ip = "193.201.225.104";
```

**3. Suppression des « comptes fantômes » (inscrits, mais jamais connectés) :**
```sql
DELETE FROM `{prefix}_users` WHERE lastvis IS NULL;
```

---

## Pour l'administrateur du serveur et le développeur

Le système SLAED CMS utilise une couche moderne d'abstraction de base de données fondée sur **PDO (PHP Data Objects)**. La logique principale se trouve dans la classe `Database` (`core/classes/pdo.php`).

### Requêtes préparées

Le mécanisme des requêtes préparées (Prepared Statements) protège contre les injections SQL. Le système accepte deux types de marqueurs dans la méthode `getSqlQuery()` :

* **Marqueurs nommés (`:name`) :**
  ```php
  $db->getSqlQuery('SELECT * FROM '.PREFIX_DB.'_users WHERE id = :id', ['id' => 1]);
  ```
* **Marqueurs positionnels (`?`) :**
  ```php
  $db->getSqlQuery('SELECT * FROM '.PREFIX_DB.'_users WHERE id = ?', [1]);
  ```

La méthode `getSqlQuery()` ne remplace pas le marqueur `{prefix}`. L'onglet « Requête » et les fichiers SQL de l'installation le comprennent. Dans le code, le préfixe est fourni par la constante `PREFIX_DB`.

### Valeurs des paramètres

Les valeurs des paramètres partent vers le serveur séparément du texte de la requête, elles ne peuvent donc pas modifier la requête elle-même. Pour le journal et le débogage, le système assemble le texte complet de la requête et y écrit les valeurs ainsi :
* **NULL** → SQL `NULL`.
* **Boolean** → `1` ou `0`.
* **Integer / Float** → le nombre tel quel.
* **String** → une chaîne entre guillemets via `PDO::quote()`, les données binaires en notation hexadécimale `0x…`.

### Erreurs et journal

* **Code d'erreur** — quand une requête échoue, la base renvoie le code SQLSTATE et le texte de l'erreur (`PDOException`).
* **Journal des erreurs** — si « Activer le journal des erreurs ? » est activé dans l'onglet « Configuration » de la section « Journaux », chaque requête en erreur est écrite dans le journal. L'entrée garde le temps d'exécution, le type de requête, le code et le texte de l'erreur, ainsi que le texte complet de la requête.
* **Texte complet de la requête** — pour le débogage, le système insère les valeurs des paramètres dans le texte de la requête SQL. Une telle requête peut être copiée et vérifiée à la main.

### Durée des requêtes

* **Mesure** — le site mesure la durée de chaque requête à la microseconde près.
* **Mise en couleur** — en mode de débogage, la liste des requêtes de la page colore en rouge les requêtes de plus de 0,01 seconde, et les autres en vert.
