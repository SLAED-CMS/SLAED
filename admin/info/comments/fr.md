# Commentaires

La section **Commentaires** est l'outil central de gestion de toutes les discussions que les visiteurs laissent sur les contenus du site. Les commentaires sont pris en charge par les profils des utilisateurs (`account`), les sondages (`voting`) et les types Node dont la fonction de commentaires est activée. La section est réservée à l'administrateur avec un accès complet.

> [!NOTE]
> Un commentaire est stocké tel que l'auteur l'a saisi, avec le balisage Markdown. Le site construit la mise en forme à l'affichage, et chaque retour à la ligne de l'auteur est conservé. Toutes les entrées ont le même format, c'est pourquoi changer d'éditeur sur le site ne modifie pas l'aspect des messages déjà écrits.

---

## 1. Accueil

La liste des commentaires publiés. Le tableau a les colonnes « № », « Commentaire », « Module », « Posté par », « Date », « Statut » et « Options ». La colonne « Commentaire » contient les 120 premiers caractères du texte sans balisage. Le module est nommé dans la langue du panneau d'administration. Un commentaire sur un contenu affiche le module et le type de contenu, par exemple « Contenus - Nouvelles ». Pour un invité, la colonne « Posté par » affiche le nom qu'il a indiqué, ou « Invité ». L'ordre des lignes est fixé par le champ « Tri » de l'onglet « Configuration ».

**Filtre.** Au-dessus du tableau se trouvent la liste **Module** et le champ **Recherche**. La liste « Module » propose « Tous » et les modules qui ont des commentaires. Le choix d'un module s'applique aussitôt, la recherche se lance avec le bouton « OK ». La recherche porte sur une partie de la valeur de l'un des champs : « № », « Commentaire », « Posté par », « Module » ou « Adresse IP ». Dans le champ « Posté par », elle regarde à la fois le pseudo de l'utilisateur et le nom de l'invité. Dans le champ « Module », elle cherche le nom technique du module en lettres latines, par exemple `voting`, et non le nom traduit. Les correspondances sont surlignées. Le filtre s'applique aux deux onglets de la liste. Le décompte, les pages et les actions sur les lignes sélectionnées suivent la même condition. Quand rien ne correspond à la condition, la liste affiche « Aucun résultat » et propose le bouton « Réinitialiser le filtre ». Quand il n'y a aucun commentaire, elle affiche « Aucune information ».

**Statut** — une icône d'état, et l'en-tête de la colonne est aussi une icône. Une coche verte signifie que le commentaire est activé, un cercle gris barré qu'il est désactivé. La colonne se trie par état. L'info-bulle au survol nomme l'état. L'icône elle-même n'est pas cliquable : le statut se change par un élément du menu « … » de la ligne.

**Menu « … » de la ligne :**
* **Affichage détaillé** — la page du contenu, ouverte sur la page de la discussion qui contient ce commentaire.
* **Répondre sur le site** — la même page, directement dans le formulaire de réponse à ce commentaire.
* **Édition complète** — le formulaire de modification du texte. Au-dessus du champ « Commentaire », il affiche le module, le numéro du contenu, l'auteur, la date, l'heure de la dernière modification, l'adresse IP et le statut. La modification n'est soumise ni à la limite de temps, ni aux vérifications de l'auteur, c'est-à-dire la longueur des mots, l'interdiction des liens et la censure. Le formulaire n'enregistre pas un texte vide et répond « Le champ de texte est vide ! » Il n'enregistre pas non plus un texte plus long que la taille autorisée. Il n'enregistre pas davantage un texte auquel on a ajouté `[attach=…]` avec le nom d'un fichier que ce contenu n'a pas. Les balises `[usehtml]`, `[usephp]` et `[block=id]` sont retirées du texte. Après l'enregistrement, le commentaire reçoit la mention « Modifié ».
* **Tous les commentaires de l'auteur** et **Tous les commentaires de cette IP** — la liste se restreint par une recherche dans le champ « Posté par » ou « Adresse IP ». Le filtre reste dans l'adresse. C'est pratique pour traiter le spam d'une même source.
* **Activer** ou **Désactiver** — selon l'onglet. Le commentaire passe dans l'autre onglet, c'est pourquoi la ligne disparaît de la liste.
* **Suppression d'un objet** — sans confirmation. Tant que le compte à rebours court, « Annuler » annule la suppression. Ensuite, le commentaire ne peut plus être restauré depuis le panneau d'administration.

**« Annuler ».** La suppression et le changement de statut ont lieu aussitôt, sans rechargement : la ligne disparaît, le focus passe à la ligne suivante, et en bas apparaît une notification avec le bouton « Annuler » et un anneau de compte à rebours. L'action part au serveur au bout de 10 secondes ; d'ici là, « Annuler » rétablit la ligne, et rien ne change dans la base. Si vous quittez la page plus tôt, l'action est envoyée au moment du départ. Si le serveur refuse, la ligne revient et la notification signale l'erreur. Quand toutes les actions différées sont parties, la liste se redessine sur place, pour que la pagination et les compteurs soient justes.

**Lignes sélectionnées :**
* les cases à cocher portent pour le lecteur d'écran le nom de la ligne (« Commentaire 20679 »), la case de l'en-tête coche toutes les lignes affichées et montre une sélection partielle ;
* en bas, le compteur « Sélectionnés : N », à côté la liste des actions (**Activer** ou **Désactiver** — selon l'onglet, **Supprimer**) et « OK ». « OK » n'est disponible que si quelque chose est sélectionné. L'action passe elle aussi par « Annuler » ;
* quand toute la page est sélectionnée et qu'il y a plus d'une page, au-dessus du tableau s'affiche **« Sélectionner les N »** — tous les commentaires du filtre en cours. L'action choisie part alors au serveur par lots de 100 lignes : une ligne au-dessus du tableau affiche « X traités sur N », le bouton « Pause » interrompt le traitement et le reprend. Chaque ligne est traitée comme lors d'une action isolée, avec les mêmes points et les mêmes compteurs. Fermer l'onglet arrête le traitement ; ce qui a déjà été traité le reste.

**Touches** (tant que le curseur n'est pas dans un champ de saisie ; toutes sont listées dans l'info-bulle ⓘ à gauche de la pagination) :
* `J` et `K` — la ligne suivante et la précédente, la ligne est encadrée et reçoit le focus ;
* `X` — sélectionner la ligne, `E` — ouvrir sa modification ;
* `/` — le champ de recherche de la liste, `Ctrl`+`K` — la navigation rapide, `[` — replier le menu ;
* les flèches gauche et droite — les pages.

**Vue de la liste** — quatre boutons à droite au-dessus du tableau, les flèches passent de l'un à l'autre :
* **Standard** — chaque ligne tient sur une seule ligne de texte, un texte long est coupé par des points de suspension ;
* **Complet** — le commentaire et le module s'affichent en entier, la ligne s'agrandit selon le texte ;
* **Compact** — les lignes sont moins hautes, la police plus petite, l'écran en contient davantage ;
* **Cartes** — une grille de cartes : le statut, le numéro et le module, le texte sur deux lignes, l'auteur et la date.

Le choix est mémorisé pour toutes les listes du panneau d'administration et s'applique dès le premier affichage. Sur un téléphone, chaque ligne est une carte avec les noms des colonnes, et quand des lignes sont sélectionnées, l'action se place au bas de l'écran.

**Tri** — un clic sur l'en-tête d'une colonne, ou Tab jusqu'à lui puis Entrée ; un nouveau clic inverse l'ordre. C'est la page affichée qui est triée ; le choix est mémorisé dans ce navigateur, rétabli à l'ouverture suivante et annoncé au lecteur d'écran.

La **Date** est affichée par rapport au moment présent (« il y a 9 mois »), l'heure exacte apparaît dans l'info-bulle au survol. L'icône ⓘ du commentaire est un bouton : au survol ou au focus, elle affiche le module, le CID (le numéro du contenu commenté), la date et l'IP.

Les lignes qu'apportent un filtre, un onglet ou une page de la pagination apparaissent l'une après l'autre ; quand le mouvement est désactivé (« Options » → « Mouvement »), elles apparaissent aussitôt.

---

## 2. Modération

Les commentaires envoyés en prémodération. Cela se produit quand :
* Le champ « Commentaires » du contenu a la valeur « Avec le contrôle du modérateur ».
* Le commentaire vient d'un invité, et le champ « Autoriser les invités à publier ? » a la valeur « Avec le contrôle du modérateur ».
* Dans le formulaire de l'utilisateur du panneau d'administration, l'auteur a « Oui » dans le champ « Faire vérifier les messages de l'utilisateur par un modérateur ? »

Le commentaire de l'administrateur avec un accès complet et celui de l'administrateur de ce module sont publiés aussitôt.

Le modérateur de son module voit aussi ces entrées sur le site lui-même, en pâle ; pour les autres visiteurs, elles n'existent pas.

La liste, le filtre, le menu de la ligne et les actions sur les lignes sélectionnées sont ici les mêmes que dans l'onglet « Accueil ». « Activer » remplace « Désactiver ». Quand la file est vide et qu'aucun filtre n'est défini, la liste affiche « Tout est vérifié : la file est vide. »

---

## 3. Configuration

Tous les champs se trouvent dans une seule fenêtre, « Général ». Le bouton « Enregistrer » les enregistre d'un coup et répond « Les modifications ont été enregistrées avec succès. »

**Affichage et pagination :**
* **Entrées par page du site** — combien de commentaires **racines** afficher par page. Les réponses ne comptent pas : elles arrivent avec leur racine. Un champ vide prend le nombre de « Configuration » (fenêtre « Listes et blocs en direct »), qui apparaît en gris dans le champ.
* **Numéros de page dans la pagination du site** — combien de numéros de page la pagination affiche sous les commentaires ; un champ vide prend de même le nombre commun.
* **Réponses affichées sous un commentaire** — combien de réponses afficher d'emblée ; les autres se cachent derrière le lien « Afficher les réponses (N) ». Cela limite la longueur de la page quand une longue discussion s'est développée sous un seul message.
* La taille de la page et le nombre de numéros dans la liste de cette section du panneau d'administration sont communs à toutes les listes du panneau et se définissent dans « Configuration ».
* **Tri** — l'ordre des commentaires sur le site et dans les listes de cette section. « Dans l'ordre croissant » place en haut les plus anciens, « Dans l'ordre décroissant » les plus récents.

**Limites et protection contre le spam :**
* **Nombre maximal de caractères dans le mot** — c'est le mot **le plus long** du message qui est vérifié, et ce sont les caractères qui sont comptés, pas les octets. Le site refuse un message avec un mot plus long par les mots « Vous avez saisi un mot trop long ! » La valeur `0` lève la limite.
* **Délai de modification d'un message par l'utilisateur, en minutes** — le temps dont l'auteur dispose pour la modification rapide de son commentaire sur le site, à compter de l'envoi. Avec `0`, l'auteur ne peut pas modifier son commentaire.
* **Intervalle minimal entre les publications, en secondes** — le contrôle anti-flood. Le site prend l'heure du dernier commentaire venu de la même adresse IP et n'en accepte pas de nouveau depuis cette adresse avant la fin de l'intervalle. La valeur `0` lève la limite. L'auteur voit le refus « L'intervalle minimal entre les messages est de N secondes. » La limite est commune à tous ceux qui écrivent depuis la même adresse (bureau, Wi-Fi partagé), et elle s'applique aussi aux administrateurs.
* **Autoriser les invités à publier ?** — « Désactiver » interdit aux invités d'écrire, « Avec le contrôle du modérateur » envoie leurs commentaires dans l'onglet « Modération », « Sans contrôle du modérateur » les publie aussitôt. L'invité doit indiquer un nom : sans lui, le site répond « Vous n'avez pas indiqué votre nom ! »

**Gestion des liens :**

> [!CAUTION]
> Les interdictions ne s'appliquent ni à l'administrateur avec un accès complet ni aux administrateurs des modules concernés.

* **Interdiction de publier des liens** — « Aucun » autorise les liens. « Seulement les utilisateurs anonymes » refuse le message d'un invité qui contient un lien. « Tous les utilisateurs » refuse un tel message aussi bien d'un invité que d'un utilisateur. L'auteur voit le refus « Les liens sont interdits dans les commentaires ! » L'interdiction trouve l'adresse d'un site n'importe où dans le texte, même dans un bloc de code. C'est une adresse avec `http://`, `https://` ou `ftp://`, et une adresse qui commence par `www.`. L'interdiction trouve un lien Markdown vers un autre site, quelle que soit la façon dont il est écrit. Un lien vers une page de ce site écrit depuis la racine, par exemple `[Nouvelles](/index.php?name=news)`, passe. L'interdiction ne touche pas aux adresses e-mail.

**Notifications et interface :**
* **Informer les administrateurs des nouvelles publications ?** — l'e-mail est reçu par les administrateurs abonnés aux notifications et ayant accès au module concerné. L'e-mail **est mis en file d'attente** au lieu d'être envoyé pendant la requête, si bien que le visiteur n'attend pas le serveur de messagerie. La livraison est assurée par la tâche du planificateur `maildrain`.
* **Afficher le bouton de message privé à l'utilisateur ?** — un élément du menu de l'auteur du commentaire. Il n'existe que pour un auteur inscrit et seulement si les messages privés sont activés.
* **Afficher le bouton vers le profil de l'utilisateur ?** — l'élément n'existe que pour un auteur inscrit.
* **Afficher le bouton pour aller sur le site de l'utilisateur ?** — l'élément existe si l'auteur a indiqué un site dans son profil.

---

## 4. Réponses et fils de discussion

Un commentaire peut être une réponse à un autre commentaire.

* Le bouton **« Répondre »** du menu du commentaire rattache le formulaire à ce message ; un second clic supprime ce rattachement et ramène la réponse au niveau supérieur. Le commentaire auquel vous répondez est mis en surbrillance.
* Les réponses s'affichent sous leur racine dans l'ordre où elles ont été écrites, avec un retrait selon la profondeur.
* **La profondeur est limitée à 20 niveaux.** Une réponse à un message qui se trouve déjà à la profondeur maximale n'est pas acceptée.
* On ne peut répondre qu'à un commentaire du même contenu. Une référence à un commentaire d'un autre contenu, supprimé ou invisible pour vous est refusée.
* La numérotation concerne les messages racines — les réponses n'en ont pas.

**Un commentaire supprimé qui a des réponses actives** ne disparaît pas, mais reste sous forme d'un message portant la mention de la suppression — sinon le fil en dessous serait rompu. Quand toutes les réponses auront aussi été supprimées, ce message disparaîtra de lui-même.

---

## 5. Modération depuis le site

L'administrateur et le modérateur du module gèrent les commentaires directement sur la page du contenu, sans passer par le panneau d'administration. Le menu de chaque commentaire propose :

* **Modification rapide** — l'éditeur s'ouvre à la place du texte (voir la partie suivante).
* **Fermer pour vérification** — le commentaire passe en prémodération. Il restera pâle pour vous et disparaîtra pour les autres.
* **Activer** — rétablit la publication.
* **Suppression d'un objet** — avec confirmation.

L'action ne met à jour **que le commentaire concerné** : la page ne se recharge pas, la liste n'est pas redessinée, la position de défilement est conservée.

> [!IMPORTANT]
> La suppression d'un commentaire est « douce ». L'entrée reste dans la base avec une marque de suppression, disparaît de toutes les listes et de tous les compteurs, mais n'est pas effacée. Une nouvelle suppression ne change rien et ne décale pas les compteurs une seconde fois.

---

## 6. Modification rapide

L'élément **« Modification rapide »** du menu du commentaire transforme son texte en éditeur au même endroit. **« Enregistrer »** (ou Ctrl+Entrée) enregistre le texte et affiche le résultat sans rechargement. **« Retour »** (ou Échap) rétablit l'affichage précédent sans requête au serveur, et si le texte a déjà été modifié, demande d'abord une confirmation.

Qui peut modifier :
* **Modérateur du module** — n'importe quel commentaire de ce module, à tout moment.
* **Auteur** avec un compte — son propre commentaire, tant que le **« Délai de modification d'un message par l'utilisateur »** de « Configuration » n'est pas écoulé, à compter de l'envoi du commentaire. Un invité ne peut pas modifier son commentaire.

À l'enregistrement, les mêmes règles s'appliquent que pour l'auteur : la limite de longueur des mots, l'interdiction des liens (sauf pour les modérateurs), la censure des mots (sauf pour les administrateurs) et la taille autorisée du texte. Le droit et le délai sont vérifiés **de nouveau au moment de l'écriture**, c'est pourquoi un délai écoulé pendant la modification fait refuser l'enregistrement.

> [!NOTE]
> Entre-temps, le commentaire peut avoir été modifié sur le site ou par le formulaire « Édition complète » du panneau d'administration. L'enregistrement n'écrit alors rien et demande s'il faut remplacer le nouveau texte par le vôtre. Un refus, quelle qu'en soit la cause, s'affiche dans un message contextuel, et l'éditeur et le texte saisi restent en place. Enregistrer de nouveau le même texte ne change rien.

La mention **« Modifié »** avec l'heure de la modification se met à jour dès l'enregistrement.

---

## 7. Comportement de la page

* Un nouveau commentaire s'ajoute à la liste **d'un seul bloc**, et non par le rechargement de toute la liste. S'il ne tombe pas sur la page ouverte, une notification apparaît avec un lien vers lui.
* Un commentaire en attente de vérification n'est **jamais** inséré dans la liste commune — un message de prémodération s'affiche à la place.
* Le lien **« Plus »** ajoute la page suivante à celle déjà ouverte. La pagination numérotée reste : elle donne une adresse aux pages et fonctionne quand JavaScript est désactivé.
* Le formulaire ne se vide **qu'après un commentaire enregistré**. Un envoi refusé conserve le texte saisi.
* Un nouvel envoi du même message (double clic, rechargement de la page) crée **une seule** entrée, et non deux.
* Le lien vers un commentaire précis dans un e-mail de notification ouvre la page de la discussion où il se trouve réellement.

---

## 8. Compteurs de commentaires

Chaque contenu conserve son nombre de commentaires — les cartes et les pastilles l'affichent sans interroger la table des commentaires. Ce nombre est lu des milliers de fois pour chaque écriture, c'est pourquoi il est stocké à part.

**Le nombre n'est pas décalé d'une unité, il est recalculé entièrement** après chaque publication, masquage et suppression d'un commentaire. Ainsi, un contenu dont le compteur a divergé un jour se remet en ordre de lui-même — dès le commentaire suivant. Pour les contenus Node, le nombre est écrit en même temps que le commentaire lui-même. Pour les sondages, le recalcul a lieu après l'envoi de la page au visiteur, et il n'allonge pas son attente.

Il reste un cas — un sondage que personne n'a commenté depuis la divergence. Ces sondages sont trouvés par **la liste de cette section elle-même**, dans les onglets « Accueil » et « Modération ». Elle compare les compteurs des sondages et, en cas de divergence, affiche en haut l'avertissement « Les compteurs de commentaires ne correspondent pas aux discussions. Contenus : N. » avec le bouton « Réparer les compteurs ». Le bouton répond « Compteurs réparés : N. » Quand tout concorde, rien ne s'affiche. Cette vérification ne lit pas les compteurs des contenus Node.

> [!NOTE]
> La divergence est signalée au lieu d'être corrigée en silence : un compteur faux est un symptôme, et il mérite d'être vu. Le bouton ne supprime rien et ne touche pas aux points — il se contente d'aligner les nombres sur les commentaires.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur d'une nouvelle installation. Ce sont 5 réponses, 100 caractères par mot, 10 minutes pour la modification et 30 secondes entre les publications. Pour prendre le nombre commun de « Configuration », laissez vide le champ de sa propre pagination : le navigateur n'acceptera pas zéro.

| Champ | De | À |
| --- | --- | --- |
| Entrées par page du site | 1 | 100 |
| Numéros de page dans la pagination du site | 1 | 20 |
| Réponses affichées sous un commentaire | 1 | 100 |
| Nombre maximal de caractères dans le mot | 0 | 1000 |
| Délai de modification d'un message par l'utilisateur, en minutes | 0 | 525600 |
| Intervalle minimal entre les publications, en secondes | 0 | 86400 |
