# Sondages

Dans la section **« Sondages »**, on crée les sondages proposés aux visiteurs du site. Un sondage vit sur sa propre page ou est rattaché à un contenu d'un type de contenu dont l'option « Sondages » est activée.

---

## 1. Accueil (Liste des sondages)

L'onglet principal affiche la liste de tous les sondages, les plus récents en haut. Les colonnes sont « № », « Titre », sur un site multilingue « Langue », « Module », « Fin », « Statut » et « Options ».
* **Fin** — quand le sondage se ferme, par rapport au moment présent, par exemple « dans 3 jours » ou « il y a 2 mois ». L'heure exacte s'affiche au survol. L'info-bulle « i » près du titre affiche la date de publication et le type du sondage.
* **Statut** — le voyant est allumé tant que le vote est en cours, c'est-à-dire entre la date de publication et la date de fin.
* **Affichage détaillé** — ouvre la page du sondage sur le site. Le bouton n'existe que pour un sondage sans module dont le vote est en cours. Un sondage pas encore commencé, terminé ou rattaché à un module n'a pas ce bouton.
* **Édition complète** — ouvre le même formulaire que l'onglet « Ajouter ». Le formulaire ne fait qu'enregistrer le sondage ; on le supprime depuis la liste. Au-dessus du formulaire figurent les résultats actuels du vote.
* **Suppression d'un objet** — supprime le sondage avec tous ses votes et commentaires. La ligne disparaît aussitôt, et la suppression part vers le serveur au bout de 10 secondes. D'ici là, le bouton « Annuler » de la notification permet de l'annuler. L'adresse d'un sondage supprimé répond « 410 Gone ».

**Filtre.** Au-dessus du tableau se trouve la barre de filtre :
* **Module** — « Aucun » affiche les sondages sans module, puis viennent les modules auxquels des sondages sont rattachés. Un type de contenu est nommé par le module et le type, « Contenus - Nouvelles ».
* **Statut** — la position du sondage d'après ses dates de publication et de fin : « Vote en cours », « Le vote n'a pas encore commencé » ou « Le vote est terminé ». Le paramètre « Après l'expiration » n'a pas d'effet sur lui.
* **Langue** — sur un site multilingue. Affiche les sondages de la langue choisie avec les sondages pour toutes les langues.
* **Titre** — recherche par titre du sondage.

Les résultats sont mis en évidence, et la touche « / » place le curseur dans le champ de recherche. Le décompte, les pages et les actions sur les lignes sélectionnées suivent le même critère. Quand rien ne correspond au critère, la liste affiche « Aucun résultat » et propose le bouton « Réinitialiser le filtre ». Quand il n'y a aucun sondage, la liste affiche « Aucune information » et propose le bouton « Ajouter ».

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Il n'y a qu'une action, **Supprimer**, et les sondages partent avec tous leurs votes. Après la suppression, la liste répond « L'objet a été supprimé avec succès. » La réponse « Erreur » signifie qu'au moins un sondage n'a pas pu être supprimé.

**Toutes les pages.** Quand toute la page est sélectionnée et qu'il y a plus d'une page, le tableau propose au-dessus **« Sélectionner les N »**, c'est-à-dire toutes les lignes du filtre en cours. L'action choisie part alors vers le serveur au bout des mêmes 10 secondes, par lots de 100 lignes. Une ligne au-dessus du tableau affiche « X traités sur N ». Le bouton « Pause » arrête et reprend le travail, et « Effacer la sélection » ramène la sélection à la page. Les lignes apparues après l'affichage de la liste ne sont pas touchées. Fermer l'onglet du navigateur arrête le travail, et ce qui a déjà été traité le reste.

---

## 2. Création d'un sondage (onglet « Ajouter »)

Le formulaire contient des paramètres détaillés :

* **Titre / Question** — le texte de la question, 255 caractères au plus. Sans lui, le formulaire n'enregistre rien et répond « Le champ du titre/nom est vide ! »
* **Adresse** — la partie du chemin après `/voting/` pour un sondage sans module. Un champ vide tire l'adresse du titre. L'ancienne adresse répond pour toujours par une redirection 301 vers la nouvelle. Un sondage rattaché à un module n'a ni page ni adresse propres.
* **Module** — le type de contenu dont l'option « Sondages » est activée. Pour attacher le sondage à un contenu, ouvrez le formulaire du contenu et saisissez dans le champ « Sondages » le numéro du sondage tiré de la colonne « № ». Le sondage s'affiche sur la page du contenu. La valeur « Aucun » laisse le sondage sans module, avec sa propre page dans la section « Sondages » du site.
* **Date de publication** et **Date de fin** — le vote a lieu entre elles. Avant la date de publication, le sondage n'est pas sur le site. Dans un nouveau formulaire, la date de publication est l'heure actuelle, et la date de fin se situe 30 jours plus tard.
* **Langue** — la version linguistique du site dans laquelle le sondage s'affiche. Le champ existe sur un site multilingue.
* **Commentaires** — « Désactiver » ferme la discussion du sondage, « Avec le contrôle du modérateur » et « Sans contrôle du modérateur » l'ouvrent. Pour un sondage rattaché à un module, les commentaires sont toujours désactivés.
* **Autoriser la possibilité de sélectionner plusieurs options ?** — avec « Oui », le visiteur coche plusieurs réponses avec des cases, au lieu d'une seule avec un bouton radio.
* **Type** — « Sondage ouvert » montre les résultats à chaque personne qui a voté, et après la fin les montre à tous. « Sondage fermé » ne montre pas de résultats sur le site. Celui qui a voté lit « Merci d'avoir voté ! Ce sondage est fermé et seule l'administration du site peut voir les résultats. » Les résultats d'un sondage fermé sont visibles dans le panneau d'administration au-dessus de son formulaire de modification. Un sondage fermé est toujours enregistré avec le comportement « Désactiver le sondage ».
* **Après l'expiration** — ce qui arrive au sondage après la date de fin :
  * « Désactiver le sondage » — le sondage disparaît du site.
  * « Désactiver le vote » — le sondage reste visible, mais n'accepte plus de nouveaux votes.
* **Options de réponse** — chaque option se trouve dans sa propre fenêtre « Option de réponse » sous la fenêtre « Sondage ». Cliquez sur « + » à droite dans l'en-tête de la dernière option pour ajouter la suivante. Leur nombre est fixé par l'onglet « Configuration ». Le nombre initial de votes est le champ « Votes » de la fenêtre de l'option. Une option au texte vide n'est pas enregistrée. C'est aussi ainsi qu'on supprime une option : effacez son texte et enregistrez le sondage, l'option partira avec ses votes. Le signe `|` dans le texte d'une option est remplacé par `/`.

Le bouton « Enregistrer » écrit le sondage et revient à la liste avec la réponse « Les modifications ont été enregistrées avec succès. » La réponse « Erreur » signifie que le sondage n'a pas été écrit. La réponse « Le jeton de sécurité ne correspond pas ! » signifie que le formulaire est périmé et qu'il faut le rouvrir.

### Comment le visiteur vote

Le visiteur coche une option et clique sur « Voter ». Il voit ensuite les résultats d'un sondage ouvert ou le remerciement d'un sondage fermé. Le vote est mémorisé par cookie, par adresse IP et par compte, pour la durée du champ « Intervalle entre les votes, en jours ». C'est pourquoi un seul vote est accepté dans le sondage depuis une même adresse IP, par exemple depuis un même bureau. Les refus du vote :
* **« Vous n'avez choisi aucune option de réponse ! »** Aucune option n'est cochée.
* **« Votre vote n'a pas été accepté ! Vous avez déjà participé à ce sondage. »** Le vote de ce visiteur est déjà pris en compte.

La page « Sondages » du site énumère les sondages sans module dont la date de publication est arrivée. Un sondage terminé ne reste dans la liste qu'avec le comportement « Désactiver le vote ».

---

## 3. Configuration

* **Intervalle entre les votes, en jours** — combien de jours le site se souvient du vote d'un visiteur. Tant que le délai n'est pas écoulé, le visiteur voit les résultats à la place du formulaire, ou le remerciement pour un sondage fermé, et ne peut pas voter une seconde fois. À l'installation, 30 jours.
* **Entrées par page du site** — combien de sondages affiche la page de la liste des sondages sur le site. Un champ vide prend le nombre de « Configuration » (fenêtre « Listes et blocs en direct »), et ce nombre apparaît en gris dans le champ.
* **Numéros de page dans la pagination du site** — combien de numéros de page affiche la pagination de la liste des sondages. Un champ vide prend de même le nombre commun.
* **Nombre d'options de réponse** — combien d'options de réponse on peut ajouter dans le formulaire du sondage. À l'installation, 25. Un sondage qui a déjà plus d'options que ce nombre affiche dans le formulaire toutes ses options.
* **Afficher dans un bloc de sondages** — quel sondage le bloc `blocks/voting.php` affiche. Pour que le bloc apparaisse sur le site, ajoutez-le et activez-le dans la section **« Blocs et bannières »**. Le bloc affiche un seul sondage sans module :
  * « Dernier actif » — le plus récent de ceux dont le vote est en cours.
  * « Dernier terminé » — le plus récent des sondages terminés.
  * « Aléatoire actif » — un sondage au hasard parmi ceux dont le vote est en cours.
  * « Aléatoire terminé » — un sondage au hasard parmi les sondages terminés.

  Un sondage terminé n'entre dans le bloc qu'avec le comportement « Désactiver le vote ». Quand aucun sondage ne convient, le bloc n'affiche pas de sondage.

Le bouton « Enregistrer » écrit les paramètres et répond « Les modifications ont été enregistrées avec succès. » Les refus à l'enregistrement :
* **« Le champ « … » accepte un nombre de … à …. »** Le nombre est hors limites, voir le tableau ci-dessous.
* **« Le jeton de sécurité ne correspond pas ! »** Le formulaire est périmé. Rouvrez l'onglet « Configuration » et enregistrez de nouveau.
* **« Une erreur s'est produite lors de l'écriture du fichier ! »** Le site n'a pas pu écrire le fichier des paramètres `config/voting.php`. Vérifiez ses droits.
* **« Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. »** Un enregistrement précédent des paramètres du site a été interrompu, et le site n'en accepte pas de nouveaux pour l'instant.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut : 1 dans le champ « Intervalle entre les votes, en jours » et 10 dans le champ « Nombre d'options de réponse ». Un champ de pagination propre à la section, vide ou à zéro, prend le nombre commun de « Configuration ».

| Champ | De | À |
| --- | --- | --- |
| Intervalle entre les votes, en jours | 1 | 3650 |
| Entrées par page du site | 1 | 100 |
| Numéros de page dans la pagination du site | 1 | 20 |
| Nombre d'options de réponse | 1 | 100 |
