# Recherche

Le module « Recherche » fait deux choses. Au visiteur, il donne une page de recherche dans les sections du site. À l'administrateur, il montre ce que les visiteurs recherchent et à quelle fréquence.

Le module lui-même ne cherche rien. Il rassemble les réponses des sources. Une source est un type de contenu ou un module qui a son propre gestionnaire de recherche.

---

## 1. Accueil (journal des requêtes)

Le journal est vide tant que l'analyseur est désactivé, et il l'est à l'installation. Activez « Activer l'analyseur des requêtes de recherche ? » dans l'onglet « Configuration », et la liste commencera à se remplir dès la première requête d'un visiteur.

Au-dessus de la liste se trouvent les tuiles « Total des requêtes », « Uniques », « Dernière requête », « Top requêtes » et « Top module ». Les tuiles comptent les mêmes entrées que celles que montre le filtre.

La liste affiche les entrées des statistiques, les plus récentes en haut. Une entrée correspond à une requête dans une section. La ligne a les colonnes « Requête », « Module », « Occurrences », « Date » et « Options ». « Occurrences » compte combien de fois la requête a été saisie. « Date » indique la dernière saisie. Pour une requête dans toutes les sections, la colonne « Module » affiche « Tous ».

Le filtre au-dessus de la liste se compose de quatre champs. « Trier » choisit la colonne, « Ordre » l'ordre croissant ou décroissant. « Module » ne garde que les entrées d'une section. Le champ « Requête » cherche dans le texte de la requête.

Les actions de la ligne sont « Édition complète » et « Suppression d'un objet ».

**Formulaire de l'entrée.** « Édition complète » ouvre les champs « Requête », « Module », « Date » et « Occurrences ». Une requête vide n'est pas enregistrée, et le panneau d'administration répond « Le champ du titre/nom est vide ! » Une requête de plus de 255 caractères est tronquée. Le module se choisit dans la même liste que dans le filtre. Le module déjà défini pour l'entrée reste dans le choix, même s'il n'est pas dans cette liste. Un nombre de saisies inférieur à un est enregistré comme 1. Si l'entrée n'existe plus, le panneau d'administration revient à la liste avec la réponse « Aucun résultat ».

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Le top des requêtes fonctionne de la même façon. Il n'y a qu'une action — **Supprimer**. Dans le top, elle supprime l'expression entière, c'est-à-dire toutes ses entrées dans les limites du filtre.

**Toutes les pages.** Quand toute la page est sélectionnée et qu'il y a plus d'une page, le tableau propose au-dessus **« Sélectionner les N »**, c'est-à-dire toutes les lignes du filtre en cours. L'action choisie part alors vers le serveur au bout des mêmes 10 secondes, par lots de 100 lignes. Une ligne au-dessus du tableau affiche « X traités sur N ». Le bouton « Pause » arrête et reprend le travail, et « Effacer la sélection » ramène la sélection à la page. Les lignes apparues après l'affichage de la liste ne sont pas touchées. Fermer l'onglet du navigateur arrête le travail, et ce qui a déjà été traité le reste.

---

## 2. Top requêtes

La liste regroupe en une seule ligne les requêtes identiques de toutes les sections. Elle montre ce que les visiteurs recherchent le plus souvent.

* « Occurrences » — le total des saisies sur toutes les entrées de la requête. « Module » et « Date » viennent de l'entrée la plus récente.
* La liste s'ouvre triée par nombre de saisies décroissant. Le filtre et les tuiles sont les mêmes que dans l'onglet principal.
* Un clic sur une requête ouvre l'onglet principal avec les entrées qui contiennent ce texte.
* « Édition complète » ouvre l'entrée la plus récente de la requête.
* « Suppression d'un objet » retire la requête entière, toutes ses entrées dans les limites du filtre.

---

## 3. Configuration

La page se compose de la fenêtre « Général » et du tableau des sources en dessous. Le bouton « Enregistrer » écrit à la fois les paramètres et les cases cochées du tableau.

**Général.** La fenêtre a cinq champs. Ce sont « Activer l'analyseur des requêtes de recherche ? », « Nombre minimal de caractères dans une requête de recherche » et « Nombre maximal de résultats par section ». On y trouve aussi « Entrées par page du site » et « Numéros de page dans la pagination du site ». Le sens de chacun est donné dans le tableau ci-dessous.

**Sources.** Le tableau montre tous les endroits où la recherche peut chercher. Ce sont les types de contenu et les modules actifs du site ouverts à tous les visiteurs. La ligne indique le nom, l'identifiant, le module et l'état. La case en fin de ligne inclut la source dans la recherche. La case de l'en-tête de la colonne coche ou décoche toutes les cases d'un coup. Les lignes sans gestionnaire se trouvent en fin de tableau.

| Module | Ce que c'est |
|---|---|
| Contenus | Un type de contenu Node |
| Module | Un module du site avec sa propre page |

| État | Ce que c'est |
|---|---|
| Activé | La source participe à la recherche et figure dans le choix de la section sur la page de recherche |
| Désactivé | La source sait chercher, mais n'est pas incluse dans la recherche |
| Aucun gestionnaire | Le module n'a pas de gestionnaire de recherche. Il n'a pas de case et ne peut pas être activé |

L'interrupteur au-dessus du tableau ne garde que les lignes d'un état. Il affiche toutes les lignes, les lignes activées, désactivées ou les lignes sans gestionnaire. Il ne fait que masquer des lignes. Les cases des lignes masquées sont enregistrées avec les autres.

Un module fermé à une partie des visiteurs n'entre pas dans le tableau et ne participe pas à la recherche. Un type de contenu désactivé figure dans le tableau, mais le site n'y cherche pas tant que le type n'est pas activé.

La case d'un type de contenu s'écrit dans les paramètres du type lui-même. Si ce type a été modifié dans une autre fenêtre pendant la modification, sa case n'est pas écrite, et le panneau d'administration nomme le type. Les paramètres et les cases des modules sont alors déjà enregistrés. Rechargez la page et cochez de nouveau le type.

**Ce que signifie chaque champ.**

| Paramètre | Description |
|---|---|
| **Sources** | Les modules dans lesquels la recherche est autorisée. On les coche dans le tableau des sources. La case d'un type de contenu est conservée dans les paramètres du type lui-même. |
| **Nombre minimal de caractères dans une requête de recherche** | La longueur minimale de la chaîne de recherche. |
| **Nombre maximal de résultats par section** | La recherche ne prend pas plus de résultats que ce nombre dans une même section. Tous les types de contenu ensemble comptent comme une seule section. Ce nombre ne limite pas la longueur de la requête. |
| **Entrées par page du site** | Combien de résultats affiche la page des résultats de recherche sur le site. Un champ vide prend le nombre de « Configuration » (fenêtre « Listes et blocs en direct ») ; ce nombre apparaît en gris dans le champ. |
| **Numéros de page dans la pagination du site** | Combien de numéros de page affiche la pagination des résultats ; un champ vide prend de même le nombre commun. |
| **Activer l'analyseur des requêtes de recherche ?** | « Oui » active l'écriture des requêtes des visiteurs dans les statistiques. Avec « Non », le journal et le top ne se remplissent pas. |

> [!WARNING]
> La valeur du paramètre **« Nombre minimal de caractères dans une requête de recherche »** est importante pour la vitesse du site. Une requête d'une ou deux lettres oblige le site à parcourir toutes les entrées et trouve presque tout. La recherche dure longtemps, et le résultat est inutile. Mettez au moins 3 caractères. Le même nombre fixe à partir de quelle longueur apparaissent les suggestions lors de la recherche d'un utilisateur dans le panneau d'administration et les suggestions de la recherche dans les contenus.

---

## 4. Supprimer

L'onglet supprime des entrées des statistiques. Le formulaire a trois champs.

| Champ | Ce que c'est |
|---|---|
| Module | La section pour le mode « Supprimer par module » |
| Jours | L'âge des entrées pour le mode « Supprimer plus ancien que ». Le champ contient 30 |
| Supprimer | Le mode de suppression |

| Mode | Ce qui est supprimé |
|---|---|
| Supprimer les statistiques de recherche | Toutes les entrées. Ce mode est choisi à l'ouverture du formulaire |
| Supprimer par module | Les entrées du module choisi |
| Supprimer plus ancien que | Les entrées dont la dernière saisie est plus ancienne que le nombre de jours indiqué |
| Supprimer les requêtes vides | Les entrées sans texte de requête |

Le bouton « Supprimer » demande d'abord la confirmation « Supprimer les entrées choisies des statistiques ? » Les entrées supprimées ne sont pas restaurées. Seul ce que nomme le mode choisi est supprimé. Après la suppression, le panneau d'administration répond « L'objet a été supprimé avec succès. » Le mode « Supprimer par module » avec l'élément « Tous » ou avec un module hors de la liste ne supprime rien, et le panneau d'administration répond « Erreur ». Le mode « Supprimer plus ancien que » avec 0 jour répond de la même façon.

---

## 5. La page de recherche du site

La recherche publique est accessible à l'adresse : `/search`.

Le formulaire de recherche tient sur une ligne. Il comprend le choix de la section, le champ « Recherche » et le bouton « Recherche ».

* Le choix de la section s'ouvre sur l'élément « Dans toutes les sections ». La recherche porte alors sur toutes les sources activées. Les autres éléments restreignent la recherche à une seule source.
* Le champ « Recherche » accepte jusqu'à 100 caractères. La requête est cherchée en entier, comme une seule chaîne, dans le titre et dans le texte des entrées.
* Tant qu'aucune requête n'est saisie, une explication sur la recherche figure sous le formulaire.
* La ligne d'un résultat indique la section et la catégorie de l'entrée, le titre, un extrait du texte et la date. Le nombre de commentaires, le nombre de consultations et l'auteur s'affichent quand la source les transmet.
* Les résultats sont groupés par source, et non en un seul fil par date. Viennent d'abord les résultats des modules (forum, sondages), les plus récents en haut à l'intérieur de chaque module. Les contenus suivent.
* La requête est mise en évidence dans le titre et dans l'extrait. Par le lien du résultat, la requête passe aussi à la page de l'entrée, si bien que la page d'un sujet du forum la met en évidence elle aussi.
* Le modérateur de la section voit sur le résultat un menu avec la modification de l'entrée.
* Le nombre de résultats par page et le nombre de numéros de page se fixent dans « Configuration » du module.

> [!IMPORTANT]
> Une requête plus courte que la longueur minimale n'est pas cherchée et n'entre pas dans les statistiques. La page répond « Nombre minimal de caractères dans une requête de recherche » et indique le nombre fixé dans les paramètres. Quand l'analyseur est activé, chaque requête exécutée est écrite dans les statistiques. Les requêtes des robots des moteurs de recherche n'y entrent pas.

---

## 6. Statistiques et charge

Les statistiques ne stockent pas chaque saisie dans une ligne à part. La première saisie d'une requête dans une section crée une entrée comptant une saisie. Chaque saisie suivante de la même requête dans la même section y ajoute une saisie et met à jour la date. La même requête dans une autre section reçoit sa propre entrée. Ainsi, les statistiques restent compactes.

> [!CAUTION]
> **Contrôle de la charge.** La recherche compare la requête au titre et au texte de chaque entrée et n'utilise pas d'index de texte intégral. Sur un site de plusieurs dizaines de milliers d'entrées, une telle recherche charge la base de données. Incluez alors moins de sources dans la recherche et nettoyez à temps les statistiques dans l'onglet « Supprimer ».

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut. C'est 3 dans le champ « Nombre minimal de caractères dans une requête de recherche » et 500 dans le champ « Nombre maximal de résultats par section ». Un champ de pagination propre à la section, vide ou à zéro, prend le nombre commun de « Configuration ».

| Champ | De | À |
| --- | --- | --- |
| Nombre minimal de caractères dans une requête de recherche | 1 | 50 |
| Nombre maximal de résultats par section | 1 | 100000 |
| Entrées par page du site | 1 | 100 |
| Numéros de page dans la pagination du site | 1 | 20 |

---

## Pour l'administrateur du serveur et le développeur

### Gestionnaire de recherche d'un module

> [!NOTE]
> Cette partie est écrite pour le développeur d'un module. Pour l'administrateur du site, une seule chose compte. Un module sans gestionnaire figure dans le tableau des sources avec l'état « Aucun gestionnaire », et on ne peut pas l'inclure dans la recherche.

Le module de recherche ne connaît aucun module par son nom. Pour participer à la recherche, un module apporte lui-même son gestionnaire. C'est le fichier `modules/<nom>/search.php`. Le forum et les sondages ont un gestionnaire. Les types de contenu sont parcourus par le lecteur de Node, ils n'ont pas besoin de fichier.

### Ce que fait le gestionnaire

Le fichier renvoie une fonction. La recherche lui transmet l'état de la requête et reçoit les lignes du module.

* De l'état, le gestionnaire prend le mot `word` et la limite du nombre de lignes `lim`.
* Le gestionnaire décide lui-même de ce que le visiteur voit. Il sait quelles entrées sont publiées, quelles sections sont ouvertes et dans quelle langue elles s'affichent. La recherche ne connaît pas ces règles et n'ajoute rien.
* Le mot est inséré dans la requête comme paramètre. Les signes `%` et `_` y sont échappés, comme dans le gestionnaire du forum.

### Ce que renvoie une ligne

| Clé | Ce que c'est |
|---|---|
| `link` | Les paramètres de l'adresse de l'entrée pour `getSeoUrl()`. Obligatoire |
| `title` | Le titre, déjà échappé pour le HTML. Obligatoire |
| `time` | La date de l'entrée. Obligatoire |
| `content` | Le texte dont la recherche découpe un extrait |
| `safe`, `trust` | Comment l'analyseur lit `content`. `safe` lit le texte de façon sûre. `trust` exécute en plus les balises `[usehtml]`, `[usephp]` et `[block]` ; on ne le met que là où l'écriture de ces balises est vérifiée à l'enregistrement |
| `edit` | L'adresse de modification de l'entrée, visible par le modérateur du module |
| `cid` | La catégorie de l'entrée |
| `nick`, `upath`, `user`, `post` | L'auteur de l'entrée |
| `comments`, `reads` | Les compteurs de commentaires et de consultations |

Une ligne sans `link` et une réponse qui n'est pas une liste sont ignorées par la recherche, qui l'écrit dans le journal du site avec le nom du module. Les autres sources sont alors cherchées normalement.

> [!IMPORTANT]
> Le gestionnaire n'est lancé que pour un module actif, ouvert à tous les visiteurs et activé dans le tableau des sources. La recherche ne se fait pas par noms de colonnes de la table, car ils ne permettent pas de savoir quelles entrées le module affiche et lesquelles il masque.
