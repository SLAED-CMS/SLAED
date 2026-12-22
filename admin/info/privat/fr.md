# Messages privés

La section **« Messages privés »** gère la messagerie interne du site, dans laquelle les utilisateurs inscrits correspondent entre eux. L'administrateur dispose d'une vue d'ensemble de toute la correspondance, peut supprimer des messages un par un et paramétrer les règles selon lesquelles la messagerie fonctionne dans l'espace personnel de l'utilisateur. La section est réservée à l'administrateur avec un accès complet.

---

## 1. Accueil (Liste des messages)

Le tableau commun de tous les messages de la base, les plus récents en haut. Le passage d'une page à l'autre et la suppression d'un message ne mettent à jour que le tableau lui-même, la page du panneau d'administration ne se recharge pas.

### Contenu du tableau

* **№** — l'identifiant du message dans la base.
* **Titre** — l'objet du message. L'icône bleue **`(i)`** devant l'objet déplie une fenêtre contextuelle avec le texte complet du message : inutile de lire la correspondance « de l'intérieur » de chaque message. Sous le texte, la fenêtre indique le statut du message et l'adresse IP d'où il a été envoyé. La fenêtre s'ouvre au survol du pointeur et au focus clavier (Tab).
* **Expéditeur** et **Destinataire** — les pseudos sous forme de liens vers les profils. Si le compte n'existe plus dans la base, la cellule affiche « *Invité* ».
* **Date** — quand le message a été envoyé, par rapport au moment présent (« il y a 2 jours »). L'heure exacte s'affiche au survol.
* **Statut** — l'icône de l'un des cinq états du message ; l'en-tête de la colonne est aussi une icône. La colonne se trie par état. Le nom de l'état s'affiche dans l'info-bulle au survol et sur la ligne « Statut » de la fenêtre contextuelle du message :
  * **Message non lu** (horloge) — livré, le destinataire ne l'a pas encore ouvert.
  * **Message lu** (coche verte) — le destinataire a ouvert le message.
  * **Message enregistré** (coche verte) — le destinataire a déplacé le message dans le dossier « Enregistrés ».
  * **Supprimé par le destinataire** / **Supprimé par l'expéditeur** (cercle gris barré) — l'une des parties a retiré le message de chez elle, l'autre l'a toujours. Les messages d'un compte supprimé reçoivent les mêmes statuts : ils restent chez l'interlocuteur.
* **Options** — un menu avec une seule action, « Suppression d'un objet ». La ligne disparaît aussitôt, et la suppression part vers le serveur au bout de 10 secondes. D'ici là, le bouton « Annuler » de la notification permet de l'annuler. Après la suppression, le panneau d'administration répond « L'objet a été supprimé avec succès. » Si le message n'existe plus, il répond « Erreur ».

### Tri et pagination

Les en-têtes de toutes les colonnes, sauf « Options », sont cliquables et trient **les lignes de la page en cours** : c'est un réarrangement rapide de la liste déjà chargée, pas une nouvelle requête sur toute la base. Le serveur renvoie toujours l'ordre « les plus récents ». Le nombre de lignes par page et le nombre de boutons de la pagination se fixent dans les paramètres communs du panneau d'administration (« Configuration », fenêtre « Listes et blocs en direct ») et par le choix du nombre de lignes près de la pagination.

> [!CAUTION]
> La suppression depuis le panneau d'administration efface physiquement le message de la base, d'un coup chez les deux correspondants, l'expéditeur comme le destinataire. La suppression par l'utilisateur fonctionne autrement. Elle ne masque le message que chez la partie qui l'a supprimé. C'est pourquoi ces messages restent dans cette liste avec le statut « Supprimé par le destinataire » ou « Supprimé par l'expéditeur ».

**Filtre.** Au-dessus du tableau se trouve la barre de filtre. Elle comprend **Statut** (non lu, lu, enregistré, supprimé par le destinataire, supprimé par l'expéditeur) et **Recherche**. Où chercher se choisit dans la liste à côté du champ. Ce sont « № », « Titre », « Expéditeur », « Destinataire » ou « Adresse IP ». Au départ, « Titre » est choisi. La recherche trouve aussi une partie d'un mot, et d'une longue requête elle ne prend que les 64 premiers caractères. Les résultats sont mis en évidence, et la touche « / » place le curseur dans le champ de recherche. Le décompte, les pages et les actions sur les lignes sélectionnées suivent le même critère. Quand rien ne correspond au critère, la liste affiche « Aucun résultat » et propose le bouton « Réinitialiser le filtre ».

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Il n'y a qu'une action, **Supprimer**, qui efface les messages sélectionnés chez les deux correspondants.

**Toutes les pages.** Quand toute la page est sélectionnée et qu'il y a plus d'une page, le tableau propose au-dessus **« Sélectionner les N »**, c'est-à-dire toutes les lignes du filtre en cours. L'action choisie part alors vers le serveur au bout des mêmes 10 secondes, par lots de 100 lignes. Une ligne au-dessus du tableau affiche « X traités sur N ». Le bouton « Pause » arrête et reprend le travail, et « Effacer la sélection » ramène la sélection à la page. Les lignes apparues après l'affichage de la liste ne sont pas touchées. Fermer l'onglet du navigateur arrête le travail, et ce qui a déjà été traité le reste.

> [!NOTE]
> On reconnaît un fil de correspondance à son objet : en répondant, l'utilisateur obtient un titre avec le préfixe `Réponse: `, en transférant, avec le préfixe `Transfert: `.

---

## 2. Configuration

Les règles selon lesquelles la messagerie fonctionne dans l'espace personnel de l'utilisateur, et la taille de ses pages. Tous les paramètres se trouvent dans une seule fenêtre, « Général », et s'enregistrent avec le bouton « Enregistrer ». Le panneau d'administration répond « Les modifications ont été enregistrées avec succès. » Si le fichier des paramètres n'a pas pu être écrit, il répond « Une erreur s'est produite lors de l'écriture du fichier ! »

### Affichage des listes

* **Entrées par page du site** — la taille de page dans la messagerie de l'utilisateur. Un champ vide prend le nombre de « Configuration » (fenêtre « Listes et blocs en direct ») ; ce nombre apparaît en gris dans le champ.
* **Numéros de page dans la pagination du site** — combien de boutons numérotés la pagination de la messagerie affiche avant que la liste ne soit abrégée par des points de suspension (`1 2 3 4 5 … 30`). À l'installation, *5* : la messagerie est étroite, et le nombre commun n'y tient pas.
* La taille de page et le nombre de numéros dans l'onglet « Accueil » de cette section sont communs à toutes les listes du panneau d'administration et se fixent dans « Configuration ».

### Règles d'envoi

* **Nombre maximal de caractères dans le mot** — protège la mise en page contre les « pavés » insécables. Un message dont le texte contient au moins un mot plus long que la limite n'est pas accepté à l'envoi. Cette vérification ne lit pas le titre du message. La longueur se compte en caractères et non en octets, de sorte que les lettres cyrilliques et latines se mesurent de la même façon. Par défaut *100*.
* **Intervalle minimal entre les publications, en secondes** — la pause entre deux messages d'un même expéditeur, une protection contre les envois groupés. Par défaut *60* ; l'utilisateur voit la valeur en vigueur dans l'indication du formulaire d'envoi : « Intervalle 60 s ».
* **Interdire l'envoi de messages à soi-même ?** — avec `Oui`, un message adressé à son propre compte est refusé, et la « Boîte de réception » ne peut pas servir de bloc-notes personnel.

### Capacité des dossiers

* **Nombre maximal de messages entrants** — combien de messages le dossier « Boîte de réception » d'un utilisateur peut contenir (par défaut *250*). Quand le dossier est plein, les nouveaux messages ne sont plus livrés à cet utilisateur : l'expéditeur reçoit un refus avec une explication, et le titulaire de la boîte une invitation à supprimer les anciens messages.
* **Nombre maximal de messages enregistrés** — la même capacité pour le dossier « Enregistrés » (par défaut *250*). La limite est vérifiée au moment où l'utilisateur déplace un message dans ce dossier. Quand il n'y a plus de place, les messages ne sont pas déplacés, et l'utilisateur voit « La limite de 250 messages enregistrés est atteinte! » avec le conseil de supprimer les anciens.

> [!IMPORTANT]
> Les champs sous lesquels figure la mention « Indiquez « 0 » pour supprimer toutes les limites. » comprennent le zéro de la même façon : comme **absence de limite**, et non comme une interdiction. Zéro dans la capacité d'un dossier désactive le contrôle du dépassement, et l'utilisateur voit sur l'anneau la mention « Sans limite ». Zéro dans l'intervalle d'envoi supprime la pause. Zéro dans la longueur du mot supprime le contrôle de la longueur. Le dossier « Envoyés » n'est jamais limité : son volume ne se paramètre pas.

### Notifications et présentation

* **Informer les utilisateurs des nouveaux messages ?** — avec `Oui`, un nouveau message déclenche en plus un e-mail à l'adresse du destinataire. La notification n'est envoyée que si le destinataire lui-même a activé dans son profil l'option « Recevoir les notifications de nouveaux messages privés ? » : le paramètre global ne la remplace pas.
* **Afficher le bouton vers le profil de l'utilisateur ?** — affiche, à la lecture d'un message, un bouton vers le profil de l'interlocuteur.
* **Afficher le bouton pour aller sur le site de l'utilisateur ?** — affiche un bouton vers le site que l'interlocuteur a indiqué dans son profil. Le bouton n'apparaît que si le site est renseigné dans le profil.
* **Activer les messages privés ?** — l'interrupteur général. Avec `Non`, la messagerie est désactivée sur tout le site : la section de l'espace personnel, l'élément de la navigation et les boutons « Envoyer un message privé » des profils, des commentaires et du forum disparaissent.

---

## 3. La section côté utilisateur

La page de la messagerie dans l'espace personnel est `Profil → Messages privés`. Comprendre son fonctionnement aide à lire les demandes adressées au support.

### Étagères et quotas

Au-dessus de la messagerie se trouve une barre de quatre tuiles. Ce sont **Boîte de réception**, **Envoyés**, **Enregistrés** et l'action **Écrire**. Chaque tuile porte l'anneau de remplissage du dossier et une mention du type « 240 sur 250 ». Quand le dossier est rempli à plus de 95 %, la mention reçoit en plus « 10 libres ». Pour les dossiers sans limite, l'anneau est plein, avec la mention « Sans limite ». La couleur de l'anneau change à mesure que le dossier se remplit, d'une teinte calme à une teinte d'alerte. « Boîte de réception » et « Enregistrés » portent des compteurs de non-lus. Ensemble, ils donnent le même nombre que le compteur de la navigation de l'espace personnel.

### Deux colonnes

À gauche, la liste des messages, à droite, la zone de lecture. Le message ouvert ne remplace pas la liste : la position de défilement, les messages cochés et le filtre en cours sont conservés. Sur les écrans étroits, les colonnes s'affichent tour à tour, avec le bouton « Retour à la liste ». Un message reçu est marqué comme lu au moment où il est ouvert.

### Recherche, filtres, tri

Au-dessus de la liste se trouve une barre avec une recherche par objet, texte et auteur, des pastilles de filtre et le tri. Les pastilles « Tous », « Non lus », « Lus », « 7 derniers jours » et « Plus d'un mois » (plus de 30 jours) sont les mêmes dans chaque dossier. Le tri peut être « Les plus récents », « Les plus anciens », « Non lus d'abord » ou « Par correspondant ». Le chiffre de chaque pastille indique combien de messages ce critère trouverait dans le dossier en cours. Au bord droit de la barre des filtres se trouve le compteur « Affichés 1–25 », et quand un filtre est actif, « N trouvés sur M ». Sous la liste se trouvent la pagination avec la ligne « 1 sur 2 · Affichés 1–25 · Total 33 » et la barre des actions groupées.

### Actions groupées et pile Focus

On coche des messages et on leur applique l'une des actions. Dans « Boîte de réception », ce sont « Marquer comme lu », « Marquer comme non lu », « Enregistrer » et « Supprimer ». Dans « Enregistrés », « Retirer des messages enregistrés » remplace « Enregistrer ». Dans « Envoyés », il n'y a que « Supprimer ». Si aucun message n'est coché, la page répond « Sélectionnez les messages auxquels l'action s'applique. » L'action ramène l'utilisateur sur la même page, avec la même recherche, le même filtre et le même tri.

Tant que l'utilisateur a des messages non lus, « Focus » se trouve au-dessus de la liste « Boîte de réception » : une pile des six derniers messages non lus, enregistrés compris. Chaque message de la pile a les actions « Voir », « Réponse », « Marquer comme lu », « Enregistrer » ou « Retirer des messages enregistrés », et « Supprimer ». Quand il n'y a aucun non-lu, la pile n'est pas affichée. L'en-tête de la pile porte une pastille avec le compteur des non-lus et replie la pile d'un clic. Le navigateur mémorise cet état, comme pour les étagères des favoris.

### Notifications

Toutes les notifications de la page — refus d'une action, compte rendu d'envoi, dossier plein — s'affichent dans un seul emplacement sous la pile Focus, et non dans les colonnes. L'emplacement est redessiné entièrement à chaque action, si bien qu'une ancienne notification ne survit pas à la suivante.

### Envoi, réponse et transfert

Le formulaire d'envoi s'ouvre dans la colonne de droite. Le champ du destinataire suggère des noms au fil de la saisie. Quand le nom correspond exactement à un compte, le champ affiche la fiche du destinataire avec une estimation de sa boîte. L'estimation est « Place dans la boîte », « Boîte presque pleine » ou « Boîte pleine ». « Boîte presque pleine » signifie que la boîte de réception du destinataire est remplie à plus de 75 %. La fiche ne révèle pas les nombres exacts de la boîte d'autrui. À côté se trouvent des indications sur les limites en vigueur : intervalle d'envoi, longueur du nom et longueur du titre. Les boutons « Réponse » et « Transférer » ouvrent le même formulaire avec les données déjà remplies, le bouton « Vider » efface les trois champs.

Après l'envoi, l'utilisateur voit « Un message à l'utilisateur … a été envoyé avec succès. » Un refus en donne la raison :

* « Le nom du destinataire est manquant ! Saisissez le nom complet de l'utilisateur ou choisissez-le dans la liste. » — le champ du destinataire est vide.
* « Le destinataire avec le nom spécifié est introuvable ! Vérifiez le nom d'utilisateur et réessayez. » — il n'existe aucun compte de ce nom.
* « Il est interdit de s'envoyer des messages à soi-même ! » — l'interdiction d'écrire à soi-même est activée.
* « Le champ du titre/nom est vide ! » et « Le champ de texte est vide ! » — le titre ou le texte est vide.
* « Vous avez saisi un mot trop long ! » — un mot du texte dépasse la limite fixée dans les paramètres.
* « L'intervalle minimal entre les messages est de 60 secondes. » — la pause après le message précédent n'est pas encore écoulée. Le nombre vient des paramètres.
* « Le message à l'utilisateur … ne peut pas être envoyé, car sa boîte de réception est pleine. » — la boîte du destinataire est pleine.

> [!TIP]
> Un lien direct de la forme `/account/privat/123` ouvre un message précis : c'est justement ce lien que contiennent les notifications par e-mail. Un message d'autrui ne s'ouvre pas par un tel lien : l'utilisateur voit une zone de lecture vide.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut. Pour reprendre le nombre commun de « Configuration », laissez vide le champ de pagination propre à la section : le navigateur n'accepte pas zéro.

| Champ | De | À |
| --- | --- | --- |
| Entrées par page du site | 1 | 100 |
| Numéros de page dans la pagination du site | 1 | 20 |
| Nombre maximal de caractères dans le mot | 0 | 1000 |
| Intervalle minimal entre les publications, en secondes | 0 | 86400 |
| Nombre maximal de messages entrants | 0 | 100000 |
| Nombre maximal de messages enregistrés | 0 | 100000 |
