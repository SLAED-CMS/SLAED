# Favoris

La section **« Favoris »** rassemble les signets que les utilisateurs ajoutent avec l'étoile « Ajouter aux favoris » sur les contenus et les sujets du forum. L'utilisateur voit ses propres signets dans son espace personnel, sur la page « Favoris ». La liste de cette section montre les signets de tous les utilisateurs : on y voit quels contenus intéressent les visiteurs. Les limites de cette fonction se règlent ici aussi. La section est réservée à l'administrateur avec un accès complet.

---

## 1. Accueil

Un même contenu peut figurer plusieurs fois dans la liste, si différents utilisateurs l'ont ajouté. Les entrées vont des plus récentes aux plus anciennes.

* **№** — le numéro de l'entrée.
* **Titre** — le titre de la publication enregistrée, en texte simple ; un titre long est coupé, le titre complet s'affiche au survol.
* **Module** — « Forum » ou le module et le type de contenu, par exemple « Contenus - Nouvelles ».
* **Posté par** — le pseudo de l'utilisateur qui a ajouté le signet ; si l'utilisateur n'existe pas, la cellule affiche « Invité ».
* **Date** — quand le signet a été ajouté ; l'heure exacte s'affiche au survol. Si l'heure du signet n'a pas été enregistrée, la cellule est vide.
* **Options** — le bouton `…` : **« Affichage détaillé »** ouvre la page du contenu sur le site, **« Suppression d'un objet »** retire le signet.

> [!CAUTION]
> La suppression retire la ligne aussitôt, mais ne part vers le serveur qu'au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Ensuite, le signet est effacé de la base et disparaît de l'espace personnel de l'utilisateur.

**Filtre.** Au-dessus du tableau se trouvent **Module** (« Tous », le forum et les types de contenu qui ont des signets) et **Recherche** par numéro d'entrée (« № ») ou par pseudo (« Posté par »), « Posté par » étant choisi au départ. Le choix du module s'applique aussitôt, la recherche avec le bouton « OK ». La recherche porte sur une partie du numéro ou du pseudo. Les résultats sont mis en évidence, et la touche « / » place le curseur dans le champ de recherche. Le décompte, les pages et les actions sur les lignes sélectionnées suivent le même critère. Quand rien ne correspond au critère, la liste affiche « Aucun résultat » et propose le bouton « Réinitialiser le filtre ». Quand il n'y a aucun signet, elle affiche « Aucune information ».

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Il n'y a qu'une action — **Supprimer**.

**Toutes les pages.** Quand toute la page est sélectionnée et qu'il y a plus d'une page, le tableau propose au-dessus **« Sélectionner les N »**, c'est-à-dire toutes les lignes du filtre en cours. L'action choisie part alors vers le serveur au bout des mêmes 10 secondes, par lots de 100 lignes. Une ligne au-dessus du tableau affiche « X traités sur N ». Le bouton « Pause » arrête et reprend le travail, et « Effacer la sélection » ramène la sélection à la page. Les lignes apparues après l'affichage de la liste ne sont pas touchées. Fermer l'onglet du navigateur arrête le travail, et ce qui a déjà été traité le reste.

> [!TIP]
> Un clic sur l'en-tête de la colonne « Titre » trie les lignes de la page en cours : les titres identiques se regroupent, et l'on voit ce qui est ajouté aux favoris le plus souvent. Le choix « Tous » dans la pastille du nombre de lignes, près de la pagination, affiche jusqu'à 1000 signets sur une seule page.

---

## 2. Configuration

L'onglet a deux champs dans la fenêtre « Général » : « Nombre maximal » et « Activer les favoris ? » Le bouton « Enregistrer » enregistre les deux, et le panneau d'administration répond « Les modifications ont été enregistrées avec succès. »

* La page des favoris de l'espace personnel n'a pas de pagination : tous les signets sont rangés sur des étagères, une par module. La taille de page et le nombre de numéros de page de la liste des favoris du panneau d'administration sont communs à toutes les listes du panneau d'administration et se règlent dans la section « Configuration » (fenêtre « Listes et blocs en direct »).
* **Nombre maximal** — la limite de signets d'un utilisateur. Une fois la limite atteinte, l'étoile n'ajoute plus de signet, et son info-bulle indique « Le nombre maximal de N favoris est déjà atteint ». Si la limite est abaissée sous le nombre déjà atteint, les signets des utilisateurs ne sont pas supprimés : les nouveaux ne s'ajoutent pas tant que l'utilisateur n'a pas retiré ceux en trop.
* Seuls les utilisateurs connectés ajoutent des signets. Le type de contenu doit avoir l'option « Favoris » activée dans ses paramètres, dans la section « Contenus ».

> [!IMPORTANT]
> **Activer les favoris ?** — l'interrupteur général. Si vous choisissez « Non », l'étoile « Ajouter aux favoris » est masquée et désactivée sur tout le site, dans les types de contenu comme sur le forum. La page « Favoris » et son élément de menu dans l'espace personnel sont masqués aussi. Les signets enregistrés restent dans la base et dans la liste de cette section.

---

## 3. Ce que voit l'utilisateur

La page des signets de l'espace personnel est `Espace personnel → Favoris`. Comprendre sa structure aide à lire les demandes d'assistance.

* **Voyants.** Quatre tuiles figurent au-dessus des signets. Ce sont le quota « N sur M » avec la légende « N libres sur M » et le nombre de modules avec la liste de leurs noms. Les deux autres tuiles sont le module qui a le plus de signets et la date du dernier signet avec son titre. Quand la limite est atteinte, la tuile du quota prend une teinte d'alerte.
* **Recherche et étagères.** La tuile de recherche porte un champ, un compteur de résultats et des pastilles par module ; choisir une pastille ou saisir du texte dans le champ restreint les étagères sans recharger la page. La recherche porte sur les titres et les noms des modules, et une correspondance est mise en évidence. En dessous se trouve une étagère par module, par nombre décroissant de signets ; une étagère se replie d'un clic sur son en-tête et garde son état dans le navigateur. La ligne d'un signet mène au contenu et porte les boutons « Voir » et « Supprimer ».
* **Liste vide.** Quand il n'y a aucun signet ou que le dernier a été supprimé, le message « Aucune information » reste à la place des étagères. Si aucun signet ne correspond à la recherche ou au module, il reste le message « Aucun résultat » avec le bouton « Réinitialiser le filtre ».

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ « Nombre maximal » vide reçoit la valeur d'une nouvelle installation, 500 signets.

| Champ | De | À |
| --- | --- | --- |
| Nombre maximal | 1 | 100000 |
