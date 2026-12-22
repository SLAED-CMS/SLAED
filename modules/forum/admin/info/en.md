# Forum

In the panel the section **Forum** holds three things: the list of forums, the recount of their counters and the settings. Topics and messages are moderated not here but right on the pages of the forum on the site.

---

## 1. Structure and access rights

### Creating forums (sections)

The sections of the forum (forums and subforums) are created in the section **Categories** of the block "Administrator". The hierarchy is set there too: for example, "Web development" → the subforum "CSS and layout".

### Setting the access rights

The rights for each forum category are set there too, in the section "Categories". Each forum has seven rights:
* **May look** — see the forum and the list of its topics.
* **May read** — open topics.
* **May create** — start new topics.
* **May reply** — reply in topics.
* **May edit** — edit their own messages.
* **May delete** — delete their own messages.
* **May moderate** — moderate the forum.

Under the list of topics the forum tells the visitor which of these they may do. A list of topics without the right "May look" and a topic without the right "May read" answer with error 403.

---

## 2. Home tab

The list of all forums with the number of topics, replies and the state of each, as a table like the other lists of the panel. The columns are "No.", "Forum", "Topics", "Messages" and "Status". The sign "i" at the name of a forum opens its description, and the lamp in the column "Status" shows whether the forum is on. A click on a heading sorts the table by any column, and the view switch above it changes the view of the rows ("Standard", "Full", "Compact", "Cards"). The forums themselves are created and edited in the section "Categories".

### Synchronization

The tab **Synchronization** does not open a separate page. It at once compares the stored numbers with what really exists, fixes the differences and returns to the home tab with the result. Two things are checked:

* **the totals of sections** — how many topics and replies each forum has, nested ones included, and which message is the last. The first message of a topic counts as the topic, not as a reply;
* **the number of replies of a topic** — it is stored together with the topic and shown in the list.

Run it after restoring from a backup and after edits of the database past the forum. Run it too whenever the numbers of topics and messages in the list of forums raise doubt.

> [!NOTE]
> Synchronization **does not rewrite everything**: it counts first and writes only what differs. If the forum is in order, it says so and makes no write to the database. If something was fixed, it shows how many sections and how many topics.
>
> The answer for a forum in order is "Forum totals agree with its topics and messages." The answer after a fix is "Repaired. Forums: …, topics: …." with the numbers of what was fixed.

A difference should not appear by itself. The usual actions (a new topic, a reply, a move and a deletion) recount the totals themselves.

---

## 3. Preferences

The form consists of three windows: **Topics and lists**, **Posting** and **User buttons**. The settings go in the order of the form.

The window "Topics and lists":

| Parameter | Description |
|---|---|
| **Category separator** | The sign between the word "Forum" and the name of the section in the title of the list of subforums |
| **Number of topics per page** | The page size of the list of topics of the forum, 50 in the shipment. It is a number of the forum's own, and the common number of the site does not apply to it |
| **Minimum number of messages in a popular topic** | If a topic gains this number, it gets the sign "Popular topic" |
| **Maximum number of characters in a word** | An anti-spam filter. Messages with words longer than the limit are refused with the answer "You have entered a word that is too long!", quick editing included. Zero removes the limit |
| **Entries per page of the site** | How many messages a topic page shows. An empty field takes the number from "Preferences" (the window "Lists and live blocks"), and it shows in the field in gray |
| **Page numbers in the pager of the site** | How many page numbers the pagers of topics and messages show. An empty field also takes the common number |
| **Forum used as the trash** | Deleted topics are not deleted forever but moved to the forum named. The value "None" leaves the forum without a basket, and a deletion is final |
| **Sorting** | The order of messages in a topic. "Ascending" puts old messages on top, "Descending" new ones |

The window "Posting":

| Parameter | Description |
|---|---|
| **Works when the matching rights are set in the categories.** | This is how the choice for messages of guests is labeled. "With moderator review" hides a message of a guest until it is checked, "Without moderator review" publishes it at once. The choice works in forums where guests have the right "May create" or "May reply" |
| **Minimum interval between posts, in seconds** | The pause between two new topics or replies from one IP address and from one member. It is 30 seconds in the shipment. Before it is over the form answers "The minimum interval between messages is 30 seconds." and stays open with the typed text. An edit of a message does not wait for the pause. Zero removes the limit |
| **Allow the publication, editing and deleting of messages and topics on the forum?** | The setting turned off closes publishing, editing and deleting, and with them the actions of a moderator on topics. Quick editing is then closed for everyone, moderators included. The form of a new topic or a reply answers "Posting on the forum is disabled!" |
| **Enable the quick reply form?** | Show or hide the reply field right under the list of messages of a topic |
| **Show the date of the last edit for messages?** | Show everyone the mark of the time of the last edit of a message. Moderators always see it |
| **Notify topic authors about new messages?** | The author of a topic gets an e-mail about a reply of someone else in it, if "Receive notifications of new messages in my forum topics?" is on in their profile. One topic sends no more than one letter an hour. About a reply that waits for review the letter goes after its approval |

The window "User buttons" sets the menu items at the author of a message:

| Parameter | Description |
|---|---|
| **Show the private message button?** | The item "Send a private message". It is visible when private messages are on on the site and the author is registered |
| **Show the user profile button?** | The item "Personal information" with a link to the profile of a registered author |
| **Show the button to the user's website?** | The item "Visit this site". It is visible when the author gave a site in the profile |

The button "Save" writes the settings and answers "Changes were saved successfully." Refusals on saving:
* **"The field "…" takes a number from … to …."** A number outside the limits, see the table at the end of the page.
* **"Security token mismatch!"** The form is outdated. Open the tab "Preferences" again and save once more.
* **"An error occurred while writing the file!"** The site could not write the settings file `config/forum.php`. Check the permissions on it.
* **"A configuration operation was interrupted. New configuration saves are refused until it is restored."** The former saving of the site settings broke off, and the site does not take new ones yet.

---

## 4. Moderating the forum

All moderation is done in the **public interface** of the forum (not in the administration panel).

### Moderating topics

Under the list of topics a moderator has a row of actions with the counter "Marked", the list "Action" and the button "OK". The moderator marks one or more topics, chooses an action and presses "OK". The same row stands under an open topic and acts on it alone. The actions of the list:
* **Close for review** — the topic is hidden from users. Only the moderators of this forum see it.
* **Fully close** — it shows in the list but is closed for reading and replies.
* **Open read-only** — users can read but not reply.
* **Open for reading and posting** — the usual state of a topic.
* **Mark as important** — it shows above usual topics (but below announcements).
* **Mark as announcement** — it is pinned on top of all topics of the forum.
* **Delete** — as deleting a message, see below.
* **Move to category** — moves a topic with all replies to another section of the forum. The section is chosen in the same list.

An action runs only on the topics of the forum in which the list is open. With the setting "Allow the publication, editing and deleting of messages and topics on the forum?" off, the row of actions changes nothing.

The list of topics goes by state, and within a state by the time of the last message. Announcements stand on top, then the important topics, then the usual open topics. Below come the read-only and the fully closed topics, and those closed for review stand at the very end, on the last pages. The sign before the name of a topic shows its state, and the labels of the signs stand under the list.

### Review and delayed publication

A message of a guest with the choice "With moderator review" is seen only by moderators, with the mark "The message is closed and awaits review". A topic and a reply of a member are hidden until the review in the same way, if "Have a moderator check the user's messages?" is on for this member in the section "Users", in the form "Full editing". The form shows this member the same warning. The form of a new topic or a reply shows the guest the warning "Your message will be published only after the administrator checks and approves it." To publish the message, open its "Full editing" and change the value in the field "Moderator actions":
* for a reply, "Open" in place of "Close"
* for a topic, one of the open states from the list above

In the same form the moderator sees the field "Publication date". A topic with a date in the future is hidden from users until this time, and the moderator sees it in the list with the sign "Scheduled topic".

### Moderating messages

Next to each message a moderator sees an icon menu with these functions:
* **Quick editing** — editing the text of a message right on the topic page (see below).
* **Full editing** — the full editing form.
* **Deleting an object** — before deleting, the forum asks for a confirmation. If **Forum used as the trash** is set in the settings, a topic moves there with all replies, and a reply becomes a separate topic there. A deletion inside the basket or without one is final. The address of a deleted topic answers "410 Gone".

An author with an account sees the same menu at their own messages. The editing items come from the right "May edit", while the topic is open. The deleting item comes from the right "May delete", and the state of the topic does not affect it.

### Quick editing

The text of the message turns into an editor in the same place. **Save** (or Ctrl+Enter) writes the text and shows the result without a reload. **Back** (or Esc) returns the former view without a request to the server, and if the text is already changed, it asks for a confirmation first.

Who can edit:
* **A moderator of the section** — any message of their section, in a closed topic too.
* **An author** with an account — their own message, if their group has the right **May edit** in the section (the section "Categories") and the topic is open. A message written by a guest is edited by nobody but a moderator.

What is checked on saving:
* The setting **Allow the publication, editing and deleting of messages and topics on the forum?** must be on, and this concerns moderators too.
* The limit **Maximum number of characters in a word** and the allowed size of the text.
* Attached files. A new file name in the tag `[attach=…]` is taken if the author uploaded the file themselves, if a moderator of the forum writes, or if the file already stands in the messages of this topic.
* The right and the state of the topic are checked **anew at the moment of writing**. If the topic was closed or the message was moved to a section without the right to edit while the author was editing the text, the saving is refused.

> [!NOTE]
> If someone else changed the message in the meantime, saving writes nothing and asks whether to replace the new text with yours. A refusal for any reason shows as a popup message, and the editor and the typed text stay in place. Saving the same text again changes nothing.

The mark of the time of the last edit updates right after saving. Who sees it is decided by the setting **Show the date of the last edit for messages?**, and moderators always see it.

---

## 5. Creating moderators

Forum moderators are appointed in three steps:
1. In the section **Users Groups** create a user group for moderators.
2. Add the users you need to the group.
3. In the section **Categories**, for the forums you need, give this group in the fields of the moderation rights.

> [!NOTE]
> A member of such a group becomes a moderator of these forums. This member gets the row of actions and the menu of messages. The member sees topics and messages closed for review and topics with a publication date in the future. The member approves them and replies in a topic open only for reading. The same right holds outside the pages of the forum. The site search finds fully closed topics for this member, and the block of recent topics shows the hidden ones. The member can also rate such a topic and add it to the favorites. An administrator with full access and an administrator with the right to the section "Forum" moderate all forums.

---

## 6. The topic page

* **The menu of the author of a message.** The item "Reply quoting this message" opens the reply form with a quote. The item "Reply to the author" puts the name of the author into the quick reply form and is visible when that form is on. The other items are set by the window "User buttons".
* **The quick reply form.** It stands under the messages for those who may reply in the topic. A guest gives "Your name" in it.
* **Rating.** A topic is rated at its first message.
* **The IP of the author.** Only a moderator sees it at a message.
* **Refusals of the form.** "The title/name field is left empty!", "The text field is left empty!", "You have entered a word that is too long!" and "You have not entered your name!" A new topic or reply before the pause is over is refused with "The minimum interval between messages is … seconds." The form stays open with the typed text.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value. In the fields "Number of topics per page" and "Minimum number of messages in a popular topic" it is 10. In the field "Maximum number of characters in a word" it is 0. In the field "Minimum interval between posts, in seconds" it is 30. An empty field of the forum's own pager or a zero in it takes the common number from "Preferences".

| Field | From | To |
| --- | --- | --- |
| Number of topics per page | 1 | 1000 |
| Minimum number of messages in a popular topic | 1 | 100000 |
| Maximum number of characters in a word | 0 | 1000 |
| Minimum interval between posts, in seconds | 0 | 86400 |
| Entries per page of the site | 1 | 100 |
| Page numbers in the pager of the site | 1 | 20 |
