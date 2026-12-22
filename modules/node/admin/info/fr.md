# Contenus

La section **« Contenus »** gère toutes les sections de contenu du site avec un seul noyau. Ce sont les nouvelles, les pages, les questions et réponses, les fichiers, la médiathèque, les liens, la documentation, le service d'assistance et toutes les autres sections que vous créez vous-même. Chacune de ces sections est un **type**. Un type reçoit sa propre adresse publique `index.php?name=<nom du type>`, ses catégories, ses champs supplémentaires, ses règles de téléversement et d'évaluation, son propre aspect sur le site.

> [!TIP]
> Le plus simple est de commencer une nouvelle section à partir d'un profil livré : il réunit déjà le mode d'affichage, les fonctions, les rôles des ressources et les champs adaptés à la tâche. Les seize profils sont énumérés dans la partie 5.

---

## 1. Notions de base

* **Type** — une section du site et ses règles : ce que l'on peut faire avec les contenus, l'aspect de la liste, qui peut envoyer des contenus, quels fichiers se joignent. Un type s'active et se désactive en entier.
* **Contenu**, ou « Publication » à l'écran — une entrée d'un type : une nouvelle, une page, un fichier, une question, une demande au support.
* **Ressource** — un fichier ou un lien externe joint à un contenu selon un **rôle** : couverture, galerie, fichier à télécharger, source pour le lecteur. Les rôles se définissent dans les paramètres du type.
* **Extension** — un comportement supplémentaire du type : `support` fait du type un service d'assistance, `sync` récupère le texte des contenus depuis une source externe, `event` transforme le type en agenda d'événements.
* **Profil** — une définition de type toute prête, issue de la livraison, à partir de laquelle il est commode de commencer un nouveau type (partie 5).

---

## 2. Accueil (liste des contenus)

La liste affiche les contenus des types que vous modérez. Au-dessus du tableau, deux filtres. **« Type »** sélectionne un type ou « Tous », **« Statut »** sélectionne l'état, « Publiée » par défaut. Les colonnes du tableau sont « № », « Titre », « Type », « Date », « Posté par », « Statut » et « Options ». La colonne « Date » contient la date de publication. Quand rien n'est en attente de vérification, la liste indique que la file d'attente est vide.

### États d'un contenu

| État | Ce qu'il signifie |
|---|---|
| **Brouillon** | enregistré, mais envoyé nulle part ; visible seulement par les modérateurs |
| **En attente de vérification** | envoyé, il attend la décision d'un modérateur |
| **Publiée** | visible par les visiteurs, mais seulement à partir de la date de publication et jusqu'à la date de fin, si elle est définie |
| **Désactivée** | retiré de la publication et conservé |
| **Dans la corbeille** | retiré de toutes les pages du site ; les liaisons et les fichiers sont conservés |

Passages admis :

| De | Vers |
|---|---|
| Brouillon | En attente de vérification, Publiée, Dans la corbeille |
| En attente de vérification | Brouillon, Publiée, Dans la corbeille |
| Publiée | En attente de vérification, Désactivée, Dans la corbeille |
| Désactivée | En attente de vérification, Publiée, Dans la corbeille |
| Dans la corbeille | Désactivée |

> [!IMPORTANT]
> Pour faire passer un contenu à « En attente de vérification » ou à « Publiée », ses champs obligatoires doivent être remplis et le nombre minimal de ressources de chaque rôle doit être joint. Un brouillon et un contenu désactivé peuvent rester incomplets. Un contenu dont la date de fin est déjà passée ne passe pas non plus à ces deux états. En cas de refus, le panneau d'administration indique que le contenu n'a pas été enregistré et demande de vérifier les champs. La clé du champ ou du rôle à l'origine du refus figure entre parenthèses.

> [!NOTE]
> De la corbeille, un contenu revient toujours **désactivé** : rien n'est republié de soi-même. Le modérateur qui a approuvé le contenu d'un autre (le passage « En attente de vérification » → « Publiée ») reçoit des points de modération.

### Menu des actions

Le menu de la ligne contient « Affichage détaillé » (le contenu sur le site), « Édition complète » (le formulaire de modification), les passages vers les états admis et « Supprimer ». Les passages portent le nom d'une action — « Aux brouillons », « À vérifier », « Publier », « Désactiver », « À la corbeille ». Après un passage, le panneau d'administration écrit « L'état a été modifié. » et ramène à la liste. « Supprimer » **supprime définitivement**.

> [!CAUTION]
> **La suppression définitive est irréversible.** Le contenu est supprimé avec ses commentaires et ses signets « Favoris » ; les points pour la publication du contenu et pour les commentaires qui s'y rapportent sont retirés. Les fichiers de ses ressources sont supprimés du disque avec lui. Si le contenu peut encore servir, envoyez-le à la corbeille.

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. L'action est **Supprimer**, la même suppression définitive. Le serveur prend la version de chaque contenu au moment de la suppression : une modification faite après l'ouverture de la liste ne l'arrête donc pas. Le passage vers un autre état reste dans le menu de la ligne.

**Toutes les pages.** Quand toute la page est sélectionnée et qu'il y a plus d'une page, le tableau propose au-dessus **« Sélectionner les N »**, c'est-à-dire toutes les lignes du type et de l'état choisis. L'action choisie part alors vers le serveur au bout des mêmes 10 secondes, par lots de 100 lignes. Une ligne au-dessus du tableau affiche « X traités sur N ». Le bouton « Pause » arrête et reprend le travail, et « Effacer la sélection » ramène la sélection à la page. Les lignes apparues après l'affichage de la liste ne sont pas touchées. Un onglet fermé arrête le travail, et ce qui a déjà été traité le reste.

> [!NOTE]
> Le changement d'état vérifie la version de l'entrée. Si un autre modérateur a modifié le contenu entre-temps, l'état ne change pas. Ouvrez l'entrée actuelle et recommencez.

Quand le filtre « Type » désigne un type avec service d'assistance, c'est la file d'attente des demandes qui s'ouvre à la place de cette liste (partie 6).

---

## 3. Ajout et modification d'un contenu

L'onglet **« Ajouter »** ouvre tout de suite le formulaire du premier des types que vous modérez. Un autre type se choisit dans le sélecteur **« Type »** de l'en-tête de la section : le formulaire se reconstruit pour lui, et la saisie non enregistrée n'est pas reportée lors du changement de type. Les types avec service d'assistance n'apparaissent pas dans le sélecteur.

Pour un nouveau contenu, le choix de l'état « Brouillon », « En attente de vérification » ou « Publiée » se trouve à côté du bouton « Enregistrer ». « Brouillon » est choisi par défaut. Après la création, le panneau d'administration écrit « La publication a été créée. » et ouvre le formulaire de modification de ce contenu. L'enregistrement d'une modification ne change pas l'état. L'état se change dans le menu de la ligne de la liste (partie 2).

Les champs du formulaire dépendent des fonctions du type (partie 4) :

* **Titre** — obligatoire, jusqu'à 100 caractères.
* **Catégories** — un seul arbre de cases à cocher. Le contenu entre dans toutes les catégories cochées. Une ligne cochée porte la pastille « Principale » ou « Supplémentaire ». Un clic sur « Supplémentaire » fait de la catégorie la catégorie principale. Si aucune catégorie principale n'a été choisie, la première cochée le devient. La catégorie principale détermine la langue du contenu et le droit de le voir.
* **Introduction** et **texte** — dans l'éditeur actif du site.
* **Champs supplémentaires** du type — par exemple la version et le site pour les fichiers, l'année, le réalisateur, la durée pour la médiathèque.
* **Publications liées** — les numéros de contenus du même type, séparés par une virgule. Dans le formulaire du site, seuls les modérateurs du type voient ce champ.
* **Publication parente** — le numéro du contenu sous lequel celui-ci se place dans l'arbre des documents.
* **Ressources** — une ligne pour chaque rôle du type : le bouton du gestionnaire de fichiers et le titre de la ressource. Le rôle de téléchargement est libellé « Fichiers ». Si le rôle accepte plusieurs ressources, une icône verte « + » placée devant le libellé ajoute une ligne de plus. Le gestionnaire de fichiers affiche les formats et les tailles admis.
* **Le fichier part avec sa ligne.** Le site supprime le fichier du disque quand un autre fichier est enregistré dans la ligne de la ressource, quand la ligne est vidée et quand le contenu est supprimé définitivement. Si l'enregistrement est refusé, le fichier envoyé avec cet envoi est aussi supprimé, et il faut le choisir de nouveau. Le fichier reste tant qu'une autre ressource, un texte ou un commentaire de ce type l'affiche. Un fichier dont le nom n'a pas été donné par le site reste toujours. On le retire dans la section « Gestionnaire de fichiers ».
* **Commentaires** — « Désactiver », « Avec le contrôle du modérateur » ou « Sans contrôle du modérateur ».
* **Sondages** — le numéro d'un sondage activé, ou vide.
* **Page d'accueil** et **épinglage** — des cases pour l'affichage du contenu.
* **Date de publication** et **date de fin**. Une date de publication vide signifie « au moment de la publication ». Seul un type avec la fonction « Publication programmée et expiration » accepte une date de publication future, et lui seul a une date de fin dans le formulaire. La date de fin doit être postérieure à la date de publication.
* **Adresse** — apparaît quand le contenu a déjà une adresse sur le site, et définit sa partie après le nom du type : `/files/adaptivnyi-shablon-pure`. Jusqu'à la première publication, l'adresse suit le titre ; ensuite, elle ne change que par ce champ ; l'ancienne adresse répond pour toujours par une redirection 301 vers la nouvelle. Le texte d'aide sous le champ affiche le chemin complet. Les contenus d'un type avec service d'assistance n'ont pas d'adresse : ils s'ouvrent par leur numéro et ne sont pas indexés.

### Publication programmée

Un contenu publié avec une date future apparaîtra sur le site de lui-même, quand la date arrivera. Si l'on déplace la date ou si l'on retire le contenu de la publication, l'attribution des points est reportée ou annulée. Une nouvelle modification d'un contenu déjà publié n'ajoute pas de points.

> [!NOTE]
> Les points de l'auteur pour une publication programmée sont attribués par la tâche de fond `nodepublish` du planificateur : chaque minute, elle trouve les publications arrivées à échéance. Si le planificateur ne démarre pas, le contenu apparaîtra quand même à temps, mais les points n'arriveront qu'avec la première exécution de la tâche.

### Fichiers et pièces jointes

Un fichier inséré dans le texte par l'éditeur entre dans le texte avec la balise `[attach=…]`, qui porte le nom du fichier, l'alignement et la légende ; l'éditeur la place lui-même. Pour une image, la fenêtre d'insertion propose une taille : **« Miniature »** — une vignette avec un lien vers le fichier complet, **« Taille réelle »** — l'image elle-même dans le texte (la balise reçoit `size=full`).

> [!NOTE]
> Le répertoire `uploads/node/<type>` se trouve en dehors de la racine des documents et ne fait pas partie de la liste des dossiers ouverts : ses fichiers n'ont donc pas d'adresse directe. Un contenu publié sert le fichier par une adresse vérifiée. Seul celui qui a accès au contenu lui-même obtient le fichier.

### Modification rapide sur le site

Sur la page d'un contenu, le menu des actions contient les éléments **« Modification rapide : Introduction »** et **« Modification rapide : Texte »**. Le texte se transforme en éditeur directement sur place. « Enregistrer » (ou Ctrl+Entrée) l'écrit et affiche le résultat. « Retour » (ou Échap) rétablit l'affichage précédent sans question, mais les modifications non enregistrées sont d'abord confirmées.

* Le **modérateur du type** voit ces éléments avant celui de la modification complète et modifie le contenu dans n'importe quel état.
* L'**auteur** qui a un compte modifie son contenu publié sur sa page, tant que la limite de « Configuration » (partie 7), comptée à partir de la création, n'est pas écoulée. La valeur 0 de cette limite ferme la modification rapide aux auteurs. Un contenu écrit par un invité n'est pas modifiable par son auteur.
* La modification par l'auteur d'un contenu **publié** le renvoie **à la vérification** si la modération est activée dans le type et que le groupe de l'auteur ne fait pas partie de « Publient sans vérification » (partie 4). L'auteur voit le texte enregistré et un message sur l'envoi en modération, et jusqu'à l'approbation, le contenu ne s'affiche pas sur le site. Une nouvelle approbation n'ajoute ni ne retire de points de publication, et le modérateur ne reçoit pas de points pour elle.
* La modification rapide ne change que l'introduction ou le texte : les catégories, les champs, les ressources et le sondage restent tels quels. Le titre ne se modifie que dans le formulaire complet.
* Les types qui ont leur propre extension (par exemple le service d'assistance) n'ont pas de modification rapide.

> [!NOTE]
> Si le texte a été modifié entre-temps, l'enregistrement n'écrit rien et demande s'il faut remplacer le nouveau texte par le vôtre. Un refus, quelle qu'en soit la raison, s'affiche dans un message contextuel, et l'éditeur et le texte saisi restent en place. Un nouvel enregistrement du même texte ne change rien.

### Modification simultanée

Si l'enregistrement s'est heurté à une modification faite par un autre modérateur, le formulaire n'écrit pas vos données et indique quelles parties diffèrent :

* **Ouvrir la version actuelle** — un lien au-dessus du formulaire, il charge l'entrée enregistrée ;
* **Continuer avec mes données** — un élément de la liste à côté du bouton « OK ». Il reporte vos valeurs sur la version actuelle sans les écrire, et l'enregistrement suivant les écrira.

### Signalements de ressources

Si les signalements sont activés pour un rôle, les visiteurs peuvent signaler qu'un fichier ou un lien ne fonctionne pas. Un visiteur n'envoie pas plus d'un signalement par minute. Tant qu'un signalement sur une ressource est ouvert, un nouveau ne change rien. Les signalements ouverts sont visibles au-dessus du formulaire de modification du contenu, dans le bloc « Signalements de ressources ». Le menu de la ligne propose deux décisions :

* **Utile** — le signalement est accepté, et son auteur reçoit des points ;
* **Rejeter** — le signalement est clos sans attribution de points.

Après la décision, le panneau d'administration écrit « Le signalement a été traité. » et ramène à la liste des contenus. Pour une décision sur un signalement envoyé par quelqu'un d'autre, le modérateur reçoit des points de modération.

---

## 4. Types

Les onglets **« Types »**, **« Nouveau type »**, **« Import »** et **« Configuration »** sont visibles pour l'administrateur avec un accès complet et pour l'administrateur qui a le droit « Types de Node et leurs réglages ».

L'onglet **« Types »** affiche un tableau avec les colonnes « № », « Adresse », « Titre », « Vue », « Version », « Statut » et « Options ». La colonne « Adresse » contient le nom du type, la colonne « Vue » son mode d'affichage, par exemple `article`. Le voyant de la colonne « Statut » active et désactive le type. Le menu de la ligne contient « Édition complète », « Voir sur le site » pour un type activé et « Catégories » pour un type qui a des catégories. Viennent ensuite « Champs supplémentaires », « Cloner », « Exporter », « Activer » ou « Désactiver » et « Supprimer ».

### Vie d'un type

* Un **nouveau type** est créé **désactivé** : vérifiez ses paramètres et activez-le. On peut le commencer d'une page blanche ou d'un profil livré.
* **Nom** — l'adresse de la section, en lettres latines minuscules et chiffres, jusqu'à 20 caractères, en commençant par une lettre. Le panneau d'administration n'accepte ni le nom d'un module du site, ni celui d'un dossier système, ni un nom déjà pris.
* L'**activation** vérifie le répertoire de téléversement du type `uploads/node/<type>` : il doit être accessible en écriture pour PHP et fermé à l'accès direct depuis le navigateur. C'est le site lui-même qui le ferme : le répertoire se trouve en dehors de la racine des documents `public/`, et une requête vers lui par son adresse est rejetée. Avant l'activation, le site le vérifie lui-même : il demande à sa propre adresse le fichier de contrôle `uploads/check.txt`. Le type ne s'active que si le serveur n'a pas renvoyé le fichier. Si le fichier a été renvoyé ou si le site n'a pas répondu, le type reste désactivé, et le panneau d'administration écrit « Le type … n'a pas été activé : le serveur web ne refuse pas l'accès direct à son répertoire de fichiers ou le répertoire n'est pas accessible en écriture. »
* Le **clonage**, l'**export** et l'**import** transfèrent la définition du type par un fichier `node-<nom>.json`, sans contenus ni fichiers. « Cloner » demande un « Nouveau nom » et crée une copie désactivée du type. L'import accepte un fichier `.json` de 1 Mo au plus et crée toujours un nouveau type désactivé. Un champ « Nouveau nom » rempli remplace le nom du fichier.
* La **suppression** n'est possible que pour un type sans contenus, sans catégories et sans fichiers téléversés. Avec le type disparaît son répertoire vide `uploads/node/<type>`, et le droit `node-<type>` est retiré à tous les administrateurs. Si des fichiers se trouvent dans le répertoire, le panneau d'administration le signale et ne supprime rien. Supprimez ou déplacez les fichiers dans la section « Gestionnaire de fichiers » et recommencez.
* **Entrées des sections supprimées** — les commentaires et les « Favoris » restés de sections qui n'existent plus. Ils s'affichent dans un bloc à part de l'onglet « Types », avec un bouton de suppression ; on ne peut pas créer un type du même nom tant que ces entrées ne sont pas supprimées.

> [!IMPORTANT]
> **Le nom du type ne change pas après la création** — c'est l'adresse de la section sur le site. Choisissez-le avant la création.

> [!WARNING]
> Si la racine des documents du serveur pointe vers le projet entier et que le serveur sert lui-même les fichiers de `uploads/`, le type ne s'activera pas. Faites pointer la racine vers `public/` ; sur nginx, chaque adresse `/uploads/` doit aboutir dans `index.php` (`location ^~ /uploads/`).

Les champs supplémentaires, les règles de téléversement et d'évaluation d'un type se modifient sur les écrans communs **« Champs supplémentaires »**, **« Gestionnaire de fichiers »** et **« Évaluations »**.

### Paramètres du type

Le formulaire du type est divisé en onglets : **« Général »**, **« Liste »**, **« Fonctions »**, **« Soumission »**, **« Ressources »** et **« Intégrations »**. Les onglets basculent sans rechargement, et le bouton **« Enregistrer »** enregistre tous les onglets d'un coup. Un point près du nom d'un onglet marque des modifications non enregistrées, et un champ en erreur ouvre son onglet. L'activation et la désactivation se définissent par l'interrupteur **« Oui / Non »**.

> [!NOTE]
> Si les paramètres n'ont pas passé la vérification, le panneau d'administration indique que le type a refusé la modification et que rien n'a été écrit. Entre parenthèses après le message figure la clé du paramètre refusé, par exemple `list.limit` pour le champ « Publications par page ».

Si un autre administrateur a enregistré le type entre-temps, le formulaire n'écrit rien et nomme les parties qui diffèrent. La suite offre les deux mêmes voies que le formulaire d'un contenu (partie 3, « Modification simultanée »).

Un nouveau type peut commencer par un profil livré : le sélecteur **« Profil »** de l'en-tête de la section recharge le formulaire avec les valeurs du profil, et l'élément « Aucun » donne une page blanche.

**Général.** « Nom (adresse de la section) », « Titre » jusqu'à 100 caractères, « Description » jusqu'à 1000 caractères, **« Extension »** (`event`, `support`, `sync` ou vide) et « Tri », c'est-à-dire l'ordre du type dans les listes. « Extension » ne se change que pour un type désactivé sans contenus.

**Liste.**

* **Tris autorisés** — les ordres que le visiteur peut choisir. Ce sont les cases « Nouvelles », « Mises à jour », « Titre », « Populaires » et « Meilleures ». Au moins une doit être cochée.
* **Tri par défaut** et **sens du tri**. Le tri par défaut doit faire partie des tris autorisés.
* **Publications par page** — pas plus que la limite de « Configuration » (partie 7).
* **Index alphabétique** — un filtre par la première lettre du titre.
* **Afficher dans la liste** — les cases « Catégorie », « Posté par » (l'auteur), « Date » et « Lu » (le nombre de vues).
* **Affichages autorisés de la liste** — les vues sous lesquelles le visiteur peut regarder la liste : « Cartes », « Compact », « Liste », « Accordéon », « Tuiles », « Volet latéral ». Si plus d'une vue est autorisée, un interrupteur apparaît dans l'en-tête de la liste sur le site. Le site retient le choix du visiteur pendant un an.
* **Affichage par défaut** — la vue que la liste reçoit avant le choix du visiteur. Elle fait toujours partie des vues autorisées.

**Mode d'affichage** — un ensemble de modèles du thème pour la liste et la page du contenu :

| Mode | À quoi il ressemble |
|---|---|
| `default`, `article` | une liste d'articles ordinaire |
| `docs` | une table des matières : le titre, la catégorie et une ligne d'introduction ; une page sans auteur ni vues |
| `faq` | des questions dépliables avec la réponse et le lien « En savoir plus » |
| `files` | des cartes avec un bouton de téléchargement, la taille et le nombre de téléchargements ; sur la page, les fichiers figurent au-dessus du texte |
| `media` | des tuiles avec une couverture ; sur la page, le lecteur et la galerie, puis les champs et le texte |
| `support` | seulement pour l'extension `support` : l'état et la priorité de la demande, le formulaire de clôture et de réouverture |
| `event` | seulement pour l'extension `event` : la date de l'événement en grand, comme une feuille de calendrier, l'heure, la fin et le lieu |

La couverture d'une carte est la première image du rôle `poster`, et s'il n'y en a pas, la première image d'un rôle à l'affichage `image` ou `gallery`. La même couverture part vers les réseaux sociaux comme image de la page.

**Blocs latéraux** et **Blocs centraux** — deux listes sous le mode. Elles définissent quelles colonnes de blocs s'affichent sur les pages du type, c'est-à-dire dans la liste, dans une catégorie et sur la page d'un contenu. Les blocs latéraux prennent les valeurs « Gauche et droite », « Gauche seulement », « Droite seulement » ou « Désactivés ». Les blocs centraux prennent les valeurs « Haut et bas », « Haut seulement », « Bas seulement » ou « Désactivés ». Chaque type a ses propres colonnes, et un nouveau type reçoit « Droite seulement » et « Haut et bas ». Ce qui figure dans les colonnes est défini par la section **« Blocs et bannières »**.

**Fonctions** — ce qui est permis aux contenus du type :

| Fonction | Ce qu'elle apporte |
|---|---|
| Catégories | la catégorie principale et les catégories supplémentaires |
| Commentaires | la discussion sous le contenu |
| Évaluation | les évaluations des contenus |
| Favoris | le bouton « Ajouter aux favoris » |
| Sondages | la liaison d'un sondage au contenu |
| Page d'accueil | une case pour l'affichage sur la page d'accueil |
| Épinglage | les contenus épinglés figurent en tête de la liste |
| Soumission publique | les visiteurs envoient des contenus par un formulaire sur le site |
| Vérification avant publication | ce que les visiteurs envoient arrive « En attente de vérification » |
| Publication programmée et expiration | une date de publication future et une date de fin |
| Publications liées | des liens vers des contenus du même type |
| Arbre | l'imbrication des contenus : le parent et les documents enfants |

« Catégories » ne se désactive pas tant que le type a des catégories. « Publications liées » et « Arbre » ne se désactivent pas tant que les contenus du type ont de telles liaisons.

**Soumission.**

* **Qui peut soumettre** — tous les visiteurs, les utilisateurs inscrits ou les membres des groupes choisis.
* **Publient sans vérification** — les groupes dont les contenus sont publiés tout de suite, sans vérification. Après une modification rapide par un auteur d'un tel groupe, le contenu publié reste publié. Si seuls les groupes choisis peuvent soumettre, on coche ici des groupes parmi eux.
* **Notifications** — « Informer les modérateurs des nouvelles publications à vérifier » et « Informer l'auteur de la décision ». L'e-mail sur la décision est envoyé à l'auteur qui a un compte, quand le modérateur publie son contenu après vérification, le renvoie aux brouillons ou l'envoie à la corbeille.
* **Durée d'affichage, jours** — `0` signifie sans durée, la valeur maximale est 3650. Sinon, le contenu de l'auteur est retiré de l'affichage autant de jours après la publication. La durée se fixe quand l'auteur publie directement ou quand le modérateur approuve le contenu après vérification, si la date de fin n'est pas encore définie. Le modérateur publie ses propres contenus sans cette durée. Le contenu retiré reste dans la base. L'auteur le voit dans son espace personnel, sur la page **« Mes contenus »**. Avec le bouton **« Prolonger »**, l'auteur le remet sur le site pour la même durée, comptée à partir du clic ou, si la publication est encore à venir, à partir de sa date. Pour un type sans « Publication programmée et expiration », la modification d'un contenu dans le panneau ne change pas la date de fin.
* La fréquence des envois depuis une même adresse IP est limitée par la limite de « Configuration » (partie 7).

> [!CAUTION]
> Si tous les visiteurs peuvent soumettre et que la vérification avant publication est désactivée, **n'importe quel invité publie directement**. Un tel type ne s'enregistre pas sans la confirmation explicite **« Je confirme la publication directe par les invités »**. La confirmation vaut pour un seul enregistrement, et au suivant on la coche de nouveau. Pour une soumission ouverte, laissez la vérification activée.

**Ressources** — les fichiers et les liens qui se joignent aux contenus. Chaque rôle a son propre bloc replié : son en-tête porte son titre, sa clé et son mode d'affichage, et à droite les étiquettes « Active », « Liens externes » et « Signalements ». Un clic sur l'en-tête ou sur le « + » à sa droite déplie les lignes du bloc, un nouveau clic les replie ; le navigateur mémorise le choix. Trois blocs avec l'étiquette « Ajouter » sont vides, pour de nouveaux rôles. Un bloc dont le champ « Rôle » est vide n'est pas pris en compte à l'enregistrement : ainsi, un nouveau rôle reste non commencé, et un rôle existant est supprimé s'il n'a pas de ressources téléversées. Chaque rôle a :

* **Rôle** — une clé en lettres latines minuscules, chiffres et `_`, commençant par une lettre, jusqu'à 50 caractères ;
* **Titre** et **description** ;
* **Affichage** — la façon dont le rôle s'affiche sur le site (tableau ci-dessous) ;
* **Genres** — les cases `file` (fichier), `image` (image), `audio` (audio), `video` (vidéo) ;
* **Extensions de fichiers** — séparées par une virgule ;
* **Limite de taille** en octets ;
* **Minimum** et **maximum** de ressources de ce rôle pour un même contenu, le maximum n'étant inférieur ni à 1 ni au minimum ;
* **Tri** — l'ordre du rôle ;
* **Liens externes** — permettre un lien à la place d'un fichier téléversé ;
* **Signalements** — permettre aux visiteurs de signaler une ressource qui ne fonctionne pas ; seulement avec l'affichage `download` et `link` ;
* **Active** — le rôle fonctionne.

| Affichage | Ce qu'il montre | Genres |
|---|---|---|
| `image` | une seule image | `image` |
| `gallery` | une galerie d'images | `image` |
| `download` | des fichiers à télécharger avec un compteur | tous |
| `player` | un lecteur | `audio`, `video` |
| `link` | un lien externe | `file` |
| `none` | rien — la ressource est conservée, mais pas affichée (par exemple une affiche pour la couverture) | tous |

Un type n'a qu'un seul rôle en mode `link`. Ce rôle a « Liens externes » activé, « Maximum » égal à 1, et « Extensions de fichiers » et « Limite de taille, octets » vides. Une même adresse ne peut pas être donnée à deux contenus du type.

Un membre qui ne modère pas le type n'ajoute un lien externe qu'à un contenu qui part en vérification. Un contenu qui se publie directement ne s'enregistre pas avec un tel lien.

**Intégrations** — les interrupteurs « Recherche », « Flux RSS », « Plan du site » et « Blocs et bannières ». Ils définissent la participation des contenus à la recherche, au RSS, au plan du site et au bloc des contenus. **Genre de page pour les moteurs de recherche** — `website`, `article` ou `news`. Il définit comment la page du contenu est décrite pour les moteurs de recherche et les réseaux sociaux.

---

## 5. Types livrés

Une nouvelle installation crée et active seize types à partir des profils de la livraison ; chacun d'eux peut servir de base à un nouveau type.

| Type | Usage | Mode | Extension |
|---|---|---|---|
| `news` | nouvelles, avec sondages | `article` | — |
| `pages` | pages | `article` | — |
| `faq` | questions et réponses | `faq` | — |
| `help` | service d'assistance | `support` | `support` |
| `jokes` | textes courts | `default` | — |
| `content` | contenus issus de sources externes | `article` | `sync` |
| `links` | annuaire de liens | `default` | — |
| `files` | archive de fichiers | `files` | — |
| `media` | médiathèque avec lecteur | `media` | — |
| `docs` | documentation avec une arborescence de chapitres | `docs` | — |
| `album` | albums photo : couverture et galerie jusqu'à 100 photos, affichage en tuiles | `default` | — |
| `portfolio` | projets du site : client, année, lien, services ; n'accepte pas de contenus sur le site | `article` | — |
| `board` | petites annonces : prix, ville, téléphone et e-mail visibles par tous, avec modération ; l'annonce d'un auteur est retirée de l'affichage au bout de 30 jours | `default` | — |
| `reviews` | avis avec une note obligatoire de 1 à 5 ; un invité peut aussi laisser un avis, avec modération | `default` | — |
| `events` | agenda d'événements : début, fin et lieu, à venir et archives, avec modération | `event` | `event` |
| `jobs` | offres d'emploi : salaire, ville, type d'emploi, e-mail et lien, avec modération ; l'offre d'un auteur est retirée de l'affichage au bout de 30 jours | `default` | — |

---

## 6. Extensions

### Service d'assistance (`support`)

Un type avec l'extension `support` est un système fermé de demandes. Une demande est un contenu ; l'échange, ce sont les commentaires ; les catégories sont des départements. Une demande n'est visible que par son auteur et par les modérateurs du type ; la section est inaccessible aux invités. La demande est créée par un utilisateur sur le site : l'onglet « Ajouter » du panneau d'administration ne propose donc pas les types de support.

La liste des contenus d'un tel type s'ouvre comme **file d'attente du support**. À droite du titre figurent le **type** et le **statut** de publication, comme dans une liste ordinaire, et un troisième champ, la **demande**, avec les valeurs « En attente », « Répondu », « Fermée » ou toutes. On trie par priorité et par responsable d'un clic sur l'en-tête de la colonne. Les colonnes de la file sont « № », « Titre », « Posté par », « Demande », « Priorité », « Responsable », « Activité » et « Options ». Le menu de la ligne contient « Fiche de travail de la demande » et « Affichage détaillé », qui ouvre la demande sur le site. Par défaut s'affichent les demandes publiées qui attendent une réponse du support. Avec un autre statut de publication, la demande affiche par défaut toutes les valeurs. Les urgentes viennent en premier, et parmi les égales, celles qui attendent depuis le plus longtemps.

La fiche s'ouvre par l'élément « Fiche de travail de la demande » du menu de la ligne de la file. Sous la fiche figurent le texte de la demande et l'échange. On répond sur la page de la demande sur le site, que le titre au-dessus du texte ouvre. L'enregistrement de la fiche vérifie sa version. Si la fiche a été modifiée entre-temps, le panneau d'administration n'écrit rien et demande d'ouvrir l'entrée actuelle.

La **fiche de travail** de la demande définit :

* **Responsable** — un administrateur qui a le droit sur ce type, ou « Non attribuée » ;
* **État** — « En attente » (la main est au support), « Répondu » (la main est à l'auteur) ou « Fermée ». Une réponse de l'auteur fait passer la demande à « En attente », une réponse du support à « Répondu ». Sur le site, l'auteur voit les mêmes états en toutes lettres : « En attente du support », « En attente de l'auteur » ;
* **Priorité** — basse, normale, haute, urgente.

La ligne **Dernière activité** de la fiche est seulement affichée.

L'auteur peut fermer lui-même sa demande et la rouvrir. Une demande fermée n'accepte pas de nouvelle réponse tant qu'on ne la rouvre pas. Si l'e-mail est activé pour le type, les administrateurs abonnés qui ont le droit sur le type sont informés d'une nouvelle demande. Le responsable reçoit un e-mail sur une réponse de l'auteur, l'auteur sur une réponse du support. L'e-mail ne contient pas le texte de la réponse, seulement un lien. Si aucun responsable n'est désigné, tous les administrateurs abonnés qui ont le droit sur le type sont informés d'une réponse de l'auteur.

> [!IMPORTANT]
> Un type de support exige les paramètres suivants. Les catégories, les commentaires et la soumission publique sont activés. Les autres fonctions, toutes les intégrations et les rôles de ressources sont désactivés. Seuls les utilisateurs inscrits ou des groupes peuvent soumettre. Le mode d'affichage est `support`. Un type avec d'autres paramètres ne s'enregistre pas.

### Sources externes (`sync`)

Pour un type avec l'extension `sync`, le texte du contenu provient d'un flux RSS ou Atom. Dans le formulaire du contenu, à la place du texte, figurent les champs **« Source du texte (RSS ou Atom) »** et **« Intervalle de vérification, secondes »**. L'intervalle se fixe de 300 secondes (5 minutes) à 31536000 (un an), et 0 signifie une vérification manuelle seulement. Dans un nouveau contenu, le champ vaut 3600, soit une heure. Seul le modérateur définit la source : la soumission publique est donc désactivée pour un tel type. Le site demande le flux avec l'agent `SLAED/<version> (Feed)`.

* La tâche de fond `nodesync` du planificateur vérifie les sources toutes les 5 minutes. En une exécution, elle ne prend que les sources dont l'échéance est arrivée. Leur nombre est limité par le paramètre « Éléments par exécution » de cette tâche dans la section « Planificateur », de 1 à 50. La tâche ignore les sources d'un type désactivé et des contenus dans la corbeille.
* Le bouton **« Vérifier la source maintenant »** se trouve sous le formulaire de modification du contenu, dans le bloc de la source, et la vérifie immédiatement. Le panneau d'administration répond « Le texte a été mis à jour depuis la source. », « La source n'a pas changé. » ou « La source n'a pas été vérifiée : la publication a été modifiée entre-temps ou se trouve dans la corbeille. » Si la source n'a pas pu être lue, la réponse est « La source n'a pas pu être lue (…), le texte précédent est conservé. »
* Si le contenu a été modifié ou mis à la corbeille pendant la vérification, le nouveau texte n'est pas écrit.

> [!NOTE]
> Si la source n'a pas pu être lue, le texte précédent est conservé, et la tentative suivante est reportée : 5 minutes, puis deux fois plus longtemps après chaque nouvelle erreur, mais pas plus d'un jour. Le bloc de la source affiche « Prochaine vérification », « Dernière vérification », « Dernière modification du texte », « Échecs consécutifs » et le texte de la dernière erreur.

### Événements (`event`)

Pour un type avec l'extension `event`, chaque contenu est un événement. Dans le formulaire du contenu, dans le panneau comme sur le site, trois champs figurent sous les catégories. Ce sont **« Début »** (obligatoire), **« Fin »** (postérieure au début, peut rester vide) et **« Lieu »** (jusqu'à 255 caractères).

* La liste du type n'affiche que les événements **à venir**, le plus proche en premier. Un événement reste à venir tant que sa fin n'est pas passée ; sans fin, jusqu'à la fin du jour de son début. Un événement déjà commencé et pas encore terminé figure en tête de la liste.
* Le bouton **« Archives »** de l'en-tête de la liste affiche les événements passés, les plus récents en haut ; un nouveau clic ramène aux événements à venir.
* L'ordre est défini par l'extension elle-même : l'en-tête d'une telle liste n'a donc pas de menu de tri ni de sens.
* La page d'un événement s'ouvre aussi après sa fin. Les blocs, les flux RSS et la recherche affichent tous les événements du type par date de publication, comme pour un type ordinaire.

> [!IMPORTANT]
> Un type d'événements exige le mode d'affichage `event`, et le mode `event` exige l'extension `event`. Un type avec une autre combinaison ne s'enregistre pas.

---

## 7. Configuration

L'onglet **« Configuration »** définit les limites système pour tous les types :

| Limite | Par défaut | Signification |
|---|---|---|
| Ressources d'une publication | 100 | combien de ressources de tous les rôles un même contenu peut avoir ; le plafond du maximum de chaque rôle |
| Publications par page, au plus | 100 | la plus grande taille de page d'une liste dans n'importe quel type |
| Publications par passe de synchronisation | 500 | le nombre de contenus que le site traite à la fois quand il met à jour les commentaires, les contenus liés et le plan du site. Ce même nombre limite combien de catégories supplémentaires et de liaisons un même contenu peut avoir |
| Secondes entre deux envois publics d'une même IP, 0 — sans limite | 60 | à quelle fréquence une même adresse peut envoyer des contenus par le formulaire du site. La limite ne concerne pas les modérateurs du type |
| Secondes après la création pendant lesquelles l'auteur peut modifier rapidement son contenu, 0 — l'auteur ne modifie pas | 600 | combien de temps après la création l'auteur dispose de la modification rapide de l'introduction et du texte sur le site |

La première ligne du formulaire, « Version du format », affiche seulement la valeur et ne se modifie pas. Dans les champs des limites, on saisit des nombres entiers. Les deux délais en secondes acceptent des valeurs à partir de 0, les autres limites à partir de 1. Un nombre ne dépasse pas neuf chiffres. Sinon, le panneau d'administration répond « Les limites n'ont pas été enregistrées : saisissez des nombres entiers, à partir de 0 pour les délais et de 1 pour le reste. » et n'écrit rien.

> [!NOTE]
> L'enregistrement est refusé en entier si au moins un type ne tient pas dans les nouvelles limites — le message nomme ce type. Corrigez d'abord les paramètres de ce type, puis baissez la limite.

---

## 8. Droits

Les droits se donnent dans le formulaire d'un administrateur de la section « Administration », par des cases à cocher dans la liste des modules. Ils sont libellés ainsi :

* **« Types de Node et leurs réglages »** (droit `node`) — la gestion des types, de l'import et des paramètres. Il ne donne pas de droits sur les contenus. Seul le droit sur un type ouvre la liste, la modification et les états.
* **Titre du type**, par exemple « Nouvelles » (droit `node-<type>`) — la modération des contenus de ce type : la liste, la modification, les états, les signalements, la file d'attente du support, la modification rapide sur le site dans n'importe quel état du contenu.
* L'**auteur** d'un contenu qui a un compte ne reçoit pas de droits dans le panneau. Sur le site, il n'a accès qu'à la modification rapide de l'introduction et du texte de son contenu dans la limite du délai de « Configuration » (partie 7). Les détails sont dans la partie 3, « Modification rapide sur le site ».

> [!NOTE]
> L'administrateur avec un accès complet a tous les droits pour tous les types. Au modérateur qui n'a que le droit `node-<type>`, les onglets « Types », « Nouveau type », « Import » et « Configuration » ne s'affichent pas.
