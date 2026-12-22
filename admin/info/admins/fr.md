# Administration

Dans la section **« Administration »**, on crée les comptes de ceux qui se connectent au panneau d'administration. L'administrateur avec un accès complet voit tout le panneau d'administration, les autres n'ont accès qu'aux modules cochés dans leur profil.

Les comptes des administrateurs sont stockés à part de ceux des utilisateurs du site. L'administrateur se connecte au panneau d'administration avec son pseudo et son mot de passe ; il n'a pas besoin pour cela d'un profil d'utilisateur du site. La section est réservée à l'administrateur avec un accès complet. Elle a trois onglets : « Accueil », « Ajouter » et « Aide ».

Ce que fait la section :

* Création, modification et suppression des comptes.
* Paramétrage fin des droits d'accès — d'un seul module à l'accès complet à tout (case « Accès complet »).
* Un système d'envoi automatique des accès (identifiant et mot de passe) à l'adresse e-mail du nouveau membre de l'équipe.
* Un éditeur de contenu personnel et une langue des notifications pour chaque administrateur.

---

## 1. Accueil (Liste des administrateurs)

L'écran de départ affiche un tableau récapitulatif de tous les administrateurs enregistrés dans le système.

* **Colonnes** — « Pseudo », « Titre », « E-Mail », « Langue », « Accès » et « Options ». L'adresse de la colonne « E-Mail » ouvre un e-mail dans le logiciel de messagerie. La colonne « Langue » affiche « Tous » si aucune langue n'est définie pour l'administrateur.
* **Accès** — l'en-tête et les lignes affichent une icône de bouclier, et l'info-bulle donne le mot. Bouclier violet avec l'info-bulle « Accès complet » — administrateur avec un accès complet. Vert avec l'info-bulle « Administrateur » — il a au moins une autorisation. Gris avec l'info-bulle « Aucun » — aucune autorisation.
* **Détails** — l'icône `(i)` à côté du pseudo affiche au survol la date d'inscription et celle de la dernière visite.
* **Options** — le bouton à trois points (info-bulle « Éditeur ») déplie deux actions. « Édition complète » ouvre le formulaire du profil, « Suppression d'un objet » supprime le profil définitivement.
* **Suppression** — le panneau d'administration demande « Supprimer "pseudo" ? » et, après accord, répond « L'objet a été supprimé avec succès. » Votre propre compte ne peut pas être supprimé : le panneau d'administration répond « Il est impossible de supprimer le compte administrateur actuel. » Le dernier administrateur avec un accès complet ne peut pas être supprimé non plus, la réponse est « Il est impossible de supprimer ou de rétrograder le dernier administrateur avec un accès complet ».

---

## 2. Ajout et modification

Le formulaire d'ajout et de modification du profil est divisé en blocs logiques et contient des champs obligatoires comme des champs auxiliaires.

### Coordonnées principales du profil

| Champ | Description |
|---|---|
| **Pseudo** | Le nom unique (identifiant) pour se connecter au panneau d'administration, 25 caractères au plus. Les signes `"`, `'`, `.`, `:`, `;`, `/` et `*` y sont interdits. Lors d'un ajout, le champ suggère les pseudos des utilisateurs du site après quelques caractères saisis. |
| **Titre** | Le rôle, la spécialité ou le poste (par exemple : Rédacteur en chef, Modérateur des commentaires, Spécialiste SEO). 50 caractères au plus. |
| **E-Mail** | L'adresse e-mail personnelle, champ obligatoire. Deux administrateurs avec la même adresse ne sont pas enregistrés. C'est à cette adresse qu'arrivent les notifications et l'e-mail avec les accès. Le panneau d'administration n'a pas de récupération du mot de passe par e-mail : c'est l'administrateur avec un accès complet qui définit un nouveau mot de passe dans ce formulaire. |
| **Lien** | Le site personnel, le blog ou la ressource de travail de l'administrateur. |
| **Mot de passe** et **Répéter le mot de passe** | Défini à la création. Les deux champs doivent correspondre et ne pas être plus courts que la valeur du paramètre « Longueur minimale du mot de passe » de la section « Utilisateurs ». *Lors de la modification du profil, le champ peut rester vide s'il n'est pas nécessaire de changer le mot de passe : l'ancien mot de passe est alors conservé.* |

### Paramètres techniques et système

| Champ | Description |
|---|---|
| **Recevoir des e-mails et des notifications ?** | Avec « Oui », l'administrateur reçoit des e-mails sur les nouveaux contenus et commentaires. L'administrateur avec un accès complet les reçoit pour tous les modules, les autres seulement pour les modules de leurs autorisations. Le module de contact propose ces administrateurs au visiteur comme destinataires de l'e-mail, si c'est activé dans ses paramètres. |
| **Éditeur** | L'éditeur de contenu personnel de cet administrateur (Plain Plus / Markdown / HTML visuel), qui s'ouvre chez lui à la publication de nouvelles, d'articles et d'autres contenus. La configuration principale (section « Configuration ») n'a pas de choix d'éditeur pour l'administrateur : on n'y paramètre que l'éditeur des utilisateurs. Si aucun éditeur n'est choisi, il est fixé automatiquement (par défaut `plain`). L'administrateur peut aussi le changer lui-même à la volée, dans la fenêtre « Options » du panneau d'administration, ligne « Éditeur ». |
| **Langue** | Le champ n'existe que lorsque le multilinguisme est activé sur le site. Il définit la version linguistique du site selon laquelle l'administrateur reçoit les notifications et dans le formulaire de contact de laquelle il est proposé. La langue du panneau d'administration ne se définit pas ici. Chaque administrateur la choisit lui-même dans la fenêtre « Options » du panneau d'administration, ligne « Langue ». |
| **Accès complet** et **Autorisations** | Les droits de l'administrateur, décrits dans la partie 3. |

### Éditeur de contenu : lequel choisir

Chaque administrateur choisit son éditeur individuellement dans le champ **« Éditeur »**. Cinq éditeurs de contenu sont disponibles. Dans la liste du champ, ils portent leur nom complet : « Plain Plus », « TOAST UI Markdown 3 », « CodeMirror 6 », « TinyMCE 8 Community » et « CKEditor 5 ».

| Éditeur | Ce que c'est | Pour qui |
|---|---|---|
| **Plain Plus** | Un simple champ de texte sans surcouche ; le balisage passe par Markdown et les balises spéciales. | Pour ceux qui écrivent vite ou insèrent le balisage à la main. |
| **TOAST UI** | Un éditeur Markdown à deux modes — **Markdown** (source) et **HTML WYSIWYG** (visuel) ; les deux modes enregistrent du Markdown. | Le choix universel : en visuel comme en source. |
| **CodeMirror** | Un éditeur de texte source avec coloration du Markdown, recherche et repliement ; il stocke du Markdown, comme TOAST UI. | Pour ceux qui écrivent le Markdown à la main et veulent voir le balisage. |
| **TinyMCE** | Un éditeur visuel WYSIWYG, il stocke du HTML prêt. | Pour ceux qui sont habitués à l'édition « à la Word ». |
| **CKEditor** | Un éditeur visuel WYSIWYG, il stocke du HTML prêt. | Une alternative à TinyMCE. |

> [!NOTE]
> Plain Plus, TOAST UI et CodeMirror enregistrent le texte tel qu'il a été saisi. Le site transforme le balisage Markdown et les balises spéciales en mise en forme quand il affiche la page. Les signes `<` et `>` d'un tel texte s'affichent comme des signes ordinaires, et non comme du HTML. TinyMCE et CKEditor enregistrent du HTML prêt. La description complète des formats de stockage et de traitement se trouve dans l'aide de la section « Configuration », partie « Éditeurs de contenu ».

**HTML brut dans Plain Plus, TOAST UI et CodeMirror.** Dans ces modes, un HTML quelconque s'insère avec la balise spéciale appariée **usehtml**. La balise ouvrante `[usehtml]` se place devant le fragment, la même balise fermante (avec une barre oblique devant le mot) après lui. Dans TOAST UI, cette balise s'insère avec le bouton « HTML » de la barre d'outils. À côté, le bouton « PHP » insère la balise appariée **usephp** : l'exécution de code PHP à l'affichage. Les deux balises ne sont disponibles que pour l'administrateur avec un accès complet. Chez les autres, elles sont supprimées à l'enregistrement, et les boutons n'apparaissent pas dans la barre d'outils.

**Balisage disponible dans le contenu.** L'ensemble est le même pour tous les éditeurs, car c'est un analyseur unique qui le traite à l'affichage : Markdown (CommonMark avec les extensions GFM) et les balises spéciales de SLAED. Les émojis sont des caractères ordinaires du texte.

* **Pour tous, visiteurs compris** — Markdown, `[hide]`, `[tabs=N]` avec `[tab=…]` et `[attach=…]`
* **Pour l'administrateur avec un accès complet** — en plus `[usehtml]`, `[usephp]` et `[block=ID]`

La balise `[block=ID]` affiche sur le site le bloc activé portant ce numéro dans la section « Blocs et bannières ». Chez les autres auteurs, `[usehtml]`, `[usephp]` et `[block=ID]` sont supprimées à l'enregistrement.

Un sondage se rattache à un contenu par le champ « Sondages » du formulaire d'ajout et s'affiche en bloc au-dessus du texte. L'administrateur avec un accès complet peut placer un sondage à n'importe quel endroit du texte. Pour cela, il insère avec la balise `[block=ID]` le bloc du sondage.

Pour montrer une balise comme exemple au lieu de l'exécuter, entourez-la d'accents graves : le code est analysé avant les balises spéciales.

Le tableau complet avec toutes les formes d'écriture, les paramètres et les limites se trouve dans l'aide de la section « Configuration », partie « Balisage du contenu ».

**Choix automatique et changement.** Si aucun éditeur n'est choisi, `plain` s'applique. On peut changer d'éditeur à tout moment : ici, dans le profil, ou dans la fenêtre « Options » du panneau d'administration, ligne « Éditeur ». Le changement ne concerne que les nouveaux enregistrements, le contenu déjà enregistré n'est pas converti.

### Notification par e-mail

Le panneau d'administration peut envoyer lui-même au nouvel administrateur un e-mail avec son pseudo et son mot de passe.

* **Texte du message** — un texte d'accueil prêt à l'emploi avec les marqueurs `[login]` et `[pass]`. À l'envoi, le pseudo et le mot de passe du formulaire prennent leur place. Le texte se modifie directement dans le formulaire, dans un simple champ de texte ; le balisage de l'e-mail est en Markdown.
* **Quand l'utiliser** — à l'ajout d'un nouveau rédacteur ou modérateur. Créez le profil, saisissez le mot de passe et cochez la case : le panneau d'administration enverra un e-mail avec les données de connexion.
* **Comment l'activer** — la case « Envoyer une notification à l'E-Mail de l'utilisateur ? » affiche le champ « Texte du message ». Après l'enregistrement, le panneau d'administration répond « Le message a été envoyé à l'adresse E-Mail de l'utilisateur ! »
* **Adresse de connexion** — le texte prêt à l'emploi ne contient que le pseudo et le mot de passe. Ajoutez vous-même au texte l'adresse de connexion au panneau d'administration.

> [!WARNING]
> Si l'option « Envoyer une notification à l'E-Mail de l'utilisateur ? » est choisie lors de la **modification** d'un profil existant, l'e-mail ne part qu'avec un nouveau mot de passe. L'ancien mot de passe est stocké dans la base sous forme de hachage irréversible et ne peut pas être placé dans `[pass]`. Sans nouveau mot de passe, l'enregistrement se fait sans e-mail.

### Enregistrement et refus

Le bouton « Enregistrer » écrit le profil, et le panneau d'administration répond « Les modifications ont été enregistrées avec succès. » En cas de refus, le formulaire s'ouvre de nouveau avec la liste des raisons. Lors d'un ajout, la saisie reste dans les champs ; lors d'une modification, les champs reviennent aux valeurs enregistrées.

| Message | Raison |
|---|---|
| « Veuillez remplir tous les champs obligatoires ! » | Le pseudo n'est pas rempli. |
| « Le pseudo contient des caractères non autorisés ! » | Le pseudo contient un caractère non autorisé. Avec un pseudo vide, ce message s'affiche avec le précédent. |
| « L'utilisateur existe déjà ! » | Le pseudo est pris par un autre administrateur. |
| « Cette adresse E-Mail est déjà enregistrée ! » | L'adresse est prise par un autre administrateur. |
| « L'adresse E-Mail est invalide ! » | L'adresse n'a pas la forme `email@domain.com`. |
| « Vous n'avez pas saisi ou répété le mot de passe ! » | Un seul des deux champs du mot de passe est rempli, ou aucun lors d'un ajout. |
| « Les mots de passe saisis ne correspondent pas ! » | Le mot de passe et sa répétition diffèrent. |
| « Nombre minimal de caractères du mot de passe » | Le mot de passe est plus court que le nombre indiqué dans le message. |
| « Il est impossible de retirer l'accès complet du compte administrateur actuel » | Vous avez décoché « Accès complet » dans votre propre profil. |
| « Il est impossible de supprimer ou de rétrograder le dernier administrateur avec un accès complet » | La case « Accès complet » a été décochée chez le seul administrateur avec un accès complet. |
| « Le jeton de sécurité ne correspond pas ! » | La page est périmée. Rechargez-la et recommencez. |
| « Erreur » | La base de données n'a pas accepté l'écriture. Recommencez l'enregistrement. |
| « Aucun résultat » | Le profil est déjà supprimé, par exemple par un autre administrateur. |

---

## 3. Droits d'accès (Permissions)

La liste « Autorisations » du formulaire contient tous les modules du site qui ont leur propre section dans le panneau d'administration. Un nouveau module (par exemple, une boutique) apparaît de lui-même dans la liste, un module supprimé disparaît. L'info-bulle de l'intitulé affiche le nom du module.

Pour donner un accès, cochez simplement les cases à cocher des modules avec lesquels le collaborateur doit travailler. Sur l'accueil du panneau d'administration et dans le menu, il ne voit que ses sections.

Les autorisations de la section « Contenus » se trouvent en fin de liste. La case « Types de Node et leurs réglages » ouvre toute la section avec les types, la case d'un type, seulement les contenus de ce type. Les sections système du panneau d'administration (groupes, administrateurs, sécurité, journaux et autres sections sans module) ne sont ouvertes qu'à l'administrateur avec un accès complet. Aux autres administrateurs, elles répondent par la page « Erreur 404 », et leurs requêtes vers elles n'écrivent rien.

> [!TIP]
> **Suspension temporaire.** On peut retirer pour un temps toutes les sections à un administrateur sans supprimer son profil, par exemple pendant ses congés ou une enquête. Pour cela, ouvrez la modification et décochez tous les modules autorisés ainsi que « Accès complet ». Il pourra se connecter au panneau d'administration, mais n'y verra aucune section. Pour fermer la connexion elle-même, donnez-lui un nouveau mot de passe ou supprimez le profil.

### Option « Accès complet »

Quand cette case est cochée, les cases des modules ne s'appliquent pas. L'administrateur obtient l'accès à toutes les sections du panneau d'administration, y compris les sections système, par exemple « Configuration » et « Base de données ».

---

## 4. Connexion et session

L'administrateur ouvre l'adresse du panneau d'administration, saisit « Pseudo » et « Mot de passe » et clique sur « Se connecter ».

* **Données incorrectes** — le formulaire répond « Informations de connexion incorrectes ! Essayez encore... »
* **Limite de tentatives** — après 5 tentatives échouées sous un même pseudo, la connexion sous ce pseudo depuis cette adresse est fermée. Après 30 tentatives échouées sous des pseudos quelconques, toute connexion depuis cette adresse est fermée. Le formulaire répond « Trop de tentatives échouées. Réessayez dans 15 minutes. » Le délai court à partir de la première tentative échouée. Une connexion réussie remet à zéro le compteur de son pseudo.
* **Captcha** — il apparaît dans le formulaire de connexion selon le paramètre « Captcha à la connexion administrateur » de la section « Sécurité ». Si la vérification échoue, le formulaire répond « La vérification anti-robot a échoué. » et demande de l'envoyer de nouveau.
* **Une seule adresse** — la session est liée à l'adresse depuis laquelle la connexion a eu lieu. Une connexion au même compte depuis une autre adresse termine la session déjà ouverte.
* **Changement de pseudo ou de mot de passe** — après celui-ci, l'administrateur se reconnecte. Cela concerne aussi votre session si vous modifiez votre propre profil.
* **Inactivité** — le panneau d'administration termine une session sans action selon le paramètre « Délai d'inactivité de la session administrateur, en minutes » de la section « Sécurité ».
* **Premier administrateur** — tant que le système n'a aucun administrateur, l'adresse du panneau d'administration affiche le formulaire « Installation d'un système d'administration ». Il crée un administrateur avec un accès complet. Avec « Oui », l'interrupteur « Créer un utilisateur ? » crée sur le site un utilisateur avec le même pseudo et le même mot de passe. Si le site a déjà un utilisateur avec ce pseudo, son compte est supprimé et recréé : l'avatar et les autres données de l'ancien profil ne sont pas conservés. Pour laisser l'utilisateur existant tel quel, choisissez « Non ».

---

## 5. Sécurité des comptes

> [!IMPORTANT]
> **Comptes séparés.** Les administrateurs et les utilisateurs du site sont stockés séparément. Le formulaire de cette section ne crée pas d'utilisateur du site, et l'inscription sur le site ne donne aucun droit dans le panneau d'administration.

> [!CAUTION]
> **Protection de base.** Dans le module **« Sécurité »**, on peut définir « Identifiant supplémentaire de l'administrateur » et « Mot de passe supplémentaire de l'administrateur ». Le panneau d'administration les demande alors par une authentification HTTP avant son propre formulaire de connexion. Communiquez-les à chaque nouvel administrateur, sinon il n'atteindra pas le formulaire de connexion.

> [!CAUTION]
> **Changement d'URL.** Si le fichier de connexion au panneau d'administration a été renommé dans la section « Sécurité » (par exemple, `admin.php` est devenu `my_office.php`), le panneau d'administration n'ouvre plus l'ancienne adresse. L'e-mail avec les accès ne contient pas l'adresse de connexion. Communiquez impérativement la nouvelle adresse à chaque administrateur en personne.
