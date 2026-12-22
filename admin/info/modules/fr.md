# Modules

La section **« Modules »** est le gestionnaire d'applications de votre CMS. Elle assure la gestion globale de tous les modules connectés, système et personnalisés (les sections du site). D'ici, vous contrôlez quelles fonctions du site sont actives, qui y a accès et comment la mise en page se construit autour d'elles (blocs latéraux). La section est réservée à l'administrateur avec un accès complet.

> [!TIP]
> **Analyse automatique :** SLAED CMS est un système ouvert à l'architecture modulaire. Si vous téléchargez un module tiers ou écrivez le vôtre, il suffit de copier son dossier entier dans le répertoire `modules/` du serveur. Ouvrez ensuite cette section. Le système trouve le dossier de lui-même, inscrit le module dans le registre des modules et le signale au-dessus de la liste. Les nouveaux modules de contenu sont inscrits à l'état **inactif** — il faut les activer à la main (voir le champ « Statut »). Si le dossier d'un module est supprimé du serveur, le système le désinscrit de la même façon, automatiquement.

Les notifications au-dessus de la liste indiquent ce que la vérification a trouvé :

* **« Nouveaux modules trouvés »** — les modules énumérés sont inscrits dans le registre. Un module du site est inscrit désactivé, une section du panneau d'administration activée.
* **« Modules supprimés »** — les modules énumérés ne sont pas sur le serveur, et leurs entrées ont été retirées du registre avec leurs paramètres.
* **« Modules en double trouvés »** — une section du panneau d'administration et un dossier de module portent le même nom. Renommez l'un des deux.
* **« Une erreur s'est produite lors de l'écriture du fichier ! »** — le registre des modules n'a pas pu être enregistré, et ce qui a été trouvé sera de nouveau affiché à la prochaine visite.
* **« Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. »** — un enregistrement précédent des paramètres s'est interrompu, le registre n'a pas été écrit. Restaurez d'abord la configuration dans la section « Configuration ».

---

## 1. Accueil (liste des modules)

L'onglet « Accueil » contient le registre de tous les modules en service.
La liste **« Type »** de la barre du haut choisit ce qui s'affiche. **« Tous »** affiche tous les modules. **« Utilisateurs »** ne garde que les modules de contenu du site, **« Administration »** seulement les sections du panneau d'administration. La liste affiche d'abord les sections du panneau d'administration, puis les modules du site, chaque partie étant triée par nom système.

### Colonnes de la liste

* **№** — le numéro d'ordre de la ligne.
* **Nom** — le titre localisé du module (tiré d'une constante de langue) avec l'icône de son type. L'icône « personne avec un engrenage » marque une section du panneau d'administration, l'icône « personnes » un module de contenu du site. L'icône `(i)` devant le nom marque un module masqué dans le bloc de modules. Son info-bulle indique « Invisible dans le bloc de modules ».
* **Module** — le nom système du module (le nom de son dossier).
* **Accès** — qui voit le module : « Tous les visiteurs », « Seuls les utilisateurs » ou « Seuls les administrateurs ».
* **Groupe** — le groupe auquel le module est ouvert, ou « Aucun ».
* **Statut** — si le module est activé ou désactivé.
* **Options** — le bouton à trois points déplie les actions (voir ci-dessous).

### Options (actions)

Dans la colonne **« Options »**, le bouton à trois points de chaque module déplie les actions. Les actions de base :

* **Édition complète** — ouvre le formulaire de réglage détaillé du module choisi (voir la partie 2 ci-dessous).
* **Activer / Désactiver** — un interrupteur global rapide du statut du module, directement depuis la liste. L'icône de la colonne « Statut » change aussitôt, une notification avec « Annuler » apparaît en bas, et l'écriture part au bout de 10 secondes. L'icône elle-même n'est pas cliquable.

Le même interrupteur figure dans le menu « … » de chaque section, dans le menu latéral du panneau d'administration et sur les cartes de la page d'accueil du panneau d'administration. Là, il agit aussitôt et sans question : le voyant s'éteint, la section s'estompe, une notification avec « Annuler » apparaît en bas. L'écriture dans le registre des modules part au bout de 10 secondes (ou quand vous quittez la page) ; d'ici là, « Annuler » remet tout comme avant.

Une section désactivée du panneau d'administration disparaît de la page d'accueil du panneau d'administration, du menu latéral, du menu flottant et de l'accès rapide Ctrl+K. À son adresse, elle s'ouvre toujours pour l'administrateur avec un accès complet, et on la réactive dans cette liste. La section « Modules » ne se désactive pas, elle n'a donc pas d'interrupteur. Les champs « Qui peut le voir ? » et « Utilisateurs du groupe » ne servent pas à une section du panneau d'administration : ce sont des paramètres des modules du site.

Il est important de distinguer deux niveaux. Le système garde le **registre des modules** lui-même (quels modules sont installés et leurs paramètres) dans son fichier de paramètres `config/modules.php`, et non dans la base de données. Mais de nombreux modules de contenu (par exemple « Nouvelles », « Formulaire de commande » ou « Forum ») gardent leurs contenus dans leurs **propres tables** de la base de données. Pour gérer ces tables d'autres modules, des actions supplémentaires apparaissent dans le menu « Options » :

* **Installation des tables de la base** — crée les tables du module dans la base de données. L'action n'existe que tant que le module n'a pas encore de tables.
* **Suppression des tables de la base** — la suppression irréversible des tables du module de la base de données, avec toutes les informations qu'elles contiennent. L'action prend la place de l'installation quand les tables existent déjà.
* **Mettre à jour les tables de la base** — met les tables au niveau de la nouvelle version du module. L'action existe pour un module qui fournit une telle mise à jour.

Chacune des trois actions demande d'abord une confirmation. Après l'exécution, un rapport figure au-dessus de la liste. Il nomme l'action et le module et affiche une ligne par étape : « Table : nom - OK » ou « Table : nom - Erreur ». Une même table peut figurer sur plusieurs lignes. « Erreur » sans nom signifie que le dossier du module n'a pas de fichier d'installation.

Tant que les tables d'un tel module ne sont pas installées, sa section du panneau d'administration ne s'ouvre pas. Chacune de ses pages, l'aide comprise, affiche l'indication « Les tables de ce module ne sont pas installées » avec le nom de l'action nécessaire.

---

## 2. Formulaire de modification d'un module

Le menu **« Options »** → **« Édition complète »** ouvre le formulaire de réglage détaillé de n'importe quel module choisi. Vous pouvez redéfinir les paramètres suivants :

1. **Langue** — la constante de langue (par exemple, `_NEWS`) qui sert de titre localisé à ce module sur tout le site (dans les menus, dans la navigation).
2. **Icône** — l'icône du module tirée du jeu Bootstrap Icons, affichée dans les blocs et menus d'administration du système. L'icône se choisit avec le bouton **« Choisir une icône »** (une fenêtre modale avec une recherche dans tout le jeu). Elle est stockée comme un nom de classe (par exemple, `newspaper` ou `puzzle`), et non comme un fichier téléversé. Si le nom n'est pas reconnu, l'icône par défaut `puzzle` s'applique.
3. **Statut** — l'interrupteur global `Oui / Non`. L'adresse d'un module désactivé répond aux visiteurs par une erreur 404. L'administrateur avec un accès complet et l'administrateur qui a le droit sur ce module l'ouvrent même désactivé.
4. **Qui peut le voir ?** — les droits d'accès globaux au module :
   * *Tous les visiteurs* — la section est entièrement ouverte.
   * *Seuls les utilisateurs* — la section est fermée aux invités (elle demande une connexion). À sa place, l'invité voit une invitation à s'inscrire.
   * *Seuls les administrateurs* — la section est entièrement masquée sur le site et réservée à un usage interne. L'administrateur avec un accès complet et l'administrateur qui a le droit sur ce module ouvrent la section. Les autres voient le message « Nous sommes désolés, mais cette section de notre site est réservée aux administrateurs. »
5. **Utilisateurs du groupe** — si « Seuls les utilisateurs » est choisi plus haut, vous pouvez ici n'ouvrir le module qu'à un seul groupe. Pour un groupe spécial, l'utilisateur doit en être membre. Un groupe à points s'ouvre à celui qui a au moins autant de points que le groupe en demande. Aux autres, le site répond « Ce module est disponible uniquement pour le groupe d'utilisateurs » et nomme le groupe. « Aucun » ouvre le module à tous les utilisateurs. Avec une autre valeur du champ « Qui peut le voir ? », le groupe n'est pas enregistré.
6. **Blocs latéraux** et **Blocs centraux** — deux listes distinctes qui règlent l'affichage des blocs sur toutes les pages de ce module. Dans la liste des blocs latéraux, vous pouvez choisir « Gauche et droite », « Gauche seulement », « Droite seulement » ou « Désactivés ». Dans la liste des blocs centraux, vous pouvez choisir « Haut et bas », « Haut seulement », « Bas seulement » ou « Désactivés ». Cela permet d'élargir l'espace de travail. Par exemple, pour le module **Forum**, il est commode de désactiver les blocs latéraux pour qu'ils ne réduisent pas sa largeur. Ces deux listes agissent aussi sur la page du module dans le constructeur de site, car elle n'a pas de colonnes propres.
7. **Le rendre visible dans le bloc de modules ?** — l'interrupteur `Oui / Non` qui indique au bloc système `blocks/modules.php` s'il faut afficher un lien direct vers cette section dans la liste des modules du site. Quelle que soit la valeur, le bloc ne montre aux visiteurs ni un module désactivé ni un module « Seuls les administrateurs ». À l'administrateur qui a le droit sur le module, le bloc les montre sous la liste principale, dans les groupes « Modules inactifs » et « Administration ». Au même endroit, le groupe « Modules invisibles » contient les modules réglés sur « Non ».

Le bouton **« Enregistrer »** enregistre le formulaire et ramène à la liste avec le même filtre « Type ». Le panneau d'administration répond :

* « Les modifications ont été enregistrées avec succès. » — les paramètres sont écrits.
* « Une erreur s'est produite lors de l'écriture du fichier ! » — le registre des modules n'a pas pu être enregistré, les paramètres du module sont restés inchangés.
* « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » — un enregistrement précédent des paramètres s'est interrompu, et rien n'a été écrit.
* « Le jeton de sécurité ne correspond pas ! » — le formulaire est périmé. Rechargez la page et recommencez.
