# Preferences

The section **Preferences** keeps the general settings of the site and the panel. Everything saved on its tabs is written to the file `config/global.php`. Only an administrator with full access opens this section.

The settings are split into 5 tabs by meaning, and the common button "Save" at the bottom of each tab saves all their changes. Next to them in the same strip stand "Replacements", a separate page with its own file `config/replace.php` and its own form, and "Help", which opens this help. The settings of outgoing mail are in the section **Mail**, on the tab "Transport".

**Find a setting.** The field in the header of the section searches the names of all fields of all tabs: the chosen row opens its tab and puts the cursor in the field. The key "/" moves the focus to the search, and Ctrl+K shows the same settings in the group "Settings".

**The check before saving.** A field is checked after the first attempt to save and when you leave it. If something is filled in wrongly, the form does not leave: a summary "Not saved, fix: …" shows at the top with links to the fields, including the fields of hidden tabs. A tab with changed fields is marked with a dot.

**Leaving without saving.** If the page has changes, the panel asks before you follow a link or send another form, and the browser asks when the tab is closed or reloaded. A field that got its former value back does not count as changed. Every form of the panel behaves the same way.

**The answer after saving.** A successful save answers "Changes were saved successfully." and opens the same tab. On a refusal nothing is saved. The form opens with the stored values, so what you typed must be typed again. The refusals are these:

* "Security token mismatch!" — the security token of the form did not match. Open the section anew and repeat.
* "Check the value of the field "…"" — the site name or the site logo was not accepted.
* "The field "…" takes a number from … to …." — a number outside the limits. The limits are gathered in the table at the end of the help.
* "Invalid SEO template" with an explanation — an error in the Open Graph or Schema.org template. The rules of the templates are described in part 2.
* "There was a mistake at record of a file!" — the server could not write `config/global.php`. Check the write permissions. If the file has the wrong permissions, the section shows a warning at the top with the needed CHMOD value.
* "A configuration operation was interrupted. New configuration saves are refused until it is restored." — run the restore first. It is described below in the part "Restoring the configuration".

---

## 1. General
The basic system information and the behaviour of the site. The tab consists of six windows. The button "Save" under them writes all tabs of the form at once.

**The window "Site"**:
* **Site Name** — the main title of the project: required, up to 255 characters, without control characters. It is saved as written and checked the same way as in the site builder.
* **URL a site** — the full URL of the project with the scheme (such as `https://slaed.loc`). A trailing slash is removed on saving.
* **Description** — a short description of the site, a required field. It stands in the title of the home page after the site name, if it is no longer than 60 characters, and in the description of the RSS feed.
* **Site start date** — the launch date of the project.
* **Administrator Email** — the sender address (`From`) in the letters of the site. The notices of the security system come to it too.
* **The module loaded on the main page** — the modules shown on the home page of the site. With several ticked, a random one shows.
* **The global system time** — the time zone of the site. The site and the panel show the date and time by it.
* **Close the site on prevention?** — with "Yes" a visitor sees the message "The site is temporarily unavailable, preventive operations are carried on." in place of any page of the site, and the server answers with the code 503. A signed-in administrator sees the site as usual, and the panel works.

**The window "Appearance"**:
* **Theme** — the choice of the current template from the folder `public/templates/`.
* **Installation of a trade mark of a site** — a list of the files `.gif`, `.png`, `.jpg`, `.jpeg` and `.svg` from the folder `public/templates/YOUR_THEME/images/logos/`. The row **Site Logo** under it shows the chosen file. The form does not take a file that is not in the folder and names the field in a warning.
* **Admin panel logo installation** — the same list from the folder `public/templates/admin/images/logos/`, and the row **Admin panel logo** shows the chosen file. If the file is not in the folder, the standard logo `slaed-logo-wordmark-gradient-blue.svg` is saved in place of a refusal.
* **User editor** — the choice of the content editor for visitors and users (`config/global.php` → `editor.user`). This is the only place where the editor of users is chosen. The editor **of administrators** is not set in the main configuration: it is chosen for each administrator in the section "Administration". The detailed description of all editors, storage formats and raw HTML is in the separate part "Content editors" below.
* **Syntax highlighting of code** — how the site shows code blocks in texts. "A standard method for PHP" colours the code with the means of PHP. "The standard method of PHP with the numbering" does the same and numbers the lines. "Library Syntax Highlighter" connects a highlighting script to the block and passes it the language of the block.

**The window "Sessions and cookies"**:
* **Name Cookies for users** / **Name sessions for managers** — internal names for authorization. Equal names are not saved. If they match, the prefixes `user-` and `admin-` are added to them.
* **Time of preservation Cookies of the user, in days** — the lifetime of the authorization cookie and of the cookie of the chosen language.
* **Operating time of sessions, in minutes** — how many minutes a visitor without new requests stays in the list "Online now". Entries older than this term are deleted. The field works while the sessions of visitors are on.
* **To activate sessions of visitors?** — turns on the count of online visitors and the section "Online now" in the block "User information" (counters, "Read More" with the list of visitors, "Update").
* **To show search boats in the block of users?** (`botsact`) — with "Yes" bots go as a separate row of the counter of the section "Online now" and get into the list "Read More". With "No" the row of bots is hidden, and the bots themselves count among the guests. Which visitor counts as a bot is set in the settings of the section "Statistics".

**The window "Lists and live blocks"**:
* **Pages** (`config/global.php` → `pager`) — four numbers for the whole system:
  * **Entries per page of the site** (`rows`, 15 by default) — the page size of the lists of the site: comments, private messages, search, forum, polls, users, the login log and "My materials" in the account, Changelog. A module may set its own number in its settings, and an empty field there takes this one. A content type sets its page size itself, in its own form.
  * **Page numbers in the pager of the site** (`span`, 8 by default) — how many numbers around the current page the pager of the site shows. The first and the last page are always visible, and dots replace a gap. A module with little room for the pager may set its own number, as private messages do (5).
  * **Rows per page of the panel by default, until an own number is chosen on the list** (`arows`, 50 by default) — the page size of all lists of the panel. The number works until an own one is chosen in the row choice at the pager. Modules have no number of their own for the panel.
  * **Page numbers in the pager of the panel** (`aspan`, 10 by default) — one number for all lists of the panel.
* **Live blocks** (`live`) — three intervals of background update, the only source for everything that updates by itself. The form does not save a value outside the limits and names the field with its limits.
  * **Live blocks of the site, seconds (5–300, 0 = off)** (`site`, 10 by default) — the blocks "User information" and "Poll". With `0` they do not update by themselves and have no live chip. "User information" keeps the button "Update". The background update redraws the block "User information", so an open list "Read More" folds at the next update.
  * **Live blocks of the panel, seconds (10–300)** (`panel`, 10 by default) — the cockpit of the home page, "Monitoring", the current month of "Statistics" and the window "Observation". The snapshot of the server is taken with the same interval, that is no more often than the panel polls and no more often than once in 10 seconds.
  * **Notifications, seconds (30–600)** (`note`, 60 by default) — the bell and the block "Awaiting attention" in the panel, the queue of the floating menu and the counter of private messages on the site.

**The window "Panel"**:
* **Administrator notes** — a notepad for administrators. All administrators see the text at the top of the home page of the panel, and with an empty field there are no notes there.
* **The link to a site of check IP of the address** — the address of a checking service, such as `https://whatismyipaddress.com/ip/`. An IP address in the lists becomes a link that opens in a new tab. The link consists of this address and the IP itself, so the IP must fit at the end of the address.
* **The number of columns in the output modules the admin panel** — sets the grid of the main menu of the panel.
* **Activate the editor of the Department of information?** — with "Yes" an administrator with full access edits the text of the help right on the tab "Help" of a section.

**The window "Debugging"**:
* **Enabling debug extensions** — the checkboxes choose which blocks the debug panel shows. "Deactivate" turns it off as a whole, whatever checkboxes stand next to it. "System performance" adds the block with this name, and for an administrator also the block "Errors and warnings". `POST`, `GET`, `COOKIE`, `FILES`, `SESSION` and `SERVER` show these data of the request, and an empty set does not show. `MySQL` shows the queries to the database.
* **Visibility debugging functions** — who sees the debug information ("All Visitors" or "Only administrators").
* **To display speed of generation of page?** — a line with the generation time and the number of queries in the footer of the page.
* **Developer Mode?** — with "Yes" the address of each style and script gets a version by the content of the file anew on every request, so an edit of the file shows at once. In place of a template that was not found or did not build, the page shows a warning with its path. Keep "No" on a working site.

---

## 2. SEO
The settings of search engine optimization in three windows: "Titles and description", "Redirects" and "Markup".

**The window "Titles and description"**:
* **Symbol separating titles and headings** — the sign between the parts of the page title, such as `-` or `|`. One sign is saved, the first one typed.
* **Maximum number of characters in description** — the length of the meta tag Description.
* **Use long titles?** — with "Yes" the page title consists of the name of the content, the category, the module and the site name with the chosen symbol between them. With "No" the title holds only the name of the page. The title of the home page does not depend on the switch.
* **Automatic description generation?**
* **Page addresses and canonical addresses (`rel=canonical`)** — they are built automatically, without settings. Each page has one readable address without a number, such as `/files/adaptivnyi-shablon-pure`, `/files/moduli`, `/forum/modul-poiska`, `/users/eduard`, and it is the canonical one too. The pages of a list are `?page=2`. The address of content is taken from the title at the first publication and later changes only with the field "Address" of the form. The old address stays with its page for good. Any other form of the same page answers with one permanent redirect **301**: the former address, the query address `index.php?name=…`, capital letters, a trailing slash, `/index.php/…`, `?num=`, a bare `/index.php`. The address of a deleted page answers **410**. "Noisy" parameters (`utm_*`, `PHPSESSID`, `fbclid`, `gclid` and others) do **not get** into canonical. Pages of a pager refer to themselves page by page. A number past the last page of a list and `?page=` on a page without a list answer **404**. The search page gives `noindex, follow`. Readable addresses are the only form of the addresses of the site and cannot be turned off. The separators are fixed too: `/` between the section and the name, `-` between the words of the name. The server needs one thing: to hand every path that matches no file or folder to `index.php`. For Apache and LiteSpeed `public/.htaccess` does it (it needs `mod_rewrite`), and for nginx the `try_files` from `nginx.conf.example`. Without it only the home page opens, and any other page answers with the 404 error of the server itself.

**The window "Redirects"**:
* **Always use HTTPS (redirect from http)?** (`forcessl`) — a 301 redirect of any `http` request to `https`. It honours the header `X-Forwarded-Proto`, so behind a proxy or a load balancer (SSL ends outside) it does not loop. **Turn it on only if HTTPS is set up on the server.** Without HTTPS the site and the panel stop opening, because every request goes to `https`. A proxy that does not pass the header `X-Forwarded-Proto` gets an endless redirect.
* **Single site domain (redirect www to main)?** (`forcehost`) — a 301 redirect of any host other than the one in the field **URL a site** (`homeurl`) to the canonical one: such as `www.site.com` → `site.com` (or the other way round, wherever `homeurl` points). It removes the duplicates of www and of mirrors. The path and the parameters of the request are kept.

> [!NOTE]
> The engine itself runs both redirects and the merging of page addresses. Rules in `.htaccess` or in the settings of nginx are not needed for them, so they work on any server and apply to the whole site together with the panel. One jump fixes a wrong protocol or host together with an old page address. In the release both switches are **off**.

**The window "Markup"**:
* **Enable Open Graph?** — with "Yes" every page of the site gets Open Graph marks for cards in social networks. The standard set holds the site name, the language, the title, the description, the picture, the type and the address of the page.
* **Open Graph Template** — your own marks. A mark with the name of a standard one replaces it, and the others are added. The template consists only of `<meta>` tags, and each has `property="og:…"` and `content="…"`. An empty template keeps the standard set.
* **Enable Schema.org?** — with "Yes" the page gets Schema.org markup for search engines. It describes the page, on the home page the site as well, and the path to the page through the sections.
* **Schema.org Template** — your own objects, added to the standard ones. The template consists of one or more blocks `<script type="application/ld+json">`, each with one JSON object. Nothing else may stand in the field outside these blocks.

Substitutions work in both templates. Their list with explanations stands under each field: `[site]`, `[loc]`, `[title]`, `[desc]`, `[img]`, `[type]`, `[url]`, `[homeurl]`, `[logo]`, `[time]`, `[mtime]`, `[ctitle]`, `[headline]`, `[author]`. The system does not save a form with another word in square brackets or with a template that breaks these rules. It answers "Invalid SEO template" and names the extra substitution, the field or the cause.

---

## 3. Localization
The languages of the project and the detection of the country of a visitor.

**The window "Language"**:
* **Select the Language for your Site** — the main language of the site by default (the files are taken from the folder `lang/`).
* **Activate Multilingual features?** — allows several languages. Content with a set language shows only in it.
* **Display flags instead of a dropdown box?** — the language switch as flags in place of a dropdown list.
* **Automatically switch the language of the site to the country of the visitor?** (`alang`) — at the first visit (while there is no cookie of the chosen language) the country is found by the IP through GeoIP, and the visitor is redirected to the matching language (such as DE → German, US/GB → English). Search bots are not switched. It needs the detection of the country on (below).

**The window "GeoIP"**:
* **Detect visitor country by IP?** (`geoip_enabled`) — the main switch. The country flags in the lists of visitors ("Online now", the monitoring of the panel), the automatic language (`alang`) and the geo data in the statistics depend on it.
* **GeoIP cache TTL, seconds** (`geoip_cache`) — the result of the detection by IP is cached, so that the database is not read on every hit (86400 = one day by default).
* **Anonymize IP before storage?** (`geoip_anon`) — when geo data are saved, the address is replaced with a one-way hash (sha1). This is recommended for GDPR compliance.
* **Store full IP address?** (`geoip_store`) — keeps the original address whole. The full IP is written only with "Store full IP address?" set to "Yes" and "Anonymize IP before storage?" set to "No". In all other cases a hash is saved.
* **Test IP** — a field for a check. Type an address and save. The table "Parameters" at the bottom of the tab shows the country, the country name, the continent, the ASN, the organization, the provider and the status. A row without data shows "No", and with the detection of the country off, "No" stands in all rows. An entry that is not an IP address is not saved, and the field stays empty.
* **The table of databases** under the window — the local MaxMind databases: **Country DB** (`storage/geoip/country.mmdb`) and **ASN DB** (`storage/geoip/asn.mmdb`). The columns show the size, the date and the path of the file, and the column "Status" holds "Found" or "Not found". The databases lie on the server, and the detection makes no outside requests.

---

## 4. Censure
Automatic replacement of forbidden words in the texts of visitors. Three fields stand in the window "Censure".

* **Censor Mode** — "No" turns the censorship off, "Match anywhere in the text" turns it on.
* **Replace Censored Words with** — the signs that take the place of a word, such as `***`. A required field, up to 10 characters.
* **The forbidden words** — a required list separated by commas without spaces. Spaces are removed on saving, so two words with a space between them merge into one.

**How it works.** A word is replaced when a visitor or a user sends a text. The censorship does not touch the texts of administrators. A word is replaced inside another word too. Latin letters are compared without regard to case, Cyrillic with regard to it, so "Слово" and "слово" both go into the list.

---

## 5. Replacements
Rules by which a word in a text is replaced on output with another text or with HTML, such as a link. Only an administrator with full access opens this page, because the rules insert HTML without a check.

**Where it works.** Each content type has its own rules: the type is chosen in the second strip of tabs, and the button "Save" writes only that type. The rules apply to the texts of the content of this type, to the comments under it and to its additional fields of the type "Textarea". Up to 50 rules can be written per type. After saving, the new rules show at once, and the cache need not be cleared.

**The fields of a rule:**
* **Word** — what to look for. Letters, digits, spaces inside and the signs `% & / . : ; _ - =` are kept. A plus becomes a space on saving, other characters are dropped, as are spaces at the edges. A dot in the word means any character.
* **Content** — what to replace it with, text or HTML. Do not leave this field empty: a filled word is then replaced with the digit `0`.

The sign `|` must not be written in either of the two fields, because it separates the parts of a rule. A form with such a rule saves nothing and answers "The sign | separates the rules and is not accepted in a replacement" with the numbers of such blocks.

**How to add and remove.** The icon "+" at the right in the header of the block "Replacing N" opens the next block, and a second press hides it. To remove a rule, clear both fields or type `0` into them and save: the block disappears, and the next ones move up into its place. If only "Word" is cleared, the rule stays in the list but does not work.

> [!WARNING]
> **Case and parts of words.** For Latin letters case does not matter: the rule `slaed` works on both "SLAED" and "Slaed". For Cyrillic case matters: "Новость" and "новость" are two different rules. A rule works inside other words too: "free" is replaced in the word "freedom" as well. Spaces at the edges are cut off on saving, so a separate word cannot be singled out this way.

> [!NOTE]
> **Order.** The rules go from top to bottom. They do not touch the tags of the source text, and only the text between tags is replaced. But each next rule sees the result of the previous one, including the HTML it inserted, so a word from the address of a link may trigger the next rule.

---

## 6. Optimization
> [!TIP]
> The window "Cache" shows a report on the cache. The tiles "The total number of files" and "General size of files" show the number of files and the space they take. The rows under them show the number of files in `storage/cache` itself and in each of its subfolders, named by the full path (`storage/cache/templates/<theme>`, `storage/cache/data`). The list is built automatically, and any new cache folder shows in it by itself.

**The structure of the cache**:
* `storage/cache/templates/<theme>` — compiled templates (the template engine manages them, and they are rebuilt automatically).
* `storage/cache/data` — content parsed by the parser: the ready markup of a news item, a page or a comment. Only what pays for the write is kept: a source from 2048 bytes (`Parser::CACHEMIN`). Short texts are parsed anew, because writing a file would cost more than the saving on reads. The category map and the cache of the MX records of mail lie here too.

**The button "Clear"** (an ordinary one, in one row to the left of the blue "Save") deletes **all** files in all subfolders of `storage/cache` (templates, data of modules). Lock files (`*.lock`) and the folder structure itself are kept. Everything deleted is created anew automatically at the next requests. Use it after editing templates, styles or scripts, or for a full reset. The button shows only on the tab "Optimization" and answers "The data was cleared successfully." It does not save the changes of the form, so save them first.

**The window "Cache"**:
* **Cache parsed content?** (`cache`) — keeps the ready markup of long texts in `storage/cache/data`. The pages of the site are built on every request, and the parse cache only saves a repeated parse of the same text. The key of an entry includes the source text, the parser settings, the theme and the language, so an edit of the text or of a setting retires the old entry by itself, and the cache need not be cleared by hand.
* **The category map** — the list of the categories of a module with names, parents, order and icons is kept in `storage/cache/data` and is reset on every save, deletion or sorting of categories.
* **Clearing old files** — the scheduled job `cachegc` deletes the cache files that were not rewritten for more than a day. The manual button "Clear" deletes everything at once.

**The window "Styles and scripts"**:
* **Directory of styles** — files and folders with styles separated by commas. The value `[theme]` is replaced with the current theme. Each file is connected with a separate link, and the files of the theme are added by themselves.
* **Script files** — files and folders of scripts separated by commas. Each file is connected with a separate tag with `defer`: the browser loads them in parallel and runs them in the given order after the page is parsed. `[theme]` is replaced with the current theme here too.

> [!TIP]
> The **Scheduler** clears the cache automatically: the system job "Cache cleanup", **on** by default, runs at 03:45. It deletes only old files, unlike the button "Clear" of the window "Cache", which removes everything. If the job is turned off, the cache grows without limit, and the window "Cache" reports it with the row "Scheduler cachegc" with the value "Disabled".

> [!CAUTION]
> In the fields "Directory of styles" and "Script files" a comma separates the entries. A line break in place of a comma glues two entries into one. An entry that matches no file or folder is skipped without a warning, and the page stays without that style or script. The field "Script files" is required, because the main scripts of the site and the panel are connected from it.

---

## Restoring the configuration

Settings are saved in several steps. If a save broke off, the section shows the warning "A configuration operation was interrupted. New configuration saves are refused until it is restored." with the link "Restore configuration". While it stands, no form of settings of the panel saves.

The link opens a page with the tabs "Preferences", "Recovery" and "Help". Its table holds the rows:

* **Operation** — the number of the interrupted operation.
* **Date** — when it started.
* **Phase** — `prepared` or `committed`. With `prepared` the restore returns the files to their state before the operation, and with `committed` it completes the operation.
* **Type** — the content type, if the operation changed it.
* **File** with the name of the settings file — its state. `old` means the state before the operation, `new` the new state, and `other` that something else changed the file.
* **Snapshot to apply** — what the restore will choose. `old` returns the files to their state before the operation, and `new` completes it. For an operation on a content type and for a publication of the site builder, this row holds a phrase saying that the database will decide the snapshot.

The button "Restore configuration" under the table shows when the system can choose the snapshot by itself. A successful restore answers "The configuration was restored successfully." and clears the cache. After it the settings save again.

There is no button when the row "Snapshot to apply" holds "The restore cannot decide by itself, reason: …. Check the operation files in storage/backup/config manually." There are three causes:

* `journal` — the record of the operation cannot be read or does not match its mark.
* `source` — the settings file matches neither the state before the operation nor the new one.
* `backup` — the saved copy of the file does not match the record of the operation.

If there is no interrupted operation, the page answers "No interrupted configuration operation was found, the configuration is consistent."

---

## Content editors

The content editor is set **separately for two roles**, and in different places:

* **for users** — on the tab "General" with the field **User editor** (`config/global.php` → `editor.user`). This is the only place where the editor of visitors is chosen, and they have no personal override.
* **for administrators** — it is **not set** in the main configuration. The editor is chosen **for each** administrator in the section "Administration" (the profile of the administrator) and with a quick switch in the panel. If a new administrator has no editor chosen, one is set automatically (`plain` by default).

The chosen editor applies to all content fields in all modules, not to one section. **Quick editing** of comments, forum posts and content on the pages of the site opens the editor of users, for everyone, administrators included, because the edit happens on the site, not in the panel. The scripts of an editor load onto a page once, however many editors open on it. A change of the editor affects only **new** saves: saved content is not converted and keeps showing correctly, because output always passes one parser.

Apart from them there is the **code editor** (`editor.code`, CodeMirror by default). It always stands in code fields, and the same CodeMirror can be chosen as a content editor too (see the table below). The code editor serves for editing code and markup in the service sections of the panel: templates, blocks, SQL queries, the files of the Header, `.htaccess`, `robots.txt` and the like.

### Available content editors

| Editor | Roles | Storage format | Purpose |
|---|---|---|---|
| **Plain Plus** (`plain`) | user, administrator | text / Markdown (HTML is escaped) | a plain field without add-ons. Markup goes through Markdown and special tags, raw HTML only through `[usehtml]` |
| **TOAST UI** (`toastui`) | user, administrator | Markdown | an editor with two modes, **Markdown** (the source) and **HTML WYSIWYG** (visual). Both modes write **Markdown** on saving |
| **CodeMirror** (`codemirror`) | user, administrator | Markdown | a source editor with Markdown highlighting, search and folding. It keeps Markdown, as TOAST UI does, so the site switches between them without editing texts |
| **TinyMCE** (`tinymce`) | administrator only | HTML | visual WYSIWYG, keeps ready HTML |
| **CKEditor** (`ckeditor`) | administrator only | HTML | visual WYSIWYG, keeps ready HTML |

### How content is processed

* **Plain Plus, TOAST UI and CodeMirror** — the input counts as **text or Markdown source** and is kept as typed. On output the parser reads it: Markdown plus special tags (`[hide]`, `[tabs]`, `[attach]` and so on), and HTML special characters (`<`, `>`, `&`) show as text. This is the safe default mode: user HTML cannot run.
* **TinyMCE and CKEditor** — the input counts as **ready HTML**. Only quotes and service characters (`"`, `$`, `'`, `\`) are escaped, angle brackets are kept, and on output the HTML goes as it is. That is why these editors are available **only to administrators**.

> [!NOTE]
> TOAST UI has two modes, **Markdown** and **HTML WYSIWYG**, switched by tabs. "HTML WYSIWYG" is visual editing of the same Markdown document (with formatting, tables and the like), not a separate storage format: saving in any mode writes Markdown. Ready ("live") HTML in the database comes only from the real HTML editors (TinyMCE and CKEditor).

### Raw HTML in the modes Plain Plus, TOAST UI and CodeMirror (for an administrator)

Raw HTML in content is rarely needed, so there is no separate "raw" mode: the paired special tag **usehtml** serves the rare cases. The principle: the opening tag `[usehtml]` stands before the HTML piece, and the closing one (the same tag with a slash before the word) after it. Everything between them renders as real HTML on output. In the editor TOAST UI the button "HTML" of the toolbar inserts this paired tag, and it need not be typed by hand.

Rules of use:

* Inside the block write ordinary quotes `"`, **not** `&#034;` (or else the output holds a literal `&#034;`).
* Keep the structure tags (`[tabs]`, `[tab=…]`) **outside** the usehtml block, so that the parser reads them.
* The tag is **available only to an administrator with full access**, and for everyone else it is removed on input.

The paired tag **usephp** (opening `[usephp]`) works the same way and runs PHP code: the button "PHP" of the toolbar of TOAST UI. Use it with care.

> [!CAUTION]
> The tags `[usehtml]`, `[usephp]` and `[block=ID]` are available **only to an administrator with full access**. For everyone else, ordinary administrators included, the tags are cut out on saving, in any field and in any editor. The output does not bring this ability back. What is not in the saved text neither renders nor runs.

### Content markup — the full list

The one parser reads everything listed below on output, whatever editor is chosen: Markdown by the CommonMark standard with the GFM extensions and, on top of it, six special tags of SLAED. Emoji are ordinary characters of the text, and the emoji panel of the editor inserts them.

**Markdown** — available to everyone

| Writing | What you get |
|---|---|
| `**bold**`, `*italic*`, `~~struck~~`, `==highlighted==` | Text styling |
| `# Heading` … `###### Heading` | Headings of six levels. Each has an anchor for a link |
| `- item` or `1. item` | Bulleted and numbered lists. A nested item is written with an indent |
| `- [ ] task`, `- [x] task` | A checklist |
| `> text` | A quote. `> > text` is a quote in a quote |
| `> [!NOTE]` as the first line of a quote | A callout. Besides `NOTE` there are `TIP`, `IMPORTANT`, `WARNING` and `CAUTION` |
| `[text](https://example.com)` | A link |
| `https://example.com`, `www.example.com`, `<https://example.com>` | A link from the address itself |
| `name@example.com` | A mail link |
| `![description](address of the picture)` | A picture |
| `` `code` `` | Code in a line |
| a line ` ``` ` or ` ```php `, then the code, then a line ` ``` ` | A code block. The language after the backticks turns on the highlighting |
| `***` on a separate line | A horizontal rule |
| lines with cells separated by a vertical bar and a line of dashes under the header | A table. Colons in the line of dashes set the alignment of a column |
| a backslash or two spaces at the end of a line | A line break inside a paragraph |

**Special tags of SLAED**

The column "Who" says who may **save** a tag. The check stands at the write: a tag that is not in the saved text does not show on output.

| Tag | What it does | Who |
|---|---|---|
| `[hide]…[/hide]` | The content is visible only to signed-in users and in the panel. A guest sees a placeholder | everyone |
| `[tabs=N]…[/tabs]` with `[tab=Name]…[/tab]` inside | Tabs. `N` is the number of the set on the page | everyone |
| `[attach=file align=X title=Y]` | An attachment from `uploads/<module>/`, for a Node type from `uploads/node/<type>/`. For pictures a thumbnail is made automatically. The optional parts go in this order: `width=W height=H`, then `rel=R` for a gallery, and last `size=full`, the image at full size in place of the thumbnail | everyone |
| `[block=ID]` | Inserts a free block by its number (section "Blocks") | Administrator with full access |
| `[usehtml]…[/usehtml]` | The content goes out as real HTML | Administrator with full access |
| `[usephp]…[/usephp]` | The content runs as PHP code | Administrator with full access |

A tag is written without a space after `[` and before `]`. Everything else in square brackets stays text or is read as Markdown.

> [!NOTE]
> Unsafe link schemes (`javascript:`, `data:`, `vbscript:`) are always blocked, both in user content and in administrator content.

> [!TIP]
> To show a tag itself as an example rather than run it, put it in backticks: code is read before the special tags, so `[hide]` and even the paired `[usehtml]…[/usehtml]` inside backticks stay text.

**There is no poll among the tags, and there should be none.** A poll is not inserted with a tag. It is tied to content by the field **Poll** in the form of adding (for content types with the feature "Poll") and shows as a separate block above the text. A poll in a side column is the block `voting`, which picks a fitting poll by the setting of the module. An administrator with full access can put a free voting block into a text with the tag `[block=ID]`.

### Recommendations for the choice

* **For users** — keep `plain` or `toastui`: the content is always escaped, and the risk of XSS is excluded.
* **For administrators who work visually** — `tinymce` or `ckeditor`.
* **For administrators who write markup by hand** — `plain` or `toastui` (Markdown), and any HTML through `[usehtml]`.

> [!CAUTION]
> Do not widen the rights of the user editor to keeping raw HTML. User content must always be escaped, or else a risk of XSS appears. HTML editors are meant only for trusted administrators, and the tags `[usehtml]` and `[usephp]` only for an administrator with full access.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It answers "The field "…" takes a number from … to ….", and all settings stay as they were. An empty field gets the default value. The three intervals of live blocks differ. An empty field of the live blocks of the site is saved as 0 and turns them off, an empty field of the live blocks of the panel is saved as 10, and an empty field of notifications as 30.

| Field | From | To |
| --- | --- | --- |
| Time of preservation Cookies of the user, in days | 1 | 3650 |
| Operating time of sessions, in minutes | 1 | 1440 |
| Entries per page of the site | 1 | 100 |
| Page numbers in the pager of the site | 1 | 20 |
| Rows per page of the panel by default, until an own number is chosen on the list | 5 | 1000 |
| Page numbers in the pager of the panel | 1 | 20 |
| Live blocks of the site, seconds (5–300, 0 = off) | 0 or 5 | 300 |
| Live blocks of the panel, seconds (10–300) | 10 | 300 |
| Notifications, seconds (30–600) | 30 | 600 |
| The number of columns in the output modules the admin panel | 1 | 24 |
| Maximum number of characters in description | 1 | 10000 |
| GeoIP cache TTL, seconds | 0 | 31536000 |
