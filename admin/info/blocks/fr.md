# Blocs et bannières

Le module **Blocs et bannières** fournit les outils de gestion des éléments structurels de la mise en page : les blocs standard et les blocs libres. Vous pouvez afficher du code HTML, intégrer des fichiers PHP exécutables et des flux RSS à des positions données du site, ou les afficher par une balise dans un texte écrit par l'administrateur avec un accès complet.

---

## 1. Accueil

La liste de tous les blocs créés, groupés par position. Au-dessus du tableau s'affiche un encadré d'aide sur la gestion de l'ordre et sur les blocs libres.

**Groupes de la liste** — des lignes d'en-tête pour les quatre positions : *Gauche*, *Droite*, *Au centre en haut*, *Au centre en bas*. Les blocs libres sont réunis dans un groupe à part, à la fin de la liste. L'en-tête d'un groupe est cliquable : un clic replie ou déplie ses blocs (les icônes en forme de flèche à droite indiquent l'état ; le choix est mémorisé dans le navigateur).

**Colonnes du tableau :**
* **№** — le numéro du bloc. On l'écrit dans la balise `[block=numéro]`.
* **Titre** — le nom du bloc. L'icône `i` à côté du nom affiche une aide contextuelle : « Nom », « Langue » si elle est définie, et « Temps restant ». La dernière ligne indique le reste de la durée, « Illimité » ou « Expiré ».
* **Type** — le genre de contenu (`HTML`, `Fichier` ou `RSS/RDF`, `Système`). Deux mentions peuvent figurer à côté. **« Fichier du bloc absent »** signifie que le fichier du champ « Nom de fichier » n'existe pas dans le dossier `blocks/`, et le chemin s'affiche au survol. **« Page inexistante »** signifie que parmi les emplacements d'affichage figure une valeur à laquelle ne correspond aucune page du site, par exemple le nom d'un module supprimé. Au survol, cette mention affiche ces valeurs. L'administrateur décide quoi en faire dans le formulaire de modification du bloc.
* **Accès** — le niveau d'accès (Tous les visiteurs, Seuls les utilisateurs, Seuls les administrateurs, Seuls les invités).
* **Position** — l'ordre d'affichage au sein du groupe. La cellule contient une poignée de glisser-déposer et le numéro. Pour les blocs libres, une pastille « Bloc libre » avec une icône de vent remplace le numéro. Pour un bloc libre fixe, la pastille porte une icône d'épingle, et l'info-bulle au survol le nomme « Bloc libre fixe ». La position et l'ordre ne s'appliquent pas aux blocs libres.
* **Statut** — une icône d'état. L'en-tête de la colonne porte aussi une icône au lieu d'un mot. Une coche verte signifie que le bloc est actif, un cercle gris barré qu'il est désactivé. Le mot s'affiche dans l'info-bulle. Un bloc dont la durée a expiré apparaît désactivé. Le statut se change par l'éventail « Options ».
* **Options** — le bouton « ⋯ » déploie un éventail d'actions par-dessus la ligne (sans recouvrir les lignes voisines) : *« Édition complète »*, *« Désactiver »* ou *« Activer »*, *« Suppression d'un objet »*. Un bloc système n'a pas de suppression.

**Changement de l'ordre** — maintenez la poignée de la colonne « Position » et faites glisser la ligne à sa nouvelle place. Le glisser-déposer ne fonctionne qu'au sein de son groupe ; si vous tentez de la déplacer dans un autre groupe, la ligne cible s'affiche en rouge. Le nouvel ordre est enregistré aussitôt, sans rechargement de la page, la ligne enregistrée s'illumine d'un éclair vert, et les numéros sont recalculés automatiquement.

Dans chaque groupe, les numéros se suivent toujours à partir de 1. Un nouveau bloc se place à la fin de sa position. Un bloc déplacé dans une autre position par le formulaire de modification y prend son ancien numéro (ou la dernière place, s'il y a moins de blocs), et la position quittée se resserre. Après la suppression d'un bloc, les numéros de sa position se resserrent aussi.

Le bouton **« Tri »** de l'encadré d'aide au-dessus du tableau renumérote les blocs des quatre positions à partir de 1. Il sert quand les numéros se sont décalés après une modification manuelle de la base.

> [!NOTE]
> Le statut se change par l'éventail « Options » sans rechargement de la page. L'icône de la colonne « Statut » bascule aussitôt, une notification avec « Annuler » apparaît en bas, et la modification part au serveur au bout de 10 secondes. La suppression fonctionne de la même façon. La ligne disparaît aussitôt, et « Annuler » la rétablit tant que les 10 secondes ne sont pas écoulées. Le changement d'ordre par glisser-déposer se fait lui aussi sans rechargement.

---

## 2. Ajouter

La création d'un nouveau bloc (HTML, RSS) ou le rattachement d'un fichier existant de `blocks/`.

* **Titre** — le nom du bloc, obligatoire, jusqu'à 60 caractères. Les constantes de langue du système sont admises (par exemple, `_LOGIN`, `_SEARCH`).
* **Lien du flux RSS** — l'adresse du flux d'actualités, jusqu'à 200 caractères. Le bloc lit le flux d'une nouvelle adresse à l'enregistrement. S'il est illisible, le bloc n'est pas enregistré et le formulaire reste ouvert avec l'avertissement « Problème avec le fichier RSS : vérifiez le lien ! » Si c'est le flux de l'ancienne adresse qui est illisible, le bloc est enregistré avec l'ancien texte du flux.
* **Flux RSS** — la liste des flux prêts à l'emploi. L'option « Standard » prend l'adresse du champ « Lien du flux RSS », un flux de la liste la remplace. Pour un bloc ordinaire, laissez « Standard » et un lien vide, et le bloc affiche alors le champ « Contenu ».
* **Intervalle d'actualisation** — la fréquence d'analyse du flux RSS (de 30 min à 24 heures).
* **Nom de fichier** — le choix d'un fichier du dossier `blocks/`. À l'ajout, la liste contient les fichiers qui ne sont rattachés à aucun bloc, ainsi que `node.php`, qui se rattache à un nombre quelconque de blocs. L'option « Aucun » laisse le bloc sans fichier. Dans le formulaire de modification d'un bloc fichier, la liste contient tous les fichiers du dossier, sans l'option « Aucun » : un bloc fichier reste un bloc fichier. N'y choisissez pas un fichier déjà rattaché à un autre bloc. Si un fichier et un flux RSS sont tous deux choisis, le bloc devient un bloc fichier et l'adresse du flux n'est pas enregistrée. Si le fichier du bloc n'existe pas sur le serveur, les visiteurs et les administrateurs des modules ne voient pas le bloc. À sa place, l'administrateur avec un accès complet voit « Il y a un problème avec ce bloc ! » Dans le formulaire de modification, un tel bloc reçoit un avertissement, et le fichier disparu reste sélectionné avec la mention « Fichier du bloc absent » tant que vous n'en choisissez pas un autre.
* **Type** (uniquement pour le bloc de contenus `node.php`, dans le formulaire de modification) — les types de contenu dont le bloc tire son flux. On peut cocher un type, plusieurs ou aucun. La liste contient les types dont les paramètres activent les blocs. Sans coche, le flux est constitué de tous ces types. En dessous figurent **Voir** (« Nouvelles » ou « Accueil », c'est-à-dire les contenus marqués pour la page d'accueil) et **Nombre dans la liste**, un nombre de 1 à 50. Un nouveau bloc prend tous les types, l'affichage « Nouvelles » et 10 lignes. Le bloc n'enregistre pas un nombre hors de ces limites et répond « Il y a un problème avec ce bloc ! » Il répond de même à l'affichage « Accueil » si « Page d'accueil » est désactivée dans les paramètres d'un type coché.
* **Contenu** — le texte du bloc en Markdown, dans un éditeur avec aperçu. Il est enregistré tel qu'il a été saisi ; les balises HTML hors de `[usehtml]` s'affichent comme du texte. Le champ contient 64 Ko, et les images intégrées n'y tiennent pas : téléversez l'image sous forme de fichier. Un bloc sans contenu, sans fichier et sans RSS n'est pas enregistré — ni à l'ajout, ni à la modification : le formulaire se rouvre avec le texte saisi et nomme la cause. À l'ajout, un flux RSS qui n'a pas pu être lu entraîne le même refus.
* **Position** — l'une des quatre positions de la page : *Gauche*, *Au centre en haut*, *Au centre en bas*, *Droite* (comme dans la liste « Accueil »).
* **Afficher le bloc dans les modules** — le choix des pages précises où le bloc s'affichera. Un bloc sans aucune coche s'affiche sur toutes les pages.

  **Ce que contient la liste.** Les modules du site, chaque type de contenu à part (« Nouvelles », « Répertoire de fichiers », « Documentation » et d'autres) et les pages du constructeur de site qui ont leur propre adresse. Un bloc coché pour un type s'affiche sur les pages de ce type ; coché pour une page du constructeur, sur cette page elle-même. L'info-bulle du nom indique le genre et le code, c'est-à-dire le module, le type ou la page du constructeur nommée `page-<numéro>`. Une page du constructeur qui contient un module répond par le nom de son module.

  **Page inexistante.** Une valeur à laquelle ne correspond aucune page du site figure cochée dans la liste, avec le genre « Page inexistante », et un avertissement s'affiche au-dessus du formulaire. Décochez-la, et la valeur disparaîtra à l'enregistrement, ou bien conservez-la.

  À la fin de la même liste se trouvent des interrupteurs spéciaux :
  * **Accueil** — afficher le bloc aussi sur la page d'accueil, en plus des pages cochées. Sans cette coche, un bloc avec des pages cochées n'apparaît pas sur la page d'accueil. Cette coche seule affiche le bloc uniquement sur la page d'accueil.
  * **Seulement sur la page d'accueil** — afficher le bloc *exclusivement* sur la page de démarrage du site. Les coches des pages de la liste ne sont alors pas enregistrées.
  * **Dans tous les modules** — afficher le bloc sur toutes les pages. Les coches des pages de la liste ne sont alors pas enregistrées. Avec « Seulement sur la page d'accueil », c'est « Seulement sur la page d'accueil » qui s'applique.
  * **Tous sauf les modules cochés** — inverse le sens des coches, et le bloc s'affichera partout, *sauf* dans les modules cochés. Avec « Seulement sur la page d'accueil », le bloc s'affiche partout, sauf sur la page d'accueil.
  * **Bloc libre** — exclut le bloc de l'affichage automatique des positions. Il ne s'affiche que par une balise (voir « Genres de blocs »). Les autres coches ne sont enregistrées que si « Bloc libre fixe » est coché aussi.
  * **Bloc libre fixe** — un bloc libre qui, affiché par une balise, tient compte en plus des restrictions de la liste des modules et des interrupteurs ci-dessus. Il se coche avec « Bloc libre ».
* **Langue** — la langue du site dans laquelle le bloc s'affiche, ou « Tous ». Le champ apparaît quand le site est multilingue.
* **Activer ?** — activer (Oui) ou désactiver (Non).
* **Durée, en jours** — le nombre de jours pendant lesquels le bloc reste actif, 3650 au plus. `0` signifie sans limite. Pour un bloc dont la durée court, le champ est vide, et le texte d'aide en dessous indique ce qui reste. Un champ vide garde la durée, `0` la supprime, un nombre fixe une nouvelle durée à partir du jour de l'enregistrement. Activer un bloc dont la durée a déjà expiré supprime cette durée.
* **Après l'expiration** — ce que fait le site du bloc une fois la durée écoulée : « Désactiver » ou « Supprimer ». L'action s'exécute au premier affichage d'une page où le bloc apparaît : à sa position ou par une balise.
* **Qui peut le voir ?** — à qui le site montre le bloc : « Tous les visiteurs », « Seuls les utilisateurs », « Seuls les administrateurs » ou « Seuls les invités ». L'administrateur avec un accès complet voit le bloc quelle que soit la valeur.

Le bouton **« Créer »** enregistre le bloc et ouvre la liste avec le message « Les modifications ont été enregistrées avec succès. »

> [!TIP]
> L'administrateur avec un accès complet insère le code des bannières, les scripts des régies publicitaires, les compteurs d'analyse et tout balisage HTML libre dans le champ **Contenu**, à l'intérieur de `[usehtml]…[/usehtml]` — sans fichier de bloc séparé.

---

## 3. Créer

Sert à créer rapidement des fichiers de blocs PHP et HTML directement depuis le panneau d'administration (dans le dossier `blocks/`).

* **Nom de fichier** — le nom du fichier en lettres latines, jusqu'à 200 caractères. Le nom garde les lettres, les chiffres, « _ » et « - », les autres signes sont retirés, et l'extension `.php` s'ajoute d'elle-même.
* **Type** — `PHP` ou `HTML`.

Un clic sur « Créer » ouvre un éditeur de code pleine page avec coloration syntaxique pour saisir le corps du script (ou le balisage HTML). Après l'enregistrement, la liste des blocs s'ouvre avec le message « Le fichier a été enregistré avec succès. », et ce fichier peut être choisi dans l'onglet « Ajouter ». Si le fichier n'a pas pu être écrit, l'onglet « Code » s'ouvre avec le message « Une erreur s'est produite lors de l'écriture du fichier ! »

Si un fichier de ce nom existe déjà, l'éditeur s'ouvre vide, avec un avertissement au-dessus. L'enregistrement remplacera tout le contenu de ce fichier.

> [!CAUTION]
> En écrivant le code PHP d'un bloc fichier :
> Pour afficher des informations à l'écran, utilisez la concaténation de la variable **`$content .= 'Votre balisage';`**. **N'utilisez en aucun cas** les fonctions d'affichage standard `echo`, `print` ou `printf` directement dans le corps du fichier PHP du bloc — cela casserait la structure d'affichage de la mise en page du thème du site.

> [!NOTE]
> L'éditeur ne reçoit que le corps du bloc : l'enveloppe technique — l'en-tête du fichier et la protection contre l'accès direct `if (!defined('BLOCK_FILE')) { ... }` — est ajoutée automatiquement par le système à l'enregistrement. Pour le type `HTML`, le contenu est enregistré dans la construction `<<<BLOCKHTML ... BLOCKHTML;`. Si vous créez un fichier de bloc à la main (par FTP), vous devez ajouter vous-même la protection `BLOCK_FILE`.

Le fichier du bloc est écrit avec une version. S'il a été modifié pendant que l'éditeur était ouvert, l'enregistrement est refusé et votre texte reste dans le formulaire. Un avertissement apparaît au-dessus du formulaire, et un nouvel enregistrement écrira votre texte par-dessus la modification de l'autre personne. Un code vide n'est pas enregistré. Le formulaire reste ouvert avec un avertissement, et le fichier n'est ni créé ni modifié.

---

## 4. Code

L'éditeur de code source intégré pour les blocs fichiers existants.
* **Nom de fichier** — la liste déroulante des fichiers du répertoire `blocks/` qui ne sont rattachés à aucun bloc : un fichier choisi dans un bloc n'apparaît pas ici.

Le bouton « Enregistrer » sous la liste ouvre le fichier choisi dans l'éditeur de code pour le modifier directement. Cette fonction évite de se connecter par FTP pour de petites modifications. Au-dessus de l'éditeur, la ligne **Nom de fichier** indique le fichier ouvert par son chemin depuis la racine du projet (`blocks/<fichier>`).

---

## 5. Modification d'un bloc

Le formulaire de modification s'ouvre par « Édition complète » dans les « Options » d'une ligne de la liste « Accueil ». Il se trouve dans la fenêtre **Bloc**. Dans son en-tête, le titre du bloc suit le nom de la fenêtre, et à droite figure une pastille avec le genre : « Bloc HTML », « Bloc fichier » ou « Bloc RSS ». Le formulaire ne contient que les champs de ce genre. Pour un bloc HTML, c'est « Contenu », pour un bloc fichier « Nom de fichier », pour un bloc RSS « Lien du flux RSS » et « Intervalle d'actualisation ». Les autres champs sont les mêmes que dans l'onglet « Ajouter ». Le bouton « Enregistrer » ouvre la liste des blocs avec le message « Les modifications ont été enregistrées avec succès. »

---

## 6. Annonce sur la page d'accueil

Une annonce pour les visiteurs est un bloc ordinaire. Dans l'onglet « Ajouter », définissez :

* **Titre** et **Contenu** — le sujet et le texte de l'annonce ;
* **Position** — *Au centre en haut* : le bloc se place au-dessus du contenu de la page ;
* **Afficher le bloc dans les modules** — *Seulement sur la page d'accueil* ;
* **Durée, en jours** — combien de jours afficher l'annonce, `0` — sans limite ;
* **Après l'expiration** — *Désactiver*, pour que le bloc reste désactivé dans la liste, ou *Supprimer* ;
* **Qui peut le voir ?** — par exemple, *Seuls les invités* pour inviter à s'inscrire ; **Langue** — sur un site multilingue.

> [!TIP]
> Un bloc central n'est visible que là où le champ **Blocs centraux** de la page laisse passer sa zone. La page d'accueil d'un nouveau site affiche les deux zones. Le champ se modifie dans les paramètres de la page, dans le **Constructeur de site**. Pour un module sans page du constructeur, ce champ se trouve dans ses paramètres, dans la section **Modules**.

---

## 7. Genres de blocs

### Blocs standard

Ils sont liés de façon fixe aux positions du modèle du thème (Gauche, Droite, Au centre en haut, Au centre en bas). La visibilité, les droits, les durées d'affichage et le rattachement aux modules se gèrent par les champs standard du panneau d'administration. L'apparence de tous les blocs est définie par un seul fragment du thème, il n'y a pas de modèles séparés par position (pour l'auteur du thème : `fragments/block-all.html`).

Sur le site, chaque bloc porte une **roue dentée** à droite de son en-tête — seul l'administrateur avec un accès complet la voit. Elle déploie trois actions. **Configurer** ouvre le formulaire du bloc ici, **Désactiver** retire le bloc du site, **Supprimer** le supprime après confirmation. Un bloc système n'a pas de suppression. Après la désactivation ou la suppression, la liste des blocs s'ouvre avec le résultat. Le bloc « Sondage » a une seule roue dentée. Elle contient d'abord la modification et la suppression du sondage lui-même, puis les actions du bloc. Le bloc « Administration » n'a pas de roue dentée, il a son propre pupitre. Un bloc qui a sa propre pastille en direct, par exemple « Informations utilisateur », place la roue dentée à gauche de la pastille.

Un sous-genre particulier — les **blocs système** (type `Système` dans la liste) : des blocs intégrés au noyau, par exemple « Administration » et « Bloc utilisateur ». Leur contenu est généré par le système ; leur position, leur ordre, leurs droits et leur statut se gèrent comme pour les blocs ordinaires. Un bloc système ne peut être supprimé ni ici, ni dans le **Constructeur de site** : on peut seulement le désactiver. Son genre ne change pas : un fichier ou une adresse de flux envoyés avec le formulaire ne sont pas enregistrés, et un contenu vide n'est pas un motif de refus.

Le bloc « Administration » se distingue de deux façons. Il n'est visible que des administrateurs et, sur le site, se place toujours **en premier dans sa colonne**, quel que soit son ordre. La colonne, l'activation, les pages d'affichage et la langue sont toutefois définies par sa ligne. Dans le panneau d'administration, il figure sur la page d'accueil et, quand le menu flottant est désactivé dans les « Options », sur chaque page du panneau. Sinon, il n'y aurait ni liens personnels ni « Observation » hors de la page d'accueil. Il contient un récapitulatif des visiteurs sous forme d'anneau de parts, et les touches « Panneau d'administration », « Observation », « Mettre à jour », « Site » (dans le panneau d'administration), « Liens personnels » et « Se déconnecter ». Sur le site s'y ajoute la touche « Cette page dans le panneau », si la page ouverte a une section du panneau d'administration et que l'administrateur a le droit de l'ouvrir. Elle mène à la modification du contenu ouvert, à la liste de son type ou au panneau du module.

**Observation** — une fenêtre de l'administrateur avec un accès complet. Elle s'ouvre par l'anneau du récapitulatif et par la touche avec le pouls, et l'administrateur des modules ne voit que le récapitulatif. La fenêtre montre combien de visiteurs se trouvent en ce moment sur le site, combien de pages ils ont ouvertes et de combien de pays ils viennent. On y trouve aussi la barre des parts, la liste « Qui et où », les pages les plus ouvertes et les pays. La liste « Qui et où » affiche le nom, la page ouverte, l'IP avec le pays et l'heure de la dernière action. Un interrupteur en haut ne laisse dans la liste qu'un seul type de visiteurs. Les robots figurent dans la liste sous les mêmes noms que dans les statistiques, par exemple `No Sec-Fetch`. Les requêtes du système lui-même avec l'agent `SLAED/` et les appels du planificateur par Cron ne figurent pas dans la fenêtre, car ils n'enregistrent pas de session. La fenêtre ne prend que les sessions en cours, elle n'a pas d'historique. Tant qu'elle est ouverte et que l'onglet est visible, les données se mettent à jour selon l'intervalle « Blocs en direct du panneau » de « Configuration » (10 secondes par défaut). La pastille en direct de la barre de la fenêtre met la mise à jour en pause et indique quand elle a eu lieu. La fenêtre se déplace par son titre et s'agrandit, et « Statistiques » dans le pied de la fenêtre mène au module des statistiques.

**Liens personnels** — les liens du champ de contenu du bloc. Seuls les administrateurs avec un accès complet les voient, et chacun s'ouvre dans un nouvel onglet. Un lien s'écrit en Markdown, un par ligne de liste, sous la forme `- [Nom](adresse "Info-bulle")`. L'info-bulle est facultative. Un lien HTML `<a href="adresse">Nom</a>` est lu aussi. Dans l'adresse et l'info-bulle, `[homeurl]` est remplacé par l'adresse du site du paramètre « Adresse du site » (`https://example.com`), et `[host]` par son nom sans le protocole (`example.com`). Ainsi, un lien de vérification du site dans un service externe mène toujours à ce site, par exemple `- [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=[homeurl])`. `[admin]` est remplacé par l'adresse du panneau d'administration de ce site avec son vrai nom de fichier, c'est pourquoi on écrit une section du panneau sous la forme `- [Base de données]([admin]?name=database)`, et non avec `admin.php`. Un lien de la forme `javascript:OpenWindow('adresse', …)` devient un lien ordinaire vers cette adresse, et une adresse sans `/` initial est lue depuis la racine du site. Si un lien mène à un fichier du site qui n'existe pas sur le serveur, il est marqué « Fichier absent », et un point orange apparaît sur la touche « Liens personnels ». Le reste du HTML du champ, hors liens, ne s'affiche pas dans le bloc.

### Blocs libres

Un genre de blocs particulier. Un bloc libre est exclu de l'affichage automatique des positions et ne s'affiche que là où une balise d'insertion est placée dans le contenu.
Pour qu'un bloc devienne libre, cochez l'interrupteur `Bloc libre` dans le tableau « Afficher le bloc dans les modules » lors de son ajout ou de sa modification.

Un bloc libre peut s'afficher de deux façons — par une balise dans le contenu et par une balise dans le modèle du thème. Dans les deux cas, `id` est le numéro du bloc de la colonne « № » de la liste (pour les blocs fichiers, c'est l'ID de leur entrée dans la liste).

**1. Balise spéciale dans le contenu :** `[block=id]`

L'une des balises spéciales du balisage du contenu (la liste complète se trouve dans l'aide de la section « Configuration », partie « Balisage du contenu »). La balise affiche le bloc dans n'importe quel texte du site, par exemple dans un contenu, sur une page ou dans un message du forum. Seul l'**administrateur avec un accès complet** peut l'écrire, comme `[usehtml]` et `[usephp]`. Chez tous les autres, la balise est retirée à l'enregistrement, si bien que l'auteur d'un message du forum ou d'un commentaire ne peut pas placer de bloc. Une balise entre accents graves ou dans un bloc de code reste du texte.

**2. Balise dans le modèle du thème :** `{% freeblock id %}`

Elle se place dans les fichiers HTML du thème (`public/templates/theme/layouts|partials|fragments/*.html`) — là où le bloc est nécessaire dans la mise en page elle-même, hors des positions standard.

Exemple : `{% freeblock 42 %}` dans `layouts/app.html` affichera le bloc d'ID 42 sur toutes les pages qui utilisent cette mise en page.

Les deux balises utilisent le même mécanisme d'affichage et les mêmes règles (voir ci-dessous) ; seul un ID numérique est admis. Ne confondez pas `{% freeblock id %}` avec la construction `{% block nom %}` — celle-ci relève de l'héritage des mises en page du moteur de modèles et n'a aucun rapport avec les blocs du site.

> [!IMPORTANT]
> Un bloc marqué comme `Bloc libre` est exclu de l'affichage automatique du site : il cesse de s'afficher à sa position, quels que soient les paramètres. À l'affichage par n'importe quelle balise s'appliquent le statut d'activité, la durée de validité, le rattachement à une langue et les droits « Qui peut le voir ? » ; pour un `Bloc libre fixe`, les restrictions de la liste des modules s'appliquent en plus. Si le bloc n'existe pas, est désactivé ou inaccessible selon ces conditions — la balise n'affiche rien, sans message d'erreur.

> [!NOTE]
> Les balises ne sont pas traitées dans le contenu des blocs eux-mêmes. La balise `[block=id]` dans un bloc HTML et la balise `{% freeblock id %}` dans le modèle d'apparence d'un bloc ne produisent aucun affichage. On ne peut pas imbriquer des blocs les uns dans les autres. Les deux balises ne fonctionnent que sur le site et n'affichent pas le bloc sur les pages du panneau d'administration.
