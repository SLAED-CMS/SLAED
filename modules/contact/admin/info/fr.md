# Contact

La section **« Contact »** règle la page par laquelle un visiteur écrit à l'administration du site. L'e-mail du visiteur arrive dans la boîte de réception de l'administrateur. La section a deux onglets : « Configuration » et « Aide ».

---

## 1. Configuration

Deux paramètres figurent dans la fenêtre « Général ». Le bouton **« Enregistrer »** se trouve sous la fenêtre.

| Champ | Ce que c'est |
|---|---|
| **Contacter tous les administrateurs ?** | « Oui » ajoute au formulaire du site la liste « Destinataire ». Avec « Non », il n'y a pas de choix, et l'e-mail part vers l'adresse du site |
| **Informations de contact** | Le texte que la page affiche au-dessus du formulaire. On y écrit les horaires, le téléphone, l'adresse postale |

**Qui figure dans la liste « Destinataire ».** La liste contient les administrateurs qui ont activé « Recevoir des e-mails et des notifications ? » dans leur profil. Sur un site multilingue, le visiteur voit les administrateurs de sa langue et les administrateurs sans langue. S'il n'y a aucun administrateur de ce genre, le formulaire n'a pas de champ « Destinataire », et l'e-mail part vers l'adresse du site.

**Adresse du site.** C'est le champ « E-Mail de l'administrateur » des paramètres généraux du site.

**Informations de contact.** Le texte s'écrit en Markdown, et le HTML se place dans `[usehtml]`. Les balises `[usehtml]`, `[usephp]` et `[block=id]` ne sont conservées que pour l'administrateur avec un accès complet ; pour les autres administrateurs, le formulaire les retire. Le texte peut contenir 65 535 octets, soit environ 65 000 lettres latines ou 32 000 lettres cyrilliques. Le formulaire n'enregistre pas un texte plus long et indique la limite. Quand le champ est rempli, la page du site s'appelle « Informations de contact ». Quand il est vide, elle s'appelle « Contact ».

En cas de succès, le panneau d'administration répond « Les modifications ont été enregistrées avec succès. » Si le fichier des paramètres n'a pas pu être écrit, il répond « Une erreur s'est produite lors de l'écriture du fichier ! » La réponse « Une opération de configuration a été interrompue. Les nouveaux enregistrements de configuration sont refusés jusqu'à sa restauration. » signifie qu'un enregistrement précédent des paramètres du site s'est interrompu, et que le site n'en accepte pas de nouveaux pour l'instant.

---

## 2. Formulaire du site

Le visiteur voit les informations de contact, et le formulaire en dessous.

| Champ | Ce que c'est |
|---|---|
| **Destinataire** | Le choix de l'administrateur. La ligne affiche son pseudo et son rang. Le champ n'est pas toujours présent, voir la partie 1 |
| **Votre nom** | Le nom de l'expéditeur, 25 caractères au plus |
| **Votre E-Mail** | L'adresse à laquelle l'administrateur répondra |
| **Message** | Le texte de la demande |

Pour un utilisateur connecté, le formulaire remplit de lui-même le nom et l'adresse de son profil. À un invité, le formulaire montre un captcha si le captcha est activé et si « Protéger les formulaires de contact et de recommandation » est activé dans ses paramètres. Le captcha ne vérifie pas un utilisateur connecté. Le bouton **« Envoyer »** envoie le formulaire.

---

## 3. Vérifications à l'envoi

Le site vérifie le formulaire en entier. Si une seule vérification échoue, l'e-mail ne part pas. Le formulaire affiche tous les refus à la fois et garde ce qui a été saisi dans les champs.

| Réponse du formulaire | Cause |
|---|---|
| « Erreur » | Le code de sécurité du formulaire ne correspond pas. Rechargez la page et envoyez de nouveau le formulaire. La même réponse arrive quand la file d'attente des e-mails n'a pas accepté l'e-mail, par exemple si le destinataire n'a pas d'adresse. La cause est alors écrite dans le journal `error_site.log` de la section « Journaux », et le texte du visiteur reste dans le formulaire |
| « Vous n'avez pas indiqué votre nom ! » | Le champ « Votre nom » est vide |
| « Le champ de texte est vide ! » | Le champ « Message » est vide |
| « Le texte est plus long que ce champ ne peut contenir » avec la limite | Le message dépasse 65 535 octets, soit environ 65 000 lettres latines ou 32 000 lettres cyrilliques |
| « L'adresse E-Mail est invalide ! » avec une explication | L'adresse ne ressemble pas à une adresse e-mail, commence par `www.` ou contient une espace |
| « La vérification anti-robot a échoué. Envoyez le formulaire encore une fois et, si le refus se répète, contactez l'administration du projet. » | Le captcha n'est pas passé |

---

## 4. L'e-mail et sa livraison

Quand l'e-mail est entré dans la file d'attente des e-mails, la page répond « Merci, votre message a été envoyé ! » et ouvre la page d'accueil du site au bout de 5 secondes.

**Qui reçoit l'e-mail.** Si la liste « Destinataire » est activée, l'e-mail part vers l'adresse e-mail du profil de l'administrateur choisi. Le premier élément de la liste est le nom du site. Si le visiteur n'a pas changé le choix, l'e-mail part vers l'adresse du site. Il y part aussi quand le formulaire n'a pas de champ « Destinataire ».

**Ce que contient l'e-mail.** L'objet de l'e-mail se compose du nom du site et du mot « Contact ». Le texte contient « Nom de l'expéditeur », « E-Mail de l'expéditeur » et « Message ». En dessous, le site ajoute « Adresse IP », « Navigateur » et « Hachage du navigateur » du visiteur.

**Comment répondre.** L'e-mail est envoyé depuis l'adresse du site, et non depuis celle du visiteur. L'adresse du visiteur figure dans l'e-mail comme adresse de réponse. C'est pourquoi le bouton « Répondre » du logiciel de messagerie écrit directement au visiteur.

**Comment l'e-mail est livré.** Le site n'envoie pas l'e-mail tout de suite. Il le place dans la file d'attente commune des e-mails, avec la priorité la plus haute. La tâche `maildrain` traite la file. La file réessaie un envoi qui a échoué. L'état de l'e-mail se voit dans la section « Courrier », onglet « File d'attente » ; sa colonne « Module » affiche `contact`.

Pour un utilisateur connecté, l'envoi compte dans le système de points comme l'action « Message ou demande ».

> [!IMPORTANT]
> Si la tâche `maildrain` est désactivée ou ne se lance pas, les demandes des visiteurs s'accumulent dans la file et n'arrivent pas à l'administrateur.

> [!TIP]
> Vous pouvez répartir les demandes, par exemple envoyer les « Questions techniques » à un administrateur et les « Questions de paiement » à un autre. Pour cela, activez l'option « Contacter tous les administrateurs ? » et vérifiez que chaque administrateur a une adresse e-mail correcte dans son profil et « Recevoir des e-mails et des notifications ? » activé.
