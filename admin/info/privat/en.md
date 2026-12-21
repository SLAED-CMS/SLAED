# Private messages

The section **Private messages** manages the internal mail of the site, in which registered users write to each other. The administrator can view all correspondence, delete single messages and set the rules by which the mail works in the account of a user. Only an administrator with full access opens this section.

---

## 1. Home (the list of messages)

A common table of all messages in the database, new ones on top. Moving between pages and deleting a message update only the table itself, and the page of the panel does not reload.

### What the table holds

* **No.** — the ID of the message in the database.
* **Title** — the subject of the message. The blue icon **`(i)`** before the subject opens a popup panel with the full text of the message, so there is no need to read the correspondence "from inside" each message. Under the text the panel holds the status of the message and the IP address it was sent from. The panel opens on hover and on keyboard focus (Tab).
* **Sender** and **Recipient** — nicknames as links to the profiles. If the account no longer exists in the database, the cell holds "*Guest*".
* **Date** — when the message was sent, relative to the present moment ("2 days ago"). The exact time shows on hover.
* **Status** — an icon of one of the five states of the message, and the header of the column is an icon too. The column sorts by state. The name of the state shows in the hint on hover and in the row "Status" of the popup panel of the message:
  * **Unread message** (a clock) — delivered, and the recipient has not opened it yet.
  * **Read message** (a green tick) — the recipient opened the message.
  * **Saved message** (a green tick) — the recipient moved the message to the folder "Saved".
  * **Deleted by recipient** / **Deleted by sender** (a grey crossed circle) — one of the sides removed the message for itself, and the other still has it. The messages of a deleted account get the same statuses: the other side keeps them.
* **Options** — a menu with the single action "Deleting an object". The row disappears at once, and the deletion reaches the server after 10 seconds. Until then the button "Undo" in the notice cancels it. After the deletion the panel answers "The object was deleted successfully." If the message is already gone, it answers "Error".

### Sorting and pages

The headers of all columns except "Options" are clickable and sort **the rows of the current page**: it is a quick reordering of the list already loaded, not a new request to the whole database. The server always gives the order "newest first". The number of rows per page and the number of buttons in the pager are set by the common settings of the panel ("Preferences", the window "Lists and live blocks") and by the choice of rows at the pager.

> [!CAUTION]
> Deleting from the administration panel erases the message from the database for real, at once for both sides of the correspondence, the sender and the recipient. A user's deletion works differently. It hides the message only for the side that deleted it. So such messages stay in this list with the status "Deleted by recipient" or "Deleted by sender".

**Filter.** A filter strip stands above the table. It holds **Status** (unread, read, saved, deleted by recipient, deleted by sender) and **Search**. Where to search is chosen in the list next to the field. These are "No.", "Title", "Sender", "Recipient" or "IP address". "Title" is chosen first. The search finds a part of a word too, and of a long query it takes the first 64 characters. Matches are highlighted, and the key "/" puts the cursor in the search field. The count, the pages and the actions on marked rows follow the same condition. When nothing matches, the list says "Nothing found" and offers the button "Reset filter".

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks a row, and the checkbox in the header the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action reaches the server after 10 seconds, and until then the button "Undo" in the notice cancels it. There is one action, **Delete**, and the marked messages are erased for both sides of the correspondence.

**All pages.** When the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is all rows of the current filter. The chosen action then reaches the server after the same 10 seconds, in portions of 100 rows. A line above the table shows "Processed X of N". The button "Pause" stops and resumes the work, and "Clear selection" returns the choice to the page. Rows that appeared after the list was shown are not touched. Closing the tab stops the work, and what is done stays done.

> [!NOTE]
> The thread of a correspondence shows by the subject: a user who answers gets a title with the prefix `Reply: `, and one who forwards gets the prefix `Forwarded: `.

---

## 2. Preferences

The rules by which the mail works in the account of a user, and the size of its pages. All settings stand in one window "General" and are saved with the button "Save". The panel answers "Changes were saved successfully." If the settings file could not be written, it answers "An error occurred while writing the file!".

### Lists

* **Entries per page of the site** — the page size in the mail of a user. An empty field takes the number from "Preferences" (the window "Lists and live blocks"), which shows grey in the field.
* **Page numbers in the pager of the site** — how many number buttons the pager of the mail shows before the list is shortened with an ellipsis (`1 2 3 4 5 … 30`). *5* as shipped: the mail is narrow, and the common number does not fit.
* The page size and the number of page numbers on the tab "Home" of this section are common to all lists of the panel and are set in "Preferences".

### Sending rules

* **Maximum number of characters in a word** — protection of the layout from unbreakable "sheets" of text. A message whose text has at least one word longer than the limit is not accepted for sending. This check does not read the subject of the message. The length is counted in characters, not in bytes, so Cyrillic and Latin letters are measured the same. *100* by default.
* **Minimum interval between posts, in seconds** — a pause between two messages of one sender, protection from mass mailing. *60* by default. The user sees the current value in the hint of the sending form: "Interval 60 sec.".
* **Forbid sending messages to yourself?** — with `Yes` a message to one's own account is refused, and the "Inbox" cannot be used as a personal notepad.

### Folder capacity

* **Maximum number of incoming messages** — how many messages fit into the folder "Inbox" of one user (*250* by default). When the folder is full, new messages to this user are not delivered: the sender gets a refusal with an explanation, and the owner of the mailbox an offer to clear old messages.
* **Maximum number of saved messages** — the same capacity for the folder "Saved" (*250* by default). The limit is checked at the moment the user moves a message to this folder. When there is no room, the messages are not moved, and the user sees "The limit of 250 saved messages has been reached!" with the advice to delete old ones.

> [!IMPORTANT]
> Fields with the caption "Enter "0" to remove all limits." read a zero the same way, as **no limit**, not as a ban. A zero in the capacity of a folder turns off the overflow check, and the user sees the caption "No limit" on the ring. A zero in the sending interval removes the pause. A zero in the word length removes the length check. The folder "Outgoing" is never limited, and its size is not set.

### Notices and look

* **Notify users about new messages?** — with `Yes` a new message also sends a letter to the E-Mail of the recipient. The notice is sent only if the recipient has turned on "Receive notifications of new private messages?" in their profile, and the global setting does not override it.
* **Show the user profile button?** — whether to show, when a message is read, the button that leads to the profile of the other person.
* **Show the button to the user's website?** — whether to show the button that leads to the website the other person gave in their profile. The button appears only if the website in the profile is filled in.
* **Enable private messages?** — the global switch. With `No` the mail is turned off on the whole site: the section in the account, the item in the navigation and the buttons "Send a private message" in profiles, comments and the forum disappear.

---

## 3. What the section looks like for a user

The mail page in the account is `Account → Private messages`. Knowing how it is built helps to read support requests.

### Shelves and quotas

Above the mail stands a strip of four tiles. These are **Inbox**, **Outgoing**, **Saved** and the action **Write**. Each tile carries a ring of how full the folder is and a caption such as "240 of 250". When the folder is more than 95 % full, "10 free" is added to the caption. Folders without a limit have a solid ring with the caption "No limit". The color of the ring changes as the folder fills, from calm to alarming. "Inbox" and "Saved" carry counters of unread messages. Together they give the same number as the counter in the navigation of the account.

### Two columns

At the left is the list of messages, at the right the reading area. An open message does not replace the list: the scroll position, the messages marked with ticks and the current selection are kept. On narrow screens the columns show one at a time, with the button "Back to the list". An incoming message is marked as read at the moment it opens.

### Search, filters, sorting

Above the list stands a panel with a search by subject, text and author, filter chips and sorting. The chips "All", "Unread", "Read", "Last week" (messages of the last 7 days) and "Older than a month" (older than 30 days) are the same in every folder. The sorting is "Newest first", "Oldest first", "Unread first" or "By counterpart". The number at each chip shows how many messages this condition would find in the current folder. At the right edge of the filter panel stands the counter "Showing 1–25", and with an active selection "Found N of M". Under the list are a pager with the line "1 of 2 · Showing 1–25 · Total 33" and a panel of bulk actions.

### Bulk actions and the focus deck

Messages are marked with ticks, and one of the actions is applied to them. In "Inbox" these are "Mark as read", "Mark as unread", "Save" and "Delete". In "Saved" "Move out of saved" stands in place of "Save". "Outgoing" has only "Delete". If no message is marked, the page answers "Select the messages the action applies to." The action returns the user to the same page with the same search, filter and sorting.

While the user has unread messages, "Focus" stands above the list of "Inbox": a deck of the six latest unread messages, saved ones included. Each message of the deck has the actions "Show", "Reply", "Mark as read", "Save" or "Move out of saved" and "Delete". When there are no unread messages, the deck is not shown. The header of the deck carries a chip with the counter of unread messages and folds the deck with a click. The state is kept in the browser, as for the shelves of favorites.

### Notices

All notices of the page (a refused action, a report about sending, a full folder) are shown in one slot under the focus deck, not inside the columns. The slot is redrawn whole with each action, so an old notice does not outlive the next one.

### Sending, answer and forwarding

The sending form opens in the right column. The recipient field suggests names as you type. When the name matches an account exactly, the field shows a card of the recipient with a rating of their mailbox. The rating is "Mailbox has room", "Mailbox is nearly full" or "Mailbox is full". "Mailbox is nearly full" means that the inbox of the recipient is more than 75 % full. The card does not reveal the exact numbers of someone else's mailbox. Next to it stand hints about the current limits on the sending interval, the length of the name and the length of the subject. The buttons "Reply" and "Forward" open the same form with the data filled in, and the button "Clear" empties all three fields.

After sending, the user sees "Message to the user … has been successfully sent." A refusal names the cause:

* "The name of the recipient is missing! Enter the full name of the user or choose it from the list." — the recipient field is empty.
* "No recipient with this name was found! Check the user name and try again." — there is no account with this name.
* "Sending messages to yourself is forbidden!" — the ban on writing to oneself is on.
* "The title/name field is left empty!" and "The text field is left empty!" — an empty subject or text.
* "You have entered a word that is too long!" — a word in the text is longer than the limit from the settings.
* "The minimum time period between the publication of reports is 60 seconds." — the pause after the last message has not passed yet. The number comes from the settings.
* "Message to the user … may not be sent because of an overflow of his Inbox." — the mailbox of the recipient is full.

> [!TIP]
> A direct link such as `/account/privat/123` opens a given message, and the E-Mail notices hold exactly such a link. Someone else's message does not open by such a link: the user sees an empty reading area.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value. To take the common number from "Preferences", leave the field of the section's own pager empty: the browser does not accept a zero.

| Field | From | To |
| --- | --- | --- |
| Entries per page of the site | 1 | 100 |
| Page numbers in the pager of the site | 1 | 20 |
| Maximum number of characters in a word | 0 | 1000 |
| Minimum interval between posts, in seconds | 0 | 86400 |
| Maximum number of incoming messages | 0 | 100000 |
| Maximum number of saved messages | 0 | 100000 |
