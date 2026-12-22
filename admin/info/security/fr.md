# Sécurité

La section **« Sécurité »** regroupe le blocage des visiteurs, la protection de l'accès au panneau d'administration, les clés de connexion via des services externes et les paramètres de protection contre les attaques et le spam. La section est réservée à l'administrateur avec un accès complet. Elle comporte cinq onglets : « Blocage », « Accès », « OAuth », « Configuration » et « Aide ». Les journaux sont regroupés dans la section « Journaux », et les paramètres des sauvegardes et de la vérification des fichiers se trouvent dans les formulaires des tâches `dbbackup` et `filescan` de la section « Planificateur ».

---

## 1. Blocage

C'est le premier onglet de la section. Au-dessus du tableau figure le résultat de l'autovérification (partie 5). Le blocage ferme tout le site au visiteur. Au lieu de la page, il voit le texte « L'accès au site vous est interdit ! » Au premier refus, la durée restante et la raison figurent à côté. Ensuite, le navigateur est marqué par le cookie de blocage (point 4), et le site ne répond plus que par ce texte. L'onglet se divise en deux listes, « Adresses IP » et « Utilisateurs ». Sous chaque tableau se trouve un formulaire avec le bouton « Ajouter ».

1. **Adresses IP :**
   * Vous pouvez bloquer une adresse IP précise (par exemple `203.0.113.0`).
   * Vous pouvez bloquer des plages entières et des fournisseurs d'accès à l'aide de la **notation CIDR** (par exemple `203.0.113.0/24`).
   * **Plusieurs adresses à la fois.** Dans le champ « Plage IP (CIDR) », vous pouvez énumérer des adresses et des sous-réseaux séparés par une virgule, un espace ou un saut de ligne. Chacun devient une entrée distincte avec le même hachage, la même durée et la même raison. Une adresse répétée n'est enregistrée qu'une fois.
   * **Hachage du navigateur** — restreint le blocage à un seul navigateur. Une entrée avec un hachage ne s'applique que si l'adresse et le hachage correspondent tous les deux, et les autres visiteurs de cette adresse passent. Le hachage est l'empreinte de la chaîne User-Agent du navigateur, le journal des attaques l'enregistre. Un champ vide bloque l'adresse entière.
   * **Raison du blocage** — facultative. Un champ vide reçoit le texte « L'accès au site vous est interdit ! »
   * **Votre propre adresse.** Une adresse ou une plage qui couvre l'adresse depuis laquelle vous travaillez en ce moment dans le panneau d'administration n'est pas enregistrée. Si la liste en contient une, le formulaire n'enregistre pas la liste entière. Il répond « Le blocage n'a pas été enregistré » et nomme votre adresse. Ainsi, vous ne pouvez pas vous fermer le site à vous-même. La vérification porte sur IPv4 et IPv6, sur une adresse comme sur une plage.
   * **Adresse vide ou mal écrite.** Le formulaire répond « Erreur » et n'enregistre rien, même si les autres adresses de la liste sont correctes.
   * Une entrée avec la raison « Tentative de piratage » a été ajoutée par le blocage automatique (partie 4).
2. **Utilisateurs :**
   * Le blocage de membres précis par leur pseudo (identifiant). Le champ « Pseudo » propose les utilisateurs du site après quelques caractères saisis. Le formulaire ne vérifie pas si cet utilisateur existe.
   * Le blocage s'applique tant que le visiteur est connecté au site sous ce pseudo.
   * Le formulaire exige que la raison du blocage soit remplie.
   * La case à cocher « Envoyer une notification à l'E-Mail de l'utilisateur ? » ouvre le champ « Texte du message ». Dans le texte fonctionnent les marqueurs `[time]` (le temps restant jusqu'à la fin du blocage) et `[info]` (la raison). L'e-mail part à l'adresse du profil de l'utilisateur, et le formulaire répond « Le message a été envoyé à l'adresse E-Mail de l'utilisateur ! »
3. **Durée du blocage** — le champ « Durée, en jours », le même pour une adresse et pour un utilisateur. Le formulaire propose 30 jours, et 0 donne aussi 30 jours. Le champ ne peut pas rester vide. À l'expiration de la durée, l'entrée cesse de s'appliquer. Elle quitte la liste des adresses lors du prochain ajout d'une adresse, manuel ou automatique. Une entrée d'utilisateur expirée reste dans la liste jusqu'à ce qu'on la supprime. La colonne « Date » des deux tableaux indique quand le blocage prend fin.
4. **Marque dans le navigateur.** Le site place dans le navigateur du visiteur bloqué un cookie valable pendant toute la durée du blocage. Tant qu'il est valide, le site refuse ce navigateur depuis n'importe quelle adresse et sous n'importe quel pseudo. Supprimer l'entrée de la liste ne retire pas ce cookie. Le visiteur reste bloqué jusqu'à l'expiration de la durée ou jusqu'à ce qu'il efface ses cookies. Le nom du cookie se définit dans l'onglet « Configuration ». Pour lever le blocage tout de suite, supprimez l'entrée et modifiez dans cet onglet le champ « Nom de cookie pour les visiteurs bloqués ». Les anciennes marques cesseront d'agir chez tous les visiteurs bloqués, et les entrées des listes resteront en vigueur.

**Suppression d'une entrée.** Dans la colonne « Options », le menu de la ligne contient l'élément « Suppression d'un objet ».

**Lignes sélectionnées.** La case à cocher en fin de ligne ou la touche X sur la ligne sous le curseur (J et K déplacent le curseur) sélectionne la ligne, la case de l'en-tête sélectionne toute la page. Sous le tableau figurent « Sélectionnés : N », le choix de l'action et « OK ». L'action part vers le serveur au bout de 10 secondes ; d'ici là, le bouton « Annuler » de la notification permet de l'annuler. Ainsi, les entrées des deux listes de blocage se retirent d'un coup. Il n'y a qu'une action — **Supprimer**.

---

## 2. Accès (authentification HTTP)

> [!CAUTION]
> Les paramètres de cet onglet ferment le panneau d'administration aux inconnus. Une erreur dans ces paramètres peut aussi vous le fermer à vous-même : vérifiez donc chaque valeur avant d'enregistrer.

* **Plages d'adresses IP administrateur autorisées (CIDR)** — les adresses et les sous-réseaux depuis lesquels le panneau d'administration s'ouvre, par exemple `198.51.100.7` ou `203.0.113.0/24`. Les entrées sont séparées par une virgule, un espace ou un saut de ligne. Depuis toute autre adresse, le panneau d'administration ne s'ouvre pas et répond « L'accès à cette section depuis votre adresse IP est interdit ! » Si une seule entrée n'est ni une adresse ni une plage, le formulaire répond « Erreur » et n'enregistre aucun champ. Le formulaire n'enregistre pas non plus une liste qui ne contient pas votre propre adresse, et il nomme cette adresse. Ainsi, vous ne pouvez pas vous fermer le panneau d'administration à vous-même. Si les adresses des proxys changent dans le même formulaire, le formulaire vérifie l'adresse que le panneau d'administration verra après l'enregistrement. Un champ vide lève la restriction.
* **Adresses des proxys de confiance (CIDR)** — nécessaires seulement pour un site placé derrière un proxy inverse ou un CDN, les détails sont dans la partie 4. Les adresses sont séparées par une virgule, un espace ou un saut de ligne. Une entrée incorrecte rejette tout le formulaire, comme dans le champ ci-dessus.
* **Identifiant supplémentaire de l'administrateur** et **Mot de passe supplémentaire de l'administrateur** — une seconde serrure devant le panneau d'administration. Quand les deux valeurs sont définies, le navigateur affiche, avant le formulaire de connexion, sa propre fenêtre pour l'identifiant et le mot de passe. Le formulaire de connexion de SLAED ne s'ouvre qu'après une réponse correcte. Si les données sont incorrectes, le navigateur les redemande, et si l'on renonce à la saisie, le site répond « Informations de connexion incorrectes ! Essayez encore... »

**Quand l'identifiant et le mot de passe sont définis,** les deux champs disparaissent du formulaire, et au-dessus de celui-ci figure le message « L'identifiant et le mot de passe supplémentaires ont été configurés avec succès ». Le site les conserve sous une forme irréversible, il ne peut donc pas les afficher de nouveau. Pour les changer ou les désactiver, ouvrez le fichier `config/security.php` et écrivez `'login' => ''` et `'password' => ''`. Supprimez ensuite le fichier `config/local.php`. C'est le cache assemblé des paramètres, le site le recrée. Les champs reviennent alors dans le formulaire.

**Si le panneau d'administration s'est fermé pour vous-même** à cause de la plage d'adresses, par exemple après un changement d'adresse chez le fournisseur d'accès, écrivez dans le même fichier `'admin_ip' => ''` et supprimez aussi `config/local.php`.

---

## 3. OAuth

Les interrupteurs et les clés de connexion via Google et Microsoft. Comme toute la section, l'onglet n'est visible que par l'administrateur avec un accès complet, car le Client Secret est un mot de passe. Les valeurs sont stockées dans `config/oauth.php` et n'apparaissent pas dans les journaux. Les liaisons des visiteurs et leur suppression restent dans la section « Utilisateurs ».

### Étape 1. Déterminez l'adresse de retour (Redirect URI)

Lors de la configuration chez le fournisseur, vous aurez besoin de l'adresse exacte à laquelle le service renvoie le visiteur après la connexion :

```
https://votre-site/index.php?name=account&op=oauth
```

Remplacez `votre-site` par le domaine réel. L'adresse doit correspondre **caractère pour caractère** (protocole, domaine, chemin), sinon le fournisseur refuse avec l'erreur `redirect_uri_mismatch`. Elle ne fonctionne qu'en HTTPS. Cette adresse garde volontairement la forme `index.php?…` et non celle d'un chemin lisible : elle est enregistrée chez le fournisseur et ne change pas.

### Étape 2. Obtenez les clés auprès du fournisseur

**Google** (console.cloud.google.com) :
1. Créez un projet (ou ouvrez un projet existant).
2. « APIs & Services » → « OAuth consent screen » — renseignez le nom du site et l'e-mail, choisissez le type « External », publiez.
3. « APIs & Services » → « Credentials » → « Create Credentials » → « OAuth client ID » → type « Web application ».
4. Dans le champ « Authorized redirect URIs », collez l'adresse de l'étape 1 et enregistrez.
5. Copiez le **Client ID** et le **Client Secret** délivrés.

**Microsoft** (entra.microsoft.com ou portal.azure.com) :
1. « App registrations » → « New registration ».
2. Indiquez le nom, et comme type de comptes — « Accounts in any organizational directory and personal Microsoft accounts ».
3. Dans « Redirect URI », choisissez la plateforme « Web » et collez l'adresse de l'étape 1.
4. Après la création, copiez l'**Application (client) ID** — c'est le Client ID.
5. « Certificates & secrets » → « New client secret » → copiez tout de suite la **valeur** du secret (elle est masquée ensuite) — c'est le Client Secret.

### Étape 3. Activez le fournisseur

Dans cet onglet :
1. « Activer l'autorisation OAuth via des services externes ? » → **Oui**.
2. « Activer la connexion via Google ? » (et/ou Microsoft) → **Oui**.
3. Collez le Client ID et le Client Secret dans les champs de votre fournisseur : « Google Client ID » et « Google Client Secret » ou « Microsoft Client ID » et « Microsoft Client Secret ». Le formulaire retire lui-même les espaces des clés.
4. Cliquez sur « Enregistrer ».

Le fournisseur n'est considéré comme prêt qu'à trois conditions : l'interrupteur général est activé, l'interrupteur du fournisseur est activé, les deux clés sont renseignées. Tant qu'une seule condition n'est pas remplie, le bouton n'apparaît pas sur le site.

### Étape 4. Vérifiez

Déconnectez-vous de votre compte (ou ouvrez le site dans une fenêtre privée) : le formulaire de connexion affiche la ligne « Se connecter via » avec le bouton Google. Cliquez dessus, connectez-vous à votre compte Google et vérifiez que le site propose de créer un compte ou de lier un compte existant.

> [!IMPORTANT]
> Ne publiez pas le Client Secret et ne l'envoyez pas par e-mail. En cas de fuite, créez un nouveau secret dans la console du fournisseur et mettez-le à jour dans cet onglet.

---

## 4. Configuration

Le formulaire se compose de trois fenêtres. La fenêtre **Système** contient les messages d'erreur PHP, le nom du fichier du panneau d'administration, le délai d'inactivité de la session et la régénération de la clé. La fenêtre **Protection contre les attaques** contient les liens en GET et en POST, les e-mails sur les attaques et sur les actions interdites, le blocage des attaquants et les cookies pour les visiteurs bloqués. La troisième fenêtre est **Captcha**. Un seul bouton « Enregistrer » sert aux trois fenêtres.

Ci-dessous, les paramètres sont décrits par fenêtre du formulaire, dans l'ordre où ils figurent à l'écran. La fin indique ce qui fonctionne tout seul, sans paramètres.

### Fenêtre « Système »

* **Messages d'erreur PHP** — « Aucun » masque les erreurs PHP aux visiteurs. « Signaler toutes les erreurs à l'exception des notices » et « Signaler toutes les erreurs » les affichent directement sur la page. Sur un site en production, gardez « Aucun », car le texte d'une erreur révèle les chemins et la structure du site.
* **Nom du fichier du panneau d'administration** — saisissez un nouveau nom sans l'extension `.php`, par exemple `superpanel23`. Sont admis les lettres latines minuscules, les chiffres, `_` et le trait d'union. À l'enregistrement, le site renomme lui-même le fichier `public/admin.php` et ouvre le panneau d'administration à la nouvelle adresse. Cela cache le panneau aux robots scanneurs automatiques. Si le nom ne convient pas ou si un fichier de ce nom existe déjà, le formulaire répond « Le fichier n'a pas été renommé. Utilisez seulement a-z, 0-9, _ et le trait d'union, et un nom qu'aucun autre fichier de la racine ne porte. » et n'enregistre aucun paramètre. Communiquez la nouvelle adresse aux autres administrateurs.
* **Délai d'inactivité de la session administrateur, en minutes** — combien de temps le panneau d'administration attend une action avant de mettre fin à la session (60 par défaut). C'est la plus petite des deux valeurs, ce nombre ou `session.gc_maxlifetime` de PHP, qui s'applique. Le texte d'aide sous le champ indique le délai en vigueur. Toute requête du panneau compte comme une action, sauf les interrogations automatiques : la cloche, le cockpit et la fenêtre « Observation » ne prolongent donc pas la session. Deux minutes avant la fin, le panneau affiche une fenêtre avec un compte à rebours, le bouton « Prolonger la session » et la déconnexion, et à zéro il affiche la connexion. Si le délai est inférieur à quatre minutes, la fenêtre apparaît à sa moitié. Une session expirée prend fin sur n'importe quelle requête, du panneau comme du site.
* **Régénérer la clé secrète du site** — avec « Oui », l'enregistrement du formulaire crée un nouveau secret maître commun du site. Il est stocké dans `config/security.php`. Avec cette clé, le site signe ses formulaires et les défis du captcha, pour les distinguer des faux. Tous les formulaires ouverts et les défis du captcha délivrés cessent d'être acceptés : il faut donc recharger les pages qui contiennent des formulaires.

### Fenêtre « Protection contre les attaques »

* **Signaler les liens en GET dans le journal des attaques ?** et **Signaler les liens en POST dans le journal des attaques ?** — avec « Oui », un lien dans une requête laisse une ligne dans le journal des attaques. Est considérée comme un lien une valeur qui commence par `http:`, `https:`, `ftp:`, `file:`, `data:` ou `//`. La requête passe quand même.
* **Signaler les attaques par E-Mail ?** et **Signaler les actions interdites par E-Mail ?** — l'e-mail part à l'adresse e-mail de l'administrateur du site. La limite est commune aux deux interrupteurs : pas plus d'un e-mail par heure. L'e-mail suivant indique le nombre d'e-mails omis sous la forme `(+N)`.
* **Bloquer les attaquants ?** (blocage automatique) — bloque l'adresse pour un jour après une requête arrêtée. Les entrées expirées sont supprimées, les entrées automatiques ne dépassent pas mille, et les entrées manuelles ne sont pas évincées. Une requête envoyée par une autre page est rejetée, mais ne bloque pas le visiteur. Derrière un proxy inverse, renseignez d'abord les adresses des proxys de confiance. L'entrée apparaît dans la liste « Adresses IP » avec la raison « Tentative de piratage », et le navigateur reçoit le cookie de blocage (partie 1).
* **Nom de cookie pour les visiteurs bloqués** — le nom du cookie par lequel le site marque le navigateur d'un visiteur bloqué. Après un changement de nom, les marques délivrées cessent d'agir, et les entrées des listes restent en vigueur.

### Fenêtre « Captcha »

* **Captcha (ALTCHA)** — une protection contre les robots de spam fondée sur le proof-of-work, qui fonctionne sur le site lui-même, sans services externes, sans CDN et sans Google. Le champ « Fournisseur de captcha » contient une seule valeur, « ALTCHA », et il n'y a rien à y choisir. Avec « Non », l'interrupteur général « Activer le captcha » le désactive partout. Les interrupteurs « Protéger l’inscription », « Protéger les formulaires de contact et de recommandation » et « Protéger les commentaires et formulaires de contenu » l'activent séparément. Dans ces formulaires, seuls les invités passent le captcha, il ne demande rien aux utilisateurs connectés.
* **Captcha à la connexion utilisateur** et **Captcha à la connexion administrateur** — les valeurs « Jamais », « Après des échecs » et « Toujours ». « Après des échecs » signifie trois connexions échouées depuis une même adresse en 15 minutes. Après l'installation, les deux champs valent « Après des échecs ».
* **Avertissement sur le répertoire** — si la fenêtre « Captcha » affiche le message « Le répertoire storage/captcha n’est pas accessible en écriture. ALTCHA ne peut pas générer de secret ni vérifier les solutions. », donnez au dossier `storage/captcha` les droits en écriture.
* **Apparence** — une seule pour tous les formulaires du site et pour la connexion au panneau d'administration. Le captcha **Masqué** (par défaut) ne prend pas de place dans le formulaire. L'invité clique sur le bouton du formulaire, l'indicateur « Vérification… » apparaît à côté le temps de la vérification, et le formulaire s'envoie tout seul. D'habitude cela prend environ une seconde, plus longtemps sur un appareil peu puissant. Le captcha **Visible** affiche dans le formulaire un cadre « Je ne suis pas un robot » avec une case à cocher. Il n'est pas obligatoire de la cocher : la vérification se lance aussi par le bouton du formulaire. Si la vérification échoue, le formulaire revient avec un message, et il suffit de l'envoyer encore une fois.
* **Difficulté et durée de vie du défi** — la difficulté (« Faible », « Normale », « Élevée ») définit le coût de calcul pour le visiteur. La durée de vie limite la validité du défi délivré. Un formulaire ouvert plus longtemps que cette durée n'est pas accepté non plus, et l'invité l'envoie de nouveau. Tant que les champs n'ont pas été modifiés, ils valent « Normale » et 600 secondes. Après 30 vérifications échouées depuis une même adresse, le site rejette ses formulaires avec captcha jusqu'à l'expiration de la durée de vie du défi. Les fichiers techniques du captcha — les compteurs de tentatives et les marques des défis déjà résolus — se trouvent dans le dossier `storage/captcha`.

> [!NOTE]
> **ALTCHA et Content-Security-Policy (CSP).** Le captcha calcule le proof-of-work dans un web worker chargé **depuis votre propre domaine** (`plugins/altcha/altcha-sha.js`), et non depuis une URL `blob:`. Il fonctionne donc même avec une CSP stricte du type `default-src 'self'`, **sans configuration supplémentaire du serveur**. Seulement si votre CSP définit **explicitement** la directive `worker-src`, ajoutez-y `'self'` (sinon le navigateur bloque le worker, et la vérification se termine par l'erreur « Vérification échouée ! »). Dans Nginx, les directives `add_header` ne sont pas héritées. Si la CSP est définie à l'intérieur d'un bloc `location`, modifiez-la à cet endroit précis.

### Ce qui fonctionne sans paramètres

* **Lecture de la requête** — seuls des signes absents des données ordinaires arrêtent une requête. En GET, ce sont la sortie du dossier (`../`), la balise `<script` et les wrappers comme `php://`. Les mots `SELECT` ou `UNION`, un guillemet, des parenthèses et un lien n'arrêtent rien et laissent seulement une ligne dans le journal des attaques : il vaut donc la peine de consulter le journal. La vraie protection contre les injections et la falsification des données agit plus loin. Ce sont les requêtes à la base avec paramètres, les filtres de saisie et les jetons des formulaires. Une requête arrêtée reçoit la page « Tentative de piratage ! » Le site rejette une adresse de page de plus de 2048 caractères avec les mots « Action interdite ! » Les requêtes de l'administrateur avec un accès complet ne sont pas vérifiées.
* **Limite de connexion** — fonctionne toujours et ne dépend pas du captcha. Après 5 tentatives échouées pour un même identifiant, la connexion sous cet identifiant depuis cette adresse est fermée. Après 30 tentatives échouées pour l'ensemble des identifiants, toute connexion depuis cette adresse est fermée. L'interdiction dure 15 minutes à partir de la première tentative échouée, et le formulaire répond « Trop de tentatives échouées. Réessayez dans 15 minutes. »

### Proxys de confiance

Le champ se trouve dans l'onglet « Accès ».

* **Adresses des proxys de confiance** — nécessaires seulement si le site se trouve derrière un proxy inverse ou un CDN. Sans elles, tous les visiteurs apparaissent comme une seule adresse, et la limite commune de connexion et le blocage s'appliquent à tous à la fois. Les adresses se saisissent dans l'onglet des plages autorisées de l'administrateur. L'adresse du visiteur n'est lue dans `X-Forwarded-For` que lorsque la requête vient d'un proxy de la liste, elle ne peut donc pas être falsifiée. Après l'enregistrement, la session du panneau d'administration prend fin : reconnectez-vous. Si les plages autorisées de l'administrateur sont aussi renseignées, vérifiez que votre adresse réelle en fait partie, sinon le panneau d'administration se fermera. Si le serveur web transmet déjà lui-même l'adresse du visiteur, par exemple avec le module `real_ip` de nginx, laissez le champ vide.

---

## 5. Racine du site et configuration du serveur

Le navigateur n'a accès qu'au dossier `public/`. Il contient les points d'entrée `index.php`, `admin.php`, `setup.php`, les fichiers `robots.txt`, `error.html`, le plan du site et les dossiers `templates/` et `plugins/`. Les fichiers et les dossiers dont le nom commence par un point (`.htaccess` et autres) ne sont pas servis au navigateur, sauf `.well-known/`. Tout le reste se trouve en dehors : le code (`core/`, `modules/`, `admin/`), les paramètres `config/`, les journaux et les sauvegardes de la base `storage/` et tous les fichiers téléversés `uploads/`. Les fichiers des dossiers de téléversement ouverts — les avatars, `all/` et `presentation/` — s'ouvrent à l'adresse `/uploads/...` : c'est `index.php` qui les sert. Les fichiers des types de contenu, du forum, des messages privés, du profil et des commentaires des sondages ne partent que par l'adresse vérifiée du texte qui les nomme. L'adresse directe d'un dossier fermé répond 410.

Le mode que l'installateur a détecté est écrit dans `config/global.php` sous la clé `webroot` :

* `public` — la racine du site pointe vers `public/`. C'est le mode recommandé, il est sûr sur n'importe quel serveur.
* `project` — la racine est le projet entier, et le fichier `.htaccess` au niveau du projet redirige chaque requête vers `public/`. Cela ne fonctionne que sur Apache et LiteSpeed avec le module `mod_rewrite` ; sans ce module, le même fichier refuse toutes les requêtes, et le site ne s'ouvre pas du tout. Le même fichier désactive la redirection vers l'adresse avec une barre oblique finale (`DirectorySlash Off`), pour qu'un dossier du projet — par exemple `docs/` — ne masque pas l'adresse homonyme du site `/docs`.

### Apache et LiteSpeed

Il faut `AllowOverride All` et `mod_rewrite` ; les règles se trouvent déjà dans `public/.htaccess` et dans le `.htaccess` du projet. D'habitude, il n'y a rien à configurer chez l'hébergeur.

### Nginx

Nginx ne lit pas `.htaccess` : la racine du site doit donc pointer vers `public/`, et les adresses `/uploads/` doivent aboutir dans `index.php`. Un bloc `server` prêt à l'emploi est livré avec le système — le fichier `nginx.conf.example` dans le dossier du projet. Copiez-le dans la configuration du site et corrigez `server_name`, `root` et `fastcgi_pass`. Il contient déjà la racine sur `public/`, la transmission de `/uploads/` et des adresses absentes à `index.php`, l'interdiction de PHP et du balisage des thèmes. On y trouve aussi l'interdiction des fichiers dont le nom commence par un point et le routage des erreurs vers la page d'erreur personnalisée. La transmission des adresses absentes à `index.php` est obligatoire : c'est sur elle que reposent les adresses lisibles des pages. Le fichier interdit la même chose que `public/.htaccess`.

### Hébergement bon marché

La première option que l'hébergement permet convient :

1. **Le panneau de l'hébergeur permet de définir le répertoire racine du site** (Beget, Timeweb, ISPmanager, Plesk, cPanel pour les domaines supplémentaires et les sous-domaines). Téléversez le projet, par exemple dans `slaed/`, et indiquez `slaed/public` comme racine du site.
2. **La racine du site est imposée** (`public_html`, `www`), **serveur Apache ou LiteSpeed.** Téléversez le projet entier dans la racine : le `.htaccess` du projet redirigera les requêtes vers `public/`, et les adresses comme `/config/db.php` ou `/storage/...` répondront 404.
3. **La racine du site est imposée, mais le dossier au-dessus vous appartient** (le schéma classique de cPanel `/home/<utilisateur>/public_html`). Téléversez le projet dans le dossier au-dessus de la racine, et utilisez le contenu de `public/` comme `public_html` lui-même. Alors `core/`, `config/`, `storage/` et `uploads/` se trouvent à côté de `public_html`, et non dedans. Les points d'entrée trouvent le projet comme le dossier au-dessus du leur, le nom du dossier racine peut donc être quelconque.

> [!WARNING]
> Si le serveur ne lit pas `.htaccess` (Nginx, IIS) et que la racine est le projet entier, les journaux, les sauvegardes de la base et les dossiers de téléversement fermés sont ouverts à tous. Sur un tel serveur, seule la racine sur `public/` est sûre.

### Autovérification

Le système vérifie lui-même que seul `public/` est accessible depuis le réseau. À la racine du projet et dans les dossiers `storage/`, `config/`, `uploads/` et `admin/info/` se trouve un fichier de contrôle `check.txt` au contenu aléatoire. La tâche `selfcheck` du planificateur demande chacun d'eux une fois par heure à l'adresse du site et compare la réponse au fichier. Le code de réponse ne décide de rien — le site peut renvoyer une page d'erreur avec le code 200 —, seul le contenu décide.

* **Fermé** — la réponse ne contient pas la ligne de contrôle.
* **Ouvert** — le serveur a renvoyé le fichier. L'avertissement nomme l'adresse ; faites pointer la racine du site vers `public/` ou vérifiez si une règle distincte du serveur (`alias`, répertoire virtuel) n'ouvre pas le dossier.
* **Inconnu** — le site n'a pas répondu. La cause peut être une adresse incorrecte dans les paramètres, un serveur qui ne peut pas s'ouvrir lui-même ou un pare-feu. Un dossier dans lequel le fichier de contrôle n'a pas pu être écrit compte de la même façon. Un dossier non vérifié n'est jamais considéré comme fermé.

La page d'accueil du panneau d'administration n'affiche un avertissement que s'il y a un problème ou si aucun résultat récent n'existe depuis plus d'un jour (par exemple, le planificateur s'est arrêté). Ici, dans le premier onglet de la section, le résultat « tout est fermé » est aussi visible, avec sa date. Sur la page d'accueil, c'est le signal « Protection des répertoires » avec les mots « répertoire ouvert », « réponse incertaine », « aucune vérification » ou « attend sa première exécution ». La tâche recrée un fichier de contrôle disparu. Un type de contenu désactivé ne s'active que si l'autovérification trouve à ce moment le dossier `uploads/` fermé.

---

## Réponses des formulaires de la section

* « Les modifications ont été enregistrées avec succès. » — le formulaire est écrit.
* « Le jeton de sécurité ne correspond pas ! » — la page est périmée. Rechargez-la et recommencez l'action.
* « Une erreur s'est produite lors de l'écriture du fichier ! » — le site n'a pas pu écrire le fichier des paramètres. Vérifiez les droits en écriture sur le dossier `config/`. Un message au-dessus du formulaire en avertit à l'avance.
* « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » — un enregistrement précédent des paramètres s'est interrompu. Ouvrez la section « Configuration » et suivez le lien « Restaurer la configuration » dans le même avertissement. Restaurez la configuration et recommencez l'action.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il répond « Le champ « … » accepte un nombre de … à …. », et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut : 60 minutes et 600 secondes.

| Champ | De | À |
| --- | --- | --- |
| Délai d'inactivité de la session administrateur, en minutes | 1 | 1440 |
| Durée de vie du défi (secondes) | 60 | 86400 |
