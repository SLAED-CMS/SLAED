# Gestionnaire de fichiers

La section **« Gestionnaire de fichiers »** est la couche de fichiers unique du site. On y gère les fichiers des modules, on y lit et modifie les fichiers système et ceux des thèmes, on y définit les règles de téléversement et les modèles qui affichent les pièces jointes dans les contenus.

Le travail se répartit en cinq onglets thématiques (le sixième, « Aide », ouvre ce texte). Les actions sur les fichiers s'appliquent aussitôt, tandis que les paramètres des onglets « Modèles » et « Configuration » sont enregistrés par le bouton « Enregistrer » en bas de leur onglet.

La section est réservée à l'administrateur avec un accès complet.

---

## 1. Accueil — catalogue des fichiers

Un gestionnaire de fichiers complet sur l'arborescence des téléversements. À gauche l'arborescence des répertoires, au centre la liste, à droite les propriétés de l'objet sélectionné. Par défaut, la colonne des propriétés est repliée et la liste occupe sa place. Le bouton « Propriétés » de la barre d'outils l'ouvre et la ferme, et le navigateur mémorise ce choix. La fenêtre des fichiers de l'éditeur est construite de la même façon.

L'onglet s'ouvre dans le **répertoire ouvert par défaut** défini dans « Configuration » ; la racine des téléversements est la première ligne de l'arborescence et le premier maillon du fil d'Ariane. Le sélecteur **« Répertoire »** de l'en-tête mène au module voulu. Ensuite, on se déplace dans l'arborescence, dans le fil d'Ariane de la barre d'outils ou avec les boutons « Retour », « Un niveau au-dessus » et « Mettre à jour ».

Dans le dossier d'un module doté d'un quota, une jauge au-dessus des colonnes indique la part occupée dans ce dossier par rapport au **Quota du répertoire**. C'est la même somme que celle qui sert à vérifier un téléversement : les sous-dossiers, par exemple `thumb`, n'y entrent donc pas.

### Barre d'outils

```text
← ↑ ⟳ │ nouveau répertoire · téléverser un fichier │ fil d'Ariane … filtre · liste ▤ ▦ · propriétés ◨ · i
```

Le filtre restreint le répertoire **courant** par nom et cherche dans toutes ses pages. Il n'y a pas de recherche dans tout le stockage. Le sélecteur à droite change l'affichage : lignes ou tuiles. Le bouton **« Propriétés »** dans le coin droit ouvre et replie la colonne des propriétés.

Le bouton **« Nouveau répertoire »** crée un dossier dans le répertoire ouvert. Cet onglet n'a pas de bouton « Nouveau fichier » : un fichier n'y arrive que par téléversement.

La colonne des propriétés affiche le nom, le type, la taille, la résolution de l'image, la date, l'adresse, le chemin complet sur le serveur et les droits d'accès. La ligne **« Disponible »** sous la liste énumère les actions de l'onglet. Les actions disponibles sont en couleur, les autres sont grises.

### Ce qu'on peut faire d'un objet

Les actions se trouvent dans l'éventail de l'objet — le bouton rond « ⋯ » sur la ligne ou sur la tuile :

* « Aperçu » ouvre l'image dans une galerie avec des flèches ;
* « Télécharger » fournit le fichier ;
* « Renommer », « Copier » et « Déplacer » ouvrent une ligne avec un champ, et le bouton « Exécuter l'action » lance l'action ;
* « Compresser en ZIP » place à côté une archive qui porte le nom du fichier suivi de `.zip` ;
* « Supprimer » demande une confirmation.

Pour un renommage, le champ contient le nom de l'objet. Pour une copie ou un déplacement, le champ contient le chemin de l'objet depuis la racine de l'onglet, et l'on y change le nom ou le répertoire. L'éventail d'un répertoire ne propose que « Renommer », « Déplacer » et « Supprimer ». Seuls les fichiers se copient, se compressent et se téléchargent. Seul un répertoire vide peut être supprimé.

Cochez plusieurs fichiers — une barre apparaît en bas avec le nombre d'objets marqués et les actions :

* « Compresser en ZIP » met chaque fichier dans sa propre archive ;
* « Compresser en une seule archive » demande le nom de l'archive, `archive.zip` par défaut, et la place dans le répertoire ouvert ;
* « Déplacer » demande le répertoire de destination, un champ vide désignant la racine de l'onglet ;
* « Supprimer » demande « Supprimer les objets marqués ? » ;
* « Retirer les marques » enlève toutes les marques.

Un répertoire ne peut pas être marqué. Les marques sont communes aux lignes et aux tuiles, et disparaissent au changement de répertoire. Le message d'une action sur les objets marqués se termine par un compte avec une barre oblique. Le premier nombre indique les objets traités, le second tous les objets marqués. Pour l'action « Compresser en une seule archive », le compte est toujours `1/1`, car l'archive est unique. Si une partie des objets n'est pas passée, le message donne la raison du premier refus.

Le nouveau nom d'un fichier, d'un répertoire ou d'une archive est un nom simple de 100 caractères au plus : sans `/ \ : * ? " < > |`, sans point ni espace à la fin. Tout autre nom reçoit un refus qui commence par les mots « Nom non valide » et rappelle ces règles. Un chemin qui sort de la zone reçoit le refus « L'accès est refusé ».

Dans les répertoires de téléversement, un fichier ne sort pas de la règle de son dossier. Lors d'un renommage, d'une copie ou d'un déplacement, le nouveau nom garde l'extension du fichier ou prend une extension de la liste **Formats de fichiers autorisés** du dossier où le fichier arrive. Le fichier `photo.png` peut s'appeler `logo.png` ou `logo.webp`, mais le nom `logo.php` reçoit le refus « Format de fichier non valide ! », et le fichier garde son ancien nom. Dans un dossier sans règle de téléversement propre, l'extension ne peut pas changer. Cette règle ne concerne pas les répertoires et ne s'applique pas dans l'onglet « Système ».

Les autres refus des actions sur les fichiers :

| Message | Cause |
|---|---|
| « Un objet de ce nom existe déjà dans ce répertoire. » | Le nom est pris, l'objet existant n'est pas écrasé |
| « Seul un répertoire vide est supprimé : celui-ci contient encore des objets. » | Le répertoire contient encore des fichiers ou des dossiers |
| « La destination se trouve à l'intérieur de l'objet lui-même. » | Un répertoire est déplacé à l'intérieur de lui-même |
| « Une erreur s'est produite lors de l'écriture du fichier ! » | Le serveur n'a pas exécuté l'action : par exemple, pas de droits d'écriture, l'objet a déjà disparu ou PHP n'a pas l'extension `zip` pour l'archive |
| « Le jeton de sécurité ne correspond pas ! » | Le jeton de sécurité du formulaire ne correspond pas. Rechargez la page et recommencez l'action |

> [!IMPORTANT]
> Le renommage et le déplacement **ne mettent pas à jour les liens dans les contenus publiés**. L'ancienne adresse ne s'ouvrira plus, et le texte qui la cite restera inchangé. L'interface n'interdit pas ces actions — elle avertit de leur conséquence.

### Combien d'objets s'affichent

Un répertoire s'ouvre par pages. Une page compte autant de lignes que n'importe quelle liste du panneau d'administration. Ce nombre est fixé par le paramètre général du site « Lignes par page du panneau par défaut, tant qu'aucun nombre n'est choisi sur la liste ». Votre choix du nombre de lignes dans la pagination de n'importe quelle liste le remplace. Sous la liste se trouve le sélecteur de pages avec la ligne « 1 sur 50 · Affichés 1–50 · Total 2457 ». Un répertoire qui tient sur une seule page s'affiche sans lui.

Le filtre par nom, le filtre « Inutilisés » et le tri lisent tout le répertoire, et non la page ouverte. Un clic sur l'en-tête « Nom », « Type », « Taille » ou « Date » trie tout le répertoire, un second clic inverse l'ordre. La taille et la date se trient d'abord par ordre décroissant. Les dossiers viennent toujours en premier. Les tuiles montrent les mêmes objets dans le même ordre. La ligne « Total » en bas compte tous les objets trouvés et leur taille totale.

À côté de la ligne « Total » se trouve la pastille **« Inutilisés »** avec le nombre de ces fichiers dans le répertoire ouvert. Un clic ne laisse que ces fichiers dans la liste, un second clic rend la liste entière. Est considéré comme inutilisé un fichier vers lequel ne renvoie aucun texte, aucun commentaire, aucune ressource ni aucun avatar. Un fichier téléversé au cours des dernières 24 heures n'est pas compté, car son texte n'est peut-être pas encore enregistré. La pastille existe dans les répertoires des types de contenu, du forum, des messages privés, des sondages, du profil et des avatars. Dans les autres répertoires, les liens ne sont pas recensés, et la pastille n'y figure pas.

Un répertoire vide affiche « Le catalogue est encore vide ». Si aucun objet ne correspond au filtre, l'écran affiche « Aucun fichier de ce répertoire ne correspond au filtre. » et propose de revenir à la liste complète. Si le serveur n'a pas répondu, la liste est remplacée par « La liste n'est pas arrivée » avec le bouton « Réessayer ».

Après une opération sur un objet, l'écran revient à la même page, avec le même filtre et le même ordre. La case à cocher de l'en-tête du tableau marque les objets de la page ouverte.

La liste défile avec la page, tandis que l'arborescence, les propriétés, les en-têtes des colonnes et la barre des marques restent dans la fenêtre. Sur un téléphone, le tableau défile latéralement à l'intérieur de sa colonne, et les en-têtes y défilent avec la liste.

Aucune ligne de la liste ne revient à la ligne : un nom long est coupé par des points de suspension, les autres colonnes prennent la largeur de leur contenu. La date de modification est affichée à la minute près ; l'heure exacte avec les secondes figure dans l'info-bulle de la date et dans les propriétés de l'objet. Les paramètres qui comptent les fichiers ne concernent pas cet écran — ils appartiennent à la fenêtre de l'éditeur.

Dans un grand répertoire, le filtre trouve plus vite le fichier voulu.

### Téléversement des fichiers

On peut téléverser de deux façons : choisir des fichiers sur son ordinateur (y compris en les glissant sur le navigateur) ou indiquer un lien direct — le système télécharge alors le fichier lui-même.

1. Ouvrez le répertoire d'un module ou d'un type de contenu et cliquez sur le bouton « Téléverser un fichier » de la barre d'outils.
2. Cliquez sur le champ « Déposez les fichiers ici ou cliquez » et choisissez les fichiers. Saisissez l'adresse d'un fichier sur Internet dans le champ « Téléverser un fichier depuis un lien ».
3. Cliquez sur « Exécuter l'action ». Quand la file d'attente est terminée, la liste se met à jour d'elle-même.

* **Fichiers et lien ensemble** — on peut choisir des fichiers et saisir une adresse dans le champ « Téléverser un fichier depuis un lien » en même temps. La file d'attente envoie d'abord les fichiers, puis le lien, chaque objet sur sa propre ligne.
* **Règles pour le lien** — ne sont admis que les schémas `http` et `https` et que les adresses publiquement routables. Les adresses locales, privées et réservées sont refusées, y compris après une redirection. Une adresse avec identifiant et mot de passe, avec un port non standard ou avec une partie après `#` est également refusée. Trois redirections au plus sont permises. La connexion dispose de 5 secondes, le téléversement entier de 30. Le volume est limité par le paramètre de taille de fichier.
* **Adresses IPv6** — leurs règles et l'analyse d'un refus de lien sont décrites à la fin de la page, dans la partie pour l'administrateur du serveur.

Les fichiers partent vers le serveur en file d'attente, un par un, avec une barre de progression. Le refus d'un fichier n'arrête pas les autres et donne la raison avec les mots du serveur. Le bouton « Annuler le téléversement » dans l'en-tête de la file d'attente interrompt le transfert en cours et retire les fichiers restants.

Un fichier téléchargé depuis un lien est vérifié exactement comme un fichier choisi sur l'ordinateur. Le site le télécharge avec l'agent `SLAED/<version> (Upload)`. L'extension est prise dans l'adresse où s'est terminée la chaîne de redirections. Le contenu est analysé selon les règles de la partie 7. Ce n'est qu'en cas de succès que le fichier reçoit un nom et apparaît dans le catalogue. Tout refus supprime le téléversement partiel sans rien laisser dans le répertoire.

Le fichier accepté est enregistré sous un nouveau nom : le nom qu'il portait sur votre ordinateur n'est pas conservé. Le nouveau nom se compose du nom du module ou du type de contenu, d'un trait d'union et de dix caractères aléatoires. L'extension ne change pas.

Ce que répond le serveur quand il refuse un téléversement :

| Message | Cause |
|---|---|
| « Le fichier téléversé est trop volumineux ! » | Le fichier dépasse la « Taille d'un fichier » ou la limite de téléversement des paramètres de PHP |
| « Une erreur s'est produite lors du chargement du fichier source ! » | Le fichier n'est pas arrivé jusqu'au serveur, ou le lien a été refusé ou n'a pas répondu |
| « Une erreur s'est produite lors de l'écriture du fichier ! » | Le répertoire est fermé en écriture ou n'a pas de règle de téléversement propre |
| « Un fichier de ce nom existe déjà sur le serveur ! » | Aucun nom libre n'a été trouvé. Recommencez le téléversement |

Les messages sur le format, sur les capacités du serveur et sur la taille de l'image sont expliqués dans la partie 7.

### Quelle règle s'applique

Les règles viennent de l'entrée de l'onglet « Configuration » à laquelle appartient le répertoire ouvert. Pour un module, c'est le premier dossier du chemin : dans `uploads/all` s'applique l'entrée « Tous », dans `uploads/forum` l'entrée « Forum ». Pour un type de contenu, c'est le dossier à l'intérieur de `uploads/node` : dans `uploads/node/files` s'applique l'entrée du type « Fichiers ». Le même fichier peut donc être accepté dans un répertoire et refusé dans un autre. Les dossiers `uploads` et `uploads/node` eux-mêmes n'ont pas d'entrée, et l'on ne peut rien y téléverser.

Ici, la règle applique la liste des formats autorisés, la limite de taille d'un fichier et les limites auxquelles l'image est réduite. Le catalogue n'est pas limité par « Fichiers par envoi » : la file d'attente envoie les fichiers un par un, on peut donc en choisir autant qu'on veut. **Le quota du répertoire ne s'applique pas :** il limite ce que les visiteurs ont accumulé, et ne limite pas l'administration.

Le volet de téléversement indique les formats et la limite de taille de ce répertoire précisément. Si le répertoire n'a pas d'entrée propre dans les paramètres, le volet de téléversement ne s'affiche pas du tout — il n'y a nulle part où recevoir les fichiers.

---

## 2. Système

La même interface, mais la racine est le dossier du site, et non celui des téléversements. La barre d'outils propose ici « Nouveau fichier » et « Nouveau répertoire », sans téléversement. Un nouveau fichier est créé vide. L'éventail d'un fichier texte contient l'action « Modifier ».

### Accès rapide

Au-dessus de l'arborescence figurent des liens directs vers les trois fichiers pour lesquels on vient ici le plus souvent : `public/robots.txt`, `public/.htaccess` et `config/header.php`. Le lien ouvre le fichier dans l'éditeur. Un fichier absent du disque ne figure pas dans cette ligne : on le crée avec le bouton « Nouveau fichier » dans le dossier voulu.

### Lecture et modification

Un fichier texte s'ouvre dans l'éditeur de code à la place de la liste ; l'arborescence reste à gauche. Les fichiers qui s'ouvrent ont une taille **jusqu'à 2 Mo** et un type connu. Ce sont `php`, `html`, `htm`, `tpl`, `css`, `js`, `json`, `sql`, `xml`, `xsl`, `txt`, `md`, `ini`, `log`, ainsi que `.htaccess`. Tout le reste se télécharge mais ne se modifie pas.

L'éditeur n'ouvre pas un fichier au contenu binaire et répond « Ce fichier ne s'ouvre pas dans l'éditeur de code source. » Un texte de plus de 2 Mo n'est pas enregistré. L'éditeur répond « Le texte est plus long que ce champ ne peut contenir — 2 MB au maximum. », et le texte saisi reste dans la fenêtre. Quitter l'éditeur avec une modification non enregistrée demande « La modification n'a pas été enregistrée. Quitter l'éditeur et la perdre ? »

> [!IMPORTANT]
> À l'ouverture, le fichier reçoit une **version** — une empreinte de son contenu. Ses six premiers caractères figurent en bas de l'éditeur. À l'enregistrement, la version revient au serveur et y est comparée sous verrou. Si quelqu'un d'autre a modifié le fichier entre-temps, l'enregistrement est refusé avec le message « Le fichier a changé après son ouverture, rien n'a donc été écrit. Un nouvel enregistrement écrasera la modification de l'autre auteur. » Votre texte reste dans l'éditeur. Pour ne pas perdre la modification de l'autre personne, rouvrez le fichier et apportez-y vos changements.

La modification des fichiers hors de l'interface — par FTP ou avec un éditeur sur le disque — n'est pas prise en charge pendant qu'on y travaille : un programme externe ne prend pas le verrou.

Les fichiers des blocs (section « Blocs et bannières ») et le XSL du plan du site (section « Plan du site ») se modifient sur leurs propres écrans. Ils s'écrivent de la même façon, avec une version et sous le même verrou.

### En-tête du site : `config/header.php`

Le fichier est inclus dans la section `<head>` de chaque page du site ; il ne concerne pas le panneau d'administration. Il s'ouvre en entier, avec la première ligne `<?php` et la protection `if (!defined('FUNC_FILE')) die('Illegal file access');` : il faut les conserver. En général, on y ajoute des compteurs d'analyse d'audience et des balises META supplémentaires, par exemple :

```php
echo '<meta name="yandex-verification" content="0123456789">';
```

> [!WARNING]
> Le fichier s'exécute sur chaque page du site. Une erreur de syntaxe dans ce fichier provoque une erreur `HTTP 500` sur tout le site : seules les personnes qui connaissent PHP doivent donc le modifier. L'enregistrement demande une confirmation.

### Règles pour les robots : `public/robots.txt`

Ce fichier contient les instructions pour les robots des moteurs de recherche. On peut interdire l'indexation des sections techniques (`Disallow`), autoriser des pages (`Allow`) et régler le paramètre `Crawl-delay`. Le bouton **« Standard »** en bas de la fenêtre insère les règles standard dans l'éditeur ; le fichier ne change qu'après l'enregistrement. La ligne `Sitemap:` avec l'adresse complète du plan du site est écrite par la tâche « Sitemap » du planificateur après chaque plan. Elle remplace la ligne qui nomme `sitemap.xml`, ou l'ajoute. Elle laisse les autres lignes telles que vous les avez modifiées.

### Règles du serveur : `public/.htaccess`

Le principal fichier de configuration des serveurs Apache et OpenLiteSpeed, à la racine des documents du site. On y règle la compression, le cache du navigateur et la sécurité ; pour cela, le serveur doit lire `.htaccess` et le module `mod_rewrite` doit être activé. La règle qui transmet à `index.php` toute adresse qui n'est ni un fichier ni un dossier ne doit pas être supprimée : les adresses lisibles des pages en dépendent (`/files/moduli`, `/forum/modul-poiska`).

Des exemples de règles pour Apache et Nginx figurent à la fin de la page, dans la partie pour l'administrateur du serveur.

### Ce qui est fermé

Masquer un chemin dans la liste n'est pas la même chose que le fermer. Ces chemins **refusent toute opération**, y compris une requête directe par leur nom :

| Chemin | État |
|---|---|
| `.git/` | fermé entièrement |
| `.env`, `.env.*` | fermé entièrement |
| `storage/sessions/` | fermé entièrement |
| `*.part`, `*.lock` | fermés partout, y compris dans les téléversements |
| `storage/logs/*.log` | se lisent, se téléchargent et se suppriment, mais ne se modifient pas |

### Fichiers critiques

Le `.htaccess` du projet, le `.htaccess` et tous les fichiers PHP situés directement à la racine des documents, ainsi que tout ce qui se trouve dans `config/` et `core/`, sont entièrement accessibles, sans interdiction. La racine des documents est `public/` ; chez un hébergeur, elle peut porter un autre nom. Ses fichiers PHP sont des points d'entrée, y compris le panneau d'administration renommé. Les propriétés d'un tel fichier affichent l'avertissement « Le fichier participe au fonctionnement du site : une erreur dans celui-ci arrête le site. » L'enregistrement d'une modification et la suppression par l'éventail demandent une confirmation et avertissent que le site peut s'arrêter. Le renommage et le déplacement ne posent pas de question à part : vérifiez donc le nom avant de cliquer sur « Exécuter l'action ». Chaque opération est inscrite au journal.

### Téléchargement

Un fichier système se télécharge par une route distincte, et non par un lien direct : par un lien, `index.php` serait **exécuté** au lieu d'être envoyé. Le fichier arrive toujours en pièce jointe avec un type opaque — HTML, SVG et JS ne peuvent pas s'ouvrir dans le navigateur depuis la zone d'administration.

### Journal

Chaque action qui modifie quelque chose passe par une requête POST avec un jeton et écrit une entrée dans `storage/logs/file.log` : qui, quoi, sur quel chemin et avec quel résultat. Le contenu des fichiers n'entre pas dans le journal.

---

## 3. Thème

La même interface, sur le dossier d'un seul thème, `public/templates/<thème>`. Le thème à ouvrir se choisit dans la liste **« Thème »** de l'en-tête ; sans choix, c'est le thème du site qui s'ouvre. Le thème du site se définit dans la section « Configuration », onglet « Général », champ « Thème ». Le « Constructeur de site » modifie les parties du thème ; ici, on ne modifie que ses fichiers.

L'onglet permet seulement de consulter, de télécharger et de modifier : un fichier du thème ne peut être ni créé, ni renommé, ni copié, ni déplacé, ni compressé, ni supprimé, et une requête directe qui contourne l'interface est refusée. La modification se passe comme pour les fichiers système : éditeur de code, version du fichier et refus en cas de modification par une autre personne.

### De quoi se compose un thème

* **layouts/** — les mises en page communes des pages.
* **pages/** — les enveloppes des pages entières, par exemple la page d'accueil et la page d'un module.
* **partials/** — les grandes parties, par exemple le balisage des modules, l'en-tête, le menu et le pied de page.
* **fragments/** — les petits éléments : boutons, champs, icônes.
* **assets/** — les styles (`assets/css/`), les scripts (`assets/js/`), les bibliothèques (`assets/vendor/`).
* **theme.json** — le manifeste du thème : la version du contrat que le thème respecte et la version du thème lui-même.
* **sections/** — les sections du « Constructeur de site » : la description `<type>.json` et le modèle `<type>.html`.
* **places.json** — les parties du thème autour du contenu, les menus et les zones de blocs.
* **presets.json** — les pages toutes prêtes du constructeur.

### Quand un thème est accepté

Un thème ne peut être attribué au site ou choisi dans le profil que si le système l'a accepté. Pour cela, le dossier du thème doit contenir :

* le manifeste `theme.json` avec deux chaînes non vides : `api` — la version du contrat que le thème respecte, et `version` — la version du thème lui-même ;
* les styles `assets/css/base.css` et `assets/css/theme.css` ;
* les icônes : `assets/vendor/bootstrap-icons/css/bootstrap-icons.min.css` et `assets/vendor/bootstrap-icons/css/fonts/bootstrap-icons.woff2` ;
* les avatars système `user.svg`, `guest.svg` et `deleted.svg` dans `images/avatars/system/` et le répertoire `images/avatars/presets/` ;
* les fichiers que déclare chaque éditeur installé : sa présentation `assets/editors/<éditeur>/skin.css` et ses modèles dans `partials/`.

```json
{
    "api": "8.0",
    "version": "1.0.0"
}
```

La valeur `api` doit figurer dans la liste des versions du contrat qu'accepte la version installée du système ; actuellement, c'est `8.0`. Le nom du thème est le nom de son dossier ; le manifeste ne le contient pas.

S'il manque quelque chose, un avertissement jaune s'affiche au-dessus des fichiers du thème choisi. Les causes sont données dans l'ordre où on les corrige : le manifeste, ses champs, la version du contrat, puis chaque fichier ou répertoire manquant, par son nom. Un fichier manquant se crée dans l'onglet « Système », dans le dossier `public/templates/<thème>` : l'onglet « Thème » ne crée pas de fichiers.

* Un thème avec avertissement ne figure pas dans les listes de choix du thème de la section « Configuration », du profil et de la carte de l'utilisateur.
* Un utilisateur qui avait choisi un tel thème voit le thème du site.
* Le thème du site que le système n'accepte plus continue de s'afficher, et le journal du site reçoit la ligne `Active theme incomplete` avec les mêmes causes dans le champ `faults`.

### Comment un modèle est construit

| Écriture | Ce qu'elle fait |
|---|---|
| `{{ var }}` | affiche la valeur en l'échappant |
| `{{{ var }}}` | affiche la valeur sans échappement, uniquement pour le balisage tout prêt du système |
| `{{ _CONST }}` | affiche une constante de langue |
| `{{ root }}` | racine du site ; chaque adresse du modèle commence par elle |
| `{% if flag %}`, `{% elseif flag %}`, `{% else %}`, `{% endif %}` | condition sur la présence d'une valeur ; `and`, `or` et `not` existent, les comparaisons non |
| `{% for item in items %}`, `{% endfor %}` | boucle |
| `{% include 'fragments/foo.html' %}` | insertion d'un autre modèle |
| `{# note #}` | note, n'apparaît pas dans la page |

Le modèle est compilé en PHP et stocké dans `storage/cache/templates/<thème>/`. Après l'enregistrement du fichier, il se recompile de lui-même : inutile de vider le cache.

> [!CAUTION]
> Le moteur ne retire pas la balise d'ouverture PHP d'un fichier du thème : ce code s'exécute à l'affichage de la page. Une erreur dans un modèle arrête les pages qui l'affichent.

Après avoir modifié un style ou un script du thème, supprimez `config/local.php` ou enregistrez n'importe quels paramètres dans le panneau d'administration. Les visiteurs reçoivent une copie du fichier sans commentaires, et le système ne la met à jour qu'à ce moment.

### Les thèmes lors d'une mise à jour

Les thèmes `admin` et `aurora` sont livrés avec le système : la mise à jour depuis le panneau d'administration (section « Mises à jour ») remplace entièrement leurs fichiers. C'est pourquoi l'onglet affiche un avertissement jaune pour ces deux thèmes.

* Les modifications de `admin` et `aurora` disparaissent lors de la mise à jour ; les anciens fichiers restent dans la sauvegarde de l'installation tant qu'elle est conservée. Les fichiers modifiés de ces thèmes n'empêchent pas l'installation.
* Les thèmes tiers — tout autre dossier de `public/templates/` — ne sont pas touchés par la mise à jour. Si le nouveau noyau attend un fragment absent d'un thème tiers, c'est l'auteur du thème qui l'ajoute.
* Réalisez un design propre, qui doit survivre aux mises à jour, sous forme de thème distinct, et non en modifiant `aurora`.

---

## 4. Modèles

Chaque format de pièce jointe reçoit son propre rendu HTML — c'est avec lui que l'éditeur affiche le fichier inséré.

Chaque format est un bloc replié : son en-tête affiche son nom, son groupe et la taille du modèle en lignes et en caractères. Un clic sur l'en-tête ou sur l'icône « + » à sa droite déplie l'éditeur du modèle, et le navigateur mémorise ce choix.

La liste des blocs de cet onglet est formée par le paramètre **« Formats de pièces jointes avec un modèle de sortie »** de l'onglet « Configuration ». Le dernier bloc, **« Taille réelle (size=full) »**, est toujours présent : il affiche une image insérée en taille réelle, et non en vignette. Il est unique pour tous les formats d'image, et aucune vignette n'est créée pour une telle pièce jointe. Si le bloc est vide, l'image s'affiche avec le modèle de son format.

Au-dessus des blocs, l'écran énumère les variables avec leurs explications. Dans l'éditeur du modèle, une variable s'insère depuis une liste, le balisage est vérifié, et « Aperçu » montre le modèle sur un exemple tiré du thème.

**Variables du modèle :**

* `[src]` — le lien direct vers le fichier ;
* `[tsrc]` — le lien vers la vignette ; tant que la vignette n'est pas créée, c'est le fichier lui-même qui est inséré ;
* `[width]`, `[height]` — pour une image, ses propres dimensions, lues dans le fichier. Pour les autres formats, ce sont les dimensions de la balise d'insertion, et si elle n'en donne pas, les valeurs par défaut des paramètres généraux.
* `[twidth]` — la largeur de la vignette tirée des paramètres du module, et si ce paramètre est vide, la largeur par défaut de la pièce jointe ;
* `[theight]` — la hauteur de la vignette, calculée d'après sa largeur et les proportions de l'image. Pour les autres formats, c'est la hauteur par défaut de la pièce jointe ;
* `[align]` — l'alignement (left, right, center) ;
* `[title]` — la description ou le titre du fichier ;
* `[rel]` — l'attribut de regroupement des images pour les galeries ; sans valeur propre, c'est `alternate` qui est inséré ;
* `[quot]` — un guillemet double sous forme d'entité HTML, pour pouvoir le placer à l'intérieur d'un attribut.

> [!IMPORTANT]
> L'enregistrement reconstruit entièrement le fichier des modèles d'après la liste des formats. Supprimer une extension de la liste supprime donc aussi son modèle, et renommer une extension laisse le nouveau bloc vide et perd l'ancien.

---

## 5. Configuration

Un seul onglet fait de blocs encadrés : deux blocs généraux — « Catalogue des fichiers » et « Affichage des pièces jointes » — et un bloc pour chaque module. Un seul bouton d'enregistrement sert pour le tout.

Le bloc d'un module est replié. Son en-tête affiche le nom du module, le répertoire et le récapitulatif de la règle : le nombre de formats, la limite d'un fichier, le quota et les étiquettes du téléversement activé. Un clic sur l'en-tête ou sur le signe « + » à sa droite déplie le bloc, et le navigateur mémorise ce choix.

Les formats se cochent dans des cases réunies en groupes : images, audio, vidéo, documents et archives. Si aucune case n'est cochée, c'est l'ensemble par défaut qui est enregistré. Pour « Formats de pièces jointes avec un modèle de sortie », il s'agit de `gif`, `jpg`, `jpeg`, `png`, pour un module de `gif`, `jpeg`, `jpg`, `png`, `rar`, `zip`.

L'enregistrement répond « Les modifications ont été enregistrées avec succès. » La réponse « Une erreur s'est produite lors de l'écriture du fichier ! » signifie que le serveur n'a pas pu écrire les paramètres. La réponse « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » signifie que l'enregistrement précédent s'est interrompu. Si la liste des blocs de modules a changé pendant que le formulaire était ouvert, le formulaire n'enregistre rien. Si quelqu'un d'autre a enregistré un type de contenu entre-temps, l'écran nomme ce type. Dans les deux cas, rechargez la page et refaites la modification.

### Catalogue des fichiers

* **Répertoire ouvert par défaut** — c'est par lui que commence le catalogue des fichiers.

### Affichage des pièces jointes

* **Formats de pièces jointes avec un modèle de sortie** — les formats pour lesquels l'onglet « Modèles » affiche un éditeur.
* **Largeur par défaut de la pièce jointe** — insérée dans `[width]` si ni le fichier ni la balise d'insertion n'ont donné leur propre largeur. Elle sert aussi de largeur de secours pour la vignette quand le module n'a pas la sienne.
* **Hauteur par défaut de la pièce jointe** — insérée dans `[height]` aux mêmes conditions. Parmi les modèles livrés, la vidéo et le PDF l'utilisent ; les images sont dessinées d'après la largeur de la vignette.

### Paramètres d'un module

* **Envoi par les utilisateurs** et **Envoi par les invités** — le droit de téléverser depuis l'éditeur.
* **Formats de fichiers autorisés** — ce qu'il est permis de téléverser dans le répertoire du module.
* **Taille d'un fichier** — la limite d'un fichier, en mégaoctets. Une valeur décimale s'écrit avec un point : `0.5`. C'est le fichier envoyé, avant la réduction de l'image, qui est comparé à la limite.
* **Largeur et hauteur maximales de l'image** — les limites dans lesquelles l'image s'inscrit au téléversement : une image plus grande n'est pas refusée, elle est réduite à ces limites. Ce qui arrive alors au fichier est décrit plus bas, dans la partie « Image plus grande que les limites ».
* **Fichiers par envoi** — combien de fichiers la fenêtre de l'éditeur accepte en une fois. Le catalogue du panneau d'administration envoie les fichiers un par un, et ce paramètre ne le limite pas.
* **Quota du répertoire** — la limite de la somme des fichiers du répertoire du module, en mégaoctets.
* **Largeur de la vignette** — la largeur de la vignette créée.
* **Fichiers dans la fenêtre de l'éditeur : modérateur, utilisateur, invité** — le nombre de fichiers récents que la **fenêtre de l'éditeur** montre à chacun des trois rôles. La valeur `0` supprime la limite.

### Image plus grande que les limites

Une image plus large ou plus haute que les limites de la règle est réduite à ces limites au téléversement et enregistrée déjà réduite. Chaque répertoire a une seule règle, la même pour le catalogue, la fenêtre de l'éditeur et le téléversement depuis un lien. Un avatar est traité de la même façon : ses limites sont la largeur et la hauteur des paramètres de la section « Utilisateurs ».

* **Les proportions sont conservées, sans recadrage.** L'image s'inscrit dans les deux limites : une photo de 6000 × 3000 avec des limites de 4096 × 4096 est enregistrée en 4096 × 2048.
* **Le format reste le même.** L'extension et le type du fichier ne changent pas. JPEG et WebP s'écrivent avec une qualité de 85, AVIF avec une qualité de 60, PNG sans perte, GIF avec une palette de 256 couleurs.
* **La photo est enregistrée telle que le navigateur l'affiche.** La rotation que l'appareil photo a inscrite dans les métadonnées s'applique aux pixels eux-mêmes, et c'est la taille après rotation qui est comparée aux limites. Une photo verticale de téléphone de 4000 × 3000 avec des limites de 4096 × 3200 est enregistrée en 2400 × 3200.
* **Les métadonnées ne passent pas dans le fichier réduit.** Avec elles disparaissent du fichier les coordonnées de la prise de vue et le modèle de l'appareil. Il n'y a qu'une exception, le profil de couleurs JPEG : il est transféré, si bien qu'une photo de téléphone à large gamme de couleurs ne pâlit pas. Un profil de plus de 64 Ko et un profil non RGB restent dans l'original.
* **Une image dans les limites ne change pas.** Elle est enregistrée octet pour octet, avec ses métadonnées.
* **Le poids est comparé avant la réduction.** « Taille d'un fichier » est une limite de transfert : une photo de 5 Mo avec une limite de 1 Mo est refusée, aussi légère qu'elle devienne après la réduction. Le quota du répertoire compte le fichier déjà réduit.
* **Le fichier réduit peut peser plus que le fichier envoyé.** Cela arrive avec un JPEG fortement compressé et avec un PNG de peu de couleurs. Un tel fichier est enregistré, même s'il dépasse la « Taille d'un fichier ».

Trois cas sont refusés avec le message « La taille de l'image téléversée dépasse la limite autorisée ! » :

* **Animation plus grande que les limites** — GIF, WebP, APNG et une séquence AVIF : il n'en resterait qu'une seule image. Une animation dans les limites est enregistrée telle quelle.
* **Image à laquelle la mémoire de PHP ne suffit pas.** L'image est décodée en entier, et la mémoire dépend de sa taille en pixels, et non du poids du fichier.
* **Format que le serveur lit mais n'écrit pas** — par exemple AVIF dans une compilation de PHP sans encodeur. Le journal reçoit `encoder_missing`, voir la partie 7.

> [!IMPORTANT]
> Toutes les limites de cette partie s'appliquent aux **fichiers enregistrés sur le serveur**. Le mode de l'éditeur « Intégrer dans le texte » n'enregistre pas de fichier : il encode l'image directement dans le texte du contenu. Ni la liste des extensions, ni la taille du fichier, ni le quota, ni les dimensions de l'image ne s'y appliquent donc. La seule limite de l'intégration est fixée dans le code et décrite dans la partie 9.

> [!TIP]
> L'entrée **« Tous »** est la règle du répertoire `uploads/all`, et non une règle générale pour les autres. Chaque répertoire obéit à l'entrée de son module, et un module sans entrée propre ne peut être la cible d'un téléversement ni depuis le catalogue, ni depuis l'éditeur.

> [!IMPORTANT]
> Si vous autorisez le téléversement aux invités, vérifiez que la liste des formats autorisés ne contient aucune extension dangereuse et que les limites de taille sont strictes. Le type du fichier est vérifié d'après son contenu (partie 7), et les formats exécutables ou actifs dans le navigateur sont refusés même s'ils figurent dans les paramètres.

---

## 6. Formats pris en charge

Le système connaît 21 formats, et seuls ceux-ci peuvent être enregistrés dans les listes d'extensions :

* **Images** — `avif`, `gif`, `jpeg`, `jpg`, `png`, `webp`
* **Audio** — `flac`, `m4a`, `mp3`, `oga`, `ogg`, `opus`, `wav`
* **Vidéo** — `mp4`, `webm`
* **Documents** — `pdf`
* **Archives** — `7z`, `gz`, `rar`, `tar`, `zip`

À l'installation, tous les formats sont ouverts aux contenus. Les blocs « Forum », « Messages privés », « Sondages » et « Profil » ont accès aux images et aux archives `rar` et `zip`. Le reste s'active à la main. Un format absent de la liste ne peut pas être enregistré dans les paramètres, et un fichier dans un format non pris en charge s'affiche comme un simple lien.

Autoriser un format dans les paramètres ne remplit que la moitié de la condition. L'autre moitié est le contenu du fichier lui-même, dont traite la partie suivante.

---

## 7. Comment le type d'un fichier est déterminé

Le type est tiré du **contenu**. Le nom du fichier et l'en-tête de type envoyé par le navigateur ou par un serveur tiers n'influent pas sur la décision. L'extension ne fait que déclarer ce que le fichier prétend être, et la vérification répond si c'est vrai. Si ce n'est pas le cas, le fichier est refusé, même si son extension est autorisée par les paramètres.

La façon dont le serveur détermine le type, et ce qu'il écrit au journal quand une capacité lui manque, sont décrites à la fin de la page, dans la partie pour l'administrateur du serveur.

### Ce que le serveur doit avoir

| Composant | À quoi il sert | Obligatoire |
|---|---|---|
| `fileinfo` | le détecteur de type préféré | non, mais recommandé |
| GD | le décodage des images, leur réduction aux limites de la règle et la création des vignettes | oui, sans lui les images ne sont pas acceptées |
| cURL | le téléversement depuis un lien | oui, sans lui le champ du lien ne fonctionne pas |
| `zip` | une confirmation supplémentaire d'une archive ZIP par son propre lecteur | non |
| `zlib` | la décompression du flux GZ lors de la vérification | non |

Aucun des composants facultatifs n'élargit la liste des formats : sans eux, les mêmes fichiers sont vérifiés par l'analyse de leur structure.

### Refuser un fichier et manquer d'une capacité, ce n'est pas la même chose

| Message | De quoi il s'agit |
|---|---|
| **« Format de fichier non valide ! »** | le problème vient du fichier : son contenu n'est pas ce que le fichier prétend être, ou le format n'est pas autorisé par les paramètres du répertoire |
| **« Ce type de fichier ne peut pas être traité sur le serveur pour le moment ! »** | le problème vient du serveur : le composant nécessaire manque. Un autre fichier du même type n'y changera rien — la solution est d'installer le composant |
| **« La taille de l'image téléversée dépasse la limite autorisée ! »** | le problème vient de la taille de l'image. C'est une animation plus grande que les limites de la règle, une image à laquelle la mémoire de PHP ne suffit pas, ou une image qu'il faut réduire alors que le serveur n'écrit pas ce format. Les cas sont expliqués dans la partie 5, « Image plus grande que les limites » |

---

## 8. Fenêtre de l'éditeur

Le bouton du gestionnaire de fichiers dans la barre d'outils de l'éditeur ouvre une fenêtre avec un rail latéral de quatre rubriques :

| Rubrique | Ce qu'elle fait |
|---|---|
| **Téléverser sur le serveur** | accepte un fichier et l'insère comme image ou comme pièce jointe |
| **Adresse de l'image** | insère une adresse avec une description, toujours disponible |
| **Intégrer dans le texte** | encode l'image dans le texte lui-même, voir la partie 9 |
| **Mes fichiers** | le catalogue des fichiers déjà téléversés du module |

Une rubrique indisponible ne disparaît pas : elle s'estompe, reçoit un cadenas et explique pourquoi. La fenêtre s'ouvre sur la première rubrique disponible.

**Ce qui est visible dans « Mes fichiers »** — un membre et un invité ne voient que leurs propres fichiers, tandis que le modérateur du module les voit tous. Un invité est reconnu au jeton de sa session : les fichiers des autres ne lui apparaîtront donc pas, même par hasard.

**Combien sont visibles** — la vue compacte affiche les 6 derniers fichiers. S'il y en a davantage, la ligne « Les 6 derniers fichiers sur … sont affichés. » figure en dessous avec le nombre total. Le bouton « Ouvrir tout le catalogue » affiche toute la liste d'un coup, et elle défile sans pages. Le nombre total est limité par le paramètre du rôle concerné, dans la partie 5.

**Combien à la fois** — la rubrique « Téléverser sur le serveur » n'accepte pas plus de fichiers que n'en fixe « Fichiers par envoi ». Une sélection au-delà de ce nombre est refusée en entier, et la fenêtre nomme le paramètre et sa valeur.

**Actions** — l'insertion comme image ou comme pièce jointe, le téléchargement et l'aperçu dans la galerie. Le modérateur du module dispose en plus de la suppression et de la compression en ZIP, dans le même éventail et avec les mêmes marques que dans le panneau d'administration.

Contrairement au catalogue des téléversements, le quota du répertoire s'applique ici aussi. La fenêtre de l'éditeur publie les fichiers des visiteurs, et ils entrent dans le « Quota du répertoire ».

---

## 9. Intégration des images dans le texte

Le mode **« Intégrer dans le texte »** ne dépose rien sur le serveur : l'image est encodée en base64 et devient entièrement une partie du texte du contenu. Il en découle deux conséquences.

### La limite est fixée dans le code, et non par les paramètres

Une image intégrée ne peut pas dépasser **64 Ko** — c'est la constante `Parser::EMBEDMAX`. Une image au-delà de cette taille ne s'affiche pas : le système l'écarte lors de l'analyse du texte. Les paramètres ne changent pas cette limite, mais elle est la même dans tous les modules.

### Tous les champs ne peuvent pas contenir une image intégrée

En base64, 64 Ko de données binaires occupent environ 87 Ko de texte : tous les champs ne peuvent donc pas les contenir. C'est une séparation voulue.

**Champs où une image intégrée trouve sa place** — ceux où est stocké le contenu lui-même :

| Module | Champ |
|---|---|
| Types de contenu Node | Texte |
| Forum | Message |
| Commentaires, Messages privés | Texte |
| Courrier | Texte |

**Champs où elle ne trouve pas sa place** — les descriptions courtes (« Introduction » dans tous les modules), la signature du profil et le contenu d'un bloc.

La raison tient à la façon dont ces champs s'affichent. L'introduction est affichée par une requête de liste : sur une page de vingt contenus, il y en aura vingt. La signature se répète sous chaque message de l'auteur. Vingt images intégrées de 87 Ko, ce sont près de deux mégaoctets de balisage sur une seule page, qui de plus ne se met pas correctement en cache.

> [!TIP]
> Dans ces champs, **les images ne sont pas interdites — un seul moyen de les livrer l'est**. Téléversez l'image sur le serveur ou indiquez un lien : le champ recevra une adresse courte, et le navigateur téléchargera l'image une seule fois et la réutilisera à chaque répétition.

---

## 10. Souris et clavier

Les deux écrans — le catalogue comme la fenêtre de l'éditeur — se comportent comme un gestionnaire de fichiers de bureau.

* **Bouton droit** : ouvre l'éventail de l'objet que survole le pointeur, à l'endroit même du pointeur.
* **Ctrl + clic** : marque ou démarque un objet ; **Maj + clic** : toute la plage. Un clic de marquage ne quitte pas le répertoire et ne change pas l'objet dont les propriétés s'affichent à droite.
* **Flèches** : passent d'un objet à l'autre ; **Début** et **Fin** : vont au début et à la fin ; **Espace** : marque. **Entrée** fait la même chose qu'un clic : elle ouvre le répertoire dans le panneau d'administration et insère l'objet dans la fenêtre de l'éditeur.
* **Glisser-déposer** : il en existe deux sortes. Un fichier du bureau déposé sur le navigateur part dans le répertoire affiché. Un objet de la liste déposé sur un répertoire y est déplacé — le formulaire de déplacement s'ouvre avec la cible déjà renseignée.
* **Échap** : ferme la fenêtre de l'éditeur, mais un éventail ouvert intercepte cette touche avant elle.

Un bref récapitulatif de ces touches s'ouvre sur le signe **« i »** au bout de la barre d'outils — dans le catalogue comme dans la fenêtre de l'éditeur. Sur un écran tactile, ce signe est absent.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il répond « Le champ « … » accepte un nombre de … à …. », et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut. Une taille en MB accepte une valeur décimale jusqu'aux centièmes.

| Champ | De | À | Champ vide |
| --- | --- | --- | --- |
| Largeur par défaut de la pièce jointe, insérée dans [width] | 1 | 10000 | 640 |
| Hauteur par défaut de la pièce jointe, insérée dans [height] | 1 | 10000 | 360 |
| Taille d'un fichier, MB | 0,01 | 1000000 | 5 |
| Largeur maximale de l'image, en pixels | 1 | 100000 | 4096 |
| Hauteur maximale de l'image, en pixels | 1 | 100000 | 4096 |
| Fichiers par envoi | 1 | 1000 | 10 |
| Quota du répertoire, MB | 0,01 | 1000000 | 512 |
| Largeur de la vignette, en pixels | 1 | 10000 | 320 |
| Fichiers dans la fenêtre de l'éditeur : modérateur | 0 | 1000000 | 0 |
| Fichiers dans la fenêtre de l'éditeur : utilisateur | 0 | 1000000 | 0 |
| Fichiers dans la fenêtre de l'éditeur : invité | 0 | 1000000 | 0 |

---

## Pour l'administrateur du serveur et le développeur

### Adresses IPv6 lors du téléversement depuis un lien

* **Liste des adresses IPv6 autorisées** — le système ne contacte que les adresses dont l'IANA a confié le préfixe à l'un des registres régionaux. L'espace non attribué est réservé à un usage futur, et toute connexion vers lui est refusée. La liste est livrée avec le système et se met à jour avec lui.
* **Si un lien est refusé sans raison visible** — ouvrez `storage/logs/file.log`. Un refus selon cette règle s'écrit sous la forme de la ligne `Remote address refused by the address policy`, avec le nom d'hôte et l'adresse. Une adresse locale ou privée dans la ligne signifie que tout fonctionne comme prévu.
* **Comment vérifier la liste** — l'outil `php tools/ipv6-registry-check.php` compare la liste au registre de l'IANA et affiche les préfixes manquants. Il n'existe que dans le dépôt de SLAED, car le dossier `tools/` n'entre pas dans l'archive de la version. Un préfixe s'ajoute par une ligne dans le tableau `ALLOWSIX` du fichier `core/classes/upload.php`. L'outil lui-même ne modifie rien, car cette liste décide où le serveur a le droit d'aller.

### Règles du serveur pour Apache et Nginx

> [!NOTE]
> **Nginx et IIS ne lisent pas `.htaccess`.** Sur ces serveurs, ces règles, y compris l'acheminement des erreurs vers la page du CMS, se définissent dans la configuration du serveur lui-même. Pour Nginx, ajoutez les règles ci-dessous au bloc `server` ; le fichier livré `nginx.conf.example` les contient déjà.

```nginx
fastcgi_intercept_errors off;
error_page 400 401 402 403 404 500 503 /index.php?error=$status;
error_page 502 504 /error.html;
```

Sans cela, en cas d'erreur, le visiteur verra la page standard du serveur web, et non la page mise en forme de SLAED.

> [!IMPORTANT]
> La directive `fastcgi_intercept_errors off` est obligatoire. Sinon, Nginx intercepte la réponse de PHP, remplace la page d'erreur par la sienne et retire l'en-tête `Cache-Control: no-store`, et l'erreur peut se retrouver en cache. Sur Apache, ce comportement se définit par les directives `ErrorDocument`, déjà présentes dans le `.htaccess` standard.

* **Les erreurs que renvoie PHP** (`400 401 402 403 404 500 503`) vont vers `/index.php?error=NNN`, et c'est le moteur lui-même qui dessine la page. Les codes sont vérifiés d'après une liste du noyau : on ne peut donc pas falsifier le statut par `?error=`.
* **Les codes `502` et `504`** signifient que PHP n'est pas disponible : ils renvoient donc un fichier distinct, `public/error.html`. Il est autonome : les styles, les icônes et le logo y sont intégrés, et il s'ouvre même quand les autres fichiers sont indisponibles.

Exemples de règles. Les règles `RewriteRule` s'ajoutent **strictement après** les lignes `RewriteEngine On` et `RewriteBase /`.

Protection contre le hotlinking, remplacez `slaed\.net` par votre domaine :

```apache
RewriteCond %{HTTP_REFERER} !^https?://(www\.)?slaed\.net/ [NC]
RewriteRule \.(jpe?g|gif|png|webp)$ - [F,L]
```

Redirection depuis `www` et vers HTTPS :

```apache
RewriteCond %{HTTP_HOST} ^www\.(.*) [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]

RewriteCond %{HTTPS} off
RewriteRule (.*) https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
```

Masquer la version du serveur et interdire le listage des dossiers, à n'importe quel endroit du fichier :

```apache
ServerSignature Off
Options All -ExecCGI -Indexes -Includes +FollowSymLinks
```

La compression et les durées de cache du navigateur sont déjà activées dans le `.htaccess` standard, et figurent pour Nginx dans `nginx.conf.example`. Chaque adresse de style ou de script que le système écrit dans la page porte la version de son contenu : `templates/aurora/assets/css/theme.css?v=0a5af6e4ae`. Le navigateur garde un tel fichier un an sans interroger de nouveau le serveur, et un fichier modifié reçoit une nouvelle adresse. Tout le reste du contenu statique est gardé une semaine, puis comparé avec le serveur. Les pages du site ne sont jamais mises en cache.

> [!IMPORTANT]
> Les versions des adresses sont prises dans le cache de configuration `config/local.php`. Si un fichier de thème ou de plugin est remplacé, supprimez `config/local.php` ou enregistrez n'importe quels paramètres dans le panneau d'administration. Sinon, la page continuera d'écrire l'ancienne version, et les visiteurs garderont l'ancien fichier.

### Mémoire pour les images

Mémoire nécessaire à un téléversement, avec une réserve de 4 Mo :

| Image | Limites | Mémoire |
|---|---|---|
| JPEG 12 Mpx, 4032 × 3024 | 4096 × 4096, image dans les limites | 51 Mo |
| JPEG 12 Mpx, 4032 × 3024 | 1920 × 1920 | 63 Mo |
| PNG 12 Mpx avec transparence, 4032 × 3024 | toutes | 98 Mo |
| JPEG 24 Mpx, 5712 × 4284 | 4096 × 4096 | 153 Mo |
| JPEG 48 Mpx, 8064 × 6048 | 4096 × 4096 | 241 Mo |

Cette mémoire doit être libre sous la limite `memory_limit`, en plus de ce que la requête occupe déjà. Avec `memory_limit = 128M`, une photo de 12 Mpx passe, mais une photo de 24 Mpx avec des limites de 4096 × 4096 est déjà refusée. Si la limite est levée (`-1`), le calcul se fait comme pour 128 Mo. La vérification se fait d'après l'en-tête du fichier, avant le décodage : une image trop grande reçoit donc un refus au lieu d'interrompre la requête.

### Comment le serveur détermine le type d'un fichier

#### Le détecteur préféré — l'extension PHP `fileinfo`

C'est **`fileinfo`** qui examine le fichier en premier — l'extension standard de PHP avec une base de signatures. C'est la méthode préférée, et il vaut la peine de la garder installée sur le serveur. La base de signatures connaît plus de formats que n'en a besoin cette section, se met à jour avec les bibliothèques système du serveur et n'exige rien de propre au site.

Elle s'active par la ligne `extension=fileinfo` dans `php.ini`. On peut vérifier l'installation dans la sortie de `php -m` ou sur la page `phpinfo()` — un bloc `fileinfo` doit y figurer. Le panneau d'administration n'a pas de paramètre à part pour cela : le système prend lui-même la meilleure méthode disponible.

> [!IMPORTANT]
> Si `fileinfo` a nommé un type qui ne correspond pas à l'extension déclarée, le fichier est refusé aussitôt. La seconde méthode n'est alors pas consultée : une non-correspondance est une réponse, et non une raison de chercher un autre avis.

#### Le détecteur de secours — l'analyse de la structure du format

Quand `fileinfo` est absent du serveur, ne s'ouvre pas ou n'a pas pu nommer le type, c'est l'analyse intégrée qui prend le relais. Elle ne compare pas les premiers octets à une liste de signatures. Pour chacun des 21 formats, le système parcourt sa propre structure et exige que tout ce que le format doit avoir concorde.

| Format | Ce qui est analysé |
|---|---|
| Images | le marqueur de type dans l'en-tête et le décodage réussi des pixels eux-mêmes |
| `mp3` | la balise ID3v2 d'après sa propre longueur, puis deux trames MPEG consécutives du même format |
| `wav` | la chaîne de blocs RIFF avec les blocs obligatoires `fmt ` et `data` dans les limites du fichier |
| `flac` | la chaîne de métablocs avec le bloc obligatoire d'informations sur le flux |
| `ogg`, `oga`, `opus` | la première page Ogg avec sa somme de contrôle et le codec Vorbis, Opus ou FLAC |
| `m4a`, `mp4` | les boîtes ISO BMFF : le type de fichier avec une marque admise et une piste du bon genre — audio pour `m4a`, vidéo pour `mp4` |
| `webm` | l'en-tête EBML avec le type de document `webm` et le segment qui le suit |
| `pdf` | la version dans la zone d'en-tête et la marque de fin de document dans la zone finale |
| `zip` | la fin du répertoire central, le nombre d'entrées et les liens vers les en-têtes locaux |
| `rar` | le marqueur de génération et la chaîne de blocs dans les limites du fichier |
| `gz` | l'en-tête de chaque membre et la décompression du flux comparée à sa somme de contrôle et à sa longueur |
| `7z` | l'en-tête de départ comparé à sa somme de contrôle, et l'en-tête suivant comparé à la sienne |
| `tar` | les sommes de contrôle des en-têtes de 512 octets, l'alignement des données et deux blocs nuls à la fin |

Le fichier est lu par portions, sans être chargé entièrement en mémoire : sa taille n'influe pas sur la consommation de mémoire. Les conteneurs très longs — une archive de milliers de membres, une vidéo fragmentée — sont analysés jusqu'à une profondeur limitée et vérifiés en plus par la fin du fichier. Le but de l'analyse est de prouver le format, et non de recompter chaque membre.

### Les causes dans le journal

Une capacité manquante s'écrit dans `storage/logs/error_file.log` sous la forme de la ligne `Upload capability missing on this build` avec le champ `reason` :

| `reason` | Ce que cela signifie |
|---|---|
| `fileinfo_missing` | l'extension `fileinfo` est absente de la compilation de PHP — l'analyse de la structure prend le relais |
| `fileinfo_init_failed` | l'extension est présente, mais n'ouvre pas la base de signatures — l'analyse de la structure prend le relais |
| `decoder_missing` | GD n'a pas de décodeur pour ce format d'image — le fichier est refusé |
| `encoder_missing` | GD a un décodeur pour ce format, mais pas d'encodeur — une image plus grande que les limites est refusée, une image dans les limites est acceptée |
| `curl_missing` | cURL est absent — le téléversement depuis un lien est impossible |

Les lignes `fileinfo_missing` et `fileinfo_init_failed` ne signifient pas un refus de téléversement : elles indiquent que le serveur fonctionne sans le détecteur préféré, et c'est une raison de l'installer.
