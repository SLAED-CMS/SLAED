# Users

In the section **Users** the administrator keeps the accounts of the members of the site and sets up registration, avatars and the login through Google and Microsoft.

---

## 1. User management (Home)

The home tab holds the list of all registered members.

### Table of members

* **Columns** — "No.", "Nickname", "IP address", "E-Mail", "Registration" and "Options".
* **Hints** — the sign `(i)` before a nickname opens a hint. It holds the "Browser hash", "Last visit", "Special group", "Site", "Gender" and "Points" of the member.
* **Quick search** — the search goes by one field, and "Nickname" is chosen first. The list "Search" also holds "No.", "E-Mail", "IP address", "Link" and "Points". Choose a field and enter a value. "Link" searches by the site address from the profile. "Points" shows those who have no fewer points than the number entered. The other fields find an entry by a part of the value.
* **Options** — the column "Options" opens the actions of a row. "Full editing" opens the form of the member, and the key E on the row under the cursor opens it too. "OAuth links" shows the external services linked to the member. "Ban IP address" is present when the address of the member is known. "Deleting an object" deletes the account.
* **Special group** — the nickname of a member of a special group carries a purple chip with its name. The nickname shows whole, and a long group name is cut with an ellipsis. The full name is in the hint of the chip. In the view "Full" and in the cards the chip moves under the nickname whole. The list **Special group** in the filter shows only its members. The choice applies at once and combines with the search.
* **Mail, visit, contribution and points** — four more lists of the filter narrow the selection and combine with the search and the special group. **E-Mail** "Undeliverable" leaves those whose address is in the section "Mail" on the tab "Bounces". **Last visit** with the choice "Over a year ago", "Over 5 years ago" or "Over 10 years ago" counts from the last visit. For someone who has never visited, the count goes from the registration date. "Never" leaves those who have never visited. **Contribution** counts the comments, forum posts and content entries of the member together, and its values are "No", "Up to 5" and "Up to 20". The list **Points** has the values "Up to 100", "Up to 500" and "Up to 1000". The choice applies at once.
* **Banning an address** — the column "IP address" holds the address from which the member last logged in. The action "Ban IP address" opens the section "Security" with this address in the ban form. The address is banned after that form is saved.

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks the row, and the checkbox in the header marks the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action goes to the server after 10 seconds, and until then the button "Undo" in the notice cancels it. The tab "New" and the list of OAuth links work the same way. There is one action, **Delete**, and for each marked entry it does the same as deleting from the row menu.

**All pages.** When the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is all rows of the current search. The chosen action then goes to the server after the same 10 seconds, in portions of 100 rows. The line above the table shows "Processed X of N". The button "Pause" stops and resumes the work, and "Clear selection" returns the choice to the page. Rows that appeared after the list was shown are not touched. A closed tab stops the work, and what is already processed stays.

**What a deletion removes.** The account, its favorites, OAuth links, the profile address and the uploaded avatar. Comments stay on the site without the name of the author. Private messages disappear from the folders of the deleted member and stay with the other side. The forum topics and posts and the content entries of the member stay on the site. A deletion cannot be undone. After it the panel answers "The object was deleted successfully."

**Abandoned accounts.** Choose "Undeliverable" in the list "E-Mail", "Over 5 years ago" in the list "Last visit" and "No" in the list "Contribution". Then mark the rows you need or the whole selection through "Select all N" and choose "Delete".

### Editing a profile

In the form "Full editing" the administrator changes any data of the member. The profile address is built from the nickname, for example `/users/john`, so a new nickname moves the address too. The former address answers with a 301 redirect to the new one forever and does not go to the next owner of this nickname.
> [!IMPORTANT]
> The tick **Send a notification to the user's E-Mail?** opens the field "Message text" with a ready letter. The letter goes only together with a new password. When editing without a new password the letter does not go, because there is nothing to put into `[pass]`. In the text `[login]` is replaced with the nickname, and `[pass]` with the new password. After sending, the panel answers "The message has been sent to the user's E-Mail!".

---

## 2. Adding a new user

On the tab **Add** the administrator registers a member personally. The form consists of five windows: **User**, **Account**, **Settings**, **Points and warnings** and **Notice**. When editing, the header of the window "User" shows the nickname. "Nickname", "E-Mail", "Password" and "Repeat password" are required. The password is checked the same way as at the registration on the site. Both fields must be filled in, match and be no shorter than the number from the setting "Minimum password length" of this section. When editing, empty password fields keep the former password.

The windows hold these fields.

* **User** — "Nickname" up to 25 characters, "E-Mail", "Password" and "Repeat password" up to 25 characters, "Rank", "Special group" and the date "Registration". A special group is created first in the section "Users Groups".
* **Account** — "Site URL", "Occupation", "Location", "Interests", "Date of birth", "Gender", the additional profile fields and "Signature". The field "Avatar" with the file name of the avatar is present only for a member with an avatar. Erase the name and save the form to remove the avatar.
* **Settings** — "Allow other users to see my E-Mail?", "Receive the newsletter by E-Mail?", "Theme", "Language" and the own menu. The field "Language" is present only on a multilingual site.
* **Points and warnings** — the balance "Points", five fields "Warning" and the switch "Have a moderator check the user's messages?". A warning is a short text for the member, for example "Flood in the weather topic". The site shows the warnings as a list in the profile of the member and in the hint at their name. An empty field is not saved. The sign `|` and HTML tags are removed from the text.
* **Notice** — the tick "Send a notification to the user's E-Mail?" and the text of the letter.

More about four of them.

* **Own menu** — the switch "Enable the personal menu?" turns on the personal menu of the member. Its links are written in the field "Own menu" in Markdown. The menu shows to the member in a side block on all pages of the site. The switch starts to work after the next login of the member to the site.
* **The points system (Points)** — the balance is shown read-only. You can change it with the field "Change of the balance, with a sign". The reason must be written next to it, in the field "Reason of the change". The field takes a whole number from -1000000 to 1000000 other than zero, for example `50` or `-20`. The correction is written to the points journal with the name of the administrator. Both fields are present only when editing a member. No plus is put before a number. The reason is written as plain text of up to 255 characters, without markup. You cannot take off more than the balance holds. The rules of awarding and the journal are described in the help of the section "Users Groups".
* **Message moderation** — the switch "Have a moderator check the user's messages?". With "Yes", each publication of the member, for example a comment or a forum topic, appears on the site only after a moderator checks it.
* **Themes** — the field "Theme" is present when "Allow changing the theme?" is on in "Preferences" and the site has accepted more than one theme. In it the personal theme of the member is chosen.

**Refusals of the form.** The form returns with the data entered and a message. The password fields are empty then, and the password is entered again.

* "Please fill in all required fields!" — the nickname or the E-Mail is not filled in.
* "The E-Mail address is invalid! Please use the standard format (email@domain.com)" — the address is written with a mistake or is longer than 255 characters.
* "The user already exists!" and "This E-Mail address is already registered!" — the nickname or the address is taken by a member or by a request from the tab "New".
* "The nickname contains characters that are not allowed!" — the nickname holds a forbidden character.
* "You have not entered or repeated the password!", "The passwords you entered do not match!" and "Minimum number of characters in the password" with a number — the password did not pass the check.
* "The change of the balance must be a whole number from -1000000 to 1000000 other than zero, and it needs a reason." — a wrong number or an empty reason.
* "This balance correction was already saved. Check the balance; sending the form again books a new correction." — the same form was sent a second time.
* "The balance was not changed: the points subsystem refused the correction." — the other fields of the form are saved, but the balance did not change.

---

## 3. New

The tab gathers the registration requests that are not activated yet. A request appears after the registration form on the site and waits until the visitor opens the link from the letter or presses the activation button. While there are no requests, the tab answers "All checked: the queue is empty."

The list has the columns "No.", "Nickname", "E-Mail", "Code", "Registration" and "Options". The search goes by the field "Nickname" or "E-Mail". The administrator can:
* **Activate** — opens the activation page of the site, and the request becomes an account.
* **Deleting an object** in the row menu and **Delete** for marked rows — remove the request, for example a spam registration. The panel answers "The object was deleted successfully."

> [!IMPORTANT]
> A request is valid for 24 hours. The site deletes requests older than a day at the next activation of any request, and they can no longer be activated. Until the deletion the nickname and the E-Mail of the request are taken, and a new registration with them is refused. To free them at once, delete the request.

---

## 4. Module preferences

The tab sets the rules for avatars, registration, login and profiles. It has two windows, "Avatar" and "Registration, sign-in and profile", and one button "Save" for both.

### The block "Avatar"

* **Allow uploading avatars to the server?** — lets a member upload their own image. With "No" the member keeps the gallery of ready avatars, and a moderator of the section uploads an image even with "No".
* **Avatar folder below `uploads/`** — the folder for uploaded avatars, `avatars` in the shipment. The files of this folder are open by a direct address. It is the name of one folder of Latin letters, digits, `_` and `-`. A name with other characters is not saved, and the former folder stays.
* **Allowed image formats** — the extensions separated by commas without spaces, for example `jpg,jpeg,gif,png`. On saving, everything except Latin letters, digits and commas leaves the list. An empty list becomes `gif,jpg,jpeg,png`.
* **Size of one file** — the limit of the weight of the file sent, in megabytes. A fractional value is written with a dot, for example `0.5`. The weight is compared before the image is scaled down, so a limit of 5 MB passes a usual phone photo, and a heavier file is refused by its weight.
* **Maximum image width** and **Maximum image height** — the bounds of an avatar in pixels. A larger image is scaled down to them at the upload, keeping the proportions. An animation larger than the bounds is refused. The details are in the help of the section "File Manager", the part "An image larger than the bounds".
* **Directory quota** — the limit of the sum of files in the avatar folder, in megabytes. An upload with which the folder would exceed the quota is refused with the message "Directory quota" and its size. The avatar file window in the profile shows how much is taken.

**The former avatar is deleted from the disk.** This happens when a member uploads a new avatar, chooses a ready one from the gallery, or when the account is deleted. Ready avatars of a theme are never deleted. A file another member uses also stays, and so does an image with an old name that the site did not give.

### The block "Registration, sign-in and profile"

* **Minimum password length** — from 3 to 10 characters. A shorter password at the registration and at a change is refused with this number. A password the system gives itself is no shorter than 12 characters.
* **Greeting for guests** — "Sign-in form" puts the fields of nickname and password into the header of the site. "Link to sign-in and registration" leaves one link "Sign in or register" there.
* **Register without E-Mail confirmation?** — with "Yes" the site shows the nickname, the password and the button "Account activation" right after the registration form. With "No" the visitor gets a letter with an activation link, which is valid for 24 hours. If the visitor did not enter a password, the site gives one itself.
* **Identify the user by the last IP address?** — with "Yes" the login works only from the address the member logged in from. From another address the site does not recognize them until they log in again. Members with a changing address (a mobile network) will have to log in often.
* **Enable registration of new users?** — with "No" the registration page answers "Registration of new users is disabled!". A new account through Google or Microsoft is not created either, but linking an external service to an existing account works. The administrator adds members on the tab "Add" even with "No".
* **Allow changing the theme?** — with "Yes" the profile settings get a choice of theme from those the system has accepted.
* **Show profiles to registered users only?** — with "Yes" a guest does not open profiles and does not see links to them. Profiles are open to members and to moderators of the section.
* **Require users to accept the rules on registration?** — with "Yes" the registration form shows the text from the field "Registration rules" and the tick "I accept the terms of use". Without the tick the site answers "You must accept the rules and terms of use!".
* **Forbidden names and Forbidden E-Mail addresses** — the values are written separated by commas. On saving, spaces are removed and letters become lower case. A registration with such a nickname or address is refused with "This name may not be used!" or "This E-Mail address may not be used!". The nickname and the address are compared whole, so a whole mail domain cannot be forbidden this way.

The button "Save" answers "Changes were saved successfully." Refusals on saving:

* **"The field "…" takes a number from … to …."** A number outside the limits, see the table at the end of the page.
* **"Security token mismatch!"** The form is outdated. Open the tab "Preferences" again and save once more.
* **"An error occurred while writing the file!"** The file `config/users.php` is closed for writing.
* **"A configuration operation was interrupted. New configuration saves are refused until it is restored."** The former saving of the site settings broke off, and the site does not take new ones yet.

> [!NOTE]
> These settings have no number of entries per page. The lists of the site take the number of their module or the common number of the site, and the lists of the panel take the common number of the panel. Both numbers are set in "Preferences", in the window "Lists and live blocks".

---

## 5. Login through Google and Microsoft (OAuth)

A visitor logs in and registers on the site with one button, through their Google or Microsoft account. The site does not get the mail password, because the login goes by the OAuth2/OIDC protocol with PKCE. The buttons "Sign in via…" appear by themselves in the login form, in the header of the site and in blocks, when at least one configured provider is on.

Only an administrator with full access sets up the switches and the keys of the providers, in the section "Security", on the tab "OAuth". It also describes how to get the keys.

### How it looks for a visitor

* **The first login** — after the confirmation at the provider the visitor chooses to **link** the login to their existing account or to **create a new** account. To link, they enter the login and the password of the site once. For a new account the name is filled in automatically, and it can be changed. A new account is created only when registration is on. Forbidden names and addresses from "Preferences" work here too.
* **Repeated logins** — one button, and the visitor is in their account at once.
* **An account without a password** — an account created through an external service has no password. The member can set a password through "Password recovery", and the link for it comes to the E-Mail. The E-Mail is saved only if the provider confirmed that it is genuine.
* **Managing the links** — in the profile settings, on the tab "External services". There you see which services are linked, and you can link more or unlink. The system does not let you unlink the last remaining way to log in.

### Tools of the administrator

* **The list of links** — in the list of users each row has the action "OAuth links" (the key icon). It shows the links of the user. "Deleting an object" in the row menu or the action "Delete" for marked rows removes a link, any of them, the last way to log in included. Such an account cannot log in until the member sets a password through "Password recovery" or the administrator sets it in the form "Full editing".
* **Columns and search of the list of links** — the columns "No." of the member, "Nickname", "Provider", the "ID" in the external service and "E-Mail". After them come "Registration" with the date of the link and "Last visit" with the date of the last login through the service. The nickname leads to the form of the member. The search goes by the field "No.", "Nickname", "E-Mail" or "Provider". The list has no tab, and it opens only from the row menu.
* **Deleting a user** — their links are deleted automatically.
* **Log** — all events (login, creation, linking, unlinking, errors) are written to `storage/logs/oauth.log`.

---

## 6. Reset

The tab sets the points, warnings and signatures of **all** members to zero at once. The window "Reset" has three switches: "Points", "Signature" and "Warnings". Each opens on "No", and the button "Save" resets only those where "Yes" is chosen. After the reset the panel returns to the home tab with the answer "Changes were saved successfully."

Points are taken off with corrections that go into the points journal. On a large site zeroing the points goes in parts. If the panel answers "The reset is not finished. Submit the form again to continue it.", choose "Yes" for points again and save. What is already taken off is not taken off again. Signatures and warnings chosen in the same sending are reset only after zeroing the points has reached the end.

> [!CAUTION]
> A reset cannot be undone. The site itself does not bring back the zeroed points, warnings and signatures.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value. It is 5 MB for the file size, 512 MB for the quota and 256 pixels for the width and the height. A size in MB takes a fraction up to hundredths.

| Field | From | To |
| --- | --- | --- |
| Size of one file, MB | 0.01 | 1000000 |
| Maximum image width, in pixels | 1 | 10000 |
| Maximum image height, in pixels | 1 | 10000 |
| Directory quota, MB | 0.01 | 1000000 |
