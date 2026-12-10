# The module "Monitoring"

> [!NOTE]
> Only an administrator with full access opens this section. Look into it regularly, and a fault shows before it becomes a failure.

## Description
The section **Monitoring** shows the state of the server on one page. Here are the processor, memory, disk and network, the settings of the web server, PHP and the database, and security events.

The page shows whether the server is healthy, whether it has enough memory and network, and whether the logs hold suspicious events.

---

## Main parts

The module has two working tabs: **Home** and **Help**.

### The tab "Home"
The page is built of windows on a common ground. The cockpit and the window "Traffic and load" update by themselves, and the other windows show the data at the moment the page opened. A row whose value the server did not report shows "No info".

#### 1. The cockpit "Server state"
- **Four rings** — the processor load, the used memory, the used disk space and the OPcache hits. Under the pointer and in focus a ring opens the details: cores and frequency, used and free, the memory and the number of OPcache scripts. The color of a ring is the same as on the home page of the panel. If a check of the lamp fired, the ring takes its color.
- **The lamp with a pulse** — in the center of the cockpit. The number is the pages of the site and the panel per minute, counted by the statistics of the last hour. When the statistics are off or there are no records today yet, a dash stands in place of the number. The rate of the heartbeat and the line of the cardiograph show not the traffic but the state: the worse the checks and the higher the processor load, the faster the beat.
- **What the lamp shows.** Green: all checks passed. Blue: a lull. The checks passed, but there were fewer than 20 pages in the hour. If there were no pages in the hour at all, the line goes flat and the heart grey. Yellow: something needs attention, and the line shows a skipped beat. Red with a pulsing frame: a failure. The tone decides first, so a yellow or red lamp beats even at zero pages. Under the line stands the word of the state: "Stable state", "Lull", "Needs attention" or "Failure".
- **The panel of the lamp** — under the pointer, in focus and on a press it shows the checks that fired, red ones first, with the fact at the right. The heading "Awaiting attention" stands above them. When everything is fine, the panel holds one line, "All 13 checks passed".
- **A line of figures** under the rings — the uptime of the server, the averages of the current hour and the number of visitors online. The averages are the generation time, the number of SQL queries and the peak PHP memory of one page. At the start of an hour, while there are no pages yet, the averages are taken from the previous hour. When the statistics are off or there are no pages, a dash stands in place of the averages.
- **The live chip** — the cockpit and the traffic window poll the server with the interval "Live blocks of the panel" from "Preferences" (10 seconds by default) while the tab is open on the screen. Each has its own chip. Under the pointer and in focus it shows the interval and the age of the server snapshot. The button "Pause" stops the update of this part of the page, and "Resume" starts it again. When both parts are paused, the requests stop. If the snapshot is older than three intervals, the lamp dims and freezes. This means the server does not give a fresh snapshot.

The checks of the lamp and their thresholds:

| Check | Yellow | Red |
| --- | --- | --- |
| Processor | from 75% | from 90% |
| Memory | from 75% | from 90% |
| Disk | from 80% | from 95% |
| OPcache | fewer than 80% hits, or off | — |
| Database connections | from 75% of the limit `max_connections` | from 90% |
| InnoDB buffer | smaller than the database | — |
| PHP memory | a peak from 75% of `memory_limit` | from 90% |
| Page generation | the average of the hour longer than 0.5 s | longer than 2 s |
| PHP version | the support of the branch has ended | — |
| Database and web server | the support of the database branch has ended | — |
| HTTPS / HTTP/2 | the address of the site is not on `https://`, or the request did not come over HTTP/2 | — |
| PHP extensions | a recommended one is missing | a required one is missing |
| Uptime | the server restarted less than an hour ago | — |

The support terms are kept in the system itself and update with each release. A branch that is not in the table counts as neutral, not as outdated. The web server is shown with its version but without a rating: distributions close vulnerabilities without changing the version number. If there is nothing to check a reading with (such as when the database did not answer), the check counts as passed. Behind a load balancer that ends HTTP/2 itself, the server sees HTTP/1.1, and the protocol check warns about it.

#### 2. Traffic and load
Four tiles (outgoing and incoming traffic, CPU and RAM): the value now, the peak and the average over the window of the chart. Below is a live chart of the same series. CPU and RAM go on a scale of percent, and the network on its own: the largest value in the window sets the height of its lines.

The chart keeps 30 points, each with the time of its snapshot, so the caption of the window and the axis are counted by time, not by the number of the point. While the page is open, the points come with the interval of the panel (10 seconds by default), and without viewers once a minute, so the window covers 5 to 30 minutes, and more after idle time. With a new point the lines move left smoothly. Under the pointer there are a dashed guide line, the points of all series and a panel with their values.

#### 3. Server and PHP, software, OPcache
The uptime of the server, the OS, the web server, HTTPS, the protocol, the name, the address, the port and the root of the site. Next to them a scale of the OPcache memory and the PHP settings: SAPI, the Zend engine, the charset, the time zone, GD, compression. The side windows hold the versions of SLAED CMS, PHP, the database and the web server, the state of OPcache, the number of scripts in the cache and the share of hits.

#### 4. Database and request
A scale shows what share of the InnoDB buffer the database takes. It is yellow when the database is larger than the buffer, and it is missing when the database server did not report the size of the buffer. Below are the server, the charset, the time zone, the packet size, the number of connections and their limit, the database size, the number of tables, the database name, the user and the SQL mode. The second half of the window is a scale of the peak memory of this request and its details. These are the IP address of the administrator, the address, the query string, the generation time, the number of database queries and their time, the browser language, the cookies and the browser.

> [!NOTE]
> Cookies are shown only by their number and names. The values, the session ID included, are not put on the screen.

#### 5. Security and storage
- **Security** — everything for the last 24 hours, as the header of the window says. These are the failed logins to the panel, the latest event of the logs (time, level and message, without the raw log line), database errors and the number of entries in the error logs. When there are neither events nor database errors in 24 hours, these rows hold "No". Answers of the site with a code below 500 (404, 403 and others) do not count here. They are misses of visitors and bots, not failures. They show in the section "Logs", in `error_site.log`.
- **Storage** — the size of the folders of uploads, backups, logs and cache, and the date of the last backup in the header of the window. The size of the uploads is counted anew once an hour together with the server snapshot: walking a large tree of files takes too long for every opening of the page.

> [!IMPORTANT]
> Watch the size of the folders of logs and cache. If they grow fast, clear the cache in the section "Preferences" and delete extra logs in the section "Logs", so as not to use up the hosting quota.

#### 6. Disk, limits, site
- **Disk** — the scale "Used and reserved", the free space, the read and write speed (where the system reports it) and the state. The state shows "Normal", or "Low on space" if less than 10% is free. The partition that holds the site is measured. Free is the space available to the site. Linux file systems keep part of a partition (usually 5%) in reserve for root, and PHP does not tell this reserve from used space. So the share here and in the ring "Disk" is larger than "Used" of the command `df`, by about the size of the reserve.
- **Limits** — the memory limit, the script memory, the execution time, the sizes of POST and of a file, the permission to upload, the number of files and input fields at once.
- **Site** — the scale shows the file size as a share of the POST limit. A full scale is no alarm here: a file may simply take the whole request. It turns yellow when the file limit is larger than the POST limit, because the server will not take a large file anyway. Below are the state of the site, the statistics, the cache and the number of content entries. "Newsletter" is on when its job is on in the "Scheduler".

#### 7. PHP extensions
The extensions are shown by their weight for SLAED. Each required and recommended one has a frame of the color of its state and a sign, and the caption of the group says how many are present. Under the group stands what is lost without a missing extension. Below go the groups "Other loaded" and "Off". The second holds the extensions that lie in the folder of PHP modules but are not loaded. If this folder cannot be read, the line "The extension directory was not read" with the values of `extension_dir` and `open_basedir` stands in place of the list. APCu is not among the recommended ones: SLAED does not call it.

| Group | Extensions |
| --- | --- |
| Required by SLAED | ctype, curl, filter, gd, json, mbstring, PDO, pdo_mysql, session |
| Recommended | dom, fileinfo, intl, OPcache, openssl, Phar, sodium, zip, zlib |

---

### The tab "Help"
This tab shows this text. When the option "Activate the editor of the Department of information?" is on in "Preferences", an editor with Markdown markup opens under the text. It is the editor chosen in the profile of the administrator. The button "Save" replaces the whole text of the help, and an empty text is not saved. So the tab serves as an internal message board and notepad for the team of administrators.

Its purpose is keeping important technical information. You can put here:
- Instructions, maintenance rules and cheat sheets (such as the paths to important log files of the hosting).
- Service notes about the work of the server or the latest changes of the system configuration.
- Current contacts of the support of the hosting, the billing or other specialists.

> [!WARNING]
> Everything saved on the tab "Help" is seen by **all** administrators with full access. Only they open the section. Keep passwords and other access data here at your own risk.

---

## The cockpit on the home page of the panel

Above the module cards on the home page of the panel stands the cockpit "System state", a summary of the system itself. Its rings and line of figures are the same as on the page "Monitoring", but the lamp is different. It shows sixteen checks of SLAED (folders, logs, backup, mail queue, updates), not the signals of the server. Only an administrator with full access sees it, as with the module itself.

- **Four rings** — a share of the limit: the processor load, the used memory, the used disk space and the OPcache hits. The color of a ring goes by thresholds: green up to 50%, blue up to 75%, yellow up to 95%, red above (for OPcache the other way round, because a small share of hits is the alarm). Under the pointer and in focus a ring opens the details: cores and frequency, used and free, the memory and the number of OPcache scripts. Each row leads to "Monitoring".
- **The lamp in the center** — the summary signal: a glass disc with a comet running around it in the color of the worst check. Inside are the sign of SLAED with the number of passed checks out of sixteen, a strip of sixteen bars (a check that fired stands as a tall bar of its color) and a caption. Green: a stable state. Yellow with a spreading ring and a fast comet: something needs attention. Red with a pulsing frame of the cockpit: a failure. Blue with a slow comet and lying bars: a lull, that is all checks passed, but fewer than 20 views came to the site in the last hour. The status line above the rings has the same color, with the number of checks that fired next to it.
- **The panel of the lamp** — under the pointer, in focus and on a press the lamp shows only the checks that fired, red ones first, with the fact at the right and a link to the section where it is fixed. Each of the four error checks opens its own log in the section "Logs": `error_php.log`, `error_site.log`, `error_file.log` and `error_sql.log`. When everything is fine, the panel holds one line, "All 16 checks passed".
- **A line of figures** under the rings — values without a limit: the average generation time, the average number of SQL queries and the average peak PHP memory of one page of the site and the panel in the current hour, and the number of visitors online. At the start of an hour, while there are no pages yet, the averages come from the previous hour. In the first hour of a day there is no previous one, and a dash stands until the first page. The figures come from the statistics of the site, which record the load of each page by hour, and the section "Statistics" shows the same history by day and hour. The polling of the cockpit and the monitor does not count. When the statistics are off or there was no page in the hour, a dash stands in place of the averages.
- **The live chip** at the right of the status line — the cockpit updates by itself with the interval "Live blocks of the panel" (10 seconds by default) while the tab is open on the screen. Under the pointer the chip shows the interval and the age of the server snapshot the rings are drawn by. If the age grows past the interval, the snapshot does not update. The button "Pause" stops the update, and "Resume" asks for fresh data at once.

The checks of the lamp and their thresholds. A check whose scheduler job has never run yet (a backup or a self-check on a site just installed) is marked with a blue bar with the fact "awaits its first run": it does not count as a failure and does not enter the number of checks that fired. If the job never runs, the check "Scheduler" fires an hour after its due time.

| Check | Yellow | Red |
| --- | --- | --- |
| Directory protection | there was no self-check for more than a day, or the answer is unclear | a service folder is open from the web |
| Setup file | `setup.php` lies in the root of the site | — |
| PHP errors | from 1 in 24 hours in `error_php.log` | from 100 in 24 hours |
| Site errors | from 1 in 24 hours in `error_site.log`: failures of modules, mail, the sitemap and answers of 500 and above. 404, 403 and other answers below 500 do not count | from 100 in 24 hours |
| File errors | from 1 in 24 hours in `error_file.log`: cache, uploads, file operations | from 100 in 24 hours |
| Database errors | from 1 in 24 hours in `error_sql.log` | from 10 in 24 hours |
| Disk | more than 75% used | less than 10% free |
| Backup | older than the term from the form of the job `dbbackup` in the "Scheduler" (7 days by default), or backups are off | no backup at all |
| Failed logins | from 20 failed logins to the panel in 24 hours | — |
| Security events | from 1 in 24 hours | — |
| Scheduler | a job that is on is more than an hour late | — |
| HTTPS | the address of the site in "Preferences" does not start with `https://` | — |
| OPcache | off | — |
| PHP version | below 8.5.0 | — |
| Mail | a letter waits in the queue for longer than an hour | — |
| Updates | a new release is found | the release fixes security |

> [!TIP]
> The setup file, the self-check of folders and the PHP version do not show separate badges on the home page: the lamp tells about them. If the lamp is not green, point at it. Each row of the panel leads to where the cause can be removed. The row "Setup file" has no link. The file `setup.php` must be deleted from the root of the site.

---

## Technical notes

- **Updating the page** — the cockpit and the traffic window get their data with one background request that returns a snapshot in the JSON format. This request does not extend the session of the administrator.
- **Server data** — the site reads the figures of the processor, the network and the disk from the operating system. On Linux these are the files `/proc/cpuinfo`, `/proc/net/dev` and `/proc/diskstats`. On Windows it is one call of PowerShell per snapshot, and it breaks off after 10 seconds if the system did not answer. Such a snapshot is not written, and the former figures stay with a growing age.

> [!CAUTION]
> **Shared hosting.** On shared hosting the reading of the folder `/proc/` is sometimes closed by the setting `open_basedir` or by the rules of the host. Then the charts of the processor and the network stay empty (0%). This is a limit of the hosting, not an error of the site.

- **One server snapshot** — one process writes the processor load, the memory, the disk, the network and the uptime to the file `storage/logs/monitor.json`. The cockpit of the home page, "Monitoring" and the presentation page only read this file. The snapshot updates no more often than the panel polls, that is once per interval "Live blocks of the panel", and this interval is no shorter than 10 seconds. The first poll that finds it old takes the snapshot, and the other requests meanwhile get the former one at once. So the calls to the system do not run in parallel and do not delay other pages of the panel. While nobody opens the panel, the scheduler job "Server monitor sample" takes the snapshot once a minute. If the snapshot is older than the interval of the panel by more than a minute, the job ends with an error, and this shows in the "Scheduler".
- **The cache of calculations** — the parsing of logs, the sizes of folders, the database size and the queue are kept for a minute in the cache files of the site in `storage/cache/`. So "Monitoring" does not count them anew on every request. The cache does not depend on PHP extensions and works the same with any way of running PHP, be it FPM, CGI or a module of the web server.
