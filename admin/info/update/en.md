# Updates

The section **Updates** watches for new versions of SLAED CMS. Once a day the site asks the update master about them, a service at `https://slaed.net`, and shows the version found on the home page of the panel and here. The section is built into the core: it cannot be deleted, and it works even if all modules of the site are off.

Only an administrator with full access opens this section. The section has three tabs: **Home** (part 2), **Preferences** (part 7) and **Help**.

> [!TIP]
> The site takes from the master only what is signed with the release key of SLAED. The signature is made on the machine of the project owner, not on the server: even a hacked slaed.net cannot slip a foreign release to the site. The site simply discards an answer without a valid signature.

---

## 1. Channels

* **Stable — for a live site.** The release is already tested. The default channel, and it suits any live site.
* **Beta — for a test copy.** The release comes earlier, but it is still being tested and may contain errors. A site on the Beta channel gets both Beta and Stable. Choose it only for a test copy of the site, if you want to see a new version earlier.

The master rolls out a release step by step: first to a part of the sites, then to all. If a neighbour already sees the new version and your site does not yet, it is the share of the rollout, not an error. If the master paused a release, the version found disappears from the site by itself at the next check.

---

## 2. Home

The page is built of windows. In the window **State** the rows on top are facts: the name at the left, the value at the right. The state of a fact stands next to it as a colored chip. A green chip means that all is fine, a yellow one needs attention, and a red one tells of a failure. The explanation of what happened and what to do stands in a warning under the list.

* **Version** — the number and the code name of the installed code.
* **Channel** — the channel chosen on the tab **Preferences**.
* **Last check** — when the site last asked the master. Until it has asked even once, the row holds "Never". If the check did not finish, the chip "Not finished" stands next to it, and under the list a warning with the cause (the table below).
* **Version found** — the new version the master offers this site, or "No newer version".
* **Signature check** — what the site checks signatures with: the PHP extension `sodium` or, if it is missing, its own class `Signature`. The result is the same, the class is only slower (fractions of a second per check).
* **Archive reader** — what the site will read the release archive with: `ZipArchive` (the extension `zip`) or `PharData` (the extensions `phar` and `zlib`). If neither is present, the row holds a red chip "None", and under the list a warning. The button **Download** and the form **Upload archive** are then not shown, and the manual way remains (part 9).
* **Installation ID** — 32 random characters by which the master tells sites apart. It is created at the installation and is not derived from the address, the name or the data of the site. The button at the right copies it. **Name it when you write to support**: the master can answer your site exactly with a personal notice. A site copied to another address gets a new ID by itself.
* **Last rollback** — present if an installation failed and was rolled back, or if you returned the previous version. The row names from which version to which and when. The chip holds "Previous version returned" or "Installation failed", and then under the list it says at what step and why (part 6). A rollback you started with the rescue code or with the file `rescue.now` shows with the same chip "Installation failed". The row disappears when the next installation starts.
* **Last installation** — present after a successful installation from the panel. The row names from which version to which and when the installation went. The chip shows what the self-check answered (part 5). It is "The site answers", "The site does not answer (code …)" or "No self-check" with a warning under the list. Next to it stand **Go back to the previous version**, while the backup of this installation is kept, and **All is well**, if the site could not check itself.
* **Package** — present only when a new version is found: its number, which archive the site will take (part 3) and its size. When the package is ready, the time of unpacking and the green chip "Unpacked, files: …" are added to them.
* **The scale "Package"** — present after a broken-off download, above the list: how much of the archive size is downloaded.
* **Disk space** — a scale above the list: how much space the download needs and how much is free (part 3). If there is not enough space, it says next to it how much to free, and there is no button **Download**.
* **Last refusal** — when the site last did not take an archive, with the red chip "Archive not taken". The code of the cause (the table in part 3) stands in a warning under the list. If the refusal concerns one entry of the archive, its name stands there too. The row disappears as soon as a download or an upload goes through.
* **Integrity** — the result of the last press of **Compare files** (part 4). Until the files have been compared even once, the row holds "Never". After a comparison it holds the time and a chip. "Files intact" means that the shipped files are not changed and there are no extra PHP files. "Findings" means that lists of findings stand under the table. "No file list" means that the site was not installed from a release archive, and the warning under the list explains it.

The buttons of the row **Options** do different things, so they have different names:

* **Compare files** — compares the files that lie on the site with the file list of the installed release and looks for changed, missing and foreign PHP files (part 4). It does not contact the SLAED server and changes nothing.
* **Find updates** — asks the master (the server `slaed.net`) right now whether there is a new version, without waiting for the daily check. It works with the daily check off too. The result is in the rows **Last check** and **Version found**.
* **Download** — present when a new version is found: downloads its archive from `https://slaed.net` (part 3). If the download broke off, the button is called **Continue download** and downloads the rest from the place of the break.
* **Test installation** — present in place of **Download** when the package is already unpacked: shows everything the installation will do, changing nothing (part 5).

The buttons stand in one row, the blue one last, at the right. There is one blue button on the screen, and it is **Download**. When the package is unpacked, it is **Install** in the window below. After the installation, until the site has confirmed it works, it is **All is well**. When there is nothing to wait for, it is **Find updates**. Green buttons only check and change nothing, and the red **Go back to the previous version** cannot be undone.

The page goes by steps: **Find updates** → a release is found → **Download** or the window **Upload archive** → the window **Install**. The window **Upload archive** with a form appears below when the master has offered a release. It is the same way, but you download the archive yourself (part 3). While there is no release or the check failed, there is nothing to upload and no window. When the package is already unpacked, the window **Install** with the space calculation and a button stands in its place (part 5).

**Banners.** The version found shows as the banner "Version … of SLAED CMS is available." here and on the home page of the panel. Only an administrator with full access sees it. The banner has two links: **Release notes** opens the page of the release on GitHub, and **Updates** leads to this section. A **red** banner means that the release fixes vulnerabilities: install it as soon as possible.

**Master notices** are short messages of the project owner. The owner writes them to all sites, to sites of given versions or to your site personally. They are signed too, so they cannot be forged. The text shows as it is, without formatting. Only an address on `https://slaed.net/` or `https://github.com/SLAED-CMS/` becomes a link, and any other stays text. With the Russian language of the panel a notice shows in Russian, with any other in English. The button **Hide** removes a notice only on your site, and the master does not learn about it. A notice the master withdrew or whose term expired disappears by itself.

### Why the check did not finish

The banner names the cause in words and says what to do. The table holds the same causes, with their internal code in the first column. If the panel does not know the cause, the banner shows this code.

| Cause | What happened | What to do |
|---|---|---|
| `master` | the master did not answer or answered with an error | nothing: the next check is tomorrow. If it is always so, the hosting forbids the site outgoing HTTPS requests (`allow_url_fopen`, a firewall): ask the support of the hosting |
| `size` | the answer of the master is larger than 1 MB | nothing: the site discarded the whole answer |
| `sign` | the signature of the offered release is wrong | install nothing and write to SLAED support |
| `format` | the release is signed, but built differently from what the site expects | write to SLAED support |
| `channel` | the master offered a release of another channel | check the channel on the tab **Preferences** |
| `stale` | the offered release is older than one already seen | nothing: so the site protects itself from a fresh offer being replaced by an old one |
| `expired` | the term of the offer expired | nothing: the master will renew the offer |
| `write` | the site could not write files to `storage/update/client/` | give PHP write permission to this folder |

---

## 3. Download and upload an archive

Each release has two archives: the **full** one and the **delta**, only the files changed since the previous version. A site that stands exactly on the version the delta is built from takes the delta, and any other the full archive. The row **Package** says which of the two.

**Download.** The site downloads an archive only from `https://slaed.net`, over HTTPS and without redirects. From the request the master learns only the version number and the kind of archive. One request downloads for no longer than 40 seconds (or half of `max_execution_time`, if it is smaller), so that the hosting does not break it off in the middle. If it did not finish, the page writes "Downloaded X of Y", and the button **Continue download** goes on from the same place. If the archive is downloaded whole, but no time for unpacking is left in this request, the page writes the same. Press **Continue download** once more, and the site unpacks the archive. When the package is ready, the page answers "Version … is downloaded, verified and unpacked." The download lies in `storage/update/client/tmp/`.

**Upload archive.** You can download an archive yourself, for example from the release page on GitHub, and upload it with the form. The window with the form stands on the page only when a release is found, so press **Find updates** first. Before taking the file, the site **asks the master again**. The site takes the file only if it matches byte for byte (size and SHA-256) the full archive or the delta of the release the master offers **right now**. So:

* a release the master paused cannot be installed with an archive from GitHub either;
* if the master is not available, uploading is closed, so try again later;
* only a site that stands on its source version takes a delta, and the others need the full archive.

The file size is limited by the PHP settings of the hosting `upload_max_filesize` and `post_max_size`, and the hint of the form names them. If the archive is larger, it cannot be uploaded: use the button **Download**.

**What happens to the archive.** The site itself checks a downloaded or uploaded archive in this order, and any refusal stops everything:

1. the size and the checksum of the archive (SHA-256) are compared with the signed offer of the master;
2. before unpacking, the site looks through the list of files of the archive and refuses the whole archive if at least one entry is dangerous (the table below);
3. the archive is unpacked into a temporary folder inside `storage/update/client/`, and nothing changes on the site itself meanwhile;
4. each unpacked file is compared with the file list of the release, which lies in the archive itself. For a full archive all files of the list must be in place. For a delta the missing files must match those already installed;
5. the archive is deleted, and the unpacked package waits for the installation.

While a download or an unpacking is going on, a second press gets the refusal `busy`. If the master paused a release or offered another version, at the next check the site itself deletes what was downloaded and unpacked for the former version.

**Space.** The download needs the archive + the unpacked package + a reserve of 10 % (no less than 50 MB). The part already downloaded is subtracted. The sizes come from the signed offer, and the free space from the disk where `storage/update/` lies. If the hosting does not report the free space, the page writes only "The download needs …", and the download goes without a check. Then the site shows a write error as `write`.

**Changed files.** After unpacking, the site compares the files on the disk with the list of the **installed** version (`storage/update/files.json` of the site). Under the table it lists those changed on the site that the release will replace. Your edits in them are lost at the installation, so move them in advance. The settings files `config/` and `public/robots.txt` are files of the site, and they never get into this list. The language files and the files of the themes `admin` and `aurora` are not in this list either. The release replaces them whole without a question, and the former files stay in the backup of the installation. The page "Language editor" and the tab "Theme" of the file manager warn about it. If the site was not installed from a release archive (for example, from git), there is no list file. Then the page warns that old files are not deleted at an update, and changed ones are not recognized.

### Why an archive is not taken

| Cause | What happened | What to do |
|---|---|---|
| `offer` | the master does not offer a release now, or the uploaded file is neither the full archive nor the delta of the offered release | press **Find updates**, and upload exactly the archive whose number is in the row **Package** |
| `delta` | a delta was uploaded, but the site does not stand on its source version | upload the full archive |
| `master` | the master is not available or did not give the archive (the release was paused right now) | try again later |
| `sign`, `format`, `stale`, `expired`, `channel` | at an upload the repeated check at the master did not pass (part 2) | as in the table of part 2 |
| `reader` | there is neither `zip` nor `phar` with `zlib` | ask the hosting to turn on the extension `zip`, or update by hand (part 9) |
| `space` | there is not enough disk space | free as much as is named under the scale **Disk space** |
| `busy` | a download or an unpacking is already going on | wait and reload the page |
| `upload` | the file did not arrive: it is larger than `upload_max_filesize` or `post_max_size`, or it was not chosen | choose a file or use the button **Download** |
| `size` | the archive has another size than signed, or the master sent more | download again. If it repeats, write to SLAED support |
| `hash` | the SHA-256 of the archive did not match the signed one | download again. If it repeats, the archive was replaced on the way: write to SLAED support |
| `write` | the site could not write to `storage/update/client/` | give PHP write permission to this folder and check the space |
| `zip` | the table of contents of the archive is damaged, encrypted, in the ZIP64 format, or holds two files with one name | download again |
| `path` | an entry with an absolute path, `..`, a backslash, a drive letter, outside the shipped folders or under `storage/update/client/` and `storage/update/master/` | install nothing and write to SLAED support: a signed archive cannot be like that |
| `link` | an entry is a symbolic link or a special file | as `path` |
| `usize` | the unpacked volume is larger than signed (an archive bomb) | as `path` |
| `entry` | an entry gave more or fewer bytes than the table of contents declares | download again |
| `list` | the unpacked content did not match the file list of the release | download again. For a delta, upload the full archive |

Next to the code stands the name of the archive entry, if the refusal concerns one of them.

---

## 4. Compare files

The button **Compare files** compares the files of the site with the shipping list `storage/update/files.json`, which each release archive puts in place, and looks for what is not part of the shipment:

* **Shipped files changed on this site** — the SHA-256 of the file did not match the list. It is your edit, an edit of a developer, or a hack.
* **Shipped files missing on this site** — a file of the list is deleted. At the end of the installation the installer deletes `public/setup.php` and the folder `setup/`, so their absence is not a finding.
* **PHP files that no release ships** — files `.php` (and `.php5`, `.php7` and so on), `.phtml`, `.phar` in the folders `admin/`, `core/`, `lang/` and `public/` that are not in the list. The site must have no PHP files of its own in these folders: such a file is the first sign of a hack (a web shell).

The site changes the settings files `config/` and `public/robots.txt` itself, so they are not compared. The language files and the themes `admin` and `aurora` are compared. An edit made in the section "Language editor" or on the tab "Theme" of the file manager shows here as a changed shipped file. The login to the panel, renamed at the installation or in the section "Security", is compared under its new name as the shipped `public/admin.php`. Third-party modules, blocks and themes are not part of the shipment and are not checked. The check skips a folder PHP cannot read.

Each list under the table shows the first 100 files, and the rest are only counted with the line "and … more".

If the site was not installed from a release archive (from git), there is no list and nothing to check, and the page says so. Nobody fixes changes in files by themselves: compare the file found with the same file from the archive of your version and decide where the edit came from. Delete a foreign PHP file and change the passwords of the administrators and of the database.

---

## 5. Installation

When the package is downloaded, checked and unpacked, the window **Install** appears under the window **State**, and the button **Test installation** next to **Find updates**.

**Test installation** closes nothing, writes nothing and moves nothing. It goes through the same preflight as the installation and shows:

* the result: "The preflight passed" or "The installation cannot start" with the code of the cause (the table below);
* the space: how much is needed and how much is free (the calculation below);
* which files **will be replaced**, **added** and **deleted**, and which of them are **changed on this site**;
* which **settings options will be added** to the files `config/`;
* which **database steps will run**, by version, marked `SQL`, `PHP` or "no step, only the mark of the version";
* the files and folders where PHP **has no write permission**.

The installation then applies exactly this list. Lists longer than 100 rows show the first 100 and the number of the rest.

The test installation counts both ticks of the window **Install** as set. So it does not name the causes `changed` and `free`, and it shows the changed files and the space in the report. Of several causes of a refusal the page names the first.

**Space.** The window **Install** writes, for example, "The installation needs 140 MB, 900 MB free - the backup of the last installation (60 MB) is removed first". Space is needed for the database dump (the volume of the site tables × 1.2) plus a reserve of 10 %, no less than 50 MB. If the package folder or the backup folder lies on another disk than the site, the files cannot be moved by renaming, and then the old and the new files are added to the calculation. The backup of the previous installation is deleted at the start of the new one, so its space counts as free. If there is not enough, the button **Install** is inactive, and the block says how much to free. If the hosting does not report the free space, the block writes only "The installation needs …" and asks you to tick **The free space is checked by hand**.

**Ticks.** If the release replaces files changed on the site (part 3, "Changed files"), the installation starts only with the tick **Overwrite the files changed on this site**. Your edits in these files are lost, and the former files stay in the backup of the installation. The site counts the list anew at each press of **Install**, by the files as they are now: an edit made after the unpacking stops it too, and the list under the table updates. A full archive also replaces a file changed on the site that the release itself did not change, and such a file is in the list too.

**The rescue code.** After a press of **Install** the page shows the **rescue code** once: five groups of four characters. **Write it down.** The server keeps only its hash, and the code cannot be shown a second time. The code is needed if the installation breaks off so that the panel does not open (part 6). The button **Start the installation** under the code closes the site and starts the installation. The confirmation works for 30 minutes and once. To a press after this term or a second press the page answers "The confirmation expired or was used already - start again." Then press **Install** once more and write down the new code.

### How the installation goes

The installation goes by steps, each a separate short request, so the time limit of the hosting does not break it off. The page itself moves to the next step and writes what is being done, for example "Step 5 of 9: files, 340 of 2500". These pages show without the panel and without a theme, in English. The reason is that at this time the server has neither a whole old nor a whole new core. If the page did not move on by itself, press the arrow **Continue** on it. The titles of these pages are explained in the table of part 6.

1. **Preflight, the site is still open.** The signature and SHA-256 of the package were already checked at the unpacking. The PHP version the release requires and the version of the site from which the release can be installed are checked. Then come the write permission for each file and folder, the free space, the tick of the changed files, opcache and the database permissions.
2. **The rescue code.** It is shown once.
3. **The site closes.** The file `storage/update/client/apply.lock` appears. While it lies in place, the site, the pseudo-cron, `setup.php` and the panel itself answer `503` with the static page `public/error.html`, and the API (`/api/`) answers `503` in JSON with the code `maintenance`. The scheduler starts no job. Only the requests of this installation (they have their own token) and the rescue form can pass. The backup of the previous installation is deleted.
4. **Database backup.** The tables of the site, that is the tables with its prefix, are copied in portions to `storage/backup/update/<old>-<new>/dump/`. Tables of other programs in the same database are not touched.
5. **Files.** Each file to be replaced or deleted moves into the backup of the installation, and the new one takes its place from the package. Files are moved, not copied, so almost no space is needed. The files through which the site opens (`public/*.php`) and the service files of the installation itself move last. The login to the panel takes the name it has on your site, and `public/setup.php` deleted after the installation does not come back. Before each batch the space is checked anew.
6. **The new core in the light mode.** A copy of `config/` goes into the backup of the installation, and then the database steps of the new version run. After them the new options are added to the files `config/`.
7. **Cleanup.** The compiled settings cache `config/local.php` and the cache of pages and resources are deleted. Opcache is reset.
8. **The site opens.** The new `core/rescue.php` takes its place, the unpacked package and the service files of the installation are deleted, and `apply.lock` is removed.
9. **Self-check.** The page **Updates** requests the home page of the site and `/api/v1/system/ping`. The requests go with the agent `SLAED/<version> (Self-check)`, so the statistics and "Observation" do not count them. The chip of the row **Last installation** shows one of three answers. "The site answers" means all is well. With "The site does not answer (code …)" go back to the previous version (part 6) and write to support. "No self-check" means that the site could not reach itself, because some hostings do not let a site request itself. Then open the site in a new tab, look at it and press **All is well** or **Go back to the previous version**. The version is not rolled back by itself, and the decision is yours.

Usually the installation takes from a few seconds to a couple of minutes. The backup of a large database takes the longest.

**If the browser closed or a request broke off.** The installation is not lost: it stands at the step where it was left, and the site is closed. Open the address of the site with `?rescue` at the end (for example, `https://example.com/?rescue`) and enter the rescue code. The arrow **continues the installation** from the place of the break, and the circular arrow **rolls it back** (part 6). If one request broke off but the window is open, it is enough to reload the page, and the installation continues the same step.

### Why the installation does not start

| Cause | What happened | What to do |
|---|---|---|
| `stage` | there is no package, or it is of another version | download or upload the archive again (part 3) |
| `lock` | an installation is already going on | wait for its end or use the rescue code |
| `php` | the PHP version is lower than the release requires (the needed one is next to it) | ask the hosting to update PHP |
| `min` | the site is too old for this release: an intermediate version is needed first (the one to start from is next to it) | update through the intermediate version or by the manual way |
| `deny` | PHP has no write permission for a file or a folder (the first of them is next to it, the whole list is in the **Test installation**) | give PHP write permission for the named files and folders, `storage/backup/` included |
| `changed` | the release replaces files changed on the site, and there is no tick (the number of such files is next to it) | move your edits and tick **Overwrite the files changed on this site** |
| `opcache` | opcache does not check file changes (`validate_timestamps` = 0), and the site is not allowed to reset it (`opcache.restrict_api`): the new core would run the old code | ask the hosting to allow `opcache_reset()` or to turn on `validate_timestamps`. Otherwise, the manual way |
| `grant` | the database user lacks the permissions for backup and restore (which ones is next to it: `SELECT`, `INSERT`, `CREATE`, `DROP`, `REFERENCES`) | give the permissions in the hosting panel |
| `space` | there is not enough disk space | free as much as the block **Install** names |
| `free` | the hosting does not report the free space, and there is no tick | check the space in the hosting panel and tick **The free space is checked by hand** |
| `config` | a settings file of the site or of the package is built differently from what the merge expects (which one is next to it). The word `shape` before the name means a file of the site, the word `pack` a file of the package | check the named file `config/`. A file of the site must not be uploaded over from the shipment of an old version |
| `back` | the backup of the installation could not be created, or the package has no executor `core/apply.php`. When going back to the previous version, it means that the backup of the installation is deleted or incomplete | give PHP write permission to `storage/backup/`, and download the package again. Without the backup of the installation you can go back only from your own backup |
| `run` | the copy of the installation executor did not match the package | download the package again |
| `write` | the site could not write the service files of the installation to `storage/update/client/` | give PHP write permission to this folder |
| `offer`, `sign`, `expired`… | the version found is no longer confirmed by the signature (part 2) | press **Find updates** |

The page names one cause, the first in the order of the checks. Remove it and press **Install** again. If there is another cause, the page names it.

---

## 6. Rollbacks

A rollback returns **the files, the settings `config/` and the database** to the state before the installation and ends with clearing the caches: `config/local.php`, the cache of pages and resources, opcache. The old theme gets its CSS and JS back. A rollback goes by steps too, with its own pages in English, and also keeps the site closed until the end.

**Automatic.** If step 5–8 failed, the installation rolls itself back. This happens when a file did not move, the space ran out, a database step failed or the settings were not added. The rollback returns the database from the dump, if the database steps had already begun. Then it returns `config/` together with the marks of the database steps, otherwise a repeated installation would skip a step. The files are returned last. The row **Last rollback** writes the step and the cause. At the next check the site reports to the master the version and the number of the step, only these two numbers. If the database backup failed (step 4), nothing has been touched yet: the incomplete dump is deleted, the site opens, and the package stays for another try.

**By the rescue code.** If the panel does not open, open the address of the site with `?rescue` at the end and enter the code shown before the installation. The code can be typed with dashes and spaces or without them, in any case. The arrow continues the broken-off installation, and the circular arrow rolls it back. If a rollback has already begun, both arrows continue the rollback. A wrong code is not taken. The former version of the site shows the rescue form, not the new package: the installation replaces this part only at step 8. So a faulty package cannot break its own rollback.

**Without the code: the file `rescue.now`.** If the code is lost, put an empty file `storage/update/client/rescue.now` over FTP and open any page of the site. Access to FTP already proves that you are the owner, so the rollback starts at once. After the rollback the file is deleted by itself.

A rollback deletes the backup of the installation and the unpacked package, whichever of the three ways it started by. To repeat the installation, download or upload the archive again (part 3). The package stays in place only if the database backup at step 4 failed by itself.

**Go back to the previous version.** After a successful installation the button in the row **Last installation** returns the files, `config/` and the database of the version that stood before it. The button works while the backup of the installation is kept (the setting **Keep the backup of the last installation to go back**, part 7). Before going back the page warns and shows its own rescue code. The red button **Go back** under the code starts the return. As at the installation, the confirmation works for 30 minutes and once. **Everything that changed in the database and the settings after the installation is lost**: new content entries, users, comments, saved settings. The backup is used up by this, and the next installation creates a new one.

### The cause in the row "Last rollback"

The warning under the list writes "The installation failed on step … and was rolled back (…)." The brackets hold the code of the cause and, if there is one, the text of the error.

| Cause | Step | What happened |
|---|---|---|
| `dump` | 4 | the database backup failed, and the files and the database are not touched |
| `space` | 5 | before the next batch of files the disk space ran out |
| `files` | 5 | a file could not be moved (which one is next to it) |
| `config` | 6 | `config/` could not be copied into the backup of the installation |
| `steps` | 6 | a database step did not run (the version and the error are next to it) |
| `merge` | 6 | the new options were not added to a file `config/` (which one is next to it) |
| `fatal` | 6 | the new core stopped with a fatal PHP error (its text is next to it) |
| `open` | 8 | the new `core/rescue.php` did not take its place |
| `code` | the one the installation stood at | you rolled back the installation with the rescue code |
| `now` | the one the installation stood at | you rolled back the installation with the file `rescue.now` |

### Pages of the installation and the rollback

These pages are in English. The title shows what is going on and what to do.

| Title | What it means | What to do |
|---|---|---|
| `Installing SLAED CMS …` | the installation is going on | wait, the page moves to the next step by itself |
| `SLAED CMS … is installed` | the installation is over, the site is open | do nothing, the page opens the section **Updates** by itself |
| `Installation stopped` | the database backup failed, nothing is changed, the site is open | read the cause on the page. The arrow leads to the section **Updates**, where the cause is repeated under the list |
| `Installation failed` | a step failed, and the automatic rollback began | wait, the page moves on to the rollback by itself |
| `Installation paused` | the site could not write the file `storage/update/client/apply.lock` | give PHP write permission to `storage/update/client/` and reload the page, or roll back with the rescue code |
| `Installation refused` | the request came without the token of this installation | open the address of the site with `?rescue` at the end and enter the rescue code |
| `The installation is not finished` | the form of the rescue code. The words `This rescue code is wrong` mean that the code is wrong | enter the code and choose an arrow |
| `Rolling back to SLAED CMS …` | the rollback is going on, first the database, then the files | wait |
| `Rollback stopped` | the rollback could not restore the database, a settings file or a file. The page names the cause | remove the cause and press the arrow. The site is closed until the end of the rollback |
| `Rollback paused` | the site could not write the file `storage/update/client/apply.lock` | give PHP write permission to `storage/update/client/` and reload the page |
| `Rollback refused` | the file `storage/update/client/apply.lock` is lost or damaged | restore the files, `config/` and the database by hand from the backup of the installation in `storage/backup/update/` |
| `SLAED CMS … is back` | the former version is returned, the site is open | do nothing, the page opens the section **Updates** by itself |

---

## 7. Settings and privacy

The settings stand on the tab **Preferences**, in the window **General**. Each has two positions, and the button **Save** writes the changes. If the writing failed, the page answers "An error occurred while writing the file!" Then give PHP write permission to the file `config/update.php`. The answer "A configuration operation was interrupted. New configuration saves are refused until it is restored." means that the former writing of the settings broke off. First run the recovery in the section "Preferences", tab "Recovery".

* **Channel** — Stable or Beta (part 1).
* **Check for a new version daily** — the scheduler job `updatecheck`, once a day at a time of its own for the site. Off, the site asks the master only with the button **Find updates**, and the tab **Home** reminds about it with a warning.
* **Report the domain to the master** — for support and personal notices. If it is turned off, the site stops sending the domain, and the master erases it at the next check. `localhost`, IP addresses and test zones (`.local`, `.test`, `.localhost`, `.example`, `.invalid`) are never sent.
* **Keep the backup of the last installation to go back** — "Yes": the backup of the installation (the old files, `config/` before the merge and the database dump) is kept until the next installation. The button **Go back to the previous version** works then (part 6). Next to it stands how much space the backup takes. "No": the backup is deleted right after a successful installation, and you can go back only by restoring from your own backup.

**What is sent and where.** The check turns only to `https://slaed.net`, always over HTTPS and without redirects, and sends only:

* the installation ID
* the version and channel of SLAED and the number of the accepted key statement
* the PHP version, the kind of database (MySQL or MariaDB) and its version, the presence of the extensions `sodium`, `zip` and `phar`
* the number of PHP and database errors since the last check, only the number, never the text or paths
* the domain of the site, if it is not turned off
* once, the version and the step of a failed installation

Requests to the master go with the agent `SLAED/<version> (Update)`. The master does not write the IP into its database, and the web server log of slaed.net for the update service is kept without the query string. Downloading an archive passes to the master only the version number and the kind of archive (full or delta). The site reports nothing else to the master: neither hidden notices, nor content, nor users.

The settings are kept in `config/update.php`, in the group `check`, next to the marks of the data updates. The state of the check is in `storage/update/client/`.

---

## 8. Log

The `admin.log` entries of this section open in the section **Logs**, with the filter **Module** set to **Updates**. Actions in the panel are recorded only if "Keep the log of administrator actions and logins?" is on in the section **Logs** on the tab **Preferences**. There you see who searched for updates, downloaded and uploaded an archive, compared files, saved settings, hid notices and applied database steps, and when. There you also see who ran a test installation, started and finished an installation (`update start`, `Update installed`), and when. It is also recorded who confirmed the work of the site with the button **All is well** (`update selfok`) and went back to the previous version (`update revert`, `update back`), and when. The steps that go without the core (the database backup, moving files, rollbacks) are not written to the log. Their result shows in the rows **Last installation** and **Last rollback**.

---

## 9. The manual way and the light mode

The code can also be updated without the panel, by uploading the files of the new version over FTP or from git. **Do not upload the folder `config/` over the old one**: it keeps the settings of the site, and the shipped files would overwrite them.

The manual way is a fallback: only the panel checks the signature of an archive (part 3). Take the **full archive** only from the release page `https://github.com/SLAED-CMS/SLAED/releases` or from `slaed.net`. When uploading:

* **The login to the panel.** If the login was renamed at the installation or in the section "Security", upload `public/admin.php` from the archive under your login name, not as `admin.php`. Otherwise a second login under a name known to everyone appears next to it.
* **`public/setup.php` and the folder `setup/`** — the installer. An installed site does not let it past a warning, but it is better to delete both at once.
* **`public/robots.txt`** — a file of your site, do not upload over it.
* **Files deleted in the release** are not deleted by an upload. **Compare files** after the database steps shows extra PHP files in the core folders. Compare them with the list of the release and delete them.
* Without the folder `config/` the new options of the release do not get into the settings files. The site works without them too, with the default values.

New code may expect new columns and tables from the database. So while the version of the code is newer than the last mark of the **database steps**, the site is closed:

* the pages of the site and the pseudo-cron answer `503` with the static page `public/error.html`, and the API (`/api/`) answers `503` in JSON with the code `maintenance`;
* the scheduler is silent, and no job starts;
* `setup.php` answers `503` too;
* only the panel is open, in the **light mode**.

**The light mode** is a short page on a card of the panel. It does not load the theme, the modules and the blocks and reads from the database only the table of administrators, so it works on the old database schema too.

1. **Sign in.** If the session of the panel has expired, the light mode shows its own login form. It takes the login and the password of an **administrator with full access**. Wrong attempts are counted together with the usual form of the panel. After five wrong attempts with one login or ten from one address within 15 minutes, the login is closed until the end of these 15 minutes.
2. **Database steps.** The page names the version of the code and the last mark and shows a list. The list starts with the database backup, then each version with its step (`SQL`, `PHP`) or the mark "no step, only the mark of the version".
3. **Apply database steps.** First a backup of the site tables is taken with the same portion dump as at the installation from the panel (part 5, step 4). Only the tables with the prefix of the site go into the backup, of any engine. Tables of other programs in the same database are not touched. The backup goes to `storage/backup/steps/<code version>/`. After successful steps the folder gets the date and time added to its name (`8.0.1-20261017-184500`), so that the next manual way takes its own backup. If the backup did not fit into the time of one request, the page writes at which table it stopped. Press the button once more, and the backup goes on from the same place. If the backup failed, no step runs. Then the steps run in the order of the versions, and each version is marked in `config/update.php` (the group `steps`), even one that has no step file. After the last mark, the settings cache `config/local.php` and the cache of pages and resources are deleted and opcache is reset, as at step 7 of the installation. This is needed so that the uploaded files meet nothing left from the old code. After that the site opens by itself, and the panel greets you with the message "The database steps are applied, the site is open again."

If a step did not run, the page names its version and the cause, and the site stays closed. The versions run before it stay marked, so a repeated press goes on from the failed step. The backup is not taken anew: the one taken before the first step stays the point of return. To return the database to the state before the steps, import its parts `000001.sql.gz`, `000002.sql.gz`… in the order of the numbers. On a hosting phpMyAdmin takes `.sql.gz`, and on a server without the extension `zlib` the parts are called `000001.sql`. Each table in the backup starts with `DROP TABLE` and `CREATE TABLE`, and the table of contents is the file `dump.json`.

> [!WARNING]
> The marks of the steps live in `config/update.php`. The file is not part of the shipment and must not be uploaded over: without it the site does not know which steps have already run.
