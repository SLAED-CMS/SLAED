# Security

The section **Security** gathers the blocking of visitors, the protection of the login to the panel, the keys of login through external services and the settings of protection from attacks and spam. Only an administrator with full access opens this section. It has five tabs: "Blocking", "Access", "OAuth", "Preferences" and "Help". The logs are gathered in the section "Logs", and the settings of backups and of the file check stand in the forms of the jobs `dbbackup` and `filescan` of the section "Scheduler".

---

## 1. Blocking

The first tab of the section. Above the table stands the result of the self-check (part 5). A blocking closes the whole site to a visitor. In place of the page they see the text "You are not allowed to access the site!". At the first refusal the time left and the reason stand next to it. After that the browser carries the blocking cookie (item 4), and the site answers with this text only. The tab is split into two lists, "IP addresses" and "Users". Under each table stands a form with the button "Add".

1. **IP addresses:**
   * You can block a single IP (for example, `203.0.113.0`).
   * You can block whole ranges and providers with the **CIDR notation** (for example, `203.0.113.0/24`).
   * **Several addresses at once.** The field "IP range (CIDR)" can list addresses and subnets separated by commas, spaces or new lines. Each of them becomes a separate entry with a common hash, term and reason. A repeated address is written once.
   * **Browser hash** — narrows the blocking to one browser. An entry with a hash works only when both the address and the hash match, and the other visitors from this address pass. The hash is a fingerprint of the User-Agent line of the browser, and the attack log records it. An empty field blocks the whole address.
   * **Reason for the ban** — optional. An empty field gets the text "You are not allowed to access the site!".
   * **Your own address.** An address or a range that covers the address you work from in the panel right now is not saved. If such a one stands in the list, the form does not save the whole list. It answers "The blocking was not saved" and names your address. So you cannot close the site to yourself. IPv4 and IPv6 are checked, a single address and a range.
   * **An empty or badly written address.** The form answers "Error" and saves nothing, even if the other addresses of the list are right.
   * An entry with the reason "Hacking attempt" was added by the automatic blocking (part 4).
2. **Users:**
   * Blocking of given members by their nicknames (login). The field "Nickname" suggests users of the site after a few typed characters. The form does not check whether such a user exists.
   * The blocking works while the visitor is signed in to the site under this nickname.
   * The form requires the reason of blocking to be filled in.
   * The checkbox "Send a notification to the user's E-Mail?" opens the field "Message text". The text takes the substitutions `[time]` (the time until the end of the blocking) and `[info]` (the reason). The letter goes to the address from the profile of the user, and the form answers "The message has been sent to the user's E-Mail!".
3. **The term of blocking** — the field "Time, in days", the same for an address and for a user. The form offers 30 days, and 0 also gives 30 days. The field cannot be left empty. When the term is over, the entry stops working. It leaves the list of addresses at the next adding of an address, by hand or automatic. An entry of a user with an expired term stays in the list until it is deleted. The column "Date" in both tables shows when the blocking ends.
4. **The mark in the browser.** The site puts a cookie into the browser of a blocked visitor for the whole term of the blocking. While it lives, the site refuses this browser from any address and under any nickname. Deleting the entry from the list does not remove this cookie. The visitor stays blocked until the term expires or until they clear their cookies. The name of the cookie is set on the tab "Preferences". To lift a blocking at once, delete the entry and change "Cookie name for blocked visitors" there. The former marks stop working for all blocked visitors, and the entries of the lists stay in force.

**Deleting one entry.** In the column "Options" the menu of the row holds the item "Deleting an object".

**Marked rows.** The checkbox at the end of a row or the key X on the row under the cursor (J and K move the cursor) marks a row, and the checkbox in the header the whole page. At the bottom of the table stand "Selected: N", the choice of an action and "OK". The action reaches the server after 10 seconds, and until then the button "Undo" in the notice cancels it. This removes entries of both blocking lists at once. There is one action, **Delete**.

---

## 2. Access (HTTP authentication)

> [!CAUTION]
> The settings of this tab close the panel to strangers. A mistake in them may close the panel to you as well, so check each value before saving.

* **Allowed administrator IP ranges (CIDR)** — the addresses and subnets from which the panel opens, such as `198.51.100.7` or `203.0.113.0/24`. Entries are separated by a comma, a space or a line break. From any other address the panel does not open and answers "Access to this section from your IP address is banned!". If at least one entry is not an address or a range, the form answers "Error" and saves no field. The form does not save a list that leaves out your own address either, and it names this address. So you cannot close the panel to yourself. If the proxy addresses change in the same form, the form checks the address the panel will see after saving. An empty field removes the limit.
* **Trusted proxy addresses (CIDR)** — needed only for a site behind a reverse proxy or a CDN, details in part 4. Addresses are separated by a comma, a space or a line break. A wrong entry refuses the whole form, as in the field above.
* **Additional administrator login** and **Additional administrator password** — a second lock before the panel. When both values are set, the browser shows its own window for a login and a password before the login form. The SLAED login form opens only after a right answer. On wrong data the browser asks for them again, and after a refusal to enter them the site answers "Incorrect login! Please try again...".

**When the login and the password are set,** both fields disappear from the form, and above it stands the message "Additional login and password have been configured successfully." The site keeps them in a form that cannot be reversed, so it cannot show them again. To change or turn them off, open the file `config/security.php` and write `'login' => ''` and `'password' => ''`. Then delete the file `config/local.php`. It is the compiled cache of the settings, and the site creates it anew. After that the fields return to the form.

**If the panel closed to you yourself** because of the address range, for example after your provider changed your address, write `'admin_ip' => ''` in the same file and delete `config/local.php` too.

---

## 3. OAuth

The switches and keys of login through Google and Microsoft. The tab, like the whole section, is seen only by an administrator with full access, because a Client Secret is a password. The values are kept in `config/oauth.php` and do not get into the logs. The links of visitors and their unlinking stay in the section "Users".

### Step 1. Find the return address (Redirect URI)

When you set up the provider, you need the exact address to which the service returns the visitor after the login:

```
https://your-site/index.php?name=account&op=oauth
```

Replace `your-site` with the real domain. The address must match **character for character** (protocol, domain, path), otherwise the provider refuses with the error `redirect_uri_mismatch`. It works only over HTTPS. This address stays in the form `index.php?…` on purpose, not as a readable path: it is registered at the provider and does not change.

### Step 2. Get the keys from the provider

**Google** (console.cloud.google.com):
1. Create a project (or open an existing one).
2. "APIs & Services" → "OAuth consent screen": fill in the name of the site and the e-mail, the type "External", and publish.
3. "APIs & Services" → "Credentials" → "Create Credentials" → "OAuth client ID" → the type "Web application".
4. Paste the address from step 1 into the field "Authorized redirect URIs" and save.
5. Copy the issued **Client ID** and **Client Secret**.

**Microsoft** (entra.microsoft.com or portal.azure.com):
1. "App registrations" → "New registration".
2. Give a name, and as the account type "Accounts in any organizational directory and personal Microsoft accounts".
3. In "Redirect URI" choose the platform "Web" and paste the address from step 1.
4. After creating, copy the **Application (client) ID**: this is the Client ID.
5. "Certificates & secrets" → "New client secret" → copy the **value** of the secret at once (it is hidden later): this is the Client Secret.

### Step 3. Turn the provider on

On this tab:
1. "Enable OAuth authorization via external services?" → **Yes**.
2. "Enable sign-in via Google?" (and/or Microsoft) → **Yes**.
3. Paste the Client ID and the Client Secret into the fields of your provider: "Google Client ID" and "Google Client Secret", or "Microsoft Client ID" and "Microsoft Client Secret". The form removes spaces from the keys itself.
4. Press "Save".

A provider counts as ready only under three conditions: the common switch is on, the switch of the provider is on, and both keys are filled in. While at least one condition is not met, the button does not show on the site.

### Step 4. Check

Sign out of your account (or open the site in a private window): the login form shows the line "Sign in via" with the button Google. Press it, sign in to your Google account and make sure the site offers to create an account or to link an existing one.

> [!IMPORTANT]
> Do not publish the Client Secret and do not send it by mail. If it leaks, create a new secret in the console of the provider and update it on this tab.

---

## 4. Preferences

The form consists of three windows. The window **System** holds the PHP error messages, the name of the login file, the session idle limit and the regeneration of the key. The window **Attack protection** holds the links in GET and POST, the letters about attacks and forbidden actions, the blocking of attackers and the cookies for blocked visitors. The third window is **Captcha**. The button "Save" is one for all three windows.

Below, the settings are described window by window, in the order they stand on the screen. At the end comes what works by itself, without settings.

### The window "System"

* **PHP error messages** — "No" hides PHP errors from visitors. "Report all errors except notices" and "Report all errors" print them right on the page. On a working site keep "No", because the text of an error reveals the paths and the structure of the site.
* **Name of the administration panel file** — write a new name without the ending `.php`, such as `superpanel23`. Lowercase Latin letters, digits, `_` and a hyphen are allowed. On saving, the site itself renames the file `public/admin.php` and opens the panel at the new address. This hides the panel from automatic scanner bots. If the name does not fit or a file with this name already exists, the form answers "The file was not renamed. Use only a-z, 0-9, _ and a hyphen, and a name that no other file of the root carries." and saves no setting. Tell the new address to the other administrators.
* **Administrator session idle limit, in minutes** — how long the panel waits for an action before it ends the session (60 by default). The smaller of this number and the PHP `session.gc_maxlifetime` applies. The hint under the field names the term in force. Any request of the panel except polling counts as an action, so the bell, the cockpit and the window "Observation" do not extend the session. Two minutes before the end the panel shows a window with a countdown, the button "Extend the session" and a logout, and at zero it opens the login. With a limit shorter than four minutes the window appears at its middle. An expired session ends on any request, of the panel and of the site.
* **Regenerate site secret key** — with "Yes" saving the form creates a new common master secret of the site. It is kept in `config/security.php`. With this key the site signs its forms and captcha challenges to tell them from forged ones. All open forms and issued captcha challenges stop being accepted, so pages with forms must be reloaded.

### The window "Attack protection"

* **Note links in GET in the attack log?** and **Note links in POST in the attack log?** — with "Yes" a link in a request leaves a line in the attack log. A link is a value that starts with `http:`, `https:`, `ftp:`, `file:`, `data:` or `//`. The request passes.
* **Report attacks by E-Mail?** and **Report forbidden actions by E-Mail?** — the letter goes to the E-Mail of the site administrator. Both switches share one limit: no more than one letter an hour. The next letter shows the number of skipped ones as `(+N)`.
* **Block attackers?** (automatic blocking) — blocks the address for a day after a stopped request. Entries with an expired term are deleted, there are no more than a thousand automatic entries, and manual ones are not pushed out. A request sent by another page is refused but does not block the visitor. Behind a reverse proxy, fill in the trusted proxy addresses first. The entry appears in the list "IP addresses" with the reason "Hacking attempt", and the browser gets the blocking cookie (part 1).
* **Cookie name for blocked visitors** — the name of the cookie the site marks the browser of a blocked visitor with. After the name changes, the issued marks stop working, and the entries of the lists stay in force.

### The window "Captcha"

* **Captcha (ALTCHA)** — protection from spam bots based on proof-of-work, which works on the site itself, without external services, CDN or Google. The field "Captcha provider" holds one value, "ALTCHA", and there is nothing to choose in it. The common switch "Enable captcha" with "No" turns it off everywhere. The switches "Protect registration", "Protect contact and recommend forms" and "Protect comments and content forms" turn it on one by one. In these forms only guests pass the captcha, and it does not ask signed-in users.
* **Captcha at user login** and **Captcha at administrator login** — the values "Never", "After failed attempts" and "Always". "After failed attempts" means three failed logins from one address within 15 minutes. After the installation both fields hold "After failed attempts".
* **The folder warning** — if the window "Captcha" holds the message "The captcha storage directory storage/captcha is not writable. ALTCHA cannot generate a secret or verify solutions.", give the folder `storage/captcha` write permission.
* **Look** — one for all forms of the site and for the login to the panel. A **Hidden** captcha (the default) takes no room in the form. A guest presses the button of the form, the indicator "Verifying…" appears next to it for the time of the check, and the form is sent by itself. Usually it takes about a second, longer on a weak device. A **Visible** one shows the frame "I am not a robot" with a checkbox in the form. Ticking it is not required, because the check also starts with the button of the form. If the check fails, the form returns with a message, and it is enough to send it once more.
* **Difficulty and the lifetime of a challenge** — the difficulty ("Low", "Normal", "High") sets the computing cost for a visitor. The lifetime limits how long an issued challenge is valid. The site does not take a form open longer than this either, and the guest sends it once more. Until the fields are changed, they hold "Normal" and 600 seconds. After 30 failed checks from one address the site refuses its forms with a captcha until the lifetime of the challenge expires. The service files of the captcha (the counters of attempts and the marks of solved challenges) lie in the folder `storage/captcha`.

> [!NOTE]
> **ALTCHA and Content-Security-Policy (CSP).** The captcha counts the proof-of-work in a web worker that loads **from your own domain** (`plugins/altcha/altcha-sha.js`), not from a `blob:` URL. So it works even with a strict CSP such as `default-src 'self'`, **without extra server settings**. Only if your CSP sets the directive `worker-src` **explicitly**, add `'self'` to it (otherwise the browser blocks the worker, and the check ends with the error "Verification failed!"). In Nginx the directives `add_header` are not inherited. If the CSP is set inside a block `location`, edit it right there.

### What works without settings

* **Reading the request** — a request is stopped only by signs that ordinary data do not have. In GET these are a step out of a folder (`../`), the tag `<script` and wrappers such as `php://`. The words `SELECT` or `UNION`, a quote, brackets and a link stop nothing and only leave a line in the attack log, so the log is worth looking through. The real protection from injections and data forgery works further on. These are database queries with parameters, input filters and form tokens. A stopped request gets the page "Hacking attempt!". The site refuses a page address longer than 2048 characters with the words "Forbidden action!". The requests of an administrator with full access are not checked.
* **The login limit** — always works and does not depend on the captcha. After 5 failed attempts on one login, the login under this name from this address closes. After 30 failed attempts on all logins, the whole login from this address closes. The ban lasts 15 minutes from the first failed attempt, and the form answers "Too many failed attempts. Please try again in 15 minutes."

### Trusted proxies

The field stands on the tab "Access".

* **Trusted proxy addresses** — needed only if the site stands behind a reverse proxy or a CDN. Without them all visitors look like one address, and the common login limit and the blocking work on everyone at once. The addresses are entered on the tab with the allowed administrator ranges. The address of a visitor is read from `X-Forwarded-For` only when the request came from a proxy in the list, so it cannot be forged. After saving, the session of the panel ends, so sign in again. If the allowed administrator ranges are filled in too, check that your real address is in them, otherwise the panel closes. If the web server itself already passes the address of the visitor, for example the module `real_ip` in nginx, leave the field empty.

---

## 5. Site root and server setup

Only the folder `public/` is available to the browser. It holds the entry points `index.php`, `admin.php`, `setup.php`, the files `robots.txt`, `error.html`, the sitemap and the folders `templates/` and `plugins/`. Files and folders whose name starts with a dot (`.htaccess` and others) are not given to the browser, except `.well-known/`. Everything else lies outside it: the code (`core/`, `modules/`, `admin/`), the settings `config/`, the logs and database backups `storage/` and all uploaded files `uploads/`. The files of the open upload folders (avatars, `all/` and `presentation/`) open at the address `/uploads/...`, and `index.php` gives them out. The files of content types, the forum, private messages, the profile and the comments to polls go out only through the checked address of the text that names them. The direct address of a closed folder answers 410.

The mode the installer found is written in `config/global.php` with the key `webroot`:

* `public` — the site root points to `public/`. This is the recommended mode, and it is safe on any server.
* `project` — the whole project serves as the root, and the file `.htaccess` of the project level redirects each request into `public/`. This works only on Apache and LiteSpeed with the module `mod_rewrite`. Without the module the same file refuses all requests, and the site does not open at all. The same file turns off the redirect to an address with a slash (`DirectorySlash Off`), so that a folder of the project, such as `docs/`, does not cover the site address of the same name `/docs`.

### Apache and LiteSpeed

`AllowOverride All` and `mod_rewrite` are needed. The rules already lie in `public/.htaccess` and in the `.htaccess` of the project. Usually nothing needs setting up on the hosting.

### Nginx

Nginx does not read `.htaccess`, so the site root must point to `public/`, and the addresses `/uploads/` must reach `index.php`. A ready block `server` ships with the system: the file `nginx.conf.example` in the project folder. Copy it into the settings of the site and correct `server_name`, `root` and `fastcgi_pass`. It already has the root on `public/`, the passing of `/uploads/` and of missing addresses to `index.php`, the ban of PHP and of theme markup. It also holds the ban of files whose name starts with a dot and the routing of errors to the branded page. Passing missing addresses to `index.php` is required: the readable addresses of pages work by it. The file forbids the same as `public/.htaccess`.

### Low-cost hosting

The first option the hosting allows will do:

1. **The panel lets you set the root folder of the site** (Beget, Timeweb, ISPmanager, Plesk, cPanel for addon domains and subdomains). Upload the project, for example into `slaed/`, and set `slaed/public` as the site root.
2. **The site root is fixed** (`public_html`, `www`), **and the server is Apache or LiteSpeed.** Upload the whole project into the root: the `.htaccess` of the project redirects requests into `public/`, and addresses such as `/config/db.php` or `/storage/...` answer 404.
3. **The site root is fixed, but the folder above it is yours** (the classic cPanel scheme `/home/<user>/public_html`). Upload the project into the folder above the root, and use the content of `public/` as `public_html` itself. Then `core/`, `config/`, `storage/` and `uploads/` lie next to `public_html`, not inside it. The entry points find the project as the folder above their own, so the root folder may have any name.

> [!WARNING]
> If the server does not read `.htaccess` (Nginx, IIS), and the whole project serves as the root, the logs, the database backups and the closed upload folders are open to anyone. On such a server only a root on `public/` is safe.

### Self-check

The system itself checks that only `public/` is reachable from the web. In the project root and in the folders `storage/`, `config/`, `uploads/` and `admin/info/` lies a control file `check.txt` with random content. The scheduler job `selfcheck` requests each one at the address of the site once an hour and compares the answer with the file. The response code decides nothing, because the site may give an error page with the code 200. Only the content decides.

* **Closed** — the answer does not contain the control line.
* **Open** — the server gave out the file. The warning names the address. Point the site root to `public/`, or check whether a separate rule of the server (`alias`, a virtual folder) opens the folder.
* **Unknown** — the site did not answer. The cause may be a wrong address in the settings, a server that cannot open itself, or a firewall. A folder the control file could not be written into counts the same way. An unchecked folder never counts as closed.

The home page of the panel shows a warning only if there is a problem or there has been no fresh result for more than a day (for example, the scheduler stopped). Here, on the first tab of the section, the result "all closed" with its date is visible too. On the home page it is the signal "Directory protection" with the words "directory open", "unclear answer", "no check" or "awaits its first run". The job creates a missing control file anew. A content type that is off is turned on only if the self-check finds the folder `uploads/` closed at that moment.

---

## Answers of the forms of the section

* "Changes were saved successfully." — the form is written.
* "Security token mismatch!" — the page is out of date. Reload it and repeat the action.
* "An error occurred while writing the file!" — the site could not write the settings file. Check the write permissions of the folder `config/`. A message above the form warns about the same in advance.
* "A configuration operation was interrupted. New configuration saves are refused until it is restored." — the former saving of the settings broke off. Open the section "Preferences" and follow the link "Restore configuration" in the same warning. Restore the configuration and repeat the action.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It answers 'The field "…" takes a number from … to ….', and all settings stay as they were. An empty field gets the default value: 60 minutes and 600 seconds.

| Field | From | To |
| --- | --- | --- |
| Administrator session idle limit, in minutes | 1 | 1440 |
| Challenge lifetime (seconds) | 60 | 86400 |
