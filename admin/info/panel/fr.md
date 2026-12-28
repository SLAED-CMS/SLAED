# Panneau d'administration

Cette page décrit ce qui est identique sur tous les écrans du panneau d'administration. Ce sont l'en-tête et le menu, la fenêtre « Options », l'accès rapide Ctrl+K, la cloche, la fin de session, le menu flottant, les listes et les formulaires. Elle s'ouvre par l'élément **Aide** de la fenêtre « Options » et de Ctrl+K.

Si SLAED CMS vous aide, vous pouvez [donner une étoile au projet sur GitHub](https://github.com/SLAED-CMS/SLAED).

> [!TIP]
> Presque tout ici fonctionne au clavier. Le récapitulatif des touches se trouve à la fin de la page.

---

## 1. Par où commencer

Le panneau d'administration se compose de sections. Elles figurent dans le menu de gauche et sous forme de cartes sur la page d'accueil, en trois groupes :

* **Administrateur** — les sections du système lui-même. Ce sont « Configuration », « Constructeur de site », « Blocs et bannières », « Modules », « Catégories », « Commentaires », « Administration », « Groupes », « Champs supplémentaires » et « Sécurité ». S'y ajoutent « Base de données », « Mises à jour », « Planificateur », « Courrier », « Messages privés », « Favoris », « Évaluations », « Statistiques », « Surveillance », « Journaux », « Gestionnaire de fichiers » et « Éditeur de langues ».
* **Modules** — les modules du site qui ont leur propre section dans le panneau d'administration, par exemple « Utilisateurs », « Contenus » et « Forum ».
* **Types de contenus** — « Nouvelles », « Répertoire de fichiers », « Questions et réponses » et les types que vous avez créés. L'élément ouvre la liste des contenus de ce type.

Deux sortes d'administrateurs travaillent dans le panneau d'administration. L'**administrateur avec un accès complet** voit les trois groupes. L'**administrateur des modules** ne voit que les modules et les types de contenu cochés pour lui dans la section « Administration ». Il n'a pas le groupe « Administrateur ».

Les premiers pas sur un nouveau site :

1. **Configuration** — le nom et l'adresse du site, la langue, le thème.
2. **Modules** — quels modules du site sont activés et qui les voit.
3. **Contenus** et **Catégories** — les types de contenu et leurs rubriques.
4. **Blocs et bannières** et **Constructeur de site** — ce qui figure dans les colonnes et sur les pages du site.
5. **Sécurité** — la connexion au panneau d'administration, les blocages et la vérification anti-robot.

Chaque section a sa propre aide. Elle s'ouvre par l'élément **Aide** du menu « … » de la section ou par l'onglet « Aide » de son en-tête.

---

## 2. En-tête et menu

* Le **logo** mène à la page d'accueil du panneau d'administration. La première touche Tab sur la page affiche le lien « Aller au contenu ». Il saute l'en-tête et le menu.
* Les **liens de l'en-tête** de l'administrateur avec un accès complet sont « Accueil », « Blocs et bannières », « Modules », « Catégories », « Site », « Profil » et « Se déconnecter ». L'administrateur des modules voit un message de bienvenue avec son nom, « Accueil », « Site », « Profil » et « Se déconnecter ». « Site » et « Profil » s'ouvrent dans un nouvel onglet.
* Le **menu des sections** à gauche marque la section où vous vous trouvez. Le champ **Trouver une section** au-dessus du menu restreint la liste au fil de la saisie. Il cherche par le nom et par la clé de la section, et si rien n'est trouvé, le menu répond « Aucune section trouvée. » Un clic sur le titre d'un bloc du menu replie et déplie le bloc. Le nombre sur l'élément est la file d'attente de la section (nouveaux utilisateurs, commentaires ou contenus en attente de vérification). À zéro, il n'apparaît pas.
* Le **menu « … »** d'un élément et d'une carte de la page d'accueil s'ouvre par un clic ou par la touche Entrée. Ses éléments sont des icônes, et le nom de chacune figure dans l'info-bulle au survol. L'administrateur avec un accès complet voit « Édition complète » (le formulaire du module dans la section « Modules »), « Configuration », « Catégories », « Voir sur le site » et « Aide ». On y trouve aussi « Épingler au menu flottant » et « Désactiver » ou « Activer ». « Configuration » et « Catégories » n'existent que pour un module qui a respectivement des paramètres et des catégories, « Voir sur le site » seulement pour un module du site activé. L'administrateur des modules ne voit que l'épinglage. Fermé, le menu est un seul arrêt de Tab, et ses éléments ne sont accessibles qu'après son ouverture. Depuis le menu, la désactivation d'un module se fait tout de suite, mais elle part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Une section du panneau désactivée disparaît du menu et de la page d'accueil, et elle se réactive dans la section « Modules ».
* **Ordre des sections.** Au survol, une poignée apparaît à la place de l'icône de l'élément. Elle permet de faire glisser la section plus haut ou plus bas dans son bloc : « Administrateur », « Modules » ou « Types de contenus ». L'ordre s'enregistre tout de suite et s'applique pour vous dans ce navigateur : dans le menu, dans les cartes de la page d'accueil et dans la liste **Toutes les sections du panneau** du menu flottant sur le site. Un clic sur la poignée ouvre la section, comme un clic sur l'icône. Le menu replié n'a pas de poignée.
* **Menu replié.** Le bouton « Replier le menu » à côté du champ **Trouver une section**, la touche `[` ou la ligne « Replier le menu » de Ctrl+K replient le menu en une colonne étroite d'icônes. Un nouvel appui le déplie. Dans le menu replié, les flèches haut et bas parcourent les icônes. L'état est mémorisé pour ce navigateur.
* **Sur un téléphone**, le menu est un volet coulissant derrière le bouton « Menu » ; tant qu'il est ouvert, le reste de la page est inaccessible, et Échap le ferme.
* Le **titre de l'onglet du navigateur** nomme la section et l'onglet ouvert, par exemple « Commentaires - Modération - Administrateur - Site ».

---

## 3. Options

Le bouton **Options** de l'en-tête ouvre la fenêtre des paramètres de l'administrateur. Chaque ligne s'applique tout de suite, sans rechargement ; seule la langue recharge la page.

* **Thème** — clair, système (comme dans le système d'exploitation) ou sombre.
* **Mouvement** — « Désactivé » éteint toutes les animations et les transitions du panneau : la course des chiffres, le reflet sur les cartes, la lumière le long du cadre, les cercles au clic. Les chiffres prennent alors tout de suite leur nouvelle valeur. Si l'option « réduire les animations » est activée dans le système, le panneau se comporte de la même façon sans ce paramètre.
* **Son** — les voix du panneau (partie 10). Activé par défaut.
* **Économiseur d'écran** — après combien de minutes d'inactivité afficher l'économiseur d'écran (partie 11) : désactivé, 1, 5 ou 15 minutes ; 1 minute par défaut.
* **Menu flottant** et **Menu sur le site** — afficher ou non le menu flottant (partie 8) dans le panneau d'administration et sur le site, chacun séparément. Sans menu flottant, le bloc « Administration » avec ses liens et « Observation » figure dans la colonne de gauche de chaque page du panneau, et pas seulement de la page d'accueil.
* **Position du menu** — le bord de l'écran où placer le menu flottant. Le menu peut se placer en haut, à droite, en bas ou à gauche. L'option « Libre » apparaît d'elle-même quand le menu a été déplacé. Tant qu'aucun bord n'est choisi, le menu se trouve en bas. Aux bords gauche et droit, il se place verticalement.
* **Éditeur** — l'éditeur de texte avec lequel vous écrivez dans le panneau d'administration.
* **Langue** — la langue du panneau ; n'existe que sur un site multilingue.

Le thème, le mouvement, les deux menus, le menu des sections replié, la vue et le nombre de lignes des listes, les épinglages et l'ordre des sections du menu sont stockés dans un cookie. C'est la mémoire de ce navigateur pour ce site. Ils s'appliquent dans ce navigateur dès le premier rendu de la page. Après l'effacement des données du navigateur, ils reviennent aux valeurs initiales. Le son, l'économiseur d'écran, la place du menu flottant et le tri des listes sont stockés dans le navigateur lui-même et ne s'appliquent pas sur un autre appareil. L'éditeur est enregistré dans le compte de l'administrateur.

En bas de la fenêtre se trouve le lien **Aide** vers cette page.

---

## 4. Accès rapide (Ctrl+K)

Ctrl+K (sur Mac, Cmd+K) ouvre la fenêtre d'accès rapide sur n'importe quel écran, sauf quand une autre fenêtre est ouverte. Tapez une partie du nom, et les lignes se restreignent au fil de la saisie. Les flèches choisissent, Entrée exécute, Échap ferme. La même fenêtre s'ouvre par le bouton « Accès rapide » à côté du champ **Trouver une section** et par l'icône « Accès rapide » du menu flottant dans le panneau d'administration. Si rien ne convient, la fenêtre répond « Aucun résultat ».

* **Actions** — replier ou déplier le menu, les trois modes du thème, le mouvement, la fenêtre « Options », cette aide.
* **Sections** — toutes les sections qui vous sont ouvertes.
* **Paramètres** — seulement sur une page qui a le champ « Trouver un paramètre ». Ce champ existe dans « Configuration » et dans l'onglet « Transport » de la section « Courrier ». Ici figure chaque champ du formulaire, et le choisir ouvre son onglet et place le curseur dans le champ.

---

## 5. La cloche et « Requièrent votre attention »

La **cloche** de l'en-tête indique combien d'éléments au total attendent une décision. Au survol ou au clic, elle affiche les files d'attente par section. Ce sont les nouveaux utilisateurs, les commentaires en attente de vérification, les contenus en attente de vérification de chaque type et la file d'attente du support. L'élément ouvre la liste de la file. La cloche ne contient que les files où quelqu'un attend, la plus longue en haut. Quand personne n'attend, elle répond « Aucune information ».

Sur la page d'accueil, les mêmes files figurent dans le bloc **Requièrent votre attention** de la colonne. Le bloc montre toutes les files, les vides en bas. Les nombres se mettent à jour d'eux-mêmes à l'intervalle « Notifications » de « Configuration » (une fois par minute par défaut), y compris dans un onglet masqué. Tant que l'onglet est masqué, le nombre des nouvelles arrivées figure entre parenthèses dans son titre et disparaît quand vous y revenez.

Seul l'administrateur avec un accès complet voit les commentaires. L'administrateur des modules voit les files de ses modules. Une file vide dans la liste d'une section indique « Tout est vérifié : la file est vide. »

---

## 6. Fin de session

La session de l'administrateur prend fin s'il n'y a eu aucune action dans le panneau pendant plus longtemps que le délai d'inactivité. Le délai est fixé par le champ « Délai d'inactivité de la session administrateur » de la section « Sécurité » → « Configuration » (60 minutes par défaut) ; c'est la plus petite valeur entre ce délai et la durée de vie de la session PHP qui s'applique.

* Une action est toute requête du panneau, par exemple une navigation, un enregistrement ou une action dans une liste. Les interrogations automatiques de la cloche, du cockpit et de la fenêtre « Observation » ne prolongent pas la session, si bien qu'un onglet ouvert et oublié ne la maintient pas indéfiniment. La consultation des pages du site ne prolonge pas non plus la session.
* Deux minutes avant la fin apparaît la fenêtre **La session se termine** avec un compte à rebours. Si le délai est inférieur à quatre minutes, la fenêtre apparaît à la moitié du délai. **Prolonger la session** relance le délai, **Se déconnecter** termine la session tout de suite. Les modifications non enregistrées d'un formulaire sont perdues à la fin de la session.
* À zéro, la page passe au formulaire de connexion. Après la connexion, le panneau d'administration ouvre la section même où la session s'est terminée, même après un mot de passe erroné. Le compte à rebours est synchronisé entre les onglets : une action dans l'un prolonge aussi les autres.
* Le formulaire de connexion demande « Pseudo » et « Mot de passe », et quand la vérification anti-robot est activée, il l'affiche aussi. Un nom ou un mot de passe erroné donne la réponse « Informations de connexion incorrectes ! Essayez encore... » Après cinq tentatives échouées depuis une même adresse pour un même nom ou trente pour n'importe quels noms, le formulaire répond « Trop de tentatives échouées. Réessayez dans 15 minutes. »

---

## 7. Accueil

En haut de la page d'accueil figurent les messages. L'administrateur avec un accès complet voit le message sur une nouvelle version de SLAED CMS avec des liens vers la page de la version et vers la section « Mises à jour ». Si la version corrige des vulnérabilités, le message est rouge. En dessous viennent les notes du serveur de mises à jour, et le bouton **Masquer** retire chacune d'elles. Plus bas figurent les « Notes administrateur » de « Configuration », et tous les administrateurs les voient.

Au-dessus des cartes des modules, l'administrateur avec un accès complet voit le **cockpit** « État du système ». Il contient quatre anneaux, le voyant du signal global, une ligne de chiffres et l'icône d'actualisation, la « pastille en direct ». Au survol, la pastille affiche l'état « En direct » ou « En pause », l'intervalle et l'heure de la dernière actualisation. Son bouton « Pause » arrête l'actualisation, « Reprendre » la relance. Le voyant et ses seize vérifications arrivent avec la page. Les anneaux arrivent par la première interrogation, aussitôt après le chargement, puis à l'intervalle « Blocs en direct du panneau » (10 secondes par défaut), tant que l'onglet est ouvert. L'aide de la section « Surveillance » explique ce que signifie chaque anneau et chaque signal.

Le voyant est un disque de verre autour duquel court une comète de la couleur de l'état. À l'intérieur, trois lignes. Ce sont un signe et le nombre de vérifications réussies sur seize, une barre de seize traits (un par vérification) et le mot de l'état. Le mot est le même que dans la ligne au-dessus des anneaux. Une vérification réussie est un trait court, une vérification avec une remarque se dresse en trait haut de sa couleur ; au survol, le trait nomme sa vérification et son constat. Un clic sur le voyant ouvre la liste des remarques avec des liens vers les sections.

Quand une interrogation apporte un changement, le nombre de vérifications réussies et le trait qui a changé de niveau s'illuminent brièvement, et la couleur du voyant glisse doucement vers la nouvelle. La pause de la pastille en direct arrête la comète et la course le long des traits : un voyant immobile signifie que les chiffres ne se mettent pas à jour. Si l'instantané du serveur date de plus de trois intervalles d'interrogation (30 secondes par défaut), le voyant pâlit en plus — les chiffres sont périmés, bien que l'interrogation continue.

| État | Quand | Voyant |
|---|---|---|
| État stable | toutes les vérifications sont réussies | vert, la comète avance calmement |
| Requiert votre attention · N | il y a des avertissements | jaune, la comète va plus vite, le voyant pulse |
| Défaillance · N | il y a au moins une défaillance | rouge, la comète court, la plaque du cockpit s'illumine |
| Accalmie | toutes les vérifications sont réussies, mais au cours de la dernière heure le site a reçu moins de 20 vues (selon les statistiques) | bleu, la comète est lente, les traits sont couchés |

Une vérification dont la tâche du planificateur n'a encore jamais été lancée donne un trait bleu « attend sa première exécution » et ne change pas l'état du voyant. C'est le cas de la sauvegarde et de l'autovérification juste après l'installation.

« Accalmie » ne dépend pas de l'heure de la journée : elle survient quand le site est vide. Si le module de statistiques ne compte pas les visites, il n'y a jamais d'accalmie.

Plus bas, les cartes de deux groupes : « Modules administratifs et système du panneau » (seulement pour l'administrateur avec un accès complet) et « Modules utilisateur et publics du site ». Un clic sur le titre d'un groupe le replie et le déplie. La carte porte le nom, la clé du module et qui voit le module sur le site : « Tous les visiteurs », « Seuls les utilisateurs » ou « Seuls les administrateurs ». Le voyant sur l'icône indique si le module est activé, et son info-bulle est « Activé » ou « Désactivé ». Le champ **Trouver une section** au-dessus des cartes les restreint au fil de la saisie, et le « … » d'une carte est le même menu que celui d'un élément du menu. Dans la colonne figurent les blocs « Requièrent votre attention » et « Administration » (l'aide de la section « Blocs et bannières » décrit ce dernier).

La section d'un module dont les tables ne sont pas installées affiche, au lieu de son écran, le message « Les tables de ce module ne sont pas installées : ouvrez « Modules » et choisissez « Installation des tables de la base » dans la ligne du module. »

Sous les modules du site se trouve le bloc **Types de contenus du site créés dans le module « Contenus »** : « Nouvelles », « Répertoire de fichiers », « Questions et réponses » et les types que vous avez créés dans la section « Contenus ». Le même bloc figure dans le menu de gauche après « Modules » et comme groupe dans la liste **Toutes les sections du panneau** sur le site. La carte ouvre la liste des contenus du type, et son nombre est la file d'attente du type : les contenus en attente de vérification, et pour le service d'assistance, les demandes qui attendent une réponse. Le « … » contient la modification du type, ses catégories, le site, l'aide de « Contenus » et l'épinglage. Un type s'active et se désactive dans l'onglet « Types » de la section « Contenus ». L'administrateur des modules ne voit que les types qu'il modère.

---

## 8. Menu flottant

Une barre flottante étroite au bord de l'écran, la même dans le panneau d'administration et sur le site. Sur le site, seul un administrateur connecté la voit.

* L'**emblème SLAED** mène à la page d'accueil du panneau d'administration. Sur le site, il porte le nombre total d'éléments en attente dans toutes les files.
* **Cette page dans le panneau** (seulement sur le site) — la modification du contenu ouvert, si vous avez le droit de le modifier, sinon la section des contenus de son type ou la section du module de la page.
* **Constructeur de site** (administrateur avec un accès complet) ouvre la section « Constructeur de site ».
* **Sections épinglées** — jusqu'à huit. Une section s'épingle par l'élément **Épingler au menu flottant** de son « … » dans le menu ou sur la carte de la page d'accueil. Sur le site, c'est l'étoile de la liste **Toutes les sections du panneau** qui l'épingle. La liste des épinglages est commune au panneau d'administration et au site. « Annuler » dans la notification rétablit la liste précédente. Pour une section épinglée, le même élément s'appelle « Désépingler du menu flottant ». Le menu n'accepte pas de neuvième section et répond « Le menu flottant contient déjà 8 sections. Désépinglez-en une pour en ajouter une autre. »
* **Accès rapide** (dans le panneau d'administration) ouvre la fenêtre Ctrl+K.
* **File d'attente** (sur le site) — les icônes des files où quelqu'un attend, quatre au plus. Les nombres sont les mêmes que ceux de la cloche et se mettent à jour d'eux-mêmes.
* **Toutes les sections du panneau** (sur le site) — les sections qui vous sont ouvertes, dans les mêmes groupes que dans le menu du panneau. Le champ « Trouver une section » restreint la liste.
* L'**anneau « Observation »** (administrateur avec un accès complet) ouvre la fenêtre « Observation ». On y trouve aussi les **Liens personnels** du bloc « Administration » et **Se déconnecter**. L'anneau n'existe pas tant que les sessions des visiteurs sont désactivées dans « Configuration ».
* La **carte de l'administrateur** (l'icône avec un anneau) — le nom et le rôle, la connexion actuelle et la précédente, l'IP, le temps restant de la session et les paramètres du menu lui-même. Ces paramètres sont l'orientation (horizontale ou verticale), « Remettre en place », l'agrandissement des icônes au survol et « Replier le menu ».
* **Déplacement.** Le menu se fait glisser par sa poignée à n'importe quel endroit et le mémorise. Au clavier, placez le focus sur la poignée. Les flèches déplacent le menu (avec Maj, à grands pas), Début le ramène au bord défini dans « Options ». À côté de la poignée se trouvent les boutons « Pivoter le menu » et « Replier le menu ». La place, l'orientation et l'état replié du menu sur le site sont mémorisés séparément de ceux du panneau d'administration.

L'administrateur des modules ne voit dans le menu que ses sections et leurs files d'attente, sans liens personnels ni « Observation ».

---

## 9. Listes des sections

Toutes les listes du panneau d'administration sont construites de la même façon ; ce que font les lignes d'une liste donnée, l'aide de sa section le décrit.

* Le **filtre** au-dessus de la liste — des champs avec des libellés ; la liste change sans rechargement, le filtre et la page restent dans l'adresse, on peut donc enregistrer le lien, et « Précédent » ramène la vue précédente.
* **Vue de la liste** — l'interrupteur au-dessus du tableau : standard, complète (le texte n'est pas tronqué), compacte et cartes. Un seul choix pour toutes les listes du panneau. Sur un téléphone, les lignes sont toujours en cartes.
* **Tri** — un clic ou Entrée sur le titre d'une colonne ; le tri choisi est mémorisé pour chaque liste séparément.
* **Lignes par page.** La plage « Affichés 1–25 » de la pagination ouvre le choix du nombre de lignes. Vous pouvez choisir 10, 25, 50, 100, 250 lignes ou votre propre nombre de 5 à 1 000. Vous pouvez aussi afficher toutes les lignes sur une seule page, tant que le filtre ne donne pas plus de 1 000 lignes. Un seul choix pour toutes les listes du panneau. « Revenir à la valeur par défaut » rétablit le nombre de « Configuration » (« Lignes par page du panneau par défaut »), qui est marqué d'un point. Après le choix, vous restez sur la même ligne, et la notification du nouveau nombre de lignes porte « Annuler ».
* La **date** est affichée en relatif (« il y a 5 minutes »), l'heure exacte dans l'info-bulle au survol. L'icône **i** de la ligne ouvre les détails de la ligne.
* La **suppression et le changement de statut** ont lieu tout de suite, sans question. La ligne disparaît ou le voyant bascule, et en bas apparaît une notification avec le bouton **Annuler** et un anneau de compte à rebours. L'action part vers le serveur au bout de 10 secondes ou quand vous quittez la page. Si le serveur refuse, la ligne revient et un message d'erreur apparaît. Une question n'est posée qu'avant une action irréversible et avant ce qui touche beaucoup d'éléments :
  * le vidage et la suppression des tables de la base, l'installation et la suppression des tables d'un module ;
  * la suppression d'un administrateur, d'un groupe, d'un type de contenu et de ses restes ;
  * « Envoyer le reste de l'audience » et « Arrêter l'envoi » dans la section « Courrier ».
* **Sélection des lignes.** La case à cocher en fin de ligne, « Sélectionnés : N » et le choix de l'action en bas. Le choix contient les actions de cette liste : « Activer », « Désactiver », la suppression ou le déplacement. Le bouton **OK** fonctionne quand au moins une ligne est sélectionnée. Une page sélectionnée en entier propose **Sélectionner les N** — l'action pour toute la liste sous le filtre, par lots, avec une barre de progression et une pause. Les lots commencent au bout de 10 secondes ; d'ici là, « Annuler » annule l'action. Un onglet fermé arrête les lots.
* **La liste n'est pas arrivée** — les lignes précédentes restent, et au-dessus d'elles s'affiche le message « Impossible de charger la liste : le serveur n'a pas répondu. Les sélections et les filtres sont conservés. » avec le bouton **Réessayer**.
* Une **liste vide** répond « Aucune information », et sous un filtre « Aucun résultat » avec un bouton de réinitialisation du filtre.
* **Signe « i ».** Une valeur de 16 caractères ou plus dans une colonne étroite s'ouvre en entier au survol ou au focus du signe bleu « i » placé devant elle. Une valeur plus courte affiche le texte complet dans l'info-bulle du navigateur.

---

## 10. Son

De brèves voix répondent à une action ou à un événement. Ce sont la réussite et l'erreur d'une notification, la question et la fenêtre de fin de session, une nouveauté dans la file de la cloche et « Victoire ». « Victoire » retentit quand une action différée a vidé une file. La page reste muette jusqu'au premier contact, et une même voix ne retentit pas plus d'une fois toutes les 2,5 secondes.

La ligne **Son** des « Options » coupe toutes les voix. Des groupes séparés (alertes, messages privés, victoires, file de modération) s'activent dans les paramètres du profil sur le site, partie « Son ». Les deux paramètres sont stockés dans ce navigateur. Dans le profil, ce sont les lignes « Son des notifications et questions », « Son des messages privés », « Son de la file de modération » et « Son de la file vidée ». Le son de la file de modération est désactivé au départ : la voix d'une nouveauté dans la file de la cloche ne retentit donc qu'après son activation.

---

## 11. Économiseur d'écran

Après le nombre de minutes choisi dans « Options » sans mouvement de souris, sans touche ni contact, le panneau affiche l'économiseur d'écran « Renaissance » avec l'icône de la version. Tout mouvement ramène la page. L'économiseur ne démarre pas par-dessus une fenêtre ouverte ni dans un onglet masqué ; quand le mouvement est désactivé, seule l'icône s'affiche.

---

## 12. Formulaires

Avant de quitter une page avec un formulaire non enregistré, le panneau demande « Les modifications ne sont pas enregistrées. Quitter sans enregistrer ? » — en suivant un lien et en envoyant un autre formulaire ; pour la fermeture et le rechargement de l'onglet, c'est le navigateur qui demande. Un champ auquel on a rendu sa valeur précédente ne compte pas comme une modification. Les cases à cocher des lignes d'une liste et les filtres ne déclenchent pas de question.

---

## 13. Fenêtres, tuiles et jauges

« Statistiques », « Surveillance » et les récapitulatifs d'autres sections sont faits des mêmes éléments.

* L'**anneau et la jauge** montrent la part d'une limite réelle. La couleur dépend de la part : jusqu'à 50% vert, jusqu'à 75% bleu, jusqu'à 95% jaune, au-delà rouge ; pour OPcache c'est l'inverse, c'est une faible part de succès qui inquiète. Là où une jauge pleine n'est pas une alerte (journal, campagne d'envoi groupé, partie téléchargée d'un paquet), la jauge reste verte. Une grandeur sans limite (temps de génération, requêtes, en ligne) figure sous forme de nombre.
* Les **nombres** s'écrivent selon la langue du panneau : la virgule sépare la partie décimale, en anglais c'est le point.

Avec **Mouvement** désactivé (partie 3), les fenêtres se placent tout de suite, et les chiffres affichent tout de suite la valeur.

L'**aide de la section** se trouve elle aussi dans une fenêtre. Au-dessus d'elle court un rail avec les titres de ses parties. Un clic sur un titre mène à la partie, et pendant la lecture le rail reste à l'écran et marque la partie que vous avez sous les yeux. Si les titres ne tiennent pas, les flèches sur les bords font défiler la piste. L'administrateur avec un accès complet modifie l'aide dans l'éditeur placé en dessous, si « Activer l'éditeur des pages d'aide ? » est activé dans « Configuration ».

---

## 14. Touches

Les touches sans Ctrl fonctionnent tant que le curseur n'est pas dans un champ de saisie et qu'aucune fenêtre n'est ouverte. Dans une liste, l'icône « i » à côté de l'interrupteur de vue les rappelle.

| Touches | Où | Action |
|---|---|---|
| Ctrl+K | partout | accès rapide |
| `[` | partout, sauf sur un téléphone | replier ou déplier le menu |
| `/` | partout | le champ de recherche du filtre de la liste, « Trouver un paramètre », et là où ils n'existent pas, « Trouver une section » |
| ↑ ↓ | menu replié | parcourir les icônes |
| J, K | liste | ligne suivante et précédente |
| X | liste | sélectionner la ligne sous le curseur |
| E | liste | modifier la ligne sous le curseur |
| ← → | liste avec pagination | page précédente et suivante |
| Échap | fenêtre, panneau d'indication, menu sur un téléphone | fermer |
| flèches, Maj+flèches, Début | poignée du menu flottant | déplacer le menu, grand pas, remettre en place |

---

## Pour l'administrateur du serveur et le développeur

### Mouvement et lumière

Les chiffres des anneaux et de la ligne courent de l'ancienne valeur à la nouvelle, et les arcs des anneaux se remplissent à leur suite ; la première interrogation les fait partir de zéro. Tant qu'un chiffre court, il est agrandi et brille en vert, et une fois arrêté, il reprend sa taille et sa couleur. Les nombres des files dans le menu, sur les cartes et dans le bloc « Requièrent votre attention », les chiffres de la présentation sur le site et les pourcentages d'un sondage courent de la même façon.

La page s'ouvre tout de suite en entier, sans apparition des cartes. La carte sous le curseur s'éclaircit à l'endroit du curseur. Au survol, une bande de lumière court le long du cadre du cockpit, d'une carte de la page d'accueil et d'une fenêtre de section. Un clic sur une carte, un élément du menu, une ligne de « Requièrent votre attention » et un bouton du cockpit se propage en cercle depuis le point du clic ; les formulaires et les listes des sections n'en produisent pas.

Les **fenêtres** se mettent en place l'une après l'autre quand elles arrivent à l'écran, et les chiffres qu'elles contiennent courent depuis zéro. Une tuile avec des chiffres s'éclaircit à l'endroit du curseur. Un graphique se dessine une seule fois ; à la mise à jour des données, les lignes se décalent seulement.

La ligne **Mouvement** de la fenêtre « Options » (partie 3) désactive tout cela.

### Noms des fenêtres des formulaires

Un formulaire de paramètres court se trouve dans une fenêtre avec un titre. La fenêtre unique de l'onglet « Configuration » s'appelle **Général**. Sous un onglet qui a son propre nom (« Accès », « OAuth » dans « Sécurité »), la fenêtre porte le nom de l'onglet. Un formulaire de plusieurs groupes (« Utilisateurs », « Gestionnaire de fichiers ») place chaque groupe dans sa propre fenêtre. Un formulaire long est divisé en fenêtres selon le sens. Ainsi sont divisés « Configuration », « Transport » dans « Courrier », les paramètres de « Sécurité », de « Forum » et de « Plan du site », l'utilisateur dans « Utilisateurs ». Le formulaire d'un groupe se répartit sur trois fenêtres, et dans « Éditeur de langues » chaque constante a sa propre fenêtre. Le bouton d'enregistrement se trouve sous les fenêtres. Le formulaire d'une entrée se trouve dans une fenêtre qui porte son nom au singulier — « Bloc », « Catégorie », « Tâche », « Sondage ». Lors d'une modification, l'en-tête montre après le titre le nom de l'entrée elle-même, et lors d'un ajout, l'en-tête ne l'a pas. Le formulaire d'une seule action (« Maintenance » dans « Base de données », « Réinitialisation » dans « Utilisateurs », « Import » dans « Contenus ») prend le nom de son onglet. Un formulaire qui a ses propres onglets (« Catégories », un type dans « Contenus ») a sous chaque onglet sa propre fenêtre à son nom. Un formulaire fait d'un seul éditeur — le code d'un bloc, un fichier du plan du site, une requête à la base, l'aide d'une section — se trouve sans fenêtre, car l'éditeur a son propre cadre. Une partie de page qui a sa propre action (« Envoyer une archive » dans « Mises à jour », la fiche de travail d'une demande dans « Contenus ») est aussi une fenêtre, et son bouton se trouve à l'intérieur. Un tableau ne se place pas dans une fenêtre : au-dessus de lui reste un titre.
