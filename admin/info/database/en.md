# Database

The section **Database** shows the tables of the database of the site, checks and optimizes them and runs SQL queries. Only an administrator with full access opens this section.

> [!WARNING]
> The section is meant for an experienced administrator. Clearing and deleting a table on the tab "Home" and the queries on the tab "Query" cannot be undone and can erase all data of the site. Make a backup of the database before such actions. The job "Database backup" of the section "Scheduler" creates it, and part 6 of its help tells the details.

---

## 1. Home

The tab shows all tables of the database of the site in one list without pages. Tiles with totals stand above it: "Tables", "Rows", "Total size" and "Overhead".
**Columns:**
* **No.** — the number of the row in order.
* **Table** — the system name (such as `port_users`).
* **Type** — the engine of the table, usually `InnoDB`.
* **Collation** — the rule for comparing and sorting strings (collation), such as `utf8mb4_unicode_520_ci`.
* **Rows** — the exact number of records. The panel counts every table anew when the tab opens.
* **Date** — the time of creation.
* **Size** — the space that the data and the indexes of the table take.
* **Overhead** — the free space (Data Free). For engines such as MyISAM the remains of deleted rows can gather here, and a value above zero is marked red. `InnoDB` keeps such space for new rows: the value shows in the normal color, and zero is dimmed.
* **Options** — the button with three dots (hint "Editor"). Hovering over it opens a menu with two actions that cannot be undone:
  * **Clear (TRUNCATE)** — removes all data inside the table and resets the ID counters (an empty structure stays).
  * **Deleting an object (DROP)** — removes the chosen table from the database for good.

  Both options ask for a confirmation with the name of the table. After clearing the panel answers "The data was cleared successfully.", after deleting "The object was deleted successfully." If the table no longer exists or the server refused the command, the panel answers "Error".

Right after a run on the tab **Maintenance** the list opens once with a summary above the tiles and with two columns in place of **Options**: **Status** (an icon) and **Result** (text). The summary names the actions done and the number of tables. After an optimization it adds how much space was freed and the total size before and after, then how many tables got each result. It is green, and red if even one table is damaged or ended with an error. The column **Result** sorts by the space freed.

---

## 2. Maintenance

The tab shows an explanation and a form with two switches, **Check** and **Optimization**, both set to "No" by default. The button **Perform action** runs the choice at once for all tables of the database and returns to **Home** with the answer "Changes were saved successfully." and the summary. If both switches stand at "No", the panel stays on the tab and answers "Choose an action: check or optimization."

* **Check** goes first: `CHECK TABLE` of every table. It repairs a damaged `MyISAM` or `Aria` table at once with the command `REPAIR TABLE`. The command `REPAIR TABLE` does not repair an `InnoDB` table (the server answers "OK" and does nothing), so a damaged `InnoDB` table is only marked, and it is restored from a backup.
* **Optimization** (`ANALYZE TABLE` and `OPTIMIZE TABLE`) rebuilds the tables and updates their internal statistics. `InnoDB` is recreated whole, and the column **Date** gets the time of the optimization. The space of a table (data, indexes and free space) is measured before and after. The optimization does not touch a damaged table or a table that could not be repaired.

The panel reads the answer of the server line by line: an error in a line of the answer counts as an error even if the command itself ran.

Results:
* **Sound** — the check found no damage. Together with an optimization this word does not repeat in the column, and the summary counts it.
* **Repaired** — a `MyISAM` or `Aria` table was damaged and repaired. What the check found follows the word.
* **Damaged** — a damaged `InnoDB` table, with the text of the server.
* **−16 KB** and the like — the optimization freed this much space. The summary counts such tables in the line "Optimized".
* **Already optimized** — the table did not get smaller after the rebuild.
* **Error** — the server refused the command, and its text follows the word.

> [!TIP]
> `InnoDB` tables need no regular optimization. Run it after large changes, such as a mass deletion of records. A check is safe at any time: it only reads the tables and repairs only damaged `MyISAM` and `Aria` ones.

---

## 3. Query

The tab runs SQL queries and whole dumps right from the panel, without phpMyAdmin.

**Placeholders:**
The text of a query may hold placeholders in place of real names. The panel replaces them with the values of the site before parsing and running:
* `{prefix}` — the prefix of the tables of the site (such as `port`).
* `{engine}` — the engine of the tables from the database settings (such as `InnoDB`).
* `{charset}` — the character set from the database settings (such as `utf8mb4`).
* `{collate}` — the collation from the database settings (such as `utf8mb4_unicode_520_ci`).

**Action buttons:**
* **Parse check** — shows the blocks the panel splits the text into, and runs nothing. This check does not look for SQL errors, so each block gets the status "OK".
* **Perform action** — runs the blocks in order.

**How the panel splits the text.** A block is one command up to a semicolon. The panel understands quoted strings, the comments `--`, `#` and `/* */` and the command `DELIMITER`. A block of comments alone is skipped. An unclosed quote or an unclosed comment `/*` stops the parsing. The panel answers `Unclosed quoted string in SQL input` or `Unclosed block comment in SQL input` and runs nothing.

**Result.** A summary shows above the form. It holds "Database query" with the name of the database, "Mode" ("Parse" or "Execution"), "Blocks", "OK", "Errors" and "Status". Under it stands the table of blocks with the columns "No.", "Type", "Table", "Query" and "Status". The column "Type" holds the first word of the command (`SELECT`, `UPDATE`, `CREATE`…). The column "Table" holds the table the command works with, or "None" if the panel did not recognize it. A long query in the column "Query" is cut to 160 characters, but it runs whole. A block with an error has the code and the text of the server error in its status. The tab does not show the rows a `SELECT` returned. Only the status of the block shows. The text of the query stays in the field.

> [!CAUTION]
> The run stops at the first block with an error, and the summary names its number in the line "Stop block". The blocks before it have run and are not undone, and the blocks after it did not start.

Neither button runs an empty query, and the panel answers "The text field is left empty!" If another run of queries is going on at that time, the panel answers "Another run of queries is already active: wait until it ends and run the queries again." Every run and each of its blocks go to the log `database.log`. It opens in the section "Logs" under the name "Database changes log".

### Query examples

**1. Deleting inactive users (who have not signed in since a date):**
```sql
DELETE FROM `{prefix}_users` WHERE lastvis < "2020-02-29 18:15:00";
```

**2. Deleting spam bots by the IP address of their last visit:**
```sql
DELETE FROM `{prefix}_users` WHERE ip = "193.201.225.104";
```

**3. Deleting "dead souls" (registered, but never signed in):**
```sql
DELETE FROM `{prefix}_users` WHERE lastvis IS NULL;
```

---

## For the server administrator and the developer

SLAED CMS uses a modern database layer built on **PDO (PHP Data Objects)**. The main logic lives in the class `Database` (`core/classes/pdo.php`).

### Prepared statements

Prepared statements protect against SQL injection. The method `getSqlQuery()` supports two kinds of placeholders:

* **Named placeholders (`:name`):**
  ```php
  $db->getSqlQuery('SELECT * FROM '.PREFIX_DB.'_users WHERE id = :id', ['id' => 1]);
  ```
* **Positional placeholders (`?`):**
  ```php
  $db->getSqlQuery('SELECT * FROM '.PREFIX_DB.'_users WHERE id = ?', [1]);
  ```

The method `getSqlQuery()` does not replace the placeholder `{prefix}`. The tab "Query" and the SQL files of the installation understand it. In code the constant `PREFIX_DB` gives the prefix.

### Parameter values

The values of parameters go to the server apart from the text of the query, so they cannot change the query itself. For the log and for debugging the system builds the full text of the query and writes the values into it like this:
* **NULL** → SQL `NULL`.
* **Boolean** → `1` or `0`.
* **Integer / Float** → the number as it is.
* **String** → a quoted string through `PDO::quote()`, and binary data as hexadecimal `0x…`.

### Errors and the log

* **Error code** — when a query fails, the database returns the SQLSTATE code and the text of the error (`PDOException`).
* **Error log** — while "Enable error log?" is on in the section "Logs" on the tab "Preferences", every failed query goes to the log. The entry keeps the time of the run, the type of the query, the code and text of the error and the full text of the query.
* **Full text of the query** — for debugging the system puts the values of the parameters into the text of the SQL query. Such a query can be copied and checked by hand.

### Query time

* **Measurement** — the site measures the time of each query to the microsecond.
* **Highlighting** — in debug mode the list of the queries of a page marks queries longer than 0.01 seconds red and the others green.
