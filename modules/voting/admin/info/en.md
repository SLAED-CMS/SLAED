# Polls

The section **Polls** creates votes for the visitors of the site. A poll lives on its own page or is tied to an entry of the content type that has the feature "Polls" on.

---

## 1. Home (the list of polls)

The main tab shows the list of all polls, the new ones on top. The columns are "No.", "Title", "Language" on a multilingual site, "Module", "End", "Status" and "Options".
* **End** — when the poll closes, counted from the current moment, for example "in 3 days" or "2 months ago". The exact time shows on hover. The tooltip "i" at the title shows the publication date and the type of the poll.
* **Status** — the lamp is lit while the voting goes on, that is between the publication date and the end date.
* **Detailed view** — opens the page of the poll on the site. Only a poll without a module whose voting goes on now has this button. A poll that has not started yet, a finished one and one tied to a module do not have it.
* **Full editing** — opens the same form as the tab "Add". The form only saves the poll, and it is deleted from the list. The current results of the voting stand above the form.
* **Deleting an object** — deletes the poll with all its votes and comments. The row disappears at once, and the deletion goes to the server after 10 seconds. Until then the button "Undo" in the notice cancels it. The address of a deleted poll answers "410 Gone".

**Filter.** Above the table stands the filter bar:
* **Module** — "None" shows the polls without a module, and then come the modules the polls are tied to. A content type is named by the module and the type, "Content - News".
* **Status** — the position of the poll by its publication and end dates: "Voting in progress", "Voting has not started yet" or "Voting has ended". The setting "After expiration" does not affect it.
* **Language** — on a multilingual site. It shows the polls of the chosen language together with the polls for all languages.
* **Title** — a search by the title of the poll.

What is found is highlighted, and the key "/" puts the cursor into the search field. The count, the pages and the actions on marked rows follow the same condition. When nothing matches the condition, the list says "Nothing found" and offers the button "Reset filter". When there are no polls at all, the list says "No info" and offers the button "Add".

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks the row, and the checkbox in the header marks the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action goes to the server after 10 seconds, and until then the button "Undo" in the notice cancels it. There is one action, **Delete**, and the polls go with all their votes. After the deletion the list answers "The object was deleted successfully." The answer "Error" means that at least one poll could not be deleted.

**All pages.** When the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is all rows of the current filter. The chosen action then goes to the server after the same 10 seconds, in portions of 100 rows. The line above the table shows "Processed X of N". The button "Pause" stops and resumes the work, and "Clear selection" returns the choice to the page. Rows that appeared after the list was shown are not touched. A closed tab stops the work, and what is already processed stays.

---

## 2. Creating a poll (the tab "Add")

The form holds detailed settings:

* **Title / Question** — the text of the question, up to 255 characters. Without it the form is not saved and answers "The title/name field is left empty!"
* **Address** — the part of the path after `/voting/` for a poll without a module. An empty field takes the address from the title. The former address answers with a 301 redirect to the new one forever. A poll tied to a module has no page and no address of its own.
* **Module** — a content type that has the feature "Polls" on. To attach a poll to an entry, open the form of the entry and write the number of the poll from the column "No." into the field "Polls". The poll shows on the page of the entry. The value "None" leaves the poll without a module, with its own page in the section "Polls" of the site.
* **Publication date** and **End date** — the voting goes on between them. Before the publication date the poll is not on the site. In a new form the publication date equals the current time, and the end date stands 30 days later.
* **Language** — the language version of the site in which the poll shows. The field is on a multilingual site.
* **Comments** — "Deactivate" closes the discussion of the poll, and "With moderator review" and "Without moderator review" open it. A poll tied to a module always has comments off.
* **Allow choosing several options?** — with "Yes" a visitor ticks several answers with checkboxes, not one with a radio button.
* **Type** — "Open poll" shows the results to everyone who voted, and after the end it shows them to all. "Closed poll" shows no results on the site. A visitor who voted reads "Thank you for voting! This poll is closed, and only the site administration can see the results." The results of a closed poll are seen in the panel above its edit form. A closed poll is always saved with the behavior "Deactivate the poll".
* **After expiration** — what happens to the poll after the end date:
  * "Deactivate the poll" — the poll disappears from the site.
  * "Disable voting" — the poll stays visible but stops taking new votes.
* **Answer options** — each option stands in its own window "Answer option" under the window "Poll". Press "+" at the right in the header of the last option to add the next one. Their number is set by the tab "Preferences". The starting number of votes is the field "Votes" in the window of the option. An option with empty text is not saved. This is also how an option is deleted: erase its text and save the poll, and the option goes together with its votes. The sign `|` in the text of an option is replaced with `/`.

The button "Save" writes the poll and returns to the list with the answer "Changes were saved successfully." The answer "Error" means that the poll was not written. The answer "Security token mismatch!" means that the form is outdated and needs to be opened again.

### How a visitor votes

A visitor ticks an option and presses "Vote". After that they see the results of an open poll or the thanks of a closed one. The vote is remembered by a cookie, the IP address and the account for the period from the field "Interval between votes, in days". So one vote is accepted in a poll from one IP address, for example from one office. Refusals of the voting:
* **"You have not specified your answer!"** No option is ticked.
* **"Your vote was not accepted! You have already voted in this poll."** The vote of this visitor is already counted.

The page "Polls" on the site lists the polls without a module whose publication date has come. A finished poll stays in the list only with the behavior "Disable voting".

---

## 3. Preferences

* **Interval between votes, in days** — how many days the site remembers the vote of a visitor. Until the period has passed, the visitor sees the results in place of the form, or the thanks for a closed poll, and cannot vote a second time. The shipment sets 30 days.
* **Entries per page of the site** — how many polls the page of the poll list on the site shows. An empty field takes the number from "Preferences" (the window "Lists and live blocks"), and this number shows in the field in gray.
* **Page numbers in the pager of the site** — how many page numbers the pager of the poll list shows. An empty field also takes the common number.
* **Number of answer options** — how many answer options can be added in the poll form. The shipment sets 25. A poll that already holds more options than this number shows all its options in the form.
* **Show in the polls block** — which poll the block `blocks/voting.php` shows. For the block to appear on the site, add it and turn it on in the section **Blocks and banners**. The block shows one poll without a module:
  * "Last active" — the newest of those whose voting goes on.
  * "Last completed" — the newest of the finished ones.
  * "Random active" — a random one of those whose voting goes on.
  * "Random completed" — a random one of the finished ones.

  A finished poll gets into the block only with the behavior "Disable voting". When there is no fitting poll, the block shows no poll.

The button "Save" writes the settings and answers "Changes were saved successfully." Refusals on saving:
* **"The field "…" takes a number from … to …."** The number is outside the limits, see the table below.
* **"Security token mismatch!"** The form is outdated. Open the tab "Preferences" again and save once more.
* **"An error occurred while writing the file!"** The site could not write the settings file `config/voting.php`. Check the permissions on it.
* **"A configuration operation was interrupted. New configuration saves are refused until it is restored."** An earlier saving of the site settings broke off, and the site does not take new ones yet.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value: 1 in the field "Interval between votes, in days" and 10 in the field "Number of answer options". An empty field of the module's own pager or a zero in it takes the common number from "Preferences".

| Field | From | To |
| --- | --- | --- |
| Interval between votes, in days | 1 | 3650 |
| Entries per page of the site | 1 | 100 |
| Page numbers in the pager of the site | 1 | 20 |
| Number of answer options | 1 | 100 |
