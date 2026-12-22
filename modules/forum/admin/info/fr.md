# Forum

La section **« Forum »** du panneau d'administration réunit trois choses : la liste des forums, le recalcul de leurs compteurs et les paramètres. Les sujets et les messages ne se modèrent pas ici, mais directement sur les pages du forum du site.

---

## 1. Structure et droits d'accès

### Création des forums (rubriques)

Les rubriques du forum (forums et sous-forums) se créent dans la section **« Catégories »** du bloc « Administrateur ». C'est là aussi que se définit la hiérarchie : par exemple, « Développement web » → sous-forum « CSS et mise en page ».

### Définition des droits d'accès

Les droits de chaque catégorie du forum se règlent au même endroit — dans la section « Catégories ». Chaque forum a sept droits :
* **Peut voir** — voit le forum et la liste de ses sujets.
* **Peut lire** — ouvre les sujets.
* **Peut créer** — crée de nouveaux sujets.
* **Peut répondre** — répond dans les sujets.
* **Peut modifier** — modifie ses propres messages.
* **Peut supprimer** — supprime ses propres messages.
* **Peut modérer** — modère le forum.

Sous la liste des sujets, le forum indique au visiteur ce qu'il peut faire parmi ces actions. La liste des sujets sans le droit « Peut voir » et un sujet sans le droit « Peut lire » répondent par une erreur 403.

---

## 2. Onglet d'accueil

La liste de tous les forums avec le nombre de sujets, de réponses et l'état de chacun, sous forme de tableau, comme les autres listes du panneau d'administration. Les colonnes sont « № », « Forum », « Sujets », « Messages » et « Statut ». L'icône « i » à côté du nom d'un forum ouvre sa description, le voyant de la colonne « Statut » indique si le forum est activé. Le tableau se trie par n'importe quelle colonne d'un clic sur son en-tête, et le sélecteur de vue au-dessus change l'aspect des lignes (« Standard », « Complet », « Compact », « Cartes »). Les forums eux-mêmes se créent et se modifient dans la section « Catégories ».

### Synchronisation

L'onglet **« Synchronisation »** n'ouvre pas de page séparée. Il compare aussitôt les nombres stockés avec la réalité, corrige les écarts et ramène à l'onglet d'accueil avec le résultat. Deux choses sont vérifiées :

* **les totaux des rubriques** — combien de sujets et de réponses compte chaque forum, sous-forums compris, et quel est le dernier message ; le premier message d'un sujet compte comme un sujet, et non comme une réponse ;
* **le nombre de réponses d'un sujet** — il est stocké avec le sujet et s'affiche dans la liste.

Lancez-la après une restauration depuis une sauvegarde et après des modifications de la base de données faites en dehors du forum. Lancez-la aussi chaque fois que les nombres de sujets et de messages de la liste des forums vous semblent douteux.

> [!NOTE]
> La synchronisation **ne réécrit pas tout d'un bloc** : elle compte d'abord, puis n'écrit que ce qui diverge. Si le forum est en ordre, elle le signale et n'écrit rien dans la base. Si quelque chose a été corrigé, elle indique combien de rubriques et combien de sujets.
>
> La réponse quand le forum est en ordre — « Les totaux du forum correspondent à ses sujets et messages. » La réponse après une correction — « Réparé. Forums : …, sujets : …. » avec les nombres corrigés.

Un écart ne devrait pas apparaître de lui-même. Les actions ordinaires — nouveau sujet, réponse, déplacement et suppression — recalculent les totaux d'elles-mêmes.

---

## 3. Configuration

Le formulaire se compose de trois fenêtres : **Sujets et listes**, **Publication** et **Boutons utilisateur**. Les paramètres sont présentés dans l'ordre du formulaire.

Fenêtre « Sujets et listes » :

| Paramètre | Description |
|---|---|
| **Séparateur de catégories** | Le signe entre le mot « Forum » et le nom de la rubrique dans le titre de la liste des sous-forums |
| **Nombre de sujets par page** | La taille de la page de la liste des sujets du forum ; 50 à l'installation. C'est un nombre propre au forum : le nombre commun du site ne s'y applique pas |
| **Nombre minimal de messages dans un sujet populaire** | Quand un sujet atteint ce nombre, il reçoit l'icône « Sujet populaire » |
| **Nombre maximal de caractères dans le mot** | Un filtre antispam. Les messages contenant des mots plus longs que la limite sont refusés avec la réponse « Vous avez saisi un mot trop long ! », y compris lors de la modification rapide. Zéro lève la limite |
| **Entrées par page du site** | Combien de messages affiche la page d'un sujet. Un champ vide prend le nombre de « Configuration » (fenêtre « Listes et blocs en direct »), qui apparaît en gris dans le champ |
| **Numéros de page dans la pagination du site** | Combien de numéros de page affichent les paginations des sujets et des messages ; un champ vide prend de même le nombre commun |
| **Forum utilisé comme corbeille** | Les sujets supprimés ne sont pas supprimés définitivement, mais déplacés dans le forum indiqué. La valeur « Aucun » laisse le forum sans corbeille, et la suppression est définitive |
| **Tri** | L'ordre des messages dans un sujet. « Dans l'ordre croissant » place les anciens messages en haut, « Dans l'ordre décroissant » les récents |

Fenêtre « Publication » :

| Paramètre | Description |
|---|---|
| **Fonctionne lorsque les droits correspondants sont définis dans les catégories.** | C'est le libellé du choix pour les messages des invités. « Avec le contrôle du modérateur » masque le message d'un invité jusqu'à sa vérification, « Sans contrôle du modérateur » le publie aussitôt. Le choix fonctionne dans les forums où les invités ont le droit « Peut créer » ou « Peut répondre » |
| **Intervalle minimal entre les publications, en secondes** | La pause entre deux nouveaux sujets ou réponses depuis une même adresse IP et d'un même membre. 30 secondes à l'installation. Avant la fin du délai, le formulaire répond « L'intervalle minimal entre les messages est de 30 secondes. » et reste ouvert avec le texte saisi. La modification d'un message n'attend pas la pause. Zéro lève la limite |
| **Permettre de publier, de modifier et de supprimer des messages et sujets sur le forum ?** | Désactivé, ce paramètre ferme la publication, la modification et la suppression, et avec elles les actions du modérateur sur les sujets. La modification rapide est alors fermée à tous, modérateurs compris. Le formulaire d'un nouveau sujet ou d'une réponse répond « Publication sur le forum désactivée ! » |
| **Activer le formulaire de réponse rapide ?** | Afficher/masquer le champ de réponse directement sous la liste des messages du sujet |
| **Afficher la date de la dernière modification des messages ?** | Afficher à tous la mention de l'heure de la dernière modification d'un message. Les modérateurs la voient toujours |
| **Informer les auteurs des sujets en cas de nouveaux messages ?** | L'auteur d'un sujet reçoit un e-mail quand quelqu'un d'autre y répond, si « Recevoir les notifications de nouveaux messages dans mes sujets du forum ? » est activé dans son profil. Un même sujet n'envoie pas plus d'un e-mail par heure. Pour une réponse en attente de vérification, l'e-mail part après son approbation |

La fenêtre « Boutons utilisateur » définit les éléments du menu de l'auteur d'un message :

| Paramètre | Description |
|---|---|
| **Afficher le bouton de message privé à l'utilisateur ?** | L'élément « Envoyer un message privé ». Visible quand les messages privés sont activés sur le site et que l'auteur est inscrit |
| **Afficher le bouton vers le profil de l'utilisateur ?** | L'élément « Informations personnelles » avec un lien vers le profil de l'auteur inscrit |
| **Afficher le bouton pour aller sur le site de l'utilisateur ?** | L'élément « Visiter le site web ». Visible quand l'auteur a indiqué un site dans son profil |

Le bouton « Enregistrer » enregistre les paramètres et répond « Les modifications ont été enregistrées avec succès. » Les refus à l'enregistrement :
* **« Le champ « … » accepte un nombre de … à …. »** Le nombre est hors limites, voir le tableau à la fin de la page.
* **« Le jeton de sécurité ne correspond pas ! »** Le formulaire est périmé. Rouvrez l'onglet « Configuration » et enregistrez de nouveau.
* **« Une erreur s'est produite lors de l'écriture du fichier ! »** Le site n'a pas pu écrire le fichier de paramètres `config/forum.php`. Vérifiez ses droits.
* **« Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. »** Un enregistrement précédent des paramètres du site s'est interrompu, et le site n'accepte pas de nouveaux enregistrements pour l'instant.

---

## 4. Modération du forum

Toute la modération se fait dans l'**interface publique** du forum (pas dans le panneau d'administration).

### Modération des sujets

Sous la liste des sujets, le modérateur dispose d'une ligne d'actions avec le compteur « Marqués », la liste « Action » et le bouton « OK ». Le modérateur coche un ou plusieurs sujets, choisit l'action et clique sur « OK ». La même ligne figure sous un sujet ouvert et n'agit que sur lui. Les actions de la liste :
* **Fermer pour vérification** — le sujet est masqué aux utilisateurs. Seuls les modérateurs de ce forum le voient.
* **Fermer complètement** — le sujet s'affiche dans la liste, mais il est fermé à la lecture et aux réponses.
* **Ouvrir en lecture seule** — les utilisateurs peuvent lire, mais pas répondre.
* **Ouvrir à la lecture et à la publication** — l'état normal d'un sujet.
* **Marquer comme important** — le sujet s'affiche au-dessus des sujets ordinaires (mais sous les annonces).
* **Marquer comme annonce** — le sujet est épinglé en haut de tous les sujets du forum.
* **Supprimer** — comme la suppression d'un message, voir ci-dessous.
* **Déplacer dans la catégorie** — déplace le sujet avec toutes ses réponses dans une autre rubrique du forum. La rubrique se choisit dans la même liste.

L'action ne s'applique qu'aux sujets du forum dans lequel la liste est ouverte. Quand le paramètre « Permettre de publier, de modifier et de supprimer des messages et sujets sur le forum ? » est désactivé, la ligne d'actions ne change rien.

La liste des sujets est triée par état, et au sein d'un état, par l'heure du dernier message. En haut figurent les annonces, puis les sujets importants, puis les sujets ouverts ordinaires. Plus bas viennent les sujets en lecture seule et ceux fermés complètement, et les sujets fermés pour vérification se trouvent tout à la fin, sur les dernières pages. L'icône devant le titre d'un sujet indique son état, et la légende des icônes figure sous la liste.

### Vérification et publication différée

Avec le choix « Avec le contrôle du modérateur », le message d'un invité n'est vu que par les modérateurs, avec la mention « Message fermé, en attente de vérification ». De même, le sujet et la réponse d'un membre pour lequel « Faire vérifier les messages de l'utilisateur par un modérateur ? » est activé dans la section « Utilisateurs », formulaire « Édition complète », restent masqués jusqu'à la vérification. Le formulaire lui affiche le même avertissement. Le formulaire d'un nouveau sujet ou d'une réponse affiche à l'invité l'avertissement « Votre message ne sera publié qu'après vérification et autorisation de l'administrateur. » Pour publier le message, ouvrez-le par « Édition complète » et changez la valeur du champ « Actions du modérateur » :
* pour une réponse — « Ouvrir » au lieu de « Fermer »
* pour un sujet — l'un des états ouverts de la liste ci-dessus

Dans le même formulaire, le modérateur voit le champ « Date de publication ». Un sujet dont la date est dans le futur reste masqué aux utilisateurs jusqu'à ce moment, et le modérateur le voit dans la liste avec l'icône « Sujet programmé ».

### Modération des messages

À côté de chaque message, le modérateur voit une icône de menu (Éditeur) avec les fonctions :
* **Modification rapide** — la modification du texte du message directement sur la page du sujet (voir ci-dessous).
* **Édition complète** — le formulaire de modification complet.
* **Suppression d'un objet** — avant la suppression, le forum demande une confirmation. Si un **« Forum utilisé comme corbeille »** est défini dans les paramètres, le sujet y est déplacé avec toutes ses réponses, et une réponse y devient un sujet à part. La suppression dans la corbeille, ou sans corbeille, est définitive. L'adresse d'un sujet supprimé répond « 410 Gone ».

Un auteur qui a un compte voit le même menu sur ses propres messages. Les éléments de modification lui sont donnés par le droit « Peut modifier », tant que le sujet est ouvert. L'élément de suppression est donné par le droit « Peut supprimer », et l'état du sujet n'y change rien.

### Modification rapide

Le texte du message se transforme en éditeur au même endroit. **« Enregistrer »** (ou Ctrl+Entrée) enregistre le texte et affiche le résultat sans rechargement. **« Retour »** (ou Échap) rétablit l'affichage précédent sans requête au serveur, et si le texte a déjà été modifié, demande d'abord une confirmation.

Qui peut modifier :
* **Modérateur de la rubrique** — n'importe quel message de sa rubrique, y compris dans un sujet fermé.
* **Auteur** avec un compte — son propre message, si son groupe a le droit **« Peut modifier »** dans la rubrique (section « Catégories ») et que le sujet est ouvert. Un message écrit par un invité ne peut être modifié que par le modérateur.

Ce qui est vérifié à l'enregistrement :
* Le paramètre **« Permettre de publier, de modifier et de supprimer des messages et sujets sur le forum ? »** doit être activé — cela vaut aussi pour les modérateurs.
* La limite **« Nombre maximal de caractères dans le mot »** et la taille autorisée du texte.
* Les fichiers joints. Un nouveau nom de fichier dans la balise `[attach=…]` est accepté si l'auteur a téléversé le fichier lui-même, si c'est un modérateur du forum qui écrit, ou si le fichier figure déjà dans les messages de ce sujet.
* Le droit et l'état du sujet sont vérifiés **de nouveau au moment de l'écriture**. Si le sujet a été fermé ou le message déplacé dans une rubrique sans droit de modification pendant que l'auteur modifiait le texte, l'enregistrement est refusé.

> [!NOTE]
> Si quelqu'un d'autre a modifié le message entre-temps, l'enregistrement n'écrit rien et demande s'il faut remplacer le nouveau texte par le vôtre. Un refus, quelle qu'en soit la cause, s'affiche dans un message contextuel, et l'éditeur et le texte saisi restent en place. Enregistrer de nouveau le même texte ne change rien.

La mention de l'heure de la dernière modification se met à jour dès l'enregistrement ; qui la voit dépend du paramètre **« Afficher la date de la dernière modification des messages ? »** — les modérateurs la voient toujours.

---

## 5. Création des modérateurs

La nomination des modérateurs du forum se fait en trois étapes :
1. Dans la section **« Groupes »**, créez un groupe d'utilisateurs pour les modérateurs.
2. Ajoutez au groupe les utilisateurs voulus.
3. Dans la section **« Catégories »**, indiquez ce groupe dans les champs des droits de modération des forums voulus.

> [!NOTE]
> Un membre de ce groupe devient modérateur de ces forums. Il reçoit la ligne d'actions et le menu des messages. Il voit les sujets et les messages fermés pour vérification, ainsi que les sujets dont la date de publication est dans le futur. Il les approuve et répond dans un sujet ouvert en lecture seule. Le même droit s'applique hors des pages du forum. La recherche du site lui trouve les sujets fermés complètement, et le bloc des derniers sujets lui montre les sujets masqués. Il peut aussi évaluer un tel sujet et l'ajouter aux favoris. L'administrateur avec un accès complet et l'administrateur qui a le droit sur la section « Forum » modèrent tous les forums.

---

## 6. Page d'un sujet

* **Menu de l'auteur d'un message.** L'élément « Répondre en citant ce message » ouvre le formulaire de réponse avec une citation. L'élément « Répondre à l'auteur » insère le nom de l'auteur dans le formulaire de réponse rapide et n'est visible que si celui-ci est activé. Les autres éléments sont définis par la fenêtre « Boutons utilisateur ».
* **Formulaire de réponse rapide.** Il se trouve sous les messages pour ceux qui peuvent répondre dans le sujet. Un invité y indique « Votre nom ».
* **Évaluation.** Un sujet s'évalue sur son premier message.
* **IP de l'auteur.** Seul le modérateur la voit sur un message.
* **Refus du formulaire.** « Le champ du titre/nom est vide ! », « Le champ de texte est vide ! », « Vous avez saisi un mot trop long ! » et « Vous n'avez pas indiqué votre nom ! » Le formulaire refuse un nouveau sujet ou une réponse envoyés avant la fin de la pause avec la réponse « L'intervalle minimal entre les messages est de … secondes. » Le formulaire reste ouvert avec le texte saisi.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut. Dans les champs « Nombre de sujets par page » et « Nombre minimal de messages dans un sujet populaire », c'est 10. Dans le champ « Nombre maximal de caractères dans le mot », c'est 0. Dans le champ « Intervalle minimal entre les publications, en secondes », c'est 30. Un champ vide de sa propre pagination, ou un zéro dans ce champ, prend le nombre commun de « Configuration ».

| Champ | De | À |
| --- | --- | --- |
| Nombre de sujets par page | 1 | 1000 |
| Nombre minimal de messages dans un sujet populaire | 1 | 100000 |
| Nombre maximal de caractères dans le mot | 0 | 1000 |
| Intervalle minimal entre les publications, en secondes | 0 | 86400 |
| Entrées par page du site | 1 | 100 |
| Numéros de page dans la pagination du site | 1 | 20 |
