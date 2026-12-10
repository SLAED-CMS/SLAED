# The module "Search"

> [!NOTE]
> The module "Search" does two things. It gives a visitor a search page over the sections of the site. It shows the administrator what visitors search for and how often.

## Description
The module itself searches nothing. It gathers the answers of sources. A source is a content type or a module that has a search handler of its own.

**Key features of the module:**
- One search form on the site with a choice of section.
- Statistics of the queries of visitors.
- Each module searches by its own rules, and its search handler lies in the module itself.
- A panel with the log of queries, the list of frequent queries and deleting the statistics.
- The table of sources in the panel shows which modules can search and turns them on with a tick.

---

## The public part (Frontend)

The public search is at the address: `/search`.

The search form takes one line. It holds the choice of section, the field "Search" and the button "Search".

- The choice of section opens on the item "In all departments". Then the search goes over all sources that are on. The other items narrow the search to one source.
- The field "Search" takes up to 100 characters. The query is searched as a whole, as one string, in the title and in the text of the entries.
- While no query is entered, an explanation about the search stands under the form.
- A result row holds the section and the category of the entry, the title, an excerpt of the text and the date. The number of comments, the number of views and the author are shown when the source passes them.
- The query is highlighted in the title and in the excerpt. The link of a result carries the query in the parameter `word`, so the page of a forum topic highlights it on its side too.
- A moderator of the section sees a menu with editing the entry at a result.
- The number of results per page and the number of page numbers are set in the "Preferences" of the module.

> [!IMPORTANT]
> A query shorter than the smallest length is not searched and does not get into the statistics. The page answers "Minimally admissible quantity of symbols in search inquiry" and names the number from the settings. With the analyzer on, each query run is written to the statistics. Queries of search robots do not get into it.

---

## Administration panel (Admin)

In the panel the module has five tabs.

### 1. Home (the log of queries)
Above the list stand the tiles "Total queries", "Unique", "Last query", "Top queries" and "Top module". The tiles count the same records the filter shows.

The list shows the records of the statistics, the new ones on top. One record is one query in one section. A row holds the columns "Query", "Module", "Entrances", "Date" and "Options". "Entrances" counts how many times the query was entered. "Date" shows the last entry. For a query over all sections the column "Module" holds "All".

The filter above the list consists of four fields. "To sort" chooses a column, and "Order" ascending or descending. "Module" leaves the records of one section. The field "Query" searches by the text of the query.

The actions of a row are "Full editing" and "Deleting an object".

**The record form.** "Full editing" opens the fields "Query", "Module", "Date" and "Entrances". An empty query is not saved, and the panel answers "Left blank field with the title/name!". A query longer than 255 characters is cut. The module is chosen from the same list as in the filter. The module the record already has stays in the choice, even if it is not in this list. Entrances below one are saved as 1. If the record is already gone, the panel returns to the list with the answer "Nothing found".

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks the row, and the checkbox in the header marks the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action goes to the server after 10 seconds, and until then the button "Undo" in the notice cancels it. The top of queries works the same way. There is one action, **Delete**. In the top it deletes the phrase whole, that is all its records within the filter.

**All pages.** When the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is all rows of the current filter. The chosen action then goes to the server after the same 10 seconds, in portions of 100 rows. The line above the table shows "Processed X of N". The button "Pause" stops and resumes the work, and "Clear selection" returns the choice to the page. Rows that appeared after the list was shown are not touched. A closed tab stops the work, and what is already processed stays.

### 2. Top queries
The list folds equal queries from all sections into one row. It shows what visitors search for most often.

- "Entrances" is the sum of the entrances over all records of the query. "Module" and "Date" come from the newest record.
- The list opens in the order of falling entrances. The filter and the tiles are the same as on the home tab.
- A press on a query opens the home tab with the records that hold this text.
- "Full editing" opens the newest record of the query.
- "Deleting an object" removes the query whole, all its records within the filter.

### 3. Preferences
The page consists of the window "General" and the table of sources under it. The button "Save" writes both the settings and the ticks of the table.

**General.** The window has five fields. They are "Activate the search engine analyser?", "Minimally admissible quantity of symbols in search inquiry" and "Maximum results from one section". "Entries per page of the site" and "Page numbers in the pager of the site" stand here too. What each means is said in the part "Configuration options".

**Sources.** The table shows all places where the search can look. They are the content types and the active modules of the site open to all visitors. A row holds the name, the identifier, the module and the state. The tick at the end of a row turns the source on in the search. The tick in the header of the column sets or removes all ticks at once. Rows without a handler stand at the end of the table.

| Module | What it is |
|---|---|
| Content | A Node content type |
| Module | A module of the site with its own page |

| State | What it is |
|---|---|
| On | The source takes part in the search and stands in the choice of section on the search page |
| Off | The source can search but is not on in the search |
| No handler | The module carries no search handler. It has no tick, and it cannot be turned on |

The switch above the table leaves the rows of one state. It shows all rows, the ones that are on, the ones that are off, or the rows without a handler. It only hides rows. The ticks of hidden rows are saved together with the rest.

A module closed for a part of the visitors does not get into the table and does not take part in the search. A content type that is off stands in the table, but the site does not search it until the type is on.

The tick of a content type is written into the settings of the type itself. If this type was changed in another window during the edit, its tick is not written, and the panel names the type. The settings and the ticks of modules are already saved by then. Reload the page and set the tick of the type again.

### 4. Delete
The tab deletes records of the statistics. The form has three fields.

| Field | What it is |
|---|---|
| Module | The section for the mode "Delete by module" |
| days | The age of records for the mode "Delete older than". The field holds 30 |
| Delete | The deletion mode |

| Mode | What is deleted |
|---|---|
| Delete search statistics | All records. This mode is chosen when the form opens |
| Delete by module | The records of the chosen module |
| Delete older than | The records whose last entry is older than the given number of days |
| Delete empty queries | The records without query text |

The button "Delete" first asks for the confirmation "Delete the chosen statistics records?". Deleted records cannot be restored. Only what the chosen mode names is deleted. After the deletion the panel answers "The object was deleted successfully." The mode "Delete by module" with the item "All" or with a module not from the list deletes nothing, and the panel answers "Error". The mode "Delete older than" with 0 days answers the same.

### 5. Help
The built-in help system (the current document).

---

## Configuration options

The settings of the module are physically kept in the file `config/search.php`.

| Parameter | Description |
|---|---|
| **Sources** | The modules over which the search is allowed. They are ticked in the table of sources, and the list is kept in the key `mods`. The tick of a content type is kept in the settings of the type itself. |
| **Minimally admissible quantity of symbols in search inquiry** | The minimum length of the search string. |
| **Maximum results from one section** | The search takes no more results than this number from one section. All content types together count as one section. This number does not limit the length of the query. |
| **Entries per page of the site** | How many results the page of search results on the site shows. An empty field takes the number from "Preferences" (the window "Lists and live blocks"), and it shows in the field in gray. |
| **Page numbers in the pager of the site** | How many page numbers the pager of the results shows. An empty field also takes the common number. |
| **Activate the search engine analyser?** | "Yes" turns on writing the queries of visitors to the statistics. With "No" the log and the top do not grow. |

> [!WARNING]
> The value of the parameter **Minimally admissible quantity of symbols in search inquiry** is critical for security and performance. Words that are too short (for example, 1-2 letters) put a heavy load on the SQL server when searching large tables with `LIKE %text%` and give a lot of irrelevant "noise". The recommended minimum is 3 characters. The same number sets from which length the suggestions appear in the user search in the panel and the suggestions of the content search.

---

## The search handler of a module

The search module knows no module by name. For a module to take part in the search, it carries a handler itself. It is the file `modules/<name>/search.php`. The forum and the surveys have handlers. The Node reader searches the content types, and they need no file.

### 1. What the handler does
The file returns one function. The search passes it the state of the query and gets the rows of the module.

- From the state the handler takes the word `word` and the limit of the number of rows `lim`.
- The handler itself decides what a visitor may see. It knows which records are published, which sections are open and in which language they are shown. The search does not know these rules and adds nothing.
- The word is put into the query as a parameter. The signs `%` and `_` in it are escaped, as in the forum handler.

### 2. What a row returns

| Key | What it is |
|---|---|
| `link` | The parameters of the address of the entry for `getSeoUrl()`. Required |
| `title` | The title, already escaped for HTML. Required |
| `time` | The date of the entry. Required |
| `content` | The text from which the search cuts an excerpt |
| `safe`, `trust` | How the parser reads `content`. `safe` reads the text safely. `trust` also runs the tags `[usehtml]`, `[usephp]` and `[block]`, and it is set only where the writing of these tags is checked on saving |
| `edit` | The address for editing the entry, seen by a moderator of the module |
| `cid` | The category of the entry |
| `nick`, `upath`, `user`, `post` | The author of the entry |
| `comments`, `reads` | The counters of comments and views |

The search skips a row without `link` and an answer that is not a list, and writes about it to the site log with the name of the module. The other sources are searched as usual then.

> [!IMPORTANT]
> The handler runs only for an active module that is open to all visitors and turned on in the table of sources. The search does not go by the column names of a table, because they cannot tell which records the module shows and which it hides.

---

## Optimization and performance of the mechanism

The statistics do not keep each entry as a separate row. The first entry of a query in a section creates a record with one entrance. Each next entry of the same query in the same section adds one entrance to it and updates the date. The same query in another section gets its own record. So the statistics stay compact.

> [!CAUTION]
> **Load control.** The search compares the query with the title and the text of each entry and does not use full-text indexes. On a site with tens of thousands of entries such a search loads the database. Then turn on fewer sources in the search and clean the statistics in time on the tab "Delete".

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value. An empty field of the module's own pager or a zero in it takes the common number from "Preferences".

| Field | From | To |
| --- | --- | --- |
| Minimally admissible quantity of symbols in search inquiry | 1 | 50 |
| Maximum results from one section | 1 | 100000 |
| Entries per page of the site | 0 | 100 |
| Page numbers in the pager of the site | 0 | 20 |
