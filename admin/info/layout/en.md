# Site builder

The section **Site builder** builds the pages of the site without editing templates and code. It edits the sections of pages, two menus, the parts of the theme around the content (the logo, the contacts, the footer) and the blocks at the edges. The screen takes the whole window. The structure stands at the left, the page of the site itself is in the middle, and the settings of the chosen part stand at the right. The section opens from the panel menu *Administrator* or with the button **Site builder** of the floating menu in the panel and on the site. Only an administrator with full access opens it.

> [!IMPORTANT]
> Every change goes into the **draft** at once, the file `storage/layout/draft.json`. The site keeps showing the published layout `config/layout.php` and the rows of the section *Blocks and banners* until the draft is published. The draft survives leaving the panel and does not leave with an update package.

> [!TIP]
> Start with a ready page: **New page** at the bottom of the settings, when nothing is chosen, opens the window of ready pages: "Landing page", "About us", "Contacts" and others. The sections of the set are then edited, moved and deleted like any others. While the site stands on the shipped layout, that is until the first publication, this button is called **Pick a ready page**.

> [!WARNING]
> The draft needs write access to the folder `storage/layout`. If the server cannot write there, the screen answers "The draft was not written: the folder storage/layout cannot be written.", and the changes are not saved. Give the server write permission on this folder and repeat the action.

---

## 1. The screen

| Place | What is there |
|---|---|
| Top bar | **Panel** leads back to the panel. Then come the choice of the page, the width of the page (desktop, tablet, phone) and the steps back and forward. Then **View as a guest**, **A link to preview the draft**, **Open the site**, **Check before publishing**, **Publication history**, **All commands**, **Help** and **Settings**. **Help** shows this guide in a window over the screen. At the right edge stand the state of the draft and **Publish** |
| Left | The structure: the tabs **Page**, **Menus**, **Theme** |
| Middle | The page of the site from the draft, as a visitor will see it after the publication |
| Right | The settings of the chosen part: the title, the fields, and the actions at the bottom |

> [!NOTE]
> The buttons stay in their places. Everything done with the chosen section, page, block or item stands at the bottom of its settings. Icons stand at the left, the red delete icon and the blue button of the main action at the right, the blue one last. The name of an icon pops up on hover. The button of a field, **Edit** at a text and **File Manager** at a picture, stands at the field itself.

The state of the draft is the green chip **Published** when the draft matches the site, and the orange **Draft · 3** when changes wait for the publication. The number in the chip equals the number of rows in the list "What will change" before the publication.

The page in the middle is drawn in the width of the chosen device. This is 1366 px for a desktop, 820 px for a tablet and 390 px for a phone. The page shrinks to the room it has, so any monitor shows the layout of the theme for this device. Frames, captions and the icon bar on the shrunken page keep their size.

The page in the middle reloads after each change and stays where it was scrolled. The blocks in it are those already on the site: changes of blocks show in the structure at the left, and on the page after the publication.

### Editing on the page

The page in the middle can be edited right on it. Its links, buttons and forms lead nowhere meanwhile.

| Action | What happens |
|---|---|
| Hover | A section, a part of the theme, a menu item or a block gets a dashed outline with a caption |
| Click | Chooses the part: it gets a frame, its settings open at the right, and the structure moves to its tab |
| A click on the text of the chosen part, a double click on any text | The text is edited in place. `Enter` saves a line, `Ctrl` + `Enter` a text of several lines, and `Esc` returns the former text. A click outside the text saves it too. The saved text shows in the settings at once |
| A double click on a Markdown text or on "Own HTML" | Opens the editor window, as the button **Edit** at the field does |

The chosen section has an icon bar in its top right corner. Its icons are drag, up, down, duplicate, copy the link to the section (if the section has an anchor), hide from visitors and delete. At the bottom edge of the section stands **Add section**: the library puts a new section under the chosen one. A section can be dragged by the icon with arrows, and a line shows where it will land. The module of the page has no duplicate button: a module stands on a page once. A hidden section leaves the page, and it can be shown again from the menu "…" of its row in the structure.

> [!NOTE]
> A block on the page is chosen with a click, but its zone and order change only in the structure at the left: the page shows the blocks as they are on the site.

**Site builder** in the floating menu of the administrator is one button in the panel and on the site. On the site it opens the builder on the page where you were, if it is the home page, a page of the builder or the page of a module. From other pages and from the panel it opens the builder on the home page. If a module has no page of its own yet, the builder shows it with the module content, and it gets into the draft with the first change.

**View as a guest** shows the page as a visitor without a sign-in sees it: sections, menu items and pages are picked by "Who sees it" for a guest. Blocks stay as the administrator sees them. A double click on this button, `Ctrl` + `Alt` + `P` or a command of the palette opens the **full-screen preview**. The structure and the settings leave, and a thin strip with the button **Back to editing** stays above the page. `Esc` on the page or on the screen returns to editing too.

After a reload of the screen in the same browser tab, the chosen part, the tab of the structure, the width of the page and the guest mode come back. The open page is written in the address of the screen, so it stays too.

> [!NOTE]
> The page in the middle is opened by a signature that is valid for two hours from the opening of the screen. If the screen stays open longer, after the next change its place holds "The preview link has expired or is wrong. Ask the site administrator for a new one." Reload the screen, and the page comes back. The draft is safe meanwhile.

---

## 2. The structure

**The tab "Page"** shows the chosen page from top to bottom:

* the row of the page itself, with its title and "Address: /…";
* **Header** — the parts of the theme and the menus that the theme draws in the header. They are shared by the whole site;
* **Page content** — the sections in order. The button **Add section** opens the library;
* **Blocks** — they are shared by the whole site. Under them stand the zones with their icons: **Left**, **Right**, **Center top**, **Center bottom**, then **Free blocks**. The number at the right of a block is its order in the zone. A zone that the page turned off is marked "Off". The button **Add block** starts a new block in the draft.
* **Footer** — the parts of the theme and the menus of the footer.

**The tab "Menus"** — the items of the menus of the theme. A menu switch stands above the list, then come the items. Under an item stands the name of the page or the module it leads to, and an own address is shown as it is. An item without an address shows "Drop-down item". The full address pops up on hover. **Add item** puts a new item at the end.

**The tab "Theme"** — the parts of the theme gathered by place: header, top bar, footer, whole site.

A caption that does not fit in the row ends with dots, and it pops up whole on hover. A click on a row chooses it, and its settings appear at the right. The row of a section, a menu item or a block can be dragged by the handle at the left of the icon. The menu "…" of a row hides, shows and deletes. For menu items it also nests an item into the item above it and moves it a level up.

Under the name of a block stands its kind: the file name, HTML, RSS or "System". The mark "Off" stands at a block that is off, and "Not on this page" at a block that the open page does not show. The row of a hidden section, of a block that is off or not shown by the page, and of a menu item for administrators only is dimmed.

> [!NOTE]
> A block is dragged inside its own zone. The field **Position** at the right moves it to another zone.

---

## 3. Sections

The library of sections is the window **Add section**. Its cards stand in groups, each under its own heading, from "Basics" to "For experts". A card shows the scheme of the section, its icon and its name. The groups above the cards and the search by name and description work together. A new section lands under the chosen one, and if no section is chosen, at the end of the page. The line under the title of the window says after which section it will land. The library opens with **Recent** and **My sections**, and each has its own button in the row of groups. Recent are the three types added last in this browser. They show while the search is empty.

| Group | What is in it |
|---|---|
| Basics | Cover, Features, Text and picture, Text, Steps, Call to action |
| Media | Showcase (a section of the module *Presentation*), Gallery, Video |
| Site content | Module content, Latest materials, Material (sections of the module *Content*) |
| Trust | Figures, Testimonials, Team |
| Contact | Questions and answers, Plans, Map and contacts |
| For experts | Site block, Embed, Own HTML |

The set of sections depends on the theme of the site. The theme brings its sections, and a module its own. The card of a section that the theme does not print is dimmed, and such a section cannot be added. A section that already stands on a page stays in the layout after a change of the theme. Its row in the structure is marked "The site theme does not print this section", and the site does not show it until the theme gets its template. **Module content** stands on a page once. It shows the answer of the module, and the entries of the module are edited in its section of the panel. The field **Module** in its settings chooses a module or a content type, and the value "Home" shows the module of the home page. When the module content already stands on the page, its card in the library is dimmed too. A click on a dimmed card shows the cause.

The settings of a section are laid out on tabs:

* **Content** — texts, links and lists (cards, steps, questions). A list element is added at the end, moved with arrows and deleted with a cross. The number at the name of a list shows how many elements there are and how many fit. When the list is full, the button **Add** is inactive. A visitor sees the button of a section only when it has both a label and an address. A new section comes without a button.
* **Look** — the picture, the focus point, the columns, the tone and other switches of the design. For a cover the picture, its description and the focus point show while **Picture on the right** is on. A section without design settings has no such tab.
* **Display** — the same fields as for the blocks of the site.

A Markdown text is edited in the editor window of the panel. The field shows the start of the text. The button **Edit** or a click on the field opens a window with the editor chosen in the profile of the administrator, with the file manager and a preview. Files uploaded from the window land in the folder `uploads/layout/`. **Own HTML** is edited in the same window with the code editor and goes out as it is. **Save** or `Ctrl` + `Enter` moves the text into the draft in one step. One such field holds 65 535 bytes, about 65 thousand Latin or 32 thousand Cyrillic letters.

> [!CAUTION]
> **Own HTML** goes out without a check: an unclosed tag breaks the whole page. For ordinary text take the section "Text".

The picture of a section, the footer mark and the picture for social networks are chosen with the button **File Manager**. The picture is taken from the files of the builder, or as a new file from the computer that is uploaded to `uploads/layout/` on choosing. The cross at the file name removes the picture.

The field **Leads to** chooses an address from a list. It holds the home page and the pages of the builder with an address of their own, then the modules and content types in alphabetical order. **Own address…** opens a field for an address of the site from `/` or an address `https://`. The first item of the list, "— nowhere —", removes the address. The field does not take a bare `#anchor`. An anchor is written after the address of a page, and for the home page it is `/#anchor`.

| Field of "Display" | What it does |
|---|---|
| Who sees it | "All visitors", "Registered users only", "Administrators only" or "Guests only" |
| Language | Only in this language. The field shows on a multilingual site |
| Show from, Show until | Dates outside which the section is hidden |
| Anchor | The address of the section on the page. A link `#anchor` leads to it. An anchor starts with a Latin letter and goes on with Latin letters, digits, `-` and `_`, up to 64 characters in all |
| On a phone, On a desktop | The devices on which the section is visible |

The actions of a section stand at the bottom of its settings:

| Action | What it does |
|---|---|
| Duplicate | A copy of the section under it |
| Copy to another page | A window with the pages of the site: the copy lands at the end of the chosen one |
| Save to my sections | The section with all its settings goes into **My sections** of the library, and from there its copy goes onto any page. My sections are shared by all administrators. The menu "…" of a card removes a section from there |
| Up, Down | The place of the section on the page |
| Copy the look, Paste the look | Move the settings of the tab **Look** (columns, tone, switches) to a section of the same type. The picture, its description, the focus point and the icon stay, because they are content. This browser tab remembers the copied look. Pasting is active at another section of the same type |
| Copy the link to the section | The address of the page with the anchor of the section. The button shows when the section has an anchor |
| Hide from visitors | The section stays in the draft but is not visible on the site. For a hidden section the button is called **Show to visitors** |
| Delete | Deletes the section from the draft |

**Module content** cannot be duplicated, copied or saved: it stands on a page once.

### Content and blocks in sections

Three sections show what the site keeps itself, and their content is not edited in the builder:

| Section | What it shows |
|---|---|
| Latest materials | The latest entries of the chosen types, the same the block `node.php` shows. The field **Types** without ticks takes all types whose settings give them to blocks. The field **Which** chooses new ones or those marked for the home page, and the field **How many** from 2 to 8. The tab **Look** chooses cards or rows, the date and the link "All" to the section of the type |
| Material | One entry by number: an article, a page or a document. The field **Material** searches published entries by title or number and shows up to 20 found, new ones first. **Show** chooses the whole text or the intro with the link "Read more". With an empty title the section takes the title of the entry |
| Site block | A block from *Blocks and banners* by number, as the tag `[block=N]`. Free blocks stand first in the list, because they show only this way. An ordinary block can be placed too, but it also stays in its zone. System blocks and blocks added in the draft are not in the list: a new block appears in it after the publication |

The text of an entry, its search, comments and translations stay with the entry and are edited in its section of the panel. The layout keeps only the number. The visitor cannot read an entry that is unpublished, deleted or closed to them. Such an entry does not show on the site, as with a block that is off. The section then disappears together with its frame.

The arrows ‹ › in the title of the settings move to the previous and the next part in the order of the structure: the sections of the page, the menu items, the blocks by zone. A field whose value differs from the site gets the button **Restore as on the site** next to its caption: it brings back the published value of this field, and the step can be undone.

---

## 4. Pages

The choice of a page in the top bar opens it on the screen, and the address of the screen remembers the page. Under the pages in the same list stand **Modules**, the modules and content types without a page of their own, in alphabetical order. A choice opens the page of the module the same way as the button of the floating menu from the site. **+ New page**, the last item of the same list, the button at the bottom of the settings when nothing is chosen, and a command of the palette open the window of ready pages.

| Ready page | Sections |
|---|---|
| From a text | A Markdown document: a line `# Title` with a paragraph under it becomes the cover, and each `## Part` with its text a section "Text" |
| Empty | No sections |
| Landing page | Cover, Features, Figures, Showcase, Testimonials, Call to action |
| About us | Cover, Text and picture, Team, Figures, Questions and answers |
| Services | Cover, Features as rows, Steps, Plans, Call to action |
| Portfolio | Cover, Gallery, Testimonials, Call to action |
| Contacts | Cover, Map and contacts, Module content "Feedback" |
| Questions and answers | Cover, Questions and answers, Call to action |
| News and articles | Cover, Latest materials, Material |
| Article | Cover, the whole Material |
| Jobs | Cover, Text, Steps, Call to action |
| Video page | Cover, Video, Text, Call to action |
| Opening soon | Cover "We open soon", Call to action |
| Event | Cover, Steps of the programme, Map and contacts, Call to action |
| Business card | A one-page site: Cover, Features, Text and picture, Questions and answers, Call to action, with anchors for menu items |

The theme of the site describes the ready pages. A section the theme does not have is skipped. In "News and articles" and "Article" the entry of the section "Material" is chosen after the page is created. Until then the check before publishing reminds of it. A page from a text is written in the editor window. Without a line `# Title` it is not created, and the screen answers "The page needs a title: a line "# Title"." Under the title only the first non-empty line goes into the cover and the description for search engines, so the intro takes one line. The rest of the text up to the first `## Part` and everything above the line `# Title` does not get into the page. The document holds 65 535 bytes. For a larger document the screen answers "The text is longer than this field can hold — 64 KB at most.", so split such a text into two pages. A page that opens with a cover is created without a title band. The address of a new page is made from its title and changes in the field **Address**.

| Field of a page | What it does |
|---|---|
| Title | The title of the page and of the band above it, up to 255 characters |
| Address | The address of the page on the site, in Latin letters. The field replaces Cyrillic letters with Latin ones and makes an empty address from the title |
| Description for search engines, Picture for social networks | The description and the picture in the head of the page. The description holds 500 characters |
| In search engines | **Show** or **Hide** the page from search engines |
| Who sees it | "All visitors" or "Registered users only". A closed page answers a guest with a refusal with the code 403 and a link to sign in |
| Title band | A band with the title above the content |
| Side blocks, Centre blocks | The same two fields as those of a module in *Modules*. Only the home page, the page 404 and pages without a module have them. A new page has both fields set to "Off" |

The fields **Address**, **Description for search engines**, **Picture for social networks**, **In search engines** and **Who sees it** exist only for a page with an address of its own. The home page, the page 404 and a page with module content do not have them.

The home page has no address and description of its own: its address is the root of the site, and its description comes from *Preferences*. A page with module content answers at the address of the module. The module itself sets its block columns in its form in *Modules*, and a content type in the form of the type. The settings of the page only show the columns. The button **Module columns** opens that form. So the list of a module and its inner pages share one set of columns. **Page 404** shows for any address that was not found, with the answer code 404, while it holds a section the visitor sees. Without such a section the site shows the ordinary error page. The home page and the page 404 cannot be deleted. Others are deleted with the red icon **Delete** at the bottom of the settings of the page.

**Copy** at the bottom of the settings of a page creates its copy with all sections, a title "Copy — …" and its own address. **Module content** stays with the original: a module answers at one address. The page 404 cannot be copied.

**A link to preview the draft** in the top bar opens the window **Preview link**. The field **Valid for** sets the term: 1 day, 7 days or 30 days, and 7 days are chosen first. The button **Create** shows the link, the term "Valid until …" and a copy button. The link leads to the draft of the open page, opens without signing in to the panel and is read-only. Above the content of the page opened by the link stands the mark "Draft: this page is not published yet.", and the screen of the builder does not have it. A new link cancels all former ones, and the page in the middle of the screen gets a new one. An expired or cancelled link answers "The preview link has expired or is wrong. Ask the site administrator for a new one."

---

## 5. Menus and parts of the theme

The settings of a menu item are **Title**, **Leads to**, **Who sees it**, **Icon** and **New window**. **Leads to** is a page or a module from the list, or an own address of the site from `/` or `https://`. **Icon** shows if the theme draws icons in this menu. An item without an address only opens its nested items.

**Add item** puts the item "New item" at the end of the menu. The chip above the list says how many levels the menu has: "One level" or "Two levels". Items can be nested only in a menu with two levels, and in the theme aurora that is the "Main menu". The first item and an item with nested items of its own cannot be nested. An item is dragged only among its neighbours. A nested item stays inside its item.

The theme itself describes its parts. In the theme aurora these are the logo and tagline, the version badge, the links of the top bar, the band above the footer, the contacts, the footer marks and the side tabs. Colors, fonts and spacing are tokens of the theme, and they do not change here. A footer mark of the theme aurora is a **Theme mark** or an uploaded **Image**. A **Theme mark** is one of the technology logos the theme carries itself. It is grey, and in its brand color on hover. The field **Caption** sets the alternative text of the picture and the hint. The field **Address** sets where the mark leads. Without an address the mark stays a picture. The part **Logo and tagline** edits the site name and the logo, the same settings as in *Preferences*. The field **Footer logo** picks a picture from the logos of the theme apart from the header. With the value "None" the footer keeps only the tagline. The lists of parts are limited. The top bar holds 10 links, the footer 6 marks, and the side 2 tabs.

> [!TIP]
> The values of the parts of the theme are kept by keys, so a change of the theme does not lose them: another theme shows the parts it describes.

---

## 6. Blocks

A block in the builder is a row of *Blocks and banners* with the fields of its screen. These are the title, the kind (file, HTML or RSS) and its field, the position and "Display the block in modules". The other fields are the switch, the running time and the action after it, the language and "Who can see this?" Changes, new and deleted blocks wait for the publication together with the draft. A system block (administration, user block) does not change its kind and cannot be deleted, only switched off. The settings of the feed `node.php` and everything else that is not here are edited in *Blocks and banners*, with the link at the bottom of the settings of the block.

**Add block** starts the block "New block" of the kind HTML. It lands last in the zone "Right", switched off and marked "In all modules". Fill in **Content** and switch the block on. The title of a block holds 60 characters. **Duration, in days** takes a number from 0 to 3650, and 0 means no limit. The menu "…" of the row of a block switches it on, off and deletes it. A new block has no link **Open in "Blocks and banners"** until the publication.

---

## 7. Publication and history

The button **Publish** opens the window **Before publishing**, and it moves the draft to the site in one action: the layout `config/layout.php`, the addresses of the pages and the rows of *Blocks and banners*. Either everything is written or nothing. The button is inactive while the draft matches the site.

The window has two lists, and each row leads to its place:

* **What will change** — new, changed and deleted pages, sections, menu items and blocks, changed parts of the theme and the order of sections and items;
* **Remarks** — what a visitor will stumble on.

| Remark | When |
|---|---|
| The site has no address | A link of a field or a link in a Markdown text leads to an address the site does not answer. It is not a page of the builder, not a module, not another address the site remembers for one of its pages, and not a file of the uploads |
| The page has no anchor | A link `#anchor` in a Markdown text leads to an anchor that no section of the page has |
| The picture has no description | A picture of a section or of a text without a description, and for a footer mark a mark without a caption. Search engines and screen readers read the description. A decorative picture may keep an empty description |
| The picture weighs more than 500 KB | The picture file in the uploads is heavier than 500 KB |
| Empty title, Not a single item | The section has nothing to show. For the section "Material" an empty title is no remark, because it takes the title of the entry |
| No video set, an embedding needs an address starting with `https://` | A section "Video" without a clip, an "Embed" without a safe address |
| The anchor repeats, the dates are mixed up, the display period is over, not visible on any device, hidden | The section will not be seen on the site, or will be seen in the wrong place |
| The address is taken, No description for search engines | A page of the builder |
| The button leads nowhere | A button of a section or of a plan has a label but no address: a visitor will not see such a button |
| An item without a title, the item leads nowhere | A menu item |
| The block has no content, the text of the block does not fit, the block has no feed address | An HTML or RSS block |
| No material picked, or it is not published | A section "Material" without an entry, or with an entry that is not on the site |
| No block picked, or it was deleted, the block is off | A section "Site block" with nothing to show |

Remarks do not stop the publication, except three remarks about blocks: a block without content, the text of a block that does not fit, and an RSS block without a feed address. Such a block stops the publication. A block without a title or with a feed that cannot be read stops it too: a notice tells about them. With other remarks the button is called **Publish anyway**. The field **Note** takes up to 120 characters about what was done. `Enter` in it publishes, and the note stays in the history. **Discard all changes** at the bottom left of the window makes the draft the same as the site now. It is one step, and it can be undone. Without publishing, the button **Check before publishing** opens the same window.

On publication:

* A new page gets its address. If the address is taken or matches a module or a service address, a number is added to it, and the field **Address** shows the address the page got.
* The old address of a renamed page answers with a jump to the new one.
* The address of a deleted page answers with an error page with the code 410, and a new page will not get it.
* The site name and the logo are written to *Preferences* right after the publication. If this write fails, they stay in the draft, and a notice says so.

After the publication the draft matches the site, and the steps back start anew.

| Publication stopped | Why |
|---|---|
| A block was changed in the section *Blocks and banners* | The row of the block was changed or deleted there after the draft touched it. The site stays as it was. Check the block and publish again |
| A block was not saved | A block is written by the same rules as in *Blocks and banners*. Without a title, without content, with a text larger than the field or with a feed that cannot be read at a new address, it is not saved. A notice names the block and the cause, and the site stays as it was |
| The site changed after the screen was opened | Someone else wrote the layout of the site. A notice names who and when, and the next publication replaces the site with the draft |
| The address of a page was not written | The site did not take the address: all variants with a number are taken, or the write into the database failed. The site stays as it was |
| The publication was not written | The write failed for another reason. The site stays as it was, and the site log names the cause |

There is one draft for all administrators. If the draft was changed in another window or by another administrator, a change from this window is not written. A notice names who changed the draft and when, and the screen shows these edits. After that the action can be repeated.

The window **Publication history** keeps the last ten publications with the date, the note, the author and the number of pages, sections and blocks. The mark "Live now" stands at the version that matches the site. **Back to the draft** makes the layout, the blocks, the site name and the logo of the draft the same as in this version. **Bring back one section** opens the sections of the version. The chosen section returns to its place if the page still holds it, and otherwise to its former place in the order of the page. A section of a page that is not in the draft cannot be brought back this way. Bring back the whole version then. Both actions are one step, and it can be undone. The version returns to the site after a publication.

> [!WARNING]
> If the database did not confirm the publication, a notice sends you to *Preferences*. Open the section and click the link **Restore configuration** in the warning at the top: it opens the tab "Recovery". Until the operation is completed, no settings save. The button **Restore configuration** under the table on this tab completes it.

---

## 8. Steps and commands

| Keys | What they do |
|---|---|
| `Ctrl` + `Z` | Undo step |
| `Ctrl` + `Shift` + `Z`, `Ctrl` + `Y` | Redo step |
| `Ctrl` + `D` | Duplicate the chosen section |
| `Alt` + `↑`, `Alt` + `↓` | Move the chosen section up or down |
| `Delete` | Delete the chosen section. `Ctrl` + `Z` or **Undo** in the notice brings it back |
| `Ctrl` + `K` | All commands |
| `Ctrl` + `Alt` + `P` | Full-screen preview |
| `Ctrl` + `Enter` | Save the text in the editor window |
| `Esc` | Close a window, leave the preview, clear the choice. While a text is edited on the page, return the former text |

The keys work when the cursor is on the page in the middle too. While a window is open, only `Esc` and, in the editor window, `Ctrl` + `Enter` work of these keys. In a field of the settings `Ctrl` + `Z`, `Ctrl` + `D`, `Delete` and the arrows with `Alt` belong to the field, not to the section.

The steps are kept in the draft: the last 50, one per change. Deleting and hiding offer **Undo** right in the notice. A wrong value of a field is not taken: a notice names the field, and the field returns its former value.

The palette **All commands** searches commands, section types, the sections of the page, the parts of the theme and the menus, and the pages of the site. The first group of the palette, "Actions", gathers the commands of the screen. These are **Undo step**, **Redo step**, **Publish**, **Check before publishing**, **Publication history**, **View as a guest**, **A link to preview the draft**, the preview and **Help**. **Add section**, **New page**, **Add block**, the tabs of the structure, the width of the page, **Settings** and **Open the site** stand there too. The row "Add: Cover" places a section, as a card of the library does. The group "Whole site" opens a part of the theme or a menu on its tab.

---

## 9. What is set elsewhere

The window **Settings** shows the published file `config/layout.php` on the tab **File**, read-only: the builder edits the draft, and the draft gets to the site by a publication.

At the bottom of the window stands the transfer of a layout between sites:

* **Download file** saves the layout of the draft (the parts of the theme, the menus, the pages with sections) into a JSON file named `layout-YYYY-MM-DD.json`.
* **Upload file** takes such a file into the draft in one step, and it can be undone. The file must have the extension `.json` and weigh up to 1 MB. Each value is checked the same way as in the settings. A file with a section the theme does not have, or with a value that did not pass, is not taken, and a notice names what is wrong. It names up to five places. The screen refuses a foreign JSON file with the words "This is not a file of the site builder." The file does not carry the blocks, the site name and the logo. They stay with the site. An uploaded layout gets to the site by a publication.

> [!NOTE]
> Only JSON is uploaded. A PHP file is not taken: it would be code the site runs.

The builder has no settings of its own, and the tab **Links** leads to where they live:

| Section | What is there |
|---|---|
| *File Manager* | Pictures and files of sections, the row `layout` and the folder `uploads/layout/`. Only administrators upload |
| *Editor* | The row opens the section *Administration*. The field *Editor* of the profile sets the editor of Markdown texts. The window *Options* changes the same |
| *Preferences* | The site name and the logo |
| *Blocks and banners* | The content of blocks |
| *Modules* | The block columns on the pages of modules |
