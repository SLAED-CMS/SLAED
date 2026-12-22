# Configuration

La section **Configuration** conserve les paramètres généraux du site et du panneau d'administration. Tout ce qui est enregistré dans ses onglets est écrit dans le fichier `config/global.php`. La section est réservée à l'administrateur avec un accès complet.

Les paramètres sont répartis en 5 onglets thématiques, et toutes leurs modifications sont enregistrées par le bouton commun « Enregistrer » en bas de chaque onglet. À côté d'eux, dans la même barre, se trouvent « Remplacements » — une page distincte avec son propre fichier `config/replace.php` et son propre formulaire — et « Aide », qui ouvre cette aide. Les paramètres des e-mails sortants se trouvent dans la section **« Courrier »**, dans l'onglet « Transport ».

**Trouver un paramètre.** Le champ de l'en-tête de la section cherche parmi les noms de tous les champs de tous les onglets : la ligne choisie ouvre son onglet et place le curseur dans le champ. La touche « / » place le focus dans la recherche, et Ctrl+K affiche les mêmes paramètres dans le groupe « Paramètres ».

**Vérification avant l'enregistrement.** Un champ est vérifié après la première tentative d'enregistrement et quand on le quitte. Si une valeur est incorrecte, le formulaire n'est pas envoyé : en haut apparaît le récapitulatif « Non enregistré, corrigez : … » avec des liens vers les champs, y compris ceux des onglets masqués. Un onglet qui contient des champs modifiés est marqué d'un point.

**Quitter sans enregistrer.** Si la page contient des modifications, le panneau d'administration demande confirmation avant de suivre un lien ou d'envoyer un autre formulaire ; pour la fermeture et le rechargement de l'onglet, c'est le navigateur qui demande. Un champ remis à sa valeur précédente ne compte pas comme une modification. Tous les formulaires du panneau d'administration se comportent ainsi.

**Réponse après l'enregistrement.** Un enregistrement réussi répond « Les modifications ont été enregistrées avec succès. » et rouvre le même onglet. En cas de refus, rien n'est enregistré. Le formulaire s'ouvre avec les valeurs déjà écrites, il faudra donc ressaisir ce qui a été entré. Les refus possibles sont les suivants :

* « Le jeton de sécurité ne correspond pas ! » — le jeton de sécurité du formulaire ne correspondait pas. Rouvrez la section et recommencez.
* « Vérifiez la valeur du champ « … » » — le nom du site ou le logo du site n'a pas été accepté.
* « Le champ « … » accepte un nombre de … à …. » — le nombre est hors limites. Les limites sont réunies dans le tableau à la fin de l'aide.
* « Modèle SEO invalide » avec une explication — une erreur dans le modèle Open Graph ou Schema.org, les règles des modèles sont décrites dans la partie 2.
* « Une erreur s'est produite lors de l'écriture du fichier ! » — le serveur n'a pas pu écrire `config/global.php`. Vérifiez les droits d'écriture. Si PHP ne peut pas écrire le fichier, la section affiche un avertissement en haut.
* « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » — effectuez d'abord la restauration, elle est décrite plus bas dans la partie « Restauration de la configuration ».

---

## 1. Général

La gestion des informations système de base et du comportement du site. L'onglet se compose de six fenêtres ; le bouton « Enregistrer » placé sous elles écrit tous les onglets du formulaire à la fois.

**Fenêtre « Site »** :
* **Nom du site** — le titre global du projet : obligatoire, 255 caractères au plus, sans caractères de contrôle. Il est enregistré tel qu'il est écrit et vérifié de la même façon que dans le constructeur de site.
* **Adresse du site** — l'URL complète du projet avec le schéma (par exemple `https://slaed.loc`). La barre oblique finale est supprimée à l'enregistrement.
* **Description** — une courte description du site, champ obligatoire. Elle figure dans le titre de la page d'accueil après le nom du site, si elle ne dépasse pas 60 caractères, et dans la description du flux RSS.
* **Date d'ouverture du site** — la date de lancement du projet.
* **E-Mail de l'administrateur** — l'adresse de l'expéditeur (`De`) des e-mails du site. Les notifications du système de sécurité arrivent aussi à cette adresse.
* **Module de la page d'accueil** — les modules affichés sur la page d'accueil du site. Si plusieurs sont cochés, l'un de ceux qui sont ouverts au visiteur est affiché au hasard.
* **Heure système globale** — le fuseau horaire du site. Le site et le panneau d'administration affichent la date et l'heure selon ce fuseau.
* **Fermer le site pour maintenance ?** — avec « Oui », le visiteur voit, à la place de n'importe quelle page du site, le message « Le site est provisoirement indisponible, en cours de maintenance préventive. », et le serveur répond avec le code 503. Un administrateur connecté voit le site comme d'habitude, le panneau d'administration fonctionne.

**Fenêtre « Apparence »** :
* **Thème** — le choix du modèle actuel dans le dossier `public/templates/`.
* **Fichier du logo du site** — la liste des fichiers `.gif`, `.png`, `.jpg`, `.jpeg`, `.svg` et `.webp` du dossier `public/templates/VOTRE_THEME/images/logos/`. La liste affiche les logos du thème actuellement enregistré. Si vous changez de thème, enregistrez-le d'abord, puis choisissez le logo du nouveau thème. La ligne **Logo du site** en dessous affiche le fichier choisi. Le formulaire n'accepte pas un fichier absent du dossier et nomme le champ dans l'avertissement.
* **Installation du logo du panneau d'administration** — la même liste, tirée du dossier `public/templates/admin/images/logos/`, le fichier choisi est affiché par la ligne **Logo du panneau d'administration**. Si le fichier est absent du dossier, c'est le logo standard `slaed-logo-wordmark-gradient-blue.svg` qui est enregistré, au lieu d'un refus.
* **Éditeur utilisateur** — l'éditeur de contenu des visiteurs et des utilisateurs. C'est le seul endroit où on le choisit. L'éditeur de l'administrateur ne se définit pas ici : on le choisit dans le profil de chaque administrateur, dans la section « Administration ». Tous les éditeurs, les formats de stockage et le travail avec le HTML brut sont décrits plus bas, dans la partie « Éditeurs de contenu ».
* **Coloration syntaxique du code** — la façon dont le site affiche les blocs de code dans les textes. « Méthode PHP standard » colore le code avec les outils de PHP. « Méthode PHP standard avec numéros de ligne » fait de même et numérote les lignes. « Bibliothèque Syntax Highlighter » joint au bloc le script de coloration et lui transmet le langage du bloc.

**Fenêtre « Sessions et cookies »** :
* **Nom de cookie pour les utilisateurs** / **Nom de session pour les administrateurs** — les noms internes pour l'authentification. Des noms identiques ne sont pas enregistrés. S'ils coïncident, les préfixes `user-` et `admin-` leur sont ajoutés.
* **Durée de vie du cookie utilisateur, en jours** — la durée de vie du cookie d'authentification et du cookie de la langue choisie.
* **Durée de vie de la session, en minutes** — combien de minutes un visiteur sans nouvelle requête reste dans la liste « En ligne maintenant ». Les entrées plus anciennes sont supprimées. Le champ fonctionne tant que les sessions des visiteurs sont activées.
* **Activer les sessions des visiteurs ?** — active le suivi des visiteurs en ligne et la partie « En ligne maintenant » du bloc « Informations utilisateur » (les compteurs, « En savoir plus » avec la liste des visiteurs, « Mettre à jour »).
* **Afficher les robots des moteurs de recherche dans le bloc des utilisateurs ?** — avec « Oui », les robots occupent une ligne à part dans le compteur de la partie « En ligne maintenant » et figurent dans la liste « En savoir plus ». Avec « Non », la ligne des robots est absente, et les robots eux-mêmes sont comptés comme des invités. Ce qui fait d'un visiteur un robot se définit dans les paramètres de la section « Statistiques ».

**Fenêtre « Listes et blocs en direct »** :
* Les quatre premiers champs de la fenêtre définissent la pagination de tout le système :
  * **Entrées par page du site** (15 par défaut) — la taille de page des listes du site. Ce sont les commentaires, les messages privés, la recherche, le forum, les sondages, les utilisateurs, le journal des connexions et « Mes contenus » dans l'espace personnel, le Changelog. Un module peut définir son propre nombre dans ses paramètres ; un champ vide y reprend celui-ci. Un type de contenu définit lui-même la taille de page, dans son formulaire.
  * **Numéros de page dans la pagination du site** (8 par défaut) — combien de numéros autour de la page actuelle la pagination du site affiche ; la première et la dernière page sont toujours visibles, des points de suspension remplacent l'intervalle. Un module qui dispose de peu de place pour la pagination peut définir son propre nombre, comme les messages privés (5).
  * **Lignes par page du panneau par défaut, tant qu'aucun nombre n'est choisi sur la liste** (50 par défaut) — la taille de page de toutes les listes du panneau d'administration. Ce nombre s'applique tant qu'aucun autre n'est choisi dans le sélecteur de lignes de la pagination. Les modules n'ont pas de nombre propre pour le panneau d'administration.
  * **Numéros de page dans la pagination du panneau** (10 par défaut) — un seul nombre pour toutes les listes du panneau d'administration.
* Les trois champs suivants définissent les intervalles de mise à jour en arrière-plan pour tout ce qui se met à jour seul. Le formulaire n'enregistre pas une valeur hors limites et nomme le champ avec ses limites.
  * **Blocs en direct du site, secondes (5–300, 0 = désactivé)** (10 par défaut) — les blocs « Informations utilisateur » et « Sondage ». Avec `0`, ils ne se mettent pas à jour d'eux-mêmes et n'ont pas de pastille en direct. Le bloc « Informations utilisateur » garde le bouton « Mettre à jour ». La mise à jour en arrière-plan redessine le bloc « Informations utilisateur », si bien que la liste « En savoir plus » dépliée se replie à la mise à jour suivante.
  * **Blocs en direct du panneau, secondes (10–300)** (10 par défaut) — le cockpit de l'accueil du panneau, « Surveillance », le mois en cours de « Statistiques » et la fenêtre « Observation ». L'instantané du serveur est pris au même intervalle, c'est-à-dire pas plus souvent que le panneau d'administration n'interroge le serveur, et pas plus d'une fois toutes les 10 secondes.
  * **Notifications, secondes (30–600)** (60 par défaut) — la cloche et le bloc « Requièrent votre attention » du panneau d'administration, la file d'attente du menu flottant et le compteur des messages privés sur le site.

**Fenêtre « Panneau »** :
* **Notes administrateur** — un bloc-notes pour les administrateurs. Le texte est visible de tous les administrateurs en haut de la page d'accueil du panneau d'administration ; quand le champ est vide, il n'y a pas de note.
* **Lien vers le site de la vérification de l'adresse IP** — l'adresse d'un service de vérification, par exemple `https://whatismyipaddress.com/ip/`. Dans les listes, l'adresse IP devient un lien qui s'ouvre dans un nouvel onglet. Le lien se compose de cette adresse et de l'IP elle-même, l'IP doit donc pouvoir se placer à la fin de l'adresse.
* **Activer l'éditeur des pages d'aide ?** — avec « Oui », l'administrateur avec un accès complet modifie le texte de l'aide directement dans l'onglet « Aide » de la section.

**Fenêtre « Débogage »** :
* **Activation des extensions de débogage** — les cases à cocher choisissent les blocs qu'affiche le panneau de débogage. « Désactiver » le désactive entièrement, quelles que soient les cases cochées à côté. « Performances du système » ajoute le bloc qui porte ce nom et, pour l'administrateur, aussi le bloc « Erreurs et avertissements ». `POST`, `GET`, `COOKIE`, `FILES`, `SESSION` et `SERVER` affichent ces données de la requête, un ensemble vide n'est pas affiché. `MySQL` affiche les requêtes à la base de données.
* **Visibilité des fonctions de débogage** — à qui montrer le panneau de débogage. « Tous les visiteurs » l'ouvre à quiconque visite le site. « Seuls les administrateurs » ne le montre qu'à l'administrateur avec un accès complet, les autres administrateurs ne le voient pas.
* **Afficher la vitesse de génération de la page ?** — une ligne avec le temps de génération et le nombre de requêtes dans le pied de page.
* **Mode développeur ?** — avec « Oui », l'adresse de chaque style et de chaque script reçoit à chaque requête une version recalculée d'après le contenu du fichier, si bien qu'une modification du fichier est visible tout de suite. À la place d'un modèle introuvable ou qui n'a pas pu être compilé, la page affiche un avertissement avec son chemin. Sur un site en production, laissez « Non ».

---

## 2. SEO

Les paramètres d'optimisation pour les moteurs de recherche, répartis en trois fenêtres : « Titres et description », « Redirections » et « Balisage ».

**Fenêtre « Titres et description »** :
* **Caractère séparant les noms et les titres** — le signe placé entre les parties du titre de la page, par exemple `-` ou `|`. Un seul signe est enregistré, le premier saisi.
* **Utiliser des titres longs ?** — avec « Oui », le titre de la page se compose du nom du contenu, de la catégorie, du module et du nom du site, séparés par le caractère choisi. Avec « Non », le titre ne contient que le nom de la page. Le titre de la page d'accueil ne dépend pas de l'interrupteur.
> [!NOTE]
> **Les adresses des pages** n'ont pas besoin d'être configurées. Chaque page a une seule adresse lisible, sans numéro, par exemple `/files/moduli`, `/forum/modul-poiska` ou `/users/eduard`. C'est aussi l'adresse canonique (`rel=canonical`). Les pages d'une liste reçoivent `?page=2`.
>
> * L'adresse d'un contenu est tirée du titre lors de la première publication. Ensuite, seul le champ « Adresse » du formulaire du contenu la change.
> * L'ancienne adresse reste pour toujours attachée à sa page et redirige vers la nouvelle.
> * Toute autre écriture de la même adresse est redirigée par le site vers la bonne, en une seule redirection permanente avec le code **301**. Il s'agit de l'adresse sous forme de requête `index.php?name=…`, des majuscules, de la barre oblique finale, de `/index.php/…` et de `?num=`.
> * L'adresse d'une page supprimée répond avec le code **410**. Un numéro au-delà de la dernière page d'une liste et `?page=` sur une page sans liste répondent avec le code **404**.
> * Les paramètres de suivi publicitaire et des compteurs (`utm_*`, `PHPSESSID`, `fbclid`, `gclid` et semblables) n'entrent pas dans l'adresse canonique. La page de recherche est fermée à l'indexation.
> * Les adresses lisibles ne peuvent pas être désactivées. Les séparateurs sont fixes eux aussi : `/` entre la section et le nom, `-` entre les mots du nom.
>
> **Ce qu'il faut côté serveur.** Le serveur renvoie `index.php` pour chaque adresse à laquelle ne correspond aucun fichier ni dossier. Pour Apache et LiteSpeed, c'est le rôle du fichier `public/.htaccess`, qui a besoin du module `mod_rewrite`. Pour nginx, c'est la règle `try_files` du fichier `nginx.conf.example`. Sans cela, seule la page d'accueil s'ouvre, et toute autre page répond par l'erreur 404 du serveur lui-même.

**Fenêtre « Redirections »** :
* **Toujours utiliser HTTPS (rediriger depuis http) ?** — une redirection 301 de toute requête `http` vers `https`. Elle tient compte de l'en-tête `X-Forwarded-Proto` et ne tourne donc pas en boucle derrière un proxy/répartiteur de charge (SSL terminé à l'extérieur). **N'activez cette option que si HTTPS est configuré sur le serveur.** Sans HTTPS, le site et le panneau d'administration cesseront de s'ouvrir, car chaque requête partira vers `https`. Un proxy qui ne transmet pas l'en-tête `X-Forwarded-Proto` recevra une redirection sans fin.
* **Domaine unique (rediriger www vers le principal) ?** — une redirection 301 de tout autre nom du site vers celui qui est écrit dans le champ **« Adresse du site »** : par exemple `www.site.ru` → `site.ru` ou l'inverse. Elle supprime les doublons www et les miroirs ; le chemin et les paramètres de la requête sont conservés.

> [!NOTE]
> Les deux redirections et l'unification des adresses des pages sont effectuées par le moteur lui-même. Les règles dans `.htaccess` ou dans les paramètres de nginx ne sont pas nécessaires pour elles ; elles fonctionnent donc sur n'importe quel serveur et s'appliquent à tout le site, panneau d'administration compris. Un protocole ou un hôte incorrect et une ancienne adresse de page sont corrigés en une seule redirection. À l'installation, les deux interrupteurs sont **désactivés**.

**Fenêtre « Balisage »** :
* **Activer Open Graph ?** — avec « Oui », chaque page du site reçoit les balises Open Graph pour les cartes dans les réseaux sociaux. L'ensemble standard comprend le nom du site, la langue, le titre, la description, l'image, le type et l'adresse de la page.
* **Modèle Open Graph** — vos propres balises. Une balise qui porte le nom d'une balise standard la remplace, les autres s'ajoutent. Le modèle ne se compose que de balises `<meta>`, et chacune a `property="og:…"` et `content="…"`. Un modèle vide laisse l'ensemble standard.
* **Activer Schema.org ?** — avec « Oui », la page reçoit le balisage Schema.org pour les moteurs de recherche. Il décrit la page, sur la page d'accueil aussi le site, et le chemin vers la page à travers les sections.
* **Modèle Schema.org** — vos propres objets, ajoutés aux objets standard. Le modèle se compose d'un ou de plusieurs blocs `<script type="application/ld+json">`, chacun avec un seul objet JSON. En dehors de ces blocs, le champ ne doit rien contenir.

Les marqueurs fonctionnent dans les deux modèles. Leur liste avec des explications figure sous chaque champ : `[site]`, `[loc]`, `[title]`, `[desc]`, `[img]`, `[type]`, `[url]`, `[homeurl]`, `[logo]`, `[time]`, `[mtime]`, `[ctitle]`, `[headline]`, `[author]`. Le système n'enregistre pas un formulaire avec un autre mot entre crochets ou avec un modèle qui ne suit pas ces règles. Il répond « Modèle SEO invalide » et nomme le marqueur en trop, le champ ou la raison.

---

## 3. Localisation

La gestion du multilinguisme du projet et de la détection du pays du visiteur.

**Fenêtre « Langue »** :
* **Langue par défaut** — la langue principale du site par défaut (les fichiers sont pris dans le répertoire `lang/`).
* **Activer les fonctions multilingues ?** — permet d'utiliser plusieurs langues ; les contenus pour lesquels une langue est indiquée ne s'affichent que dans cette langue.
* **Afficher les drapeaux au lieu du menu ?** — le sélecteur de langue sous forme de drapeaux au lieu d'une liste déroulante.
* **Changer automatiquement la langue du site selon le pays du visiteur ?** — lors de la première visite (tant qu'il n'y a pas de cookie du choix de la langue), le pays est déterminé par l'IP au moyen de GeoIP. Le visiteur est redirigé vers la langue correspondante (par exemple DE → allemand, US/GB → anglais). Le changement automatique ne concerne pas les robots des moteurs de recherche. Il nécessite que la détection du pays soit activée (voir plus bas).

**Fenêtre « GeoIP »** :
* **Détecter le pays du visiteur par IP ?** — l'interrupteur principal. De lui dépendent les drapeaux des pays dans les listes de visiteurs (« En ligne maintenant », section « Surveillance »), le changement de langue selon le pays et les pays dans les statistiques.
* **Durée du cache GeoIP, en secondes** — le résultat de la détection par IP est mis en cache pour ne pas lire la base à chaque requête (86400 par défaut = 24 heures).
* **Anonymiser l'IP avant stockage ?** — lors de l'enregistrement des données géographiques, l'adresse est remplacée par un hachage irréversible (sha1) — recommandé pour la conformité au RGPD.
* **Stocker l'IP complète ?** — conserver l'adresse d'origine en entier. L'IP complète n'est écrite qu'avec la combinaison « Stocker l'IP complète = Oui » et « Anonymiser = Non » ; dans tous les autres cas, c'est le hachage qui est enregistré.
* **IP de test** — un champ de vérification. Saisissez une adresse et enregistrez. Le tableau « Paramètres » en bas de l'onglet affichera le pays, le nom du pays, le continent, l'ASN, l'organisation, le fournisseur et le statut. Une ligne sans données affiche « Aucun », et quand la détection du pays est désactivée, « Aucun » figure dans toutes les lignes. Une saisie qui n'est pas une adresse IP n'est pas enregistrée, et le champ reste vide.
* **Tableau des bases** sous la fenêtre — les bases locales MaxMind : **Base des pays** (`storage/geoip/country.mmdb`) et **Base ASN** (`storage/geoip/asn.mmdb`). Les colonnes affichent la taille, la date et le chemin du fichier, la colonne « Statut » indique « Trouvé » ou « Non trouvé ». Les bases se trouvent sur le serveur — aucune requête externe n'est faite lors de la détection.

---

## 4. Censure

Le remplacement automatique des mots interdits dans les textes des visiteurs. Les trois champs se trouvent dans la fenêtre « Censure ».

* **Mode de censure** — « Aucun » désactive la censure, « Filtrage des mots dans le texte » l'active.
* **Remplacer les mots interdits par** — les caractères qui prennent la place du mot, par exemple `***`. Champ obligatoire, 10 caractères au plus. Les espaces en sont supprimés à l'enregistrement, et les lettres latines passent en minuscules : `[CUT OFF]` sera enregistré sous la forme `[cutoff]`.
* **Mots interdits** — une liste obligatoire, séparée par des virgules, sans espaces. Les espaces sont supprimés à l'enregistrement, si bien que deux mots séparés par un espace fusionnent en un seul.

**Comment cela fonctionne.** Le mot est remplacé quand un visiteur ou un utilisateur envoie un texte. La censure ne touche pas aux textes des administrateurs. Le mot est remplacé aussi à l'intérieur d'un autre mot. Les lettres latines sont comparées sans tenir compte de la casse, les lettres cyrilliques en en tenant compte ; c'est pourquoi « Слово » et « слово » s'inscrivent tous les deux dans la liste.

---

## 5. Remplacements

Les règles selon lesquelles un mot du texte est remplacé, à l'affichage, par un autre texte ou par du HTML, par exemple par un lien. La page est réservée à l'administrateur avec un accès complet, car les règles insèrent du HTML sans vérification.

**Où cela fonctionne.** Chaque type de contenu a ses propres règles : le type se choisit dans la deuxième barre d'onglets, et le bouton « Enregistrer » n'écrit que celui-ci. Les règles s'appliquent aux textes des contenus de ce type, à leurs commentaires et à leurs champs supplémentaires du type « Zone de texte ». On peut en écrire jusqu'à 50 par type. Après l'enregistrement, les nouvelles règles s'appliquent tout de suite, il n'est pas nécessaire de vider le cache.

**Champs d'une règle :**
* **Mot** — ce qu'il faut chercher. Sont conservés les lettres, les chiffres, les espaces intérieurs et les signes `% & / . : ; _ - =`. Un plus devient un espace à l'enregistrement, les autres caractères sont rejetés, de même que les espaces aux extrémités. Un point dans le mot signifie n'importe quel caractère.
* **Contenu** — par quoi le remplacer, du texte ou du HTML. Ne laissez pas ce champ vide : le mot saisi serait alors remplacé par le chiffre `0`.

Le signe `|` ne doit figurer dans aucun des deux champs, car il sépare les parties d'une règle. Un formulaire avec une telle règle n'enregistre rien et répond « Le signe | sépare les règles et n'est pas accepté dans un remplacement » avec les numéros de ces blocs.

**Comment ajouter et retirer.** L'icône « + » à droite de l'en-tête du bloc « Remplacement N » ouvre le bloc suivant, un second clic le masque. Pour retirer une règle, videz les deux champs ou inscrivez-y `0`, puis enregistrez : le bloc disparaît, et les suivants remontent à sa place. Si seul le champ « Mot » est vidé, la règle reste dans la liste mais ne fonctionne pas.

> [!WARNING]
> **La casse et les parties de mots.** Pour les lettres latines, la casse n'a pas d'importance : la règle `slaed` fonctionne sur « SLAED » comme sur « Slaed ». Pour les lettres cyrilliques, la casse compte : « Новость » et « новость » sont deux règles différentes. Une règle fonctionne aussi à l'intérieur d'autres mots : « gratuit » sera remplacé aussi dans le mot « gratuitement ». Les espaces aux extrémités sont coupés à l'enregistrement, on ne peut donc pas isoler ainsi un mot séparé.

> [!NOTE]
> **Ordre.** Les règles s'appliquent de haut en bas. Elles ne touchent pas aux balises du texte d'origine, seul le texte entre les balises est remplacé. Mais chaque règle suivante voit le résultat de la précédente, y compris le HTML qu'elle a inséré, si bien qu'un mot de l'adresse d'un lien peut déclencher la règle suivante.

---

## 6. Optimisation

> [!TIP]
> La fenêtre « Cache » affiche un rapport sur le cache. Les tuiles « Nombre total de fichiers » et « Taille totale des fichiers » indiquent le nombre de fichiers et l'espace occupé. Les lignes en dessous indiquent le nombre de fichiers dans `storage/cache` même et dans chacun de ses sous-dossiers, désigné par son chemin complet (`storage/cache/templates/<thème>`, `storage/cache/data`). La liste se forme automatiquement — tout nouveau dossier de cache y apparaîtra de lui-même.

**Structure du cache** :
* `storage/cache/templates/<thème>` — les modèles compilés (gérés par le moteur de modèles, recréés automatiquement).
* `storage/cache/data` — le contenu traité par l'analyseur : le balisage final d'une nouvelle, d'une page ou d'un commentaire. Seul ce qui rentabilise l'écriture est conservé : un texte d'au moins 2048 octets. Les textes courts sont analysés de nouveau — écrire le fichier coûterait plus cher que ce qu'on économiserait à la lecture. On y trouve aussi la carte des catégories et le cache des enregistrements MX des e-mails.

**Bouton « Vider »** (un bouton ordinaire, sur la même rangée, à gauche du bouton bleu « Enregistrer ») — supprime entièrement **tous** les fichiers de tous les sous-dossiers de `storage/cache` (modèles, données des modules). Les fichiers de verrouillage (`*.lock`) et la structure même des dossiers sont conservés. Tout ce qui est supprimé est recréé automatiquement lors des accès suivants. Utilisez-le après une modification des modèles/styles/scripts ou pour une remise à zéro complète. Le bouton n'est visible que dans l'onglet « Optimisation » et répond « Les données ont été nettoyées avec succès. » Il n'enregistre pas les modifications du formulaire, enregistrez-les donc d'abord.

**Fenêtre « Cache »** :
* **Mettre en cache le contenu analysé ?** — active la conservation du balisage final des textes longs dans `storage/cache/data`. Les pages du site sont construites à chaque requête ; le cache de l'analyse évite seulement d'analyser plusieurs fois le même texte. La clé d'une entrée comprend le texte d'origine, les paramètres de l'analyseur, le thème et la langue. C'est pourquoi une modification du texte ou d'un paramètre rend d'elle-même l'ancienne entrée caduque — il n'est pas nécessaire de vider le cache à la main.
Le même dossier contient la carte des catégories de chaque module. Elle se réinitialise d'elle-même à chaque enregistrement, suppression ou tri des catégories. Les fichiers de cache qui n'ont pas été réécrits depuis plus de 24 heures sont supprimés par une tâche du Planificateur. Dans la fenêtre « Cache », elle s'appelle « Planificateur cachegc ». Le bouton « Vider » supprime tout d'un coup.

**Fenêtre « Styles et scripts »** :
* **Répertoires des styles** — les fichiers et répertoires de styles, séparés par des virgules ; la valeur `[theme]` est remplacée par le thème actuel. Chaque fichier est inclus par un lien distinct, et les fichiers du thème s'ajoutent d'eux-mêmes.
* **Fichiers de script** — les fichiers et répertoires de scripts, séparés par des virgules. Chaque fichier est inclus par une balise distincte avec `defer`, si bien que le navigateur les télécharge en parallèle et les exécute dans l'ordre indiqué après l'analyse de la page. Ici aussi, la valeur `[theme]` est remplacée par le thème actuel.

> [!TIP]
> Le nettoyage automatique du cache est effectué par le **Planificateur** — la tâche système « Cache cleanup », **activée** par défaut, lancée à 03:45. Elle ne supprime que les fichiers périmés, contrairement au bouton « Vider » de la fenêtre « Cache », qui efface tout. Si la tâche est désactivée, le cache grossit sans limite — la fenêtre « Cache » le signale par la ligne « Planificateur cachegc » avec la valeur « Désactivé ».

> [!CAUTION]
> Dans les champs « Répertoires des styles » et « Fichiers de script », les entrées sont séparées par une virgule. Un saut de ligne à la place d'une virgule colle deux entrées en une seule. Une entrée qui ne correspond à aucun fichier ni dossier est ignorée sans avertissement, et la page reste sans ce style ou ce script. Le champ « Fichiers de script » est obligatoire, il inclut les scripts principaux du site et du panneau d'administration.

---

## 7. Restauration de la configuration

Les paramètres s'enregistrent en plusieurs étapes. Si un enregistrement a été interrompu, la section affiche l'avertissement « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » avec le lien « Restaurer la configuration ». Tant qu'il est affiché, aucun formulaire de paramètres du panneau d'administration ne s'enregistre.

Le lien ouvre une page avec les onglets « Configuration », « Restauration » et « Aide ». Son tableau contient les lignes suivantes :

* **Opération** — le numéro de l'opération interrompue.
* **Date** — le moment où elle a commencé.
* **Phase** — `prepared` ou `committed`. Avec `prepared`, la restauration ramène les fichiers à leur état d'avant l'opération, avec `committed`, elle mène l'opération à son terme.
* **Type** — le type de contenu, si l'opération l'a modifié.
* **Fichier** suivi du nom du fichier de paramètres — son état. `old` signifie l'état d'avant l'opération, `new` signifie le nouvel état, `other` signifie que quelque chose d'autre a modifié le fichier.
* **Instantané à appliquer** — ce que choisira la restauration. `old` ramènera les fichiers à leur état d'avant l'opération, `new` mènera l'opération à son terme. Pour une opération sur un type de contenu et pour une publication du constructeur de site, cette ligne contient une phrase indiquant que la base de données déterminera l'instantané.

Le bouton « Restaurer la configuration » sous le tableau est présent quand le système peut choisir l'instantané lui-même. Une restauration réussie répond « La configuration a été restaurée avec succès. » et vide le cache. Ensuite, les paramètres s'enregistrent de nouveau.

Le bouton est absent quand la ligne « Instantané à appliquer » indique « La restauration ne peut pas décider seule, raison : …. Vérifiez manuellement les fichiers de l'opération dans storage/backup/config. » Il y a trois raisons :

* `journal` — l'entrée de l'opération est illisible ou ne correspond pas à sa marque.
* `source` — le fichier de paramètres ne correspond ni à l'état d'avant l'opération, ni au nouvel état.
* `backup` — la copie enregistrée du fichier ne correspond pas à l'entrée de l'opération.

Le bouton lui-même peut aussi refuser. Une réponse avec la raison `proof` signifie que la base de données n'a confirmé ni l'état d'avant l'opération, ni le nouvel état. La réponse « Une erreur s'est produite lors de l'écriture du fichier ! » signifie que le serveur n'a pas pu écrire le fichier de paramètres. Vérifiez les droits d'écriture sur le dossier `config` et cliquez de nouveau sur le bouton.

S'il n'y a pas d'opération interrompue, la page répond « Aucune opération de configuration interrompue n'a été trouvée, la configuration est cohérente. »

---

## 8. Éditeurs de contenu

L'éditeur de contenu se définit **séparément pour deux rôles**, mais à des endroits différents :

* **Pour les utilisateurs** — dans l'onglet « Général », par le champ **« Éditeur utilisateur »**. C'est le seul endroit où l'on choisit l'éditeur des visiteurs. Eux-mêmes ne le changent pas.
* **Pour les administrateurs** — il **n'est pas défini** dans la configuration principale. L'éditeur se choisit dans le profil de chaque administrateur, dans la section « Administration », ou par le sélecteur rapide du panneau d'administration. Si aucun éditeur n'est choisi pour un nouvel administrateur, le panneau d'administration utilise `plain`.

L'éditeur choisi s'applique à tous les champs de contenu de tous les modules, et non à une seule section. Le **Modification rapide** des commentaires, des messages du forum et des contenus sur les pages du site ouvre l'éditeur utilisateur. C'est le cas pour tout le monde, administrateurs compris, car la modification se fait sur le site et non dans le panneau d'administration. Les scripts de l'éditeur se chargent une seule fois sur la page, quel que soit le nombre d'éditeurs qui s'y ouvrent. Le changement d'éditeur ne concerne que les **nouveaux** enregistrements — le contenu déjà enregistré n'est pas reconverti et continue de s'afficher correctement, car l'affichage passe toujours par un analyseur unique.

Il existe à part un **éditeur de code** (CodeMirror par défaut) — il est toujours utilisé dans les champs de code ; ce même CodeMirror peut aussi être choisi comme éditeur de contenu (voir le tableau ci-dessous). L'éditeur de code sert à modifier le code et le balisage dans les sections techniques du panneau d'administration : modèles, blocs, requêtes SQL, fichiers d'en-tête / `.htaccess` / `robots.txt`, etc.

### Éditeurs de contenu disponibles

| Éditeur | Rôles | Format de stockage | Usage |
|---|---|---|---|
| **Plain Plus** (`plain`) | utilisateur, admin | texte / Markdown (le HTML est échappé) | un champ simple sans extensions ; le balisage — par Markdown et les balises spéciales ; le HTML brut — uniquement par `[usehtml]` |
| **TOAST UI** (`toastui`) | utilisateur, admin | Markdown | un éditeur à deux modes — **Markdown** (la source) et **HTML WYSIWYG** (visuel) ; à l'enregistrement, les deux modes écrivent du **Markdown** |
| **CodeMirror** (`codemirror`) | utilisateur, admin | Markdown | un éditeur de texte source avec coloration du Markdown, recherche et repliage. Il stocke du Markdown, comme TOAST UI, si bien que le site passe de l'un à l'autre sans modifier les textes |
| **TinyMCE** (`tinymce`) | admin uniquement | HTML | WYSIWYG visuel, stocke du HTML final |
| **CKEditor** (`ckeditor`) | admin uniquement | HTML | WYSIWYG visuel, stocke du HTML final |

### Comment le contenu est traité

* **Plain Plus, TOAST UI et CodeMirror** — la saisie est considérée comme du **texte / source Markdown** et stockée telle qu'elle a été tapée. À l'affichage, l'analyseur la traite : Markdown plus les balises spéciales (`[hide]`, `[tabs]`, `[attach]`, etc.), tandis que les caractères spéciaux HTML (`<`, `>`, `&`) s'affichent comme du texte. C'est le mode sûr par défaut — le HTML d'un utilisateur ne peut pas s'exécuter.
* **TinyMCE et CKEditor** — la saisie est considérée comme du **HTML final**. Seuls les guillemets et les caractères techniques (`"`, `$`, `'`, `\`) sont échappés, les chevrons sont conservés, et à l'affichage le HTML est rendu tel quel. C'est pourquoi ces éditeurs sont accessibles **uniquement aux administrateurs**.

> [!NOTE]
> TOAST UI a deux modes, **Markdown** et **HTML WYSIWYG**, que l'on change par des onglets. « HTML WYSIWYG » est l'édition visuelle du même document Markdown (avec mise en forme, tableaux, etc.), et non un format de stockage distinct. À l'enregistrement, quel que soit le mode, c'est du Markdown qui est écrit. Seuls les vrais éditeurs HTML (TinyMCE/CKEditor) placent du HTML final (« vivant ») dans la base.

### HTML brut dans les modes Plain Plus, TOAST UI et CodeMirror (pour l'administrateur)

Le HTML brut est rarement nécessaire dans le contenu, c'est pourquoi il n'existe pas de mode « raw » distinct — pour les cas ponctuels, on utilise la balise spéciale appariée **usehtml**. La balise ouvrante `[usehtml]` se place avant le fragment HTML, et la balise fermante (la même balise, mais avec une barre oblique avant le mot) après lui. Tout ce qui se trouve entre elles sera rendu à l'affichage comme du vrai HTML. Dans l'éditeur TOAST UI, cette balise appariée s'insère par le bouton « HTML » de la barre d'outils — inutile de la taper à la main.

Règles d'utilisation :

* À l'intérieur du bloc, écrivez des guillemets droits `"`, et **non** `&#034;` (sinon vous obtiendrez littéralement `&#034;` à la sortie).
* Laissez les balises spéciales de structure (`[tabs]`, `[tab=…]`) **à l'extérieur** du bloc usehtml, pour que l'analyseur les traite.
* La balise est **accessible uniquement à l'administrateur avec un accès complet** — chez tous les autres, elle est supprimée à la saisie.

La balise appariée **usephp** (ouvrante `[usephp]`) fonctionne de la même façon — exécution de code PHP : bouton « PHP » de la barre d'outils de TOAST UI, à utiliser en connaissance de cause.

> [!CAUTION]
> Les balises `[usehtml]`, `[usephp]` et `[block=ID]` sont accessibles **uniquement à l'administrateur avec un accès complet**. Chez tous les autres, administrateurs ordinaires compris, les balises sont retirées à l'enregistrement, dans n'importe quel champ et n'importe quel éditeur. À l'affichage, cette possibilité ne revient pas. Ce qui n'est pas dans le texte enregistré ne s'affichera pas et ne s'exécutera pas.

### Balisage du contenu — liste complète

Tout ce qui est énuméré ci-dessous est traité à l'affichage par l'analyseur unique, quel que soit l'éditeur choisi. C'est du Markdown selon la norme CommonMark avec les extensions GFM et, par-dessus, six balises spéciales SLAED. Les émojis sont des caractères ordinaires du texte, insérés par le panneau d'émojis de l'éditeur.

**Markdown** — accessible à tous

| Écriture | Résultat |
|---|---|
| `**gras**`, `*italique*`, `~~barré~~`, `==surligné==` | Mise en forme du texte |
| `# Titre` … `###### Titre` | Titres de six niveaux ; chacun a une ancre pour un lien |
| `- élément` ou `1. élément` | Listes à puces et numérotées ; un élément imbriqué s'écrit avec un retrait |
| `- [ ] tâche`, `- [x] tâche` | Liste de tâches |
| `> texte` | Citation ; `> > texte` — une citation dans une citation |
| `> [!NOTE]` en première ligne d'une citation | Encadré ; outre `NOTE`, il existe `TIP`, `IMPORTANT`, `WARNING` et `CAUTION` |
| `[texte](https://example.com)` | Lien |
| `https://example.com`, `www.example.com`, `<https://example.com>` | Lien créé à partir de l'adresse elle-même |
| `name@example.com` | Lien e-mail |
| `![description](adresse de l'image)` | Image |
| `` `code` `` | Code en ligne |
| ligne ` ``` ` ou ` ```php `, puis le code, puis la ligne ` ``` ` | Bloc de code ; le langage indiqué après les accents graves active la coloration |
| `***` sur une ligne à part | Ligne horizontale |
| lignes avec des cellules séparées par une barre verticale et une ligne de tirets sous l'en-tête | Tableau ; les deux-points dans la ligne de tirets définissent l'alignement de la colonne |
| barre oblique inverse ou deux espaces en fin de ligne | Saut de ligne à l'intérieur d'un paragraphe |

**Balises spéciales SLAED**

La colonne « Pour qui » indique qui a le droit d'**enregistrer** la balise. La vérification a lieu à l'écriture : une balise absente du texte enregistré n'apparaîtra pas à l'affichage.

| Balise | Ce qu'elle fait | Pour qui |
|---|---|---|
| `[hide]…[/hide]` | Le contenu n'est visible que par les utilisateurs connectés et dans le panneau d'administration ; un invité voit un message | tous |
| `[tabs=N]…[/tabs]` avec `[tab=Titre]…[/tab]` à l'intérieur | Onglets ; `N` — le numéro de l'ensemble sur la page | tous |
| `[attach=fichier align=X title=Y]` | Une pièce jointe de `uploads/<module>/`, pour le type Node de `uploads/node/<type>/` ; pour les images, une miniature est créée automatiquement. Les parties facultatives viennent dans cet ordre : `width=W height=H`, puis `rel=R` pour une galerie, et en dernier `size=full` — l'image en taille réelle au lieu de la miniature | tous |
| `[block=ID]` | Insertion d'un bloc libre par son numéro (section « Blocs et bannières ») | Administrateur avec un accès complet |
| `[usehtml]…[/usehtml]` | Le contenu est rendu comme du vrai HTML | Administrateur avec un accès complet |
| `[usephp]…[/usephp]` | Le contenu est exécuté comme du code PHP | Administrateur avec un accès complet |

Une balise s'écrit sans espace après `[` ni avant `]` ; tout le reste entre crochets reste du texte ou se lit comme du Markdown.

> [!NOTE]
> Les schémas de liens dangereux (`javascript:`, `data:`, `vbscript:`) sont toujours bloqués, aussi bien dans le contenu des utilisateurs que dans celui des administrateurs.

> [!TIP]
> Pour montrer une balise comme exemple au lieu de l'exécuter, entourez-la d'accents graves. Le code est traité avant les balises spéciales, si bien que `[hide]` et même la paire `[usehtml]…[/usehtml]` restent du texte entre les accents graves.

**Il n'existe pas de balise de sondage — et il ne doit pas y en avoir.** Un sondage ne s'insère pas par une balise. Il est lié au contenu par le champ **« Sondages »** du formulaire d'ajout (pour les types de contenu qui ont l'option « Sondages ») et s'affiche dans un bloc distinct au-dessus du texte. Un sondage dans la colonne latérale est le bloc `voting`, qui choisit lui-même le sondage approprié selon les paramètres du module. L'administrateur avec un accès complet peut placer un bloc libre de sondage dans le texte avec la balise `[block=ID]`.

### Recommandations pour le choix

* **Aux utilisateurs** — laissez `plain` ou `toastui` : le contenu est toujours échappé, le risque de XSS est exclu.
* **Aux administrateurs qui travaillent en mode visuel** — `tinymce` ou `ckeditor`.
* **Aux administrateurs qui écrivent le balisage à la main** — `plain` ou `toastui` (Markdown), et le HTML arbitraire par `[usehtml]`.

> [!CAUTION]
> Il ne faut pas étendre les droits de l'éditeur des utilisateurs jusqu'au stockage de HTML brut. Le contenu des utilisateurs doit toujours être échappé, sinon un risque de XSS apparaît. Les éditeurs HTML sont prévus uniquement pour des administrateurs de confiance, et les balises `[usehtml]`/`[usephp]` uniquement pour l'administrateur avec un accès complet.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre dans ses limites. Le formulaire n'enregistre pas un texte, un signe moins ou un nombre hors limites. Il répond « Le champ « … » accepte un nombre de … à …. », et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut. Les trois intervalles des blocs en direct font exception. Un champ vide des blocs en direct du site est enregistré comme 0 et les désactive, un champ vide des blocs en direct du panneau est enregistré comme 10, un champ vide des notifications comme 30.

| Champ | De | À |
| --- | --- | --- |
| Durée de vie du cookie utilisateur, en jours | 1 | 3650 |
| Durée de vie de la session, en minutes | 1 | 1440 |
| Entrées par page du site | 1 | 100 |
| Numéros de page dans la pagination du site | 1 | 20 |
| Lignes par page du panneau par défaut, tant qu'aucun nombre n'est choisi sur la liste | 5 | 1000 |
| Numéros de page dans la pagination du panneau | 1 | 20 |
| Blocs en direct du site, secondes (5–300, 0 = désactivé) | 0 ou 5 | 300 |
| Blocs en direct du panneau, secondes (10–300) | 10 | 300 |
| Notifications, secondes (30–600) | 30 | 600 |
| Durée du cache GeoIP, en secondes | 0 | 31536000 |
