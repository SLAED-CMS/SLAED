# Statistiques

La section **« Statistiques »** est une analyse web intégrée, sans scripts externes. Elle montre la fréquentation du site, la qualité de l'audience et les sources du trafic. Tout est calculé à partir des fichiers du compteur dans `storage/counter`, sans charger la base de données. La section est réservée à l'administrateur avec un accès complet.

---

## 1. Accueil

La page affiche un seul mois. Le mois en cours s'ouvre d'abord ; un autre se choisit de trois façons :

* la liste **« Afficher les statistiques pour »** au-dessus des onglets ;
* les flèches **‹ ›** dans l'en-tête du cockpit, qui passent d'un mois à l'autre parmi ceux qui ont des données ;
* un clic sur une colonne dans la fenêtre **« Archives des statistiques »**.

Le mois s'ouvre sur place, l'adresse de la page change, et le bouton « Précédent » du navigateur ramène le mois affiché auparavant.

Si l'avertissement « … n'a pas les droits d'écriture sur le serveur. » avec le dossier `storage/counter` figure au-dessus de la page, le compteur ne peut pas écrire ses fichiers, et les statistiques ne s'enrichissent plus. Donnez le droit d'écriture sur ce dossier à l'utilisateur sous lequel PHP s'exécute.

### Le cockpit

* **Quatre jauges** sont calculées sur le mois. **Personnes** — la part des entrées de personnes parmi toutes les entrées. **Depuis un mobile** — la part des téléphones parmi les personnes. **De retour** — la part des visiteurs revenus parmi les sessions. **Depuis la recherche** — la part de la recherche parmi les débuts de session. Placez le pointeur sur une jauge pour voir les nombres dont elle est composée.
* **Cadran de la journée** au centre : chaque heure a son rayon, la longueur du rayon est le nombre d'entrées, et le point à l'extérieur le temps moyen de génération d'une page à cette heure. Au milieu figurent l'heure de pointe et les entrées de la journée, sous le pointeur les données de l'heure.
* **Quelle journée est affichée.** Dans le mois en cours, le sélecteur **Maintenant / Hier** choisit la journée en cours ou la dernière journée complète. Dans un mois d'archive, c'est sa dernière journée qui est affichée. Un clic sur un jour du graphique ou sur une ligne du tableau des jours affiche ce jour, la croix annule le choix.
* **Rythme de l'heure** — un mot dans la ligne d'état, tant que le cadran affiche l'heure en cours. Les entrées des 60 dernières minutes sont comparées à la norme. La norme est la moyenne de la même heure, le même jour de la semaine, sur quatre semaines. Moins de 20 entrées par heure — **Accalmie**. Moins de la moitié de la norme — **Sous la norme**. Jusqu'à 1,3 fois la norme — **État stable**. Jusqu'à deux fois la norme — **Au-dessus de la norme**. Plus de deux fois la norme — **Afflux**. Les mots « Sous la norme », « Au-dessus de la norme » et « Afflux » portent un multiplicateur avec le signe « × ». Il montre combien de fois l'heure s'écarte de la norme. Une norme inférieure à 20 entrées par heure est trop faible pour comparer, et une telle heure est considérée comme ordinaire.
* **Ligne de chiffres** sous les jauges : le temps moyen de génération, les requêtes et la mémoire d'une page, les utilisateurs du mois et les visites de tout temps.

L'icône à droite dans l'en-tête du cockpit indique la mise à jour en direct du mois en cours. Elle permet aussi de la mettre en pause. L'intervalle se définit par le paramètre « Blocs en direct du panneau » dans la fenêtre « Listes et blocs en direct » de la section « Configuration ». La valeur par défaut est de 10 secondes, et les valeurs de 10 à 300 sont admises. La même icône figure dans l'en-tête des fenêtres « Statistiques / trafic du site » et « Visites par heure ». Chacune de ces icônes met en pause sa propre fenêtre, et l'icône du cockpit met en pause le cockpit et toutes les fenêtres sans icône propre. L'interrogation automatique continue tant qu'au moins une des trois icônes n'est pas en pause. Le choix d'un jour ou du mode « Maintenant / Hier » met à jour toute la page, même en pause. Les requêtes de mise à jour ne prolongent pas la session et n'entrent pas dans les statistiques.

### Archives des statistiques

Tout l'historique tient sur une seule bande : chaque colonne est un mois, et sa hauteur correspond aux visiteurs uniques en moyenne par jour, si bien que le mois en cours et février ne sont pas sous-estimés. La couleur marque le mois choisi et le mois en cours, le pointillé un mois sans fichier d'archive. Sous le pointeur apparaissent les totaux du mois.

### Trafic du site

La fenêtre contient quatre tuiles **Uniques**, **Entrées**, **Accueil** et **Public**. Le pourcentage sous le nombre compare le mois aux mêmes jours du mois précédent, et l'icône à droite indique l'état. Une flèche verte vers le haut signifie une hausse, une flèche rouge vers le bas une baisse. Une flèche bleue vers la droite signifie qu'il n'y a pas de changement, et un tiret gris qu'il n'y a rien à comparer. Un changement de 1 % au plus compte comme « sans changement ». Quand il n'y a rien à comparer, « Aucune information » figure à la place du pourcentage. En dessous se trouvent les colonnes des uniques par jour. Les week-ends sont marqués en rouge sur l'axe, le jour en cours en pointillé.

### Sources, pays, navigateurs, systèmes, appareils

Les barres affichent la part et le nombre d'entrées. Les entrées des robots ne comptent pas dans « Pays », et dans « Navigateurs » et « Systèmes » elles sont regroupées dans la ligne « Robot ». Les fenêtres « Pays » et « Navigateurs » affichent jusqu'à six lignes, le reste est regroupé dans la ligne « Autres ». Les **Sources** sont comptées une fois par session, d'après sa première entrée, et les passages à l'intérieur du site ne les changent pas. Il y a cinq sources : « Directes », « Recherche », « Réseaux sociaux », « IA » et « Sites ». « Directes » — une entrée sans lien depuis un autre site. Le nom du pays dépend de l'extension PHP `intl`. Sans elle, c'est le code du pays qui s'affiche. Si une ligne indique « Aucune information », le compteur n'a pas enregistré ces données pour ce mois.

### Visites par heure

Le graphique du rythme du site. **24 h** — les entrées, le temps de génération et les requêtes d'une page moyenne par heure de la journée choisie ; **7 j** et **30 j** — les entrées, les uniques et les robots d'exploration par jour jusqu'à cette journée. Les icônes sous le graphique changent la vue : aires ou colonnes.

### Semaine par heure

Le nombre moyen d'entrées pour chaque heure de chaque jour de la semaine, en six échelons de couleur, de l'heure calme à l'heure chargée. La journée en cours n'entre pas dans le calcul.

### Sessions

Les visiteurs nouveaux et de retour, la profondeur de consultation et la durée de la session. Chaque session est comptée une fois. **Nouveaux** — la première session d'un navigateur sur le site. **De retour** — le navigateur a déjà le cookie du compteur d'une session précédente ; il est conservé un an. La profondeur et la durée montrent jusqu'à quel échelon la session est parvenue. Tant que le visiteur parcourt le site, sa session passe à l'échelon suivant. Une session recommence si le visiteur n'a ouvert aucune page pendant 30 minutes. Les robots n'entrent pas dans les sessions.

### Pages d'entrée et d'où viennent les visiteurs

Ce sont les débuts de session par un lien depuis d'autres sites qui sont comptés. **D'où viennent les visiteurs** — les sites d'où ils sont venus ; leur somme est égale à la somme de la recherche, des réseaux sociaux, des services d'IA et des sites dans « Sources ». Une adresse IP à la place du nom d'un site ne compte pas comme un site : une telle entrée va dans « Directes ». **Pages d'entrée** — les pages sur lesquelles ils sont arrivés. Les marqueurs de publicité et de surlignage des mots (`utm_*`, `gclid`, `word` et semblables) ne sont pas pris en compte dans l'adresse : une même page est donc comptée une seule fois.

Pour une journée, 10 sites et 20 pages sont conservés. Une nouvelle adresse évince la plus rare, et l'adresse évincée passe dans la ligne « Autres » : un afflux d'adresses aléatoires ne prend donc pas la place des adresses fréquentes. Chacune des deux fenêtres affiche jusqu'à dix lignes pour le mois, le reste est aussi regroupé dans « Autres ». La section ne tient aucun journal des visiteurs individuels, ni de leurs adresses IP, ni du texte des requêtes.

### Robots

La barre du haut répartit les visites des robots entre les types **IA**, **Recherche**, **SEO**, **Réseaux sociaux** (aperçus de liens) et **Autres**. En dessous viennent les robots eux-mêmes, par nom, jusqu'à dix lignes pour le mois. Chaque visite est comptée ; pour une journée, 20 noms sont conservés selon la même règle d'éviction. Un robot hors des listes est compté dans le type « Autres » sous le nom tiré de son user-agent : la part de l'IA n'inclut donc pas les robots inconnus. Une visite sans en-tête `Accept-Language` est considérée comme un script et s'affiche comme `No Accept-Language`, car un navigateur envoie presque toujours cet en-tête. Une visite en HTTPS avec l'agent Chrome 80, Firefox 90, Safari 16.4 ou plus récent, mais sans en-tête `Sec-Fetch-Mode`, s'affiche comme `No Sec-Fetch`. Ces navigateurs l'envoient avec chaque requête en HTTPS, alors qu'un script qui prend leur nom ne le fait généralement pas. Les requêtes du système lui-même avec l'agent `SLAED/`, par exemple son autovérification, n'apparaissent ni dans les statistiques, ni dans « Observation ». La section ne fait que compter les robots et ne leur interdit pas l'accès. Les interdictions se définissent dans `robots.txt`.

### Tableau des jours

Sous les fenêtres se trouve le tableau des jours du mois — une liste ordinaire du panneau d'administration, à l'aspect commun : les colonnes se trient d'un clic sur leur en-tête, et le tri choisi est mémorisé. La date est affichée sans l'année : le mois est nommé dans l'en-tête du cockpit. Pour le jour actuel, « Aujourd'hui » est écrit en vert à la place du jour de la semaine. La première ligne est le total du mois ; au tri, elle reste la première. La plus grande valeur de chaque colonne est mise en évidence. Un clic sur un jour l'affiche sur le cadran, comme une colonne du graphique. Sur un écran étroit, le tableau défile latéralement à l'intérieur de son bloc.

* **Uniques** — les différentes adresses IP du jour, robots compris.
* **Entrées** — toutes les pages chargées.
* **Accueil** — les entrées sur la page d'accueil.
* **Référents** — les visiteurs venus par un lien depuis d'autres sites.
* **Robots d'exploration** — les robots de tous types, pas seulement ceux des moteurs de recherche. Chaque adresse de robot est comptée une fois par jour.
* **Public** — les visiteurs venus d'eux-mêmes : les uniques sans les référents ni les robots d'exploration.
* **Connectés** — les utilisateurs inscrits qui ont ouvert le site sous leur nom. Ils ne sont comptés que lorsque, dans la section « Configuration », fenêtre « Sessions et cookies », le champ « Activer les sessions des visiteurs ? » est activé.
* **Temps** (de génération), **Requêtes** (SQL), **Mémoire** — la charge d'une page moyenne du jour. Les interrogations automatiques du panneau d'administration en arrière-plan ne comptent pas. Un jour pour lequel la charge n'a pas été enregistrée affiche un tiret.

> [!TIP]
> Les entrées sont généralement plusieurs fois plus nombreuses que les uniques, car un visiteur ouvre plusieurs pages. Si ces nombres sont proches, les visiteurs quittent le plus souvent le site dès la première page.

---

## 2. Configuration

Tous les paramètres se trouvent dans une seule fenêtre, « Général », et s'enregistrent avec le bouton « Enregistrer ». Le panneau d'administration répond « Les modifications ont été enregistrées avec succès. » Si le fichier des paramètres n'a pas pu être écrit, il répond « Une erreur s'est produite lors de l'écriture du fichier ! » Si la page est périmée, le panneau d'administration répond « Le jeton de sécurité ne correspond pas ! » : rouvrez l'onglet et recommencez. La réponse « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » signifie qu'il faut d'abord restaurer la configuration dans la section « Configuration ».

* **Activer les statistiques ?** — l'interrupteur général de la collecte des statistiques. Si vous utilisez une analyse externe, vous pouvez le désactiver : les fichiers du compteur cesseront de s'enrichir, et ce qui a déjà été collecté restera sur cette page.
* **Robots d'IA**, **Robots des moteurs de recherche**, **Robots SEO**, **Robots des réseaux sociaux** et **Autres robots** — cinq champs, un par type. Une entrée par ligne sous la forme `chaîne du user-agent=Nom`, par exemple `GPTBot=OpenAI GPTBot`. Le nom peut être omis, la chaîne elle-même s'affiche alors. La casse n'a pas d'importance. Une virgule sépare les entrées comme un saut de ligne, le nom ne doit donc pas en contenir. Les champs sont vérifiés dans l'ordre, de haut en bas, et le robot reçoit le type et le nom de la première entrée qui correspond. L'entrée sert au type et à un nom lisible. Un robot dont le user-agent contient `bot`, `crawl`, `spider` ou un mot semblable est reconnu même sans entrée, tout comme un script tel que `curl` ou `python`. Sans entrée, ils sont comptés dans le type « Autres ». Les chaînes courtes sont dangereuses, car elles correspondront aux navigateurs ordinaires. Ces mêmes listes reconnaissent les robots dans la partie « En ligne maintenant » du bloc « Informations utilisateur » et lors du choix automatique de la langue.
* **Liste de sites de moteurs de recherche**, **Liste des réseaux sociaux** et **Liste des services d'IA** — une entrée par ligne ; c'est d'après elles qu'une visite entre dans « Sources ». Une entrée sans point correspond à une partie entière du domaine : `google` désigne à la fois `google.fr` et `google.com.hk`. Une entrée avec un point correspond à la fin du domaine : `ya.ru`. Les services d'IA sont vérifiés en premier : `gemini.google.com` ne compte donc pas comme une recherche. Vient ensuite la recherche, puis les réseaux sociaux. Tout le reste compte comme un passage depuis d'autres sites. Les préfixes `www.` et `m.` de l'adresse de provenance sont retirés : on écrit donc l'entrée sans eux. Les entrées sont enregistrées en minuscules, les doublons sont supprimés, et une virgule sépare les entrées comme un saut de ligne.

Lors d'une mise à jour du système, les nouvelles entrées livrées sont ajoutées aux listes de robots : un robot supprimé ou déplacé vers un autre type reviendra donc à son ancienne place. La mise à jour ne change pas les listes de sites.

Les listes livrées sont constituées à partir de sources ouvertes : [crawler-user-agents](https://github.com/monperrus/crawler-user-agents) et [ai.robots.txt](https://github.com/ai-robots-txt/ai.robots.txt) (MIT), [searchengine-and-social-list](https://github.com/matomo-org/searchengine-and-social-list) (CC0).
