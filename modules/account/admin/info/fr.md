# Utilisateurs

Dans la section **« Utilisateurs »**, l'administrateur gère les comptes des membres du site et paramètre l'inscription, les avatars et la connexion via Google et Microsoft.

---

## 1. Gestion des utilisateurs (Accueil)

L'onglet d'accueil contient la liste de tous les membres inscrits.

### Tableau des membres

* **Colonnes** — « № », « Pseudo », « Adresse IP », « E-Mail », « Inscription » et « Options ».
* **Info-bulles** — l'icône `(i)` devant le pseudo ouvre une info-bulle. Elle contient « Hachage du navigateur », « Dernière visite », « Groupe spécial », « Site », « Sexe » et « Points » du membre.
* **Recherche rapide** — la recherche porte sur un seul champ, et « Pseudo » est choisi d'abord. La liste « Recherche » propose aussi « № », « E-Mail », « Adresse IP », « Lien » et « Points ». Choisissez le champ et saisissez la valeur. « Lien » cherche dans l'adresse du site indiquée dans le profil. « Points » affiche ceux qui ont au moins le nombre de points saisi. Les autres champs trouvent l'entrée par une partie de la valeur.
* **Options** — la colonne « Options » déploie les actions de la ligne. « Édition complète » ouvre le formulaire du membre, que la touche E ouvre aussi sur la ligne sous le curseur. « Liaisons OAuth » affiche les services externes liés au membre. « Bloquer l'adresse IP » existe quand l'adresse du membre est connue. « Suppression d'un objet » supprime le compte.
* **Groupe spécial** — le pseudo d'un membre d'un groupe spécial porte une pastille violette avec le nom du groupe. Le pseudo s'affiche en entier, et un nom de groupe long est coupé par des points de suspension. Le nom complet apparaît dans l'info-bulle de la pastille. Dans la vue « Complet » et dans les cartes, la pastille passe en entier sous le pseudo. La liste **« Groupe spécial »** du filtre n'affiche que les membres de ce groupe. Le choix s'applique aussitôt et se combine avec la recherche.
* **E-mail, visite, contribution et points** — quatre autres listes du filtre restreignent la sélection et se combinent avec la recherche et le groupe spécial. **E-Mail** « Non distribuable » garde ceux dont l'adresse figure dans la section « Courrier », onglet « Rejets ». **Dernière visite** avec le choix « Il y a plus d'un an », « Il y a plus de 5 ans » ou « Il y a plus de 10 ans » compte à partir de la dernière visite. Pour qui ne s'est jamais connecté, le compte part de la date d'inscription. « Jamais » garde ceux qui ne se sont jamais connectés. **Contribution** compte ensemble les commentaires, les messages du forum et les contenus du membre ; ses valeurs sont « Aucun », « Jusqu'à 5 » et « Jusqu'à 20 ». La liste **Points** a les valeurs « Jusqu'à 100 », « Jusqu'à 500 » et « Jusqu'à 1000 ». Le choix s'applique aussitôt.
* **Blocage d'une adresse** — la colonne « Adresse IP » contient l'adresse depuis laquelle le membre s'est connecté la dernière fois. L'action « Bloquer l'adresse IP » ouvre la section « Sécurité » avec cette adresse dans le formulaire de blocage. L'adresse est bloquée après l'enregistrement de ce formulaire.

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part au serveur au bout de 10 secondes, et d'ici là le bouton « Annuler » de la notification l'annule. L'onglet « Nouvelles » et la liste des liaisons OAuth fonctionnent de la même façon. Il n'y a qu'une action — **Supprimer**, et pour chaque entrée sélectionnée elle fait la même chose que la suppression depuis le menu de la ligne.

**Toutes les pages.** Quand toute la page est sélectionnée et qu'il y a plus d'une page, au-dessus du tableau s'affiche **« Sélectionner les N »**, c'est-à-dire toutes les lignes de la recherche en cours. L'action choisie part alors au serveur au bout des mêmes 10 secondes, par lots de 100 lignes. Une ligne au-dessus du tableau affiche « X traités sur N ». Le bouton « Pause » interrompt et reprend le traitement, et « Effacer la sélection » ramène la sélection à la page. Les lignes apparues après l'affichage de la liste ne sont pas touchées. Fermer l'onglet arrête le traitement, et ce qui a déjà été traité le reste.

**Ce que la suppression efface.** Le compte, ses favoris, ses liaisons OAuth, l'adresse du profil et l'avatar téléversé. Les commentaires restent sur le site sans le nom de l'auteur. Les messages privés disparaissent des dossiers du membre supprimé, mais restent chez l'interlocuteur. Les sujets et les messages du forum et les contenus du membre restent sur le site. La suppression ne s'annule pas. Après elle, le panneau d'administration répond « L'objet a été supprimé avec succès. »

**Comptes abandonnés.** Choisissez « Non distribuable » dans la liste « E-Mail », « Il y a plus de 5 ans » dans la liste « Dernière visite » et « Aucun » dans la liste « Contribution ». Sélectionnez ensuite les lignes voulues ou toute la sélection par « Sélectionner les N », puis choisissez « Supprimer ».

### Modification du profil

Dans le formulaire « Édition complète », l'administrateur modifie n'importe quelle donnée du membre. L'adresse du profil est construite à partir du pseudo, par exemple `/users/eduard`, c'est pourquoi un nouveau pseudo déplace aussi l'adresse. L'ancienne adresse répond pour toujours par une redirection 301 vers la nouvelle et ne revient pas au prochain titulaire de ce pseudo.
> [!IMPORTANT]
> La case **« Envoyer une notification à l'E-Mail de l'utilisateur ? »** ouvre le champ « Texte du message » avec un e-mail prêt à l'envoi. L'e-mail ne part qu'avec un nouveau mot de passe. Lors d'une modification sans nouveau mot de passe, l'e-mail ne part pas, car il n'y a rien à mettre dans `[pass]`. Dans le texte, `[login]` est remplacé par le pseudo et `[pass]` par le nouveau mot de passe. Après l'envoi, le panneau d'administration répond « Le message a été envoyé à l'adresse E-Mail de l'utilisateur ! »

---

## 2. Ajout d'un nouvel utilisateur

Dans l'onglet **« Ajouter »**, l'administrateur inscrit lui-même un membre. Le formulaire se compose de cinq fenêtres — **Utilisateur**, **Profil**, **Paramètres**, **Points et avertissements** et **Notification**. Lors d'une modification, l'en-tête de la fenêtre « Utilisateur » affiche le pseudo. « Pseudo », « E-Mail », « Mot de passe » et « Répéter le mot de passe » sont obligatoires. Le mot de passe est vérifié comme lors de l'inscription sur le site. Les deux champs doivent être remplis, identiques et au moins aussi longs que le nombre du paramètre « Longueur minimale du mot de passe » de cette section. Lors d'une modification, des champs de mot de passe vides conservent l'ancien mot de passe.

Les fenêtres contiennent les champs suivants.

* **Utilisateur** — « Pseudo » jusqu'à 25 caractères, « E-Mail », « Mot de passe » et « Répéter le mot de passe » jusqu'à 25 caractères, « Titre », « Groupe spécial » et la date « Inscription ». Un groupe spécial se crée d'abord dans la section « Groupes ».
* **Profil** — « Adresse du site », « Profession », « Localisation », « Intérêts », « Date de naissance », « Sexe », les champs supplémentaires du profil et « Signature ». Le champ « Image actuelle » avec le nom du fichier de l'avatar n'existe que pour un membre qui a un avatar. Effacez le nom et enregistrez le formulaire pour retirer l'avatar.
* **Paramètres** — « Autoriser les autres utilisateurs à voir mon E-Mail ? », « Recevoir la lettre d'information par e-mail ? », « Thème », « Langue » et le menu personnel. Le champ « Langue » n'existe que sur un site multilingue.
* **Points et avertissements** — le solde « Points », cinq champs « Avertissement » et l'interrupteur « Faire vérifier les messages de l'utilisateur par un modérateur ? » Un avertissement est un court texte destiné au membre, par exemple « Flood dans le sujet sur la météo ». Le site affiche les avertissements en liste dans le profil du membre et dans l'info-bulle à côté de son nom. Un champ vide n'est pas enregistré. Le signe `|` et les balises HTML sont retirés du texte.
* **Notification** — la case « Envoyer une notification à l'E-Mail de l'utilisateur ? » et le texte de l'e-mail.

Quatre d'entre eux en détail.

* **Menu personnel** — l'interrupteur « Activer le menu personnel ? » active le menu personnel du membre. Ses liens s'écrivent en Markdown dans le champ « Menu personnel ». Le menu s'affiche pour le membre dans un bloc latéral sur toutes les pages du site. L'interrupteur prend effet à la prochaine connexion du membre au site.
* **Système de points (Points)** — le solde est affiché en lecture seule. On le modifie avec le champ « Modification du solde, avec signe ». Le motif s'écrit obligatoirement à côté, dans le champ « Motif de la modification ». Le champ accepte un nombre entier de -1000000 à 1000000, sauf zéro, par exemple `50` ou `-20`. La correction est inscrite dans le journal des points avec le nom de l'administrateur. Les deux champs n'existent que lors de la modification d'un membre. On ne met pas de signe plus devant le nombre. Le motif s'écrit en texte simple de 255 caractères au plus, sans balisage. On ne peut pas retirer plus que le solde disponible. Les règles d'attribution et le journal sont décrits dans l'aide de la section « Groupes ».
* **Modération des messages** — l'interrupteur « Faire vérifier les messages de l'utilisateur par un modérateur ? » Avec « Oui », chaque publication du membre, par exemple un commentaire ou un sujet du forum, n'apparaît sur le site qu'après vérification par un modérateur.
* **Thèmes** — le champ « Thème » existe quand « Autoriser le changement de thème ? » est activé dans « Configuration » et que le site a accepté plus d'un thème. On y choisit le thème personnel du membre.

**Refus du formulaire.** Le formulaire revient avec les données saisies et un message. Les champs du mot de passe sont alors vides, et le mot de passe se saisit de nouveau.

* « Veuillez remplir tous les champs obligatoires ! » — le pseudo ou l'E-Mail n'est pas rempli.
* « L'adresse E-Mail est invalide ! Veuillez utiliser le format standard (email@domain.com) » — l'adresse contient une erreur ou dépasse 255 caractères.
* « L'utilisateur existe déjà ! » et « Cette adresse E-Mail est déjà enregistrée ! » — le pseudo ou l'adresse est déjà pris par un membre ou par une demande de l'onglet « Nouvelles ».
* « Le pseudo contient des caractères non autorisés ! » — le pseudo contient un signe interdit.
* « Vous n'avez pas saisi ou répété le mot de passe ! », « Les mots de passe saisis ne correspondent pas ! » et « Nombre minimal de caractères du mot de passe » avec un nombre — le mot de passe n'a pas passé la vérification.
* « La modification du solde doit être un nombre entier de -1000000 à 1000000 différent de zéro, avec un motif. » — le nombre est incorrect ou le motif est vide.
* « Cette correction du solde a déjà été enregistrée. Vérifiez le solde ; renvoyer le formulaire enregistre une nouvelle correction. » — le même formulaire a été envoyé une seconde fois.
* « Le solde n'a pas été modifié : le système de points a refusé la correction. » — les autres champs du formulaire sont enregistrés, mais le solde n'a pas changé.

---

## 3. Nouvelles

L'onglet réunit les demandes d'inscription qui ne sont pas encore activées. Une demande apparaît après le formulaire d'inscription du site et attend que le visiteur ouvre le lien de l'e-mail ou clique sur le bouton d'activation. Tant qu'il n'y a aucune demande, l'onglet répond « Tout est vérifié : la file est vide. »

La liste a les colonnes « № », « Pseudo », « E-Mail », « Code », « Inscription » et « Options ». La recherche porte sur le champ « Pseudo » ou « E-Mail ». L'administrateur peut :
* **Activer** — ouvre la page d'activation du site, et la demande devient un compte.
* **Suppression d'un objet** dans le menu de la ligne et **Supprimer** pour les lignes sélectionnées — retirent la demande, par exemple une inscription de spam. Le panneau d'administration répond « L'objet a été supprimé avec succès. »

> [!IMPORTANT]
> Une demande est valable 24 heures. Le site supprime les demandes de plus de 24 heures lors de la prochaine activation d'une demande quelconque, et elles ne peuvent plus être activées. Jusqu'à leur suppression, le pseudo et l'E-Mail de la demande sont pris, et une nouvelle inscription avec eux est refusée. Pour les libérer tout de suite, supprimez la demande.

---

## 4. Configuration du module

L'onglet définit les règles des avatars, de l'inscription, de la connexion et des profils. Il contient deux fenêtres — « Avatar » et « Inscription, connexion et profil », avec un seul bouton « Enregistrer » pour les deux.

### Bloc « Avatar »

* **Autoriser le téléversement des avatars sur le serveur ?** — permet au membre de téléverser sa propre image. Avec « Non », il reste au membre la galerie des avatars tout prêts, et le modérateur de la section téléverse une image même avec « Non ».
* **Dossier des avatars sous `uploads/`** — le dossier des avatars téléversés, `avatars` à l'installation. Les fichiers de ce dossier sont accessibles par une adresse directe. C'est le nom d'un seul dossier fait de lettres latines, de chiffres, de `_` et de `-`. Un nom avec d'autres signes n'est pas enregistré, et l'ancien dossier reste.
* **Formats d'image autorisés** — les extensions séparées par des virgules, sans espaces, par exemple `jpg,jpeg,gif,png`. À l'enregistrement, tout ce qui n'est pas lettre latine, chiffre ou virgule est retiré de la liste. Une liste vide devient `gif,jpg,jpeg,png`.
* **Taille d'un fichier** — la limite de poids d'un fichier envoyé, en mégaoctets. Une valeur décimale s'écrit avec un point, par exemple `0.5`. Le poids est vérifié avant la réduction de l'image, c'est pourquoi une limite de 5 Mo laisse passer une photo de téléphone ordinaire, et un fichier plus lourd est refusé pour son poids.
* **Largeur et hauteur maximales de l'image** — les limites de l'avatar en pixels. Une image plus grande est réduite à ces limites au téléversement, en gardant ses proportions. Une animation plus grande que les limites est refusée. Les détails se trouvent dans l'aide de la section « Gestionnaire de fichiers », partie « Image plus grande que les limites ».
* **Quota du répertoire** — la limite du total des fichiers du dossier des avatars, en mégaoctets. Un téléversement qui ferait dépasser le quota au dossier est refusé avec le message « Quota du répertoire » et sa taille. L'espace occupé s'affiche dans la fenêtre des fichiers de l'avatar du profil.

**L'ancien avatar est supprimé du disque.** Cela se produit quand le membre téléverse un nouvel avatar, en choisit un tout prêt dans la galerie ou quand le compte est supprimé. Les avatars tout prêts du thème ne sont jamais supprimés. Restent aussi le fichier utilisé par un autre membre et une image à l'ancien nom qui n'a pas été donné par le site.

### Bloc « Inscription, connexion et profil »

* **Longueur minimale du mot de passe** — de 3 à 10 caractères. Un mot de passe plus court est refusé avec ce nombre à l'inscription et lors d'un changement. Un mot de passe que le système attribue lui-même compte au moins 12 caractères.
* **Type d'accueil des invités** — « Formulaire de connexion » place dans l'en-tête du site les champs du pseudo et du mot de passe. « Lien vers la connexion et l'inscription » n'y laisse que le lien « Connexion ou inscription ».
* **Inscription sans confirmation par E-Mail ?** — avec « Oui », le site affiche juste après le formulaire d'inscription le pseudo, le mot de passe et le bouton « Activation de compte ». Avec « Non », le visiteur reçoit un e-mail avec un lien d'activation valable 24 heures. Si le visiteur n'a pas saisi de mot de passe, le site en attribue un lui-même.
* **Identifier l'utilisateur par sa dernière adresse IP ?** — avec « Oui », la connexion ne vaut que depuis l'adresse avec laquelle le membre s'est connecté. Depuis une autre adresse, le site ne le reconnaît pas tant qu'il ne se reconnecte pas. Les membres dont l'adresse change (réseau mobile) devront se connecter souvent.
* **Activer l'inscription de nouveaux utilisateurs ?** — avec « Non », la page d'inscription répond « L'inscription de nouveaux utilisateurs est désactivée ! » Aucun nouveau compte n'est créé non plus via Google ou Microsoft, mais la liaison d'un service externe à un compte existant fonctionne. Même avec « Non », l'administrateur ajoute des membres dans l'onglet « Ajouter ».
* **Autoriser le changement de thème ?** — avec « Oui », les paramètres du profil proposent le choix d'un thème parmi ceux que le système a acceptés.
* **Activer l'affichage du profil uniquement pour les utilisateurs inscrits ?** — avec « Oui », un invité n'ouvre pas les profils et ne voit pas les liens vers eux. Les profils sont ouverts aux membres et aux modérateurs de la section.
* **Confirmation des règles à l'inscription ?** — avec « Oui », le formulaire d'inscription affiche le texte du champ « Règles d'inscription » et la case « J'accepte les règles d'utilisation ». Sans la case cochée, le site répond « Vous devez accepter les règles et les conditions d'utilisation ! »
* **Noms interdits et Adresses E-Mail interdites** — les valeurs s'écrivent séparées par des virgules. À l'enregistrement, les espaces sont retirés et les lettres passent en minuscules. Une inscription avec un tel pseudo ou une telle adresse est refusée avec « Ce nom est interdit ! » ou « Cette adresse E-Mail est interdite ! » Le pseudo et l'adresse sont comparés en entier, c'est pourquoi on ne peut pas interdire ainsi un domaine de messagerie entier.

Le bouton « Enregistrer » répond « Les modifications ont été enregistrées avec succès. » Les refus à l'enregistrement :

* **« Le champ « … » accepte un nombre de … à …. »** Le nombre est hors limites, voir le tableau à la fin de la page.
* **« Le jeton de sécurité ne correspond pas ! »** Le formulaire est périmé. Rouvrez l'onglet « Configuration » et enregistrez de nouveau.
* **« Une erreur s'est produite lors de l'écriture du fichier ! »** Le fichier `config/users.php` est fermé en écriture.
* **« Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. »** Un enregistrement précédent des paramètres du site s'est interrompu, et le site n'accepte pas de nouveaux enregistrements pour l'instant.

> [!NOTE]
> Ces paramètres n'ont pas de nombre d'entrées par page. Les listes du site prennent le nombre de leur module ou le nombre commun du site, les listes du panneau d'administration prennent le nombre commun du panneau. Les deux nombres se définissent dans « Configuration », fenêtre « Listes et blocs en direct ».

---

## 5. Connexion via Google et Microsoft (OAuth)

Le visiteur se connecte et s'inscrit sur le site d'un seul bouton, avec son compte Google ou Microsoft. Le site ne reçoit pas le mot de passe de la messagerie, car la connexion passe par le protocole OAuth2/OIDC avec PKCE. Les boutons « Se connecter via… » apparaissent d'eux-mêmes dans le formulaire de connexion, dans l'en-tête du site et dans les blocs, dès qu'au moins un fournisseur paramétré est activé.

Seul l'administrateur avec un accès complet paramètre les interrupteurs et les clés des fournisseurs, dans la section « Sécurité », onglet « OAuth ». C'est là aussi qu'est décrite la façon d'obtenir les clés.

### Ce que voit le visiteur

* **Première connexion** — après la confirmation chez le fournisseur, le visiteur choisit de **lier** la connexion à son compte existant ou de **créer un nouveau** compte. Pour la liaison, il saisit une seule fois l'identifiant et le mot de passe du site. Pour un nouveau compte, le nom est proposé automatiquement et peut être modifié. Un nouveau compte n'est créé que si l'inscription est activée. Les noms et adresses interdits de « Configuration » s'appliquent ici aussi.
* **Connexions suivantes** — un seul bouton, et le visiteur est aussitôt dans son compte.
* **Compte sans mot de passe** — un compte créé via un service externe n'a pas de mot de passe. Le membre peut en définir un par « Récupération de mot de passe », le lien arrivera pour cela par e-mail. L'E-Mail n'est enregistré que si le fournisseur a confirmé son authenticité.
* **Gestion des liaisons** — dans les paramètres du profil, onglet « Services externes ». On y voit quels services sont liés, on peut en lier d'autres ou en délier. Le système ne permet pas de délier le dernier moyen de connexion restant.

### Outils de l'administrateur

* **Liste des liaisons** — dans la liste des utilisateurs, chaque ligne a l'action « Liaisons OAuth » (icône de clé). Elle affiche les liaisons de l'utilisateur. Une liaison se retire par « Suppression d'un objet » dans le menu de la ligne ou par l'action « Supprimer » pour les lignes sélectionnées — n'importe laquelle, y compris le dernier moyen de connexion. Un tel compte ne pourra pas se connecter tant que le membre n'aura pas défini un mot de passe par « Récupération de mot de passe » ou que l'administrateur ne l'aura pas défini dans le formulaire « Édition complète ».
* **Colonnes et recherche de la liste des liaisons** — les colonnes « № » du membre, « Pseudo », « Fournisseur », « ID » dans le service externe et « E-Mail ». Viennent ensuite « Inscription » avec la date de la liaison et « Dernière visite » avec la date de la dernière connexion via le service. Le pseudo mène au formulaire du membre. La recherche porte sur le champ « № », « Pseudo », « E-Mail » ou « Fournisseur ». La liste n'a pas d'onglet, elle ne s'ouvre que depuis le menu de la ligne.
* **Suppression d'un utilisateur** — ses liaisons sont supprimées automatiquement.
* **Journal** — tous les événements (connexion, création, liaison, déliaison, erreurs) s'écrivent dans `storage/logs/oauth.log`.

---

## 6. Réinitialisation

L'onglet remet à zéro les points, les avertissements et les signatures de **tous** les membres à la fois. La fenêtre « Réinitialisation » contient trois interrupteurs — « Points », « Signature » et « Avertissements ». Chacun s'ouvre sur « Non », et le bouton « Enregistrer » ne réinitialise que ce qui est réglé sur « Oui ». Après la réinitialisation, le panneau d'administration ramène à l'onglet d'accueil avec la réponse « Les modifications ont été enregistrées avec succès. »

Les points sont retirés par des corrections qui sont inscrites dans le journal des points. Sur un grand site, la remise à zéro des points se fait par parties. Si le panneau d'administration répond « La réinitialisation n'est pas terminée. Envoyez à nouveau le formulaire pour continuer. », choisissez de nouveau « Oui » pour les points et enregistrez. Ce qui a déjà été retiré ne l'est pas une seconde fois. Les signatures et les avertissements choisis dans le même envoi ne sont réinitialisés qu'une fois la remise à zéro des points terminée.

> [!CAUTION]
> La réinitialisation ne s'annule pas. Le site ne rétablira pas de lui-même les points, les avertissements et les signatures remis à zéro.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut. Ce sont 5 Mo pour la taille d'un fichier, 512 Mo pour le quota et 256 pixels pour la largeur et la hauteur. Une taille en Mo accepte une décimale jusqu'aux centièmes.

| Champ | De | À |
| --- | --- | --- |
| Taille d'un fichier, Mo | 0,01 | 1000000 |
| Largeur maximale de l'image, en pixels | 1 | 10000 |
| Hauteur maximale de l'image, en pixels | 1 | 10000 |
| Quota du répertoire, Mo | 0,01 | 1000000 |
