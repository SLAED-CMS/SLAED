# Courrier

La section **« Courrier »** gère tout le courrier sortant du site. Elle réunit les envois groupés aux utilisateurs (nouvelles du projet, mises à jour, promotions), la file d'attente commune des e-mails, les adresses non distribuables et le transport par lequel partent les e-mails. La section est réservée à l'administrateur avec un accès complet.

L'envoi est entièrement asynchrone. Le site **n'envoie pas d'e-mails pendant une requête** : chaque e-mail est placé dans la file d'attente, et c'est la tâche **`maildrain`** qui se charge de la livraison. Un serveur de messagerie indisponible ne bloque donc pas la page. L'envoi groupé n'envoie pas non plus les e-mails lui-même : il **décrit l'audience par un critère** et place les e-mails par lots dans la même file d'attente. Un grand envoi groupé ne retarde donc aucune requête au site et survit au redémarrage du serveur — il reprend simplement là où il s'était arrêté.

> [!IMPORTANT]
> Si la tâche `maildrain` est désactivée, les e-mails s'accumulent dans la file d'attente et ne partent nulle part. La section en avertit directement dans l'onglet « File d'attente ».
>
> Les e-mails d'un envoi groupé sont créés par une seconde tâche, `newsletter`. Tant qu'elle est désactivée, un envoi groupé lancé reste à l'état « Préparation ». L'onglet « Accueil » en avertit.

---

## 1. Accueil (liste des envois groupés)

L'historique des envois groupés créés :

* **№** — le numéro de l'envoi groupé.
* **Titre** — l'objet de l'e-mail. L'icône « i » devant lui ouvre une info-bulle de trois lignes. **Date** — la dernière fois que l'envoi groupé a été enregistré ou lancé. **Temps écoulé** — le temps entre le lancement et la fin. La colonne **Raison de l'arrêt** est remplie pour un envoi groupé arrêté. Un arrêt manuel y inscrit « Envoi arrêté manuellement ». Les raisons d'un arrêt automatique sont détaillées dans le tableau sous la liste des états.
* **Destinataires** — le critère qui sélectionne les destinataires (voir plus bas). C'est le critère qui est conservé, et non une liste d'adresses : la portée est donc calculée au moment de l'envoi. Les mots « Liste d'adresses de la version précédente » figurent auprès d'un envoi groupé qui conserve une liste d'adresses au lieu d'un critère. Il ne peut pas être lancé, le panneau d'administration répond « Erreur ». Ouvrez cet envoi groupé et choisissez l'audience vous-même. Le formulaire ne connaît pas le choix précédent et met dans la liste la première ligne, « Tous les utilisateurs », c'est-à-dire y compris les désabonnés. Enregistrez ensuite.
* **Préparés** — deux nombres séparés par une barre oblique. Le premier indique combien d'e-mails sont déjà créés, le second combien de destinataires le lancement a comptés. Une adresse qui n'a pas passé la vérification ne devient pas un e-mail, le premier nombre est donc parfois inférieur au second.
* **Envoyés / Échecs** — combien d'e-mails le transport a acceptés et combien ont été refusés. Dans la colonne « Échecs », le taux d'échecs parmi les e-mails traités figure entre parenthèses. Un e-mail que le serveur du destinataire a renvoyé par un rapport de non-remise après l'avoir accepté passe de « Envoyés » à « Échecs », et dans l'onglet « File d'attente » il devient refusé avec le code du rapport.
* **Statut** — l'état de l'envoi groupé sous forme d'icône, avec le mot dans l'info-bulle : coche verte — terminé, horloge — l'envoi groupé est en cours ou attend une décision, cercle gris barré — brouillon ou arrêté. Les états :

| Statut | Signification |
|---|---|
| **Brouillon** | enregistré, pas lancé |
| **Préparation** | l'audience est transformée en e-mails |
| **Lot d'essai** | un petit lot d'essai part, les autres e-mails sont retenus |
| **En attente de décision** | le lot d'essai est envoyé, les autres e-mails sont retenus jusqu'à l'action « Envoyer le reste de l'audience » |
| **En cours d'envoi** | la livraison est en cours |
| **Terminé** | tous les e-mails sont traités |
| **Arrêté** | interrompu par l'opérateur ou arrêté de lui-même quand le taux d'échecs a atteint le seuil, que le serveur de messagerie a refusé l'adresse de l'expéditeur ou que l'audience a cessé d'exister |

Un arrêt automatique indique l'une de trois raisons :

| Texte | Signification |
|---|---|
| « Le taux d'échecs définitifs a dépassé la limite configurée » | le taux d'échecs a atteint le seuil de l'onglet « Configuration » |
| « Le serveur de messagerie a refusé l'adresse de l'expéditeur » | le serveur de messagerie a refusé l'adresse de l'expéditeur |
| « L'audience de l'envoi n'existe plus » | l'audience n'existe plus, par exemple le groupe a été supprimé |

* **Options** — l'éventail des actions de la ligne, propre à chaque état :
  * **Édition complète** — pour un brouillon, ainsi que pour un envoi groupé terminé ou arrêté dont il ne reste aucun e-mail dans la file d'attente.
  * **Lancer** — pour un brouillon. La confirmation indique l'audience et le nombre de destinataires.
  * **Relancer** — pour un envoi groupé terminé ou arrêté dont la file d'attente est vide. Le même texte repart vers toute l'audience, et les compteurs repartent de zéro. La confirmation est la même.
  * **Arrêter l'envoi** — pour un envoi groupé aux états « Préparation », « Lot d'essai », « En attente de décision » et « En cours d'envoi ». L'action retient tout ce qui n'est pas envoyé, et l'envoi groupé devient arrêté.
  * **Envoyer le reste de l'audience** — pour un envoi groupé en attente de décision ou arrêté. L'action libère tous les e-mails non envoyés, y compris le reste du lot d'essai, et l'envoi groupé passe à « En cours d'envoi ». Quand il n'y a aucun e-mail non envoyé, il devient aussitôt terminé. Les deux actions demandent une confirmation.
  * **Copier dans un nouvel envoi** — pour tout envoi groupé, sauf un brouillon. L'action ouvre le formulaire avec son texte, et l'enregistrement crée un nouveau brouillon.
  * Suppression — quand la file d'attente ne contient aucun e-mail de cet envoi groupé.

  Un envoi groupé arrêté ne peut être ni modifié, ni relancé, ni supprimé tant que ses e-mails retenus sont dans la file d'attente. Il y a deux voies. « Envoyer le reste de l'audience » les libère pour la livraison. Pour ne pas les envoyer, supprimez ces e-mails dans l'onglet « File d'attente ». Pour cela, choisissez le module `newsletter` et le statut « En file », sélectionnez les e-mails qui portent le titre de cet envoi groupé et supprimez-les.

**Filtre.** Au-dessus du tableau se trouve la barre de filtre : **Statut** — l'un des sept états de l'envoi groupé — et la recherche par **titre**. Les résultats sont mis en évidence, et la touche « / » place le curseur dans le champ de recherche ; les actions sur les lignes sélectionnées suivent le même critère. Quand rien ne correspond au critère, la liste affiche « Aucun résultat » et propose le bouton « Réinitialiser le filtre » ; quand il n'y a aucun envoi groupé, elle affiche « Aucune information » avec le bouton « Ajouter ».

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Seul un envoi groupé dont il ne reste aucun e-mail dans la file d'attente a une case à cocher, et seul un tel envoi groupé peut être supprimé. Il n'y a qu'une action — **Supprimer**. Les e-mails de l'onglet de la file d'attente se sélectionnent et se suppriment de la même façon.

> [!NOTE]
> Enregistrer un envoi groupé terminé après l'avoir modifié **ne crée pas** de nouvelle ligne : la même entrée retourne aux brouillons, ses compteurs sont remis à zéro, et le lancement l'envoie de nouveau à toute l'audience. Le formulaire en avertit. Pour conserver les résultats de l'envoi précédent, utilisez l'action « Copier dans un nouvel envoi ».

---

## 2. Ajouter (création / modification)

* **Titre** — l'objet de l'e-mail, jusqu'à 50 caractères.
* **Texte** — le corps de l'e-mail dans l'éditeur visuel ; le champ est vide au départ. À l'envoi, le texte prend place dans le modèle principal de courrier de l'onglet « Transport », à la place de la balise `[text]`, comme le texte de tout autre e-mail du site. Il est donc inutile d'écrire une salutation et une signature. Au-dessus du formulaire, l'envoi groupé enregistré s'affiche tel que le destinataire le recevra, avec la salutation et la signature du modèle.
* **Destinataires** — le critère de l'audience. Dans chaque ligne de la liste, le nom est suivi du nombre d'utilisateurs qui répondent au critère en ce moment. Dans un nouvel envoi groupé, les abonnés sont choisis. Un compte sans adresse n'entre pas dans l'audience. Les critères :
  * `Tous les utilisateurs` — un envoi forcé à tous les comptes, **y compris les désabonnés**. Choisissez-le uniquement pour les e-mails que chacun doit recevoir.
  * `Seulement les utilisateurs abonnés` — ceux qui ont coché dans leur profil la réception des nouvelles.
  * `Utilisateurs venus durant les derniers jours` — seuls les abonnés entrent dans l'audience. Le nombre de jours est fixé par le champ **« Fenêtre d'activité, jours »**, qui apparaît sous la liste avec ce choix. Dans un nouvel envoi groupé, il vaut 365, la valeur minimale est 1. Ce critère n'est volontairement **pas** choisi par défaut, car seul le propriétaire du site sait si les comptes endormis sont un poids mort ou ses clients.
  * `Groupe` et `Groupe spécial` avec le nom du groupe — là aussi seulement les abonnés. Un groupe spécial comprend ses membres. Un groupe ordinaire comprend tous ceux qui ont au moins autant de points qu'il en exige.

  Si cette audience a déjà reçu un envoi groupé, son résultat figure entre parenthèses : « échecs au dernier envoi 53.1% ». Le nombre n'est pas recalculé après un nettoyage des adresses et se met à jour après le prochain envoi groupé à la même audience.

Le bouton **« Enregistrer »** enregistre l'envoi groupé comme brouillon : rien n'est envoyé, et le brouillon peut être modifié autant qu'il le faut. **« Lancer »** le met en route : ce bouton, à côté de « Enregistrer », enregistre le formulaire et lance aussitôt l'envoi ; la même action se trouve dans l'éventail de la ligne de l'onglet « Accueil ». Tous deux demandent une confirmation ; le nombre de destinataires est recalculé au moment du lancement.

Le formulaire n'enregistre pas l'envoi groupé et affiche la raison au-dessus des champs quand le titre ou le texte est vide, que le texte ne tient pas dans l'entrée ou qu'aucune audience n'est choisie. La réponse « Aucune audience choisie, ou elle n'existe plus » apparaît aussi quand le groupe de l'envoi groupé a été supprimé.

Le formulaire ne modifie pas un envoi groupé en cours. Il ne modifie pas non plus un envoi groupé terminé ou arrêté tant que ses e-mails sont dans la file d'attente. Le formulaire avertit : « Un envoi démarré ne se modifie pas. Enregistrer crée un nouvel envoi avec ce texte. » L'enregistrement crée alors un nouveau brouillon.

> [!NOTE]
> Dans chaque e-mail d'un envoi groupé, le site ajoute de lui-même le lien **« Se désabonner de la lettre d'information »**, propre à l'adresse du destinataire. Il ajoute aussi les en-têtes de désabonnement en un clic (`List-Unsubscribe`), grâce auxquels Gmail, Mail.ru et Yandex affichent leur propre bouton de désabonnement. Le lien ouvre une page du site avec une question et le bouton « Se désabonner de la lettre d'information », et c'est le clic sur ce bouton qui désabonne. Le désabonnement décoche dans le profil la case « Recevoir la lettre d'information par e-mail ? » de tous les comptes qui ont cette adresse. L'utilisateur peut la cocher de nouveau dans les paramètres de son profil. Le paramètre **« Ajouter le lien de désabonnement »** de l'onglet « Configuration » désactive le lien et les en-têtes.

---

## 3. File d'attente

La file d'attente commune des e-mails du site — non seulement des envois groupés, mais aussi de tous les e-mails système.

Les nouveaux e-mails sont en haut. La ligne commence par les colonnes **№**, **Module**, **E-Mail**, **Titre**, **Essais** et **Date**. « Module » indique le type d'e-mail. Un e-mail d'envoi groupé est marqué `newsletter`, un e-mail de test `test`, les autres types appartiennent aux e-mails système du site. « Essais » compte les tentatives d'envoi, « Date » indique quand l'e-mail est entré dans la file d'attente.

En fin de ligne figurent **Erreur**, **Statut** et **Options**. **Erreur** — une croix rouge si la dernière tentative s'est terminée par une erreur. L'info-bulle affiche l'étape, le code et le texte de l'erreur. Sans erreur, c'est un cercle gris barré. **Statut** s'affiche sous forme d'icône. Coche verte — accepté par le transport. Horloge — en file d'attente ou retenu. Croix rouge — refusé. Les deux colonnes se trient, et leur en-tête montre des icônes au lieu de mots.

En haut se trouvent quatre tuiles. Ce sont **En file**, **Retenu**, **Accepté par le transport** et **Refusé**. « Retenu » compte les e-mails des envois groupés qui ne sont pas encore libérés, parce que l'envoi groupé est en préparation, attend une décision ou est arrêté.

Au-dessus de la liste se trouve un filtre de deux champs. **Module** choisit le type d'e-mail. **Statut** choisit l'un des états « En file », « Accepté par le transport » et « Refusé ». Le filtre montre les e-mails retenus sous « En file ». L'éventail d'un e-mail refusé contient l'action **« Renvoyer »**. Elle remet l'e-mail dans la file d'attente, et le compte des tentatives repart de zéro. Un e-mail refusé qui contient un mot de passe (types `account` et `admins`) garde son texte autant de jours que l'indique le champ « Conserver les messages livrés, jours ». Plus tard, il ne peut plus être renvoyé : le panneau d'administration répond « Les modifications ont été enregistrées avec succès. », et l'e-mail reste refusé.

**Ce que devient un e-mail.** Après une erreur temporaire, l'e-mail reste dans la file d'attente et repart pour une nouvelle tentative. Il devient refusé quand le serveur de messagerie a refusé définitivement ou que les tentatives du champ « Tentatives de livraison » sont épuisées. Avec l'envoi par `PHP mail()` et `Sendmail`, toute erreur est considérée comme temporaire, et l'e-mail ne devient refusé qu'après toutes les tentatives. Un e-mail refusé reste dans la liste jusqu'à ce qu'il soit supprimé ou renvoyé. Si le serveur SMTP a refusé la connexion ou l'authentification, le passage s'arrête et les e-mails attendent dans la file d'attente. Cette erreur est affichée par la tâche `maildrain` dans la section « Planificateur ».

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». Il n'y a qu'une action — **Supprimer**. Les e-mails quittent la file d'attente au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification les fait revenir.

**Toutes les pages.** Quand toute la page est sélectionnée et qu'il y a plus d'une page, le tableau propose au-dessus **« Sélectionner les N »**, c'est-à-dire toutes les lignes du filtre en cours. L'action choisie part alors vers le serveur au bout des mêmes 10 secondes, par lots de 100 lignes. Une ligne au-dessus du tableau affiche « X traités sur N ». Le bouton « Pause » arrête et reprend le travail, et « Effacer la sélection » ramène la sélection à la page. Les lignes apparues après l'affichage de la liste ne sont pas touchées. Fermer l'onglet du navigateur arrête le travail, et ce qui a déjà été traité le reste.

C'est ici aussi qu'apparaissent les avertissements : la tâche `maildrain` est désactivée, ou la file d'attente n'a pas été traitée depuis longtemps.

> [!TIP]
> L'adresse que les destinataires voient dans le champ « De », le transport et tous les paramètres SMTP se définissent dans l'onglet **« Transport »**.

---

## 4. Rejets

Les adresses auxquelles les e-mails ne sont pas livrés : le serveur de messagerie du destinataire a refusé définitivement (la boîte n'existe pas, le domaine n'accepte pas de courrier). Un échec est compté dans deux cas :

* le serveur a répondu par un refus pendant l'envoi même par SMTP ;
* le serveur a accepté l'e-mail, puis a envoyé un **rapport de non-remise** à l'adresse de retour.

Le tableau affiche l'adresse, la raison en mots, le nombre d'échecs, la date et le code du dernier échec. La colonne **Utilisateur** nomme le propriétaire de l'adresse et mène à son profil. Pour une adresse qui n'appartient à personne, elle affiche « Aucun ». Le choix « Non distribuable » dans la liste « E-Mail » de la section « Utilisateurs » aide à trouver et à supprimer ces comptes. Le site prend la raison dans les mots de la réponse du serveur et, s'ils ne parlent ni de la boîte ni du domaine, dans le code. D'après le code, c'est « Boîte inexistante » (`5.1.1`), « Le domaine n'accepte pas de courrier » (`5.1.2` et `5.1.10`) et « Boîte désactivée » (`5.2.1`). Le code `5.2.2` donne « Boîte pleine », `5.7.x` donne « Refusé par le serveur », tout autre « Échec permanent ». La réponse de Yandex « No such user! » avec le code `5.7.1` signifie « Boîte inexistante ». La réponse de Mail.ru « user is terminated » avec le code `5.0.0` signifie « Boîte désactivée ». Une réponse qui parle de l'expéditeur, de son IP, de spam, de la fréquence des e-mails ou des règles du serveur signifie « Refusé par le serveur », quel que soit le code. C'est ainsi que Microsoft, avec la mention S3150, refuse l'IP du serveur de messagerie et non la boîte. Le code lui-même, par exemple `dsn 5.1.1` d'un rapport de non-remise, figure dans la colonne **Erreur** sous forme de croix rouge et se voit dans l'info-bulle. Une adresse sans code d'échec reçoit un cercle gris barré. L'icône « i » devant l'adresse ouvre d'un coup tout ce qui concerne la ligne. On y voit la raison, le code, la date exacte, le nombre d'échecs et la **Réponse du serveur** — la ligne par laquelle le serveur de messagerie du destinataire a lui-même expliqué le refus.

Une adresse cesse aussitôt de recevoir les **envois groupés** si l'échec désigne la boîte elle-même : « Boîte inexistante », « Boîte désactivée », « Le domaine n'accepte pas de courrier ». Les autres raisons sont comptées, car un refus dû aux règles du serveur ou une boîte pleine peuvent disparaître d'eux-mêmes. L'adresse est exclue après autant d'échecs que l'indique le champ **« Échecs avant qu'une adresse quitte les diffusions »**. Les e-mails de service (récupération du mot de passe, notifications) partent toujours vers l'adresse.

L'élément **« Rétablir »** du menu de la ligne (colonne « Options ») retire l'adresse de la liste, et les envois groupés lui parviennent de nouveau. On le fait quand l'utilisateur a signalé que la boîte fonctionne de nouveau. Le prochain échec recommencera le compte à zéro.

Supprimer un compte dans la section « Utilisateurs » ne retire pas son adresse de la liste. Les envois groupés ne prennent les adresses que dans les comptes, une telle ligne n'a donc aucun effet. Pour retirer toutes ces lignes d'un coup, choisissez « Non » dans le filtre **Utilisateur**, cochez la case de l'en-tête, cliquez sur « Sélectionner les N » et appliquez l'action « Rétablir ».

**Filtre.** Au-dessus du tableau se trouvent trois champs de filtre. **Erreur** choisit l'étape à laquelle l'adresse a échoué. L'étape `rcpt` désigne un échec pendant l'envoi, et `dsn` un échec d'après un rapport de non-remise. La liste ne contient que les étapes présentes dans le tableau. **Utilisateur** affiche les adresses avec un compte (« Oui ») ou sans compte (« Non »). **E-Mail** recherche une partie de l'adresse. Les résultats sont mis en évidence, et la touche « / » place le curseur dans le champ de recherche. Le décompte, les pages et les actions sur les lignes sélectionnées suivent le même critère. Quand rien ne correspond au critère, la liste affiche « Aucun résultat » et propose le bouton « Réinitialiser le filtre ».

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Ici, l'action est **« Rétablir »** pour toutes les adresses sélectionnées.

**Toutes les pages.** Quand toute la page est sélectionnée et qu'il y a plus d'une page, le tableau propose au-dessus **« Sélectionner les N »**, c'est-à-dire toutes les lignes du filtre en cours. L'action choisie part alors vers le serveur au bout des mêmes 10 secondes, par lots de 100 lignes. Une ligne au-dessus du tableau affiche « X traités sur N ». Le bouton « Pause » arrête et reprend le travail, et « Effacer la sélection » ramène la sélection à la page. Les lignes apparues après l'affichage de la liste ne sont pas touchées. Fermer l'onglet du navigateur arrête le travail, et ce qui a déjà été traité le reste.

**Comment activer la réception des rapports de non-remise.** L'e-mail est d'abord accepté par votre propre serveur de messagerie : avec `PHP mail()` et `Sendmail`, c'est le serveur de l'hébergeur, avec `SMTP` le serveur indiqué dans les paramètres. Le refus du serveur du destinataire arrive plus tard, dans un e-mail à part. Le site relève lui-même ces e-mails dans une boîte aux lettres — rien n'est à configurer sur le serveur :

1. Créez chez l'hébergeur une boîte aux lettres **distincte** pour les retours, par exemple `bounces@votre-domaine`. Le site supprime tout ce qu'il y lit, la correspondance ordinaire ne doit donc pas y arriver.
2. Dans l'onglet **« Transport »**, indiquez-la dans le champ **« Adresse de retour »** — le site place cette adresse dans l'enveloppe de chaque e-mail, et les rapports de non-remise y arriveront.
3. Au même endroit, remplissez les champs de la boîte : **« Serveur POP3 de la boîte des retours »**, le port, le chiffrement, l'identifiant et le mot de passe. Les données POP3 se trouvent dans le panneau de l'hébergeur ou dans les paramètres du client de messagerie.

Ensuite, chaque passage de la tâche `maildrain` relève jusqu'à 50 e-mails dans la boîte, compte les échecs et supprime ce qu'il a lu. Le résultat du passage et les erreurs de la boîte (par exemple un mot de passe incorrect) se voient dans la section **« Planificateur »**.

> [!NOTE]
> Le site ne croit qu'un rapport sur un e-mail qu'il a lui-même envoyé : l'en-tête `Message-ID` de chaque e-mail porte une signature liée à l'adresse du destinataire. Un faux rapport, un rapport sur l'adresse de quelqu'un d'autre, une erreur temporaire ou une réponse automatique « je suis en vacances » ne changent rien.

---

## 5. Transport

Les paramètres des e-mails sortants de tout le site, un seul formulaire avec le bouton « Enregistrer ». L'adresse de l'expéditeur, l'adresse de réponse et l'adresse de retour sont vérifiées à l'enregistrement. En cas d'erreur dans l'une d'elles, le formulaire répond « Adresse e-mail invalide » et n'enregistre rien. Le champ **« Trouver un paramètre »** dans l'en-tête de l'onglet recherche dans les noms des champs, la touche « / » y place le focus, et Ctrl+K affiche les mêmes paramètres dans le groupe « Paramètres ». Les champs qu'un autre choix du formulaire masque (par exemple les paramètres SMTP avec l'envoi par PHP) ne sont ni recherchés ni vérifiés.

Le formulaire se compose de cinq fenêtres.

**Fenêtre « Message » :**
* **Nom de l'expéditeur** — vide, le nom du site est pris.
* **Adresse de l'expéditeur** — vide, l'adresse e-mail de l'administrateur de la section « Configuration » est prise.
* **Adresse de réponse** — vide, l'expéditeur de chaque e-mail est pris.
* **Modèle principal de courrier** — la mise en forme de l'e-mail.
  * Les parties du modèle séparées par une ligne vide deviennent des paragraphes de l'e-mail, et un saut de ligne à l'intérieur d'une partie reste un saut de ligne.
  * La balise `[text]` est réservée : à sa place viennent le texte du module concerné (lien d'activation, lien de changement de mot de passe, notification) et le texte de l'envoi groupé. Elle ne doit pas être supprimée.

**Fenêtre « Transport » :**
* **Transport** — le mode d'envoi : `PHP mail()` (la messagerie intégrée de PHP), `Sendmail` ou `SMTP`. Les autres champs de ce groupe apparaissent selon le choix.
* **Serveur SMTP**, **Port SMTP**, **Chiffrement**, **Authentification**, **Utilisateur**, **Mot de passe**, **Délai de connexion, secondes** — les champs de l'envoi par `SMTP`.
  * **Chiffrement** — « Aucun », `STARTTLS` ou `SSL/TLS`. Si le serveur n'a pas l'extension openssl, le champ porte l'avertissement « L'extension openssl est absente, les connexions chiffrées ne sont pas disponibles. » Le champ « Chiffrement POP3 » reçoit le même avertissement.
  * **Authentification** — « Oui » ou « Non ». Avec « Oui », le serveur reçoit le nom du champ « Utilisateur » et le mot de passe.
  * Le champ du mot de passe peut rester vide — le mot de passe actuel est conservé.
* **Chemin de Sendmail** — seulement le chemin du programme, sans arguments. Le champ est visible avec l'envoi par `Sendmail`. Si l'hébergeur a désactivé `proc_open`, le champ porte l'avertissement « proc_open est désactivé sur cet hébergement, Sendmail n'est pas disponible. »
* **Message de test** — un champ d'adresse et le bouton **« Envoyer »**. Le bouton envoie un e-mail de vérification par le transport enregistré, mais n'enregistre pas le formulaire lui-même : enregistrez donc d'abord les paramètres. Une adresse vide signifie que l'e-mail part vers l'administrateur. Avec l'e-mail de test, le même passage envoie aussi les e-mails qui attendent dans la file d'attente. Les réponses du panneau d'administration :
  * « Le transport a accepté le message de test. » — l'envoi a réussi.
  * « Le message est en file d'attente, mais ce passage n'a rien envoyé — vérifiez la limite d'envoi. » L'e-mail partira avec le prochain passage de livraison.
  * « Erreur » et la raison après le deux-points — le transport a refusé.

**Fenêtre « Boîte des retours » :**
* **Adresse de retour** — l'adresse de l'enveloppe (Return-Path) à laquelle les serveurs de messagerie envoient les rapports de non-remise. Vide, l'adresse de l'expéditeur est prise.
* **Serveur POP3 de la boîte des retours**, **Port POP3**, **Chiffrement POP3**, **Identifiant de la boîte des retours** et **Mot de passe de la boîte des retours** — l'accès à la boîte indiquée dans le champ « Adresse de retour ». Chaque passage de livraison (la tâche `maildrain`) y relève jusqu'à 50 e-mails, compte les échecs des rapports de non-remise et supprime ce qu'il a lu. Serveur vide, la boîte n'est pas lue.
  * La boîte doit être **distincte** : tout ce qui est lu est supprimé, pas seulement les rapports.
  * Le champ du mot de passe peut rester vide — le mot de passe actuel est conservé.

**Fenêtre « File d'attente » :**
* **Messages par passage** — la taille du lot que le passage de livraison prend dans la file d'attente en une fois. Le passage ne s'arrête pas après un lot. Il prend les suivants tant que la file d'attente contient des e-mails, que la limite de la minute n'est pas épuisée et que le temps du passage n'est pas écoulé. Le nombre d'e-mails qui partent en un passage est limité par le champ suivant, pas par celui-ci.
* **Messages par minute, 0 supprime la limite** — la limite de débit. Quand la limite de la minute est épuisée, le passage se termine, et les autres e-mails attendent le suivant.
* **Tentatives de livraison** et **Délai avant nouvelle tentative, secondes** — combien de fois et à quel intervalle essayer d'envoyer un e-mail avant de le considérer comme refusé. Après chaque échec, le délai double, sans dépasser une journée.
* **Conserver les messages livrés, jours** et **Conserver les envois en masse livrés, jours** — combien de temps garder ce qui est déjà envoyé avant de le retirer de la file d'attente. Pour les envois groupés, le délai est distinct et en général plus court, car leur volume est sans commune mesure. Les e-mails refusés ne sont pas supprimés à l'échéance.

**Fenêtre « Vérification des adresses » :**
* **Vérifier les adresses avant un envoi** — la syntaxe, les échecs passés et l'existence du domaine. Une vérification indisponible est sautée, et l'e-mail part quand même.
* **Conserver le verdict du domaine, secondes** — combien de temps garder en mémoire la réponse sur le domaine, pour ne pas interroger le DNS pour chaque e-mail.

---

## 6. Configuration

La politique d'un envoi groupé sûr. Toutes les valeurs, sauf le dernier interrupteur, sont des nombres.

* **Taille du lot d'essai** — combien d'e-mails envoyer en premier pour évaluer le résultat avant le départ de tout le tirage. `0` désactive le lot d'essai. Le lot d'essai reçoit d'abord une adresse de chaque domaine de messagerie, le reste est complété au hasard. Une fois le lot d'essai envoyé, l'envoi groupé passe à « En attente de décision ». Les autres e-mails ne partent qu'après l'action « Envoyer le reste de l'audience » de l'onglet « Accueil ».
* **Audience minimale pour un lot d'essai** — une audience plus petite que cette taille est envoyée en entier, sans lot d'essai : sur un petit échantillon, l'essai ne montre rien.
* **Fenêtre d'évaluation des échecs, messages** — le taux d'échecs est calculé sur les derniers résultats et n'est évalué qu'une fois ce nombre de résultats accumulé.
* **Taux d'échecs définitifs qui arrête un envoi, pour cent** — quand ce taux est atteint, l'envoi groupé s'arrête de lui-même et passe à « Arrêté ». Le taux ne compte que les échecs que le serveur de messagerie a donnés pendant l'envoi même, ce qui n'arrive qu'avec le transport `SMTP`. Avec l'envoi par `PHP mail()` et `Sendmail`, les échecs arrivent plus tard par des rapports de non-remise et n'entrent pas dans le taux : l'envoi groupé ne s'arrêtera donc pas de lui-même. Surveillez la colonne « Échecs » et arrêtez-le à la main. Les e-mails non envoyés restent retenus. L'action « Envoyer le reste de l'audience » les libère.
* **Échecs avant qu'une adresse quitte les diffusions** — après ce nombre d'échecs définitifs, l'adresse cesse de recevoir les **envois groupés**. Un échec qui désigne la boîte elle-même (elle n'existe pas, elle est désactivée, le domaine n'accepte pas de courrier) exclut l'adresse aussitôt, sans compte. Les e-mails transactionnels (récupération du mot de passe, notifications) sont toujours envoyés à une telle adresse.
* **Ajouter le lien de désabonnement** — « Oui » : chaque e-mail d'un envoi groupé porte le lien personnel « Se désabonner de la lettre d'information » et les en-têtes de désabonnement en un clic. « Non » : l'e-mail part sans le lien et sans ces en-têtes. On le désactive quand l'adresse du site d'où part l'envoi groupé est inaccessible aux destinataires et que le lien ne s'ouvrirait pas chez eux.

> [!CAUTION]
> Un zéro dans la fenêtre d'évaluation ou dans le seuil des échecs rend la politique absurde, c'est pourquoi les champs sont vérifiés à l'enregistrement. La fenêtre ne peut pas être nulle, et un seuil d'exclusion à zéro désactiverait l'adresse dès le premier échec.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut, indiquée dans la dernière colonne.

| Champ | De | À | Par défaut |
| --- | --- | --- | --- |
| Taille du lot d'essai | 0 | 1000000 | 100 |
| Audience minimale pour un lot d'essai | 0 | 10000000 | 500 |
| Fenêtre d'évaluation des échecs, messages | 1 | 1000000 | 100 |
| Taux d'échecs définitifs qui arrête un envoi, pour cent | 1 | 100 | 10 |
| Échecs avant qu'une adresse quitte les diffusions | 1 | 100 | 2 |
| Port SMTP | 1 | 65535 | 587 |
| Délai de connexion, secondes | 1 | 600 | 10 |
| Port POP3 | 1 | 65535 | 995 |
| Messages par passage | 1 | 10000 | 25 |
| Messages par minute, 0 supprime la limite | 0 | 100000 | 60 |
| Tentatives de livraison | 1 | 100 | 5 |
| Délai avant nouvelle tentative, secondes | 1 | 86400 | 300 |
| Conserver les messages livrés, jours | 1 | 3650 | 30 |
| Conserver les envois en masse livrés, jours | 1 | 3650 | 3 |
| Conserver le verdict du domaine, secondes | 60 | 31536000 | 604800 |
