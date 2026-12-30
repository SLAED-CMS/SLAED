<p align="center">
  <a href="https://slaed.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/templates/aurora/images/logos/slaed-logo-wordmark-outline-blue.svg">
      <img src="public/templates/aurora/images/logos/slaed-logo-wordmark-gradient-blue.svg" width="628" alt="SLAED CMS">
    </picture>
  </a>
</p>

<h3 align="center">A self-hosted PHP CMS with a visual site builder and a built-in forum</h3>

<p align="center">
  <a href="https://www.php.net/"><img src="https://img.shields.io/badge/PHP-8.4%2B-slateblue.svg" alt="PHP Version"></a>
  <a href="https://mariadb.org/"><img src="https://img.shields.io/badge/MariaDB-10.5.2%2B-1F305F.svg" alt="MariaDB"></a>
  <a href="https://www.mysql.com/"><img src="https://img.shields.io/badge/MySQL-8.0.16%2B-00758F.svg" alt="MySQL"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License"></a>
  <img src="https://img.shields.io/badge/Status-Alpha-orange.svg" alt="Status">
  <a href="https://github.com/SLAED-CMS/SLAED/actions/workflows/ci.yml"><img src="https://github.com/SLAED-CMS/SLAED/actions/workflows/ci.yml/badge.svg?branch=master" alt="CI"></a>
</p>

<p align="center">
  <a href="https://demo.slaed.info/admin.php">Try the admin panel</a> ·
  <a href="https://demo.slaed.info/">Live site</a> ·
  <a href="https://slaed.info">Documentation</a> ·
  <a href="https://slaed.net/slaed-8.0.0.zip">Download the alpha</a> ·
  <a href="https://slaed.net/forum">Forum</a> ·
  <a href="https://github.com/SLAED-CMS/SLAED/discussions">Discussions</a>
</p>

Build a news site or a community in your browser. SLAED includes 16 content sections, member accounts and private messages in six languages.
The project started in 2005. [slaed.net](https://slaed.net) runs on SLAED CMS 8.

**Try it in a minute.** Sign in to the [demo panel](https://demo.slaed.info/admin.php) with `demo` as both the username and password.
Open **Site builder**, move a section and undo the change. The shared demo resets every hour.

If SLAED is useful to you, **star this repository** to help others discover it.

> [!IMPORTANT]
> Version 8.0 «Phoenix» is in open alpha testing. Try it on a test site, not on a live one.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="website/en/assets/img/shots/site-home-night.webp">
    <img src="website/en/assets/img/shots/site-home.webp" width="49%" alt="The home page of a new SLAED CMS site">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="website/en/assets/img/shots/panel-home-night.webp">
    <img src="website/en/assets/img/shots/panel-home.webp" width="49%" alt="The home page of the SLAED CMS admin panel">
  </picture>
</p>

## Try It

[Watch the site builder walkthrough](https://youtu.be/43vFUqjBrEA) or follow the guide in [English](https://slaed.info/site-builder.html) or [German](https://slaed.de/site-builder.html).

<details>
  <summary>See the site builder on a new installation</summary>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="website/en/assets/img/shots/site-builder-night.webp">
    <img src="website/en/assets/img/shots/site-builder.webp" alt="Site builder showing the page structure, live layout and editing controls">
  </picture>
</details>

To install it on your own hosting:

1. [Download the alpha](https://slaed.net/slaed-8.0.0.zip), a ZIP of about 68 MB
2. Check that your hosting has PHP 8.4 or newer and MySQL 8.0.16+ or MariaDB 10.5.2+
3. Install it as the guide says: [in English](INSTALL.md), [по-русски](INSTALL.ru.md), or [step by step](https://slaed.info/installation.html)

Already have a website? The [migration tool](https://github.com/SLAED-CMS/slaed-migration) moves it to SLAED CMS 8 from 14 platforms, among them WordPress, Joomla, Drupal and DataLife Engine.
One PHP script lets you review content and user counts before importing. Rehearse the transfer on a test site with a backup.

Questions go to the [forum](https://slaed.net/forum) (RU) and to [GitHub Discussions](https://github.com/SLAED-CMS/SLAED/discussions) (EN).

Want to help? Pick an [unassigned first issue](https://github.com/SLAED-CMS/SLAED/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22%20no%3Aassignee) and comment before you start.

---

## Quick Start from Source

```bash
# 1. Clone or download the repository
git clone https://github.com/SLAED-CMS/SLAED.git

# 2. Create an empty database

# 3. Point the document root at public/ and open the installer in the browser
http://localhost/setup.php
```

> [!WARNING]
> Run the installer right after the upload: until it has finished, whoever opens `setup.php` first installs the site.
> At the end it deletes itself. A site that is already installed is refused.

---

## System Requirements

- **PHP:** 8.4+
- **Database:** PDO MySQL-compatible server (MySQL 8.0.16+ or MariaDB 10.5.2+), InnoDB; MySQL 8.4 or MariaDB 10.11 and newer recommended, since MySQL 8.0, MariaDB 10.5 and 10.6 are out of upstream support
- **Web Server:** Apache or LiteSpeed with `mod_rewrite`, or nginx with the `server` block of `nginx.conf.example`. Another PHP-capable server (IIS, Caddy) needs a rule of its own that sends every path that is no file or folder to `index.php`. Readable addresses are the only form of a page address and cannot be turned off
- **Extensions:** `composer.json` requires PDO, JSON, mbstring, GD and cURL. Sodium, Fileinfo, Zip and Zlib are declared under `suggest`. Without Sodium the core verifies the signature of an update in pure PHP, about a tenth of a second per check. Without the other three the upload service falls back to its own structural validators. SMTP over TLS uses OpenSSL and the Sendmail transport uses `proc_open`. The installer does not go on while PDO MySQL, JSON, mbstring, GD or cURL is missing. A missing Zip or Zlib only gets a warning row, and the archives of that kind stay off
- **Encoding:** UTF-8 / utf8mb4, collation `utf8mb4_unicode_520_ci`, the newest one both MySQL and MariaDB know

> [!NOTE]
> SLAED CMS has no runtime Composer dependency. `composer.json` declares the PHP version and the extensions the code requires; PHPStan, PHPUnit, ParaTest and PHP-CS-Fixer live in `require-dev`, and neither they nor `composer.json` are part of a release.

---

## Installation

### Manual Installation

1. Download or clone the repository.
2. Upload the project and point the document root of the site at its folder `public/`, see
   [Document Root and Web Server](#document-root-and-web-server).
3. Create an empty database on MariaDB 10.5.2+ or MySQL 8.0.16+.
4. Open `http://yoursite.com/setup.php` and walk its stops: language, server checks, database, site, administrator.
   The server checks show the mode of the document root the installer found.
5. Press **Install**. The installer writes the configuration, creates the tables, the first administrator and the
   content types, names the address of the panel and deletes itself together with its folder `setup/`.

The installer creates the tables from `setup/sql/table.sql` and `setup/sql/insert.sql`. Both carry
the placeholders `{prefix}`, `{engine}`, `{charset}` and `{collate}`, and the starter texts are `{_NAME}`, which the
installer fills in the language you choose, so neither file can be imported by hand.

### Document Root and Web Server

The browser may reach the folder `public/` and nothing else. It holds the entries (`index.php`, `admin.php`,
`setup.php`), `.htaccess`, `robots.txt`, `error.html`, the sitemap files, `templates/`, `plugins/` and `assets/`, the
copies of the styles and scripts the site writes itself. Everything else stays outside: the code in `core/`, `modules/`, `admin/`, the installer in `setup/`, the settings in `config/`, the
logs and database backups in `storage/`, and every uploaded file in `uploads/`. The files of the public folders of
`uploads/` (avatars, `all/`, `layout/` and `presentation/`) are still served at `/uploads/...` by `index.php`. The files of a
content type, the forum, the private messages, the profiles and the poll comments are served only through the checked route of
the text that names them. The system job `selfcheck` proves every hour that nothing outside `public/` is reachable.

The installer records the mode it found as `webroot` in `config/global.php`: `public` when the document root is
`public/`, `project` when it is the whole project.

**Root on `public/` (recommended, any server).** Point the document root of the domain at `<project>/public`.

- Apache and LiteSpeed need nothing more than `AllowOverride All` and `mod_rewrite`: `public/.htaccess` carries the rules.
- The nginx server does not read `.htaccess`. The project ships `nginx.conf.example`: copy its `server` block and adjust
  `server_name`, `root` and `fastcgi_pass`. It sets the root on `public/`, sends `/uploads/` and every missing path to
  `index.php`, refuses the PHP and the markup of the themes and routes the error pages; `tests/Unit/NginxConfigTest.php`
  keeps it in step with `public/.htaccess`.
- Any other server needs the same rule written by hand: every path that is no file or folder goes to `index.php`.
  Without it the start page opens and every other page gets the 404 of the server, since every page of the site has
  a readable address (`/files/moduli`) and no setting turns them off.

**Shared hosting.** Pick the first variant the hosting allows:

1. *The panel lets you set the document root* (Beget, Timeweb, ISPmanager, Plesk, cPanel for addon domains and
   subdomains): upload the project, for example to `slaed/`, and set the document root of the domain to `slaed/public`.
2. *The document root is fixed* (`public_html`, `www`) *and the server is Apache or LiteSpeed*: upload the whole project
   into it. The `.htaccess` of the project sends every request into `public/`, so `/config/db.php` or `/storage/...`
   answer 404. Without `mod_rewrite` that file refuses every request: the site does not open, and nothing private does
   either. The installer reports this mode as a warning row.
3. *The document root is fixed, and its parent folder is yours* (the classic cPanel layout `/home/<user>/public_html`):
   upload the project into the parent folder and use the content of `public/` as `public_html` itself, so `core/`,
   `config/`, `storage/` and `uploads/` lie beside `public_html` and never under it. The entries find the project as the
   parent of their own folder, so the folder may carry any name.

> [!WARNING]
> A server that reads no `.htaccess` (nginx, or IIS) with the document root on the whole project serves the logs, the
> backups and the closed upload folders to anyone. On such a host only the root on `public/` is safe.

### Permissions

PHP has to create files in `config/`, `storage/` and `uploads/`, as the release ships no `config/db.php` and every save of
the settings replaces a file through a temporary one. Writable files in a closed folder are not enough.

When the files were uploaded under another account than the one PHP runs under, which is what the installer names on its
red row, either make that account the owner or open writing to its group:

```bash
chown -R <php-account> config/ storage/ uploads/
# Or, with the account in the group of the folder
chmod -R 775 config/ storage/ uploads/
```

Where PHP runs under your own account, as on most shared hosting, nothing has to change. Use `777` only when the host
leaves no other way, as it lets every account on the server write there.

The site also runs where PHP may write into these three folders only, with these limits:

- The panel keeps the address `admin.php`, and `setup.php` with the folder `setup/` has to be deleted by hand.
- No sitemap is written, and the browser gets the styles and scripts with their comments.
- Themes, language files and `robots.txt` cannot be edited in the panel.
- An update from the panel replaces files of the whole project. The page "Updates" names the files PHP may not write and
  does not start the installation, so such a site is updated by hand.

---

## Testing

See [docs/TESTS.md](docs/TESTS.md) for the full guide.

Quick commands:

```bash
./vendor/bin/phpunit
./vendor/bin/phpstan analyse
./vendor/bin/php-cs-fixer fix --dry-run --diff --using-cache=no --config=.php-cs-fixer.dist.php <paths>
php -l path/to/file.php
composer test
composer analyse
composer quality
```

---

## Tech Stack

- **Backend:** PHP 8.4+
- **Database:** `Database` class in `core/classes/pdo.php` with prepared statements and `getSql*` methods
- **Template Runtime:** `core/classes/template.php`
- **Editors / JS Plugins:** `Editor` class in `core/classes/editor.php`, pluggable editor system under `public/plugins/editors/` (bundled drivers: codemirror, plain, toastui). Additional plugins: altcha, highlightjs, htmx, presentation, tablesort, system
- **Content Parsing:** `Parser` class in `core/classes/parser.php`
- **Security Helpers:** `getVar()`, `getSiteToken()`, `checkSiteToken()`, `getPassHash()`, `checkPassHash()`
- **Icons:** Bootstrap Icons, a local copy in each theme under `assets/vendor/bootstrap-icons/` with the stylesheet and the WOFF2 font only, rendered through `fragments/bootstrap-icon.html`
- **Languages:** 6 bundled locale files in `lang/`

---

## Features

### Content

- **Content types:** news, pages, files, a gallery, questions and answers live in one module, Node. A site starts with 16 types from ready profiles, and the panel creates, clones, exports and imports more.
- **Materials:** five states from draft to trash, publication on a future date, files by role such as a cover, a gallery or a download.
- **Site builder:** sections of pages, two menus, the header, the footer and the side blocks, changed beside the page itself. Changes wait in a draft until you publish them, and the history keeps the last ten publications.
- **Markdown:** CommonMark with GitHub Flavored Markdown, and a few SLAED tags for what Markdown cannot do, such as tabs or text for signed-in users.
- **Readable addresses:** one address per page without an id, one 301 from every other form of it, 410 for a deleted page.

### Community

- Comments with threads and a moderation queue, a forum, polls, private messages, favorites and ratings
- Points for the actions of users, and groups they climb by points
- Additional fields for the forms of the site, created in the panel

### Administration

- Quick jump to any section or setting by Ctrl+K, a bell for what waits for a decision, a floating menu, and a tab "Help" in every section
- Scheduler, statistics without external scripts, server monitoring, mail with a queue and newsletters, logs, a file manager and database backups
- Signed updates: the site checks the signature of a release, backs up its files and the database, installs in steps and rolls back by itself when a step fails

### Security

- A random address of the panel, created by the installer
- The ALTCHA captcha on the site itself, sign-in with Google and Microsoft, a login that closes for 15 minutes after too many failures
- Prepared statements, templates that escape every value by default, and tokens against forged requests
- An hourly check that nothing outside `public/` is open to the web

### Themes and Languages

- `aurora` for the site and `admin` for the panel, both light, dark or by the system, with the contrast of WCAG AA
- Six languages: English, German, French, Polish, Russian and Ukrainian, with a language editor in the panel

### For Developers

- A REST API at `/api/v1/` with a live schema; modules add their own services
- No Composer dependency at runtime

---

## Request Flow

### Routing and Entry Flow

Every page has one readable address without an id — `/files`, `/files/adaptivnyi-shablon-pure`, `/forum/modul-poiska`, `/users/eduard` — kept in the registry `_routes`. `index.php` resolves the path into the parameters `name`, `op`, `id` and `cat`, and every other form of a page answers one 301 to its address. A page runs `modules/<name>/index.php`, or another file of the module that the parameter `file` names.

A request with the parameter `go` answers without a page: the numbers `1`, `3`, `4` and `5` for the parts of the site, the scheduler, the editors and the panel, the words `rss`, `search` (OpenSearch), `xsl`, `captcha` and `file` for the direct answers. `/uploads/` and `/assets/` are served before the core loads, and the REST API under `/api/` runs on the core without a theme or a session.

The path is cut before the database connects, at the top of `core/security.php`: a path of `index.php` of up to five words of `[A-Za-z0-9_-]` goes on to the resolution of `index.php`, any other one, a `*.html` address included, gets the 404 page. A path after another script (`/admin.php/x`) answers 301 to that script with the same query. `docs/ARCHITECTURE.md`, "Address Boundary", describes the registry, the parsing, the building and the redirect. A request under `uploads/` that the light path does not serve answers 410.

Admin requests enter through `admin.php`, which loads `admin/index.php` and then resolves admin handlers from `admin/modules/*.php` and `modules/*/admin/`.

### SEO and Head Assembly

Frontend SEO data is assembled centrally in `core/system.php` through `setHead()`.

- Canonical URLs are built centrally from normalized route parameters
- `setHead(['canon' => '...'])` overrides the automatic canonical URL
- `setHead(['robots' => 'noindex, follow'])` overrides the default robots meta value
- Open Graph and schema URL fields are built from the same central URL logic

---

## Project Structure

```text
SLAED/                      # Project root, uploaded to the server as a whole
├── admin/                  # Administration panel
│   ├── info/               # Help for the core pages of the panel in six languages
│   ├── lang/               # Texts of the panel in six languages
│   ├── modules/            # The 22 core pages of the panel
│   ├── index.php           # Panel runtime, entered from public/admin.php
│   └── update.php          # Light mode while the database steps of a new version are pending
├── blocks/                 # Blocks of the site, such as the menu, login, search and polls
├── config/                 # Settings in one file per area, including db.php from the installer
├── core/                   # Core runtime
│   ├── classes/            # Core classes
│   │   ├── api/            # The connector /api/ with its router, input, limits and services
│   │   ├── node/           # Typed content of Node with its queries, views and extensions
│   │   ├── access.php      # Folders of attached files and the check of who may open them
│   │   ├── backup.php      # Verified database dumps and their restore
│   │   ├── cache.php       # File cache
│   │   ├── captcha.php     # Captcha providers
│   │   ├── comment.php     # Comments and their moderation
│   │   ├── editor.php      # Pluggable editor system
│   │   ├── feed.php        # Import of RSS and Atom feeds into Markdown
│   │   ├── field.php       # Extra fields of every area
│   │   ├── filemanager.php # File manager for uploads, the editor, system files and the themes
│   │   ├── geoip.php       # Country and network of an IP address
│   │   ├── layout.php      # Layout of the site from config/layout.php
│   │   ├── logger.php      # Logs of PHP, SQL, files and the site
│   │   ├── mail.php        # Outgoing mail with its queue and delivery
│   │   ├── oauth.php       # Sign-in through OAuth2 and OpenID Connect providers
│   │   ├── parser.php      # Markdown parser with the SLAED tags
│   │   ├── pdo.php         # Database layer on PDO with prepared statements
│   │   ├── point.php       # Points of an account and their journal
│   │   ├── privat.php      # Private messages and their mailboxes
│   │   ├── quick.php       # Quick edit of a stored text
│   │   ├── rating.php      # Votes, their history and the total of a target
│   │   ├── route.php       # Registry of public addresses (_routes)
│   │   ├── signature.php   # Ed25519 signature check in pure PHP, used without Sodium
│   │   ├── template.php    # Template runtime
│   │   ├── update.php      # Signed updates with their manifests, keys and database steps
│   │   └── upload.php      # Checks and stores uploaded files
│   ├── access.php          # IP allowlist and basic auth for third-party admin tools
│   ├── admin.php           # Shared helpers of the panel
│   ├── apply.php           # Executor of an update installation
│   ├── gate.php            # The gate every entry passes before the core
│   ├── helpers.php         # Builders of forms, lists, pagers, windows and editors
│   ├── monitor.php         # Server monitor of CPU, memory, network, disk and logs
│   ├── rescue.php          # Rollback of a failed update installation
│   ├── security.php        # Path cut, database, session, user and admin context, input and tokens
│   ├── stream.php          # Upload root and the light path of the public upload folders
│   ├── system.php          # Main bootstrap and runtime of the site
│   ├── user.php            # Comments, forum, private messages, favorites and profiles
│   └── version.php         # Version and code name
├── lang/                   # Texts of the site in six languages
├── modules/                # Site modules, most with a panel page in admin/ and texts in lang/
│   ├── account/            # Registration, sign-in, profile and cabinet of a user
│   ├── contact/            # Feedback form
│   ├── forum/              # Forum
│   ├── node/               # Typed content with 16 bundled content types and layout sections
│   ├── presentation/       # Presentation page of SLAED CMS
│   ├── recommend/          # Form to recommend the site to a friend
│   ├── rss/                # List of the RSS channels of the site
│   ├── search/             # Search across the sections of the site
│   ├── sitemap/            # Sitemap page of the site
│   ├── users/              # Top users by the steps of the points ladder
│   └── voting/             # Polls
├── public/                 # Document root, the only folder a browser reaches
│   ├── plugins/            # JavaScript plugins and editors
│   │   ├── altcha/         # ALTCHA captcha, a proof of work instead of pictures
│   │   ├── editors/        # Editors CodeMirror, Toast UI and a plain field
│   │   ├── highlightjs/    # Code highlighting by highlight.js
│   │   ├── htmx/           # Partial page updates by htmx
│   │   ├── presentation/   # Script of the presentation page
│   │   ├── system/         # Scripts of SLAED, such as the site builder, emoji and file manager
│   │   └── tablesort/      # Table sorting by a click on a column head
│   ├── templates/          # Themes
│   │   ├── admin/          # Theme of the panel
│   │   ├── aurora/         # Theme of the site
│   │   └── .htaccess       # Refuses direct requests to the PHP files of the themes
│   ├── .htaccess           # Rewrite rules of the document root
│   ├── admin.php           # Panel entry point, renamed by the installer and on the Security page
│   ├── error.html          # Server error page for 502 and 504
│   ├── favicon.ico         # Fallback icon for browsers that ask for /favicon.ico
│   ├── index.php           # Site entry point, the light path of uploads included
│   ├── robots.txt          # Rules for search engines
│   └── setup.php           # Installer entry point, runs setup/ and is deleted with it
├── setup/                  # Installer outside the document root, deleted after installation
│   ├── lang/               # Texts of the installer in six languages
│   ├── sql/                # Tables and starting content the installer creates
│   ├── index.php           # Steps, checks and forms of the installer
│   └── seed.php            # Starting content in the language of the installation
├── storage/                # Cache, logs, backups and other data of the site
│   ├── geoip/              # GeoIP databases of countries and networks (ASN)
│   ├── sitemap/            # Stylesheet of the sitemap and the data the sitemap job writes
│   └── update/             # List of the files of the release and the state of updates
├── uploads/                # Uploaded files, outside the document root
│   └── presentation/       # Pictures of the presentation page
├── .htaccess               # Sends every request into public/ when the document root is the project
├── INSTALL.md              # Installation guide
├── INSTALL.ru.md           # Installation guide in Russian
├── LICENSE                 # MIT License
└── nginx.conf.example      # Server block for nginx, kept in step with public/.htaccess by a test
```

The tree shows what a release archive carries. The site adds its cache, logs and backups to `storage/` as it runs.
The repository also holds development files, which a release leaves out.

---

## Development Notes

- New template work targets `core/classes/template.php`, the shared `$tpl` runtime object, and HTML files under `public/templates/*`.
- The modules `master` and `changelog` stay out of a release: they serve slaed.net.

For contribution rules and coding conventions, see [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Contributing

Contributions are welcome. Start here:

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- [SECURITY.md](SECURITY.md)

---

## Updates and Release Keys

A site updates itself from the panel, page "Updates": it learns of a new release once a day from
`slaed.net`, downloads it, verifies its signature and installs it in steps at the click of its administrator, with a
rollback of files, settings and database on any failure. A site accepts a release only under the signature of the
SLAED primary key, whatever server or page the archive came from. How releases are built, signed and served is
[docs/UPDATE.md](docs/UPDATE.md).

The factory keys of the core (`Update::PRIMARY` and `Update::RECOVERY` in `core/classes/update.php`) have these
fingerprints, the SHA-256 of the public key. Compare them before you trust an archive you received by hand:

| Key | Signs | Fingerprint |
|-----|-------|-------------|
| Primary | Releases and notes | `f842 cafa 9f62 d439 0079 5d48 1413 9fb2 127a dc1c de74 13e3 6b60 e137 ebee a574` |
| Recovery | Key statements only | `95e7 dc3c de9e 10a8 5583 7afd 67b3 1e30 6ac8 149e 64d2 64fa c57f 2b37 2655 b7d5` |

A key change reaches sites as a statement signed by the recovery key. This table always names the factory keys a
release ships.

---

## Documentation

The documentation is on **[slaed.info](https://slaed.info)** in English and on **[slaed.de](https://slaed.de)** in German:
installation, the admin panel, content, modules, themes and the REST API. Its sources are in
[website/src/pages](website/src/pages) and [website/src/de/pages](website/src/de/pages). The files below describe the code
for those who work on it.

| Document | Description |
|----------|-------------|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Current runtime architecture and request flow map |
| [docs/TEMPLATES.md](docs/TEMPLATES.md) | Template system, theme structure, theme contract and gates |
| [docs/WINDOW.md](docs/WINDOW.md) | Window canon: the one structure every dialog is built from |
| [docs/TESTS.md](docs/TESTS.md) | Testing and validation commands |
| [docs/PRINCIPLES.md](docs/PRINCIPLES.md) | Engineering principles |
| [docs/PERFORMANCE.md](docs/PERFORMANCE.md) | Performance architecture and optimization priorities |
| [docs/EDITORS.md](docs/EDITORS.md) | Pluggable Editor and Plugin system architecture |
| [docs/PARSER.md](docs/PARSER.md) | Content parsing: Markdown and the SLAED tags |
| [docs/NODE.md](docs/NODE.md) | Node: the one content module and its content types |
| [docs/POINTS.md](docs/POINTS.md) | Points: the reward balance of an account and its journal |
| [docs/RATINGS.md](docs/RATINGS.md) | Ratings: votes, their history and the aggregate of a target |
| [docs/UPDATE.md](docs/UPDATE.md) | Updates from the panel: releasing, signing, the master, installation, privacy |
| [docs/VERSIONS.md](docs/VERSIONS.md) | What each release changed |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution and coding rules |
| [SECURITY.md](SECURITY.md) | Security policy |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community standards |

---

## Support

- **Discussions EN:** [GitHub Discussions](https://github.com/SLAED-CMS/SLAED/discussions)
- **Forum RU:** [slaed.net/forum](https://slaed.net/forum)

---

## License

MIT License

See [LICENSE](LICENSE) for details.

---

## Author

**Eduard Laas**

- Website: [slaed.net](https://slaed.net)
- E-Mail: info@slaed.net
- Copyright © 2005 - 2027 SLAED

---

*SLAED CMS © 2005 - 2027 Eduard Laas. Released under MIT License.*
