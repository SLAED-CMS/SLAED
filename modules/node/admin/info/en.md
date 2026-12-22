# Content

The section **Content** serves all content sections of the site with one core. These are news, pages, questions and answers, files, a media library, links, documentation, a help desk and any other sections you create yourself. Each such section is a **type**. A type gets its own public address `index.php?name=<type name>`, its own categories, additional fields, upload and rating rules, and its own look on the site.

> [!TIP]
> A new section is easiest to start from a shipped profile: it already holds the display mode, the features, the resource roles and the fields for the task. The sixteen profiles are listed in part 5.

---

## 1. Basic terms

* **Type** — a section of the site and its rules: what can be done with materials, how the list looks, who may submit materials, which files are attached. A type is turned on and off as a whole.
* **Material** — one record of a type: a news item, a page, a file, a question, a help desk request.
* **Resource** — a file or an external link attached to a material by a **role**: a cover, a gallery, a file to download, a source for the player. Roles are set in the type settings.
* **Extension** — an additional behavior of a type: `support` makes the type a help desk, `sync` pulls the text of materials from an external source, `event` turns the type into an events calendar.
* **Profile** — a ready type definition from the shipment, a handy start for a new type (part 5).

---

## 2. Home (the list of materials)

The list shows the materials of the types you moderate. Above the table stand two filters. **Type** picks one type or "All", and **Status** picks a state, "Published" by default. The columns of the table are "No.", "Title", "Type", "Date", "Posted by", "Status" and "Options". The column "Date" holds the publication date. When nothing waits for review, the list says that the queue is empty.

### States of a material

| State | What it means |
|---|---|
| **Draft** | saved but not sent anywhere, and visible only to moderators |
| **Waiting for review** | sent and waiting for the decision of a moderator |
| **Published** | visible to visitors, but only from the publication date and until the end date, if one is set |
| **Disabled** | taken off publication and kept |
| **In the trash** | removed from all pages of the site, and its links and files are kept |

Allowed transitions:

| From | To |
|---|---|
| Draft | Waiting for review, Published, In the trash |
| Waiting for review | Draft, Published, In the trash |
| Published | Waiting for review, Disabled, In the trash |
| Disabled | Waiting for review, Published, In the trash |
| In the trash | Disabled |

> [!IMPORTANT]
> To move a material to "Waiting for review" or "Published", it must have the required fields filled in and the minimum number of resources of each role attached. A draft and a disabled material may stay unfilled. A material whose end date has already passed is not moved to these two states either. On a refusal the panel says that the material was not saved and asks to check the fields. The key of the field or role that caused the refusal stands in brackets.

> [!NOTE]
> A material always returns from the trash **disabled**: nothing is published again by itself. A moderator who approved a material of someone else (the transition "Waiting for review" → "Published") gets points for moderation.

### The action menu

The row menu holds "Detailed view" (the material on the site), "Full editing" (the edit form), the transitions to the allowed states and "Delete". The transitions are named by the action: "To drafts", "Send to review", "Publish", "Disable", "To the trash". After a transition the panel writes "The state has been changed." and returns to the list. "Delete" **deletes for good**.

> [!CAUTION]
> **A final deletion cannot be undone.** The material is deleted together with its comments and favorites marks, and the points for publishing the material and for the comments on it are taken off. The files of its resources are deleted from the disk together with it. If the material may be needed, send it to the trash.

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks the row, and the checkbox in the header marks the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action goes to the server after 10 seconds, and until then the button "Undo" in the notice cancels it. The action is **Delete**, the same final deletion. The server takes the version of each material at the moment of the deletion, so an edit made after the list was opened does not stop it. The move to another state stays in the row menu.

**All pages.** When the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is all rows of the chosen type and state. The chosen action then goes to the server after the same 10 seconds, in portions of 100 rows. The line above the table shows "Processed X of N". The button "Pause" stops and resumes the work, and "Clear selection" returns the choice to the page. Rows that appeared after the list was shown are not touched. A closed tab stops the work, and what is already processed stays.

> [!NOTE]
> A change of state checks the version of the record. If another moderator changed the material in the meantime, the state does not change. Open the current record and repeat.

When the filter "Type" holds a type with a help desk, the queue of requests opens in place of this list (part 6).

---

## 3. Adding and editing a material

The tab **Add** at once opens the form of the first type among those you moderate. Another type is chosen in the selector **Type** in the header of the section: the form rebuilds for it, and unsaved input does not carry over when the type changes. Types with a help desk are not shown in the selector.

A new material has a choice of state next to the button "Save": "Draft", "Waiting for review" or "Published". "Draft" is chosen by default. After the creation the panel writes "The material has been created." and opens the edit form of this material. Saving an edit does not change the state. It is changed in the row menu of the list (part 2).

The set of form fields depends on the features of the type (part 4):

* **Title** — required, up to 100 characters.
* **Categories** — one tree of checkboxes. The material gets into all ticked categories. A ticked row carries the chip "Main" or "Additional". A press on "Additional" makes the category the main one. If no main one was chosen, the first ticked one becomes it. The main category decides the language of the material and the right to view it.
* **Introduction** and **text** — in the active editor of the site.
* **Additional fields** of the type — for example, the version and the site for files, the year, the director and the length for the media library.
* **Related materials** — the numbers of materials of the same type, separated by commas. In the form on the site only moderators of the type see this field.
* **Parent material** — the number of the material under which this one stands in the document tree.
* **Resources** — a row of its own for each role of the type: the file manager button and the title of the resource. The download role is labeled "Files". If a role takes several resources, a green sign "+" stands before the label and adds one more row. The file manager shows the allowed formats and sizes.
* **A file leaves together with its row.** The site deletes a file from the disk when another file is saved in the resource row, when the row is cleared and when the material is deleted for good. If the saving is refused, the file sent with this submission is deleted too, and you need to choose it again. A file stays while another resource, a text or a comment of this type shows it. A file with a name the site did not give always stays. It is removed in the section "File Manager".
* **Comments** — "Deactivate", "With moderator review" or "Without moderator review".
* **Polls** — the number of a poll that is on, or empty.
* **Home page** and **pinning** — the marks for showing the material.
* **The publication date** and **the end date**. An empty publication date means "at the moment of publication". Only a type with the feature "Scheduled publication and expiry" takes a publication date in the future, and only its form has the end date. The end date must be later than the publication date.
* **Address** — it appears when the material already has an address on the site, and it sets the part after the type name: `/files/responsive-template-pure`. Before the first publication the address follows the title, and after it the address changes only with this field. The former address answers with a 301 redirect to the new one forever. The hint under the field shows the full path. Materials of a type with a help desk have no address: they open by number and are not indexed.

### Delayed publication

A published material with a future date appears on the site by itself when the date comes. If the date is moved or the material is taken off publication, the award of points is moved or cancelled. Editing an already published material again adds no points.

> [!NOTE]
> The points for a delayed publication are awarded to the author by the background job `nodepublish` of the scheduler: every minute it finds the publications that have come. If the scheduler does not run, the material still appears in time, but the points come only with the first run of the job.

### Files and attachments

A file inserted into the text through the editor gets into the text as the tag `[attach=…]` with the file name, the alignment and a caption, and the editor puts it in itself. For an image the insert window offers a size: **Thumbnail**, a small preview with a link to the full file, or **Full size**, the image itself in the text (the tag gets `size=full`).

> [!NOTE]
> The folder `uploads/node/<type>` lies outside the document root and is not in the list of open folders, so its files have no direct address. A published material gives a file through a checked address. Only someone who may see the material itself gets the file.

### Quick editing on the site

On the page of a material the action menu holds the items **Quick editing: Introduction** and **Quick editing: Text**. The text turns into an editor right in place. "Save" (or Ctrl+Enter) writes it and shows the result. "Back" (or Esc) returns the former view without a request, with unsaved changes confirmed first.

* **A moderator of the type** sees these items before full editing and edits the material in any state.
* **An author** with an account edits their own published material on its page until the limit from "Preferences" (part 7), counted from the creation, has run out. The value 0 in this limit closes quick editing for authors. An author does not edit a material written by a guest.
* An edit of a **published** material by its author sends it back **to review** if moderation is on in the type and the group of the author is not in "Publish without review" (part 4). The author sees the saved text and a message about the sending to moderation, and until the approval the material is not shown on the site. A repeated approval neither adds nor takes off the points for the publication, and the moderator gets no points for it.
* Quick editing changes only the introduction or the text: the categories, fields, resources and poll stay as they were. The title is edited only in the full form.
* Types with an extension of their own (for example, a help desk) have no quick editing.

> [!NOTE]
> If the text was changed in the meantime, saving writes nothing and asks whether to replace the new text with yours. A refusal for any reason shows as a popup message, and the editor and the typed text stay in place. Saving the same text again changes nothing.

### Simultaneous editing

If a saving ran into a change of another moderator, the form does not write your data and shows which parts differ:

* **Open the current version** — a link above the form that loads the saved record;
* **Continue with my data** — an item of the list next to the button "OK". It carries your values over to the current version without writing, and the next saving writes them.

### Reports about resources

If reports are on for a role, visitors can report that a file or a link does not work. A visitor sends no more than one report a minute. While a report on a resource is open, a repeated one changes nothing. Open reports are visible above the edit form of the material, in the block "Reports about resources". The row menu holds two decisions:

* **Useful** — the report is accepted, and the author of the report gets points;
* **Reject** — the report is closed without points.

After the decision the panel writes "The report has been decided." and returns to the list of materials. For a decision on the report of someone else the moderator gets points for moderation.

---

## 4. Types

The tabs **Types**, **New type**, **Import** and **Preferences** are visible to an administrator with full access and to an administrator with the right "Node types and their settings".

The tab **Types** shows a table with the columns "No.", "Address", "Title", "View", "Version", "Status" and "Options". The column "Address" holds the name of the type, and the column "View" holds its display mode, such as `article`. The lamp in the column "Status" turns the type on and off. The row menu holds "Full editing", "View on site" for a type that is on, and "Categories" for a type with categories. After them come "Additional fields", "Clone", "Export", "Activate" or "Deactivate", and "Delete".

### The life of a type

* **A new type** is created **disabled**: check the settings and turn it on. You can start it from scratch or from a shipped profile.
* **Name** — the address of the section of lower-case Latin letters and digits, up to 20 characters, starting with a letter. The panel does not take the name of a site module, of a system folder, or a name already taken.
* **Turning on** checks the upload folder of the type `uploads/node/<type>`: PHP must be able to write to it, and it must be closed to direct access from the browser. The site closes it itself: the folder lies outside the document root `public/`, and a request to it by address is refused. Before turning on, the site checks this itself: it requests the control file `uploads/check.txt` at its own address. The type turns on only if the server did not give the file. If the file was given or the site did not answer, the type stays off, and the panel writes "The type … was not switched on: the web server does not refuse direct access to its upload directory or the directory is not writable."
* **Cloning**, **export** and **import** carry the type definition in the file `node-<name>.json`, without materials and files. "Clone" asks for a "New name" and creates a disabled copy of the type. Import takes a `.json` file of no more than 1 MB and always creates a new disabled type. A filled-in field "New name" replaces the name from the file.
* **Deletion** is possible only for a type without materials, categories and uploaded files. Together with the type its empty folder `uploads/node/<type>` goes, and the right `node-<type>` is taken from all administrators. If files lie in the folder, the panel says so and deletes nothing. Delete or move the files in the section "File Manager" and repeat.
* **Records of removed sections** — comments and favorites left from sections that no longer exist. They are shown as a separate block on the tab "Types" with a delete button. A type with the same name cannot be created until these records are deleted.

> [!IMPORTANT]
> **The name of a type does not change after creation**: it is the address of the section on the site. Choose it before creating.

> [!WARNING]
> If the document root of the server points to the whole project and the server gives the files of `uploads/` itself, the type does not turn on. Point the root to `public/`. On nginx each address `/uploads/` must get into `index.php` (`location ^~ /uploads/`).

The additional fields, the upload and rating rules of a type are changed on the common screens **Additional fields**, **File Manager** and **Ratings**.

### Type settings

The type form is split into tabs: **General**, **List**, **Features**, **Submission**, **Resources** and **Integrations**. The tabs switch without a reload, and the button **Save** saves all tabs at once. A dot at the name of a tab marks unsaved edits, and a field with an error opens its tab. Turning on and off is set with the switch **Yes / No**.

> [!NOTE]
> If the settings did not pass the check, the panel says that the type refused the change and nothing was written. In brackets after the message stands the key of the setting that did not pass, for example `list.limit` for the field "Materials per page".

If another administrator saved the type in the meantime, the form writes nothing and names the parts that differ. Then come the same two ways as for the material form (part 3, "Simultaneous editing").

A new type can start from a shipped profile: the selector **Profile** in the header of the section reloads the form with the values of the profile, and the item "None" gives a clean sheet.

**General.** "Name (address of the section)", "Title" up to 100 characters, "Description" up to 1000 characters, **Extension** (`event`, `support`, `sync` or empty) and "Sorting", that is the order of the type in lists. "Extension" changes only for a type that is off and has no materials.

**List.**

* **Allowed sorts** — which orders a visitor may choose. These are the checkboxes "New", "Updated", "Title", "Popular" and "Best". At least one must be ticked.
* **Default sort** and **Sort direction**. The default sort must be among the allowed ones.
* **Materials per page** — no more than the limit from "Preferences" (part 7).
* **Letter index** — a filter by the first letter of the title.
* **Show in the list** — the checkboxes "Category", "Posted by" (the author), "Date" and "Reads" (the number of views).
* **Allowed views** — in which views a visitor may see the list: "Cards", "Compact", "List", "Accordion", "Tiles", "Rail". If more than one view is allowed, a switch appears in the header of the list on the site. The site remembers the choice of a visitor for a year.
* **Default view** — the view the list gets until a visitor chooses. It is always among the allowed ones.

**Display mode** — a set of theme templates for the list and the page of a material:

| Mode | How it looks |
|---|---|
| `default`, `article` | a usual list of articles |
| `docs` | a table of contents: the title, the category and one line of the introduction. The page has no author and no views |
| `faq` | folding questions with an answer and a link "Read more" |
| `files` | cards with a download button, the size and the number of downloads. On the page the files stand above the text |
| `media` | tiles with a cover. On the page come the player and the gallery, then the fields and the text |
| `support` | only for the extension `support`: the state and priority of a request, the form of closing and reopening |
| `event` | only for the extension `event`: the date of the event in large print, like a calendar sheet, the time, the end and the place |

The cover of a card is the first image of the role `poster`, and if there is none, the first image of a role with the display `image` or `gallery`. The same cover goes to social networks as the picture of the page.

**Side blocks** and **Centre blocks** are two lists under the mode. They set which block columns show on the pages of the type, that is in the list, in a category and on the page of a material. Side blocks take the values "Left and right", "Left only", "Right only" or "Off". Centre blocks take the values "Top and bottom", "Top only", "Bottom only" or "Off". Each type has its own columns, and a new type gets "Right only" and "Top and bottom". What stands in the columns is set by the section **Blocks and banners**.

**Features** — what the materials of the type are allowed:

| Feature | What it gives |
|---|---|
| Categories | the main and additional categories |
| Comments | a discussion under the material |
| Rating | ratings of materials |
| Favorites | the button "Add to Favorites" |
| Polls | tying a poll to the material |
| Home page | the mark for showing on the home page |
| Pinning | pinned materials stand at the start of the list |
| Public submission | visitors send materials through a form on the site |
| Review before publication | what visitors send gets "Waiting for review" |
| Scheduled publication and expiry | a publication date in the future and an end date |
| Related materials | links to materials of the same type |
| Tree | nesting of materials: a parent and child documents |

"Categories" does not turn off while the type has categories. "Related materials" and "Tree" do not turn off while materials of the type have such links.

**Submission.**

* **Who may submit** — all visitors, registered users or members of the chosen groups.
* **Publish without review** — the groups whose materials are published at once, skipping the review. After a quick edit by an author from such a group, a published material stays published. If only the chosen groups may submit, the groups ticked here are from their number.
* **Notifications** — "Notify moderators about new materials to review" and "Notify the author about the decision". An author with an account gets the letter about the decision when a moderator publishes their material from the review, returns it to drafts or sends it to the trash.
* **Display period, days** — `0` means no period, and the largest value is 3650. Otherwise a material of an author is taken down this many days after the publication. The period is set when the author publishes at once or when a moderator approves a material from the review, if the end date is not set yet. A moderator publishes their own materials without this period. A material taken down stays in the database. The author sees it in the cabinet on the page **My materials**. With the button **Extend** the author returns it to the site for the same period again, counting from the moment of the press, and if the publication is still ahead, from its date. For a type without "Scheduled publication and expiry", editing a material in the panel does not change the end date.
* The rate of submissions from one IP address is limited by the limit from "Preferences" (part 7).

> [!CAUTION]
> If all visitors may submit and the review before publication is off, **any guest publishes at once**. Such a type is not saved without the explicit confirmation **I confirm direct publication by guests**. The confirmation works for one saving, and at the next one it is ticked again. For open submission keep the review on.

**Resources** — which files and links are attached to materials. Each role stands as its own folded block: its header holds its title, key and display mode, and at the right the marks "Active", "External links" and "Reports". A press on the header or on "+" at its right unfolds the rows of the block, and a second press folds them. The browser remembers the choice. Three blocks with the mark "Add" are empty, for new roles. A block with an empty field "Role" is not counted on saving: so a new role stays unstarted, and an existing one is deleted if it has no uploaded resources. Each role has:

* **Role** — a key of lower-case Latin letters, digits and `_`, starting with a letter, up to 50 characters;
* **Title** and **description**;
* **Display** — how the role shows on the site (the table below);
* **Kinds** — the checkboxes `file` (a file), `image` (an image), `audio` (audio), `video` (video);
* **File extensions** — separated by commas;
* **Size limit** in bytes;
* **Minimum** and **maximum** of resources of this role for one material, with the maximum no less than 1 and no less than the minimum;
* **Sorting** — the order of the role;
* **External links** — allow a link in place of an uploaded file;
* **Reports** — allow visitors to report a resource that does not work, only with the display `download` and `link`;
* **Active** — the role works.

| Display | What it shows | Kinds |
|---|---|---|
| `image` | one image | `image` |
| `gallery` | a gallery of images | `image` |
| `download` | files to download with a counter | any |
| `player` | a player | `audio`, `video` |
| `link` | an external link | `file` |
| `none` | nothing: the resource is kept but not shown (for example, a poster for the cover) | any |

A type has one role in the mode `link`. It has "External links" on, "Maximum" equal to 1, and "File extensions" and "Size limit, bytes" empty. One and the same address cannot be given to two materials of the type.

A member who is not a moderator of the type adds an external link only to a material that goes to review. A material that would be published at once is not saved with such a link.

**Integrations** — the switches "Search", "RSS channels", "Sitemap" and "Blocks and banners". They set whether the materials take part in the search, RSS, the sitemap and the content block. **Page kind for search engines** is `website`, `article` or `news`. It sets how the page of a material is described for search engines and social networks.

---

## 5. Shipped types

A new installation creates and turns on sixteen types from the profiles of the set, and any of them can be the base of a new type.

| Type | Purpose | Mode | Extension |
|---|---|---|---|
| `news` | news, with polls | `article` | — |
| `pages` | pages | `article` | — |
| `faq` | questions and answers | `faq` | — |
| `help` | a help desk | `support` | `support` |
| `jokes` | short texts | `default` | — |
| `content` | materials from external sources | `article` | `sync` |
| `links` | a link catalog | `default` | — |
| `files` | a file archive | `files` | — |
| `media` | a media library with a player | `media` | — |
| `docs` | documentation with a tree of sections | `docs` | — |
| `album` | photo albums: a cover and a gallery of up to 100 photos, a tile view | `default` | — |
| `portfolio` | projects of the site: client, year, link, services. It takes no materials on the site | `article` | — |
| `board` | a classifieds board: price, city, phone and e-mail visible to everyone, with moderation. An ad of an author is taken down after 30 days | `default` | — |
| `reviews` | reviews with a required rating from 1 to 5. A guest can leave a review too, with moderation | `default` | — |
| `events` | an events calendar: start, end and place, upcoming and archive, with moderation | `event` | `event` |
| `jobs` | job offers: salary, city, employment, e-mail and link, with moderation. A job offer of an author is taken down after 30 days | `default` | — |

---

## 6. Extensions

### Help desk (`support`)

A type with the extension `support` is a closed system of requests. A request is a material, the correspondence is comments, and the categories are departments. Only its author and the moderators of the type see a request, and guests cannot open the section. A user creates a request on the site, so the panel tab "Add" has no help desk types.

The list of materials of such a type opens as the **support queue**. To the right of the title stand the publication **type** and **status**, as in the usual list, and a third field, **Request**, with the values "Waiting", "Answered", "Closed" or all. A click on the column header sorts by priority and by assignee. The columns of the queue are "No.", "Title", "Posted by", "Request", "Priority", "Assignee", "Activity" and "Options". The row menu holds "Working card of the request" and "Detailed view", which opens the request on the site. By default the queue shows the published requests that wait for an answer of support. With another publication status the request field is "all" by default. Urgent ones come first, and among equal ones those that wait longer.

The item "Working card of the request" in the row menu of the queue opens the card. Under the card stand the text of the request and the correspondence. The answers are given on the page of the request on the site, which the title above the text opens. Saving the card checks its version. If the card was changed in the meantime, the panel writes nothing and asks to open the current record.

The **working card** of a request sets:

* **Assignee** — an administrator with the right to this type, or "Unassigned";
* **State** — "Waiting" (the move is on support), "Answered" (the move is on the author) or "Closed". An answer of the author moves the request to "Waiting", and an answer of support to "Answered". The author on the site sees the same states as a full phrase: "Waiting for support", "Waiting for the author";
* **Priority** — low, normal, high, urgent.

The row **Last activity** in the card is only shown.

The author can close their request and open it again. A closed request takes no new answer until it is opened again. If mail is on for the type, the subscribed administrators with the right to the type learn about a new request. The assignee gets a letter about an answer of the author, and the author about an answer of support. The letter holds no text of the answer, only a link. If no assignee is set, all subscribed administrators with the right to the type learn about an answer of the author.

> [!IMPORTANT]
> A help desk type requires these settings. Categories, comments and public submission are on. The other features, all integrations and the resource roles are off. Only registered users or groups may submit. The display mode is `support`. A type with other settings is not saved.

### External sources (`sync`)

For a type with the extension `sync` the text of a material comes from an RSS or Atom feed. In the form of a material the fields **Source of the text (RSS or Atom)** and **Check period, seconds** stand in place of the text. The period is set from 300 seconds (5 minutes) to 31536000 (a year), and 0 means a manual check only. In a new material the field holds 3600, that is an hour. Only a moderator sets the source, so public submission is off for such a type. The site requests the feed with the agent `SLAED/<version> (Feed)`.

* The background job `nodesync` of the scheduler checks the sources every 5 minutes. In one run it takes only the sources whose time has come. The setting "Items per run" of this job in the section "Scheduler" limits their number, from 1 to 50. The job skips the sources of a type that is off and of materials in the trash.
* The button **Check the source now** stands under the edit form of the material, in the source block, and checks it at once. The panel answers "The text has been updated from the source.", "The source has not changed." or "The source was not checked: the material changed meanwhile or is in the trash." If the source could not be read, the answer is "The source could not be read (…), the previous text is kept."
* If the material was changed or moved to the trash while the check was going on, the new text is not written.

> [!NOTE]
> If the source could not be read, the former text is kept, and the next try is put off: 5 minutes, then twice as long after each new error, but no more than a day. The source block shows "Next check", "Last check", "Last change of the text", "Failures in a row" and the text of the last error.

### Events (`event`)

For a type with the extension `event` each material is an event. In the form of a material, in the panel and on the site, three fields stand under the categories. These are **Start** (required), **End** (later than the start, can stay empty) and **Place** (up to 255 characters).

* The list of the type shows only **upcoming** events, the nearest first. An event stays upcoming until its end has passed, and without an end until the end of the day of the start. An event already started and not finished stands first in the list.
* The button **Archive** in the header of the list shows past events, the new ones on top. A second press returns to the upcoming ones.
* The extension itself sets the order, so the header of such a list has no sort and direction menu.
* The page of an event opens after its end too. Blocks, RSS feeds and the search show all events of the type by the publication date, as for a usual type.

> [!IMPORTANT]
> An events type requires the display mode `event`, and the mode `event` requires the extension `event`. A type with another combination is not saved.

---

## 7. Preferences

The tab **Preferences** sets the system limits for all types:

| Limit | Default | Meaning |
|---|---|---|
| Resources of one material | 100 | how many resources of all roles one material can have. It is the ceiling for the maximum of each role |
| Materials per page, at most | 100 | the largest page size of a list in any type |
| Materials per synchronisation pass | 500 | how many materials at a time the site processes when it updates the comments, the related materials and the sitemap. The same number limits how many additional categories and links one material can have |
| Seconds between public submissions from one IP, 0 — no limit | 60 | how often one address may send materials through the form on the site. The limit does not concern moderators of the type |
| Seconds after creation in which the author may quick edit an own material, 0 — the author does not edit | 600 | how long after the creation the author has quick editing of the introduction and the text on the site |

The first row of the form, "Format version", only shows the value and is not edited. The limit fields take whole numbers. The two periods in seconds take values from 0, and the other limits from 1. A number has at most nine digits. Otherwise the panel answers "The limits were not saved: enter whole numbers, 0 or more for the periods and 1 or more for the rest." and writes nothing.

> [!NOTE]
> The saving is refused as a whole if at least one type does not fit into the new limits, and the message names this type. First correct the settings of this type, then lower the limit.

---

## 8. Rights

The rights are given in the form of an administrator in the section "Administration", with checkboxes in the list of modules. They are labeled like this:

* **"Node types and their settings"** (the right `node`) — managing types, import and the settings. It gives no rights to materials. Only the right to a type opens the list, editing and states.
* **The title of the type**, such as "News" (the right `node-<type>`) — moderating the materials of this type: the list, editing, states, reports, the support queue, quick editing on the site in any state of the material.
* **The author** of a material with an account gets no rights in the panel. On the site they have only quick editing of the introduction and the text of their own material within the period from "Preferences" (part 7). The details are in part 3, "Quick editing on the site".

> [!NOTE]
> An administrator with full access has all rights for all types. A moderator with only the right `node-<type>` does not see the tabs "Types", "New type", "Import" and "Preferences".
