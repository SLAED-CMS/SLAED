# Plan du site

La section **« Plan du site »** gère les paramètres de la génération automatique du fichier `sitemap.xml`, qui aide les moteurs de recherche (Google, Yandex, Bing) à indexer plus efficacement le contenu de votre site.

---

## 1. Consultation et mise à jour (onglet « Accueil »)

En haut figurent les tuiles « Nombre total de fichiers », « Taille totale des fichiers » et « Liens ». En dessous, la ligne « Adresse » montre l'adresse de la carte pour les moteurs de recherche. Vient ensuite une ligne par fichier de la carte, avec la date, la taille et le nombre de liens. Plus bas se trouve un aperçu du code du fichier `sitemap.xml`.

Le bouton **« Mettre à jour »** construit la carte tout de suite, sans attendre la planification. En cas de succès, le panneau d'administration répond « Les modifications ont été enregistrées avec succès. » La construction est menée par la tâche `sitemap`, c'est pourquoi la carte n'est pas reconstruite dans certains cas. Un message de la tâche en anglais s'affiche alors au-dessus de la page.

| Message | Ce qui s'est passé |
|---|---|
| `Scheduler is disabled` | Le planificateur est désactivé |
| `An update is being installed` | Une mise à jour est en cours d'installation |
| `Job is already running` | La tâche est déjà en cours |
| `Sitemap has no modules selected, the existing map was left untouched` | Aucun module ni aucun type de contenu n'est coché dans les paramètres. La carte existante reste telle quelle |
| `Sitemap storage directory is unavailable` | Le dossier `storage/sitemap` des données de la page du plan du site n'a pas pu être créé |
| `Sitemap generation failed` | La construction s'est interrompue. La cause est écrite dans le journal du site, les fichiers commencés sont supprimés |

Selon la planification, c'est la même tâche qui construit la carte. À chaque lancement, elle consulte les paramètres. La carte est construite quand la génération automatique est activée et que le fichier `sitemap.xml` est plus ancien que l'intervalle fixé. Un fichier vide ou absent est considéré comme périmé.

Ce que fait la construction :

* écrit le fichier `sitemap.xml` à la racine du site
* inscrit l'adresse de la carte dans `robots.txt`
* prépare les données de la page « Plan du site », si elle est activée dans les paramètres

---

## 2. Modèle de présentation (onglet « Modèle »)

Le modèle XSL donne un bel affichage visuel de `sitemap.xml` aux personnes qui ouvrent le fichier directement dans le navigateur. Pour les robots des moteurs de recherche, ce modèle n'a aucune importance. Vous pouvez le modifier ou le désactiver entièrement dans la configuration.

Seul l'administrateur avec un accès complet voit cet onglet et l'enregistre. Le navigateur exécute le modèle à l'adresse du site, sa modification équivaut donc à un droit sur tout le site. À un administrateur qui n'a que le droit sur le plan du site, l'onglet n'est pas montré, et l'adresse directe mène à l'onglet principal avec le message « L'accès est refusé ».

Le fichier `storage/sitemap/sitemap.xsl` est écrit avec une version. S'il a été modifié pendant que l'éditeur était ouvert, l'enregistrement est refusé, et votre texte reste dans le formulaire. Le panneau d'administration répond « Le fichier a changé après son ouverture, rien n'a donc été écrit. Un nouvel enregistrement écrasera la modification de l'autre auteur. » Un modèle vide n'est pas enregistré. Le panneau d'administration répond « Le champ de texte est vide ! », et le fichier reste inchangé.

Le modèle se rattache à la carte lors de sa construction. Pour cela, le paramètre XSL doit être activé, et le fichier du modèle doit exister. Après avoir modifié ce paramètre, cliquez sur « Mettre à jour » dans l'onglet principal.

---

## 3. Configuration

Le formulaire se compose de cinq fenêtres :

* **Contenu** — les modules, les types de contenu et les liens à écrire dans la carte.
* **Fichier de la carte** — la génération automatique et son intervalle, le modèle XSL, la carte sur le site et le nombre de pages par catégorie qu'elle montre.
* **Fréquence de mise à jour**, **Priorité** et **Date de modification** — quatre champs chacune : pour la page d'accueil, les modules, les catégories et les publications.

| Paramètre | Description |
|---|---|
| **Modules** | Cochez les modules dont les pages doivent entrer dans la carte. Le forum fournit les sujets ouverts aux invités. Les sondages fournissent les sondages que montre leur page, et le module `account` les profils des utilisateurs. Les autres modules ne fournissent que l'adresse de leur page |
| **Contenus** | Cochez les types de contenu qui doivent entrer dans la carte. La case cochée est conservée dans les paramètres du type lui-même. Un type désactivé n'entre pas dans la carte |
| **Générer un lien vers la page d'accueil ?**, **Générer des liens vers des modules ?**, **Générer des liens vers des catégories ?**, **Générer des liens vers des publications ?** | Les adresses à écrire dans le fichier de la carte. Avec les modules, le fichier reçoit les pages séparées du site dont l'indexation n'est pas interdite |
| **Fréquence de mise à jour** | Une indication aux moteurs de recherche sur la fréquence de mise à jour de la page (attribut facultatif). Elle se règle séparément pour la page d'accueil, les modules, les catégories et les publications. Avec « Aucun », l'attribut n'est pas écrit dans le fichier |
| **Priorité** | L'importance des pages pour l'indexation. Échelle recommandée : Page d'accueil → `1.0`, Sections → `0.9`, Catégories → `0.8`, Publications → `0.7`. Avec `0`, l'attribut n'est pas écrit dans le fichier |
| **Intervalle entre les mises à jour du fichier de la carte, en heures** | La fréquence à laquelle le système régénère le fichier automatiquement |
| **Générer et mettre à jour automatiquement le fichier de la carte ?** | « Oui » permet à la tâche de reconstruire la carte selon la planification. Avec « Non », seul le bouton « Mettre à jour » construit la carte |
| **Indiquer la date de la dernière modification** de la page d'accueil, des modules, des catégories ou des publications | S'il faut ajouter l'attribut `lastmod` à l'URL (facultatif). Pour la page d'accueil, les modules et les catégories, c'est le jour de la construction de la carte. Pour un contenu, c'est le jour de sa dernière modification, pour un sujet du forum et un sondage le jour de la publication, pour un profil d'utilisateur le jour de la dernière visite |
| **Utiliser le modèle de présentation XSL pour le fichier de la carte ?** | S'il faut rattacher le modèle visuel de l'onglet « Modèle » |
| **Créer un plan du site ordinaire à afficher sur le site ?** | Construire les données de la page « Plan du site ». Elle contient les sections, leurs catégories et les pages récentes de chaque catégorie. La page est affichée par le module `sitemap` : activez-le dans la section « Modules ». Avec « Non », les données de la page ne sont pas mises à jour, et elle montre ce qui a été construit lors de la dernière construction avec « Oui » |
| **Pages par catégorie dans la carte du site** | Le nombre de pages récentes à montrer dans chaque catégorie. Le lien « Plus » ajoute les autres directement sur la page du plan du site, 50 lignes par clic. 5 par défaut |

La case cochée d'un type de contenu s'écrit dans les paramètres du type lui-même. Si ce type a été modifié dans une autre fenêtre pendant la modification, sa case n'est pas écrite, et le panneau d'administration nomme le type. Les autres paramètres sont alors déjà enregistrés. Rechargez la page et cochez de nouveau le type.

---

## 4. La page « Plan du site » sur le site

La page montre les sections du site sous forme de fenêtres. La fenêtre d'une section contient ses catégories. Une catégorie se déplie d'un clic et montre ses pages récentes ; le lien « Plus » ajoute les autres. Les pages sans catégorie figurent directement dans la fenêtre.

L'en-tête de la page affiche le nombre de sections, de catégories et de pages, et l'heure de la dernière construction. Le bouton « Développer » déplie toutes les catégories à la fois, « Réduire » les replie. Le champ « Recherche » ne laisse sur la page que les sections, catégories et pages dont le nom contient le texte saisi. Tant que les données de la page ne sont pas construites, un écran vide remplace les fenêtres.

---

## 5. Réglage de robots.txt

La construction de la carte inscrit elle-même dans `public/robots.txt` une ligne avec l'adresse de la carte :

```
Sitemap: https://votre_site/sitemap.xml
```

Si `robots.txt` contient déjà une ligne `Sitemap:` pour le fichier `sitemap.xml`, la construction la remplace par l'adresse actuelle. Sinon, la ligne est ajoutée à la fin du fichier.

Vous pouvez modifier `robots.txt` dans la section **« Gestionnaire de fichiers »** → onglet **« Système »**, lien `public/robots.txt`.

---

## 6. Ce qui entre dans la carte

> [!IMPORTANT]
> Les liens de la carte du site ne sont générés **que pour les modules ouverts à la consultation par tous les visiteurs**. Vérifiez les paramètres de visibilité des modules dans la section « Modules ». Les catégories fermées aux invités n'entrent pas dans la carte.

Sur un site multilingue, la carte reçoit les catégories de la langue principale du site et les catégories sans langue. Les contenus des catégories d'autres langues n'entrent pas dans la carte.

> [!NOTE]
> **Limites techniques du format.** Un fichier de la carte contient 50 000 adresses au plus. Quand il y a plus d'adresses, la construction partage la carte en fichiers `sitemap-1.xml`, `sitemap-2.xml` et ainsi de suite, et `sitemap.xml` en devient le sommaire. Une partie de 10 Mo ou plus est compressée en `.gz`, si le serveur sait le faire.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur par défaut. C'est 1 heure dans le champ « Intervalle entre les mises à jour du fichier de la carte, en heures » et 5 dans le champ « Pages par catégorie dans la carte du site ».

| Champ | De | À |
| --- | --- | --- |
| Intervalle entre les mises à jour du fichier de la carte, en heures | 1 | 8760 |
| Pages par catégorie dans la carte du site | 1 | 1000 |
