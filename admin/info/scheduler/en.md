# Scheduler

The section **Scheduler** runs the background jobs of the site on a schedule. These are mail delivery, mailings, delayed publication of content entries, checks of external sources, the sitemap, backups, the file check and the cleanup of the cache. You can add your own jobs too: the scheduler will call the given address on a schedule.

> [!TIP]
> The scheduler works in two ways: from a real Cron of the server and as a pseudo-cron, when visits of visitors start the jobs. A real Cron is more reliable. The pseudo-cron is needed if the hosting has no Cron. Details are in part 4.

---

## 1. Home (the list of jobs)

A table of all jobs, sorted by priority.

* **Title** — the name of the job. The icon `(i)` before it opens a hint. It holds the job key, the type, the state, the schedule, the last run, the last successful run and the next run. After them come the trigger (`cron`, `pseudo` or `manual`), the duration in seconds, the number of errors in a row and the message of the last run.
* **Launch** — when the job becomes ready to run by the schedule.
* **Priority** — in what order the jobs that are ready at the same time run: the smaller the number, the earlier.
* **Execution** — the header holds an icon of a clock with an arrow, and the row an icon of the result of the last run. The word is in the hint:
  * A grey crossed circle, `Waiting` — the job has not run yet or waits for its time.
  * A green tick, `Yes` — the last run ended successfully.
  * A red cross, `No` — the last run ended with an error. The text of the error is in the hint.
  * A clock, `Running` — the job works right now. Until it ends, it does not start a second time.
  * A red cross, `Crashed` — the process ended without releasing the job properly (a restart of PHP-FPM, a dropped connection, a fatal error). The job **does not stay locked forever**, because the lock goes away together with the process. The next run puts the state in order by itself. The button **Unlock** does it at once and refuses if the job really runs.
  * A grey crossed circle, `Disabled` — the handler of the job refused to work, because the needed function is off. So answer the backup turned off in the form of its job, and the file check while the field "Keep statistics of file modifications?" is off in its form. So also answer the update check with the daily check off, and the job of a module while the module is off.
* **Status** — an icon in the header and in the row: a green tick means the job is on, a grey crossed circle that it is off.
* **Options** — the button with three dots opens the actions:
  * **Edit** — the form of the job (part 3).
  * **Run** — run the job now, without waiting for the schedule. The item exists only if the job allows a manual start. A job that is off runs too. On success the panel answers "Changes were saved successfully.", otherwise it shows the message of the job. The messages of the jobs are in English. The most frequent:

    | Message | What it means |
    |---|---|
    | `Scheduler is disabled` | The scheduler is off with the parameter `active` (part 4) |
    | `Job is already running` | The job is already running, wait until it ends |
    | `Database backup is disabled in the form of this job` | "Back up the database automatically?" is off in the form of the job |
    | `File scan is disabled in the form of this job` | "Keep statistics of file modifications?" is off in the form of the job |
    | `The daily update check is switched off` | The daily check is off in the section "Updates" |
  * **Unlock** — put a job in the state `Crashed` in order. The panel answers "Scheduler lock cleared." If the job is running, it answers "Running" and changes nothing. The answer "Error: …/storage/logs/scheduler" means that the site could not write the state of the job. Give PHP the write permission for this folder and repeat.
  * **Delete** — only for custom jobs. System jobs cannot be deleted.

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks a row, and the checkbox in the header the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action reaches the server after 10 seconds, and until then the button "Undo" in the notice cancels it. Only custom jobs have a checkbox. There is one action, **Delete**.

> [!WARNING]
> Orange warnings may stand above the table: the automatic backup of the database or the logging of the file scan is off. While they are off, the jobs `dbbackup` and `filescan` do not work. The link in the warning leads to the form of this job, where the option is turned on (part 3).

> [!NOTE]
> The lamp of the home page shows the signal "Scheduler" in yellow when a job that is on is more than an hour late. Next to it stands "late: N", the number of such jobs.

---

## 2. System jobs

System jobs are built into the engine and are on by default. Their key cannot be changed, because the engine finds the handler by it. A system job cannot be deleted, but it can be turned off, and its title, schedule, priority, maximum execution time and permission of a manual start can be changed.

| Job | Key | Schedule | Priority |
|---|---|---|---|
| Newsletter | `newsletter` | every 5 minutes | 1 |
| File scan | `filescan` | 03:00 | 2 |
| Sitemap | `sitemap` | 03:15 | 3 |
| Database backup | `dbbackup` | 03:30 | 4 |
| Cache cleanup | `cachegc` | 03:45 | 5 |
| Node publication | `nodepublish` | every minute | 6 |
| Node sync | `nodesync` | every 5 minutes | 7 |
| Mail delivery | `maildrain` | every 5 minutes | 8 |
| Server monitor sample | `monitor` | every minute | 9 |
| Self-check | `selfcheck` | every hour, at 20 minutes past | 10 |
| Update check | `updatecheck` | once a day, at a time of its own for each site | 11 |

* **Newsletter** — runs the mailing campaigns: it turns the audience into letters in portions and watches the trial batch and the share of failures. `maildrain` delivers the letters themselves.
* **File scan** — the integrity and security check of files. It works only if the logging is on in its form. The list of exceptions and the letter about changes are there too (part 3). The check always skips the folders `storage` and `node_modules`.
* **Sitemap** — builds the sitemap `public/sitemap.xml`. If there are more than 50000 addresses, the files `sitemap-N.xml` are built, and `sitemap.xml` as their index. It works only if the automatic generation and update of the sitemap file is on in the section *"Sitemap"* (it is on as shipped). The map is built no more often than the interval between updates set there in hours. A skipped run leaves `Waiting` in the list. A manual run from the panel always builds the map. If no module and no content type is chosen for the map, the job answers `Disabled` and does not touch the ready map. Only what is open to a guest gets into the map. Closed sections and topics of the forum and Node entries a guest cannot see are not included. After each map it builds, the job writes into `public/robots.txt` the line `Sitemap:` with the full address of the map.
* **Database backup** — the backup of the database. It works only if the automatic copying is on in its form (part 3). Details, settings and restoring are in part 6.
* **Cache cleanup** — deletes from `storage/cache` the parsed content and the compiled templates, but only files that were not rewritten for more than a day. Fresh entries stay. Along the way the job deletes the records of logins older than 90 days. With the cleanup off the folder grows without a limit. The button "Clear" of the window "Cache" in the section *"Preferences" → "Optimization"* is a different operation. It deletes everything regardless of age.
* **Node publication** — completes the delayed publications of Node: when the publication date of an entry has come, it gives the author the points for the publication. Visitors see the entry by its date by themselves, without this job. The job is responsible only for the points, and the points are not given twice on a repeat. One run handles no more publications than the field **Items per run** says (50 by default, 500 at most). The rest wait for the next run.
* **Node sync** — checks the external sources of Node whose check is due. One run turns to no more than **Items per run** sources (10 by default, 50 at most).
* **Mail delivery** — drains the common mail queue and hands the letters to the transport. The site **does not send letters during a request**. Any letter goes into the queue first, be it a registration, a password recovery, a notice or a mailing. In the same run the job reads the bounce mailbox if its POP3 server is set in the mail settings.
* **Self-check** — checks that only the folder `public/` is reachable from the web. In the project root and in the folders `storage/`, `config/`, `uploads/` and `admin/info/` lies a control file `check.txt` with random content. The job requests each one at the address of the site and compares the answer with the file. The response code does not matter, only the content decides. The result for each place is "closed", "open", or "unknown" if the site did not answer. With "open" or "unknown" the job ends with a failure, and the home page of the panel and the section *"Security"* show a warning with the addresses. If the last result is older than a day (for example, the scheduler stopped), it counts as missing, and the panel warns that there is no fresh result. The job creates a missing control file anew.
* **Update check** — once a day asks slaed.net about a new version. What exactly is sent and how to turn the check off is in the help of the section *"Updates"*. The minute of the day is set by the installation ID, so each site has a minute of its own, and the sites of one hosting do not come to the update server at once. The installer writes the minute into the schedule itself. A site copied to another address gets a new ID and a new minute. If the daily check is off in the settings of the section, the job answers "Disabled", and the button **Find updates** on the page of the section still works.
* **Server monitor sample** — takes the readings of the server once a minute, so the history goes on without an open panel. It is the same snapshot the cockpit of the home page, "Monitoring" and the module "Presentation" read. If a poll of the panel took the readings before the interval "Live blocks of the panel" passed, the job takes its snapshot. If the snapshot lags behind this interval by more than a minute, the job ends with an error, because the readings do not update. While there are no snapshots, the "Presentation" shows only what is available to a public page, without the number of cores and the uptime of the server.

A module can add its own system jobs to the list. While the module is off, such a job answers `Disabled`.

> [!IMPORTANT]
> If `maildrain` is off or does not run, **all outgoing mail of the site stops** and piles up in the queue. The state of the queue shows in the section *"Mail" → the tab "Queue"*. The transport, the rate and the retries are set there too, on the tab *"Transport"*.

> [!IMPORTANT]
> While the installed code is newer than the last mark of the database steps, the site is closed and **the scheduler is silent**. The pseudo-cron and a call from Cron get the answer 503, and no job starts. The scheduler comes alive by itself as soon as the database steps are applied in the light mode of the panel. Details are in the help of the section *"Updates"*.

> [!IMPORTANT]
> In the same way the scheduler **is silent all the time an update is installed** from the panel and during any rollback of it, while the file `storage/update/client/apply.lock` lies in place. The pseudo-cron and Cron get 503, the panel itself is closed for this time too, and a run started around the entry points refuses by itself. As soon as the installation or the rollback ends and the file is removed, the scheduler works as usual.

> [!NOTE]
> The heavy night jobs are spread in time on purpose, so that they run one after another, not at the same time.

---

## 3. Adding and editing

The tab **Add** creates a custom job. The item **Edit** in the menu opens the same form for an existing one.

* **Job key** — a unique name of lowercase Latin letters, such as `mycustomtask`, up to 32 characters. For an existing job the field is locked.
* **Title** — the name of the job in the table, up to 100 characters.
* **Type** — `Custom` or `System`. It is shown but not chosen. A new job is always custom.
* **Target URL** — *only for custom jobs.* An address of up to 255 characters, which the scheduler requests with the method GET, waiting up to 15 seconds. A relative address counts from the home address of the site. An answer with the code 400 and above, as well as no answer, counts as an error. The request goes with the agent `SLAED/<version> (Scheduler)`, and a SLAED site does not count it.
* **System** — *only for system jobs.* The handler in the engine. It cannot be changed.
* **Schedule** — the Cron format: `minute hour day month weekday`.
  * `0 2 * * *` — every day at 02:00;
  * `*/5 * * * *` — every 5 minutes;
  * `0 3 * * 1` — on Mondays at 03:00.

  The field takes a number, `*`, a list with commas (`1,15`), a range (`1-5`) and a step (`*/5`). Names of months and weekdays are not taken. A weekday is written as a number from 0 to 7, and Sunday is both 0 and 7. If both a day of the month and a weekday are set, the job runs on any of them. The form of a new job holds `*/5 * * * *`.
* **Items per run** — *only for `nodepublish` and `nodesync`.* How many entries the job handles in one run. The form does not save a value outside the allowed range.
* **Back up the database automatically?** and **Backup age limit, in days** — *only for `dbbackup`.* The first allows the job to work. The second sets from what age the last backup lights the yellow signal "Backup" in the lamp of the home page (7 by default). The signal is yellow also with the copying off, and red when there is no backup at all. While a job that is on has never run, the signal says "awaits its first run" in place of red.
* **Keep statistics of file modifications?**, **Exclude list for file structure scan** and **Report file modifications by E-Mail?** — *only for `filescan`.* The first allows the job to work. The list holds one relative path per line. Give folders (such as `.git/` or `vendor/`), so that the check does not spend time on tens of thousands of dependency files. The form itself adds `/` at the end of each path and drops a line with `..`. These values are kept in `config/security.php`.
* **Priority** — the order among the jobs ready to run at the same time. The smaller the number, the earlier. Each job has a priority **of its own**, so the form does not save a job with a number already taken. The form of a new job holds 100.
* **Max execution time, sec.** — for most jobs this is a guide, not a limit: the scheduler does not break off a running job, because PHP cannot stop another process. A job past the guide goes on running and does not let itself start again. During this time the hint at the name shows the time since the start. For the two mail jobs the value works:
  * for `maildrain` it is the claim window. A letter claimed by a run that did not end within this time returns to the queue for the next run. When run from the command line, it is also the time limit of one run.
  * for `newsletter` run from the command line, it is the time limit of one run.

  For a new job the field is filled with the value `lock_timeout` from `config/scheduler.php`.
* **Enable?** — turn the job off without deleting it.
* **Allow manual start** — whether to show the item **Run** in the menu.

Other settings inside a job are not shown in the form. For example, which tables to copy and how many backups to keep is set only in the file (part 6).

A form that cannot save a job stays open with everything entered and names the cause on top:

| Message | What to fix |
|---|---|
| **"The job key takes lowercase Latin letters only."** | the key holds a digit, a capital letter, a space or another sign |
| **"A job with the key … already exists"** | the tab "Add" got the key of an existing job. It can be changed only through **Edit** in the list |
| **"The title/name field is left empty!"** | an empty title |
| **"The target URL of the job is empty or not an address."** | a custom job has no address, the address holds a space, or an absolute address has no host. A relative address starts with `/` |
| **"The schedule is not in cron format…"** | the schedule does not have five fields, or a value is out of range |
| **"Items per run: from 1 to …"** | the limit of `nodepublish` or `nodesync` is out of range |
| **"Priority … is already taken by the job …"** | the priority number belongs to another job |

After saving, the panel opens the form of this job again and answers "Changes were saved successfully." If the settings file could not be written, it answers "An error occurred while writing the file!". Then check the permissions of `config/scheduler.php`, and for the jobs `dbbackup` and `filescan` also of `config/security.php`. The answer "A configuration operation was interrupted. New configuration saves are refused until it is restored." means that the former writing of the settings broke off. Until it is restored, the form does not save.

A deleted custom job leaves together with the file of its state in `storage/logs/scheduler/`: a job added later under the same key starts without someone else's history of runs.

---

## 4. How the scheduler starts

**In one call the scheduler runs all jobs whose time has come**, one by one, in the order of priority, and each no more than once. A new job does not start if the call has already used up its time budget. The budget is 60 % of the PHP `max_execution_time`, but no less than 10 seconds. Without a limit it is 120 seconds. The next call runs the remaining jobs. A job that another process runs at this moment is skipped, and the call goes on down the list.

A manual run from the panel and a call with the parameter `job` run only the one given job.

### Real Cron

The receiving point is `index.php?go=3&op=scheduler`. It takes **only POST**, and the key goes in the body of the request: a key in the address would get into the browser history, the server logs and the header `Referer`.

The setup order:

1. Open the file `config/scheduler.php` over FTP or in the file manager of the hosting. Enter a long random string of Latin letters and digits into the parameter `token`. This is the key, show it to nobody.
2. Delete the file `config/local.php` or save any settings in the panel. Otherwise the site works with the former values, and Cron gets the answer `denied`.
3. Add the call to the Cron of the hosting. The command:

```bash
curl -sS -X POST https://example.com/index.php?go=3\&op=scheduler \
     -d "trigger=cron" \
     -d "token=YOUR_KEY"
```

A line for crontab, every minute:

```
* * * * * curl -sS -X POST "https://example.com/index.php?go=3&op=scheduler" -d "trigger=cron" -d "token=YOUR_KEY" >/dev/null 2>&1
```

The parameter `trigger` takes two values: `cron` (an external call with a static key) and `pseudo` (a call from a page of the site with a session key). Any other value, a missing or empty key and a request with the method GET are refused before any work. The parameter `job=job_key` runs only this job, and only if its time has come.

The receiving point answers in the JSON format. The field `status` says how the call ended:

| `status` | What happened |
|---|---|
| `denied` | the request was refused, because it is not POST, the `trigger` is unknown, or the key is empty or wrong |
| `disabled` | the scheduler is off with the parameter `active` |
| `idle` | there are no jobs ready to run |
| `done` | the jobs ran, and the field `jobs` lists each with its result |

A call with the parameter `job` answers with the result of one job: `success`, `failed`, `disabled`, `idle`, or `locked` if another process already runs this job. While an update is being installed, the job does not start, and its result is `paused`.

A call of Cron reaches neither the statistics nor "Observation", because the receiving point answers before the site counts a visit. The hint of a job shows its work, with the last run and the trigger `cron`.

> [!IMPORTANT]
> A call by a link (GET) with the key in the address does not work: the key must come with the method POST. The crontab must hold the line exactly in the form given.

### Pseudo-cron

If the pseudo-cron is on, a public page of the site sends, after loading, a background POST request from the browser of the visitor to the same receiving point with a session key. Such a request is sent no more often than once in `trigger_cooldown` seconds and only when there is a job ready to run. Pages of the control panel do not start the pseudo-cron.

The pseudo-cron turns itself off while a real Cron works. If a call with `trigger=cron` ran a job no more than `cron_timeout` seconds ago, the pages send nothing. If Cron stops coming, after `cron_timeout` seconds visits start the jobs again. A manual run from the panel and a run by a visit do not affect this countdown.

> [!NOTE]
> The pseudo-cron depends on visitors: no visits, no runs, and the night jobs run at the first visit after their time.

### Common parameters

They are set in the file `config/scheduler.php`, at the top level of the section `scheduler`:

| Parameter | Default | Meaning |
|---|---|---|
| `active` | `1` | `0` turns the scheduler off entirely: neither Cron, nor the pseudo-cron, nor a manual run will do anything |
| `pseudo` | `1` | `1` allows the pseudo-cron, `0` leaves only Cron and manual runs |
| `token` | empty | the key for a call from Cron. While it is empty, calls with `trigger=cron` are refused |
| `cron_timeout` | `600` | how many seconds after the last call from Cron the pseudo-cron stays silent. No less than 60 |
| `trigger_cooldown` | `60` | the pages of the site start the pseudo-cron no more often than once in this many seconds. No less than 15 |
| `lock_timeout` | `1800` | the value of the field **Max execution time** for a new job |

The site reads these settings from the compiled file `config/local.php`. After a hand edit of `config/scheduler.php`, delete `config/local.php` or save any settings in the panel, otherwise the scheduler keeps the former values.

---

## 5. Server requirement for backups

The database dumps lie in `storage/backup`. The folder lies at the project level, outside the document root `public/`, so the web server does not give it out with any of its settings.

> [!WARNING]
> The document root of the server must point to `public/`. If the hosting does not let you change it and the whole project serves as the root, the `.htaccess` of the project level sends requests into `public/`. This works only on Apache and LiteSpeed with `mod_rewrite`. Without the module the same file refuses everything.

---

## 6. Database backup

The job `dbbackup` exports **the chosen tables** of the database into one checked file. The wording is on purpose: it is not a copy of the whole database. Views, triggers, events and stored procedures are not saved, so exactly the declared set of tables is restored and nothing beyond it.

### What happens in one run

1. The settings, the availability of the archiver, the folder `storage/backup` and the permissions of the database user are checked. Everything that can fail is checked **before** the first byte of output appears.
2. The data are read in one consistent transaction, so the dump shows the database at one moment in time, not "as it was read".
3. The file is written into a temporary subfolder, flushed to the disk, and its checksum is counted.
4. The archive is unpacked back and compared with the original sum: so what is checked is not "the archive was created", but "the archive unpacks into the same thing".
5. The ready file is published into `storage/backup` so that an existing file is **never** replaced.
6. The retention term applies, and the temporary subfolder is deleted.

If a failure happens before the publication, no file appears at all, and the job reports an error. If a failure happens after the publication (for example, an old archive could not be deleted), the ready backup stays in place, and the cause goes into the message of the job. A checked backup is not thrown away because of a failed cleanup.

### File name

```
<database>_<YYYY-MM-DD_HH-MM-SS>_<8 characters>.sql.zip
```

The random 8 characters protect from guessing the name, but they are no guarantee: the way of publication itself gives the guarantee. The extension `.sql` is always present, and `.zip`, `.gz` or `.bz2` is added on top if compression is on.

### Job settings

The backup parameters are set only in the file `config/scheduler.php`, in the section `jobs → dbbackup → settings`. As with the common parameters, after a hand edit delete `config/local.php` or save any settings in the panel.

| Parameter | Default | Meaning |
|---|---|---|
| `include` | `*` | which tables to include. Patterns with commas, `*` is any sequence, `?` one character |
| `exclude` | `ipb_*` | which to exclude. An exclusion is always stronger than an inclusion |
| `schemaonly` | `MRG_MyISAM,MERGE,HEAP,MEMORY` | engines for which only the structure is saved, without rows |
| `compress` | `auto` | `auto`, `zip`, `gz`, `bz2` or `none`. The value `auto` takes the first one present on the server, in the order `zip`, `gz`, `bz2`. Without them the file stays uncompressed |
| `keep` | `0` | how many latest backups to keep. `0` keeps all |
| `allow_incomplete` | `0` | whether to allow an incomplete backup (see below) |

> [!IMPORTANT]
> By default `keep = 0`, that is backups are **never deleted**, and the folder grows every night. Set, for example, `7`, so that only the seven latest stay. The retention term counts all backups in the folder, whatever scheme the file is named by.

The patterns are matched against the full name of a table. A pattern may hold Latin letters, digits and the signs `_`, `$`, `-`, `*`, `?`. The sign `^` at the start of a pattern (`^ipb_*`) is not allowed and is refused with a clear message: to exclude tables, use `exclude`.

### When the job refuses to work on purpose

A backup that quietly lost part of the database is worse than no backup, so the job stops instead of "doing what it can":

* A view got under the patterns, a chosen table has a trigger, or the database has an event, a procedure or a function: this job does not save them. Such a backup can be allowed with the parameter `allow_incomplete = 1`. Then the run ends successfully, but the result is marked as incomplete, and the skipped objects are listed by name.
* A foreign key points to a table outside the chosen set: such a backup cannot be restored into a working database.
* A table uses an engine for which a consistent snapshot is impossible, that is any engine but InnoDB, and this engine is not listed in `schemaonly`.
* No table got under the patterns `include` and `exclude`.
* The job settings hold an unknown parameter or a value that is not allowed.
* The folder `storage/backup` cannot be created, cannot be written to, or its file system does not support hard links.
* The database user lacks the permissions to **prove** that objects are absent (see below).
* The schema of the tables changed right during the export.
* A compression was asked for that the server does not have.

### Permissions of the database user

An empty list of triggers from the server means two different things: "there are no triggers" and "this user cannot see them". They cannot be told apart by the list itself, so the job checks the permissions first and refuses to work if it could not see the objects.

| What must be seen | Any one of these is enough |
|---|---|
| tables, columns, indexes, views | `SELECT` on the whole server or on the database |
| triggers | `TRIGGER` on the whole server or on the database |
| events | `EVENT` on the whole server or on the database |
| procedures and functions | `SELECT` on the whole server; or `SHOW_ROUTINE` (MySQL 8.0.20+); or `CREATE ROUTINE`, `ALTER ROUTINE` or `EXECUTE` |

Note: one `SELECT` on the database is **not enough** for triggers, events and procedures, because the server silently returns an empty list. MySQL 8.0 and newer and MariaDB 10.4 and newer are supported. On older versions the job reports it and does not guess.

If the permissions are granted through a role, the role must be active in the session of the connection: the permissions of an inactive role do not count.

### How to restore a backup

Unpack the archive and apply the file with an ordinary client:

```bash
unzip slaed_2026-08-03_13-41-10_a4312a12.sql.zip
mysql -u USER -p DATABASE_NAME < dump.sql
```

It is better to restore into an **empty** database: the file holds `DROP TABLE` before each table and overwrites tables of the same name. The dump itself turns the foreign key check off for the time of loading and returns the session settings to their original state, so the order of the tables does not matter.

> [!TIP]
> A backup counts as usable only when it has been restored at least once. A successful run of the job confirms the integrity of the file and the match of the checksums, but it does not check a restore on your server. Do it once by hand into a separate database.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value.

| Field | From | To |
| --- | --- | --- |
| Priority | 1 | 999 |
| Max execution time, sec. | 60 | 86400 |
| Backup age limit, in days | 1 | 3650 |
