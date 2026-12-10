# Surveys (Voting)

The section **Surveys** creates votes for the visitors of the site. A poll lives on its own page or is tied to the materials of the Node type that has the feature "Surveys" on.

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
* **Status** — the position of the poll by its publication and end dates: "Voting in progress", "Voting has not started yet" or "Voting has ended". The setting "After Expiration" does not affect it.
* **Language** — on a multilingual site. It shows the polls of the chosen language together with the polls for all languages.
* **Title** — a search by the title of the poll.

What is found is highlighted, and the key "/" puts the cursor into the search field. The count, the pages and the actions on marked rows follow the same condition. When nothing matches the condition, the list says "Nothing found" and offers the button "Reset filter". When there are no polls at all, the list says "No info" and offers the button "Add".

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks the row, and the checkbox in the header marks the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action goes to the server after 10 seconds, and until then the button "Undo" in the notice cancels it. There is one action, **Delete**, and the polls go with all their votes. After the deletion the list answers "The object was deleted successfully." The answer "Error" means that at least one poll could not be deleted.

**All pages.** When the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is all rows of the current filter. The chosen action then goes to the server after the same 10 seconds, in portions of 100 rows. The line above the table shows "Processed X of N". The button "Pause" stops and resumes the work, and "Clear selection" returns the choice to the page. Rows that appeared after the list was shown are not touched. A closed tab stops the work, and what is already processed stays.

---

## 2. Creating a poll (the tab "Add")

The form holds detailed settings:

* **Module** — a Node content type that has the feature "Surveys" on. The poll is attached to a material of this type in the material form and shows on its page. The value "No" leaves the poll without a module, with its own page in the section "Surveys" of the site.
* **Title / Poll** — the text of the question, up to 255 characters. Without it the form is not saved and answers "Left blank field with the title/name!".
* **Answer options** — each option stands in its own window "Variant of the answer" under the window "Poll". Press "+" at the right in the header of the last option to add the next one. Their number is set by the tab "Preferences". The starting number of votes is the field "Votes" in the window of the option. An option with empty text is not saved.
* **Choose date** (the publication date) and **End date** — the voting goes on between them. Before the publication date the poll is not on the site.
* **After Expiration** — what happens to the poll after the end date:
  * "Deactivate the survey" — the poll disappears from the site.
  * "Turn off vote" — the poll stays visible but stops taking new votes.
* **Type** — "Open survey" shows the results to everyone who voted, and after the end it shows them to all. "Poll closed" shows no results on the site. A visitor who voted reads "Thank you for participating in the voting! The survey is closed, the results are only available to the administration of the project." The results of a closed poll are seen in the panel above its edit form. A closed poll is always saved with the behavior "Deactivate the survey".
* **Language** — the language version of the site in which the poll shows. The field is on a multilingual site.
* **Comments** — "Deactivate" closes the discussion of the poll, and "With control of moderator" and "Without control by moderator" open it. A poll tied to a module always has comments off.
* **To enable the selection of multiple options?** — with "Yes" a visitor ticks several answers with checkboxes, not one with a radio button.
* **Address** — the part of the path after `/voting/` for a poll without a module. An empty field takes the address from the title. The former address answers with a 301 redirect to the new one forever. A poll tied to a module has no page and no address of its own.

The button "Save" writes the poll and returns to the list with the answer "Changes were saved successfully." The answer "Error" means that the poll was not written. The answer "Security token mismatch!" means that the form is outdated and needs to be opened again.

### How a visitor votes

A visitor ticks an option and presses "Vote". After that they see the results of an open poll or the thanks of a closed one. The vote is remembered by a cookie, the IP address and the account for the period from the field "Interval between votings of the user, in days". Refusals of the voting:
* **"You have not specified the variant of the answer!"** No option is ticked.
* **"Your voice is not accepted! You already voted in the given interrogation."** The vote of this visitor is already counted.

The page "Surveys" on the site lists the polls without a module whose publication date has come. A finished poll stays in the list only with the behavior "Turn off vote".

---

## 3. Preferences

* **Interval between votings of the user, in days** — how many days the site remembers the vote of a visitor. Until the period has passed, the visitor sees the results in place of the form, or the thanks for a closed poll, and cannot vote a second time. The shipment sets 30 days.
* **Entries per page of the site** — how many polls the page of the poll list on the site shows. An empty field takes the number from "Preferences" (the window "Lists and live blocks"), and this number shows in the field in gray.
* **Page numbers in the pager of the site** — how many page numbers the pager of the poll list shows. An empty field also takes the common number.
* **The number of variants of the answer** — how many answer options can be added in the poll form. The shipment sets 25.
* **Display in a block of polls** — which poll the block `blocks/voting.php` shows. For the block to appear on the site, add it and turn it on in the section **Blocks**. The block shows one poll without a module:
  * "Last active" — the newest of those whose voting goes on.
  * "The last is completed" — the newest of the finished ones.
  * "Random active" — a random one of those whose voting goes on.
  * "Random is completed" — a random one of the finished ones.

  A finished poll gets into the block only with the behavior "Turn off vote". When there is no fitting poll, the block shows no poll.

The button "Save" writes the settings and answers "Changes were saved successfully." Refusals on saving:
* **"The field "…" takes a number from … to …."** The number is outside the limits, see the table below.
* **"Security token mismatch!"** The form is outdated. Open the tab "Preferences" again and save once more.
* **"There was a mistake at record of a file!"** The site could not write the settings file `config/voting.php`. Check the permissions on it.
* **"A configuration operation was interrupted. New configuration saves are refused until it is restored."** An earlier saving of the site settings broke off, and the site does not take new ones yet.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value: 1 in the field "Interval between votings of the user, in days" and 10 in the field "The number of variants of the answer". An empty field of the module's own pager or a zero in it takes the common number from "Preferences".

| Field | From | To |
| --- | --- | --- |
| Interval between votings of the user, in days | 1 | 3650 |
| Entries per page of the site | 0 | 100 |
| Page numbers in the pager of the site | 0 | 20 |
| The number of variants of the answer | 1 | 100 |
