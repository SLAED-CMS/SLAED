# Blocks and banners

The module **Blocks and banners** manages the structural parts of the design: standard and free blocks. You can show HTML code and connect PHP files and RSS feeds in set positions of the site. You can also show them with a tag in a text written by an administrator with full access.

---

## 1. Home

The list of all created blocks, grouped by position. A hint above the table explains the order and free blocks.

**Groups of the list** — header rows for the four positions: *Left*, *Right*, *Center top*, *Center bottom*. Free blocks are gathered in a separate group at the end of the list. The header of a group is clickable: a click folds or unfolds its blocks (arrow icons at the right show the state, and the browser remembers the choice).

**Columns of the table:**
* **No.** — the number of the block. It is written in the tag `[block=number]`.
* **Title** — the name of the block. The icon `i` next to the name shows a popup hint: "Name", "Language" if one is set, and "Time left". The last row holds the rest of the term, "Unlimited" or "Expired".
* **Type** — the kind of content (`HTML`, `File` or `RSS/RDF`, `System`). Two marks may stand next to it. **Block file missing** means that the file from the field "Filename" is not in the folder `blocks/`, and the pointer shows the path. **No such page** means that the places of showing hold a value that no page of the site answers to, such as the name of a deleted module. The pointer shows these values for it. The administrator decides what to do with them in the editing form of the block.
* **Access** — the access level (All visitors, Registered users only, Administrators only, Guests only).
* **Position** — the order of output inside the group. The cell holds a drag handle and a number. Free blocks have the chip "Free block" with a wind icon in place of the number. A free fixed block has a pin icon on the chip, and the hint under the pointer calls it "Free fixed block". Position and order do not apply to free blocks.
* **Status** — an icon of the state. The header of the column holds an icon in place of the word too. A green tick means the block is on, and a grey crossed circle that it is off. A hint gives the word. A block whose term has run out shows as off. The status is switched through the fan "Options".
* **Options** — the button "⋯" opens a fan of actions over the row (it does not cover the neighbouring rows): *Full editing*, *Deactivate* or *Activate*, *Deleting an object*. A system block has no deletion.

**Changing the order** — hold the handle in the column "Position" and drag the row to a new place. Dragging works only inside its own group. When you try to move a row into another group, the target row lights up red. The new order is saved at once, without a reload of the page, the saved row flashes green, and the numbers are counted anew automatically.

The numbers in each group always run in a row from 1. A new block takes the end of its position. A block moved to another position in the editing form takes its former number there (or the end, if there are fewer blocks), and the position it left closes up. After a block is deleted, the numbers of its position close up as well.

The button **Sorting** in the hint above the table numbers the blocks of all four positions anew in a row from 1. It is needed if the numbers went wrong after a hand edit of the database.

> [!NOTE]
> The status changes through the fan "Options" without a reload of the page. The icon in the column "Status" switches at once, a notice with "Undo" shows at the bottom, and the change reaches the server after 10 seconds. Deleting works the same way. The row disappears at once, and "Undo" brings it back until 10 seconds have passed. Changing the order by dragging happens without a reload too.

---

## 2. Add

Creates a new block (HTML, RSS) or ties an existing file from `blocks/` to a block.

* **Title** — the name of the block, required, up to 60 characters. System language constants may be used (such as `_LOGIN`, `_SEARCH`).
* **RSS channel link** — the address of a news feed, up to 200 characters. The block reads the feed at a new address on saving. If it cannot be read, the block is not saved, and the form stays open with the warning "There is a problem with the RSS file. Check the link!" If the feed at the former address cannot be read, the block is saved with the former text of the feed.
* **RSS channel** — a list of ready channels. The variant "Standard" takes the address from the field "RSS channel link", and a channel from the list replaces it. For an ordinary block keep "Standard" and an empty link, and the block then shows the field "Content".
* **Refresh time** — how often the RSS is read (from 30 min. to 24 hours).
* **Filename** — the choice of a file from the folder `blocks/`. When adding, the list holds the files that no block uses yet, and `node.php`, which any number of blocks can use. The variant "None" leaves the block without a file. In the editing form of a file block the list holds all files of the folder, and there is no variant "None": a file block stays a file block. Do not choose there a file that another block already uses. If both a file and an RSS feed are chosen, the block becomes a file block, and the address of the feed is not saved. If the file of the block is not on the server, visitors and module administrators do not see the block. An administrator with full access sees "There is a problem right now with this block!" in its place. In the editing form such a block gets a warning, and the missing file stays chosen with the mark "Block file missing" until you choose another one.
* **Type** (only for the content block `node.php`, in the editing form) — the content types the block takes its feed from. You can tick one type, several or none. The list holds the types that have blocks on in their settings. Without ticks the feed is gathered from all such types. Under it stand **Show** ("New" or "Home", that is the content marked for the home page) and **Number in the list**, a number from 1 to 50. A new block takes all types, the showing "New" and 10 rows. The block does not save a number outside these limits and answers "There is a problem right now with this block!" It answers the same to the showing "Home" if a ticked type has "Home page" off in its settings.
* **Content** — the text of the block in Markdown, in an editor with a preview. It is kept as typed, and HTML tags outside `[usehtml]` show as text. The field holds 64 KB, and embedded images do not fit into it: upload a picture as a file. A block without content, file and RSS is not saved, neither when adding nor when editing: the form opens again with what was typed and names the cause. When adding, an RSS feed that could not be read refuses the same way.
* **Position** — one of the four positions of the page: *Left*, *Center top*, *Center bottom*, *Right* (as in the list "Home").
* **Display the block in modules** — the choice of the pages where the block shows. A block without a single tick shows on all pages.

  **What the list holds.** The modules of the site, each content type apart ("News", "Files", "Documentation" and others) and the pages of the site builder that have an address of their own. A block ticked for a type shows on the pages of that type, and for a page of the builder on that page itself. The hint at a name shows the kind and the code, that is the module, the type or the page of the builder with the name `page-<number>`. A page of the builder that holds a module answers with the name of its module.

  **No such page.** A value that no page of the site answers to stands in the list ticked, with the kind "No such page", and a warning shows above the form. Remove the tick, and the value goes on saving, or keep it.

  Special switches stand at the end of the same list:
  * **Home** — show the block on the home page too, together with the ticked pages. Without it a block with ticked pages does not stand on the home page. This tick alone shows the block only on the home page.
  * **Home page only** — show the block *only* on the start page of the site. The ticks of pages in the list are then not saved.
  * **In all modules** — show the block on all pages. The ticks of pages in the list are then not saved. Together with "Home page only", "Home page only" applies.
  * **All except the checked modules** — turns the meaning of the ticks around, and the block shows everywhere *except* the ticked modules. Together with "Home page only" the block shows everywhere except the home page.
  * **Free block** — takes the block out of the automatic output of positions. It shows only through a tag (see "Kinds of blocks"). The other ticks are saved only if "Free fixed block" is ticked too.
  * **Free fixed block** — a free block that, when shown through a tag, also follows the limits of the list of modules and of the switches above. It is ticked together with "Free block".
* **Language** — the language of the site in which the block shows, or "All". The field shows when the site is multilingual.
* **Enable?** — switch on (Yes) or off (No).
* **Duration, in days** — the number of days the block stays on, no more than 3650. `0` means without a limit. For a block with a running term the field is empty, and the hint under it names the rest. An empty field keeps the term, `0` removes it, and a number sets a new term from the day of saving. Switching on a block whose term has run out removes that term.
* **After expiration** — what the site does with the block after the term: "Deactivate" or "Delete". The action runs at the first showing of a page where the block shows: in its position or through a tag.
* **Who can see this?** — who the site shows the block to: "All visitors", "Registered users only", "Administrators only" or "Guests only". An administrator with full access sees the block with any value.

The button **Create** saves the block and opens the list with the message "Changes were saved successfully."

> [!TIP]
> The code of banners, scripts of ad networks, analytics counters and any HTML layout are put by an administrator with full access into the field **Content** inside `[usehtml]…[/usehtml]`, without a separate block file.

---

## 3. Create

Creates PHP and HTML files of blocks right from the panel (in the folder `blocks/`).

* **Filename** — the name of the file in Latin letters, up to 200 characters. Letters, digits, "_" and "-" stay in the name, other signs are removed, and the extension `.php` is added by itself.
* **Type** — `PHP` or `HTML`.

The button "Create" opens a full code editor with syntax highlighting for the body of the script (or the HTML markup). After saving, the list of blocks opens with the message "The file was saved successfully.", and this file can be chosen on the tab "Add". If the file could not be written, the tab "Code" opens with the message "An error occurred while writing the file!"

If a file with this name already exists, the editor opens empty with a warning above it. Saving replaces the whole content of that file.

> [!CAUTION]
> When you write the PHP code of a file block:
> To put information on the screen, add to the variable **`$content .= 'Your markup';`**. Strictly **do not use** the standard output functions `echo`, `print` or `printf` right in the body of the PHP file of a block: this breaks the output structure of the layout of the site theme.

> [!NOTE]
> The editor takes only the body of the block: the system adds the service wrapper (the header of the file and the guard against direct access `if (!defined('BLOCK_FILE')) { ... }`) automatically on saving. For the type `HTML` the content is saved inside the construction `<<<BLOCKHTML ... BLOCKHTML;`. If you create a block file by hand (over FTP), add the guard `BLOCK_FILE` yourself.

A block file is written with a version. If it was changed while the editor was open, the save is refused, and your text stays in the form. A warning shows above the form, and a second save writes your text over the other edit. Empty code is not saved. The form stays open with a warning, and the file is neither created nor changed.

---

## 4. Code

The built-in source editor for existing file blocks.
* **Filename** — a dropdown list of the files of the folder `blocks/` that no block uses: a file chosen in a block does not show here.

The button "Save" under the list opens the chosen file in the code editor for direct edits. This saves you a connection over FTP for small changes. Above the editor the line **Filename** names the open file by its path from the root of the project (`blocks/<file>`).

---

## 5. Editing a block

"Full editing" in the "Options" of a row of the list "Home" opens the editing form. It stands in the window **Block**. Its header holds the title of the block after the name of the window, and a chip with the kind at the right: "HTML block", "File block" or "RSS block". The form holds only the fields of this kind. An HTML block has "Content", a file block "Filename", an RSS block "RSS channel link" and "Refresh time". The other fields are the same as on the tab "Add". The button "Save" opens the list of blocks with the message "Changes were saved successfully."

---

## 6. An announcement on the home page

An announcement for visitors is an ordinary block. On the tab "Add" set:

* **Title** and **Content** — the subject and the text of the announcement;
* **Position** — *Center top*: the block stands above the content of the page;
* **Display the block in modules** — *Home page only*;
* **Duration, in days** — how many days to show it, `0` for no limit;
* **After expiration** — *Deactivate*, so that the block stays in the list switched off, or *Delete*;
* **Who can see this?** — such as *Guests only* for a call to register. **Language** — on a multilingual site.

> [!TIP]
> A centre block shows only where the field **Centre blocks** of the page lets its zone through. The home page of a new site shows both zones. Change the field in the settings of the page in the **Site builder**. A module without a page there keeps the field in its settings in the section **Modules**.

---

## 7. Kinds of blocks

### Standard blocks

They are tied to positions in the template of the theme (Left, Right, Center top, Center bottom). Visibility, rights, terms of showing and the tie to modules are managed by the standard fields of the panel. One fragment of the theme styles all blocks, and there are no separate templates per position (for the author of a theme: `fragments/block-all.html`).

On the site each block has a **gear** at the right of its header, and only an administrator with full access sees it. It opens three actions. **Configure** opens the form of the block here, **Switch off** takes the block off the site, and **Delete** deletes it after a confirmation. A system block has no deletion. After switching off or deleting, the list of blocks opens with the result. The block "Poll" has one gear. It holds the editing and deleting of the poll itself first, then the actions of the block. The block "Administration" has no gear, because it has a console of its own. A block with a live chip of its own, such as "User information", keeps the gear to the left of the chip.

A special subkind is **system blocks** (type `System` in the list): blocks built into the core, such as "Administration" and "User block". The system creates their content. Their position, order, rights and status are managed as for ordinary blocks. A system block cannot be deleted, neither here nor in the **Site builder**: it can only be switched off. Its kind does not change: a file or a feed address sent with the form is not saved, and empty content is not a refusal.

The block "Administration" differs in two ways. Only administrators see it, and on the site it always stands **first in its column**, whatever its order. Its row still sets the column, the switch, the pages of showing and the language. In the panel it stands on the home page, and when the floating menu is off in "Options", on every page of the panel. Otherwise the own links and "Observation" would be missing outside the home page. It holds a summary of visitors as a ring of shares, and the keys "Administrator panel", "Observation", "Update", "Site" (in the panel), "Own links" and "Sign out". On the site the key "This page in the panel" joins them if the open page has a section in the panel and the administrator may open it. It leads to the editing of the open content, to the list of its type or to the panel of the module.

**Observation** is a window of an administrator with full access. The ring of the summary and the key with a pulse open it, and a module administrator sees only the summary. The window shows how many visitors are on the site now, how many pages they have open and from how many countries they are. It also holds a strip of shares, the list "Who and where", the most opened pages and the countries. The list "Who and where" shows the name, the open page, the IP with the country and the time of the last action. A switch at the top keeps one type of visitors in the list. Bots stand in the list under the same names as in the statistics, such as `No Sec-Fetch`. Requests of the system itself with the agent `SLAED/` and the calls of the scheduler by Cron are not in the window, because they write no session. The window takes only current sessions and has no history. While it is open and the tab is in view, the data update with the interval "Live blocks of the panel" from "Preferences" (10 seconds by default). The live chip in the strip of the window pauses the update and shows when it happened. The window is dragged by its title and can be maximized, and "Statistics" in its footer leads to the statistics module.

**Own links** are the links from the content field of the block. Only administrators with full access see them, and each opens in a new tab. A link is written in Markdown, one per line of a list, as `- [Name](address "Hint")`. The hint is optional. An HTML link `<a href="address">Name</a>` is read too. In the address and the hint, `[homeurl]` is replaced with the address of the site from the setting "Site URL" (`https://example.com`), and `[host]` with its name without the protocol (`example.com`). So a link that checks the site in an outside service always leads to this site, such as `- [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=[homeurl])`. `[admin]` is replaced with the address of the panel of this site with its real file name, so a section of the panel is written as `- [Database]([admin]?name=database)`, not through `admin.php`. A link such as `javascript:OpenWindow('address', …)` becomes an ordinary link to this address, and an address without a leading `/` is read from the root of the site. If a link leads to a file inside the site that is not on the server, it gets the mark "No file", and an orange dot shows on the key "Own links". The rest of the HTML of the field, apart from the links, does not show in the block.

### Free blocks

A special kind of blocks. A free block is taken out of the automatic output of positions and shows only where the content holds an insertion tag.
To make a block free, tick the switch `Free block` in the table "Display the block in modules" when you add or edit it.

A free block can be shown in two ways: with a tag in content and with a tag in the template of the theme. In both cases `id` is the number of the block from the column "No." of the list (for file blocks the ID of their entry in the list is used).

**1. A special tag in content:** `[block=id]`

One of the special tags of content markup (the full list is in the help of the section "Preferences", block "Content markup"). The tag shows the block in any text of the site, such as content, a page or a forum post. Only **an administrator with full access** may write it, as with `[usehtml]` and `[usephp]`. For everyone else the tag is cut out on saving, so the author of a forum post or a comment cannot place a block. A tag inside backticks or a code block stays text.

**2. A tag in the template of the theme:** `{% freeblock id %}`

It goes into the HTML files of the theme (`public/templates/theme/layouts|partials|fragments/*.html`), where the block is needed in the layout itself, outside the standard positions.

Example: `{% freeblock 42 %}` in `layouts/app.html` shows the block with ID 42 on all pages that use this layout.

Both tags use one output mechanism and the same rules (see below), and only a number ID is allowed. Do not confuse `{% freeblock id %}` with the construction `{% block name %}`: the latter belongs to the layout inheritance of the template engine and has nothing to do with the blocks of the site.

> [!IMPORTANT]
> A block marked as `Free block` is taken out of the automatic output of the site: it stops showing in its position whatever its settings. When any tag shows it, the status, the term, the tie to a language and the rights "Who can see this?" apply. For a `Free fixed block` the limits of the list of modules apply as well. If the block does not exist, is off or is not available under these conditions, the tag shows nothing, without an error message.

> [!NOTE]
> The tags are not processed in the content of the blocks themselves. The tag `[block=id]` inside an HTML block and the tag `{% freeblock id %}` inside the template of a block stay without output. Blocks cannot be nested in each other. Both tags work only on the site and do not show a block on the pages of the panel.
