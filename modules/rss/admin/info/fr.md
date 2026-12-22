# Flux RSS

La section **« Flux RSS »** permet de gérer la configuration des flux RSS du site et d'ajouter au système des flux d'autres sites, que les utilisateurs peuvent consulter.

---

## 1. Ce qu'est RSS et à quoi il sert

RSS est un format web standard pour diffuser des données entre les sites et les agrégateurs d'actualités. RSS permet :
* Aux autres sites et programmes de recevoir les dernières nouvelles de votre site.
* À vos utilisateurs de s'abonner aux mises à jour dans l'agrégateur de leur choix.

### Accès direct à RSS

Le site diffuse ses flux à l'adresse :
```
https://votre_site/index.php?go=rss
```

Chaque type de contenu activé a son propre flux si « Flux RSS » est coché dans l'onglet « Intégrations » de ses paramètres. L'adresse sans paramètres diffuse le flux du module de la page d'accueil. Si ce module n'a pas de flux, l'adresse diffuse le flux du premier type qui en a un. Si aucun type n'a de flux, l'adresse répond par une erreur 404.

| Paramètre de l'adresse | Ce que c'est |
|---|---|
| `name` | Le type de contenu dont le flux est demandé. Un type sans flux répond par une erreur 404 |
| `cat` | Le numéro de la catégorie. Le flux ne diffuse que ses contenus. Une catégorie inaccessible répond par une erreur 404 |
| `num` | Le nombre d'entrées du flux |

La page « Flux RSS » du site construit l'adresse avec ses paramètres. Le visiteur choisit « Section », « Catégories » et « Nombre », puis clique sur « Obtenir le lien ». L'adresse prête apparaît dans le champ « Code ».

---

## 2. Gestion des flux (onglet « Accueil »)

Les flux sont de deux sortes et figurent dans un même formulaire. La sorte se choisit dans le champ « Utilisation ».

| Type | Description |
|---|---|
| **Flux standard** | Le flux de votre site. Un lien vers lui est ajouté dans la partie technique du code des pages (`<head>`), que le visiteur ne voit pas. Grâce à ce lien, les navigateurs, les moteurs de recherche et les agrégateurs trouvent le flux. Pour cela, l'affichage des flux sur les pages du site doit être activé dans l'onglet « Configuration » |
| **Flux tiers** | Le flux d'un autre site. Il n'entre pas dans le `<head>` des pages |

Les flux des deux sortes figurent dans la liste « Lire les informations » de la page « Flux RSS » du site et dans l'espace personnel de l'utilisateur.

Chaque flux a sa propre fenêtre « Flux RSS » avec un numéro. La fenêtre a trois champs : « Nom », « Adresse » et « Utilisation ». Le champ « Adresse » contient l'adresse complète du flux avec `http://` ou `https://`. Devant une adresse sans eux, le site ajoute sa propre adresse, sur la page « Flux RSS » comme dans le code des pages. Le formulaire contient jusqu'à 50 flux. Le signe `|` et les retours à la ligne du nom et de l'adresse sont supprimés à l'enregistrement.

Gestion des lignes du formulaire :
* Pour ajouter un flux, cliquez sur **« + »** à droite dans l'en-tête du dernier.
* Pour retirer un flux non rempli, cliquez sur la même icône dans l'en-tête du **précédent**.
* Pour supprimer un flux déjà enregistré, videz les champs « Nom » et « Adresse » de cette ligne ou saisissez-y `0`, puis enregistrez.

> [!IMPORTANT]
> Toutes les modifications ne s'appliquent qu'après un clic sur le bouton **« Enregistrer »**.

---

## 3. Configuration

Quatre paramètres figurent dans la fenêtre « Général ». Le bouton **« Enregistrer »** se trouve sous la fenêtre.

* **Nombre minimal par défaut** — le nombre d'entrées que diffuse le flux du site quand l'adresse n'a pas de paramètre `num`. Ce même nombre est choisi dans le champ « Nombre » de la page « Flux RSS ».
* **Nombre maximal par défaut** — le plus grand nombre d'entrées du flux du site. Un nombre plus grand dans l'adresse est ramené à celui-ci. Le champ « Nombre » a autant d'éléments, et le site lit autant d'entrées d'un flux tiers. Le flux du site ne diffuse pas plus d'entrées que la limite de liste du type de contenu ne le permet.
* Le minimum ne peut pas dépasser le maximum ; le formulaire n'enregistre pas une telle paire.
* **Activer l'affichage des flux sur les pages du site ?** — « Oui » ajoute dans le `<head>` de chaque page un lien vers le flux du site et des liens vers tous les flux standard. Les navigateurs et les agrégateurs les lisent. Le flux du site vient de la section ouverte du site, ou, si cette section n'a pas de flux, du module de la page d'accueil.
* **Activer l'affichage des flux RSS ?** — « Oui » affiche, sur la page « Flux RSS » et dans l'espace personnel de l'utilisateur, la liste « Lire les informations » et le champ « Lien vers le flux RSS/XML ». L'invité ne voit sur la page que la liste. Avec « Non », la page ne garde que le formulaire qui construit l'adresse du flux du site.

---

## 4. Lecture des flux sur le site

Le visiteur choisit un flux dans la liste « Lire les informations » et clique sur « OK ». Un utilisateur peut aussi saisir sa propre adresse dans le champ « Lien vers le flux RSS/XML » ; ce champ n'est pas montré à l'invité. La page affiche la ligne « Les informations du site » avec le nom du site source, puis les entrées du flux. Le nom du site est un lien vers le flux lui-même. Chaque entrée a un titre, une date, un lien et un texte sans mise en forme.

C'est le site lui-même qui lit le flux, l'adresse passe donc des vérifications :

* L'adresse commence par `http://` ou `https://` et mène à un port habituel, 80 ou 443.
* L'adresse mène à un serveur public ; les adresses du réseau interne sont refusées.
* La réponse ne pèse pas plus de 2 Mo, arrive en 10 secondes et passe par 3 redirections au plus.

La requête du flux est envoyée avec l'agent `SLAED/<version> (Feed)`. Les limites de taille, de durée et de redirections se trouvent dans le fichier `config/rss.php`, sous les clés `bytes`, `timeout` et `redirects`. Le formulaire des paramètres ne les contient pas.

Si le flux n'a pas pu être lu, la page répond « Il y a un problème avec les en-têtes ! » Le site garde le résultat de la lecture 15 minutes, qu'elle ait réussi ou échoué. C'est pourquoi un flux corrigé n'apparaît pas tout de suite sur la page.

Pour une même adresse de visiteur, le site ne lit pas plus de 3 nouveaux flux d'affilée ni plus de 6 par minute. Au-delà, la page répond par le même message et ne lit pas le flux. Un flux lu dans les 15 dernières minutes ne compte pas.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Les deux champs sont obligatoires : avec un champ vide, le navigateur n'envoie pas le formulaire.

| Champ | De | À |
| --- | --- | --- |
| Nombre minimal par défaut | 1 | 1000 |
| Nombre maximal par défaut | 1 | 1000 |
