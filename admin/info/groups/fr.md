# Groupes

La section **« Groupes »** répartit les utilisateurs du site en groupes de deux sortes. Les groupes par points forment une échelle : le membre y monte de lui-même en cumulant des points pour ses actions. Dans les groupes spéciaux, c'est l'administrateur qui désigne les membres, et le seuil de points ne s'applique pas à eux.

Chaque groupe a une couleur et un rang. La couleur s'applique au nom du groupe et à l'anneau de l'avatar. Le rang est une rangée de symboles sous l'avatar sur le forum, dans les commentaires, dans le profil et dans le bloc de l'utilisateur. Il compte d'un à dix symboles : les premiers s'allument de la couleur du rang, les autres sont atténués.

Le membre fait partie de tous les échelons de l'échelle dont il a atteint le seuil. Son rang et sa couleur lui viennent du plus élevé d'entre eux. Tant que le membre a 0 point, il ne se trouve sur aucun échelon. Il obtient l'échelon de seuil 0 avec son premier point. Si le membre est désigné dans un groupe spécial, le site affiche le rang et la couleur de ce groupe.

Un groupe peut restreindre l'accès à un module. Pour cela, dans la section « Modules », le module a le champ « Utilisateurs du groupe ». On coche aussi des groupes dans les droits des catégories, dans le sous-onglet « Accès », et dans la soumission des contenus Node, dans les champs « Qui peut soumettre » et « Publient sans vérification ». Partout, la même règle s'applique. L'accès à un groupe spécial passe par l'appartenance, l'accès à un groupe par points par le seuil atteint. Un membre à 0 point n'entre dans aucun groupe par points, même de seuil 0.

La section est réservée à l'administrateur avec un accès complet.

---

## 1. Accueil

L'onglet affiche deux fenêtres, chacune avec une liste d'échelons de même forme :

* **Échelle des points** — les groupes par points, par seuil croissant.
* **Groupes spéciaux** — par nombre de membres, les plus grands en premier.

Une liste vide n'est pas affichée. Tant qu'il n'y a aucun groupe, l'onglet affiche un écran vide avec un lien vers le formulaire d'un nouveau groupe. Le bouton à droite du titre de la liste inverse l'ordre. L'ordre n'est enregistré nulle part : après le rechargement de la page, la liste reprend son ordre habituel.

### Échelon

* **Seuil** — le nombre de points à partir duquel le membre passe dans le groupe. Un groupe spécial affiche à cet endroit l'étiquette « Spécial », et la ligne de la liste est en pointillés : ces groupes ne forment pas de suite. Sur un écran étroit, il ne reste de l'étiquette que son icône.
* **Rang et nom** — le rang du groupe et son nom dans la couleur du groupe, avec la description en dessous. Le nom mène au formulaire du groupe. Le panneau d'administration ajuste la luminosité de la couleur du nom pour qu'il reste lisible dans le thème clair comme dans le thème sombre ; la couleur enregistrée ne change pas pour autant.
* **Membres** — le lien « Membres : N » mène à la liste des utilisateurs. Pour un groupe spécial, ce sont ses membres ; pour un groupe par points, tous ceux qui ont au moins le seuil de points et plus de zéro. La barre sous le lien montre le nombre de membres par rapport au plus grand groupe. Un groupe sans membres affiche « Vide — aucun membre ».
* **Options** — « Édition complète » et la suppression du groupe. Avant la suppression, le panneau d'administration demande une confirmation.

Un groupe supprimé ne peut pas être restauré. Les membres d'un groupe spécial restent sur le site sans lui. Si le groupe restreignait l'accès à un module, le champ « Utilisateurs du groupe » de ce module revient à « Aucun ». Après la suppression, le panneau d'administration répond « L'objet a été supprimé avec succès. » La réponse « Erreur » signifie que le groupe est déjà supprimé ou que la base de données n'a pas accepté la requête.

---

## 2. Ajouter

Le formulaire crée un nouveau groupe, et un groupe existant s'y ouvre pour être modifié. Il se compose de trois fenêtres : **Rang prédéfini**, **Rang personnalisé** et **Groupe** ; lors de la modification, l'en-tête de la fenêtre « Groupe » affiche le nom du groupe, et les boutons se trouvent sous la dernière fenêtre.

Un nouveau groupe arrive comme l'échelon suivant de l'échelle, et le formulaire est déjà rempli :

* **Seuil** — une fois et demie l'échelon le plus haut, arrondi au multiple supérieur du pas. Le pas vaut 25 tant que l'échelon le plus haut est inférieur à mille, et 1000 à partir de mille. Le seuil dépasse toujours l'échelon le plus haut d'au moins un pas. Par exemple, après un échelon de 100 points, le formulaire propose 150 ; après 40, 75 ; après 1500, 3000.
* **Rang** — l'icône et la couleur de l'échelon le plus haut, avec un symbole allumé de plus. Si tous les symboles y étaient allumés, un symbole est ajouté, mais il n'y en a jamais plus de dix au total.
* **Couleur du groupe** — la suivante dans la palette après la couleur de l'échelon le plus haut.

Il reste à nommer le groupe. Si l'échelle est vide, le formulaire propose le seuil 0 et une étoile allumée sur cinq.

### Rang prédéfini

Dix-huit rangs prédéfinis. Un clic sur l'un d'eux reporte l'icône, le nombre de symboles et la couleur dans « Rang personnalisé », où l'on peut les ajuster.

### Rang personnalisé

* **Icône** — quarante icônes courantes, et en dessous un champ avec le bouton « Choisir une icône ». Le bouton ouvre tout le catalogue Bootstrap Icons, et le nom de l'icône peut aussi être saisi à la main.
* **Symboles au total** — de 1 à 10.
* **Allumés** — combien d'entre eux s'allument de la couleur du rang, de zéro à tous. Les autres symboles de la même icône s'affichent dans le ton atténué du thème.
* **Couleur du rang** — seize échantillons, « Couleur personnalisée » et « Comme la couleur du groupe ». Tant que « Comme la couleur du groupe » est choisi, le rang change de couleur avec le groupe.

À droite se trouve l'aperçu : le rang dans les trois tailles où le site l'affiche, et deux tuiles, « Thème clair » et « Thème sombre ». La tuile montre le contraste que le rang et le nom du groupe donnent avec son fond. Si au moins une valeur est inférieure à 3:1, un avertissement apparaît sous les tuiles. Une telle couleur peut être enregistrée, mais elle sera mal visible sur l'un des fonds.

### Groupe

* **Nom** — le nom du groupe visible sur le site. Champ obligatoire.
* **Description** — un court texte sous le nom dans la liste des groupes.
* **Couleur du groupe** — quatorze échantillons ou « Couleur personnalisée ». Cette couleur s'applique au nom du groupe et à l'anneau de l'avatar.
* **Groupe spécial** — rend le groupe spécial. Le champ du seuil est alors masqué.
* **Seuil de points** — à partir de combien de points le membre passe de lui-même dans le groupe. Sous le champ, une indication dit où le groupe se placera sur l'échelle, par exemple : Se placera entre « Débutant » (100 points) et « Expérimenté » (500 points). Le formulaire n'enregistre pas un seuil qu'un autre échelon a déjà.

Chaque rangée de choix — rangs prédéfinis, icônes, échantillons de couleur — est un seul arrêt de la touche Tab, sur l'élément choisi. Dans la rangée, les flèches ← et → avancent d'un élément, ↑ et ↓ d'une ligne, Début et Fin passent au premier et au dernier élément.

Sous le formulaire se trouvent les boutons « Annuler » et « Ajouter ». Lors de la modification, « Enregistrer » remplace « Ajouter ». Après l'enregistrement, le panneau d'administration revient à l'onglet « Accueil » et répond « Les modifications ont été enregistrées avec succès. »

Si vous quittez le formulaire modifié par un onglet, par le bouton « Annuler » ou en fermant la page, le panneau d'administration demande s'il faut partir sans enregistrer.

**Refus du formulaire.** Le formulaire revient avec les données saisies et un message.

* « Le champ du titre/nom est vide ! » — le nom n'est pas rempli.
* « La couleur du groupe est invalide : elle doit avoir la forme #rrggbb. » — la couleur du groupe est arrivée sous une autre forme. Choisissez de nouveau un échantillon ou « Couleur personnalisée ».
* « Le rang est invalide : l'icône se compose de lettres, de chiffres et de tirets, la couleur doit avoir la forme #rrggbb. » — le nom de l'icône saisi à la main est vide ou contient un caractère non autorisé. Seuls les lettres latines minuscules, les chiffres et le tiret sont autorisés.
* « « … » a déjà ce seuil (… points) : choisissez-en un autre. » — le seuil est pris par un autre échelon.
* « Le jeton de sécurité ne correspond pas ! » — la page est périmée. Rechargez-la et recommencez l'action.
* « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » — restaurez d'abord la configuration dans la section « Configuration ».

> [!NOTE]
> Un groupe spécial s'attribue à l'utilisateur manuellement, dans son profil, dans le module « Utilisateurs ». C'est ainsi que l'on distingue d'habitude les administrateurs, les modérateurs et les partenaires.

---

## 3. Points (système d'attribution)

L'onglet « Points » gère le système commun de points du site. En haut, dans la fenêtre **Points**, se trouve l'interrupteur **« Activer le décompte des points des utilisateurs ? »** Avec la valeur « Non », les attributions ordinaires s'arrêtent, et le solde, la page des règles et la colonne des points de la liste des utilisateurs sont masqués sur le site. Le rang et la couleur des échelons de l'échelle ne s'affichent pas non plus sur le site, tandis que les groupes spéciaux restent visibles comme d'habitude. L'accès par échelons, lui, reste en place. Le module, la catégorie et la soumission des contenus Node laissent entrer le membre selon les points cumulés avant la désactivation. Les annulations des récompenses déjà attribuées et les corrections manuelles de l'administrateur continuent de fonctionner.

Plus bas se trouve le tableau des actions qui rapportent des points. Chaque action a trois nombres :

* **Points** — la récompense pour un événement, de 0 à 1000. Zéro désactive la récompense de cette action.
* **Période** — l'intervalle de temps en secondes sur lequel la limite est comptée, de 60 à 31536000. L'intervalle se compte à rebours à partir du moment présent, et non depuis le début de la journée. Une journée s'écrit 86400. Par exemple, une période de 86400 et une limite de 5 ne donnent pas plus de cinq récompenses sur n'importe quelles 24 heures d'affilée.
* **Limite** — combien de fois cette action compte pour un même utilisateur sur la période, de 1 à 10000. Quand la limite est épuisée, l'action se déroule normalement, mais ne rapporte pas de points.

La période et le nombre de récompenses vont par paire. Soit les deux valent zéro (aucune restriction), soit les deux sont positifs. Un enregistrement avec une valeur non admise est refusé en entier, et l'écran affiche de nouveau les règles enregistrées. Le panneau d'administration répond alors « La valeur des points n'est pas un nombre ! » S'il répond « Une erreur s'est produite lors de l'écriture du fichier ! », le fichier `config/points.php` est fermé en écriture.

Le tableau compte treize actions. Ce sont « Publication d'un contenu ou d'un sujet », « Commentaire ou réponse », « Consultation comptée », « Téléchargement compté », « Visite comptée d'un lien externe », « Vote dans un sondage » et « Ajout aux favoris ». En plus de celles-ci, le tableau comprend « Message ou demande », « Recommandation du site », « Inscription », « Connexion comptée », « Signalement utile confirmé » et « Action de modérateur terminée ». La correction manuelle de l'administrateur ne se paramètre pas dans le tableau. Son montant est fixé par l'administrateur dans le formulaire de l'utilisateur.

> [!IMPORTANT]
> **Quand les points sont attribués et quand ils sont annulés**
>
> * Un événement n'est récompensé qu'une fois : une publication répétée, un vote répété dans le même sondage ou une visite répétée du même lien ne rapportent pas de nouveaux points.
> * Un commentaire, un sujet et un message du forum sont récompensés quand ils deviennent visibles pour la première fois ; une entrée en prémodération attend l'approbation. Masquer l'entrée ne change pas les points, la supprimer annule la récompense.
> * « Connexion comptée » rapporte des points une fois par jour.
> * Pour les consultations, seule la « Consultation comptée » d'un contenu rapporte des points. La consultation des autres pages du site et les évaluations ne rapportent pas de points. Les invités ne reçoivent pas de points.

---

## 4. Journal

L'onglet « Journal » affiche chaque attribution, annulation et correction, les plus récentes en haut. La liste a les colonnes « № », « Date », « Utilisateur » avec son numéro, « Type », « Source », « Points » et « Remarque ». La colonne « Source » indique, séparés par une barre oblique, le lieu de l'événement et sa clé. Les lignes de réinitialisation venant de l'onglet « Réinitialisation » de la section « Utilisateurs » portent la remarque `reset`.

Les filtres « Utilisateur № », « Type » et « Date » se combinent, chacun restreint la sélection des autres. Le choix dans la liste « Type » s'applique aussitôt. Le nombre de lignes par page se règle au-dessus de la liste. Le journal n'affiche pas plus des 5000 dernières lignes de la sélection, et le filtre retrouve les plus anciennes. Les lignes du journal ne sont ni modifiées ni supprimées.
