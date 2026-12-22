# Mail

The section **Mail** handles all outgoing mail of the site. It gathers mass mailings to users (project news, updates, offers), the common queue of letters, undeliverable addresses and the transport through which letters leave. Only an administrator with full access opens this section.

Sending is fully asynchronous. The site **does not send letters during a request**: any letter goes into the queue, and the scheduler job **`maildrain`** delivers it. So an unavailable mail server does not hang a page. A mailing does not send letters by itself either: it **describes the audience by a criterion** and puts the letters into the same queue in portions. So a large mailing delays no request to the site and survives a restart of the server: it simply goes on from the place where it stopped.

> [!IMPORTANT]
> If the job `maildrain` is off, letters pile up in the queue and go nowhere. The section warns about it right on the tab "Queue".
>
> A second job, `newsletter`, creates the letters of a mailing. While it is off, a started mailing stays in the state "Preparing". The tab "Home" warns about it.

---

## 1. Home (the list of mailings)

The history of created mailings:

* **No.** — the number of the mailing.
* **Title** — the subject of the letter. The icon "i" before it opens a hint of three lines. **Date** — when the mailing was last saved or started. **Time taken** — the time from the start to the end. **Why it stopped** is filled in for a stopped mailing. A manual stop writes "The mailing was aborted by an operator". The table under the list of states explains the causes of an automatic stop.
* **Recipients** — the criterion by which the recipients are chosen (see below). The criterion itself is kept, not a list of addresses, so the reach is counted at the moment of sending. The words "Address list of the previous version" stand at a mailing that keeps a list of addresses in place of a criterion. It cannot be started, and the panel answers "Error". Open such a mailing and choose the audience yourself. The form does not know the former choice and puts the first row of the list, "All users", that is the unsubscribed ones too. Then save.
* **Prepared** — two numbers with a slash. The first shows how many letters are already created, the second how many recipients the start counted. An address that did not pass the check does not become a letter, so the first number may be smaller than the second.
* **Sent / Failures** — how many letters the transport took and how many were refused. In the column "Failures" the brackets hold the share of failures among the handled letters. A letter that the server of the recipient returned with a delivery report after taking it moves from "Sent" to "Failures", and on the tab "Queue" it becomes failed with the code of the report.
* **Status** — the state of the mailing as an icon, and the word is in the hint: a green tick means done, a clock means the mailing is at work or waits for a decision, a grey crossed circle means a draft or stopped. The states:

| Status | What it means |
|---|---|
| **Draft** | saved, not started |
| **Preparing** | the audience is turning into letters |
| **Canary** | a small trial batch is leaving, and the other letters are held |
| **Held** | the trial batch is sent, and the other letters are held until the action "Send the rest of the audience" |
| **Running** | delivery is going on |
| **Done** | all letters are handled |
| **Aborted** | stopped by an operator, or stopped by itself when the share of failures reached the threshold, the mail server refused the sender address, or the audience stopped existing |

An automatic stop names one of three causes:

| Text | What it means |
|---|---|
| "The hard failure rate crossed the configured limit" | the share of failures reached the threshold from "Preferences" |
| "The relay refused the sender address" | the mail server refused the sender address |
| "The audience of the mailing no longer exists" | the audience stopped existing, for example its group was deleted |

* **Options** — the fan of actions of the row, its own for each state:
  * **Full editing** — for a draft, and for a done or stopped mailing that has no letters left in the queue.
  * **Run** — for a draft. The confirmation names the audience and the number of recipients.
  * **Launch again** — for a done or stopped mailing with an empty queue. The same text goes to the whole audience anew, and the counters start from zero. The confirmation is the same.
  * **Abort the mailing** — for a mailing in the states "Preparing", "Canary", "Held" and "Running". The action holds everything not sent, and the mailing becomes stopped.
  * **Send the rest of the audience** — for a held and a stopped mailing. The action releases the hold of every unsent letter, the rest of the trial batch too, and the mailing moves to "Running". When there are no unsent letters, it becomes done at once. Both actions ask for a confirmation.
  * **Copy into a new mailing** — for any mailing but a draft. The action opens the form with its text, and saving creates a new draft.
  * Deleting — when the queue holds no letters of this mailing.

  A stopped mailing cannot be edited, launched again or deleted while its held letters stand in the queue. There are two ways. "Send the rest of the audience" releases them for delivery. To keep them from being sent, delete these letters on the tab "Queue". For this choose the module `newsletter` and the status "Queued", mark the letters with the title of this mailing and delete them.

**Filter.** Above the table stands a filter strip: **Status** (one of the seven states of a mailing) and a search by **title**. Matches are highlighted, and the key "/" puts the cursor in the search field. The actions on marked rows follow the same condition. When nothing matches, the list says "Nothing found" and offers the button "Reset filter". When there are no mailings at all, it says "No info" with the button "Add".

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks a row, and the checkbox in the header the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action reaches the server after 10 seconds, and until then the button "Undo" in the notice cancels it. Only a mailing with no letters left in the queue has a checkbox, and only such a mailing can be deleted. There is one action, **Delete**. Letters on the tab of the queue are marked and deleted the same way.

> [!NOTE]
> Saving an edited done mailing **does not create** a new row: the same entry returns to the drafts, its counters reset, and a start sends it to the whole audience anew. The form warns about it. To keep the results of the former sending, use the action "Copy into a new mailing".

---

## 2. Add (creating and editing)

* **Title** — the subject of the letter, up to 50 characters.
* **Text** — the body of the letter in the visual editor. The field starts empty. On sending, the text takes the place of the tag `[text]` in the basic mail template of the tab "Transport", as the text of any other letter of the site does. So the greeting and the signature need not be written in. Above the form a saved mailing shows as the recipient will get it, together with the greeting and the signature of the template.
* **Recipients** — the criterion of the audience. Each row of the list holds, after the name, the number of users who fit the criterion now. A new mailing has the subscribers chosen. An account without an address does not enter the audience. The criteria:
  * `All users` — forced sending to all accounts, **unsubscribed ones included**. Choose it only for letters that every user must get.
  * `Subscribed users only` — those who ticked receiving news in their profile.
  * `Users seen within the last days` — only subscribers get into the audience. The field **Activity window, days**, which shows under the list with this choice, sets the number of days. A new mailing has 365 in it, and the smallest value is 1. This criterion is on purpose **not** chosen by default, because only the owner of the site knows whether sleeping accounts are dead weight or their customers.
  * `Group` and `Special group` with the name of the group — also only subscribers. A special group holds its members. An ordinary one holds everyone with at least the points it requires.

  If this audience already had a mailing, the brackets hold its result: "last time failed 53.1%". The number is not counted anew after a cleaning of addresses and updates after the next mailing to the same audience.

The button **Save** saves the mailing as a draft: nothing is sent, and the draft can be edited as much as you like. **Run** puts it to work: the button next to "Save" saves the form and starts at once, and the same action is in the fan of the row on the tab "Home". Both ask for a confirmation. The number of recipients is counted anew at the moment of the start.

The form does not save a mailing and shows the cause above the fields when the title or the text is empty, the text does not fit into the entry, or no audience is chosen. The answer "No audience is selected, or it no longer exists" shows also when the group of the mailing was deleted.

The form does not edit a mailing at work. Nor does it edit a done or stopped one while its letters stand in the queue. The form warns: "A started mailing is not edited. Saving creates a new mailing with this text." Saving then creates a new draft.

> [!NOTE]
> The site itself adds the link **Unsubscribe from the newsletter** to each letter of a mailing, personal for the address of the recipient. It also adds the one-click unsubscribe headers (`List-Unsubscribe`), by which Gmail, Mail.ru and Yandex show their own unsubscribe button. The link opens a page of the site with a question and the button "Unsubscribe from the newsletter", and pressing this button unsubscribes. Unsubscribing removes the tick "Receive the newsletter by E-Mail?" in the profile of all accounts with this address. The user can bring it back in the settings of the profile. The setting **Add the unsubscribe link** on the tab "Preferences" turns the link and the headers off.

---

## 3. Queue

The common mail queue of the site: not only of mailings, but of all system letters.

New letters stand on top. A row starts with the columns **No.**, **Module**, **E-Mail**, **Title**, **Attempts** and **Date**. "Module" names the kind of the letter. A letter of a mailing is marked `newsletter`, a test one `test`, and the other kinds belong to the system letters of the site. "Attempts" counts the sending attempts, and "Date" says when the letter entered the queue.

At the end of a row stand **Error**, **Status** and **Options**. **Error** is a red cross if the last attempt ended with an error. The hint shows the stage, the code and the text of the error. Without an error a grey crossed circle stands. **Status** shows as an icon. A green tick means accepted by the transport. A clock means queued or held. A red cross means failed. Both columns sort, and their headers hold icons in place of words.

Four tiles stand on top. These are **Queued**, **Held**, **Accepted by the transport** and **Failed**. "Held" counts the letters of mailings that are not released yet, because the mailing is preparing, waits for a decision or is stopped.

Above the list stands a filter of two fields. **Module** chooses the kind of letter. **Status** chooses one of the states "Queued", "Accepted by the transport" and "Failed". The filter shows held letters under "Queued". The fan of a failed letter has the action **Send again**. It returns the letter to the queue, and the count of attempts starts from zero. A failed letter with a password (the kinds `account` and `admins`) keeps its text for as many days as the field "Keep delivered mail, days" sets. Later it cannot be sent again: the panel answers "Changes were saved successfully.", and the letter stays failed.

**What happens to a letter.** After a temporary error the letter stays in the queue and goes for a retry. It becomes failed when the mail server refused for good or the attempts of the field "Delivery attempts" are used up. When sending through `PHP mail()` and `Sendmail` any error counts as temporary, and a letter becomes failed only after all attempts. A failed letter stays in the list until it is deleted or sent again. If the SMTP server refused the connection or the login, the run stops, and the letters wait in the queue. The job `maildrain` in the section "Scheduler" shows such an error.

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks a row, and the checkbox in the header the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". There is one action, **Delete**. The letters leave the queue after 10 seconds, and until then the button "Undo" in the notice brings them back.

**All pages.** When the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is all rows of the current filter. The chosen action then reaches the server after the same 10 seconds, in portions of 100 rows. A line above the table shows "Processed X of N". The button "Pause" stops and resumes the work, and "Clear selection" returns the choice to the page. Rows that appeared after the list was shown are not touched. Closing the tab stops the work, and what is done stays done.

Warnings show here too: that the job `maildrain` is off, or that the queue has not been drained for a long time.

> [!TIP]
> The address recipients see in the field "From", the transport and all SMTP parameters are set on the tab **Transport**.

---

## 4. Bounces

Addresses to which letters are not delivered: the mail server of the recipient refused for good (no mailbox, the domain accepts no mail). A failure counts in two cases:

* the server answered with a refusal right during the sending over SMTP;
* the server took the letter and later sent a **delivery report** to the bounce address.

The table shows the address, the cause in words, the number of failures, the date and the code of the last failure. The column **User** names the owner of the address and leads to their profile. An address of nobody has "None" there. The choice "Undeliverable" in the list "E-Mail" of the section "Users" helps to find and delete such accounts. The site takes the cause from the words of the server's answer, and if they say nothing about the mailbox or the domain, from the code. By code these are "No such mailbox" (`5.1.1`), "The domain accepts no mail" (`5.1.2` and `5.1.10`) and "The mailbox is disabled" (`5.2.1`). The code `5.2.2` gives "The mailbox is full", `5.7.x` gives "Refused by the server", and any other "Permanent failure". The Yandex answer "No such user!" with the code `5.7.1` means "No such mailbox". The Mail.ru answer "user is terminated" with the code `5.0.0` means "The mailbox is disabled". An answer about the sender, its IP, spam, the rate of letters or the rules of the server means "Refused by the server" with any code. That is how Microsoft with the mark S3150 refuses the IP of the mail server, not the mailbox. The code itself, such as `dsn 5.1.1` from a delivery report, stands in the column **Error** as a red cross and shows in the hint. An address without a failure code gets a grey crossed circle. The icon "i" before the address opens everything about the row at once. There you see the cause, the code, the exact date, the number of failures and the **Server reply**, the line by which the mail server of the recipient explained the refusal itself.

An address stops getting **mailings** at once if the refusal names the mailbox itself: "No such mailbox", "The mailbox is disabled", "The domain accepts no mail". Other causes are counted, because a refusal by the rules of the server or a full mailbox may pass by itself. The address leaves after as many failures as the field **Failures before an address leaves bulk audiences** sets. Service letters (password recovery, notices) always go to the address.

The item **Restore** in the menu of the row (the column "Options") deletes the address from the list, and mailings go to it again. This is done when the user reported that the mailbox works again. The next failure starts the count anew.

Deleting an account in the section "Users" does not remove its address from the list. Mailings take addresses only from accounts, so such a row affects nothing. To remove all such rows at once, choose "No" in the filter **User**, tick the checkbox in the header, press "Select all N" and apply the action "Restore".

**Filter.** Above the table stand three filter fields. **Error** chooses the stage at which the address refused. The stage `rcpt` means a refusal during the sending, and `dsn` a refusal by a delivery report. The list holds only the stages present in the table. **User** shows the addresses with an account ("Yes") or without one ("No"). **E-Mail** searches by a part of the address. Matches are highlighted, and the key "/" puts the cursor in the search field. The count, the pages and the actions on marked rows follow the same condition. When nothing matches, the list says "Nothing found" and offers the button "Reset filter".

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks a row, and the checkbox in the header the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action reaches the server after 10 seconds, and until then the button "Undo" in the notice cancels it. Here the action is **Restore** for all marked addresses.

**All pages.** When the whole page is marked and there is more than one page, the table offers **Select all N** above it, that is all rows of the current filter. The chosen action then reaches the server after the same 10 seconds, in portions of 100 rows. A line above the table shows "Processed X of N". The button "Pause" stops and resumes the work, and "Clear selection" returns the choice to the page. Rows that appeared after the list was shown are not touched. Closing the tab stops the work, and what is done stays done.

**How to turn on the reading of delivery reports.** Your own mail server takes the letter first: with `PHP mail()` and `Sendmail` it is the server of the hosting, with `SMTP` the server from the settings. The refusal of the recipient's server comes later as a separate letter. The site itself fetches such letters from a mailbox, and nothing needs to be set up on the server:

1. Create a **separate** mailbox for bounces at the hosting, such as `bounces@your-domain`. The site deletes everything it reads from it, so ordinary correspondence must not come there.
2. On the tab **Transport** put it into the field **Bounce address**: the site puts this address into the envelope of each letter, and delivery reports go there.
3. Fill in the fields of the mailbox there too: **POP3 server of the bounce mailbox**, the port, the encryption, the user and the password. The POP3 data are in the hosting panel or in the settings of a mail client.

From then on each run of the job `maildrain` fetches up to 50 letters from the mailbox, counts the failures and deletes what it read. The result of the run and the errors of the mailbox (such as a wrong password) show in the section **Scheduler**.

> [!NOTE]
> The site trusts only a report about a letter it sent itself: the header `Message-ID` of each letter holds a signature tied to the address of the recipient. A forged report, a report about someone else's address, a temporary error or an "I am on holiday" autoreply change nothing.

---

## 5. Transport

The settings of the outgoing letters of the whole site, one form with the button "Save". The sender address, the reply address and the bounce address are checked on saving. On an error in any of them the form answers "Invalid mail address" and saves nothing. The field **Find a setting** in the header of the tab searches the names of the fields, the key "/" moves the focus to it, and Ctrl+K shows the same settings in the group "Settings". Fields that another choice of the form hides (such as the SMTP settings when sending through PHP) are neither searched nor checked.

The form consists of five windows.

**The window "Message":**
* **Sender name** — empty means the site name is taken.
* **Sender address** — empty means the Administrator E-Mail from the section "Preferences" is taken.
* **Reply-To address** — empty means the sender of each letter is taken.
* **Main mail template** — the design of the letter.
  * The parts of the template separated by an empty line become paragraphs of the letter, and a line break inside a part stays a line break.
  * The tag `[text]` is reserved: the text of a given module (an activation link, a password change link, a notice) and the text of a mailing take its place. It must not be deleted.

**The window "Transport":**
* **Transport** — the way of sending: `PHP mail()` (the built-in mail of PHP), `Sendmail` or `SMTP`. The other fields of this group show depending on the choice.
* **SMTP host**, **SMTP port**, **Encryption**, **Authentication**, **User**, **Password**, **Connection timeout, seconds** — the fields of sending through `SMTP`.
  * **Encryption** — "None", `STARTTLS` or `SSL/TLS`. If the server has no openssl extension, the field carries the warning "The openssl extension is missing, encrypted connections are unavailable." The field "POP3 encryption" gets the same warning.
  * **Authentication** — "Yes" or "No". With "Yes" the server gets the name from the field "User" and the password.
  * The password field may stay empty, and the current password is kept.
* **Sendmail path** — only the path to the program, without arguments. The field shows when sending through `Sendmail`. If the hosting turned off `proc_open`, the field carries the warning "proc_open is disabled on this host, Sendmail is unavailable."
* **Test message** — an address field and the button **Send**. The button sends a test letter with the saved transport and does not save the form itself, so save the settings first. An empty address means the letter goes to the administrator. Together with the test letter the same run sends the letters waiting in the queue. The answers of the panel:
  * "The transport accepted the test message." — the sending went through.
  * "The message is queued, but this run sent nothing — check the rate limit." The letter leaves with the next delivery run.
  * "Error" and the cause after a colon — the transport refused.

**The window "Bounce mailbox":**
* **Bounce address** — the envelope address (Return-Path) to which mail servers send delivery reports. Empty means the sender address is taken.
* **POP3 server of the bounce mailbox**, **POP3 port**, **POP3 encryption**, **Bounce mailbox user** and **Bounce mailbox password** — the access to the mailbox given in the field "Bounce address". Each delivery run (the job `maildrain`) fetches up to 50 letters from it, counts the failures from the delivery reports and deletes what it read. An empty server means the mailbox is not read.
  * The mailbox must be **separate**: everything read is deleted, not only the reports.
  * The password field may stay empty, and the current password is kept.

**The window "Queue":**
* **Messages per drain run** — the size of the portion that a delivery run takes from the queue at one time. The run does not stop at one portion. It takes the next ones while the queue holds letters, the limit of the minute is not used up and the time of the run has not ended. The next field, not this one, limits how many letters leave in a run.
* **Messages per minute, 0 disables the limit** — the rate limit. When the limit of a minute is used up, the run ends, and the other letters wait for the next one.
* **Delivery attempts** and **Retry delay, seconds** — how many times and at what interval to try to send a letter before it counts as failed. After each failure the delay doubles, but it does not exceed a day.
* **Keep delivered mail, days** and **Keep delivered mailings, days** — how long to keep what was already sent before removing it from the queue. Mailings have a separate term, usually shorter, because their volume is not comparable. Failed letters are not deleted by term.

**The window "Address check":**
* **Check addresses before a mailing** — the syntax, past failures and the existence of the domain. A check that is unavailable is skipped, and the letter leaves anyway.
* **Keep the domain verdict, seconds** — how long to remember the answer about a domain, so as not to ask DNS for every letter.

---

## 6. Preferences

The policy of safe mailing. All values except the last switch are numbers.

* **Canary batch size** — how many letters to send first, to judge the result before the whole run leaves. `0` turns the trial off. The trial first takes one address from each mail domain, and the rest is picked at random. When the trial is sent, the mailing moves to "Held". The other letters leave only after the action "Send the rest of the audience" on the tab "Home".
* **Smallest audience that gets a canary** — an audience smaller than this is sent whole, without a trial: on a small sample a trial shows nothing.
* **Failure evaluation window, messages** — the share of failures is counted over the latest results and judged only when this many have gathered.
* **Hard failure rate that aborts a mailing, percent** — when this share is reached, the mailing stops by itself and moves to "Aborted". The share counts only the failures that the mail server gave right during the sending, and that happens only with the transport `SMTP`. With `PHP mail()` and `Sendmail` the failures come later as delivery reports and stay outside the share, so the mailing does not stop by itself. Watch the column "Failures" and stop it by hand. Unsent letters stay held. The action "Send the rest of the audience" releases them.
* **Failures before an address leaves bulk audiences** — after this many hard failures the address stops getting **mailings**. A refusal that names the mailbox itself (it does not exist, it is disabled, the domain accepts no mail) excludes the address at once, without a count. Transactional letters (password recovery, notices) are always sent to such an address.
* **Add the unsubscribe link** — "Yes": each letter of a mailing carries a personal link "Unsubscribe from the newsletter" and the one-click unsubscribe headers. "No": the letter leaves without the link and without these headers. It is turned off when the address of the site from which the mailing goes is not available to the recipients, and the link would not open for them.

> [!CAUTION]
> A zero in the evaluation window or in a failure threshold makes the policy meaningless, so the fields are checked on saving. The window cannot be zero, and a zero exclusion threshold would turn an address off after the very first failure.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value, which stands in the last column.

| Field | From | To | Default |
| --- | --- | --- | --- |
| Canary batch size | 0 | 1000000 | 100 |
| Smallest audience that gets a canary | 0 | 10000000 | 500 |
| Failure evaluation window, messages | 1 | 1000000 | 100 |
| Hard failure rate that aborts a mailing, percent | 1 | 100 | 10 |
| Failures before an address leaves bulk audiences | 1 | 100 | 2 |
| SMTP port | 1 | 65535 | 587 |
| Connection timeout, seconds | 1 | 600 | 10 |
| POP3 port | 1 | 65535 | 995 |
| Messages per drain run | 1 | 10000 | 25 |
| Messages per minute, 0 disables the limit | 0 | 100000 | 60 |
| Delivery attempts | 1 | 100 | 5 |
| Retry delay, seconds | 1 | 86400 | 300 |
| Keep delivered mail, days | 1 | 3650 | 30 |
| Keep delivered mailings, days | 1 | 3650 | 3 |
| Keep the domain verdict, seconds | 60 | 31536000 | 604800 |
