# File Manager

The section **File Manager** is the single file layer of the site. From here you manage the files of modules, read and edit the system files and the files of themes, and set the upload rules and the templates that show attachments in content.

The work is split into five tabs by meaning (the sixth, "Help", opens this text). File actions apply at once, and the settings of the tabs "Templates" and "Preferences" are saved with the button "Save" at the bottom of each of these tabs.

Only an administrator with full access opens this section.

---

## 1. Home — the file catalogue

A full file manager over the tree of uploads. The directory tree is at the left, the list in the middle, and the properties of the selected object at the right. The properties column is folded by default, and the list takes its place. The button "Properties" in the toolbar opens and closes it, and the browser remembers the choice. The file window of the editor works the same way.

The tab opens in the **directory opened by default** from "Preferences". The root of uploads is the first row of the tree and the first link of the breadcrumbs. The selector **Directory** in the header takes the browser to the module you need. Then you can walk the tree, the breadcrumbs in the panel or the buttons "back", "up" and "refresh".

In the folder of a module with a set quota, a scale stands above the columns: how much of the **Directory quota** this folder takes. It is the same sum an upload is checked against, so nested folders, for example `thumb`, do not count in it.

### Toolbar

```text
← ↑ ⟳ │ new directory · upload a file │ breadcrumbs … filter · list ▤ ▦ · properties ◨ · i
```

The filter narrows the **current** directory by name and searches all its pages. There is no search over the whole storage. The switch at the right changes the view: rows or tiles. The button **Properties** in the right corner opens and folds the properties column.

The button **New directory** creates a folder in the open directory. There is no button "New file" on this tab, and a file gets here only by an upload.

The properties column shows the name, the type, the size, the resolution of an image, the date, the address, the full path on the server and the access permissions. The row **Available** under the list names the actions of the tab. The available ones are marked with color, the rest are gray.

### What you can do with an object

The actions live in the fan under the object, the round button "⋯" in a row or on a tile:

* "Preview" opens an image in a gallery with arrows;
* "Download" gives the file;
* "Rename", "Copy" and "Move" open a row with a field, and the button "Perform action" starts the action;
* "Compress to ZIP" puts an archive next to the file, with the name of the file and `.zip` added;
* "Delete" asks for a confirmation.

When renaming, the field holds the name of the object. When copying and moving, the field holds the path of the object from the root of the tab, and you change the name or the directory in it. The fan of a directory holds only "Rename", "Move" and "Delete". Only files are copied, compressed and downloaded. Only an empty directory is deleted.

Mark several files with checkboxes, and a panel with the number of marked files and the actions appears at the bottom:

* "Compress to ZIP" packs each file into its own archive;
* "Pack into one archive" asks for the name of the archive, `archive.zip` by default, and puts it into the open directory;
* "Move" asks for the destination directory, and an empty field means the root of the tab;
* "Delete" asks "Delete the marked objects?";
* "Drop the marks" removes all marks.

A directory cannot be marked. The marks are shared by rows and tiles and are dropped when the directory changes. At the end of the message about an action on the marked objects stands a count with a slash. The first number shows the processed objects, the second all marked ones. For the action "Pack into one archive" the count is always `1/1`, because there is one archive. If a part of the objects did not pass, the message names the cause of the first refusal.

A new name of a file, a directory or an archive is a plain name of up to 100 characters: without `/ \ : * ? " < > |`, without a dot or a space at the end. Another name gets a refusal that starts with the words "Not a valid name" and repeats these rules. A path outside the area gets the refusal "Access denied".

A file in the upload directories does not leave the rule of its folder. A new name at renaming, copying and moving keeps the extension of the file or takes an extension from the list **Allowed file formats** of the folder the file goes to. The file `photo.png` can be named `logo.png` or `logo.webp`, but the name `logo.php` gets the refusal "Invalid file format!", and the file keeps its former name. In a folder without its own upload rule the extension cannot be changed. This rule does not concern directories, and it does not work on the tab "System".

The other refusals of file actions:

| Message | Cause |
|---|---|
| "An object of this name already exists in this directory." | The name is taken, and the existing object is not overwritten |
| "Only an empty directory is deleted: this one still holds objects." | Files or folders remain in the directory |
| "The destination lies inside the object itself." | A directory is moved into itself |
| "An error occurred while writing the file!" | The server did not do the action, for example there is no write permission, the object is already gone, or PHP has no extension `zip` for an archive |
| "Security token mismatch!" | The security token of the form did not match. Reload the page and repeat the action |

> [!IMPORTANT]
> Renaming and moving **do not update the links in published content**. The old address stops opening, and the text where it is written stays as it was. The interface does not forbid these actions, it warns about the consequence.

### How many objects are shown

A directory opens in pages. A page holds as many rows as any list of the panel. This number is set by the common setting of the site "Rows per page of the panel by default, until an own number is chosen on the list". Your choice of rows in the pager of any list replaces it. Under the list stands a page switch with the line "1 of 50 · Showing 1–50 · Total 2457". A directory that fits on one page is shown without it.

The filter by name, the filter "Unused" and the sorting read the whole directory, not the open page. A click on the heading "Name", "Type", "Size" or "Date" sorts the whole directory, and a second click reverses the order. Size and date go from larger to smaller first. Folders always stand first. Tiles show the same objects in the same order. The line "Total" at the bottom counts all objects found and their total size.

Next to the line "Total" stands the chip **Unused** with the number of such files in the open directory. A press leaves only them in the list, and a second press returns the whole list. A file counts as unused when no text, comment, resource or avatar links to it. A file uploaded within the last day does not count, because its text may not be saved yet. The chip is present in the directories of content types, the forum, private messages, polls, the profile and avatars. In the other directories links are not collected, and there is no chip there.

An empty directory shows "The catalogue is still empty". If no object matched the filter, the screen writes "No file of this directory matches the filter." and offers to go back to the full list. If the server did not answer, "The list did not arrive" with the button "Try again" stands in place of the list.

After an operation on an object the screen returns to the same page with the same filter and order. The checkbox in the table header marks the objects of the open page.

The list scrolls together with the page, and the tree, the properties, the column headings and the panel of marks stay in the window. On a phone the table scrolls sideways inside its column, and the headings there move together with the list.

Each row of the list takes one line: a long name is cut with an ellipsis, and the other columns take the width of their content. The date of the change is shown to the minute. The exact time with seconds is in the hint over the date and in the properties of the object. The settings that count files have nothing to do with this screen, they belong to the editor window.

In a large directory the filter finds the file you need faster.

### Uploading files

There are two ways to upload: choose files on your computer (dropping them on the browser included) or give a direct link, and the system downloads the file itself.

1. Open the directory of a module or a content type and press the button "Upload a file" in the toolbar.
2. Click the field "Drop files here or click" and choose the files. Type the address of a file on the internet into the field "Upload a file from a link".
3. Press "Perform action". When the queue ends, the list refreshes by itself.

* **Files and a link together** — you can choose files and type an address into the field "Upload a file from a link" at the same time. The queue sends the files first, then the link, each object in its own row.
* **Rules for a link** — only the schemes `http` and `https` and only publicly routable addresses are allowed. Local, private and reserved addresses are refused, also after a redirect. An address with a login and a password, with a non-standard port or with a part after `#` is refused too. No more than three redirects are allowed. A connection gets 5 seconds, the whole download 30. The volume is limited by the setting of the file size.
* **IPv6 addresses** — the rules for them and the analysis of a refused link are described at the end of the page, in the section for the server administrator.

Files go to the server in a queue, one by one, with a progress bar. The refusal of one file does not stop the others and names the cause in the words of the server. The button "Cancel the upload" in the header of the queue breaks off the current transfer and removes the remaining files.

A file downloaded by a link is checked exactly like one chosen on the computer. The site downloads it with the agent `SLAED/<version> (Upload)`. The extension comes from the address where the chain of redirects ended. The content is parsed by the rules of part 7. Only after a success the file gets a name and appears in the catalogue. Any refusal removes the partial download and leaves nothing in the directory.

An accepted file is saved under a new name, and the name from your computer does not stay. The new name is made of the name of the module or content type, a hyphen and ten random characters. The extension does not change.

What the server answers to a refused upload:

| Message | Cause |
|---|---|
| "The uploaded file is too large!" | The file is heavier than "Size of one file" or the upload limit in the PHP settings |
| "An error occurred while loading the source file!" | The file did not reach the server, or the link was refused or did not answer |
| "An error occurred while writing the file!" | The directory is closed for writing or has no upload rule of its own |
| "A file with this name already exists on the server!" | No free name was found. Repeat the upload |

The messages about the format, the abilities of the server and the size of an image are explained in part 7.

### Which rule applies

The rules come from the record of the tab "Preferences" that the open directory belongs to. For a module it is the first folder of the path: in `uploads/all` the record "All" applies, in `uploads/forum` the record "Forum". For a content type it is the folder inside `uploads/node`: in `uploads/node/files` the record of the type "Files" applies. So one and the same file can be taken in one directory and refused in another. `uploads` and `uploads/node` themselves have no record, and nothing can be uploaded into them.

Here the rule gives the list of allowed formats, the limit of the file size and the bounds to which an image is scaled down. The catalogue does not limit "Files per upload": the queue sends files one by one, so you can choose as many as you like. **The directory quota does not apply:** it limits what visitors have accumulated and does not limit the administration.

The upload panel names the formats and the size limit of exactly this directory. If the directory has no record of its own in the settings, the upload panel is not shown at all, because there is nowhere to take files to.

---

## 2. System

The same shell, but the root is the folder of the site, not the uploads. The toolbar here holds "New file" and "New directory", and there is no upload. A new file is created empty. The fan of a text file holds the action "Edit".

### Quick access

Above the tree stand direct links to the three files people come here for most often: `public/robots.txt`, `public/.htaccess` and `config/header.php`. A link opens the file in the editor. A file that is not on the disk is not in the row: you create it with the button "New file" in the right folder.

### Reading and editing

A text file opens in the code editor right in place of the list, and the tree stays at the left. Files with a size **up to 2 MB** and of a known type open. These are `php`, `html`, `htm`, `tpl`, `css`, `js`, `json`, `sql`, `xml`, `xsl`, `txt`, `md`, `ini`, `log`, and also `.htaccess`. Everything else can be downloaded, but not edited.

The editor does not open a file with binary content and answers "This file does not open in the source editor." A text longer than 2 MB is not saved. The editor answers "The text is longer than this field can hold — 2 MB at most.", and what you typed stays in the window. Leaving the editor with an unsaved edit asks "The change was not saved. Leave the editor and lose it?"

> [!IMPORTANT]
> When a file opens, it gets a **version**, a fingerprint of its content. Its first six characters stand at the bottom of the editor. On saving, the version returns to the server and is compared under a lock. If someone else changed the file in the meantime, the saving is refused with the message "The file changed after it was opened, so nothing was written. Saving again overwrites the change of the other writer." Your text stays in the editor. To keep the other edit, open the file again and make your changes in it.

Editing files past the interface, over FTP or with an editor on the disk, while working with them here is not supported: an outside program does not take the lock.

The files of blocks (the section "Blocks and banners") and the XSL of the sitemap (the section "Sitemap") are edited on their own screens. They are written the same way, with a version and under the same lock.

### The site header: `config/header.php`

The file is included in the `<head>` section of every page of the site, and it does not concern the panel. It opens whole, with the first line `<?php` and the guard `if (!defined('FUNC_FILE')) die('Illegal file access');`: keep them. As a rule, analytics counters and extra META tags are added here, for example:

```php
echo '<meta name="google-site-verification" content="0123456789">';
```

> [!WARNING]
> The file runs on every page of the site. A syntax error in it gives the error `HTTP 500` on the whole site, so only those who know PHP edit it. Saving asks for a confirmation.

### Rules for robots: `public/robots.txt`

Here the instructions for search robots are kept. You can forbid service sections from indexing (`Disallow`), allow pages (`Allow`) and manage the parameter `Crawl-delay`. The button **Standard** at the bottom of the window puts the standard rules into the editor, and the file changes only after saving. The line `Sitemap:` with the full address of the sitemap is written by the scheduler job "Sitemap" after each sitemap. It replaces the line that names `sitemap.xml` or adds it. It leaves the other lines as you edited them.

### Server rules: `public/.htaccess`

The main configuration file of the Apache and OpenLiteSpeed server in the document root of the site. Here compression, browser caching and security are set up. For this the server must read `.htaccess`, and the module `mod_rewrite` must be on. The rule that passes to `index.php` every address that is not a file or a folder must not be deleted: the readable addresses of pages work by it (`/files/modules`, `/forum/search-module`).

Examples of rules for Apache and Nginx stand at the end of the page, in the section for the server administrator.

### What is closed

Hiding a path from the list is not the same as closing it. These paths **refuse any operation**, a direct request by name included:

| Path | State |
|---|---|
| `.git/` | closed whole |
| `.env`, `.env.*` | closed whole |
| `storage/sessions/` | closed whole |
| `*.part`, `*.lock` | closed everywhere, uploads included |
| `storage/logs/*.log` | read, downloaded and deleted, but not edited |

### Critical files

The `.htaccess` of the project, the `.htaccess` and all PHP files right in the document root, and everything inside `config/` and `core/` are fully available, with no ban. The document root is `public/`, and on a hosting it may have another name. PHP files in it are the entry points, the renamed panel included. The properties of such a file show the warning "The file takes part in the work of the site: an error in it stops the site." Saving an edit and deleting through the fan ask for a confirmation and warn that the site may stop. Renaming and moving ask no separate question, so check the name before pressing "Perform action". Each operation goes into the log.

### Downloading

A system file is downloaded by a separate route, not by a direct link: by a link `index.php` would be **run**, not given. The file always arrives as an attachment with an opaque type, so HTML, SVG and JS cannot be opened in the browser from the administration area.

### Log

Each changing action goes as a POST request with a token and writes an entry to `storage/logs/file.log`: who, what, over which path and with what result. The content of files does not get into the log.

---

## 3. Theme

The same shell over the folder of one theme, `public/templates/<theme>`. Which theme to open is chosen with the list **Theme** in the header. Without a choice the theme of the site opens. The theme of the site is set in the section "Preferences", on the tab "General", with the field "Theme". The "Site builder" edits the parts of the theme, and here you only edit its files.

The tab can only view, download and edit: a theme file cannot be created, renamed, copied, moved, packed or deleted, and a direct request past the interface gets a refusal. Editing goes the same way as for system files: the code editor, the file version and a refusal at an edit of someone else.

### What a theme is made of

* **layouts/** — the common page layouts.
* **pages/** — the shells of whole pages, such as the home page and the page of a module.
* **partials/** — the larger parts, such as the markup of the modules, the header, the menu and the footer.
* **fragments/** — small elements: buttons, fields, icons.
* **assets/** — styles (`assets/css/`), scripts (`assets/js/`), libraries (`assets/vendor/`).
* **theme.json** — the manifest of the theme: the version of the contract the theme fulfills, and the version of the theme itself.
* **sections/** — the sections of the "Site builder": the description `<type>.json` and the template `<type>.html`.
* **places.json** — the parts of the theme around the content, the menus and the block zones.
* **presets.json** — the ready pages of the builder.

### When a theme is accepted

A theme can be set for the site or chosen in a profile only if the system has accepted it. For this the theme folder must hold:

* the manifest `theme.json` with two non-empty strings: `api`, the version of the contract the theme fulfills, and `version`, the version of the theme itself;
* the styles `assets/css/base.css` and `assets/css/theme.css`;
* the icons: `assets/vendor/bootstrap-icons/css/bootstrap-icons.min.css` and `assets/vendor/bootstrap-icons/css/fonts/bootstrap-icons.woff2`;
* the system avatars `user.svg`, `guest.svg` and `deleted.svg` in `images/avatars/system/` and the directory `images/avatars/presets/`;
* the files each installed editor declares: its skin `assets/editors/<editor>/skin.css` and its templates in `partials/`.

```json
{
    "api": "8.0",
    "version": "1.0.0"
}
```

The value of `api` must be in the list of contract versions the installed release of the system accepts. Now it is `8.0`. The name of a theme is the name of its folder, and the manifest does not hold it.

If something is missing, a yellow warning stands above the files of the selected theme. The causes go in the order in which they are removed: the manifest, its fields, the contract version, then each missing file or directory by name. A missing file is created on the tab "System", in the folder `public/templates/<theme>`: the tab "Theme" does not create files.

* A theme with a warning does not get into the lists of theme choice in the section "Preferences", in the profile and in the user card.
* A user who chose such a theme earlier sees the theme of the site.
* A theme of the site the system no longer accepts goes on showing, and the line `Active theme incomplete` with the same causes in the field `faults` is written to the site log.

### How a template is built

| Notation | What it does |
|---|---|
| `{{ var }}` | prints a value, escaping it |
| `{{{ var }}}` | prints a value without escaping, only for ready markup of the system |
| `{{ _CONST }}` | prints a language constant |
| `{{ root }}` | the root of the site, and each address in a template starts with it |
| `{% if flag %}`, `{% elseif flag %}`, `{% else %}`, `{% endif %}` | a condition on the presence of a value. There are `and`, `or` and `not`, and no comparisons |
| `{% for item in items %}`, `{% endfor %}` | a loop |
| `{% include 'fragments/foo.html' %}` | inserts another template |
| `{# note #}` | a note, it does not get into the page |

A template is compiled into PHP and kept in `storage/cache/templates/<theme>/`. After the file is saved, it is rebuilt by itself, and there is no need to clear the cache.

> [!CAUTION]
> The engine does not cut an opening PHP tag in a theme file: such code runs when the page is shown. An error in a template stops the pages that print it.

After an edit of a style or a script of a theme, delete `config/local.php` or save any settings in the panel. Visitors receive a copy of the file without comments, and the system updates it only at this moment.

### Themes at an update

The themes `admin` and `aurora` are part of the shipment: an update from the panel (the section "Updates") replaces their files whole. So the tab shows a yellow warning for these two themes.

* Edits in `admin` and `aurora` are lost at an update, and the former files stay in the backup of the installation while it is kept. Changed files of these themes do not stop the installation.
* Third-party themes, any other folder in `public/templates/`, are not touched by an update. If the new core expects a fragment a third-party theme does not have, the author of the theme adds it.
* Make your own design that must survive updates as a separate theme, not as an edit of `aurora`.

---

## 4. Templates

Each attachment format gets its own HTML view, and the editor shows an inserted file with it.

Each format is a folded block: its header holds its name, group and the size of the template in lines and characters. A press on the header or on the sign "+" at its right unfolds the template editor, and the browser remembers the choice.

The list of blocks on this tab is formed by the setting **Attachment formats that have an output template** of the tab "Preferences". The last block, **Full size (size=full)**, is always present: it shows an image inserted at full size, not as a thumbnail. It is one for all image formats, and no thumbnail is created for such an attachment. If the block is empty, the image is shown with the template of its format.

Above the blocks the screen lists the variables with explanations. In the template editor a variable is inserted from a list, the markup is checked, and "Preview" shows the template on a sample from the theme.

**Template variables:**

* `[src]` — the direct link to the file;
* `[tsrc]` — the link to the thumbnail. Until the thumbnail is created, the file itself is put in;
* `[width]`, `[height]` — for an image, its own size read from the file. For other formats, the size from the insert tag, and if the tag did not set it, the default values from the common settings.
* `[twidth]` — the thumbnail width from the module settings, and with an empty setting the default attachment width;
* `[theight]` — the thumbnail height, counted from its width and the proportions of the image. For other formats, the default attachment height;
* `[align]` — the alignment (left, right, center);
* `[title]` — the description or title of the file;
* `[rel]` — the attribute that groups images for galleries. Without its own value `alternate` is put in;
* `[quot]` — a double quote as an HTML entity, so that it can stand inside an attribute.

> [!IMPORTANT]
> Saving rebuilds the template file whole by the list of formats. So removing an extension from the list removes its template too, and renaming an extension leaves the new block empty and loses the old one.

---

## 5. Preferences

One tab of framed blocks: two common ones, "File catalogue" and "Attachment output", and one block for each module. There is one save button for everything.

The block of a module is folded. Its header holds the name of the module, the directory and a summary of the rule: the number of formats, the limit of one file, the quota and the marks of the upload that is on. A press on the header or on the sign "+" at its right unfolds the block, and the browser remembers the choice.

Formats are ticked with checkboxes gathered into the groups of images, audio, video, documents and archives. If none is ticked, the default set is saved. For "Attachment formats that have an output template" it is `gif`, `jpg`, `jpeg`, `png`, and for a module `gif`, `jpeg`, `jpg`, `png`, `rar`, `zip`.

Saving answers "Changes were saved successfully." The answer "An error occurred while writing the file!" means that the server could not write the settings. The answer "A configuration operation was interrupted. New configuration saves are refused until it is restored." means that an earlier save broke off. If the list of module blocks changed while the form was open, the form is not saved. If someone else saved a content type in the meantime, the screen names this type. In both cases reload the page and repeat the change.

### File catalogue

* **The directory opened by default** — the file catalogue starts with it.

### Attachment output

* **Attachment formats that have an output template** — for which formats the tab "Templates" shows the editor.
* **Default attachment width, substituted into [width]** — it is put into `[width]` if neither the file nor the insert tag gave a width of its own. It also serves as the fallback thumbnail width when a module has no width of its own.
* **Default attachment height, substituted into [height]** — it is put into `[height]` on the same conditions. Of the shipped templates, video and PDF use it. Images are drawn by the thumbnail width.

### Module settings

* **Upload by users** and **Upload by guests** — the right to upload from the editor.
* **Allowed file formats** — what may be uploaded to the directory of the module.
* **Size of one file** — the limit of one file, in megabytes. A fractional value is written with a dot: `0.5`. The limit is compared with the file sent, before an image is scaled down.
* **Maximum image width** and **Maximum image height** — the bounds an image is fitted into at the upload: a larger picture is not refused but scaled down to them. What happens to the file then is described below, in the part "An image larger than the bounds".
* **Files per upload** — how many files the editor window takes at a time. The catalogue of the panel sends files one by one, and this setting does not limit it.
* **Directory quota** — the limit of the sum of files in the directory of the module, in megabytes.
* **Thumbnail width** — the width of the thumbnail created.
* **Files in the editor window: moderator, user, guest** — how many latest files the **editor window** shows to each of the three roles. The value `0` removes the limit.

### An image larger than the bounds

An image wider or higher than the bounds of the rule is scaled down to them at the upload and saved already scaled down. The rule is one for each directory, for the catalogue, the editor window and the upload by a link. An avatar is handled the same way: its bounds are the width and the height from the settings of the section "Users".

* **Proportions are kept, nothing is cropped.** The picture is fitted into both bounds: a photo of 6000 × 3000 with bounds of 4096 × 4096 is saved as 4096 × 2048.
* **The format stays the same.** The extension and the type of the file do not change. JPEG and WebP are written with quality 85, AVIF with quality 60, PNG without losses, GIF with a palette of 256 colors.
* **A photo is saved the way the browser shows it.** The rotation the camera wrote into the metadata is applied to the pixels themselves, and the rotated size is compared with the bounds. A vertical phone photo of 4000 × 3000 with bounds of 4096 × 3200 is saved as 2400 × 3200.
* **Metadata are not carried into the scaled-down file.** Together with them the shooting coordinates and the camera model leave the file. There is one exception, the color profile of JPEG: it is carried over, so a phone photo with a wide color gamut does not fade. A profile heavier than 64 KB and a profile that is not RGB stay in the original.
* **A picture within the bounds does not change.** It is saved byte for byte, together with its metadata.
* **The weight is compared before scaling down.** "Size of one file" is the limit of the transfer: a photo of 5 MB with a limit of 1 MB is refused, however light it would become after scaling down. The directory quota counts the file already scaled down.
* **A scaled-down file can weigh more than the one sent.** This happens with a strongly compressed JPEG and with a PNG of few colors. Such a file is saved even if it is heavier than "Size of one file".

Three cases are refused with the message "The uploaded image exceeds the allowed size!":

* **An animation larger than the bounds** — GIF, WebP, APNG and an AVIF sequence: only one frame of it would remain. An animation within the bounds is saved as it is.
* **An image PHP has too little memory for.** The picture is decoded whole, and the memory depends on its size in pixels, not on the weight of the file.
* **A format the server reads but does not write** — for example, AVIF in a PHP build without an encoder. The log gets `encoder_missing`, see part 7.

> [!IMPORTANT]
> All limits of this section apply to **files saved on the server**. The editor mode "Embed into the text" does not save a file: it encodes the image right into the text of the content. So neither the list of extensions, nor the file size, nor the quota, nor the picture size apply to it. The only bound of embedding is set in the code and described in part 9.

> [!TIP]
> The record **All** is the rule of the directory `uploads/all`, not a common rule for the rest. Each directory obeys the record of its module, and a module without its own record cannot be the target of an upload, neither from the catalogue nor from the editor.

> [!IMPORTANT]
> When you allow uploads to guests, make sure that the list of allowed formats has no dangerous extensions and that strict size limits are set. The file type is checked by the content (part 7), and executable formats or formats active in the browser are refused even when they are listed in the settings.

---

## 6. Supported formats

The system knows 21 formats, and only they can be saved in the lists of extensions:

* **Images** — `avif`, `gif`, `jpeg`, `jpg`, `png`, `webp`
* **Audio** — `flac`, `m4a`, `mp3`, `oga`, `ogg`, `opus`, `wav`
* **Video** — `mp4`, `webm`
* **Documents** — `pdf`
* **Archives** — `7z`, `gz`, `rar`, `tar`, `zip`

In the shipment all formats are open to content. The blocks "Forum", "Private messages", "Polls" and "Account" are open to images and the archives `rar` and `zip`. The rest is turned on by hand. A format that is not in the list cannot be saved in the settings, and a file in an unsupported format is shown as a plain link.

Allowing a format in the settings is only half of the condition. The second half is the content of the file itself, and the next part is about it.

---

## 7. How the file type is determined

The type comes from the **content**. The file name and the type header sent by the browser or by a foreign server do not affect the decision. The extension only states what the file calls itself, and the check answers whether it is so. If it does not match, the file is refused, even if its extension is allowed in the settings.

How the server determines the type and what it writes to the log when an ability is missing is described at the end of the page, in the section for the server administrator.

### What the server must have

| Component | For what | Required |
|---|---|---|
| `fileinfo` | the preferred type detector | no, but recommended |
| GD | decoding images, scaling them down to the bounds of the rule and creating thumbnails | yes, without it images are not taken |
| cURL | upload by a link | yes, without it the link field does not work |
| `zip` | an extra confirmation of a ZIP archive by its own reader | no |
| `zlib` | unpacking the GZ stream at the check | no |

None of the optional components widens the list of formats: without them the same files are checked by parsing the structure.

### A refused file and a missing ability are different things

| Message | What it is about |
|---|---|
| **"Invalid file format!"** | the file is the matter: the content is not what the file calls itself, or the format is not allowed in the settings of the directory |
| **"This file type cannot be processed on the server at the moment!"** | the server is the matter: the needed component is missing. Another file of the same type does not help, and installing the component solves it |
| **"The uploaded image exceeds the allowed size!"** | the size of the picture is the matter. It is an animation larger than the bounds of the rule, the image has too little PHP memory, or it must be scaled down and the server does not write this format. The cases are explained in part 5, "An image larger than the bounds" |

---

## 8. Editor window

The file manager button in the editor toolbar opens a window with a side rail of four sections:

| Section | What it does |
|---|---|
| **Upload to the server** | takes a file and inserts it as an image or an attachment |
| **Image link** | inserts an address with a description, always available |
| **Embed into the text** | encodes an image into the text itself, see part 9 |
| **My files** | the catalogue of files of the module already uploaded |

An unavailable section does not disappear: it dims, gets a lock and explains the cause. The window opens on the first available section.

**What "My files" shows** — a member and a guest see only their own files, and a moderator of the module sees all. A guest is recognized by the token of the session, so files of others are not shown to them even by chance.

**How many are shown** — the compact view shows the 6 latest files. If there are more files, the line "The last 6 files of … are shown." with the total number stands under them. The button "Open the whole catalogue" shows the whole list at once, and it scrolls without pages. The total number is limited by the setting of the role from part 5.

**How many at a time** — the section "Upload to the server" takes no more files than set in "Files per upload". A choice beyond this number is refused whole, and the window names the setting and its number.

**Actions** — inserting as an image or an attachment, downloading and a preview in the gallery. A moderator of the module also has deleting and packing into ZIP, in the same fan and with the same marks as in the panel.

Unlike the catalogue of uploads, the directory quota applies here too. The editor window publishes the files of visitors, and they count in the "Directory quota".

---

## 9. Embedding images into the text

The mode **Embed into the text** puts nothing on the server: the image is encoded in base64 and becomes a whole part of the text of the content. Two consequences follow from this.

### The bound is set in the code, not in the settings

One embedded image cannot exceed **64 KB**, the constant `Parser::EMBEDMAX`. An image above this size is not shown: the system drops it when parsing the text. The settings do not change the bound, but it is the same in all modules.

### Not every field can hold an embedded image

64 KB of binary data take about 87 KB of text in base64, so not every field can hold them. This split is deliberate.

**Fields an embedded image fits into** are those where the content itself is kept:

| Module | Field |
|---|---|
| Node content types | Text |
| Forum | Message |
| Comments, Private messages | Text |
| Mail | Text |

**Fields it does not fit into** are the short descriptions ("Introduction" in all modules), the signature in the profile and the content of a block.

The cause is how these fields are shown. An introduction is drawn by a list query: a page of twenty entries holds twenty of them. A signature repeats under each post of the author. Twenty embedded pictures of 87 KB are almost two megabytes of markup on one page, which also cannot be cached properly.

> [!TIP]
> In these fields **graphics are not forbidden, one way of delivering them is**. Upload the picture to the server or give a link: the field gets a short address, and the browser downloads the image once and reuses it on all repeats.

---

## 10. Mouse and keyboard

Both screens, the catalogue and the editor window, behave like a file manager on the desktop.

* **Right button** opens the fan of the object under the pointer, right at the place of the pointer.
* **Ctrl + click** marks and unmarks one object, **Shift + click** the whole range. A marking click does not leave the directory and does not change the object whose properties are shown at the right.
* **Arrow keys** walk the objects, **Home** and **End** go to the start and the end, **Space** marks. **Enter** does the same as a press, that is, it opens a directory in the admin and inserts the object in the editor window.
* **Drag and drop** is of two kinds. A file from the desktop dropped on the browser goes to the directory shown. An object of the list dropped on a directory is moved: the move form opens with the destination already filled in.
* **Esc** closes the editor window, and an open fan catches this key first.

A short summary of these keys opens on the sign **"i"** at the end of the toolbar, both in the catalogue and in the editor window. On a touch screen there is no such sign.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It answers "The field "…" takes a number from … to ….", and all settings stay as they were. An empty field gets the default value. A size in MB takes a fraction up to hundredths.

| Field | From | To | Default |
| --- | --- | --- | --- |
| Default attachment width, substituted into [width] | 1 | 10000 | 640 |
| Default attachment height, substituted into [height] | 1 | 10000 | 360 |
| Size of one file, MB | 0.01 | 1000000 | 5 |
| Maximum image width, in pixels | 1 | 100000 | 4096 |
| Maximum image height, in pixels | 1 | 100000 | 4096 |
| Files per upload | 1 | 1000 | 10 |
| Directory quota, MB | 0.01 | 1000000 | 512 |
| Thumbnail width, in pixels | 1 | 10000 | 320 |
| Files in the editor window: moderator | 0 | 1000000 | 0 |
| Files in the editor window: user | 0 | 1000000 | 0 |
| Files in the editor window: guest | 0 | 1000000 | 0 |

---

## For the server administrator and the developer

### IPv6 addresses at an upload by a link

* **The list of allowed IPv6 addresses** — the system turns only to addresses whose prefix IANA has given to one of the regional registries. The unallocated space is reserved for future use, and a request to it is refused. The list comes with the shipment and is updated together with the system.
* **If a link is refused without a visible cause** — open `storage/logs/file.log`. A refusal by this rule is written as the line `Remote address refused by the address policy` together with the host name and the address. A local or private address in the line means that everything works as intended.
* **How to check the list** — the tool `php tools/ipv6-registry-check.php` compares the list with the IANA registry and prints the missing prefixes. It exists only in the SLAED repository, because the folder `tools/` is not part of the release archive. A prefix is added as one line to the array `ALLOWSIX` of the file `core/classes/upload.php`. The tool itself changes nothing, because this list decides where the server may go.

### Server rules for Apache and Nginx

> [!NOTE]
> **Nginx and IIS do not read `.htaccess`.** On such servers these rules, the routing of errors to the CMS page included, are set in the config of the server itself. For Nginx add the rules below to the `server` block. The shipped file `nginx.conf.example` already has them.

```nginx
fastcgi_intercept_errors off;
error_page 400 401 402 403 404 500 503 /index.php?error=$status;
error_page 502 504 /error.html;
```

Without this, at an error the visitor sees the standard page of the web server, not the styled SLAED page.

> [!IMPORTANT]
> The directive `fastcgi_intercept_errors off` is required. Otherwise Nginx intercepts the answer of PHP, replaces the error page with its own and cuts the header `Cache-Control: no-store`, and the error may get cached. On Apache this behavior is set by the `ErrorDocument` directives, and they are already in the standard `.htaccess`.

* **Errors that PHP gives** (`400 401 402 403 404 500 503`) go to `/index.php?error=NNN`, and the engine itself draws the page. The codes are checked against a list in the core, so a status cannot be forged through `?error=`.
* **The codes `502` and `504`** mean that PHP is not available, so they give the separate file `public/error.html`. It is self-contained: styles, icons and the logo are built into it, and it opens even when the other files are not available.

Examples of rules. The `RewriteRule` rules are added **strictly after** the lines `RewriteEngine On` and `RewriteBase /`.

Protection from hotlinking, replace `slaed\.net` with your domain:

```apache
RewriteCond %{HTTP_REFERER} !^https?://(www\.)?slaed\.net/ [NC]
RewriteRule \.(jpe?g|gif|png|webp)$ - [F,L]
```

Redirect from `www` and to HTTPS:

```apache
RewriteCond %{HTTP_HOST} ^www\.(.*) [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]

RewriteCond %{HTTPS} off
RewriteRule (.*) https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
```

Hide the server version and forbid folder listing, anywhere in the file:

```apache
ServerSignature Off
Options All -ExecCGI -Indexes -Includes +FollowSymLinks
```

Compression and browser cache terms are already on in the standard `.htaccess`, and for Nginx they are in `nginx.conf.example`. Each address of a style or a script the system prints carries the version of its content: `templates/aurora/assets/css/theme.css?v=0a5af6e4ae`. The browser keeps such a file for a year and does not ask the server again, and a changed file gets a new address. Everything else static is kept for a week and then checked with the server. Pages of the site are never cached.

> [!IMPORTANT]
> The versions of the addresses come from the config cache `config/local.php`. If a file of a theme or a plugin was replaced, delete `config/local.php` or save any settings in the panel. Otherwise the page keeps printing the old version, and visitors stay with the old file.

### Memory for images

How much memory an upload needs, counting a reserve of 4 MB:

| Image | Bounds | Memory |
|---|---|---|
| JPEG 12 MP, 4032 × 3024 | 4096 × 4096, the picture is within the bounds | 51 MB |
| JPEG 12 MP, 4032 × 3024 | 1920 × 1920 | 63 MB |
| PNG 12 MP with transparency, 4032 × 3024 | any | 98 MB |
| JPEG 24 MP, 5712 × 4284 | 4096 × 4096 | 153 MB |
| JPEG 48 MP, 8064 × 6048 | 4096 × 4096 | 241 MB |

This memory must be free under the limit `memory_limit` beyond what the request has already taken. With `memory_limit = 128M` a photo of 12 MP passes, but a photo of 24 MP with bounds of 4096 × 4096 is already refused. With the limit removed (`-1`) the calculation goes as for 128 MB. The check goes by the file header, before decoding, so a picture that is too large gets a refusal and does not break off the request.

### How the server determines the file type

#### The preferred detector: the PHP extension `fileinfo`

The first to look at a file is **`fileinfo`**, a standard PHP extension with a signature database. It is the preferred way, and it is worth keeping it installed on the server. The signature database knows more formats than this section needs, is updated together with the system libraries of the server and asks nothing of its own from the site.

It is turned on with the line `extension=fileinfo` in `php.ini`. You can check the installation by the output of `php -m` or on the page `phpinfo()`, which must hold a block `fileinfo`. There is no separate setting for it in the admin: the system itself takes the best way available.

> [!IMPORTANT]
> If `fileinfo` named a type that does not match the stated extension, the file is refused at once. The second way is not asked in this case: a mismatch is an answer, not a reason to look for another opinion.

#### The fallback detector: parsing the structure of the format

When there is no `fileinfo` on the server, it does not open or could not name the type, the built-in parsing starts. It does not compare the first bytes with a list of signatures. For each of the 21 formats the system walks its own structure and requires everything the format must have to match.

| Format | What is parsed |
|---|---|
| Images | the type marker in the header and a successful decoding of the pixels themselves |
| `mp3` | the ID3v2 tag by its own length, then two MPEG frames of one format in a row |
| `wav` | the chain of RIFF chunks with the required `fmt ` and `data` within the file |
| `flac` | the chain of metadata blocks with the required stream info block |
| `ogg`, `oga`, `opus` | the first Ogg page with its checksum and the Vorbis, Opus or FLAC codec |
| `m4a`, `mp4` | the ISO BMFF boxes: the file type with an allowed brand and a track of the right kind, audio for `m4a`, visual for `mp4` |
| `webm` | the EBML header with the document type `webm` and the segment that follows it |
| `pdf` | the version in the header zone and the end-of-document mark in the tail |
| `zip` | the end of the central directory, the number of entries and the links to the local headers |
| `rar` | the generation marker and the chain of blocks within the file |
| `gz` | the header of each member and the unpacking of the stream against its checksum and length |
| `7z` | the start header against its checksum and the next header against its own |
| `tar` | the checksums of the 512-byte headers, the alignment of the data and two zero blocks at the end |

The file is read in portions and is not loaded into memory whole: its size does not affect the memory use. Very long containers, an archive of thousands of members or a fragmented video, are parsed to a limited depth and also checked by the end of the file. The task of parsing is to prove the format, not to count every member.

### Reasons in the log

A missing ability is written to `storage/logs/error_file.log` as the line `Upload capability missing on this build` with the field `reason`:

| `reason` | What it means |
|---|---|
| `fileinfo_missing` | the PHP build has no extension `fileinfo`, and the structure parsing works |
| `fileinfo_init_failed` | the extension is present but does not open the signature database, and the structure parsing works |
| `decoder_missing` | GD has no decoder for this image format, and the file is refused |
| `encoder_missing` | GD has a decoder of this format but no encoder: an image larger than the bounds is refused, and an image within the bounds is taken |
| `curl_missing` | there is no cURL, and an upload by a link is impossible |

The lines `fileinfo_missing` and `fileinfo_init_failed` do not mean a refused upload: they say that the server works without the preferred detector, and that is a reason to install it.
