# Évaluations

La section **« Évaluations »** définit où et comment les visiteurs attribuent des notes de 1 à 5, et affiche le journal des votes. Les paramètres se trouvent dans l'onglet **« Accueil »**, le journal dans l'onglet **« Évaluations »**. La section est réservée à l'administrateur avec un accès complet.

> [!NOTE]
> Pour les contenus, l'évaluation s'affiche sous forme de cinq étoiles. Pour les profils et les sujets du forum, ce sont deux boutons. « Mauvais » attribue la note 1, « Excellent » la note 5. Les évaluations ne rapportent aucun point. Ce qui rapporte des points se définit dans la section **« Groupes »**, onglet « Points ».

---

## 1. Où fonctionne l'évaluation

Dans l'onglet « Accueil », chaque zone a son propre bloc de paramètres. Le bloc est replié : son en-tête affiche le nom de la zone, l'intervalle et les étiquettes des paramètres activés. Un clic sur l'en-tête ou sur le signe « + » à sa droite déplie le bloc, et le navigateur mémorise ce choix.

* **Profil** — l'évaluation du profil d'un utilisateur.
* **Forum** — l'évaluation d'un sujet entier : les boutons ne figurent que sur son premier message.
* **Contenus - nom du type**, par exemple « Contenus - Nouvelles » — un bloc pour chaque type de contenu.

La liste « Cible » de l'onglet « Évaluations » désigne les zones par les mêmes noms.

> [!IMPORTANT]
> Le type de contenu doit avoir l'option **« Évaluation »** activée dans ses paramètres, dans la section *« Contenus »*. Si elle est désactivée, ce type n'a pas d'évaluation, quels que soient les paramètres choisis ici.

---

## 2. Paramètres d'une zone

1. **Notation activée** — avec `Non`, les nouveaux votes ne sont pas acceptés. La note déjà obtenue reste visible.
2. **Intervalle entre les votes, en jours** — le nombre de jours que le visiteur attend avant d'évaluer de nouveau le même contenu. Avec `0`, il n'y a pas d'attente, et il peut voter de nouveau tout de suite. Le champ n'accepte qu'un nombre entier à partir de zéro. Il ne peut pas rester vide.
3. **Notation uniquement en vue détaillée** — avec `Oui`, les listes ne font qu'afficher l'évaluation, et l'on vote sur la page du contenu lui-même. Avec `Non`, on peut aussi voter dans les listes.
4. **Notation par les invités** — permet d'évaluer sans se connecter au site.

Le bouton « Enregistrer » est commun à tous les blocs et les enregistre d'un coup. Si l'intervalle est incorrect dans au moins un bloc, le formulaire n'enregistre rien et répond « L'intervalle doit être un nombre entier de jours, zéro ou plus. » Si un type de contenu a été ajouté ou supprimé pendant que le formulaire était ouvert, il n'enregistre rien non plus. Il nomme alors le type et demande de recharger la page puis de refaire la modification.

---

## 3. Qui peut évaluer quoi

* Le système reconnaît un utilisateur à son compte, un invité à son adresse IP. L'intervalle est compté séparément pour chaque contenu.
* On ne peut évaluer ni son propre profil ni son propre contenu.
* Seul un contenu existant et publié peut être évalué.

Le visiteur voit le refus à la place de l'évaluation :

* « Évaluation impossible : la notation est désactivée, fermée aux invités, ou il s'agit de votre propre contenu. » — l'évaluation de la zone est désactivée, elle est fermée aux invités ou l'auteur évalue son propre contenu.
* « Votre note a déjà été prise en compte. Vous pourrez noter à nouveau à partir du … » — l'intervalle n'est pas encore écoulé, le message indique la date.
* « L'élément évalué est introuvable. » — le contenu n'existe pas ou il est fermé à ce visiteur.
* « L'évaluation est temporairement indisponible ici : la règle de cette section est défectueuse. » — les paramètres de la zone dans le fichier de configuration sont corrompus. Ouvrez l'onglet « Accueil » et enregistrez de nouveau les paramètres.
* « L'évaluation n'a pas été enregistrée, veuillez réessayer. » — l'écriture a échoué.
* « Cette requête a déjà été acceptée avec une autre valeur. » — le même clic est arrivé deux fois avec des notes différentes, la première est prise en compte.

---

## 4. Évaluations

L'onglet **« Évaluations »** affiche les votes, les plus récents en haut.

* **№** — le numéro du vote.
* **Date** — quand le vote a été émis.
* **Cible** — le nom technique de la zone et le numéro du contenu après le signe `#`. Pour les utilisateurs, la zone s'appelle `account`, pour le forum `forum`, pour les contenus `node.` suivi du nom du type.
* **Participant** — qui a voté : `u:` et le numéro de l'utilisateur, ou `g:` et l'adresse IP de l'invité.
* **Valeur** — la note de 1 à 5.
* **Statut** — une icône : une coche verte pour un vote valide, un cercle gris barré pour un vote annulé. Au survol de l'icône d'un vote annulé, l'info-bulle affiche les mots « L'évaluation est annulée. », la date, le numéro de l'administrateur après le signe `#` et le motif.
* **Options** — un menu avec l'élément **« Annuler »**. Un vote annulé n'a pas cet élément.

**Filtre.** La liste « Cible » choisit la zone : « Tous » ou l'une des zones. Le choix s'applique aussitôt. Le champ « № » restreint la liste à un seul contenu et ne fonctionne qu'avec une zone choisie. Quand rien ne correspond au critère, la liste affiche « Aucun résultat » et propose le bouton « Réinitialiser le filtre ». Quand il n'y a aucun vote, elle affiche « Aucune information ».

**Annuler** annule le vote. L'élément ouvre au-dessus de la liste le formulaire « Annuler #N » avec le champ **« Motif de l'annulation »**. Le motif est obligatoire. C'est un texte simple de 255 caractères au plus, sans balises HTML. Le bouton « Annuler » retire la valeur du vote de la note du contenu et répond « L'évaluation est annulée. » La ligne reste dans le journal avec la date, le numéro de l'administrateur et le motif. L'intervalle du participant n'est pas remis à zéro pour autant, et il pourra évaluer de nouveau une fois l'intervalle écoulé.

Le formulaire refuse dans trois cas :

* « La requête d'évaluation est incorrecte. » — le motif est vide, dépasse 255 caractères ou contient des balises.
* « L'élément évalué est introuvable. » — le vote ou son contenu n'existe plus.
* « L'évaluation n'a pas été enregistrée, veuillez réessayer. » — l'écriture a échoué.
