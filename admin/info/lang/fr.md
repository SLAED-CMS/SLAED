# Éditeur de langues

La section **« Éditeur de langues »** modifie les textes de l'interface — messages, intitulés des boutons et des champs — dans toutes les langues du site, directement depuis le panneau d'administration. La section est réservée à l'administrateur avec un accès complet.

---

## 1. Accueil (liste des modules)

L'onglet « Accueil » présente un tableau de tous les modules et composants système disponibles qui peuvent être traduits dans différentes langues. Il contient le noyau et les modules qui ont leur propre page sur le site. Les modules suivent l'ordre alphabétique des noms système.

* **№** — le numéro d'ordre. (Le numéro 1 est toujours le noyau `Système`).
* **Nom** — le nom public du module dans la langue du panneau d'administration.
* **Module** — le nom technique du répertoire qui contient les fichiers (par exemple : `news`, `forum`). Pour la ligne « Système », cette colonne affiche « Tous ».
* **Accès** — qui voit le module sur le site (Tous les visiteurs / Seuls les utilisateurs / Seuls les administrateurs).
* **Statut** — une icône : une coche verte « Activé » ou un cercle gris barré « Désactivé ». L'info-bulle affiche le mot, et la colonne se trie par état. Ici, le statut est seulement affiché ; il se change dans la section « Modules ».
* **Options** — le bouton à trois points déplie les actions :
  * `Édition complète: Administrateur` — la modification des fichiers de langue utilisés dans le panneau d'administration de ce module. Pour la ligne « Système », ce sont les textes de tout le panneau d'administration.
  * `Édition complète: Module` — les textes que voient les visiteurs du site. Pour la ligne « Système », ce sont les textes communs du site.
  * *S'il manque l'un des boutons, le module n'a pas les fichiers de langue correspondants.*

---

## 2. Interface de traduction

Un clic sur la modification d'un module ouvre l'interface de travail sur le dictionnaire des constantes. Les constantes suivent l'ordre alphabétique des noms et se répartissent sur des pages, dont les numéros figurent sous la dernière constante. L'onglet « Configuration » fixe le nombre de constantes par page. Sur la dernière page, après toutes les constantes, se trouvent des fenêtres vides pour de nouvelles constantes ; l'onglet « Configuration » en fixe aussi le nombre. Chaque constante occupe sa propre fenêtre « Constante de langue N », avec le nom de la constante dans l'en-tête :

1. **Constante de langue** — le nom technique (par exemple, `_ACCESS`) utilisé dans le code PHP. Si vous changez le nom dans ce champ, l'éditeur écrit la constante sous le nouveau nom, et la constante à l'ancien nom reste dans les fichiers. Ici, on ne peut pas supprimer une constante d'un fichier.
2. Viennent ensuite les champs de traduction de cette constante, un par fichier de langue du dossier de cet ensemble de textes (Allemand, Anglais, Français, Russe, etc.).
3. **Traduction automatique (bouton OK)** — le bouton `OK` se trouve à droite du champ de chaque langue, sauf la langue source. L'onglet « Configuration » fixe la langue source. Le bouton prend le texte du champ de la langue source, demande une traduction et l'écrit dans le champ de sa langue à la place de ce qui s'y trouvait. Si le service n'a pas répondu ou a répondu sans traduction, le navigateur affiche la fenêtre « Le service de traduction n'a pas fourni de traduction. Réessayez plus tard ou traduisez à la main. », et le champ ne change pas. Dans un texte avec des balises HTML, chaque partie est traduite séparément, et une partie sans traduction reste dans la langue source. C'est votre navigateur qui demande la traduction au service externe MyMemory, le texte de la constante part donc vers ce service. Si une clé API est définie dans l'onglet « Configuration », le navigateur la transmet aussi au service. Si le champ de la langue source est vide, le bouton répond « Aucun texte à traduire n'a été trouvé ! » La traduction n'arrive dans les fichiers qu'après le bouton « Enregistrer ».
4. **Enregistrer** écrit la page dans tous les fichiers de langue du module et rouvre la même page. En cas de succès, le panneau d'administration répond « Les modifications ont été enregistrées avec succès. » Un champ vide n'efface pas la traduction. Le texte reste dans le fichier, et le formulaire nomme ces constantes dans l'avertissement « Une valeur vide n'est pas enregistrée, le texte précédent reste : … ». Les autres champs de la page sont alors écrits, même sans la réponse « Les modifications ont été enregistrées avec succès. » Le retour à la ligne est retiré de la valeur, car la valeur d'une constante est stockée sur une seule ligne. Chaque fichier est remplacé en entier ou pas du tout. Si le fichier d'une langue n'a pas pu être écrit, l'avertissement nomme cette langue, et les autres langues sont écrites. Un avertissement sur les droits s'affiche au-dessus du formulaire si PHP ne peut pas écrire dans le fichier.

Avant de passer à une autre page de constantes, cliquez sur « Enregistrer », car le passage par un numéro de page n'écrit pas les champs non enregistrés.

**Nouvelle constante.** Ouvrez la dernière page de constantes et remplissez une fenêtre vide. Saisissez le nom de la constante et ses textes, puis cliquez sur « Enregistrer ». Le nom s'écrit en lettres latines, en chiffres et avec le signe `_`, généralement avec `_` au début, par exemple `_MYTEXT`. Le formulaire n'écrit pas un nom qui contient une espace ou une lettre russe, et ne le signale pas. Après l'enregistrement, vérifiez que la constante est apparue dans la liste. La constante entre dans les fichiers des langues dont les champs sont remplis, et prend sa place alphabétique après l'enregistrement.

---

## 3. Configuration

Ici se règlent les paramètres de la traduction automatique et du confort de travail :

* **Clé API** — la clé du service MyMemory, délivrée par le service lui-même pour votre compte. Le bouton `OK` transmet la clé avec le texte, et MyMemory cherche alors aussi la traduction parmi celles enregistrées dans votre compte MyMemory. Le bouton fonctionne aussi sans clé. MyMemory décide de la quantité de texte traduite gratuitement par jour.
* **Langue source de la traduction** — la langue de base (de référence) (Russe par défaut). Le système demande à partir d'elle la traduction vers les autres langues (Anglais, Français, etc.).
* **Nombre de nouveaux champs de constantes de langue** — le nombre de fenêtres vides pour de nouvelles constantes sur la dernière page de constantes. Avec 0, il n'y a pas de fenêtre vide.
* **Constantes par page** — le nombre de constantes affichées sur une page. Laissez 100. Une page de plusieurs centaines de constantes a tant de champs que le serveur peut ne pas tous les accepter, et une partie des modifications de la page ne sera pas écrite.

Le bouton **« Enregistrer »** écrit les paramètres, et le panneau d'administration répond « Les modifications ont été enregistrées avec succès. » Si le fichier des paramètres n'a pas pu être écrit, il répond « Une erreur s'est produite lors de l'écriture du fichier ! » ou « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. », et les paramètres restent inchangés. Si un nombre sort des limites, il nomme le champ et les limites et n'écrit rien (voir le tableau à la fin de l'aide).

---

## 4. Fichiers de langue lors d'une mise à jour

Une mise à jour depuis le panneau d'administration (section « Mises à jour ») remplace entièrement les fichiers de langue de la version : ceux du noyau (`lang/`), du panneau d'administration (`admin/lang/`) et des modules livrés (`modules/<module>/lang/` et `modules/<module>/admin/lang/`). Les traductions corrigées d'une nouvelle version arrivent ainsi d'elles-mêmes sur le site. C'est pourquoi un avertissement jaune figure sur la page principale et dans l'interface de traduction.

* Les modifications faites ici dans ces fichiers disparaissent lors d'une mise à jour. Les anciens fichiers restent dans la sauvegarde de l'installation tant qu'elle est conservée ; on peut en reprendre les modifications à la main.
* Les fichiers de langue modifiés n'entrent pas dans la liste « Fichiers modifiés » de la page « Mises à jour » : la version les remplace sans rien demander.
* « Comparer les fichiers » sur la page « Mises à jour » montre un fichier modifié ici comme un fichier livré modifié — c'est attendu.
* La mise à jour ne touche pas les fichiers de langue des modules tiers absents de la livraison.

> [!NOTE]
> **Comment créer des contenus en plusieurs langues ?**
> L'éditeur de langues ne traduit que l'interface. Pour avoir des nouvelles entièrement en anglais, ouvrez la section « Catégories », créez-y la catégorie « International News » et choisissez l'anglais dans son champ « Langue ». Le champ « Langue » ne figure dans le formulaire de catégorie que sur un site multilingue. Ajoutez ensuite la nouvelle en anglais justement dans cette catégorie.

---

## Limites des champs numériques

Un champ numérique des paramètres n'accepte qu'un nombre compris dans ses limites. Le formulaire n'enregistre ni texte, ni signe moins, ni nombre hors limites. Il nomme le champ et ses limites, et tous les paramètres restent inchangés. Un champ vide reçoit la valeur d'une nouvelle installation. Ce sont 5 nouveaux champs et 100 constantes par page.

| Champ | De | À |
| --- | --- | --- |
| Nombre de nouveaux champs de constantes de langue | 0 | 1000 |
| Constantes par page | 1 | 1000 |
