# Mises à jour

La section **« Mises à jour »** surveille les nouvelles versions de SLAED CMS. Une fois par jour, le site interroge à leur sujet le maître des mises à jour — le service situé sur `https://slaed.net` — et affiche la version trouvée sur la page d'accueil du panneau d'administration et ici. La section est intégrée au noyau : elle ne peut pas être supprimée, et elle fonctionne même si tous les modules du site sont désactivés.

La section est réservée à l'administrateur avec un accès complet. Elle a trois onglets : **Accueil** (partie 2), **Configuration** (partie 7) et **Aide**.

> [!TIP]
> Le site n'accepte du maître que ce qui est signé par la clé de publication de SLAED. La signature est apposée sur la machine du propriétaire du projet, et non sur le serveur : même un slaed.net piraté ne pourrait pas glisser au site une fausse version. Le site rejette simplement une réponse sans signature valide.

---

## 1. Canaux

* **Stable — pour un site en production.** La version est déjà éprouvée. C'est le canal par défaut ; il convient à tout site en production.
* **Beta — pour une copie de test.** La version arrive plus tôt, mais elle est encore en cours de vérification et peut contenir des erreurs. Un site sur le canal Beta reçoit à la fois Beta et Stable. Choisissez-le uniquement pour une copie de test du site, si vous voulez voir la nouvelle version plus tôt.

Le maître déploie une version progressivement : d'abord pour une partie des sites, puis pour tous. Si un voisin voit déjà la nouvelle version et votre site pas encore, c'est la part du déploiement, et non une erreur. Si le maître a suspendu une version, la version trouvée disparaît d'elle-même du site à la vérification suivante.

---

## 2. Accueil

La page se compose de fenêtres. Dans la fenêtre **État**, les lignes du haut sont des constats : le nom à gauche, la valeur à droite. L'état d'un constat figure à côté de lui sous forme de pastille de couleur. Une pastille verte signifie que tout est en ordre, une jaune demande de l'attention, une rouge signale une défaillance. L'explication de ce qui s'est passé et de ce qu'il faut faire figure dans l'avertissement sous la liste.

* **Version** — le numéro et le nom de code du code installé.
* **Canal** — le canal choisi dans l'onglet **Configuration**.
* **Dernière vérification** — la dernière fois que le site a interrogé le maître. Tant qu'il ne l'a jamais interrogé, la ligne affiche « Jamais ». Si la vérification n'a pas abouti, la pastille « Non aboutie » figure à côté, et sous la liste un avertissement avec la raison (tableau ci-dessous).
* **Version trouvée** — la nouvelle version que le maître propose à ce site, ou « Aucune version plus récente ».
* **Vérification de la signature** — ce avec quoi le site vérifie les signatures : l'extension PHP `sodium` ou, si elle est absente, sa propre classe `Signature`. Le résultat est le même, la classe est seulement plus lente (des fractions de seconde par vérification).
* **Lecteur d'archive** — ce avec quoi le site lira l'archive de la version : `ZipArchive` (extension `zip`) ou `PharData` (extensions `phar` et `zlib`). S'il n'y a ni l'un ni l'autre, la ligne affiche une pastille rouge « Aucun », et sous la liste un avertissement. Le bouton **Télécharger** et le formulaire **Envoyer une archive** ne s'affichent alors pas, et il reste la voie manuelle (partie 9).
* **Identifiant d'installation** — 32 caractères aléatoires grâce auxquels le maître distingue les sites. Il est créé à l'installation et n'est déduit ni de l'adresse, ni du nom, ni des données du site. Le bouton à droite le copie. **Indiquez-le quand vous écrivez au support** : le maître pourra répondre précisément à votre site par un avis personnel. Un site copié vers une autre adresse reçoit de lui-même un nouvel identifiant.
* **Dernier retour en arrière** — présente si une installation a échoué et a été annulée, ou si vous avez rétabli la version précédente. La ligne indique la version de départ, la version d'arrivée et la date. La pastille affiche « Version précédente rétablie » ou « Installation échouée », et dans ce cas, sous la liste, il est indiqué à quelle étape et pourquoi (partie 6). Un retour en arrière que vous avez lancé avec le code de secours ou le fichier `rescue.now` est signalé par la même pastille « Installation échouée ». La ligne disparaît quand l'installation suivante commence.
* **Dernière installation** — présente après une installation réussie depuis le panneau d'administration. La ligne indique la version de départ, la version d'arrivée et la date de l'installation. La pastille montre ce qu'a répondu l'autovérification (partie 5). C'est « Le site répond », « Le site ne répond pas (code …) » ou « Pas d'autovérification » avec un avertissement sous la liste. À côté figurent **Revenir à la version précédente**, tant que la sauvegarde de cette installation est conservée, et **Tout va bien**, si le site n'a pas pu se vérifier lui-même.
* **Paquet** — présente uniquement quand une nouvelle version est trouvée : son numéro, l'archive que le site prendra (partie 3) et sa taille. Quand le paquet est prêt, s'y ajoutent l'heure de la décompression et la pastille verte « Décompressé, fichiers : … ».
* **Jauge « Paquet »** — présente après un téléchargement interrompu, elle figure au-dessus de la liste : combien a été téléchargé sur la taille de l'archive.
* **Espace disque** — une jauge au-dessus de la liste : combien d'espace le téléchargement demande et combien est libre (partie 3). Si l'espace manque, il est indiqué à côté combien libérer, et le bouton **Télécharger** est absent.
* **Dernier refus** — la dernière fois que le site n'a pas accepté une archive, avec la pastille rouge « Archive non acceptée ». Le code de la raison (tableau de la partie 3) figure dans l'avertissement sous la liste. Si le refus concerne une seule entrée de l'archive, son nom y figure aussi. La ligne disparaît dès qu'un téléchargement ou un téléversement réussit.
* **Intégrité** — le résultat du dernier clic sur **Comparer les fichiers** (partie 4). Tant que les fichiers n'ont jamais été comparés, la ligne affiche « Jamais ». Après une comparaison, elle affiche l'heure et une pastille. « Fichiers intacts » signifie que les fichiers livrés ne sont pas modifiés et qu'il n'y a pas de fichiers PHP en trop. « Constats » signifie que des listes de constats figurent sous le tableau. « Pas de liste de fichiers » signifie que le site n'a pas été installé à partir d'une archive de version, ce qu'explique l'avertissement sous la liste.

Les boutons de la ligne **Options** font des choses différentes, c'est pourquoi ils portent des noms différents :

* **Comparer les fichiers** — compare les fichiers présents sur le site avec la liste des fichiers de la version installée et cherche les fichiers modifiés, les fichiers disparus et les fichiers PHP étrangers (partie 4). Ne contacte pas le serveur de SLAED et ne change rien.
* **Rechercher les mises à jour** — demande tout de suite au maître (le serveur `slaed.net`) s'il existe une nouvelle version, sans attendre la vérification quotidienne. Fonctionne aussi quand la vérification quotidienne est désactivée. Le résultat figure dans les lignes **Dernière vérification** et **Version trouvée**.
* **Télécharger** — présent quand une nouvelle version est trouvée : télécharge son archive depuis `https://slaed.net` (partie 3). Si le téléchargement s'est interrompu, le bouton s'appelle **Reprendre le téléchargement** et reprend là où il s'est arrêté.
* **Installation d'essai** — présente à la place de **Télécharger** quand le paquet est déjà décompressé : montre tout ce que fera l'installation, sans rien changer (partie 5).

Les boutons sont sur une seule ligne, le bleu en dernier, à droite. Il n'y a qu'un bouton bleu à l'écran, et c'est **Télécharger**. Quand le paquet est décompressé, c'est **Installer** dans la fenêtre plus bas. Après l'installation, tant que le site n'a pas confirmé son fonctionnement, c'est **Tout va bien**. Quand il n'y a rien à attendre, c'est **Rechercher les mises à jour**. Les boutons verts ne font que vérifier et ne changent rien, le bouton rouge **Revenir à la version précédente** est irréversible.

La page suit les étapes **Rechercher les mises à jour** → version trouvée → **Télécharger** ou la fenêtre **Envoyer une archive** → la fenêtre **Installer**. La fenêtre **Envoyer une archive** avec son formulaire apparaît plus bas quand le maître a proposé une version. C'est le même chemin, mais vous téléchargez l'archive vous-même (partie 3). Tant qu'il n'y a pas de version ou que la vérification a échoué, il n'y a rien à téléverser et la fenêtre est absente. Quand le paquet est déjà décompressé, la fenêtre **Installer** figure à sa place, avec le calcul de l'espace et le bouton (partie 5).

**Bandeaux.** La version trouvée s'affiche ici et sur la page d'accueil du panneau d'administration dans le bandeau « La version … de SLAED CMS est disponible. » Seul l'administrateur avec un accès complet le voit. Le bandeau contient deux liens : **Notes de version** ouvre la page de la version sur GitHub, **Mises à jour** mène à cette section. Un bandeau **rouge** signifie que la version corrige des vulnérabilités — il vaut mieux l'installer au plus vite.

**Avis du maître** — de courts messages du propriétaire du projet. Le propriétaire les écrit à tous les sites, aux sites de certaines versions ou personnellement à votre site. Ils sont signés eux aussi, et ne peuvent donc pas être falsifiés. Le texte s'affiche tel quel, sans mise en forme. Seule une adresse sur `https://slaed.net/` ou `https://github.com/SLAED-CMS/` devient un lien, toute autre reste du texte. Quand le panneau d'administration est en russe, l'avis s'affiche en russe, avec toute autre langue en anglais. Le bouton **Masquer** retire l'avis uniquement sur votre site — le maître n'en sait rien. Un avis que le maître a retiré ou dont le délai a expiré disparaît de lui-même.

### Pourquoi la vérification n'a pas abouti

Le bandeau nomme la raison en mots et dit quoi faire. Le tableau reprend les mêmes raisons, avec leur code interne dans la première colonne. Si le panneau d'administration ne connaît pas la raison, le bandeau affiche ce code.

| Raison | Ce qui s'est passé | Que faire |
|---|---|---|
| `master` | le maître n'a pas répondu ou a répondu par une erreur | rien : la prochaine vérification aura lieu demain. Si c'est toujours le cas, l'hébergeur interdit au site les requêtes HTTPS sortantes (`allow_url_fopen`, pare-feu) — interrogez le support de l'hébergeur |
| `size` | la réponse du maître dépasse 1 Mo | rien : le site a rejeté la réponse entière |
| `sign` | la signature de la version proposée est incorrecte | ne rien installer et écrire au support de SLAED |
| `format` | la version est signée, mais n'a pas la structure qu'attend le site | écrire au support de SLAED |
| `channel` | le maître a proposé une version d'un autre canal | vérifier le canal dans l'onglet **Configuration** |
| `stale` | la version proposée est plus ancienne que celle déjà vue | rien : le site se protège ainsi contre le remplacement d'une offre récente par une ancienne |
| `expired` | le délai de l'offre a expiré | rien : le maître renouvellera l'offre |
| `write` | le site n'a pas pu écrire les fichiers dans `storage/update/client/` | donner à PHP le droit d'écriture dans ce dossier |

---

## 3. Télécharger et envoyer une archive

Chaque version a deux archives : l'archive **complète** et le **delta** — seulement les fichiers modifiés depuis la version précédente. Un site qui est exactement à la version à partir de laquelle le delta a été construit prend le delta ; tout autre site prend l'archive complète. La ligne **Paquet** indique laquelle des deux.

**Télécharger.** Le site ne télécharge l'archive que depuis `https://slaed.net`, par HTTPS et sans redirections. Le maître n'apprend de la requête que le numéro de version et le type d'archive. Une requête télécharge pendant 40 secondes au plus (ou la moitié de `max_execution_time` si elle est plus courte), pour que l'hébergeur ne l'interrompe pas en plein milieu. Si elle n'a pas fini, la page indique « X téléchargés sur Y », et le bouton **Reprendre le téléchargement** reprend au même endroit. Si l'archive est téléchargée en entier mais qu'il ne reste pas de temps pour la décompression dans cette requête, la page indique la même chose. Cliquez de nouveau sur **Reprendre le téléchargement**, et le site décompressera l'archive. Quand le paquet est prêt, la page répond « La version … est téléchargée, vérifiée et décompressée. » Les fichiers téléchargés se trouvent dans `storage/update/client/tmp/`.

**Envoyer une archive.** Vous pouvez télécharger l'archive vous-même — par exemple depuis la page de la version sur GitHub — et la téléverser avec le formulaire. La fenêtre du formulaire ne figure sur la page que si une version a été trouvée : cliquez donc d'abord sur **Rechercher les mises à jour**. Avant d'accepter le fichier, le site **interroge de nouveau le maître**. Le site n'accepte le fichier que s'il correspond octet par octet (taille et SHA-256) à l'archive complète ou au delta de la version que le maître propose **en ce moment**. Par conséquent :

* une version que le maître a suspendue ne peut pas être installée, même avec une archive de GitHub ;
* si le maître est indisponible, le téléversement est fermé — recommencez plus tard ;
* seul un site qui est à sa version de départ accepte le delta ; les autres ont besoin de l'archive complète.

La taille du fichier est limitée par les paramètres PHP de l'hébergeur `upload_max_filesize` et `post_max_size` — ils sont indiqués dans le texte d'aide du formulaire. Si l'archive est plus grande, il ne sera pas possible de la téléverser : utilisez le bouton **Télécharger**.

**Ce que devient l'archive.** Le site vérifie lui-même l'archive téléchargée ou téléversée dans l'ordre suivant, et tout refus arrête tout :

1. la taille et la somme de contrôle de l'archive (SHA-256) sont comparées à l'offre signée du maître ;
2. avant la décompression, le site parcourt la liste des fichiers de l'archive et rejette l'archive entière si une seule entrée est dangereuse (tableau ci-dessous) ;
3. l'archive est décompressée dans un dossier temporaire à l'intérieur de `storage/update/client/`, et rien ne change alors sur le site lui-même ;
4. chaque fichier décompressé est comparé à la liste des fichiers de la version, qui se trouve dans l'archive elle-même. Pour une archive complète, tous les fichiers de la liste doivent être présents. Pour un delta, les fichiers manquants doivent correspondre à ceux déjà installés ;
5. l'archive est supprimée, et le paquet décompressé attend l'installation.

Tant que le téléchargement ou la décompression sont en cours, un second clic reçoit le refus `busy`. Si le maître a suspendu la version ou proposé une autre version, le site supprime de lui-même, à la vérification suivante, ce qui a été téléchargé et décompressé pour la version précédente.

**Espace.** Le téléchargement demande : l'archive + le paquet décompressé + une réserve de 10 % (au moins 50 Mo) ; la partie déjà téléchargée est déduite. Les tailles sont prises dans l'offre signée, l'espace libre sur le disque où se trouve `storage/update/`. Si l'hébergeur n'indique pas l'espace libre, la page écrit seulement « Le téléchargement demande … », et le téléchargement se fait sans vérification — le site montrera alors une erreur d'écriture comme `write`.

**Fichiers modifiés.** Après la décompression, le site compare les fichiers du disque à la liste de la version **installée** (le `storage/update/files.json` du site). Sous le tableau, il énumère ceux qui sont modifiés sur le site et seront remplacés par la version. Vos modifications dans ces fichiers seront perdues à l'installation — mettez-les de côté à l'avance. Les fichiers de paramètres `config/` et `public/robots.txt` sont des fichiers du site, ils n'entrent jamais dans cette liste. Les fichiers de langue et les fichiers des thèmes `admin` et `aurora` n'y figurent pas non plus. La version les remplace entièrement sans poser de question, et les anciens fichiers restent dans la sauvegarde de l'installation. La page « Éditeur de langues » et l'onglet « Thème » du gestionnaire de fichiers en avertissent. Si le site n'a pas été installé à partir d'une archive de version (par exemple depuis git), le fichier de liste est absent. La page avertit alors que les anciens fichiers ne sont pas supprimés lors de la mise à jour et que les fichiers modifiés ne sont pas reconnus.

### Pourquoi l'archive n'a pas été acceptée

| Raison | Ce qui s'est passé | Que faire |
|---|---|---|
| `offer` | le maître ne propose aucune version en ce moment, ou le fichier téléversé n'est ni l'archive complète ni le delta de la version proposée | cliquer sur **Rechercher les mises à jour** ; téléverser exactement l'archive dont le numéro figure dans la ligne **Paquet** |
| `delta` | un delta a été téléversé, mais le site n'est pas à sa version de départ | téléverser l'archive complète |
| `master` | le maître est indisponible ou n'a pas fourni l'archive (la version vient justement d'être suspendue) | recommencer plus tard |
| `sign`, `format`, `stale`, `expired`, `channel` | lors du téléversement de l'archive, la nouvelle vérification auprès du maître a échoué (partie 2) | comme dans le tableau de la partie 2 |
| `reader` | il n'y a ni `zip`, ni `phar` avec `zlib` | demander à l'hébergeur d'activer l'extension `zip` ou mettre à jour à la main (partie 9) |
| `space` | l'espace disque manque | libérer autant que ce qui est indiqué sous la jauge **Espace disque** |
| `busy` | un téléchargement ou une décompression est déjà en cours | attendre et recharger la page |
| `upload` | le fichier n'est pas arrivé : il dépasse `upload_max_filesize` ou `post_max_size`, ou il n'a pas été choisi | choisir un fichier ou utiliser le bouton **Télécharger** |
| `size` | l'archive n'a pas la taille signée, ou le maître a envoyé davantage | télécharger de nouveau ; si cela se répète, écrire au support de SLAED |
| `hash` | le SHA-256 de l'archive ne correspond pas à celui qui est signé | télécharger de nouveau ; si cela se répète, l'archive a été substituée en route, écrire au support de SLAED |
| `write` | le site n'a pas pu écrire dans `storage/update/client/` | donner à PHP le droit d'écriture dans ce dossier et vérifier l'espace |
| `zip` | la table des matières de l'archive est endommagée, chiffrée, au format ZIP64, ou elle contient deux fichiers du même nom | télécharger de nouveau |
| `path` | une entrée avec un chemin absolu, `..`, une barre oblique inverse, une lettre de lecteur, hors des dossiers livrés ou sous `storage/update/client/` et `storage/update/master/` | ne rien installer et écrire au support de SLAED : une archive signée ne peut pas être ainsi |
| `link` | l'entrée est un lien symbolique ou un fichier spécial | comme `path` |
| `usize` | le volume décompressé dépasse le volume signé (bombe de décompression) | comme `path` |
| `entry` | l'entrée a fourni plus ou moins d'octets que ce qu'annonce la table des matières | télécharger de nouveau |
| `list` | le contenu décompressé ne correspond pas à la liste des fichiers de la version | télécharger de nouveau ; pour un delta, téléverser l'archive complète |

Le nom de l'entrée de l'archive figure à côté du code si le refus concerne l'une d'elles.

---

## 4. Comparer les fichiers

Le bouton **Comparer les fichiers** compare les fichiers du site à la liste des fichiers livrés `storage/update/files.json` — chaque archive de version la dépose — et cherche ce qui ne fait pas partie de la livraison :

* **Fichiers livrés modifiés sur ce site** — le SHA-256 du fichier ne correspond pas à la liste. C'est votre modification, celle d'un développeur — ou un piratage.
* **Fichiers livrés absents de ce site** — un fichier de la liste a été supprimé. À la fin de l'installation, l'installateur supprime `public/setup.php` et le dossier `setup/` : leur absence ne compte donc pas comme un constat.
* **Fichiers PHP qu'aucune version ne livre** — les fichiers `.php` (ainsi que `.php5`, `.php7`, etc.), `.phtml`, `.phar` des dossiers `admin/`, `core/`, `lang/` et `public/` qui ne figurent pas dans la liste. Le site ne doit pas avoir ses propres fichiers PHP dans ces dossiers : un tel fichier est le premier signe d'un piratage (web shell).

Le site modifie lui-même les fichiers de paramètres `config/` et `public/robots.txt` : ils ne sont donc pas comparés. Les fichiers de langue et les thèmes `admin` et `aurora` sont comparés. Une modification faite dans la section « Éditeur de langues » ou dans l'onglet « Thème » du gestionnaire de fichiers apparaît ici comme un fichier livré modifié. Le point d'entrée du panneau d'administration, renommé à l'installation ou dans la section « Sécurité », est comparé sous son nouveau nom comme le fichier livré `public/admin.php`. Les modules, blocs et thèmes tiers ne font pas partie de la livraison et ne sont pas vérifiés. La vérification saute un dossier que PHP ne peut pas lire.

Chaque liste sous le tableau montre les 100 premiers fichiers, les autres sont seulement comptés par la ligne « et … de plus ».

Si le site n'a pas été installé à partir d'une archive de version (depuis git), la liste est absente et il n'y a rien à vérifier — la page le dit. Personne ne corrige les modifications des fichiers à votre place : comparez le fichier trouvé avec le même fichier de l'archive de votre version et décidez d'où vient la modification. Supprimez un fichier PHP étranger et changez les mots de passe des administrateurs et de la base de données.

---

## 5. Installation

Quand le paquet est téléchargé, vérifié et décompressé, la fenêtre **Installer** apparaît sous la fenêtre **État**, et le bouton **Installation d'essai** à côté de **Rechercher les mises à jour**.

L'**Installation d'essai** ne ferme rien, n'écrit rien et ne déplace rien. Elle passe la même vérification préalable que l'installation et montre :

* le résultat : « La vérification préalable est passée » ou « L'installation ne peut pas commencer » avec le code de la raison (tableau ci-dessous) ;
* l'espace : combien il en faut et combien est libre (calcul ci-dessous) ;
* quels fichiers **seront remplacés**, **ajoutés** et **supprimés**, et lesquels d'entre eux sont **modifiés sur ce site** ;
* quelles **options de paramètres seront ajoutées** aux fichiers `config/` ;
* quelles **étapes de la base de données seront exécutées** — par version, avec la mention `SQL`, `PHP` ou « pas d'étape, seulement la marque de la version » ;
* les fichiers et dossiers où PHP **n'a pas le droit d'écriture**.

L'installation applique ensuite exactement cette liste. Les listes de plus de 100 lignes montrent les 100 premières et le nombre des autres.

L'installation d'essai considère les deux cases à cocher de la fenêtre **Installer** comme cochées. Elle n'indique donc pas les raisons `changed` et `free`, et montre les fichiers modifiés et l'espace dans le rapport. Parmi plusieurs raisons de refus, la page nomme la première.

**Espace.** La fenêtre **Installer** indique par exemple « L'installation demande 140 MB, 900 MB libres — la sauvegarde de la dernière installation (60 MB) sera d'abord supprimée ». Il faut de l'espace pour le dump de la base (volume des tables du site × 1,2) plus une réserve de 10 %, au moins 50 Mo. Si le dossier du paquet ou le dossier des sauvegardes se trouvent sur un autre disque que le site, les fichiers ne peuvent pas être déplacés par renommage — les anciens et les nouveaux fichiers s'ajoutent alors au calcul. La sauvegarde de l'installation précédente est supprimée au début de la nouvelle, son espace compte donc comme libre. S'il manque de l'espace, le bouton **Installer** est inactif, et le bloc indique combien libérer. Si l'hébergeur n'indique pas l'espace libre, le bloc écrit seulement « L'installation demande … » et demande de cocher **L'espace libre a été vérifié à la main**.

**Cases à cocher.** Si la version remplace des fichiers modifiés sur le site (partie 3, « Fichiers modifiés »), l'installation ne commence qu'avec la case **Écraser les fichiers modifiés sur ce site** cochée. Vos modifications dans ces fichiers seront perdues ; les anciens fichiers resteront dans la sauvegarde de l'installation. Le site recalcule la liste à chaque clic sur **Installer**, d'après les fichiers tels qu'ils sont à ce moment : une modification faite après la décompression l'arrêtera aussi, et la liste sous le tableau se mettra à jour. L'archive complète remplace aussi un fichier modifié sur le site que la version elle-même n'a pas changé — un tel fichier figure lui aussi dans la liste.

**Code de secours.** Après le clic sur **Installer**, la page affiche une seule fois le **code de secours** — cinq groupes de quatre caractères. **Notez-le.** Le serveur ne conserve que son hachage, le code ne peut pas être affiché une seconde fois. Le code est nécessaire si l'installation s'interrompt de telle sorte que le panneau d'administration ne s'ouvre plus (partie 6). Le bouton **Commencer l'installation** sous le code ferme le site et lance l'installation. La confirmation est valable 30 minutes et une seule fois. À un clic après ce délai ou à un second clic, la page répond « La confirmation a expiré ou a déjà servi — recommencez. » Cliquez alors de nouveau sur **Installer** et notez le nouveau code.

### Déroulement de l'installation

L'installation se déroule par étapes, chacune étant une requête courte distincte : la limite de temps de l'hébergeur ne l'interrompt donc pas. La page passe d'elle-même à l'étape suivante et indique ce qui se fait, par exemple « Step 5 of 9: files, 340 of 2500 ». Ces pages s'affichent sans le panneau d'administration et sans thème, en anglais. La raison en est qu'à ce moment, le serveur n'a ni l'ancien noyau entier, ni le nouveau noyau entier. Si la page n'est pas passée d'elle-même à la suite, cliquez sur sa flèche **Continue**. Les titres de ces pages sont traduits dans le tableau de la partie 6.

1. **Vérification préalable, le site est encore ouvert.** La signature et le SHA-256 du paquet ont déjà été vérifiés à la décompression. Sont vérifiées la version de PHP qu'exige la nouvelle version et la version du site à partir de laquelle elle peut être installée. Sont vérifiés ensuite le droit d'écriture de chaque fichier et dossier, l'espace libre, la case des fichiers modifiés, opcache et les droits de la base de données.
2. **Code de secours.** Il s'affiche une seule fois.
3. **Le site se ferme.** Le fichier `storage/update/client/apply.lock` apparaît. Tant qu'il est là, le site, le pseudo-cron, `setup.php` et le panneau d'administration lui-même répondent `503` avec la page statique `public/error.html`, et l'API (`/api/`) répond `503` en JSON avec le code `maintenance`. Le planificateur ne lance aucune tâche. Seuls passent les requêtes de cette installation (elles ont leur propre jeton) et le formulaire de secours. La sauvegarde de l'installation précédente est supprimée.
4. **Sauvegarde de la base de données.** Les tables du site, c'est-à-dire les tables avec son préfixe, sont copiées par lots dans `storage/backup/update/<ancienne>-<nouvelle>/dump/`. Les tables d'autres programmes dans la même base ne sont pas touchées.
5. **Fichiers.** Chaque fichier remplacé ou supprimé part dans la sauvegarde de l'installation, et le nouveau prend sa place depuis le paquet. Les fichiers sont déplacés, et non copiés : il ne faut donc presque pas d'espace. Les fichiers par lesquels le site s'ouvre (`public/*.php`) et les fichiers techniques de l'installation elle-même sont déplacés en dernier. Le point d'entrée du panneau d'administration prend le nom qu'il a sur votre site, et `public/setup.php`, supprimé après l'installation, ne revient pas. Avant chaque lot, l'espace est vérifié de nouveau.
6. **Le nouveau noyau en mode léger.** Une copie de `config/` part dans la sauvegarde de l'installation, puis les étapes de la base de données de la nouvelle version sont exécutées. Ensuite, les nouvelles options sont ajoutées aux fichiers `config/`.
7. **Nettoyage.** Le cache compilé des paramètres `config/local.php`, le cache des pages et celui des ressources sont supprimés. L'opcache est réinitialisé.
8. **Le site s'ouvre.** Le nouveau `core/rescue.php` prend sa place, le paquet décompressé et les fichiers techniques de l'installation sont supprimés, `apply.lock` est retiré.
9. **Autovérification.** La page **Mises à jour** demande au site sa page d'accueil et `/api/v1/system/ping`. Les requêtes partent avec l'agent `SLAED/<version> (Self-check)`, si bien que les statistiques et « Observation » ne les comptent pas. La pastille de la ligne **Dernière installation** montre l'une des trois réponses. « Le site répond » signifie que tout est en ordre. Avec « Le site ne répond pas (code …) », revenez à la version précédente (partie 6) et écrivez au support. « Pas d'autovérification » signifie que le site n'a pas pu s'adresser à lui-même, car certains hébergeurs ne permettent pas à un site de s'interroger lui-même. Ouvrez alors le site dans un nouvel onglet, examinez-le et cliquez sur **Tout va bien** ou **Revenir à la version précédente**. La version ne revient pas d'elle-même en arrière, la décision vous appartient.

D'habitude, l'installation prend de quelques secondes à quelques minutes ; c'est la sauvegarde d'une grande base qui dure le plus longtemps.

**Si le navigateur s'est fermé ou si une requête s'est interrompue.** L'installation n'est pas perdue : elle reste à l'étape où elle a été laissée, et le site est fermé. Ouvrez l'adresse du site suivie de `?rescue` (par exemple `https://example.com/?rescue`) et saisissez le code de secours. La flèche **reprendra l'installation** là où elle s'est interrompue, la flèche circulaire l'**annulera** (partie 6). Si une seule requête s'est interrompue et que la fenêtre est ouverte, il suffit de recharger la page — l'installation reprendra la même étape.

### Pourquoi l'installation ne commence pas

| Raison | Ce qui s'est passé | Que faire |
|---|---|---|
| `stage` | le paquet est absent ou appartient à une autre version | télécharger ou téléverser l'archive de nouveau (partie 3) |
| `lock` | une installation est déjà en cours | attendre sa fin ou utiliser le code de secours |
| `php` | la version de PHP est inférieure à celle qu'exige la nouvelle version (la version requise figure à côté) | demander à l'hébergeur de mettre PHP à jour |
| `min` | le site est trop ancien pour cette version : il faut d'abord une version intermédiaire (celle à partir de laquelle c'est possible figure à côté) | mettre à jour par une version intermédiaire ou par la voie manuelle |
| `deny` | PHP n'a pas le droit d'écriture sur un fichier ou un dossier (le premier d'entre eux figure à côté ; la liste complète, dans l'**Installation d'essai**) | donner à PHP le droit d'écriture sur les fichiers et dossiers indiqués, y compris `storage/backup/` |
| `changed` | la version remplacera des fichiers modifiés sur le site, et la case n'est pas cochée (leur nombre figure à côté) | mettre vos modifications de côté et cocher **Écraser les fichiers modifiés sur ce site** |
| `opcache` | opcache ne vérifie pas les modifications des fichiers (`validate_timestamps` = 0), et il est interdit au site de le réinitialiser (`opcache.restrict_api`) — le nouveau noyau exécuterait l'ancien code | demander à l'hébergeur d'autoriser `opcache_reset()` ou d'activer `validate_timestamps` ; sinon, la voie manuelle |
| `grant` | l'utilisateur de la base de données n'a pas assez de droits pour la sauvegarde et la restauration (ceux qui manquent figurent à côté : `SELECT`, `INSERT`, `CREATE`, `DROP`, `REFERENCES`) | accorder les droits dans le panneau de l'hébergeur |
| `space` | l'espace disque manque | libérer autant que l'indique le bloc **Installer** |
| `free` | l'hébergeur n'indique pas l'espace libre, et la case n'est pas cochée | vérifier l'espace dans le panneau de l'hébergeur et cocher **L'espace libre a été vérifié à la main** |
| `config` | un fichier de paramètres du site ou du paquet n'a pas la structure qu'attend la fusion (lequel figure à côté). Le mot `shape` devant le nom désigne un fichier du site, le mot `pack` un fichier du paquet | vérifier le fichier `config/` indiqué. Le fichier du site ne doit pas avoir été écrasé par un fichier livré d'une ancienne version |
| `back` | la sauvegarde de l'installation n'a pas pu être créée, ou le paquet n'a pas d'exécuteur `core/apply.php`. Lors d'un retour à la version précédente, cela signifie que la sauvegarde de l'installation est supprimée ou incomplète | donner à PHP le droit d'écriture sur `storage/backup/` et télécharger de nouveau le paquet. Sans la sauvegarde de l'installation, on ne peut revenir en arrière qu'à partir de sa propre sauvegarde |
| `run` | la copie de l'exécuteur de l'installation ne correspond pas au paquet | télécharger de nouveau le paquet |
| `write` | le site n'a pas pu écrire les fichiers techniques de l'installation dans `storage/update/client/` | donner à PHP le droit d'écriture dans ce dossier |
| `offer`, `sign`, `expired`… | la version trouvée n'est plus confirmée par une signature (partie 2) | cliquer sur **Rechercher les mises à jour** |

La page nomme une seule raison — la première dans l'ordre de la vérification. Éliminez-la et cliquez de nouveau sur **Installer**. S'il existe une autre raison, la page la nommera.

---

## 6. Retours en arrière

Le retour en arrière ramène **les fichiers, les paramètres `config/` et la base de données** à leur état d'avant l'installation et se termine par le vidage des caches : `config/local.php`, le cache des pages et celui des ressources, opcache. L'ancien thème retrouve ses CSS et JS. Le retour en arrière se déroule lui aussi par étapes, avec ses propres pages en anglais, et garde lui aussi le site fermé jusqu'à la fin.

**Automatique.** Si l'une des étapes 5 à 8 a échoué, l'installation est annulée d'elle-même. Cela arrive quand un fichier n'a pas été déplacé, que l'espace a manqué, qu'une étape de la base de données a échoué ou que les paramètres n'ont pas été complétés. Le retour en arrière restaure la base à partir du dump si les étapes de la base ont déjà commencé. Il restaure ensuite `config/` avec les marques des étapes de la base, sinon une nouvelle installation sauterait une étape. Les fichiers sont restaurés en dernier. La ligne **Dernier retour en arrière** indique l'étape et la raison ; à la vérification suivante, le site communiquera au maître la version et le numéro de l'étape — uniquement ces deux nombres. Si la sauvegarde de la base (étape 4) a échoué, rien n'a encore été touché : le dump incomplet est supprimé, le site s'ouvre, et le paquet reste pour une nouvelle tentative.

**Avec le code de secours.** Si le panneau d'administration ne s'ouvre pas, ouvrez l'adresse du site suivie de `?rescue` et saisissez le code affiché avant l'installation. Le code peut être saisi avec ou sans tirets et espaces, en majuscules ou en minuscules. La flèche reprend l'installation interrompue, la flèche circulaire l'annule. Si le retour en arrière a déjà commencé, les deux flèches poursuivent le retour en arrière. Un code incorrect n'est pas accepté. Le formulaire de secours est affiché par l'ancienne version du site, et non par le nouveau paquet : l'installation ne remplace cette partie qu'à l'étape 8. Un paquet défectueux ne peut donc pas casser son propre retour en arrière.

**Sans code — le fichier `rescue.now`.** Si le code est perdu, déposez par FTP un fichier vide `storage/update/client/rescue.now` et ouvrez n'importe quelle page du site. L'accès FTP prouve déjà que vous êtes le propriétaire, le retour en arrière commence donc aussitôt ; après le retour en arrière, le fichier se supprime de lui-même.

Le retour en arrière supprime la sauvegarde de l'installation et le paquet décompressé, quelle que soit celle des trois voies par laquelle il a commencé. Pour refaire l'installation, téléchargez ou téléversez de nouveau l'archive (partie 3). Le paquet ne reste en place que si la sauvegarde de la base a échoué d'elle-même à l'étape 4.

**Revenir à la version précédente.** Après une installation réussie, le bouton de la ligne **Dernière installation** rétablit les fichiers, `config/` et la base de la version qui était installée avant elle. Le bouton fonctionne tant que la sauvegarde de l'installation est conservée (paramètre **Garder la sauvegarde de la dernière installation pour revenir en arrière**, partie 7). Avant le retour, la page avertit et affiche son propre code de secours. Le retour est lancé par le bouton rouge **Revenir** sous le code. Comme pour l'installation, la confirmation est valable 30 minutes et une seule fois. **Tout ce qui a changé dans la base et les paramètres après l'installation sera perdu** : nouveaux contenus, utilisateurs, commentaires, paramètres enregistrés. La sauvegarde est alors consommée ; l'installation suivante en crée une nouvelle.

### La raison dans la ligne « Dernier retour en arrière »

L'avertissement sous la liste indique « L'installation a échoué à l'étape … et a été annulée (…). » Les parenthèses contiennent le code de la raison et, s'il existe, le texte de l'erreur.

| Raison | Étape | Ce qui s'est passé |
|---|---|---|
| `dump` | 4 | la sauvegarde de la base de données a échoué, les fichiers et la base ne sont pas touchés |
| `space` | 5 | avant un nouveau lot de fichiers, l'espace disque a manqué |
| `files` | 5 | un fichier n'a pas pu être déplacé (lequel figure à côté) |
| `config` | 6 | `config/` n'a pas pu être copié dans la sauvegarde de l'installation |
| `steps` | 6 | une étape de la base de données n'a pas été exécutée (la version et l'erreur figurent à côté) |
| `merge` | 6 | les nouvelles options n'ont pas été ajoutées à un fichier `config/` (lequel figure à côté) |
| `fatal` | 6 | le nouveau noyau s'est arrêté sur une erreur fatale de PHP (son texte figure à côté) |
| `open` | 8 | le nouveau `core/rescue.php` n'a pas pris sa place |
| `code` | celle où se trouvait l'installation | vous avez annulé l'installation avec le code de secours |
| `now` | celle où se trouvait l'installation | vous avez annulé l'installation avec le fichier `rescue.now` |

### Pages de l'installation et du retour en arrière

Ces pages sont en anglais. Leur titre montre ce qui se passe et ce qu'il faut faire.

| Titre | Signification | Que faire |
|---|---|---|
| `Installing SLAED CMS …` | l'installation est en cours | attendre, la page passe d'elle-même à l'étape suivante |
| `SLAED CMS … is installed` | l'installation est terminée, le site est ouvert | ne rien faire, la page ouvre d'elle-même la section **Mises à jour** |
| `Installation stopped` | la sauvegarde de la base de données a échoué, rien n'a été modifié, le site est ouvert | lire la raison sur la page. La flèche mène à la section **Mises à jour**, où la raison est répétée sous la liste |
| `Installation failed` | une étape a échoué, le retour en arrière automatique a commencé | attendre, la page passe d'elle-même au retour en arrière |
| `Installation paused` | le site n'a pas pu écrire le fichier `storage/update/client/apply.lock` | donner à PHP le droit d'écriture dans `storage/update/client/` et recharger la page, ou annuler l'installation avec le code de secours |
| `Installation refused` | la requête est arrivée sans le jeton de cette installation | ouvrir l'adresse du site suivie de `?rescue` et saisir le code de secours |
| `The installation is not finished` | le formulaire du code de secours. Les mots `This rescue code is wrong` signifient que le code est incorrect | saisir le code et choisir une flèche |
| `Rolling back to SLAED CMS …` | le retour en arrière est en cours, d'abord la base de données, puis les fichiers | attendre |
| `Rollback stopped` | le retour en arrière n'a pas pu restaurer la base, un fichier de paramètres ou un fichier. La raison est indiquée sur la page | éliminer la raison et cliquer sur la flèche. Le site reste fermé jusqu'à la fin du retour en arrière |
| `Rollback paused` | le site n'a pas pu écrire le fichier `storage/update/client/apply.lock` | donner à PHP le droit d'écriture dans `storage/update/client/` et recharger la page |
| `Rollback refused` | le fichier `storage/update/client/apply.lock` a disparu ou est endommagé | restaurer à la main les fichiers, `config/` et la base à partir de la sauvegarde de l'installation dans `storage/backup/update/` |
| `SLAED CMS … is back` | l'ancienne version est rétablie, le site est ouvert | ne rien faire, la page ouvre d'elle-même la section **Mises à jour** |

---

## 7. Paramètres et confidentialité

Les paramètres se trouvent dans l'onglet **Configuration**, dans la fenêtre **Général**. Chacun a deux positions, et le bouton **Enregistrer** écrit les modifications. Si l'écriture a échoué, la page répond « Une erreur s'est produite lors de l'écriture du fichier ! » Donnez alors à PHP le droit d'écriture sur le fichier `config/update.php`. La réponse « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » signifie que l'écriture précédente des paramètres s'est interrompue. Effectuez d'abord la restauration dans la section « Configuration », onglet « Restauration ».

* **Canal** — Stable ou Beta (partie 1).
* **Rechercher une nouvelle version chaque jour** — la tâche `updatecheck`, une fois par jour, à une heure propre à chaque site. Désactivé, le site n'interroge le maître qu'avec le bouton **Rechercher les mises à jour**, et l'onglet **Accueil** le rappelle par un avertissement.
* **Communiquer le domaine au maître** — pour le support et les avis personnels. Si vous le désactivez, le site cesse d'envoyer le domaine, et le maître l'efface à la vérification suivante. `localhost`, les adresses IP et les zones de test (`.local`, `.test`, `.localhost`, `.example`, `.invalid`) ne sont jamais envoyés.
* **Garder la sauvegarde de la dernière installation pour revenir en arrière** — « Oui » : la sauvegarde de l'installation (anciens fichiers, `config/` avant la fusion et dump de la base) est conservée jusqu'à l'installation suivante. Le bouton **Revenir à la version précédente** fonctionne alors (partie 6). La place qu'occupe la sauvegarde est indiquée à côté. « Non » : la sauvegarde est supprimée juste après une installation réussie, et l'on ne peut revenir en arrière qu'en restaurant sa propre sauvegarde.

**Ce qui est envoyé, et où.** La vérification ne s'adresse qu'à `https://slaed.net`, toujours par HTTPS et sans redirections, et n'envoie que :

* l'identifiant d'installation
* la version et le canal de SLAED, et le numéro de la déclaration sur les clés acceptée
* la version de PHP, le type de base de données (MySQL ou MariaDB) et sa version, la présence des extensions `sodium`, `zip` et `phar`
* le nombre d'erreurs de PHP et de la base de données depuis la vérification précédente — uniquement le nombre, jamais le texte ni les chemins
* le domaine du site, s'il n'est pas désactivé
* une seule fois — la version et l'étape d'une installation qui a échoué

Les requêtes au maître partent avec l'agent `SLAED/<version> (Update)`. Le maître n'enregistre pas l'IP dans sa base, et le journal du serveur web de slaed.net pour le service des mises à jour est tenu sans la chaîne de requête. Le téléchargement d'une archive ne transmet au maître que le numéro de version et le type d'archive (complète ou delta). Le site ne communique rien d'autre au maître : ni les avis masqués, ni le contenu, ni les utilisateurs.

Les paramètres sont conservés dans `config/update.php`, dans le groupe `check`, à côté des marques des mises à jour des données ; l'état de la vérification, dans `storage/update/client/`.

---

## 8. Journal

Les entrées de `admin.log` de cette section s'ouvrent dans la section **Journaux**, filtre **Module** — **Mises à jour**. Les actions dans le panneau d'administration ne sont enregistrées que si « Tenir le journal des actions et connexions des administrateurs ? » est activé dans la section **Journaux**, onglet **Configuration**. On y voit qui a recherché les mises à jour, téléchargé et téléversé une archive, comparé les fichiers, enregistré les paramètres, masqué des avis et appliqué les étapes de la base de données, et quand. On y voit aussi qui a lancé une installation d'essai, commencé et terminé une installation (`update start`, `Update installed`), et quand. Il est aussi noté qui a confirmé le fonctionnement du site avec le bouton **Tout va bien** (`update selfok`) et qui a rétabli la version précédente (`update revert`, `update back`), et quand. Les étapes qui se déroulent sans le noyau (sauvegarde de la base, déplacement des fichiers, retours en arrière) ne sont pas écrites dans le journal. Leur résultat se voit dans les lignes **Dernière installation** et **Dernier retour en arrière**.

---

## 9. Voie manuelle et mode léger

Le code peut aussi être mis à jour sans le panneau d'administration — en téléversant les fichiers de la nouvelle version par FTP ou depuis git. **Ne téléversez pas le dossier `config/` par-dessus** : il contient les paramètres du site, et les fichiers livrés les écraseraient.

La voie manuelle est une solution de secours : seul le panneau d'administration vérifie la signature de l'archive (partie 3). Prenez l'**archive complète** uniquement sur la page des versions `https://github.com/SLAED-CMS/SLAED/releases` ou sur `slaed.net`. Lors du téléversement :

* **Point d'entrée du panneau d'administration.** Si le point d'entrée a été renommé à l'installation ou dans la section « Sécurité », téléversez le `public/admin.php` de l'archive sous votre nom de point d'entrée, et non sous `admin.php`. Sinon, un second point d'entrée apparaîtra à côté, sous un nom connu de tous.
* **`public/setup.php` et le dossier `setup/`** — l'installateur. Un site installé ne le laisse pas aller au-delà d'un avertissement, mais mieux vaut supprimer les deux tout de suite.
* **`public/robots.txt`** — un fichier de votre site, ne le téléversez pas par-dessus.
* **Les fichiers supprimés dans la version** ne sont pas supprimés par le téléversement. **Comparer les fichiers** après les étapes de la base montrera les fichiers PHP en trop dans les dossiers du noyau ; comparez-les à la liste de la version et supprimez-les.
* Sans le dossier `config/`, les nouvelles options de la version n'entreront pas dans les fichiers de paramètres ; le site fonctionne aussi sans elles, avec les valeurs par défaut.

Le nouveau code peut attendre de la base de données de nouvelles colonnes et de nouvelles tables. C'est pourquoi, tant que la version du code est plus récente que la dernière marque des **étapes de la base de données**, le site est fermé :

* les pages du site et le pseudo-cron répondent `503` avec la page statique `public/error.html`, et l'API (`/api/`) répond `503` en JSON avec le code `maintenance` ;
* le planificateur se tait, aucune tâche ne démarre ;
* `setup.php` répond lui aussi `503` ;
* seul le panneau d'administration est ouvert — en **mode léger**.

**Mode léger** — une page courte sur la carte du panneau d'administration. Elle ne charge ni le thème, ni les modules, ni les blocs, et ne lit dans la base que la table des administrateurs : elle fonctionne donc aussi avec l'ancien schéma de la base.

1. **Connexion.** Si la session du panneau d'administration a expiré, le mode léger affiche son propre formulaire de connexion. On y saisit l'identifiant et le mot de passe de l'**administrateur avec un accès complet**. Les tentatives incorrectes sont comptées avec celles du formulaire ordinaire du panneau d'administration. Après cinq tentatives incorrectes avec un même identifiant ou dix depuis une même adresse en 15 minutes, la connexion est fermée jusqu'à la fin de ces 15 minutes.
2. **Étapes de la base.** La page indique la version du code et la dernière marque, et affiche la liste. La liste commence par la sauvegarde de la base, puis vient chaque version avec son étape (`SQL`, `PHP`) ou la mention « Pas d'étape, seulement la marque de la version ».
3. **Appliquer les étapes de la base.** D'abord, une sauvegarde des tables du site est faite avec le même dump par lots que lors de l'installation depuis le panneau d'administration (partie 5, étape 4). Seules les tables qui portent le préfixe du site entrent dans la sauvegarde, quel que soit leur moteur de stockage. Les tables d'autres programmes dans la même base ne sont pas touchées. La sauvegarde est placée dans `storage/backup/steps/<version du code>/`. Après des étapes réussies, le nom du dossier reçoit la date et l'heure (`8.0.1-20261017-184500`), pour que la voie manuelle suivante fasse sa propre sauvegarde. Si la sauvegarde n'a pas tenu dans le temps d'une seule requête, la page indique à quelle table elle s'est arrêtée. Cliquez de nouveau sur le bouton, et la sauvegarde reprendra au même endroit. Si la sauvegarde n'a pas réussi, aucune étape n'est exécutée. Les étapes sont ensuite exécutées dans l'ordre des versions, et chaque version est marquée dans `config/update.php` (groupe `steps`), même celle qui n'a pas de fichier d'étape. Après la dernière marque, le cache des paramètres `config/local.php`, le cache des pages et celui des ressources sont supprimés, et l'opcache est réinitialisé, comme à l'étape 7 de l'installation. C'est nécessaire pour que les fichiers téléversés ne rencontrent rien de l'ancien code. Le site s'ouvre ensuite de lui-même, et le panneau d'administration accueille par le message « Les étapes de la base sont appliquées, le site est de nouveau ouvert. »

Si une étape n'a pas été exécutée, la page indique sa version et la raison, et le site reste fermé. Les versions exécutées avant elle restent marquées : un nouveau clic reprendra donc à l'étape qui a échoué. La sauvegarde n'est alors pas refaite — celle faite avant la première étape reste le point de retour. Pour ramener la base à son état d'avant les étapes, importez ses parties `000001.sql.gz`, `000002.sql.gz`… dans l'ordre des numéros. Chez l'hébergeur, phpMyAdmin accepte `.sql.gz`, et sur un serveur sans l'extension `zlib`, les parties s'appellent `000001.sql`. Chaque table de la sauvegarde commence par `DROP TABLE` et `CREATE TABLE`, et la table des matières est le fichier `dump.json`.

> [!WARNING]
> Les marques des étapes se trouvent dans `config/update.php`. Ce fichier ne fait pas partie de la livraison et ne doit pas être écrasé par un téléversement : sans lui, le site ne sait pas quelles étapes ont déjà été exécutées.
