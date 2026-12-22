# Constructeur de site

La section **« Constructeur de site »** assemble les pages du site sans modifier les modèles ni le code. On y modifie les sections des pages, deux menus, les parties du thème autour du contenu (logo, contacts, pied de page) et les blocs sur les bords. L'écran occupe toute la fenêtre. À gauche se trouve la structure, au milieu la page du site elle-même, à droite les paramètres de l'élément choisi. La section s'ouvre depuis le menu *« Administrateur »* du panneau d'administration ou par le bouton **Constructeur de site** du menu flottant, dans le panneau d'administration comme sur le site. Elle est réservée à l'administrateur avec un accès complet.

> [!IMPORTANT]
> Chaque modification arrive aussitôt dans le **brouillon** — le fichier `storage/layout/draft.json`. Le site continue d'afficher la mise en page publiée `config/layout.php` et les lignes de *« Blocs et bannières »* tant que le brouillon n'est pas publié. Le brouillon survit à la déconnexion du panneau d'administration et ne part pas avec le paquet de mise à jour.

> [!TIP]
> Commencez par une page prête : **Nouvelle page**, en bas des paramètres quand rien n'est choisi, ouvre la fenêtre des pages prêtes — « Page d'atterrissage », « À propos », « Contacts » et d'autres. Les sections de l'ensemble se modifient, se déplacent et se suppriment ensuite comme toutes les autres. Tant que le site utilise la mise en page livrée, c'est-à-dire jusqu'à la première publication, ce bouton s'appelle **Choisir une page prête**.

> [!WARNING]
> Le brouillon a besoin du droit d'écriture dans le dossier `storage/layout`. Si le serveur ne peut pas y écrire, l'écran répond « Le brouillon n'a pas été écrit : le dossier storage/layout n'est pas accessible en écriture. », et les modifications ne sont pas enregistrées. Donnez au serveur le droit d'écriture dans ce dossier et recommencez l'action.

---

## 1. L'écran

| Emplacement | Ce qui s'y trouve |
|---|---|
| Barre du haut | **Panneau** ramène au panneau d'administration. Viennent ensuite le choix de la page, la largeur de la page (ordinateur, tablette, téléphone) et les étapes en arrière et en avant. Puis **Voir en tant qu'invité**, **Lien d'aperçu du brouillon**, **Ouvrir le site**, **Vérifier avant de publier**, **Historique des publications**, **Toutes les commandes**, **Aide** et **Paramètres**. **Aide** affiche ce guide dans une fenêtre par-dessus l'écran. Au bord droit se trouvent l'état du brouillon et **Publier** |
| À gauche | La structure : les onglets **Page**, **Menus**, **Thème** |
| Au milieu | La page du site d'après le brouillon — telle que le visiteur la verra après la publication |
| À droite | Les paramètres de l'élément choisi : le titre, les champs, en bas — les actions |

> [!NOTE]
> Les boutons sont toujours aux mêmes endroits. Tout ce qui se fait avec la section, la page, le bloc ou l'élément choisi se trouve en bas de ses paramètres. Les icônes sont à gauche ; l'icône rouge de suppression et le bouton bleu de l'action principale sont à droite, le bleu en dernier. Le nom d'une icône apparaît au survol. Le bouton d'un champ — **Modifier** pour un texte, **Gestionnaire de fichiers** pour une image — se trouve juste à côté du champ.

L'état du brouillon est la pastille verte **Publié** quand le brouillon correspond au site, et la pastille orange **Brouillon · 3** quand des modifications attendent la publication. Le nombre de la pastille est égal au nombre de lignes de la liste « Ce qui va changer » avant la publication.

La page du milieu est dessinée à la largeur de l'appareil choisi. C'est 1366 px pour un ordinateur, 820 px pour une tablette et 390 px pour un téléphone. La page se réduit à la place dont elle dispose, si bien que sur n'importe quel moniteur on voit la mise en page du thème pour cet appareil. Les cadres, les étiquettes et la barre d'icônes gardent leur taille sur la page réduite.

La page du milieu se recharge après chaque modification et garde sa position de défilement. Ses blocs sont ceux qui sont déjà sur le site : les modifications des blocs sont visibles dans la structure à gauche, et sur la page après la publication.

### Modification sur la page

La page du milieu se modifie directement. Ses liens, ses boutons et ses formulaires ne mènent alors nulle part.

| Action | Ce qui se passe |
|---|---|
| Survol | La section, la partie du thème, l'élément de menu ou le bloc est entouré d'un pointillé avec une étiquette |
| Clic | Choisit la partie : elle est entourée d'un cadre, ses paramètres s'ouvrent à droite, la structure passe à son onglet |
| Clic sur le texte de la partie choisie, double clic sur n'importe quel texte | Le texte se modifie sur place. `Entrée` enregistre une ligne, `Ctrl` + `Entrée` un texte de plusieurs lignes, `Échap` rétablit le texte précédent. Un clic en dehors du texte l'enregistre aussi. Le texte enregistré est aussitôt visible dans les paramètres aussi |
| Double clic sur un texte Markdown ou sur le « HTML personnalisé » | Ouvre la fenêtre de l'éditeur, comme le bouton **Modifier** du champ |

La section choisie a une barre d'icônes dans son coin supérieur droit. Ses icônes : glisser, monter, descendre, dupliquer, copier le lien vers la section (si la section a une ancre), masquer aux visiteurs et supprimer. Sur le bord inférieur de la section se trouve **Ajouter une section** : la bibliothèque placera la nouvelle section sous la section choisie. Une section peut être glissée par l'icône à flèches, une ligne montre où elle se placera. Le module de la page n'a pas de bouton de duplication : le module figure une seule fois sur la page. Une section masquée disparaît de la page ; on peut l'afficher de nouveau depuis le menu « … » de sa ligne dans la structure.

> [!NOTE]
> Un bloc se choisit d'un clic sur la page, mais sa zone et son ordre ne se changent que dans la structure à gauche : la page affiche les blocs tels qu'ils sont sur le site.

**Constructeur de site** dans le menu flottant de l'administrateur est un seul bouton, dans le panneau d'administration comme sur le site. Sur le site, il ouvre le constructeur sur la page où vous étiez, si c'est la page d'accueil, une page du constructeur ou la page d'un module. Depuis les autres pages et depuis le panneau d'administration, il ouvre le constructeur sur la page d'accueil. Si un module n'a pas encore sa propre page, le constructeur la montre avec le contenu du module, et elle entre dans le brouillon à la première modification.

**Voir en tant qu'invité** montre la page telle que la voit un visiteur non connecté : les sections, les éléments de menu et les pages sont filtrés selon « Pour qui » comme pour un invité. Les blocs restent tels que les voit l'administrateur. Un double clic sur ce bouton, `Ctrl` + `Alt` + `P` ou la commande de la palette ouvrent l'**aperçu en plein écran**. La structure et les paramètres disparaissent, au-dessus de la page reste une fine barre avec le bouton **Revenir à la modification**. `Échap` sur la page ou sur l'écran ramène aussi à la modification.

Après un rechargement de l'écran dans le même onglet du navigateur, la partie choisie, l'onglet de la structure, la largeur de la page et le mode invité reviennent. La page ouverte est écrite dans l'adresse de l'écran, elle reste donc aussi.

> [!NOTE]
> La page du milieu est ouverte avec une signature valable deux heures à partir de l'ouverture de l'écran. Si l'écran reste ouvert plus longtemps, après la modification suivante, on voit à sa place « Le lien d'aperçu a expiré ou n'est pas valide. Demandez-en un nouveau à l'administrateur du site. » Rechargez l'écran, et la page reviendra. Le brouillon reste intact.

---

## 2. La structure

**L'onglet « Page »** affiche la page choisie de haut en bas :

* la ligne de la page elle-même — son titre et « Adresse : /… » ;
* **En-tête** — les parties du thème et les menus que le thème dessine dans l'en-tête ; ils sont communs à tout le site ;
* **Contenu de la page** — les sections dans l'ordre ; le bouton **Ajouter une section** ouvre la bibliothèque ;
* **Blocs** — ils sont communs à tout le site. En dessous se trouvent les zones avec leurs icônes : **Gauche**, **Droite**, **Au centre en haut**, **Au centre en bas**, puis **Blocs libres**. Le nombre à droite d'un bloc est son ordre dans la zone. Une zone que la page a désactivée est marquée « Désactivée ». Le bouton **Ajouter un bloc** crée un nouveau bloc dans le brouillon.
* **Pied de page** — les parties du thème et les menus du pied de page.

**L'onglet « Menus »** — les éléments des menus du thème. Au-dessus de la liste se trouve le sélecteur de menu, puis viennent les éléments. Sous un élément figure le nom de la page ou du module vers lequel il mène ; une adresse personnalisée est affichée telle quelle. Un élément sans adresse porte la mention « Élément déroulant ». L'adresse complète apparaît au survol. **Ajouter un élément** place un nouvel élément à la fin.

**L'onglet « Thème »** — les parties du thème, regroupées par emplacement : en-tête, barre du haut, pied de page, tout le site.

Une étiquette qui ne tient pas sur la ligne est coupée par des points de suspension et apparaît en entier au survol. Un clic sur une ligne la choisit, et ses paramètres apparaissent à droite. La ligne d'une section, d'un élément de menu ou d'un bloc peut être glissée par la poignée à gauche de l'icône. Le menu « … » d'une ligne masque, affiche et supprime. Pour les éléments de menu, il imbrique aussi un élément dans l'élément du dessus et le ramène au niveau supérieur.

Sous le nom d'un bloc figure son genre — le nom du fichier, HTML, RSS ou « Système ». La mention « Désactivé » figure à côté d'un bloc désactivé, « Pas sur cette page » à côté d'un bloc que la page ouverte n'affiche pas. Sont atténuées la ligne d'une section masquée, celle d'un bloc désactivé ou non affiché par la page et celle d'un élément de menu réservé aux administrateurs.

> [!NOTE]
> Un bloc se glisse à l'intérieur de sa zone ; vers une autre zone, c'est le champ **Position** à droite qui le déplace.

---

## 3. Les sections

La bibliothèque des sections est la fenêtre **Ajouter une section**. Les cartes y sont réparties en groupes, chacun sous son titre, de « Base » à « Pour experts ». Une carte porte le schéma de la section, son icône et son nom. Les groupes au-dessus des cartes et la recherche par nom et par description fonctionnent ensemble. La nouvelle section se place sous la section choisie, et si aucune section n'est choisie, à la fin de la page. Sous le titre de la fenêtre, il est écrit après quelle section elle se placera. La bibliothèque s'ouvre sur **Récentes** et **Mes sections**, qui ont chacune leur bouton dans la rangée des groupes. Les récentes sont les trois types ajoutés en dernier dans ce navigateur. Elles sont visibles tant que la recherche est vide.

| Groupe | Ce qu'il contient |
|---|---|
| Base | Couverture, Avantages, Texte et image, Texte, Étapes, Appel à l'action |
| Médias | Réalisations (section du module *« Présentation »*), Galerie, Vidéo |
| Contenus du site | Contenu du module, Dernières publications, Publication (sections du module *« Contenus »*) |
| Confiance | Chiffres, Témoignages, Équipe |
| Contact | Questions et réponses, Tarifs, Carte et contacts |
| Pour experts | Bloc du site, Intégration, HTML personnalisé |

L'ensemble des sections dépend du thème du site. Le thème apporte ses sections, un module les siennes. La carte d'une section que le thème n'affiche pas est atténuée, et une telle section ne peut pas être ajoutée. Une section déjà présente sur la page reste dans la mise en page après un changement de thème. Sa ligne dans la structure porte la mention « Le thème du site n'affiche pas cette section », et elle n'est pas visible sur le site tant que le thème n'a pas son modèle. **Contenu du module** figure une seule fois sur la page. Il affiche la réponse du module, et les entrées du module se modifient dans sa section du panneau d'administration. Le champ **Module** de ses paramètres choisit le module ou le type de contenu, et la valeur « Accueil » affiche le module de la page d'accueil. Quand le contenu du module figure déjà sur la page, sa carte dans la bibliothèque est atténuée aussi. Un clic sur une carte atténuée indique la raison.

Les paramètres d'une section sont répartis en onglets :

* **Contenu** — les textes, les liens et les listes (cartes, étapes, questions). Un élément de liste s'ajoute à la fin, se déplace par les flèches et se supprime par la croix. Le nombre à côté du nom de la liste indique combien d'éléments elle a et combien elle peut en contenir. Quand la liste est pleine, le bouton **Ajouter** est inactif. Le visiteur ne voit le bouton d'une section que s'il a à la fois un libellé et une adresse. Une nouvelle section arrive sans bouton.
* **Apparence** — l'image, le point focal, les colonnes, le ton et les autres interrupteurs de présentation. Pour une couverture, l'image, sa description et le point focal sont visibles tant que **Image à droite** est activé. Une section sans paramètres de présentation n'a pas cet onglet.
* **Affichage** — les mêmes champs que pour les blocs du site.

Un texte Markdown se modifie dans la fenêtre de l'éditeur du panneau d'administration. Le champ affiche le début du texte. Le bouton **Modifier** ou un clic sur le champ ouvre une fenêtre avec l'éditeur choisi dans le profil de l'administrateur, avec le gestionnaire de fichiers et un aperçu. Les fichiers téléversés depuis la fenêtre vont dans le dossier `uploads/layout/`. **HTML personnalisé** se modifie dans la même fenêtre avec l'éditeur de code et s'affiche tel quel. **Enregistrer** ou `Ctrl` + `Entrée` transfère le texte dans le brouillon en une seule étape. Un tel champ contient 65 535 octets, soit environ 65 000 lettres latines ou 32 000 lettres cyrilliques.

> [!CAUTION]
> **HTML personnalisé** s'affiche sans vérification : une balise non fermée casse toute la page. Pour un texte ordinaire, prenez la section « Texte ».

L'image d'une section, la marque du pied de page et l'image pour les réseaux sociaux se choisissent par le bouton **Gestionnaire de fichiers**. On prend l'image parmi les fichiers du constructeur, ou un nouveau fichier de l'ordinateur, qui est téléversé dans `uploads/layout/` au moment du choix. La croix à côté du nom du fichier retire l'image.

Le champ **Mène à** choisit une adresse dans une liste. On y trouve la page d'accueil et les pages du constructeur qui ont leur propre adresse, puis les modules et les types de contenu par ordre alphabétique. **Adresse personnalisée…** ouvre un champ pour une adresse du site commençant par `/` ou une adresse `https://`. Le premier élément de la liste, « — nulle part — », retire l'adresse. Le champ n'accepte pas une `#ancre` seule. L'ancre s'écrit après l'adresse de la page ; pour la page d'accueil, c'est `/#ancre`.

| Champ de l'onglet « Affichage » | Ce qu'il fait |
|---|---|
| Pour qui | « Tous les visiteurs », « Seuls les utilisateurs », « Seuls les administrateurs » ou « Seuls les invités » |
| Langue | Uniquement dans cette langue ; le champ existe sur un site multilingue |
| Afficher à partir du, Afficher jusqu'au | Les dates en dehors desquelles la section est masquée |
| Ancre | L'adresse de la section sur la page. Le lien `#ancre` y mène. L'ancre commence par une lettre latine, suivie de lettres latines, de chiffres, de `-` et de `_`, 64 caractères au plus en tout |
| Sur un téléphone, Sur un ordinateur | Les appareils sur lesquels la section est visible |

En bas des paramètres d'une section se trouvent ses actions :

| Action | Ce qu'elle fait |
|---|---|
| Dupliquer | Une copie de la section, placée en dessous d'elle |
| Copier sur une autre page | Une fenêtre avec les pages du site : la copie se place à la fin de la page choisie |
| Enregistrer dans mes sections | La section, avec tous ses paramètres, entre dans **Mes sections** de la bibliothèque : de là, sa copie se place sur n'importe quelle page. Mes sections sont communes à tous les administrateurs ; le menu « … » de la carte en retire la section |
| Monter, Descendre | La place de la section sur la page |
| Copier la présentation, Coller la présentation | Transfèrent les paramètres de l'onglet **Apparence** (colonnes, ton, interrupteurs) sur une section du même type. L'image, sa description, le point focal et l'icône restent, car c'est du contenu. La présentation copiée est mémorisée par cet onglet du navigateur. Le collage est actif sur une autre section du même type |
| Copier le lien vers la section | L'adresse de la page avec l'ancre de la section ; le bouton existe quand une ancre est définie pour la section |
| Masquer aux visiteurs | La section reste dans le brouillon, mais n'est pas visible sur le site. Pour une section masquée, le bouton s'appelle **Montrer aux visiteurs** |
| Supprimer | Supprime la section du brouillon |

**Contenu du module** ne peut être ni dupliqué, ni copié, ni enregistré : il figure une seule fois sur la page.

### Contenus et blocs dans les sections

Trois sections affichent ce que le site conserve lui-même — leur contenu ne se modifie pas dans le constructeur :

| Section | Ce qu'elle affiche |
|---|---|
| Dernières publications | Les dernières entrées des types choisis, les mêmes que celles qu'affiche le bloc `node.php`. Le champ **Types** sans case cochée prend tous les types que les paramètres du type donnent aux blocs. Le champ **Lesquelles** choisit les nouvelles entrées ou celles marquées pour la page d'accueil, le champ **Combien** — de 2 à 8. Dans l'onglet **Apparence**, on choisit des cartes ou des lignes, la date et le lien « Tous » vers la section du type |
| Publication | Une entrée par numéro — un article, une page ou un document. Le champ **Publication** cherche les entrées publiées par titre ou par numéro et affiche jusqu'à 20 résultats, les plus récents d'abord. **Voir** — tout le texte ou l'introduction avec le lien « En savoir plus ». Avec un titre vide, la section prend le titre de l'entrée |
| Bloc du site | Un bloc de *« Blocs et bannières »* par numéro, comme la balise `[block=N]`. Les blocs libres figurent en tête de liste : ils ne s'affichent que de cette façon. Un bloc ordinaire peut aussi être placé, mais il reste aussi dans sa zone. Les blocs système et les blocs ajoutés dans le brouillon ne figurent pas dans la liste : un nouveau bloc y apparaîtra après la publication |

Le texte de l'entrée, sa recherche, ses commentaires et ses traductions restent attachés à l'entrée et se modifient dans sa section du panneau d'administration ; la mise en page ne conserve que le numéro. Un visiteur ne peut pas lire une entrée retirée de la publication, supprimée ou fermée pour lui. Une telle entrée n'est pas affichée sur le site, pas plus qu'un bloc désactivé. La section disparaît alors avec son cadre.

Les flèches ‹ › dans l'en-tête des paramètres passent à la partie précédente et à la suivante dans l'ordre de la structure : sections de la page, éléments de menu, blocs par zones. Un champ dont la valeur diffère de celle du site reçoit, à côté de son libellé, le bouton **Rétablir comme sur le site** : il rétablit la valeur publiée de ce champ, et l'étape peut être annulée.

---

## 4. Les pages

Le choix de la page dans la barre du haut l'ouvre à l'écran ; l'adresse de l'écran mémorise la page. Sous les pages, dans la même liste, figurent les **Modules** — les modules et les types de contenu sans page propre, par ordre alphabétique. Le choix ouvre la page du module de la même façon que le bouton du menu flottant depuis le site. **+ Nouvelle page** — le dernier élément de cette liste, le bouton en bas des paramètres quand rien n'est choisi et la commande de la palette — ouvre la fenêtre des pages prêtes.

| Page prête | Sections |
|---|---|
| À partir d'un texte | Un document Markdown : la ligne `# Titre` avec le paragraphe en dessous — la couverture, chaque `## Partie` avec son texte — une section « Texte » |
| Vide | Sans sections |
| Page d'atterrissage | Couverture, Avantages, Chiffres, Réalisations, Témoignages, Appel à l'action |
| À propos | Couverture, Texte et image, Équipe, Chiffres, Questions et réponses |
| Services | Couverture, Avantages en lignes, Étapes, Tarifs, Appel à l'action |
| Portfolio | Couverture, Galerie, Témoignages, Appel à l'action |
| Contacts | Couverture, Carte et contacts, Contenu du module « Contact » |
| Questions et réponses | Couverture, Questions et réponses, Appel à l'action |
| Actualités et articles | Couverture, Dernières publications, Publication |
| Article | Couverture, Publication entière |
| Offres d'emploi | Couverture, Texte, Étapes, Appel à l'action |
| Page vidéo | Couverture, Vidéo, Texte, Appel à l'action |
| Bientôt ouvert | Couverture « Nous ouvrons bientôt », Appel à l'action |
| Événement | Couverture, Étapes du programme, Carte et contacts, Appel à l'action |
| Carte de visite | Un site d'une seule page : Couverture, Avantages, Texte et image, Questions et réponses, Appel à l'action — avec des ancres pour les éléments de menu |

Les pages prêtes sont décrites par le thème du site. Une section que le thème n'a pas est sautée. Dans « Actualités et articles » et « Article », le contenu de la section « Publication » se choisit après la création de la page. D'ici là, la vérification avant la publication le rappelle. Une page à partir d'un texte s'écrit dans la fenêtre de l'éditeur. Sans la ligne `# Titre`, elle n'est pas créée, et l'écran répond « La page doit avoir un titre : une ligne « # Titre ». » Sous le titre, seule la première ligne non vide entre dans la couverture et dans la description pour les moteurs de recherche, l'introduction s'écrit donc sur une seule ligne. Le reste du texte jusqu'au premier `## Partie` et tout ce qui se trouve au-dessus de la ligne `# Titre` n'entrent pas dans la page. Le document peut contenir 65 535 octets. Pour un document plus grand, l'écran répond « Le texte est plus long que ce champ ne peut contenir — 64 KB au maximum. », divisez donc un tel texte en deux pages. Une page qui s'ouvre par une couverture est créée sans bandeau du titre. L'adresse de la nouvelle page est composée à partir de son titre et se change dans le champ **Adresse**.

| Champ de la page | Ce qu'il fait |
|---|---|
| Titre | Le titre de la page et du bandeau au-dessus d'elle, 255 caractères au plus |
| Adresse | L'adresse de la page sur le site, en lettres latines. Le champ remplace les lettres cyrilliques par des lettres latines, et compose une adresse vide à partir du titre |
| Description pour les moteurs de recherche, Image pour les réseaux sociaux | La description et l'image dans l'en-tête de la page. La description peut contenir 500 caractères |
| Dans les moteurs de recherche | **Afficher** ou **Masquer** la page aux moteurs de recherche |
| Pour qui | « Tous les visiteurs » ou « Seuls les utilisateurs ». Pour un invité, une page fermée répond par un refus avec le code 403 et un lien vers la connexion |
| Bandeau du titre | Le bandeau avec le titre au-dessus du contenu |
| Blocs latéraux, Blocs centraux | Les deux mêmes champs que pour un module dans *« Modules »*. Ils n'existent que pour la page d'accueil, la page 404 et les pages sans module. Pour une nouvelle page, les deux champs sont sur « Désactivés » |

Les champs **Adresse**, **Description pour les moteurs de recherche**, **Image pour les réseaux sociaux**, **Dans les moteurs de recherche** et **Pour qui** n'existent que pour une page qui a sa propre adresse. La page d'accueil, la page 404 et la page avec le contenu d'un module ne les ont pas.

La page d'accueil n'a ni adresse ni description propres : son adresse est la racine du site, sa description vient de *« Configuration »*. La page avec le contenu d'un module répond à l'adresse du module. Ses colonnes de blocs sont définies par le module lui-même dans son formulaire de *« Modules »*, et pour un type de contenu, dans le formulaire du type. Dans les paramètres de la page, les colonnes sont seulement affichées. Le bouton **Colonnes du module** ouvre ce formulaire. Ainsi, la liste d'un module et ses pages internes ont les mêmes colonnes. La **Page 404** s'affiche pour toute adresse introuvable avec le code de réponse 404, tant qu'elle contient une section que le visiteur voit. Sans une telle section, le site affiche la page d'erreur ordinaire. La page d'accueil et la page 404 ne peuvent pas être supprimées, les autres se suppriment par l'icône rouge **Supprimer** en bas des paramètres de la page.

**Copier**, en bas des paramètres de la page, en crée une copie avec toutes les sections, le titre « Copie — … » et sa propre adresse. **Contenu du module** reste à l'original : le module répond à une seule adresse. La page 404 ne peut pas être copiée.

**Lien d'aperçu du brouillon**, dans la barre du haut, ouvre la fenêtre **Lien d'aperçu**. Le champ **Valable** fixe la durée — 1 jour, 7 jours ou 30 jours, 7 jours étant choisis au départ. Le bouton **Créer** affiche le lien, l'échéance « Valable jusqu'au … » et un bouton de copie. Le lien mène au brouillon de la page ouverte, s'ouvre sans connexion au panneau d'administration et en lecture seule. Au-dessus du contenu de la page ouverte par le lien figure la mention « Brouillon : cette page n'est pas encore publiée. », absente de l'écran du constructeur. Un nouveau lien annule tous les précédents, et la page au milieu de l'écran en reçoit un nouveau. Un lien expiré ou annulé répond « Le lien d'aperçu a expiré ou n'est pas valide. Demandez-en un nouveau à l'administrateur du site. »

---

## 5. Menus et parties du thème

Les paramètres d'un élément de menu sont **Titre**, **Mène à**, **Pour qui**, **Icône** et **Nouvelle fenêtre**. **Mène à** est une page ou un module de la liste, ou une adresse personnalisée du site commençant par `/` ou `https://`. **Icône** existe si le thème dessine des icônes dans ce menu. Un élément sans adresse ne fait que déplier les éléments imbriqués.

**Ajouter un élément** place à la fin du menu l'élément « Nouvel élément ». La pastille au-dessus de la liste indique combien de niveaux a le menu : « Un niveau » ou « Deux niveaux ». On ne peut imbriquer des éléments que dans un menu à deux niveaux ; dans le thème aurora, c'est « Menu principal ». Le premier élément et un élément qui a ses propres éléments imbriqués ne peuvent pas être imbriqués. Un élément ne se glisse que parmi ses voisins. Un élément imbriqué reste à l'intérieur de son élément.

Les parties du thème sont décrites par le thème lui-même. Dans le thème aurora, ce sont le logo et l'accroche, le bandeau de version, les liens de la barre du haut, la barre avant le pied de page, les contacts, les marques du pied de page et les étiquettes latérales. Les couleurs, les polices et les marges sont des jetons du thème, elles ne se changent pas ici. Dans le thème aurora, la marque du pied de page est une **Marque du thème** ou une **Image** téléversée. **Marque du thème** est l'un des logos de technologies que le thème fournit lui-même. Elle est grise, et prend ses couleurs officielles au survol. Le champ **Légende** définit le texte alternatif de l'image et l'info-bulle. Le champ **Adresse** définit où mène la marque. Sans adresse, la marque reste une simple image. La partie **Logo et accroche** modifie le nom du site et le logo — les mêmes paramètres que dans *« Configuration »*. Le champ **Logo du pied de page** choisit une image parmi les logos du thème, indépendamment de l'en-tête. Avec la valeur « Aucun », seule l'accroche reste dans le pied de page. Les listes des parties sont limitées. On peut placer 10 liens dans la barre du haut, 6 marques dans le pied de page et 2 étiquettes latérales.

> [!TIP]
> Les valeurs des parties du thème sont stockées par clés, un changement de thème ne les fait donc pas perdre : un autre thème affichera les parties qu'il décrit, lui.

---

## 6. Les blocs

Dans le constructeur, un bloc est une ligne de *« Blocs et bannières »* avec les champs de son écran. Ce sont le titre, le genre (fichier, HTML ou RSS) et son champ, la position et « Afficher le bloc dans les modules ». Les autres champs sont l'activation, la durée de fonctionnement et l'action qui la suit, la langue et « Qui peut le voir ? » Les modifications, les blocs nouveaux et supprimés attendent la publication avec le brouillon. Le genre d'un bloc système (administration, bloc utilisateur) ne change pas, et on ne peut pas le supprimer : seulement le désactiver. Les paramètres du flux `node.php` et tout ce qui ne figure pas ici se modifient dans *« Blocs et bannières »* — le lien se trouve en bas des paramètres du bloc.

**Ajouter un bloc** crée un bloc « Nouveau bloc » de genre HTML. Il se place en dernier dans la zone « Droite », désactivé et marqué « Dans tous les modules ». Remplissez **Contenu** et activez le bloc. Le titre du bloc peut contenir 60 caractères. **Durée, en jours** accepte un nombre de 0 à 3650, et 0 signifie sans limite. Le menu « … » de la ligne du bloc l'active, le désactive et le supprime. Le lien **Ouvrir dans « Blocs et bannières »** n'existe pas pour un nouveau bloc avant la publication.

---

## 7. Publication et historique

Le bouton **Publier** ouvre la fenêtre **Avant la publication**, qui transfère le brouillon sur le site en une seule action : la mise en page `config/layout.php`, les adresses des pages et les lignes de *« Blocs et bannières »*. Soit tout est écrit, soit rien. Le bouton est inactif tant que le brouillon correspond au site.

La fenêtre contient deux listes, et chaque ligne mène à son emplacement :

* **Ce qui va changer** — les pages, sections, éléments de menu et blocs nouveaux, modifiés et supprimés, les parties du thème modifiées et l'ordre des sections et des éléments ;
* **Points à vérifier** — ce sur quoi le visiteur va trébucher.

| Point à vérifier | Quand |
|---|---|
| Le site n'a pas d'adresse | Le lien d'un champ ou un lien dans un texte Markdown mène à une adresse à laquelle le site ne répond pas. Ce n'est ni une page du constructeur, ni un module, ni une autre adresse que le site garde en mémoire pour l'une de ses pages, ni un fichier téléversé |
| La page n'a pas d'ancre | Un lien `#ancre` dans un texte Markdown mène à une ancre qu'aucune section de la page ne porte |
| L'image n'a pas de description | Une image de section ou de texte sans description, et pour la marque du pied de page, une marque sans légende. La description est lue par les moteurs de recherche et les lecteurs d'écran. Pour une image décorative, la description peut rester vide |
| L'image pèse plus de 500 Ko | Le fichier de l'image dans les téléversements dépasse 500 Ko |
| Titre vide, aucun élément | La section n'a rien à montrer ; pour la section « Publication », un titre vide n'est pas un point à vérifier — elle prend le titre de l'entrée |
| Aucune vidéo indiquée, une intégration a besoin d'une adresse `https://` | La section « Vidéo » sans vidéo, « Intégration » sans adresse sûre |
| L'ancre se répète, dates inversées, la période d'affichage est passée, visible sur aucun appareil, cachée | Les visiteurs ne verront pas la section sur le site, ou la verront au mauvais endroit |
| Adresse prise, pas de description pour les moteurs de recherche | Une page du constructeur |
| Le bouton ne mène nulle part | Le bouton d'une section ou d'un tarif a un libellé, mais pas d'adresse : le visiteur ne verra pas un tel bouton |
| Élément sans titre, l'élément ne mène nulle part | Un élément de menu |
| Le bloc n'a pas de contenu, le texte du bloc ne tient pas, pas d'adresse de flux | Un bloc HTML ou RSS |
| Aucune publication choisie, ou elle n'est pas publiée | La section « Publication » sans entrée ou avec une entrée absente du site |
| Aucun bloc choisi, ou il a été supprimé, le bloc est désactivé | La section « Bloc du site », qui n'a rien à montrer |

Les points à vérifier n'empêchent pas la publication, sauf trois points à vérifier sur les blocs : un bloc sans contenu, un texte de bloc qui ne tient pas et un bloc RSS sans adresse de flux. Un tel bloc arrête la publication. Elle est arrêtée aussi par un bloc sans titre ou avec un flux illisible : une notification les signale. Avec les autres points à vérifier, le bouton s'appelle **Publier quand même**. Le champ **Remarque** — jusqu'à 120 caractères sur ce qui a été fait ; `Entrée` dans ce champ publie, et la remarque reste dans l'historique. **Annuler toutes les modifications**, en bas à gauche de la fenêtre, rend le brouillon identique au site actuel ; c'est une seule étape, elle peut être annulée. Sans publication, la même fenêtre s'ouvre par le bouton **Vérifier avant de publier**.

Lors de la publication :

* Une nouvelle page reçoit une adresse. Si l'adresse est prise, coïncide avec un module ou avec une adresse technique, un numéro lui est ajouté, et le champ **Adresse** affiche l'adresse que la page a reçue.
* L'ancienne adresse d'une page renommée répond par une redirection vers la nouvelle.
* L'adresse d'une page supprimée répond par une page d'erreur avec le code 410, et une nouvelle page ne la recevra pas.
* Le nom du site et le logo sont écrits dans *« Configuration »* juste après la publication. Si cette écriture a échoué, ils restent dans le brouillon, et une notification le signale.

Après la publication, le brouillon correspond au site, et les étapes en arrière repartent de zéro.

| Publication arrêtée | Pourquoi |
|---|---|
| Le bloc a été modifié dans la section *« Blocs et bannières »* | La ligne du bloc y a été modifiée ou supprimée après que le brouillon l'a touchée. Le site reste inchangé. Vérifiez le bloc et publiez de nouveau |
| Le bloc n'est pas enregistré | Le bloc est écrit selon les mêmes règles que dans *« Blocs et bannières »*. Sans titre, sans contenu, avec un texte plus long que le champ ou avec un flux illisible à la nouvelle adresse, il n'est pas enregistré. La notification nomme le bloc et la raison, le site reste inchangé |
| Le site a changé après l'ouverture de l'écran | Quelqu'un d'autre a écrit la mise en page du site. La notification indique qui et quand ; la publication suivante remplacera le site par le brouillon |
| L'adresse de la page n'a pas été écrite | Le site n'a pas accepté l'adresse : toutes les variantes avec un numéro sont prises, ou l'écriture dans la base a échoué. Le site reste inchangé |
| La publication n'a pas été écrite | L'écriture a échoué pour une autre raison. Le site reste inchangé, et le journal du site indique la raison |

Le brouillon est commun à tous les administrateurs. Si le brouillon a été modifié dans une autre fenêtre ou par un autre administrateur, la modification faite dans cette fenêtre n'est pas écrite. La notification indique qui a modifié le brouillon et quand, et l'écran affiche ces modifications. L'action peut ensuite être recommencée.

La fenêtre **Historique des publications** conserve les dix dernières publications avec la date, la remarque, l'auteur et le nombre de pages, de sections et de blocs. La mention « En ligne » figure à côté de la version qui correspond au site. **Remettre dans le brouillon** rend la mise en page, les blocs, le nom du site et le logo du brouillon tels qu'ils étaient dans cette version. **Ramener une section** déplie les sections de la version. La section choisie revient à sa place si la page la contient encore, sinon à son ancienne place dans l'ordre de la page. Une section d'une page absente du brouillon ne peut pas être remise ainsi. Remettez alors toute la version. Les deux actions sont une seule étape, qui peut être annulée. La version revient sur le site après la publication.

> [!WARNING]
> Si la base de données n'a pas confirmé la publication, la notification vous renvoie vers *« Configuration »*. Ouvrez la section et cliquez sur le lien **Restaurer la configuration** de l'avertissement en haut : il ouvre l'onglet « Restauration ». Tant que l'opération n'est pas menée à son terme, aucun paramètre ne s'enregistre. Le bouton **Restaurer la configuration** sous le tableau de cet onglet la mène à son terme.

---

## 8. Étapes et commandes

| Touches | Ce qu'elles font |
|---|---|
| `Ctrl` + `Z` | Annuler l'étape |
| `Ctrl` + `Maj` + `Z`, `Ctrl` + `Y` | Rétablir l'étape |
| `Ctrl` + `D` | Dupliquer la section choisie |
| `Alt` + `↑`, `Alt` + `↓` | Déplacer la section choisie vers le haut ou vers le bas |
| `Suppr` | Supprimer la section choisie ; `Ctrl` + `Z` ou **Annuler** dans la notification la rétablit |
| `Ctrl` + `K` | Toutes les commandes |
| `Ctrl` + `Alt` + `P` | Aperçu en plein écran |
| `Ctrl` + `Entrée` | Enregistrer le texte dans la fenêtre de l'éditeur |
| `Échap` | Fermer la fenêtre, quitter l'aperçu, annuler le choix ; pendant la modification d'un texte sur la page, rétablir le texte précédent |

Les touches fonctionnent aussi quand le curseur se trouve sur la page du milieu. Tant qu'une fenêtre est ouverte, parmi ces touches, seules `Échap` et, dans la fenêtre de l'éditeur, `Ctrl` + `Entrée` fonctionnent. Dans un champ des paramètres, `Ctrl` + `Z`, `Ctrl` + `D`, `Suppr` et les flèches avec `Alt` agissent sur le champ et non sur la section.

Les étapes sont conservées dans le brouillon : les 50 dernières, une par modification. La suppression et le masquage proposent **Annuler** directement dans la notification. Une valeur de champ incorrecte n'est pas acceptée : la notification nomme le champ, et le champ reprend sa valeur précédente.

La palette **Toutes les commandes** cherche parmi les commandes, les types de sections, les sections de la page, les parties du thème et les menus, et les pages du site. Le premier groupe de la palette, « Actions », réunit les commandes de l'écran. Ce sont **Annuler l'étape**, **Rétablir l'étape**, **Publier**, **Vérifier avant de publier**, **Historique des publications**, **Voir en tant qu'invité**, **Lien d'aperçu du brouillon**, l'aperçu et **Aide**. On y trouve aussi **Ajouter une section**, **Nouvelle page**, **Ajouter un bloc**, les onglets de la structure, la largeur de la page, **Paramètres** et **Ouvrir le site**. La ligne « Ajouter : Couverture » place une section, comme une carte de la bibliothèque. Le groupe « Tout le site » ouvre une partie du thème ou un menu dans leur onglet.

---

## 9. Où se trouvent les autres paramètres

La fenêtre **Paramètres** affiche dans l'onglet **Fichier** le fichier publié `config/layout.php`, en lecture seule : le brouillon est modifié par le constructeur, et il arrive sur le site par la publication.

En bas de la fenêtre se trouve le transfert de la mise en page entre sites :

* **Télécharger le fichier** enregistre la mise en page du brouillon (parties du thème, menus, pages avec leurs sections) dans un fichier JSON nommé `layout-AAAA-MM-JJ.json`.
* **Importer un fichier** charge un tel fichier dans le brouillon en une seule étape, qui peut être annulée. Le fichier doit avoir l'extension `.json` et peser au plus 1 Mo. Chaque valeur est vérifiée de la même façon que dans les paramètres. Un fichier avec une section que le thème n'a pas, ou avec une valeur qui n'a pas passé la vérification, n'est pas accepté, et la notification indique ce qui ne va pas. Elle nomme jusqu'à cinq endroits. L'écran refuse un fichier JSON étranger avec les mots « Ce n'est pas un fichier du constructeur de site. » Les blocs, le nom du site et le logo ne sont pas transférés par le fichier. Ils restent au site. La mise en page importée arrive sur le site par la publication.

> [!NOTE]
> Seul le JSON est importé. Un fichier PHP n'est pas accepté : ce serait du code que le site exécute.

Le constructeur n'a pas de paramètres propres — l'onglet **Liens** mène là où ils se trouvent :

| Section | Ce qui s'y trouve |
|---|---|
| *« Gestionnaire de fichiers »* | Les images et les fichiers des sections, la ligne `layout` et le dossier `uploads/layout/`. Seuls les administrateurs peuvent téléverser |
| *« Éditeur »* | La ligne ouvre la section *« Administration »*. L'éditeur des textes Markdown est défini par le champ *Éditeur* du profil. La fenêtre *Options* change la même chose |
| *« Configuration »* | Le nom du site et le logo |
| *« Blocs et bannières »* | Le contenu des blocs |
| *« Modules »* | Les colonnes de blocs sur les pages des modules |
