# Planificateur

La section **« Planificateur »** exécute les tâches de fond du site selon leur planification. Ce sont la distribution des e-mails, les envois groupés, la publication programmée des contenus, la vérification des sources externes, le plan du site, les sauvegardes, la vérification des fichiers et le nettoyage du cache. Vous pouvez aussi ajouter vos propres tâches — le planificateur appellera l'adresse indiquée selon sa planification.

> [!TIP]
> Le planificateur fonctionne de deux façons : lancé par le vrai Cron du serveur, ou en pseudo-cron, quand ce sont les visites qui lancent les tâches. Le vrai Cron est plus fiable ; le pseudo-cron sert si l'hébergement n'en a pas. Les détails se trouvent dans la partie 4.

---

## 1. Accueil (liste des tâches)

Le tableau de toutes les tâches, trié par priorité.

* **Titre** — le nom de la tâche. L'icône `(i)` devant le titre ouvre une info-bulle. Elle affiche la clé de la tâche, le type, l'état, la planification, la dernière exécution, la dernière exécution réussie et la prochaine exécution. Suivent le déclencheur (`cron`, `pseudo` ou `manual`), la durée en secondes, le nombre d'erreurs consécutives et le message de la dernière exécution.
* **Lancement** — le moment où la tâche sera prête à être lancée selon sa planification.
* **Priorité** — l'ordre dans lequel s'exécutent les tâches prêtes à être lancées au même moment : plus le nombre est petit, plus la tâche passe tôt.
* **Exécution** — dans l'en-tête, une icône d'horloge avec une flèche ; dans la ligne, l'icône du résultat de la dernière exécution, avec le mot dans l'info-bulle :
  * Cercle gris barré, `En attente` — la tâche n'a pas encore été lancée ou attend son heure.
  * Coche verte, `Oui` — la dernière exécution s'est terminée avec succès.
  * Croix rouge, `Non` — la dernière exécution s'est terminée par une erreur. Le texte de l'erreur figure dans l'info-bulle.
  * Horloge, `En cours` — la tâche s'exécute en ce moment même. Tant qu'elle n'est pas terminée, elle ne se lance pas une seconde fois.
  * Croix rouge, `Interrompu` — le processus s'est terminé sans libérer la tâche normalement (redémarrage de PHP-FPM, coupure de connexion, erreur fatale). La tâche **ne reste pas bloquée pour toujours**, car le verrou disparaît avec le processus. La prochaine exécution remet l'état en ordre d'elle-même. Le bouton **Débloquer** le fait tout de suite et refuse si la tâche s'exécute réellement.
  * Cercle gris barré, `Désactivé` — le gestionnaire de la tâche a refusé de travailler, car la fonction nécessaire est désactivée. C'est la réponse de la sauvegarde désactivée dans le formulaire de sa tâche, et celle de la vérification des fichiers tant que le champ « Tenir des statistiques de modifications de fichiers ? » est désactivé dans son formulaire. La vérification des mises à jour répond de même quand la vérification quotidienne est désactivée, ainsi que la tâche d'un module tant que ce module est désactivé.
* **Statut** — une icône dans l'en-tête et dans la ligne : une coche verte — la tâche est activée, un cercle gris barré — elle est désactivée.
* **Options** — le bouton à trois points déplie les actions :
  * **Modifier** — le formulaire de la tâche (partie 3).
  * **Lancer** — exécuter la tâche maintenant, sans attendre sa planification. L'élément n'existe que si la tâche autorise le lancement manuel. Une tâche désactivée se lance aussi. En cas de succès, le panneau d'administration répond « Les modifications ont été enregistrées avec succès. », sinon il affiche le message de la tâche. Les messages des tâches sont en anglais. Les plus fréquents :

    | Message | Signification |
    |---|---|
    | `Scheduler is disabled` | Le planificateur est désactivé par le paramètre `active` (partie 4) |
    | `Job is already running` | La tâche s'exécute déjà, attendez qu'elle se termine |
    | `Database backup is disabled in the form of this job` | Dans le formulaire de la tâche, « Sauvegarder automatiquement la base de données ? » est désactivé |
    | `File scan is disabled in the form of this job` | Dans le formulaire de la tâche, « Tenir des statistiques de modifications de fichiers ? » est désactivé |
    | `The daily update check is switched off` | Dans la section « Mises à jour », la vérification quotidienne est désactivée |
  * **Débloquer** — remettre en ordre une tâche dans l'état `Interrompu`. Le panneau d'administration répond « Verrou du planificateur supprimé. » Si la tâche s'exécute, il répond « En cours » et ne change rien. La réponse « Erreur : …/storage/logs/scheduler » signifie que le site n'a pas pu écrire l'état de la tâche. Donnez à PHP le droit d'écriture sur ce dossier et recommencez.
  * **Supprimer** — seulement pour les tâches personnalisées. Les tâches système ne peuvent pas être supprimées.

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Seules les tâches personnalisées ont une case à cocher. Il n'y a qu'une action — **Supprimer**.

> [!WARNING]
> Des avertissements orange peuvent figurer au-dessus du tableau : la sauvegarde automatique de la base de données ou la tenue du journal d'analyse des fichiers est désactivée. Tant qu'elles sont désactivées, les tâches `dbbackup` et `filescan` ne fonctionneront pas. Le lien de l'avertissement mène au formulaire de cette tâche, où le paramètre s'active (partie 3).

> [!NOTE]
> Le voyant de la page d'accueil du panneau d'administration affiche le signal « Planificateur » en jaune quand une tâche activée a plus d'une heure de retard. À côté figure « en retard : N » — le nombre de ces tâches.

---

## 2. Tâches système

Les tâches système sont intégrées au moteur et activées par défaut. Leur clé ne peut pas être modifiée — c'est par elle que le moteur trouve le gestionnaire. Une tâche système ne peut pas être supprimée, mais vous pouvez la désactiver et changer son titre, sa planification, sa priorité, sa durée maximale d'exécution et l'autorisation du lancement manuel.

| Tâche | Clé | Planification | Priorité |
|---|---|---|---|
| Newsletter | `newsletter` | toutes les 5 minutes | 1 |
| File scan | `filescan` | 03:00 | 2 |
| Sitemap | `sitemap` | 03:15 | 3 |
| Database backup | `dbbackup` | 03:30 | 4 |
| Cache cleanup | `cachegc` | 03:45 | 5 |
| Node publication | `nodepublish` | chaque minute | 6 |
| Node sync | `nodesync` | toutes les 5 minutes | 7 |
| Mail delivery | `maildrain` | toutes les 5 minutes | 8 |
| Server monitor sample | `monitor` | chaque minute | 9 |
| Self-check | `selfcheck` | toutes les heures, à la minute 20 | 10 |
| Update check | `updatecheck` | une fois par jour, à une heure propre au site | 11 |

* **Newsletter** — mène les campagnes d'envois groupés : transforme par lots l'audience en e-mails, surveille le lot d'essai et le taux d'échecs. Les e-mails eux-mêmes sont distribués par `maildrain`.
* **File scan** — le contrôle de l'intégrité et de la sécurité des fichiers. Elle ne fonctionne que si la tenue du journal est activée dans son formulaire. Ce formulaire contient aussi la liste d'exclusions et l'e-mail sur les modifications (partie 3). La vérification ignore toujours les dossiers `storage` et `node_modules`.
* **Sitemap** — construit le plan du site `public/sitemap.xml`. S'il y a plus de 50000 adresses, ce sont des fichiers `sitemap-N.xml` qui sont construits, avec `sitemap.xml` comme index. Elle ne fonctionne que si la génération automatique et la mise à jour du fichier du plan sont activées dans la section *« Plan du site »* (activées à l'installation). Le plan n'est pas construit plus souvent que l'intervalle entre les mises à jour, défini en heures au même endroit. Une exécution sautée laisse `En attente` dans la liste. Un lancement manuel depuis le panneau d'administration construit toujours le plan. Si aucun module ni aucun type de contenu n'est choisi pour le plan, la tâche répond `Désactivé` et ne touche pas au plan existant. Le plan ne contient que ce qui est ouvert à un invité. Les rubriques et les sujets fermés du forum et les contenus Node inaccessibles à un invité n'y figurent pas. Après chaque plan construit, la tâche écrit dans `public/robots.txt` la ligne `Sitemap:` avec l'adresse complète du plan.
* **Database backup** — la sauvegarde de la base de données. Elle ne fonctionne que si la sauvegarde automatique est activée dans son formulaire (partie 3). Les détails, les paramètres et la restauration se trouvent dans la partie 6.
* **Cache cleanup** — supprime de `storage/cache` le contenu analysé et les modèles compilés, mais seulement les fichiers qui n'ont pas été réécrits depuis plus d'un jour. Les entrées récentes restent. Au passage, la tâche supprime les entrées de connexion de plus de 90 jours. Si le nettoyage est désactivé, le dossier grossit sans limite. Le bouton « Vider » de la fenêtre « Cache » dans la section *« Configuration » → « Optimisation »* est une autre opération. Il supprime tout, quel que soit l'âge.
* **Node publication** — termine les publications programmées de Node : quand la date de publication d'un contenu est arrivée, elle attribue à l'auteur les points de publication. Le contenu devient visible aux visiteurs à sa date de lui-même, sans cette tâche ; la tâche ne s'occupe que de l'attribution, et les points ne sont pas attribués deux fois en cas de répétition. En une exécution, elle ne traite pas plus de publications que le nombre indiqué dans le champ **Éléments par exécution** (50 par défaut, 500 au maximum) ; les autres attendront l'exécution suivante.
* **Node sync** — vérifie les sources externes de Node dont l'heure de vérification est venue. En une exécution, elle n'interroge pas plus de sources que la valeur **Éléments par exécution** (10 par défaut, 50 au maximum).
* **Mail delivery** — traite la file d'attente commune des e-mails et transmet les e-mails au transport. Le site **n'envoie pas d'e-mails pendant une requête**. Tout e-mail passe d'abord par la file d'attente, qu'il s'agisse d'une inscription, d'une récupération de mot de passe, d'une notification ou d'un envoi groupé. Dans la même exécution, la tâche lit la boîte de retour, si son serveur POP3 est défini dans les paramètres de messagerie.
* **Self-check** — vérifie que seul le dossier `public/` est accessible depuis le réseau. À la racine du projet et dans les dossiers `storage/`, `config/`, `uploads/` et `admin/info/` se trouve un fichier de contrôle `check.txt` au contenu aléatoire. La tâche demande chacun d'eux à l'adresse du site et compare la réponse au fichier. Le code de réponse n'a pas d'importance — seul le contenu compte. Le résultat pour chaque emplacement est « fermé », « ouvert » ou « inconnu » si le site n'a pas répondu. Avec « ouvert » ou « inconnu », la tâche échoue, et la page d'accueil du panneau d'administration et la section *« Sécurité »* affichent un avertissement avec les adresses. Si le dernier résultat a plus d'un jour — par exemple parce que le planificateur s'est arrêté —, il est considéré comme absent, et le panneau d'administration avertit qu'il n'y a pas de résultat récent. La tâche recrée un fichier de contrôle disparu.
* **Update check** — une fois par jour, interroge slaed.net sur une nouvelle version ; ce qui est envoyé exactement et comment désactiver la vérification sont expliqués dans l'aide de la section *« Mises à jour »*. La minute de la journée est fixée par l'identifiant de l'installation : chaque site a donc la sienne, et les sites d'un même hébergement ne se présentent pas tous en même temps au maître des mises à jour. L'installateur l'écrit lui-même dans la planification. Un site copié à une autre adresse reçoit un nouvel identifiant et une nouvelle minute. Si la vérification quotidienne est désactivée dans les paramètres de la section, la tâche répond « Désactivé », et le bouton **Rechercher les mises à jour** de la page de la section continue de fonctionner.
* **Server monitor sample** — relève les indicateurs du serveur une fois par minute, pour que l'historique avance même sans panneau d'administration ouvert. C'est le même instantané que lisent le cockpit de l'accueil du panneau, « Surveillance » et le module « Présentation ». Si l'interrogation automatique du panneau d'administration a relevé les indicateurs avant que l'intervalle « Blocs en direct du panneau » ne soit écoulé, la tâche reprend son instantané. Si l'instantané a plus d'une minute de retard sur cet intervalle, la tâche se termine par une erreur, car les indicateurs ne se mettent plus à jour. Tant qu'il n'y a aucun instantané, « Présentation » n'affiche que ce qui est accessible à une page publique — sans le nombre de cœurs ni la durée de fonctionnement du serveur.

Un module peut ajouter ses propres tâches système à la liste. Tant que le module est désactivé, une telle tâche répond `Désactivé`.

> [!IMPORTANT]
> Si la tâche `maildrain` est désactivée ou ne se lance pas, **tout le courrier sortant du site s'arrête** et s'accumule dans la file d'attente. L'état de la file d'attente est visible dans la section *« Courrier » → onglet « File d'attente »* ; le transport, la vitesse et les nouvelles tentatives se règlent au même endroit, dans l'onglet *« Transport »*.

> [!IMPORTANT]
> Tant que le code installé est plus récent que la dernière marque des étapes de la base de données, le site est fermé et **le planificateur reste silencieux**. Le pseudo-cron et un appel de Cron reçoivent la réponse 503, et aucune tâche ne démarre. Le planificateur reprend vie de lui-même dès que les étapes de la base de données sont appliquées dans le mode léger du panneau d'administration — les détails se trouvent dans l'aide de la section *« Mises à jour »*.

> [!IMPORTANT]
> De même, le planificateur **reste silencieux pendant toute l'installation d'une mise à jour** depuis le panneau d'administration et pendant tout retour en arrière — tant que le fichier `storage/update/client/apply.lock` est présent. Le pseudo-cron et Cron reçoivent 503, le panneau d'administration lui-même est fermé pendant ce temps, et une exécution lancée en contournant les points d'entrée refuse d'elle-même. Dès que l'installation ou le retour en arrière se termine et que le fichier est retiré, le planificateur fonctionne comme d'habitude.

> [!NOTE]
> Les tâches nocturnes lourdes sont volontairement réparties dans le temps, pour qu'elles s'exécutent l'une après l'autre et non en même temps.

---

## 3. Ajout et modification

L'onglet **« Ajouter »** crée une tâche personnalisée ; l'élément **Modifier** du menu ouvre le même formulaire pour une tâche existante.

* **Clé de tâche** — un nom unique en lettres latines minuscules, par exemple `mycustomtask`, de 32 caractères au plus. Pour une tâche existante, le champ est verrouillé.
* **Titre** — le nom de la tâche dans le tableau, de 100 caractères au plus.
* **Type** — `Personnalisé` ou `Système` ; il est affiché, mais ne se choisit pas. Une nouvelle tâche est toujours personnalisée.
* **URL cible** — *seulement pour les tâches personnalisées.* Une adresse de 255 caractères au plus, que le planificateur demande par la méthode GET en attendant jusqu'à 15 secondes. Une adresse relative part de l'adresse d'accueil du site. Une réponse avec un code de 400 ou plus, comme l'absence de réponse, compte comme une erreur. La requête part avec l'agent `SLAED/<version> (Scheduler)`, et un site SLAED ne la compte pas.
* **Système** — *seulement pour les tâches système.* Le gestionnaire dans le moteur ; il ne peut pas être modifié.
* **Planification** — le format Cron : `minute heure jour mois jour_semaine`.
  * `0 2 * * *` — chaque jour à 02:00 ;
  * `*/5 * * * *` — toutes les 5 minutes ;
  * `0 3 * * 1` — le lundi à 03:00.

  Le champ accepte un nombre, `*`, une liste séparée par des virgules (`1,15`), un intervalle (`1-5`) et un pas (`*/5`). Les noms des mois et des jours de la semaine ne sont pas acceptés. Le jour de la semaine s'écrit avec un nombre de 0 à 7, le dimanche valant à la fois 0 et 7. Si le jour du mois et le jour de la semaine sont tous deux indiqués, la tâche se lance à l'un comme à l'autre. Le formulaire d'une nouvelle tâche contient `*/5 * * * *`.
* **Éléments par exécution** — *seulement pour `nodepublish` et `nodesync`.* Le nombre d'éléments que la tâche traite en une exécution ; le formulaire n'enregistrera pas une valeur hors de l'intervalle admis.
* **Sauvegarder automatiquement la base de données ?** et **Âge maximal de la sauvegarde, en jours** — *seulement pour `dbbackup`.* Le premier autorise la tâche à fonctionner. Le second définit à partir de quel âge la dernière sauvegarde allume en jaune le signal « Sauvegarde » du voyant de la page d'accueil du panneau d'administration (7 par défaut). Le signal est jaune aussi quand la sauvegarde automatique est désactivée, et rouge quand il n'existe aucune sauvegarde. Tant qu'une tâche activée n'a jamais été lancée, le signal affiche « attend sa première exécution » au lieu du rouge.
* **Tenir des statistiques de modifications de fichiers ?**, **Liste d'exclusions pour le contrôle de la structure des fichiers** et **Signaler la modification des fichiers par E-Mail ?** — *seulement pour `filescan`.* Le premier autorise la tâche à fonctionner. La liste contient un chemin relatif par ligne. Indiquez des dossiers (par exemple `.git/` ou `vendor/`) pour que la vérification ne perde pas de temps sur des dizaines de milliers de fichiers de dépendances. Le formulaire ajoute lui-même `/` à la fin de chaque chemin et rejette une ligne contenant `..`. Ces valeurs sont stockées dans `config/security.php`.
* **Priorité** — l'ordre parmi les tâches prêtes à être lancées au même moment. Plus le nombre est petit, plus la tâche passe tôt. Chaque tâche a **sa propre** priorité : le formulaire n'enregistrera donc pas une tâche avec un numéro déjà pris. Le formulaire d'une nouvelle tâche contient 100.
* **Durée max. d'exécution, sec.** — pour la plupart des tâches, c'est un repère et non une limite : le planificateur n'interrompt pas une tâche en cours, car PHP ne sait pas arrêter un autre processus. Une tâche qui dépasse le repère continue de s'exécuter et empêche de la relancer ; pendant ce temps, l'info-bulle du nom affiche le temps écoulé depuis le démarrage. Pour les deux tâches de courrier, la valeur s'applique :
  * pour `maildrain`, c'est la fenêtre de prise en charge. Un e-mail pris en charge par une exécution qui ne s'est pas terminée dans ce délai retourne dans la file d'attente pour l'exécution suivante. Lors d'un lancement en ligne de commande, c'est aussi la durée limite d'une exécution.
  * pour `newsletter` lancée en ligne de commande, c'est la durée limite d'une exécution.

  Pour une nouvelle tâche, le champ reçoit la valeur `lock_timeout` de `config/scheduler.php`.
* **Activer ?** — permet de désactiver la tâche sans la supprimer.
* **Autoriser le démarrage manuel** — afficher ou non l'élément **Lancer** dans le menu.

Les autres paramètres internes de la tâche ne s'affichent pas dans le formulaire. Par exemple, les tables à sauvegarder et le nombre de sauvegardes à conserver se définissent uniquement dans le fichier (partie 6).

Un formulaire qui ne peut pas enregistrer la tâche reste ouvert avec tout ce qui a été saisi et nomme la cause en haut :

| Message | Ce qu'il faut corriger |
|---|---|
| **« La clé de tâche ne prend que des lettres latines minuscules. »** | la clé contient un chiffre, une majuscule, une espace ou un autre signe |
| **« Une tâche avec la clé … existe déjà »** | dans l'onglet « Ajouter », la clé d'une tâche existante a été saisie ; cette tâche ne se modifie que par **Modifier** dans la liste |
| **« Le champ du titre/nom est vide ! »** | le titre est vide |
| **« L'URL cible de la tâche est vide ou n'est pas une adresse. »** | la tâche personnalisée n'a pas d'adresse, l'adresse contient une espace, ou l'adresse absolue n'a pas d'hôte ; une adresse relative commence par `/` |
| **« La planification n'est pas au format cron… »** | la planification n'a pas cinq champs, ou une valeur est hors de l'intervalle |
| **« Éléments par exécution : de 1 à … »** | la limite de `nodepublish` ou de `nodesync` est hors de l'intervalle |
| **« La priorité … est déjà prise par la tâche … »** | le numéro de priorité appartient à une autre tâche |

Après l'enregistrement, le panneau d'administration rouvre le formulaire de cette tâche et répond « Les modifications ont été enregistrées avec succès. » Si le fichier des paramètres n'a pas pu être écrit, il répond « Une erreur s'est produite lors de l'écriture du fichier ! » Vérifiez alors les droits sur `config/scheduler.php`, et pour les tâches `dbbackup` et `filescan`, également sur `config/security.php`. La réponse « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » signifie que l'écriture précédente des paramètres s'est interrompue. Tant qu'elle n'est pas restaurée, le formulaire ne s'enregistre pas.

Une tâche personnalisée supprimée part avec son fichier d'état dans `storage/logs/scheduler/` : une tâche ajoutée ensuite sous la même clé commence sans l'historique d'exécutions d'une autre tâche.

---

## 4. Comment le planificateur est lancé

**En un appel, le planificateur exécute toutes les tâches dont l'heure est venue**, une par une, dans l'ordre de priorité, et chacune une fois au plus. Une nouvelle tâche ne commence pas si l'appel a déjà épuisé sa réserve de temps. La réserve vaut 60 % de `max_execution_time` de PHP, mais pas moins de 10 secondes. Sans limite, elle vaut 120 secondes. L'appel suivant exécutera les tâches restantes. Une tâche qu'un autre processus exécute à ce moment est sautée, et l'appel continue dans la liste.

Un lancement manuel depuis le panneau d'administration et un appel avec le paramètre `job` n'exécutent que la tâche indiquée.

### Le vrai Cron

Le point de réception est `index.php?go=3&op=scheduler`. Il accepte **uniquement POST**, et la clé est transmise dans le corps de la requête : une clé dans l'adresse finirait dans l'historique du navigateur, dans les journaux du serveur et dans l'en-tête `Referer`.

Marche à suivre :

1. Ouvrez le fichier `config/scheduler.php` par FTP ou dans le gestionnaire de fichiers de l'hébergement. Inscrivez dans le paramètre `token` une longue chaîne aléatoire de lettres latines et de chiffres. C'est la clé, ne la montrez à personne.
2. Supprimez le fichier `config/local.php` ou enregistrez n'importe quels paramètres dans le panneau d'administration. Sinon, le site fonctionne avec les anciennes valeurs, et Cron recevra la réponse `denied`.
3. Ajoutez l'appel au Cron de l'hébergement. La commande :

```bash
curl -sS -X POST https://example.com/index.php?go=3\&op=scheduler \
     -d "trigger=cron" \
     -d "token=VOTRE_CLE"
```

La ligne pour crontab, chaque minute :

```
* * * * * curl -sS -X POST "https://example.com/index.php?go=3&op=scheduler" -d "trigger=cron" -d "token=VOTRE_CLE" >/dev/null 2>&1
```

Le paramètre `trigger` prend deux valeurs : `cron` (un appel externe avec une clé statique) et `pseudo` (un appel depuis une page du site avec une clé de session). Toute autre valeur, une clé absente ou vide et une requête par la méthode GET sont refusées avant tout travail. Le paramètre `job=cle_tache` n'exécute que cette tâche, et seulement si son heure est venue.

Le point de réception répond au format JSON. Le champ `status` indique comment l'appel s'est terminé :

| `status` | Ce qui s'est passé |
|---|---|
| `denied` | la requête est refusée, car ce n'est pas un POST, `trigger` est inconnu, la clé est vide ou fausse |
| `disabled` | le planificateur est désactivé par le paramètre `active` |
| `idle` | aucune tâche n'est prête à être lancée |
| `done` | les tâches sont exécutées, le champ `jobs` énumère chacune avec son résultat |

Un appel avec le paramètre `job` répond par le résultat d'une seule tâche : `success`, `failed`, `disabled`, `idle` ou `locked` si un autre processus exécute déjà cette tâche. Pendant l'installation d'une mise à jour, la tâche ne se lance pas, et son résultat vaut `paused`.

Un appel de Cron n'apparaît ni dans les statistiques, ni dans « Observation », car le point de réception répond avant que le site ne compte la visite. Son travail se voit dans l'info-bulle de la tâche, qui affiche la dernière exécution et le déclencheur `cron`.

> [!IMPORTANT]
> Un appel par lien (GET) avec la clé dans l'adresse ne fonctionne pas : la clé doit arriver par la méthode POST. La crontab doit contenir la ligne exactement sous la forme donnée.

### Pseudo-cron

Si le pseudo-cron est activé, une page publique du site envoie, après son chargement, une requête POST de fond depuis le navigateur du visiteur vers le même point de réception, avec la clé de session. Une telle requête part au plus une fois toutes les `trigger_cooldown` secondes, et seulement quand une tâche est prête à être lancée. Les pages du panneau d'administration ne lancent pas le pseudo-cron.

Le pseudo-cron se désactive de lui-même tant que le vrai Cron fonctionne. Si un appel avec `trigger=cron` a exécuté une tâche il y a au plus `cron_timeout` secondes, les pages n'envoient rien. Si Cron cesse d'arriver, les tâches seront de nouveau lancées par les visites au bout de `cron_timeout` secondes. Un lancement manuel depuis le panneau d'administration et un lancement par une visite n'influent pas sur ce décompte.

> [!NOTE]
> Le pseudo-cron dépend des visiteurs : pas de visites, pas d'exécutions, et les tâches nocturnes s'exécuteront à la première visite après leur heure.

### Paramètres généraux

Ils se définissent dans le fichier `config/scheduler.php`, au niveau supérieur de la section `scheduler` :

| Paramètre | Par défaut | Signification |
|---|---|---|
| `active` | `1` | `0` désactive entièrement le planificateur : ni Cron, ni le pseudo-cron, ni le lancement manuel n'exécuteront rien |
| `pseudo` | `1` | `1` autorise le pseudo-cron, `0` — lancement uniquement par Cron et à la main |
| `token` | vide | la clé de l'appel par Cron ; tant qu'elle est vide, les appels avec `trigger=cron` sont refusés |
| `cron_timeout` | `600` | combien de secondes le pseudo-cron reste silencieux après le dernier appel par Cron ; au moins 60 |
| `trigger_cooldown` | `60` | les pages du site lancent le pseudo-cron au plus une fois par ce nombre de secondes ; au moins 15 |
| `lock_timeout` | `1800` | la valeur du champ **Durée max. d'exécution** pour une nouvelle tâche |

Le site lit ces paramètres dans le fichier assemblé `config/local.php`. Après une modification manuelle de `config/scheduler.php`, supprimez `config/local.php` ou enregistrez n'importe quels paramètres dans le panneau d'administration, sinon le planificateur fonctionne avec les anciennes valeurs.

---

## 5. Exigence envers le serveur pour les sauvegardes

Les dumps de la base de données se trouvent dans `storage/backup`. Ce répertoire se trouve au niveau du projet, hors de la racine des documents `public/` : le serveur web ne le sert donc dans aucune de ses configurations.

> [!WARNING]
> La racine des documents du serveur doit pointer vers `public/`. Si l'hébergement ne permet pas de la changer et que tout le projet sert de racine, c'est le `.htaccess` du niveau du projet qui redirige les requêtes vers `public/`. Cela ne fonctionne que sur Apache et LiteSpeed avec `mod_rewrite`. Sans ce module, le même fichier refuse tout.

---

## 6. Sauvegarde de la base de données

La tâche `dbbackup` exporte les **tables choisies** de la base de données dans un seul fichier vérifié. La formulation est voulue : ce n'est pas une copie de toute la base. Les vues, les déclencheurs, les événements et les procédures stockées ne sont pas sauvegardés : c'est donc exactement l'ensemble de tables déclaré qui sera restauré, et rien de plus.

### Ce qui se passe en une exécution

1. Les paramètres, la disponibilité de l'outil de compression, le répertoire `storage/backup` et les droits de l'utilisateur de la base de données sont vérifiés. Tout ce qui peut échouer est vérifié **avant** que n'apparaisse le premier octet de la sortie.
2. Les données sont lues dans une seule transaction cohérente : le dump reflète donc la base à un seul instant, et non « au fil de la lecture ».
3. Le fichier est écrit dans un sous-répertoire temporaire et synchronisé sur le disque, puis sa somme de contrôle est calculée.
4. L'archive est décompressée à nouveau et comparée à la somme d'origine — on vérifie donc non pas « l'archive est créée », mais « l'archive se décompresse en la même chose ».
5. Le fichier prêt est publié dans `storage/backup` de telle sorte qu'un fichier existant n'est **jamais** remplacé.
6. La durée de conservation est appliquée, et le sous-répertoire temporaire est supprimé.

Si une défaillance survient avant la publication, aucun fichier n'apparaît, et la tâche signale une erreur. Si une défaillance survient après la publication (par exemple, une ancienne archive n'a pas pu être supprimée), la sauvegarde prête reste en place, et la cause figure dans le message de la tâche. Une sauvegarde vérifiée n'est pas jetée à cause d'un nettoyage raté.

### Nom du fichier

```
<base>_<AAAA-MM-JJ_HH-MM-SS>_<8 caractères>.sql.zip
```

Les 8 caractères aléatoires protègent contre la devinette du nom, mais ne sont pas une garantie : la garantie vient du mode de publication lui-même. L'extension `.sql` est toujours présente, et `.zip`, `.gz` ou `.bz2` s'y ajoute si la compression est activée.

### Paramètres de la tâche

Les paramètres de la sauvegarde se définissent uniquement dans le fichier `config/scheduler.php`, dans la section `jobs → dbbackup → settings`. Comme pour les paramètres généraux, après une modification manuelle, supprimez `config/local.php` ou enregistrez n'importe quels paramètres dans le panneau d'administration.

| Paramètre | Par défaut | Signification |
|---|---|---|
| `include` | `*` | les tables à inclure ; des motifs séparés par des virgules, `*` — une suite quelconque, `?` — un seul caractère |
| `exclude` | `ipb_*` | les tables à exclure ; l'exclusion l'emporte toujours sur l'inclusion |
| `schemaonly` | `MRG_MyISAM,MERGE,HEAP,MEMORY` | les moteurs de stockage dont seule la structure est sauvegardée, sans les lignes |
| `compress` | `auto` | `auto`, `zip`, `gz`, `bz2` ou `none`. La valeur `auto` prend le premier disponible sur le serveur, dans l'ordre `zip`, `gz`, `bz2`. Sans eux, le fichier reste non compressé |
| `keep` | `0` | le nombre de dernières sauvegardes à conserver ; `0` — les conserver toutes |
| `allow_incomplete` | `0` | autoriser ou non une sauvegarde incomplète (voir plus bas) |

> [!IMPORTANT]
> Par défaut, `keep = 0` : les sauvegardes **ne sont jamais supprimées**, et le répertoire grossit chaque nuit. Mettez par exemple `7` pour ne garder que les sept dernières. La durée de conservation compte toutes les sauvegardes du répertoire, quel que soit le schéma de nommage du fichier.

Les motifs sont comparés au nom complet de la table. Un motif admet les lettres latines, les chiffres et les signes `_`, `$`, `-`, `*`, `?`. Le signe `^` au début d'un motif (`^ipb_*`) n'est pas admis et est refusé avec un message explicite — pour exclure des tables, utilisez `exclude`.

### Quand la tâche refuse volontairement de travailler

Une sauvegarde qui a perdu en silence une partie de la base est pire que pas de sauvegarde du tout : la tâche s'arrête donc au lieu de « faire ce qu'elle peut » :

* Une vue correspond aux motifs, une table choisie porte un déclencheur, ou la base contient un événement, une procédure ou une fonction — cette tâche ne les sauvegarde pas. Une telle sauvegarde peut être autorisée par le paramètre `allow_incomplete = 1`. L'exécution se terminera alors avec succès, mais le résultat sera marqué comme incomplet, et les objets omis seront énumérés par leur nom.
* Une clé étrangère renvoie à une table hors de l'ensemble choisi — une telle sauvegarde ne peut pas être restaurée dans une base en service.
* Une table utilise un moteur de stockage pour lequel un instantané cohérent est impossible, c'est-à-dire tout moteur autre qu'InnoDB, et ce moteur n'est pas indiqué dans `schemaonly`.
* Aucune table ne correspond aux motifs `include` et `exclude`.
* Les paramètres de la tâche contiennent un paramètre inconnu ou une valeur non admise.
* Le répertoire `storage/backup` ne peut pas être créé, on ne peut pas y écrire, ou son système de fichiers ne prend pas en charge les liens physiques.
* L'utilisateur de la base de données n'a pas assez de droits pour **prouver** l'absence d'objets (voir plus bas).
* Le schéma des tables a changé pendant l'export même.
* La compression demandée n'existe pas sur le serveur.

### Droits de l'utilisateur de la base de données

Une liste de déclencheurs vide côté serveur signifie deux choses différentes : « il n'y a pas de déclencheurs » et « cet utilisateur ne les voit pas ». La liste elle-même ne permet pas de les distinguer : la tâche vérifie donc d'abord les droits et refuse de travailler si elle n'était pas en mesure de voir les objets.

| Ce qu'il faut voir | L'un de ces droits suffit |
|---|---|
| tables, colonnes, index, vues | `SELECT` sur tout le serveur ou sur la base |
| déclencheurs | `TRIGGER` sur tout le serveur ou sur la base |
| événements | `EVENT` sur tout le serveur ou sur la base |
| procédures et fonctions | `SELECT` sur tout le serveur ; ou `SHOW_ROUTINE` (MySQL 8.0.20+) ; ou `CREATE ROUTINE`, `ALTER ROUTINE` ou `EXECUTE` |

Attention : un simple `SELECT` sur la base **ne suffit pas** pour les déclencheurs, les événements et les procédures — le serveur renverra en silence une liste vide. MySQL 8.0 et plus récent et MariaDB 10.4 et plus récent sont pris en charge ; sur des versions plus anciennes, la tâche le signalera et ne cherchera pas à deviner.

Si les droits sont accordés par un rôle, celui-ci doit être actif dans la session de connexion — les droits d'un rôle inactif ne comptent pas.

### Comment restaurer une sauvegarde

Décompressez l'archive et appliquez le fichier avec un client ordinaire :

```bash
unzip slaed_2026-08-03_13-41-10_a4312a12.sql.zip
mysql -u UTILISATEUR -p NOM_BASE < dump.sql
```

Mieux vaut restaurer dans une base **vide** : le fichier contient `DROP TABLE` avant chaque table et écrasera les tables du même nom. Le dump désactive lui-même la vérification des clés étrangères pendant le chargement et remet les paramètres de la session dans leur état d'origine : l'ordre des tables n'a donc pas d'importance.

> [!TIP]
> Une sauvegarde n'est réputée utilisable que si elle a été restaurée au moins une fois. Une exécution réussie de la tâche confirme l'intégrité du fichier et la concordance des sommes de contrôle, mais ne vérifie pas la restauration sur votre serveur — faites-la une fois à la main dans une base séparée.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut.

| Champ | De | À |
| --- | --- | --- |
| Priorité | 1 | 999 |
| Durée max. d'exécution, sec. | 60 | 86400 |
| Âge maximal de la sauvegarde, en jours | 1 | 3650 |
