# Administration

In the section **Administration** you create the accounts of those who sign in to the control panel. An administrator with full access sees the whole panel, the others get only the modules marked in their profile.

The accounts of administrators are kept apart from the users of the site. An administrator signs in to the panel with their nick and password, and they need no profile of a site user for that. Only an administrator with full access opens this section. It has three tabs: "Home", "Add" and "Help".

What the section does:

* Creates, edits and deletes accounts.
* Sets the access rights finely, from one module up to full access to everything (the checkbox "Full access").
* Sends the access data (nick and password) to the e-mail of a new member of the team.
* Gives each administrator their own content editor and language of notices.

---

## 1. Home (the list of administrators)

The start screen shows a table of all administrators registered in the system.

* **Columns** — "Nickname", "Rank", "E-Mail", "Language", "Access" and "Options". The address in the column "E-Mail" opens a letter in the mail program. The column "Language" holds "All" if the administrator has no language set.
* **Access** — the header and the rows hold a shield icon, and a hint gives the word. A violet shield with the hint "Full access" is an administrator with full access. A green one with the hint "Administrator" has at least one permission. A grey one with the hint "None" has no permissions.
* **Details** — the icon `(i)` next to the nick shows the date of registration and of the last visit on hover.
* **Options** — the button with three dots (hint "Editor") opens two actions. "Full editing" opens the form of the profile, and "Deleting an object" deletes the profile for good.
* **Deleting** — the panel asks "Delete "nick"?" and after the consent answers "The object was deleted successfully." Your own account cannot be deleted, and the panel answers "You cannot delete the current administrator account." The last administrator with full access cannot be deleted either, and the answer is "You cannot delete or demote the last administrator with full access".

---

## 2. Adding and editing

The form for adding or changing a profile is split into blocks and holds both required and helper fields.

### The main data of the profile

| Field | Description |
|---|---|
| **Nickname** | The unique name (login) for signing in to the control panel, up to 25 characters. The signs `"`, `'`, `.`, `:`, `;`, `/` and `*` are not allowed in it. When adding, the field suggests the nicks of site users after a few typed characters. |
| **Rank** | A role, specialty or position (such as Chief editor, Comment moderator, SEO specialist). Up to 50 characters. |
| **E-Mail** | A personal e-mail, a required field. Two administrators with one address are not saved. Notices and the letter with the access data come to this address. The panel has no password recovery by mail: an administrator with full access sets a new password in this form. |
| **Link** | The personal site, blog or work resource of the administrator. |
| **Password** and **Repeat password** | Set on creation. Both fields must match and be no shorter than the setting "Minimum password length" of the section "Users" says. *When editing a profile, the field may stay empty if the password need not change, and the old password is kept.* |

### Technical and system settings

| Field | Description |
|---|---|
| **Receive mail and notifications?** | With "Yes" the administrator gets letters about new content and comments. An administrator with full access gets them for all modules, the others only for the modules of their permissions. The contact module offers such administrators to a visitor as recipients of a letter, if this is on in its settings. |
| **Editor** | The personal content editor of this administrator (Plain Plus / Markdown / visual HTML) that opens for them when they publish news, articles and other content. The main configuration (section "Preferences") has no choice of the editor of administrators, it sets only the editor of users. If no editor is chosen, one is set automatically (`plain` by default). The administrator also changes it on the fly, in the window "Options" of the panel, row "Editor". |
| **Language** | The field shows only while the site is multilingual. It sets the language version of the site by which the administrator gets notices and in whose contact form they are shown. The language of the panel is not set here. Each administrator chooses it in the window "Options" of the panel, row "Language". |
| **Full access** and **Permissions** | The rights of the administrator, described in part 3. |

### Content editor: which to choose

Each administrator chooses the editor in the field **Editor**. Five content editors are available. The list of the field gives their full names: "Plain Plus", "TOAST UI Markdown 3", "CodeMirror 6", "TinyMCE 8 Community" and "CKEditor 5".

| Editor | What it is | Who it suits |
|---|---|---|
| **Plain Plus** | A plain text field without add-ons. Markup goes through Markdown and special tags. | Those who write fast or put the markup in by hand. |
| **TOAST UI** | A Markdown editor with two modes, **Markdown** (the source) and **HTML WYSIWYG** (visual). Both modes save Markdown. | The universal choice: both visual and in the source. |
| **CodeMirror** | A source editor with Markdown highlighting, search and folding. It keeps Markdown, as TOAST UI does. | Those who write Markdown by hand and want to see the markup. |
| **TinyMCE** | A visual WYSIWYG editor that keeps ready HTML. | Those used to editing as in a word processor. |
| **CKEditor** | A visual WYSIWYG editor that keeps ready HTML. | An alternative to TinyMCE. |

> [!NOTE]
> Plain Plus, TOAST UI and CodeMirror save the text as it is typed. The site turns Markdown markup and special tags into formatting when it shows the page. The signs `<` and `>` in such a text show as ordinary signs, not as HTML. TinyMCE and CKEditor save ready HTML. The full description of the formats of storage and processing is in the help of the section "Preferences", part "Content editors".

**Raw HTML in Plain Plus, TOAST UI and CodeMirror.** Arbitrary HTML goes into these modes with the paired special tag **usehtml**. The opening tag `[usehtml]` stands before the piece, and the same closing tag (with a slash before the word) after it. In TOAST UI the button "HTML" of the toolbar inserts this tag. Next to it, the button "PHP" inserts the paired tag **usephp**, which runs PHP code on output. Both tags are available only to an administrator with full access. For the others they are cut out on saving, and the buttons do not show on the toolbar.

**Markup available in content.** The set is the same for all editors, because one parser reads it on output: Markdown (CommonMark with the GFM extensions) and the special tags of SLAED. Emoji are ordinary characters of the text.

* **Everyone, visitors included** — Markdown, `[hide]`, `[tabs=N]` with `[tab=…]` and `[attach=…]`
* **An administrator with full access** — also `[usehtml]`, `[usephp]` and `[block=ID]`

The tag `[block=ID]` shows on the site the block with this number from the section "Blocks and banners", if it is on. For other authors `[usehtml]`, `[usephp]` and `[block=ID]` are cut out on saving.

A poll is tied to content by the field "Polls" in the form of adding, and it shows as a block above the text. An administrator with full access puts a poll anywhere in the text. For that they insert a voting block with the tag `[block=ID]`.

To show a tag as an example rather than run it, put it in backticks: code is read before the special tags.

The full table with all forms of writing, parameters and limits is in the help of the section "Preferences", block "Content markup".

**Automatic choice and change.** If no editor is chosen, `plain` applies. The editor can be changed at any time, here in the profile or in the window "Options" of the panel, row "Editor". A change affects only new saves, and saved content is not converted.

### Notice by e-mail

The panel can itself send a new administrator a letter with the nick and the password.

* **Message text** — a ready greeting with the substitutions `[login]` and `[pass]`. On sending, the nick and the password from the form take their place. The text is edited right in the form, in a plain text field, and the markup of the letter is Markdown.
* **When to use it** — when you add a new editor or moderator. Create the profile, type the password and tick the checkbox, and the panel sends a letter with the data for signing in.
* **How to turn it on** — the checkbox "Send a notification to the user's E-Mail?" opens the field "Message text". After saving, the panel answers "The message has been sent to the user's E-Mail!"
* **The login address** — the ready text holds only the nick and the password. Add the address of the panel to the text yourself.

> [!WARNING]
> If the option "Send a notification to the user's E-Mail?" is chosen while **editing** an existing profile, the letter leaves only together with a new password. The database keeps the old password as a one-way hash, and it cannot be put into `[pass]`. Without a new password the save passes without a letter.

### Saving and refusals

The button "Save" writes the profile, and the panel answers "Changes were saved successfully." On a refusal the form opens again with a list of causes. When adding, what was typed stays in the fields. When editing, the fields return to the saved values.

| Message | Cause |
|---|---|
| "Please fill in all required fields!" | The nick is not filled in. |
| "The nickname contains characters that are not allowed!" | The nick holds a sign that is not allowed. With an empty nick this message stands together with the previous one. |
| "The user already exists!" | Another administrator has this nick. |
| "This E-Mail address is already registered!" | Another administrator has this address. |
| "The E-Mail address is invalid!" | The address is not written as `email@domain.com`. |
| "You have not entered or repeated the password!" | Only one of the two password fields is filled, and when adding, none. |
| "The passwords you entered do not match!" | The password and its repeat differ. |
| "Minimum number of characters in the password" | The password is shorter than the number the message names. |
| "You cannot remove full access from your current administrator account" | You removed the tick "Full access" in your own profile. |
| "You cannot delete or demote the last administrator with full access" | The tick "Full access" is removed from the only administrator with full access. |
| "Security token mismatch!" | The page is out of date. Reload it and repeat. |
| "Error" | The database did not accept the entry. Save again. |
| "Nothing found" | The profile is already deleted, for example by another administrator. |

---

## 3. Access rights (Permissions)

The list "Permissions" of the form holds all modules of the site that have a section of their own in the panel. A new module (such as a Shop) shows in the list by itself, and a deleted one disappears. The hint at a name shows the name of the module.

To give access, tick the checkboxes of the modules the person should work with. On the home page of the panel and in the menu they see only their own sections.

The permissions of the section "Content" stand at the end of the list. The checkbox "Node types and their settings" opens the whole section with the types, and the checkbox of a type opens the content of that type only. The system sections of the panel (groups, administrators, security, logs and other sections without a module) are open only to an administrator with full access. To other administrators they answer with the error page 404, and their requests to them write nothing.

> [!TIP]
> **Suspending for a time.** You can take all sections from an administrator for a time without deleting the profile, such as during their holiday or an inquiry. For that open the editing and remove all ticks of the allowed modules and "Full access". They can still sign in to the panel but see no section in it. To close the sign-in itself, give them a new password or delete the profile.

### The option "Full access"

While this checkbox is ticked, the checkboxes of single modules do not work. The administrator gets access to all sections of the panel, system ones included, such as "Preferences" and "Database".

---

## 4. Signing in and the session

The administrator opens the address of the panel, types the "Nickname" and the "Password" and presses "Sign in".

* **Wrong data** — the form answers "Incorrect login! Please try again..."
* **Limit of attempts** — after 5 failed attempts under one nick, the sign-in under it from this address closes. After 30 failed attempts under any nicks, the whole sign-in from this address closes. The form answers "Too many failed attempts. Please try again in 15 minutes." The time runs from the first failed attempt. A successful sign-in resets the count of its nick.
* **Captcha** — it shows in the login form by the setting "Captcha at administrator login" of the section "Security". If the check fails, the form answers "The check for a real user has not been passed." and asks to send it once more.
* **One address** — the session is tied to the address the sign-in came from. A sign-in under the same account from another address ends the session already open.
* **A change of the nick or the password** — after it the administrator signs in anew. This concerns your session too, if you change your own profile.
* **Idle time** — the panel ends a session without actions by the setting "Administrator session idle limit, in minutes" of the section "Security".
* **The first administrator** — while the system has no administrator at all, the address of the panel shows the form "Administration setup". It creates an administrator with full access. The switch "Create a normal user?" with "Yes" creates a user of the site with the same nick and password. If the site already has a user with this nick, their account is deleted and created anew: the avatar and the other data of the former profile are not kept. To leave the existing user as they are, choose "No".

---

## 5. Security of accounts

> [!IMPORTANT]
> **Separate accounts.** Administrators and users of the site are kept apart. The form of this section does not create a user of the site, and a registration on the site gives no rights in the panel.

> [!CAUTION]
> **Basic protection.** In the section **Security** you can set the "Additional administrator login" and the "Additional administrator password". Then the panel asks for them through HTTP authorization before its own login form. Give them to each new administrator, or they will not reach the login form.

> [!CAUTION]
> **A change of the URL.** If the login file of the panel is renamed in the section "Security" (such as `admin.php` into `my_office.php`), the panel does not open at the former address. The letter with the access data holds no login address. Be sure to give the new address to each administrator in person.
