# Surveillance

La section **« Surveillance »** affiche sur une seule page l'état du serveur. On y trouve le processeur, la mémoire, le disque et le réseau, les paramètres du serveur web, de PHP et de la base de données, les événements de sécurité.

La page montre si le serveur est en bonne santé, s'il a assez de mémoire et de réseau et si les journaux ne contiennent pas d'événements suspects.

> [!NOTE]
> La section est réservée à l'administrateur avec un accès complet. Consultez-la régulièrement, et une anomalie sera visible avant de devenir une défaillance.

---

## 1. Accueil

La page est composée de fenêtres. Le cockpit et la fenêtre « Trafic et charge » se mettent à jour d'eux-mêmes, les autres fenêtres affichent les données du moment où la page a été ouverte. Une ligne dont le serveur n'a pas communiqué la valeur affiche « Aucune information ».

### Cockpit « État du serveur »

* **Quatre anneaux** — la charge du processeur, la mémoire vive occupée, l'espace disque occupé et les succès d'OPcache. Au survol et au focus, un anneau déplie les détails : les cœurs et la fréquence, le volume occupé et le volume libre, la mémoire et le nombre de scripts d'OPcache. La couleur de l'anneau est la même que sur la page d'accueil du panneau d'administration ; si une vérification du voyant s'est déclenchée, l'anneau prend sa couleur.
* **Voyant à pulsation** — au centre du cockpit. Le nombre indique les pages du site et du panneau d'administration par minute, calculées d'après les statistiques de la dernière heure ; quand les statistiques sont désactivées ou qu'il n'y a encore aucune entrée aujourd'hui, un tiret remplace le nombre. Le rythme des battements du cœur et la ligne du cardiogramme ne montrent pas la fréquentation, mais l'état : plus les vérifications sont mauvaises et plus la charge du processeur est élevée, plus les battements sont rapides.
* **Ce qu'indique le voyant.** Vert — toutes les vérifications sont réussies. Bleu — une accalmie. Les vérifications sont réussies, mais il y a eu moins de 20 pages dans l'heure. S'il n'y a eu aucune page dans l'heure, la ligne devient plate et le cœur gris. Jaune — quelque chose requiert votre attention, la ligne montre un battement manqué. Rouge avec un cadre pulsant — une défaillance. Le ton décide en premier, c'est pourquoi un voyant jaune ou rouge bat même à zéro page. Sous la ligne s'affiche le mot de l'état — « État stable », « Accalmie », « Requiert votre attention » ou « Défaillance ».
* **Panneau du voyant** — au survol, au focus et au clic, il affiche les vérifications déclenchées, les rouges en premier, avec le constat à droite. Au-dessus d'elles figure le titre « Requièrent votre attention ». Quand tout est normal, le panneau ne contient que la ligne « Les 13 vérifications sont réussies ».
* **Ligne de chiffres** sous les anneaux — le temps de fonctionnement du serveur, les moyennes de l'heure en cours et le nombre de visiteurs en ligne. Les moyennes sont le temps de génération, le nombre de requêtes SQL et le pic de mémoire PHP d'une page. Au début d'une heure, tant qu'il n'y a pas encore de pages, les moyennes sont celles de l'heure précédente. Quand les statistiques sont désactivées ou qu'il n'y a pas de pages, un tiret remplace les moyennes.
* **Pastille en direct** — le cockpit et la fenêtre du trafic interrogent le serveur tant que l'onglet est affiché à l'écran. L'intervalle se règle dans le champ « Blocs en direct du panneau, secondes (10–300) » de la section « Configuration », fenêtre « Listes et blocs en direct ». Par défaut, il est de 10 secondes. Chacun a sa propre pastille. Au survol et au focus, elle affiche l'intervalle et l'âge de l'instantané du serveur. Le bouton « Pause » arrête la mise à jour de cette partie de la page, « Reprendre » la relance. Quand les deux parties sont en pause, les requêtes cessent. Si l'instantané a plus de trois intervalles, le voyant pâlit et se fige. Cela signifie que le serveur ne fournit pas d'instantané récent.

Les vérifications du voyant et leurs seuils :

| Vérification | Jaune | Rouge |
| --- | --- | --- |
| Processeur | dès 75% | dès 90% |
| Mémoire vive | dès 75% | dès 90% |
| Disque | dès 80% | dès 95% |
| OPcache | moins de 80% de succès ou désactivé | — |
| Connexions à la base | dès 75% de la limite `max_connections` | dès 90% |
| Tampon InnoDB | inférieur à la taille de la base | — |
| Mémoire PHP | pic dès 75% de `memory_limit` | dès 90% |
| Génération de page | moyenne de l'heure supérieure à 0,5 s | plus de 2 s |
| Version de PHP | le support de la branche a pris fin | — |
| Base et serveur web | le support de la branche de la base a pris fin | — |
| HTTPS / HTTP/2 | l'adresse du site n'est pas en `https://` ou la requête n'est pas arrivée en HTTP/2 | — |
| Extensions PHP | une extension recommandée manque | une extension requise manque |
| Temps de fonctionnement | le serveur a redémarré il y a moins d'une heure | — |

Les dates de fin de support sont stockées dans le système lui-même et mises à jour à chaque version. Une branche absente du tableau est considérée comme neutre, et non comme obsolète. Le serveur web est affiché avec sa version, mais sans évaluation : les distributions corrigent les vulnérabilités sans changer le numéro de version. Si rien ne permet de vérifier les valeurs (par exemple, la base n'a pas répondu), la vérification est considérée comme réussie. Derrière un répartiteur de charge qui termine lui-même HTTP/2, le serveur voit HTTP/1.1, et la vérification du protocole le signale.

### Trafic et charge

Quatre tuiles — le trafic sortant et entrant, le CPU et la RAM : la valeur actuelle, le pic et la moyenne sur la plage du graphique. En dessous, un graphique en direct des mêmes séries. Le CPU et la RAM suivent une échelle en pourcentage, le réseau la sienne : la hauteur de ses lignes est fixée par la plus grande valeur de la plage.

Le graphique conserve 30 points, chacun avec l'heure de son instantané, c'est pourquoi la légende de la plage et l'axe se calculent d'après le temps, et non d'après le numéro du point. Tant que la page est ouverte, les points arrivent à l'intervalle du panneau d'administration (10 secondes par défaut), et sans spectateur, une fois par minute. La plage couvre donc de 5 à 30 minutes, et davantage après une période d'inactivité. À chaque nouveau point, les lignes glissent doucement vers la gauche. Sous le pointeur apparaissent un repère en pointillés, les points de toutes les séries et un panneau avec leurs valeurs.

### Serveur et PHP, logiciels, OPcache

Le temps de fonctionnement du serveur, le système d'exploitation, le serveur web, HTTPS, le protocole, le nom, l'adresse, le port et la racine du site. À côté, la jauge de mémoire d'OPcache et les paramètres de PHP : SAPI, moteur Zend, encodage, fuseau horaire, GD, compression. Les fenêtres latérales montrent les versions de SLAED CMS, de PHP, de la base et du serveur web, l'état d'OPcache, le nombre de scripts en cache et le taux de succès.

### Base de données et requête

La jauge montre la part du tampon InnoDB qu'occupe la base. Elle est jaune quand la base est plus grande que le tampon, et elle est absente quand le serveur de la base n'a pas communiqué la taille du tampon. En dessous figurent le serveur, l'encodage, le fuseau horaire, la taille de paquet, le nombre de connexions et leur limite, la taille de la base, le nombre de tables, le nom de la base, l'utilisateur et le mode SQL. La seconde moitié de la fenêtre contient la jauge du pic de mémoire de cette requête et ses détails. Ce sont l'adresse IP de l'administrateur, l'adresse, la chaîne de requête, le temps de génération, le nombre de requêtes à la base et leur durée, la langue du navigateur, les cookies et le navigateur.

> [!NOTE]
> Les cookies ne sont affichés que par leur nombre et leurs noms. Les valeurs, y compris l'identifiant de session, ne s'affichent pas à l'écran.

### Sécurité et stockage

* **Sécurité** — tout porte sur les dernières 24 heures, comme l'indique l'en-tête de la fenêtre. Ce sont les connexions échouées au panneau d'administration, le dernier événement des journaux (heure, niveau et message, sans la ligne brute du journal), les erreurs de la base et le nombre d'entrées dans les journaux d'erreurs. Quand il n'y a eu en 24 heures ni événement ni erreur de la base, ces lignes affichent « Aucun ». Les réponses du site avec un code inférieur à 500 (404, 403 et autres) n'entrent pas dans ce nombre. Ce sont des ratés des visiteurs et des robots, et non des défaillances. Elles sont visibles dans la section « Journaux », dans `error_site.log`.
* **Stockage** — la taille des dossiers des fichiers téléversés, des sauvegardes, des journaux et du cache, et dans l'en-tête de la fenêtre, la date de la dernière sauvegarde. La taille des fichiers téléversés est recalculée une fois par heure avec l'instantané du serveur : parcourir une grande arborescence de fichiers prend trop de temps pour chaque ouverture de la page.

> [!IMPORTANT]
> Surveillez la taille des dossiers des journaux et du cache. S'ils grossissent vite, videz le cache dans la section « Configuration » et supprimez les journaux superflus dans la section « Journaux », pour ne pas épuiser le quota de l'hébergement.

### Disque, limites, site

* **Disque** — la jauge « Utilisé et réservé », l'espace libre, la vitesse de lecture et d'écriture (là où le système la communique) et l'état. L'état affiche « Normal », ou « Peu d'espace » s'il reste moins de 10% d'espace libre. La partition mesurée est celle où se trouve le site. L'espace libre est celui dont dispose le site. Les systèmes de fichiers Linux gardent une partie de la partition (en général 5%) en réserve pour root, et PHP ne distingue pas cette réserve de l'espace occupé. C'est pourquoi la part affichée ici et dans l'anneau « Disque » dépasse la valeur « Utilisé » de la commande `df`, d'environ la taille de la réserve.
* **Limites** — la limite de mémoire, la mémoire du script, le temps d'exécution, les tailles de POST et d'un fichier, l'autorisation de téléverser, le nombre de fichiers et de champs de saisie à la fois.
* **Site** — la jauge montre la taille d'un fichier comme une part de la limite de POST. Une jauge pleine n'est pas une alarme ici : un fichier peut simplement occuper toute la requête. Elle devient jaune quand la limite d'un fichier dépasse la limite de POST, car le serveur n'acceptera de toute façon pas un gros fichier. En dessous figurent l'état du site, des statistiques, de la newsletter et du cache, et sous eux les lignes « Nouvelles » et « Répertoire de fichiers » avec le nombre d'entrées. La « Newsletter » est activée quand sa tâche est activée dans le « Planificateur ».

### Extensions PHP

Les extensions sont classées selon leur importance pour SLAED. Chaque extension requise ou recommandée a un cadre de la couleur de son état et un symbole, et la légende du groupe indique combien sont présentes. Sous le groupe est écrit ce que l'on perd sans l'extension manquante. Plus bas viennent les groupes « Autres chargées » et « Désactivées ». Le second contient les extensions présentes dans le répertoire des modules PHP, mais non chargées. Si ce répertoire est fermé en lecture, la ligne « Le répertoire des extensions n'a pas été lu » avec les valeurs de `extension_dir` et `open_basedir` remplace la liste. APCu ne figure pas parmi les recommandées : SLAED ne l'appelle pas.

| Groupe | Extensions |
| --- | --- |
| Requises par SLAED | ctype, curl, filter, gd, json, mbstring, PDO, pdo_mysql, session |
| Recommandées | dom, fileinfo, intl, OPcache, openssl, Phar, sodium, zip, zlib |

---

## 2. Aide

Cet onglet affiche ce texte. Quand le paramètre « Activer l'éditeur des pages d'aide ? » est activé dans « Configuration », un éditeur avec le balisage Markdown s'ouvre sous le texte. C'est l'éditeur choisi dans le profil de l'administrateur. Le bouton « Enregistrer » remplace tout le texte de l'aide, et un texte vide n'est pas enregistré. L'onglet sert ainsi de tableau d'affichage interne et de bloc-notes pour l'équipe des administrateurs.

Sa fonction est de conserver des informations techniques importantes. Vous pouvez y noter :
* Des instructions, des règles de maintenance et des aide-mémoire (par exemple, les chemins des fichiers journaux importants de l'hébergement).
* Des notes de service sur le fonctionnement du serveur ou sur les dernières modifications de la configuration du système.
* Les coordonnées à jour du support de l'hébergement, de la facturation ou d'autres spécialistes.

> [!WARNING]
> Tout ce qui est enregistré dans l'onglet « Aide » est visible par **tous** les administrateurs avec un accès complet. La section n'est ouverte qu'à eux. Enregistrez ici des mots de passe et d'autres accès à vos risques et périls.

---

## 3. Le cockpit sur la page d'accueil du panneau d'administration

Au-dessus des cartes des modules, sur la page d'accueil du panneau d'administration, se trouve le cockpit « État du système », un récapitulatif sur le système lui-même. Ses anneaux et sa ligne de chiffres sont les mêmes que sur la page « Surveillance », mais le voyant est différent. Il affiche seize vérifications de SLAED (répertoires, journaux, sauvegarde, file d'attente des e-mails, mises à jour), et non les signaux du serveur. Comme le module lui-même, ce cockpit n'est visible que par l'administrateur avec un accès complet.

* **Quatre anneaux** — une part de la limite : la charge du processeur, la mémoire vive occupée, l'espace disque occupé et les succès d'OPcache. La couleur de l'anneau suit des seuils : vert jusqu'à 50%, bleu jusqu'à 75%, jaune jusqu'à 95%, rouge au-delà (pour OPcache, c'est l'inverse : c'est un faible taux de succès qui alarme). Au survol et au focus, un anneau déplie les détails — les cœurs et la fréquence, le volume occupé et le volume libre, la mémoire et le nombre de scripts d'OPcache ; chaque ligne mène à « Surveillance ».
* **Voyant au centre** — le signal de synthèse : un disque de verre autour duquel court une comète de la couleur de la pire vérification. À l'intérieur se trouvent le symbole SLAED avec le nombre de vérifications réussies sur seize, une barre de seize traits (une vérification déclenchée se dresse en un trait haut de sa couleur) et une légende. Vert — un état stable. Jaune avec un anneau qui s'élargit et une comète rapide — quelque chose requiert votre attention. Rouge avec un cadre pulsant du cockpit — une défaillance. Bleu avec une comète lente et des traits couchés — une accalmie. Pendant une accalmie, toutes les vérifications sont réussies, mais le site a reçu moins de 20 vues au cours de la dernière heure. La ligne d'état au-dessus des anneaux a la même couleur, avec à côté le nombre de vérifications déclenchées.
* **Panneau du voyant** — au survol, au focus et au clic, le voyant n'affiche que les vérifications déclenchées, les rouges en premier. Chacune s'accompagne du constat à droite et d'un lien vers la section où l'on corrige le problème. Les quatre vérifications d'erreurs ouvrent chacune leur propre journal dans la section « Journaux » : `error_php.log`, `error_site.log`, `error_file.log` et `error_sql.log`. Quand tout est normal, le panneau ne contient que la ligne « Les 16 vérifications sont réussies ».
* **Ligne de chiffres** sous les anneaux — des grandeurs sans limite. Ce sont le temps de génération moyen, le nombre moyen de requêtes SQL et le pic moyen de mémoire PHP d'une page du site et du panneau d'administration pour l'heure en cours. La ligne affiche aussi le nombre de visiteurs en ligne. Au début d'une heure, tant qu'il n'y a pas encore de pages, les moyennes sont prises sur l'heure précédente. Pendant la première heure de la journée, il n'y a pas d'heure précédente, et un tiret s'affiche jusqu'à la première page. Les chiffres proviennent des statistiques du site, qui enregistrent la charge de chaque page par heure ; la section « Statistiques » montre le même historique par jour et par heure. Les interrogations du cockpit et de la page de surveillance ne comptent pas. Quand les statistiques sont désactivées ou qu'il n'y a eu aucune page dans l'heure, un tiret remplace les moyennes.
* **Pastille en direct** à droite de la ligne d'état — le cockpit se met à jour de lui-même selon l'intervalle « Blocs en direct du panneau » (10 secondes par défaut), tant que l'onglet est affiché à l'écran. Au survol, la pastille affiche l'intervalle et l'âge de l'instantané du serveur d'après lequel les anneaux sont dessinés ; si cet âge dépasse l'intervalle, l'instantané ne se met pas à jour. Le bouton « Pause » arrête la mise à jour, « Reprendre » demande aussitôt des données récentes.

Les vérifications du voyant et leurs seuils. Une vérification dont la tâche du planificateur n'a encore jamais été lancée est marquée d'un trait bleu avec le constat « attend sa première exécution ». C'est le cas de la sauvegarde ou de l'autovérification sur un site qui vient d'être installé. Une telle vérification ne compte pas comme une défaillance et n'entre pas dans le nombre des vérifications déclenchées. Si la tâche ne se lance toujours pas, la vérification « Planificateur » se déclenche une heure après son échéance.

| Vérification | Jaune | Rouge |
| --- | --- | --- |
| Protection des répertoires | pas d'autovérification depuis plus de 24 heures ou réponse incertaine | un répertoire technique est accessible depuis le web |
| Fichier d'installation | `setup.php` se trouve à la racine du site | — |
| Erreurs PHP | dès 1 en 24 heures dans `error_php.log` | dès 100 en 24 heures |
| Erreurs du site | dès 1 en 24 heures dans `error_site.log` : défaillances des modules, de la messagerie, du plan du site et réponses 500 et plus ; les réponses 404, 403 et autres inférieures à 500 ne comptent pas | dès 100 en 24 heures |
| Erreurs de fichiers | dès 1 en 24 heures dans `error_file.log` : cache, téléversements, opérations sur les fichiers | dès 100 en 24 heures |
| Erreurs de base de données | dès 1 en 24 heures dans `error_sql.log` | dès 10 en 24 heures |
| Disque | plus de 75% occupé | moins de 10% libre |
| Sauvegarde | plus ancienne que le délai du formulaire de la tâche `dbbackup` dans le « Planificateur » (7 jours par défaut) ou sauvegarde désactivée | aucune sauvegarde |
| Connexions échouées | dès 20 connexions échouées au panneau d'administration en 24 heures | — |
| Événements de sécurité | dès 1 en 24 heures | — |
| Planificateur | une tâche activée a plus d'une heure de retard | — |
| HTTPS | l'adresse du site dans « Configuration » ne commence pas par `https://` | — |
| OPcache | désactivé | — |
| Version de PHP | inférieure à 8.5.0 | — |
| Messagerie | un e-mail attend dans la file depuis plus d'une heure | — |
| Mises à jour | une nouvelle version a été trouvée | la version corrige une faille de sécurité |

> [!TIP]
> Le fichier d'installation, l'autovérification des répertoires et la version de PHP n'affichent pas de bandeaux séparés sur la page d'accueil — c'est le voyant qui les signale. Si le voyant n'est pas vert, survolez-le avec le pointeur. Chaque ligne du panneau mène là où la cause peut être corrigée. La ligne « Fichier d'installation » n'a pas de lien. Le fichier `setup.php` doit être supprimé de la racine du site.

---

## Pour l'administrateur du serveur et le développeur

* **Actualisation de la page** — le cockpit et la fenêtre du trafic reçoivent les données par une seule requête en arrière-plan, qui renvoie un instantané au format JSON. Cette requête ne prolonge pas la session de l'administrateur.
* **Données du serveur** — le site lit les chiffres du processeur, du réseau et du disque auprès du système d'exploitation. Sous Linux, ce sont les fichiers `/proc/cpuinfo`, `/proc/net/dev` et `/proc/diskstats`. Sous Windows, c'est un seul appel PowerShell par instantané, interrompu au bout de 10 secondes si le système n'a pas répondu. Un tel instantané n'est pas écrit, et les chiffres précédents restent, avec un âge qui augmente.

> [!CAUTION]
> **Hébergement mutualisé.** Sur un hébergement mutualisé (shared), la lecture du dossier `/proc/` est parfois bloquée par le paramètre `open_basedir` ou par les règles de l'hébergeur. Les graphiques du processeur et du réseau restent alors vides (0%). C'est une limite de l'hébergement, et non une erreur du site.

* **Un seul instantané du serveur** — un seul processus écrit la charge du processeur, la mémoire, le disque, le réseau et le temps de fonctionnement dans le fichier `storage/logs/monitor.json`. Le cockpit de la page d'accueil, « Surveillance » et la page de présentation ne font que lire ce fichier. L'instantané n'est pas mis à jour plus souvent que l'interrogation du panneau d'administration, soit une fois par intervalle « Blocs en direct du panneau », et cet intervalle n'est pas inférieur à 10 secondes. Une seule requête effectue la mesure, les autres reçoivent pendant ce temps les chiffres précédents. La mesure ne retarde donc pas les autres pages du panneau d'administration. Tant que personne n'ouvre le panneau d'administration, la tâche du planificateur « Server monitor sample » prend l'instantané une fois par minute. Si l'âge de l'instantané dépasse l'intervalle du panneau d'administration de plus d'une minute, la tâche se termine par une erreur, visible dans le « Planificateur ».
* **Cache des calculs** — l'analyse des journaux, la taille des dossiers, la taille de la base et celle de la file d'attente sont conservées une minute dans les fichiers de cache du site, dans `storage/cache/`. Ainsi, « Surveillance » ne les recalcule pas à chaque requête. Le cache ne dépend pas des extensions PHP et fonctionne de la même façon quel que soit le mode d'exécution de PHP, que ce soit FPM, CGI ou un module du serveur web.
