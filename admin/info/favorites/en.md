# Favorites

The section **Favorites** collects the bookmarks that users set with the star "Add to Favorites" on content and forum topics. A user sees their own bookmarks in the account, on the page "Favorites". The list of this section shows the bookmarks of all users, so it tells which content interests visitors. The limits of the feature are set here too. Only an administrator with full access opens this section.

---

## 1. Home

The same item may stand in the list several times when different users added it. The entries run from newest to oldest.

* **No.** — the number of the entry.
* **Title** — the name of the saved item as plain text. A long name is cut, and the full one shows on hover.
* **Module** — "Forum", or the module and the content type, such as "Content - News".
* **Posted by** — the nick of the user who added the bookmark. When the user no longer exists, the cell says "Guest".
* **Date** — when the bookmark was added, and the exact time shows on hover. When the time of a bookmark was not recorded, the cell is empty.
* **Options** — the button `…`: **Detailed view** opens the page of the item on the site, and **Deleting an object** removes the bookmark.

> [!CAUTION]
> Deleting removes the row at once. The deletion reaches the server after 10 seconds, and until then the button "Undo" in the notice cancels it. After that the bookmark is erased from the database and leaves the account of the user.

**Filter.** Above the table stand **Module** ("All", the forum and the content types that have bookmarks) and **Search** by the number of the entry ("No.") or by the nick ("Posted by"), and "Posted by" is chosen at first. The choice of a module applies at once, the search with the button "OK". The search finds a part of a number or of a nick. Matches are highlighted, and the key "/" puts the cursor into the search field. The count, the pages and the actions on marked rows follow the same condition. When nothing matches, the list says "Nothing found" and offers the button "Reset filter". When there are no bookmarks at all, it says "No info".

**Marked rows.** The checkbox at the end of a row, or the key X on the row under the cursor (J and K move the cursor), marks a row. The checkbox in the header marks the whole page. Below the table stand "Selected: N", the choice of an action and "OK". The action reaches the server after 10 seconds, and until then the button "Undo" in the notice cancels it. There is one action, **Delete**.

**All pages.** When the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is every row of the current filter. The chosen action then reaches the server after the same 10 seconds, in portions of 100 rows. A line above the table shows "Processed X of N". The button "Pause" stops and resumes the work, and "Clear selection" brings the choice back to the page. Rows that appeared after the list was shown are not touched. Closing the tab stops the work, and what is done stays done.

> [!TIP]
> A click on the column header "Title" sorts the rows of the current page: equal names stand together, and the most saved items show. Up to 1000 bookmarks on one page come with the choice "All" in the chip of the number of rows at the pager.

---

## 2. Preferences

The tab has two fields in the window "General": "Maximum number" and "Enable favorites?". The button "Save" writes both, and the panel answers "Changes were saved successfully."

* The page of favorites in the account is not split into pages: all bookmarks lie on shelves, one shelf for each module. The page size and the number of page links of the favorites list in the panel are shared by all lists of the panel. They are set in "Preferences", in the window "Lists and live blocks".
* **Maximum number** — the limit of bookmarks of one user. When it is reached, the star sets no new bookmark, and its hint says "The maximum of N favorites has been reached". If you lower the limit below what users already have, their bookmarks are not deleted. New ones are not set until the user removes the extra ones.
* Only signed-in users set bookmarks. The content type must have the feature "Favorites" on in its settings in the section "Content".

> [!IMPORTANT]
> **Enable favorites?** — the main switch. With "No", the star "Add to Favorites" is hidden and off on the whole site, in content types and on the forum. The page "Favorites" and its item in the account are hidden too. Saved bookmarks stay in the database and in the list of this section.

---

## 3. What the user sees

The page of bookmarks in the account is `Account → Favorites`. Knowing how it is built helps to read support requests.

* **Tiles.** Four tiles stand above the bookmarks. These are the quota "N of M" with the caption "Free N of M" and the number of modules with the list of their names. Two more tiles are the module with the most bookmarks and the date of the last bookmark with its title. When the limit is reached, the quota tile turns to an alarm tone.
* **Search and shelves.** The search tile holds a field, a counter of matches and chips of modules. Choosing a chip or typing in the field narrows the shelves without reloading the page. The search looks in titles and module names, and a match is highlighted. Below lies one shelf for each module, ordered by the number of bookmarks. A shelf folds with a click on its header and keeps its state in the browser. The row of a bookmark leads to the item and carries the buttons "Show" and "Delete".
* **Empty list.** When there are no bookmarks, or the last one is deleted, the stub "No info" takes the place of the shelves. When no bookmark fits the search or the module, the stub is "Nothing found" with the button "Reset filter".

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field "Maximum number" gets the value of a new installation, 500 bookmarks.

| Field | From | To |
| --- | --- | --- |
| Maximum number | 1 | 100000 |
