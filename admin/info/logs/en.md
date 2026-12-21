# Logs

The section **Logs** shows what happened in the system. It shows the log files from `storage/logs/`, all sign-in attempts and which logs are kept. Only an administrator with full access opens this section.

---

## 1. Home (log files)

Each row of the table is one log file. Log archives are not in the table.

* **Title** — the name of the log. The icon `(i)` before it opens a hint with the path to the file.
* **Size** — the size of the file with a bar. The bar shows the share of the file limit from the settings of the section.
* **Date** — the time of the last write to the file.
* **Options** — the button with three dots opens the actions:
  * **Show** — opens the log (see "Viewing a log").
  * **Download** — gets the whole file. Today's date stands at the start of the file name.
  * **Deleting an object** — erases the file. The row disappears at once, and the action reaches the server after 10 seconds. Until then the button "Undo" in the notice cancels it.

The system creates a deleted log anew with the first new entry. After the deletion the panel answers "The object was deleted successfully." The answer "Error" means that at least one file could not be deleted. It is already gone, or the server has no right to write to `storage/logs/`.

**Marked rows.** The checkbox at the end of a row, or the key X on the row under the cursor (J and K move the cursor), marks a row. The checkbox in the header marks the whole page. Below the table stand "Selected: N", the choice of an action and "OK". The action reaches the server after 10 seconds, and until then the button "Undo" in the notice cancels it. There is one action, **Delete**, and it erases the marked log files.

The logs lie in `storage/logs/`, and the file name tells what is inside: `error_*.log` holds what the system failed to do, the others what happened.

| Log | File | What it holds |
|---|---|---|
| Runtime error log, Static error log and SQL error log | `error_php.log`, `error_site.log`, `error_sql.log` | program failures with the context of the request |
| File error log | `error_file.log` | file operations that failed: no decoder, a file was not deleted |
| File operations log | `file.log` | file events below the error level, such as an outside address refused by the upload policy |
| Attack log, Forbidden actions log | `hack.log`, `warn.log` | stopped requests and suspicious values that passed: the line names the field, not its value |
| Incoming requests log | `request.log` | every request, while writing it is on in the settings of the section |
| Action log | `admin.log` | every change in the panel and the sign-ins of administrators |
| User login log | `user.log` | sign-ins to the site |
| OAuth log | `oauth.log` | events of signing in through Google and Microsoft: the start, errors of the service, linking and unlinking, a new account |
| Database changes log | `database.log` | the runs of the section "Database": the start and the result of each block |
| Modified files log | `filescan.log` | changes of the files of the site found by the scheduler job `filescan` |
| File structure | `filescan_tree.log` | a snapshot of the files of the site that the next check compares against |

Each entry goes into one file only. A full log moves into an archive beside itself, `<name>_<date>.log.zip` (or `.gz`, `.bz2`, and `.log.bak` without an archiver). "File structure" is rewritten whole at each check.

> [!NOTE]
> The logs of errors, attacks, forbidden actions and file operations keep the context of the request: the address and the GET and POST fields. The values of the fields whose name contains `pass`, `pwd`, `secret`, `token`, `key` or `code` are replaced with the mark `[masked]`. The query string in the address and in the referrer is treated the same way. The names of the fields stay, so an incident can be studied from the log, and a password or a one-time code never gets into it. The incoming requests log (`request.log`) is written the same way. Only the names remain of cookies and the session in it. The logs of actions, sign-ins, OAuth, the database and modified files keep only the IP address, the method, the URL, the referrer and the browser of the request, without form fields. So neither the text of a block or a letter nor a database dump gets into them. A password typed at sign-in is never written.

### Viewing a log

"Show" opens the log as a table, newest entries first, split into pages. The name of the log stands above the table. The columns of an ordinary log are "Date", "Level", "Message" and "IP address". A long message is cut, and the icon in the cell opens it whole. The filters:

* **Level** — the entries of the chosen level and higher. For example, "≥ warning" shows warning, error and critical. The levels from low to high are debug, info, notice, warning, error, critical. The file error log offers only error and critical.
* **IP address** — the entries of one address. The filter does not apply a mistyped address.
* **Date from** and **Date to** — the days of the period, both included.

If no entry fits the filter, the table answers "Nothing found". A line in another format does not get into the table. Log archives are not read. "File structure" opens as text. So does a `.log` file that is not in the table above. It stands in the list under its own name.

The action log shows the time, the level, the administrator, the module, the action, the object, the IP and the result. The administrator is named by name and account number. The action is one of the words "Add", "Save", "Delete", "Status", "Order", and a sign-in is "Login". The other actions stand under the service name of the operation. The result stands last as an icon, and a hint shows the word. A green tick means done. A clock means unfinished. A red cross means refused. A grey crossed circle means the entry has no result. The action log adds filters of its own to the common ones:

* **Type** — "Actions", "Logins" or "All". The actions open by default, and the sign-ins of administrators on request.
* **Module** — the changes of one section of the panel.
* **Status** — "Done", "Refused" (the handler returned an error) or "Unfinished" (the form was shown again, and there was no answer). For sign-ins it is their result.

All sections of the panel keep the log, the sections of modules installed later too. The object is the number of the entry, and for a mass action the first number and the count of the others. The title and the old values are not kept. Changes outside the panel (a quick edit on the site, the API connector, scheduler jobs, installation and updates) do not get here.

There is one log for the whole panel. The filter **Module** picks the actions of one section. Only an administrator with full access sees the logs.

---

## 2. Logins

All attempts to sign in to the site and to the panel, with a password and through an outside service, are kept in a database table, not only in a file. The tab shows them as a table, newest first. The columns are "Date", "Account", "Role", "Type", "IP address", "Browser" and "Status". The filters:

* **Account No.** — the number of the account.
* **Role** — "Administrator" for sign-ins to the panel or "User" for sign-ins to the site.
* **Status** — the result of the attempt, one of the three below.
* **Type** — the way of signing in: "Password" or "External service".
* **Date from** and **Date to** — the days of the period, both included.

The results of an attempt:

* **Signed in**;
* **Wrong name or password**;
* **Stopped by the protection** — the captcha with the attempt limit or an outdated form refused before the password was checked.

In the table the result stands last as an icon. A green tick means signed in. A red cross means a wrong name or password, or stopped by the protection. A hint shows the word. The column **Role** tells whether it is an administrator or a user. The column **Browser** names the browser and the system, and a hint opens the full browser string. If no entry fits the filter, the table answers "Nothing found".

An attempt with a name that does not exist is written without an account and shows only here. A user sees their own sign-ins in the profile, in the part "Login journal". The table is always kept, whatever the switches of the logs say. The daily scheduler job `cachegc` deletes entries older than 90 days. The number of failed sign-ins to the panel on the monitor comes from here too.

---

## 3. Preferences

The settings are kept in `config/security.php`.

* **Maximum size of statistics files, in bytes** — the limit after which a log moves into an archive, and the full bar in the table on the tab "Home".
* **Enable error log?** — PHP errors in `error_php.log`, errors of database queries in `error_sql.log` and error answers of the site in `error_site.log`. Failures of separate subsystems, such as the sitemap or content types, go to `error_site.log` even while the switch is off.
* **Keep statistics of attacks?** — the attack log `hack.log`.
* **Keep statistics of forbidden actions?** — the log `warn.log`.
* **Keep statistics of all incoming information?** — the incoming requests log `request.log`. It grows fast, so turn it on for the time of an investigation.
* **Keep the log of administrator actions and logins?** — the action log `admin.log`.
* **Keep statistics of user logins?** — the log `user.log`.

The logs of file errors, file operations, OAuth and database changes are always kept and have no switch.

The button "Save" writes the settings, and the panel answers "Changes were saved successfully." If the form is out of date, the panel answers "Security token mismatch!" Open the tab again and repeat. If the file of settings could not be written, the panel answers "An error occurred while writing the file!" Check the permissions of `config/security.php`. A line above the form warns about wrong permissions of this file too. The answer "A configuration operation was interrupted. New configuration saves are refused until it is restored." means that the interrupted write must be restored. Open the section "Preferences" and follow the link "Restore configuration" in the same warning.

What is not here: letters about attacks are set in the section "Security", and the modified files log in the form of the job `filescan` of the section "Scheduler". The table of the login journal cannot be turned off.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value, 1048576 bytes (1 MB).

| Field | From | To |
| --- | --- | --- |
| Maximum size of statistics files, in bytes | 1024 | 1073741824 |
