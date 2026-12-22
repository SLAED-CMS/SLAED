# Catégories

Le module **Catégories** est un outil universel pour créer des branches thématiques (des rubriques) avec un niveau d'imbrication illimité. Le système de catégories sert à structurer l'information dans le Forum et dans les types de contenu où l'option « Catégories » est activée. La section est réservée à l'administrateur avec un accès complet.

---

## 1. Choix du module

En haut à droite de l'interface se trouve la liste déroulante **« Module »**. Par défaut, l'élément **« Tous les modules »** est choisi — la liste montre les catégories de tous les modules, regroupées par module. Les catégories de contenus portent le nom du module et du type — « Contenus - Nouvelles », les autres le nom du module. Le choix d'un module précis limite la liste à un seul groupe. Avant d'ajouter, de modifier ou de trier des catégories, vérifiez que vous travaillez avec le bon module.

Dans les onglets « Ajouter », « Sous-catégorie » et « Modifier », cette liste n'a pas l'élément « Tous les modules ». Là, le choix d'un module ramène à l'onglet « Accueil » avec la liste de ses catégories. Si « Tous les modules » est choisi dans l'onglet « Accueil », ces trois onglets s'ouvrent pour le forum.

---

## 2. Accueil

L'onglet affiche la liste des catégories, regroupée par module. Le titre de chaque groupe est cliquable : un clic replie ou déplie les catégories du module (les icônes en forme de flèche à droite indiquent l'état ; le navigateur mémorise le choix). Dans un groupe, les catégories s'affichent en arbre : les sous-catégories apparaissent en retrait, avec la branche `└`, sous leur parent.

**Colonnes du tableau :**
* **№** — l'ID de la catégorie dans la base de données.
* **Catégorie** — le nom. L'icône `i` à côté affiche une info-bulle : la description, le nombre de sous-catégories et la langue.
* **Contenus** — le compteur des contenus de la rubrique.
* **Position** — l'ordre d'affichage dans le groupe : une poignée de glisser-déposer et un numéro.
* **Icône** — l'icône de la catégorie (ou `Aucun`).
* **Statut** — une icône d'état, et dans l'en-tête de la colonne une icône au lieu d'un mot : une coche verte — la catégorie est active, un cercle gris barré — elle est désactivée ; l'info-bulle affiche le mot. Le statut se change par l'éventail « Options ».
* **Options** — le bouton à trois points avec l'info-bulle « Éditeur ». Il déplie un éventail d'actions par-dessus la ligne :
  * **Édition complète** — le formulaire de la catégorie (onglet « Modifier »).
  * **Désactiver** ou **Activer** — désactiver ou activer la catégorie.
  * **Suppression d'un objet** — supprimer la catégorie. Le bouton n'existe que pour une catégorie sans contenus ni sous-catégories. Il manque aussi aux catégories d'un type de contenu si le compteur des contenus de ce type n'a pas pu être lu.

Le changement de statut et la suppression se voient aussitôt dans le tableau, mais ne partent vers le serveur qu'au bout de 10 secondes. D'ici là, le bouton « Annuler » de la notification annule l'action. Si le serveur refuse, la ligne reprend son ancien aspect, et la notification le signale.

Tant qu'il n'y a aucune catégorie, le tableau est remplacé par la mention « Aucune information » et le bouton « Ajouter ».

**Changement de l'ordre** — maintenez la poignée de la colonne « Position » et faites glisser la catégorie à sa nouvelle place. Le glisser-déposer ne fonctionne qu'entre catégories sœurs d'un même parent, dans leur module ; les sous-catégories suivent automatiquement leur parent. Une cible interdite s'affiche en rouge. Le nouvel ordre est enregistré aussitôt, sans recharger la page, et la ligne enregistrée s'illumine d'un éclair vert.

Le bouton **« Tri »** de l'encadré d'aide au-dessus du tableau renumérote les positions des catégories selon leur ordre actuel. Il agit sur le module choisi, et avec « Tous les modules » sur chaque module. Cliquez dessus si les numéros de la colonne « Position » sont décalés.

> [!CAUTION]
> L'encadré d'information de la page avertit : **Une catégorie ne peut pas être supprimée tant que des contenus du module y sont rattachés ou qu'elle a des sous-catégories.** Pour supprimer une catégorie racine, videz-la d'abord ou déplacez ses contenus dans une autre branche.

> [!NOTE]
> Une sous-catégorie ne passe pas sous un autre parent par glisser-déposer, mais par le champ « Catégorie » de l'édition complète (voir l'onglet « Modifier »).

---

## 3. Ajouter

Le formulaire de création d'une nouvelle catégorie racine. Les paramètres sont répartis sur trois sous-onglets internes :

**Sous-onglet « Catégorie »**
* **Activer ?** — la publication immédiate (Oui/Non). Dans un nouveau formulaire, « Non » est choisi : la catégorie est donc créée désactivée, sauf si vous choisissez « Oui ».
* **Titre** — le nom de la rubrique, obligatoire, 100 caractères au plus. Vous pouvez saisir une constante de langue, par exemple `_FORUM`.
* **Adresse** — le dernier mot de l'adresse de la catégorie : lettres latines, chiffres et trait d'union, par exemple `moduli`. L'adresse complète se forme d'elle-même : `/files/moduli` ou `/forum/obshchie-voprosy`. Pour une nouvelle catégorie, un champ vide donne une adresse tirée du titre. Lors d'une modification, un champ vide garde l'adresse actuelle. Si l'adresse est prise, un numéro lui est ajouté, par exemple `-2` ou `-3`. La nouvelle adresse remplace l'ancienne. L'ancienne redirige pour toujours les visiteurs et les moteurs de recherche vers la nouvelle (réponse 301). L'adresse d'une catégorie supprimée répond « page supprimée » (réponse 410), et aucune nouvelle catégorie ne la recevra. Lors d'une modification, le texte d'aide sous le champ affiche le chemin complet.
* **Description** — un bloc de texte pour décrire la branche (affiché dans l'en-tête de la rubrique sur le site).
* **Icône** — le nom de l'icône. Saisissez-le dans le champ ou choisissez-le avec le bouton « Choisir une icône ». Le nom se compose de lettres latines, de chiffres et de traits d'union. Un autre nom n'est pas enregistré, et la catégorie reste sans icône.
* **Module** — le rattachement de l'élément créé à un module précis du système.
* **Langue** — la langue de la rubrique. Le champ n'existe que sur un site multilingue. L'élément « Tous » ne rattache la catégorie à aucune langue précise.

**Sous-onglet « Accès »**
Chaque droit se définit par une liste de cases à cocher : « Tous », « Utilisateurs », les groupes du site et « Administrateur ». Plusieurs cases cochées ne valent que pour les groupes. Si un autre élément est coché avec des groupes, seul cet élément est enregistré. Si rien n'est coché, tout le monde peut voir et lire. Les valeurs par défaut des droits du forum sont indiquées plus bas.
* **Peut voir** — voir le titre de la catégorie dans les listes générales (par exemple, sur la page d'accueil du forum).
* **Peut lire** — entrer dans la catégorie et consulter les textes (messages, nouvelles).

**Sous-onglet « Forum »**
> [!IMPORTANT]
> Les paramètres de cet onglet sont propres **UNIQUEMENT au module « Forum »**. Quand des catégories sont créées pour d'autres modules, le système ignore ces champs.
> Ici se définissent les droits des groupes pour :
> * Créer de nouveaux sujets (`Peut créer`).
> * Publier des réponses (`Peut répondre`).
> * Modifier ses propres messages (`Peut modifier`) — par le formulaire complet et par la modification rapide sur la page du sujet, tant que le sujet est ouvert ; le droit se vérifie selon la rubrique où le message est conservé.
> * Supprimer ses propres messages (`Peut supprimer`).
> * Recevoir les droits de modérateur dans cette rubrique (`Peut modérer`).
>
> Si rien n'est coché, tout le monde peut créer des sujets et répondre, mais seul l'administrateur peut modifier, supprimer et modérer. Les listes « Peut modifier » et « Peut supprimer » n'ont pas d'élément « Tous ». La liste « Peut modérer » ne contient que les groupes spéciaux et « Administrateur ».

---

## 4. Sous-catégorie

L'interface de cet onglet reprend l'ajout d'une catégorie principale, avec un ajout d'importance critique :
Le premier sous-onglet a un champ obligatoire de plus, **Catégorie**. Il faut y choisir l'élément parent (une catégorie ou une autre sous-catégorie) auquel la nouvelle entrée sera rattachée.

La liste des parents vient du module choisi en haut de la page. Laissez donc le même module dans le champ **Module** du formulaire.

Si le module n'a encore aucune catégorie, le message « Aucune catégorie n'a été trouvée pour le module… » remplace le formulaire. Créez d'abord une catégorie principale dans l'onglet « Ajouter ».

> [!WARNING]
> La hiérarchie se forme à la création. Décidez tout de suite ce que vous ajoutez — une catégorie ou une sous-catégorie. Le parent d'une sous-catégorie peut être changé en mode d'édition complète. Une catégorie racine ne peut pas devenir une sous-catégorie, et une sous-catégorie ne peut pas devenir une catégorie racine.

---

## 5. Modifier

Pour modifier, choisissez d'abord la catégorie ou sous-catégorie voulue dans la liste déroulante et cliquez sur le bouton « Modifier ». L'action « Édition complète » de la liste de l'onglet « Accueil » ouvre le même formulaire. Une interface semblable à la page de création s'ouvre (répartie sur les trois mêmes sous-onglets). Le bouton « Enregistrer » enregistre les modifications.

Si le module n'a encore aucune catégorie, le même message « Aucune catégorie n'a été trouvée pour le module… » remplace la liste.

> [!TIP]
> Lors de la modification d'une sous-catégorie, le champ « Catégorie » change son parent. La sous-catégorie passe ainsi d'une branche à une autre avec tous ses sujets et contenus, sans perte de données. Une catégorie racine n'a pas ce champ.

Le bouton **Ajouter** de l'onglet « Ajouter » enregistre la catégorie et ouvre la liste de son module. La nouvelle catégorie se place en dernier. Les réponses du panneau d'administration sont les mêmes qu'à l'enregistrement.

**Réponses du panneau d'administration à l'enregistrement** (Node y désigne le module « Contenus ») :
* « Les modifications ont été enregistrées avec succès. » — la catégorie est enregistrée.
* « Le champ du titre/nom est vide ! » — remplissez le champ « Titre ».
* « La catégorie ne peut pas être placée sous elle-même ni sous une de ses sous-catégories, rien n'a été enregistré. » — choisissez un autre parent dans le champ « Catégorie ».
* « Le type Node … a refusé la modification, rien n'a été écrit. » — le type de contenu n'a pas accepté les données du formulaire. Il répond ainsi aussi au déplacement vers un autre module d'une catégorie qui a des contenus ou des sous-catégories.
* « Le type Node … a été modifié entre-temps par un autre enregistrement, rien n'a été écrit. Rechargez la page et répétez la modification. » — quelqu'un a enregistré le type en même temps que vous.
* « Une erreur s'est produite lors de l'écriture du fichier ! » ou « Erreur » — le serveur n'a pas pu écrire la modification, la catégorie est restée inchangée.
* « Le jeton de sécurité ne correspond pas ! » — le formulaire est périmé. Rechargez la page et recommencez.
