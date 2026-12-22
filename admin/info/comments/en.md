# Comments

The section **Comments** manages all discussions that visitors leave under the content of the site. User profiles (`account`), polls (`voting`) and the Node types with comments turned on support commenting. Only an administrator with full access opens this section.

> [!NOTE]
> A comment is kept the way its author typed it, with Markdown markup. The site builds the formatting when it shows the comment, and every line break of the author is kept. All entries share one format, so a change of the editor on the site does not change the look of earlier posts.

---

## 1. Home

The list of published comments. The table has the columns "No.", "Comment", "Module", "Posted by", "Date", "Status" and "Options". The column "Comment" holds the first 120 characters of the text without markup. The module is named in the language of the panel. A comment under content shows the module and the content type, such as "Content - News". For a guest the column "Posted by" holds the name they gave, or "Guest". The field "Sorting" on the tab "Preferences" sets the order of the rows.

**Filter.** Above the table stand the list **Module** and **Search**. The list "Module" has "All" and the modules that have comments. The choice of a module applies at once, and the button "OK" starts the search. The search finds a part of a value in one of the fields: "No.", "Comment", "Posted by", "Module" or "IP address". In the field "Posted by" it looks at both the nick of a user and the name of a guest. In the field "Module" it looks for the service name of the module in Latin letters, such as `voting`, not the translated name. Matches are highlighted. The filter works on both tabs of the list. The count, the pages and the actions on marked rows follow the same condition. When nothing matches, the list says "Nothing found" and offers the button "Reset filter". When there are no comments at all, it says "No info".

**Status** — an icon of the state, and the header of the column has an icon too. A green tick means the comment is on, a grey crossed circle means it is off. The column sorts by the state. A hint on hover names the state. The icon itself is not clickable: the status is changed with an item of the menu "…" of the row.

**The menu "…" of a row:**
* **Detailed view** — the page of the content, opened on the page of the discussion with this comment.
* **Reply on the site** — the same page, right in the form of a reply to this comment.
* **Full editing** — the form for editing the text. Above the field "Comment" it shows the module, the number of the content, the author, the date, the time of the last edit, the IP address and the status. The edit passes neither the time limit nor the checks of the author, that is the word length, the ban on links and the censorship. The form does not save an empty text and answers "The text field is left empty!" It does not save a text above the allowed size either. Nor does it save a text with an added `[attach=…]` that names a file this content does not have. The tags `[usehtml]`, `[usephp]` and `[block=id]` are removed from the text. After saving, the comment gets the mark "Edited".
* **All comments of the author** and **All comments from this IP** — the list narrows by a search in the field "Posted by" or "IP address". The filter stays in the address. This helps to sort out the spam of one source.
* **Activate** or **Deactivate** — depending on the tab. The comment moves to the other tab, so the row leaves the list.
* **Deleting an object** — without a question. While the countdown runs, "Undo" cancels the deletion. Later the comment cannot be brought back from the panel.

**"Undo".** Deleting and changing the status happen at once, without a reload: the row leaves, the focus moves to the next row, and a notice with the button "Undo" and a countdown ring shows at the bottom. The action reaches the server after 10 seconds, and until then "Undo" brings the row back, and nothing changes in the database. If you leave the page earlier, the action is sent when you leave. If the server refused, the row comes back, and the notice reports the error. When all postponed actions have left, the list redraws in place, so that the pager and the counters are right.

**Marked rows:**
* the checkboxes are labeled for a screen reader with the name of the row ("Comment 20679"), and the checkbox in the header marks all shown rows and shows a partial mark;
* at the bottom stand the counter "Selected: N", the list of actions (**Activate** or **Deactivate** depending on the tab, and **Delete**) and "OK". "OK" works only when something is marked. The action comes with "Undo" too;
* when the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is all comments of the current filter. The chosen action then reaches the server in portions of 100 rows: a line above the table shows "Processed X of N", and the button "Pause" stops and resumes the work. Each row is handled as by a single action, with the same points and counters. Closing the tab stops the work, and what is done stays done.

**Keys** (while the cursor is not in an input field; the hint ⓘ at the left of the pager lists them all):
* `J` and `K` — the row below and above, which gets an outline and the focus;
* `X` — marks the row, `E` — opens its editing;
* `/` — the search field of the list, `Ctrl`+`K` — quick jump, `[` — folds the menu;
* the arrows left and right — the pages.

**List view** — four buttons at the right above the table, and the arrows move between them:
* **Standard** — a row in one line, and a long text ends with dots;
* **Full** — the comment and the module wrap whole, and the row grows with the text;
* **Compact** — lower rows and a smaller font, so more fits on the screen;
* **Cards** — a grid of cards: the status, the number and the module, the text in two lines, the author and the date.

The choice is remembered for all lists of the panel and works from the first drawing. On a phone each row is a card with the labels of the columns, and with marked rows the action sticks to the bottom edge of the screen.

**Sorting** — a click on the header of a column, or Tab to it and Enter, and a repeat turns the order around. The shown page is sorted. The choice is remembered in this browser, comes back at the next visit and is announced to a screen reader.

**Date** shows relative to now ("9 months ago"), and the exact time is in the hint on hover. The icon ⓘ at a comment is a button: on hover or focus it shows the module, the CID (the number of the content the comment is written to), the date and the IP.

The rows brought by a filter, a tab or a page of the pager come in one after another, and with motion off ("Options" → "Motion") at once.

---

## 2. Moderation

Comments sent to premoderation. This happens when:
* The content has "With moderator review" chosen in its field "Comments".
* A guest left the comment, and the field "Allow guests to post?" has "With moderator review" chosen.
* The author has "Yes" in the field "Have a moderator check the user's messages?" of their user form in the panel.

A comment of an administrator with full access or of an administrator of this module is published at once.

The moderator of their module sees such entries on the site itself too, pale. For other visitors they do not exist.

The list, the filter, the row menu and the actions on marked rows are the same here as on the tab "Home". "Activate" stands in place of "Deactivate". When the queue is empty and no filter is set, the list says "All checked: the queue is empty."

---

## 3. Preferences

All fields lie in one window, "General". The button "Save" writes them at once and answers "Changes were saved successfully."

**Output and pages:**
* **Entries per page of the site** — how many **root** comments to show on a page. Replies do not count: they come together with their root. An empty field takes the number from "Preferences" (window "Lists and live blocks"), and the field shows it in grey.
* **Page numbers in the pager of the site** — how many page numbers the pager under the comments shows. An empty field takes the common number as well.
* **Replies shown under one comment** — how many replies to show at once. The rest hide behind the link "Show replies (N)". It limits the length of a page when a large discussion has grown under one post.
* The page size and the number of page links in the list of this section of the panel are shared by all lists of the panel and are set in "Preferences".
* **Sorting** — the order of comments on the site and in the lists of this section. "Ascending" puts the old ones on top, "Descending" the new ones.

**Limits and spam protection:**
* **Maximum number of characters in a word** — the **longest** word of the post is checked, and characters are counted, not bytes. The site refuses a post with a longer word with the words "You have entered a word that is too long!" The value `0` removes the limit.
* **Time a user may edit a message, in minutes** — how much time the author has for quick editing of their comment on the site, counted from the moment of sending. With `0` the author cannot edit their comment.
* **Minimum interval between posts, in seconds** — flood control. The site takes the time of the last comment from the same IP address and does not take a new one from this address until the period ends. The value `0` removes the limit. The author sees the refusal "The minimum interval between messages is N seconds." The limit is shared by everyone who writes from one address (an office, a shared Wi-Fi), and it applies to administrators too.
* **Allow guests to post?** — "Deactivate" forbids guests to write, "With moderator review" sends their comments to the tab "Moderation", and "Without moderator review" publishes them at once. A guest must give a name: without it the site answers "You have not entered your name!"

**Links:**

> [!CAUTION]
> The bans do not apply to an administrator with full access and to the administrators of the module concerned.

* **Ban on posting links** — "None" allows links. "Guests only" refuses a post of a guest with a link. "All users" refuses such a post from both a guest and a user. The author sees the refusal "Links in comments are not allowed!" The ban finds the address of a site anywhere in the text, even in a code block. That is an address with `http://`, `https://` or `ftp://` and an address that starts with `www.`. The ban finds a Markdown link to another site however it is written. A link to a page of this site written from the root, such as `[News](/index.php?name=news)`, passes. The ban does not touch an e-mail address.

**Notices and interface:**
* **Notify administrators of new submissions?** — the letter goes to the administrators who subscribed to notices and have access to the module concerned. The letter **is queued**, not sent during the request, so the visitor does not wait for the mail server. The scheduler job `maildrain` delivers it.
* **Show the private message button?** — an item in the menu of the author of a comment. It shows only for a registered author and only while private messages are on.
* **Show the user profile button?** — the item shows only for a registered author.
* **Show the button to the user's website?** — the item shows if the author gave a site in the profile.

---

## 4. Replies and threads

A comment may be a reply to another comment.

* The button **Reply** in the menu of a comment ties the form to this post. A second press removes the tie and returns the reply to the top level. The comment you reply to is highlighted.
* Replies show under their root in the order of writing, indented by depth.
* **The depth is limited to 20 levels.** A reply to a post that is already at the deepest level is not taken.
* A reply can be left only to a comment of the same content. A link to someone else's, a deleted or an invisible comment is refused.
* Numbering belongs to root posts, and replies have none.

**A deleted comment with live replies** does not disappear but stays as a stub marked as deleted, or else the branch under it would break. When all replies are deleted too, the stub goes away on its own.

---

## 5. Moderation on the site

The administrator and the moderator of a module manage comments right on the page of the content, without entering the panel. The menu of each comment offers:

* **Quick editing** — the editor opens in place of the text (see the next part).
* **Close for review** — the comment goes to premoderation. For you it stays pale, and for the others it disappears.
* **Activate** — brings the publication back.
* **Deleting an object** — with a confirmation.

An action updates **only the comment it concerns**: the page does not reload, the list does not redraw, and the scroll position stays.

> [!IMPORTANT]
> Deleting a comment is "soft". The entry stays in the database with a mark of deletion and leaves all lists and counters, but it is not erased. A repeated deletion changes nothing and does not move the counters again.

---

## 6. Quick editing

The item **Quick editing** in the menu of a comment turns its text into an editor in the same place. **Save** (or Ctrl+Enter) writes the text and shows the result without a reload. **Back** (or Esc) returns the former look without a request to the server, and if the text has changed, it asks for a confirmation first.

Who may edit:
* **The moderator of the module** — any comment of this module at any time.
* **The author** with an account — their own comment, until **Time a user may edit a message** from "Preferences" has passed, counted from the moment the comment was sent. A guest cannot edit their comment.

On saving the same rules apply as for the author: the limit of the word length, the ban on links (except for moderators), the censorship of words (except for administrators) and the allowed size of the text. The right and the period are checked **anew at the moment of writing**, so a period that ran out during the edit refuses the save.

> [!NOTE]
> The comment may be changed on the site or with the form "Full editing" in the panel meanwhile. Then the save writes nothing and asks whether to replace the new text with yours. A refusal for any reason shows as a popup message, and the editor and the typed text stay in place. Saving the same text again changes nothing.

The mark **Edited** with the time of the edit updates right after saving.

---

## 7. How the page behaves

* A new comment joins the list **as one block**, not by reloading the whole list. If it does not fall on the open page, a notice with a link to it appears.
* A comment that waits for a check **never** gets into the common list, and a message about premoderation shows instead.
* The link **More** appends the next page to the open one. The numbered pager stays: it gives the pages their addresses and works with JavaScript off.
* The form is cleared **only after a saved comment**. A refused sending keeps the typed text.
* Sending the same post again (a double click, a reload of the page) creates **one** entry, not two.
* A link to a certain comment from a notice letter opens the page of the discussion where it really is.

---

## 8. Comment counters

Each item of content keeps its number of comments, and cards and chips show it without reading the table of comments. It is read thousands of times for each write, which is why it is kept apart.

**The number does not move by one, it is counted anew** after each publication, hiding and deletion of a comment. So an item whose counter once went wrong puts itself in order by the very next comment under it. For Node content the number is written together with the comment itself. For polls the recount runs after the page has gone to the visitor, so the visitor does not wait for it.

One case remains: a poll that nobody has commented on since the counter went wrong. **The list of this section itself** finds such polls on the tabs "Home" and "Moderation". It compares the counters of polls, and on a mismatch it shows the warning "Comment counters disagree with the discussions below them. Targets: N." at the top with the button "Repair counters". The button answers "Counters repaired: N." When everything matches, nothing shows. This check does not read the counters of Node content.

> [!NOTE]
> A mismatch is shown, not fixed silently: a wrong counter is a symptom, and it is worth seeing. The button deletes nothing and does not touch points: it only brings the numbers in line with the comments.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the value of a new installation. That is 5 replies, 100 characters in a word, 10 minutes for editing and 30 seconds between publications. To take the common number from "Preferences", leave the field of its own pager empty: the browser does not accept zero.

| Field | From | To |
| --- | --- | --- |
| Entries per page of the site | 1 | 100 |
| Page numbers in the pager of the site | 1 | 20 |
| Replies shown under one comment | 1 | 100 |
| Maximum number of characters in a word | 0 | 1000 |
| Time a user may edit a message, in minutes | 0 | 525600 |
| Minimum interval between posts, in seconds | 0 | 86400 |
