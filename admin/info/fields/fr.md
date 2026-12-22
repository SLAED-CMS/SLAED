# Champs supplémentaires

La section **« Champs supplémentaires »** ajoute aux formulaires du site des champs personnalisés, sans modifier le code ni les modèles. Elle est réservée à l'administrateur avec un accès complet.

---

## 1. Onglets

Chaque onglet a son propre jeu de champs, 256 au plus par onglet :

* **Profil** — les champs du profil d'un utilisateur.
* **Forum** — les champs des sujets du forum.
* **Un onglet par type de contenu** — les champs des contenus de ce type, par exemple « Nouvelles » ou « Fichiers ».

Le bouton « Enregistrer » enregistre tous les onglets d'un coup et laisse ouvert le même onglet. En cas de succès, le panneau d'administration répond « Les modifications ont été enregistrées avec succès. » Si une seule définition est incorrecte, rien n'est enregistré. Le formulaire garde les valeurs saisies, sauf les cases à cocher « Supprimer » : il faut les cocher de nouveau. En haut apparaît la première erreur, avec l'onglet et le champ. La partie « Message d'erreur » ci-dessous explique comment la lire.

> [!NOTE]
> Les définitions du profil et du forum sont stockées dans `config/fields.php`, celles d'un type de contenu dans les paramètres du type lui-même. Si le type a été modifié entre-temps dans une autre fenêtre, son écriture est refusée avec un message qui le signale. Les champs du profil, du forum et des types écrits avant lui sont alors déjà enregistrés. Rechargez la page et refaites la modification du type refusé.

> [!WARNING]
> Tant que la mise à jour des données 8.0 n'est pas effectuée, la section est fermée à l'écriture et affiche un avertissement à la place du formulaire.

---

## 2. Paramétrage d'un champ

Chaque champ est un bloc replié sur toute la largeur. Son en-tête affiche le titre du champ, le type, la clé et la position, et à droite les étiquettes « Obligatoire », « Autoriser plusieurs valeurs » et « Actif ». Un clic sur l'en-tête ou sur l'icône « + » à sa droite déplie les lignes du bloc, avec l'intitulé à gauche et la valeur à droite, et le navigateur mémorise ce choix. Le dernier bloc, marqué « Ajouter », est vide : il sert à un nouveau champ. Il ne crée rien tant que la clé et le titre y sont vides tous les deux. Chaque enregistrement ajoute un seul champ par onglet. Après un enregistrement en erreur, les blocs s'affichent dépliés. Les champs du bloc :

| Champ | Ce qu'il définit |
|---|---|
| **Clé** | Le nom sous lequel les valeurs sont stockées : une lettre latine minuscule, puis des lettres latines minuscules, des chiffres ou des tirets bas, 32 caractères au plus. Non modifiable pour un champ déjà enregistré. |
| **Titre** | L'intitulé du champ dans le formulaire, obligatoire, 255 caractères au plus, sans balises HTML ni signes `<` et `>`. Une valeur qui commence par un tiret bas est lue comme une constante de langue. La constante doit se trouver dans le dictionnaire commun du site `lang/`. Le formulaire n'accepte pas une constante du panneau d'administration. |
| **Description** | Le texte d'aide sous le champ, 1000 caractères au plus. Les règles sont celles du titre, mais la description peut rester vide. |
| **Type** | Le genre de champ, voir le tableau ci-dessous. Non modifiable pour un champ déjà enregistré. |
| **Valeur par défaut** | La valeur que le formulaire place dans une nouvelle entrée tant que le champ n'est pas rempli. Les entrées déjà enregistrées ne changent pas. Elle doit passer les mêmes vérifications que la saisie de l'utilisateur. Pour un interrupteur, c'est `0` ou `1`, pour une liste la clé d'une option activée, pour plusieurs valeurs les clés des options activées séparées par des virgules. |
| **Limite inférieure** et **Limite supérieure** | Le sens dépend du type, voir le tableau ci-dessous. Les deux limites sont incluses dans la plage admise. La limite inférieure ne peut pas dépasser la limite supérieure. Un champ vide signifie qu'il n'y a pas de limite. |
| **Chiffres après la virgule** | Seulement pour un nombre décimal, obligatoire, de 1 à 18. Pour les autres types, laissez ce champ vide. |
| **Options** | Seulement pour une liste. Une option a une clé, un titre, une position et la case à cocher « Actif ». Une liste a besoin d'au moins une option, 256 options au plus. Pour une nouvelle option, remplissez les trois champs. La clé suit les règles de la clé du champ, la position est un nombre entier. Le formulaire affiche chaque fois trois lignes vides pour les nouvelles. La clé d'une option enregistrée ne change pas. Une telle option ne peut pas être supprimée, seulement désactivée. Avant de désactiver une option, retirez sa clé du champ « Valeur par défaut », sinon le formulaire répond par l'erreur `.default`. Pour les autres types, laissez vides les lignes des options. |
| **Obligatoire** | Le formulaire n'accepte pas de valeur vide. Un champ désactivé ne peut pas être obligatoire. |
| **Autoriser plusieurs valeurs** | Seulement pour une liste. |
| **Activer ?** | Un champ désactivé est masqué, mais ses valeurs sont conservées. Pour un nouveau champ, la case est cochée. |
| **Position** | L'ordre des champs dans le formulaire, un nombre entier. Les champs de même position suivent l'ordre alphabétique des clés. Pour un nouveau champ, le formulaire propose lui-même la dizaine suivante : 10, 20, 30. Il reste ainsi de la place entre les champs pour en insérer. |
| **Supprimer** | Seulement pour un champ enregistré. Le champ disparaît du formulaire. Sa valeur est effacée du profil, du sujet du forum ou du contenu la prochaine fois que cette entrée est enregistrée. |

### Types et limites

| Type | Sens des limites |
|---|---|
| **Une ligne** | Le nombre de caractères, 4096 au plus |
| **Zone de texte** | Le nombre de caractères, 262144 au plus |
| **Liste déroulante** | Le nombre d'options choisies, 64 au plus, et seulement avec plusieurs valeurs |
| **Interrupteur : oui ou non** | Pas de limites |
| **Nombre entier** | La valeur elle-même |
| **Nombre décimal** | La valeur elle-même |
| **Date : année-mois-jour** | La date elle-même |
| **Date : année-mois-jour heures:minutes** | La date et l'heure elles-mêmes |
| **E-Mail** | Le nombre de caractères, 254 au plus |
| **Lien** | Le nombre de caractères, 2048 au plus |

Un champ de type « Lien » accepte une adresse complète avec `http://` ou `https://`, ou un chemin depuis la racine du site qui commence par `/`, par exemple `/files/moduli`. L'adresse ne doit pas contenir d'espaces.

Une limite du nombre de caractères est un nombre entier. La limite inférieure commence à 0, la limite supérieure à 1. Dans une limite d'un nombre décimal, un point sépare la partie décimale, et elle n'a pas plus de chiffres que n'en fixe le champ « Chiffres après la virgule ». Une limite de date s'écrit `2026-01-31`, une limite de date avec l'heure `2026-01-31 18:30:00`. Pour un interrupteur et pour une liste à une seule valeur, laissez vides les deux limites.

---

## 3. Message d'erreur

Un refus se présente ainsi : « Les définitions ont été refusées, première erreur : account: field1.options.max ». Avant le premier deux-points figure l'onglet. Pour l'onglet « Profil », c'est `account`, pour l'onglet « Forum » `forum`, pour l'onglet d'un type de contenu `node.` suivi du nom du type. Après le premier deux-points figurent la clé du champ et ce qui y est incorrect :

| Terminaison | Ce qu'il faut vérifier |
|---|---|
| seulement la clé du champ | La clé ne suit pas les règles ou se répète dans l'onglet. |
| rien après l'onglet | Le nouveau champ a un titre, mais sa clé est vide. |
| `.title` | Le titre du champ ou de l'option. |
| `.intro` | La description. |
| `.sort` | La position du champ ou de l'option. Il faut un nombre entier. |
| `.default` | La valeur par défaut ne passe pas les vérifications du champ. |
| `.req` | « Obligatoire » est coché pour un champ désactivé. |
| `.multi` | « Autoriser plusieurs valeurs » est coché pour un champ qui n'est pas une liste. |
| `.options.min`, `.options.max` | La limite inférieure ou supérieure. |
| `.options.scale` | Les chiffres après la virgule. |
| `.options.items` | Les options. La liste n'en a aucune, elle en a plus de 256, ou elles sont remplies pour un autre type. Si la clé d'une option suit, l'erreur est dans cette option. |
| `fields` | L'onglet a plus de 256 champs. |
| `form` | Le formulaire n'est pas arrivé entier au serveur. Rechargez la page et recommencez. |

Autres réponses à l'enregistrement :

* « Le type Node … a été modifié entre-temps par un autre enregistrement, rien n'a été écrit. Rechargez la page et répétez la modification. » — le type de contenu a été modifié dans une autre fenêtre.
* « Le type Node … a refusé la modification, rien n'a été écrit. » — le type de contenu n'a pas accepté ses champs.
* « Une erreur s'est produite lors de l'écriture du fichier ! » — les paramètres n'ont pas pu être écrits sur le serveur.
* « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » — un enregistrement précédent des paramètres s'est interrompu.
* « Le jeton de sécurité ne correspond pas ! » — le formulaire est périmé. Rechargez la page et recommencez.
