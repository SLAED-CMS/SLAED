# SLAED CMS 8.0

[![PHP Version](https://img.shields.io/badge/PHP-8.4%2B-slateblue.svg)](https://www.php.net/)
[![MariaDB](https://img.shields.io/badge/MariaDB-10.5.2%2B-1F305F.svg)](https://mariadb.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0.16%2B-00758F.svg)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Status](https://img.shields.io/badge/Status-Alpha-orange.svg)

**A free system for building websites. Developed since 2005.**

With SLAED CMS you build a website and manage it in the browser, without programming.
It suits a news site, a community with a forum or a company site.
See it live: [slaed.net](https://slaed.net) runs on SLAED CMS 8.0.

> [!IMPORTANT]
> Version 8.0 «Phoenix» is in open alpha testing. Try it on a test site, not on a live one.

## Try It

1. [Download the alpha](https://slaed.net/slaed-8.0.0.zip), a ZIP of about 68 MB
2. Check that your hosting has PHP 8.4 or newer and MySQL 8.0.16+ or MariaDB 10.5.2+
3. Install it as the guide says: [in English](INSTALL.md), [по-русски](INSTALL.ru.md)

Questions go to the [forum](https://slaed.net/forum) (RU) and to [GitHub Discussions](https://github.com/SLAED-CMS/SLAED/discussions) (EN).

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
> At the end it deletes itself; a site that is already installed is refused.

---

## System Requirements

- **PHP:** 8.4+
- **Database:** PDO MySQL-compatible server (MySQL 8.0.16+ or MariaDB 10.5.2+), InnoDB; MySQL 8.4 or MariaDB 10.11 and newer recommended, since MySQL 8.0, MariaDB 10.5 and 10.6 are out of upstream support
- **Web Server:** Apache or LiteSpeed with `mod_rewrite`, or nginx with the `server` block of `nginx.conf.example`; another PHP-capable server (IIS, Caddy) needs a rule of its own that sends every path that is no file or folder to `index.php`. Readable addresses are the only form of a page address and cannot be turned off
- **Extensions:** `composer.json` requires PDO, JSON, mbstring, GD and cURL. Sodium, Fileinfo, Zip and Zlib are declared under `suggest`. Without Sodium the core verifies the signature of an update in pure PHP, about a tenth of a second per check; without the other three the upload service falls back to its own structural validators. SMTP over TLS uses OpenSSL and the Sendmail transport uses `proc_open`. The installer does not go on while PDO MySQL, JSON, mbstring, GD or cURL is missing; a missing Zip or Zlib only gets a warning row, and the archives of that kind stay off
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
   content types, names the address of the panel and deletes itself.

The installer creates the tables from `storage/update/sql/table.sql` and `storage/update/sql/insert.sql`. Both carry
the placeholders `{prefix}`, `{engine}`, `{charset}` and `{collate}`, so neither can be imported by hand.

### Document Root and Web Server

The browser may reach the folder `public/` and nothing else. It holds the entries (`index.php`, `admin.php`,
`setup.php`), `.htaccess`, `robots.txt`, `error.html`, the sitemap files, `templates/` and
`plugins/`. Everything else stays outside: the code in `core/`, `modules/`, `admin/`, the settings in `config/`, the
logs and database backups in `storage/`, and every uploaded file in `uploads/`. The files of the public folders of
`uploads/` (avatars, `all/`, `layout/` and `presentation/`) are still served at `/uploads/...` by `index.php`; the files of a
content type, the forum, the private messages, the profiles and the poll comments only through the checked route of
the text that names them. The system job `selfcheck` proves every hour that nothing outside `public/` is reachable.

The installer records the mode it found as `webroot` in `config/global.php`: `public` when the document root is
`public/`, `project` when it is the whole project.

**Root on `public/` (recommended, any server).** Point the document root of the domain at `<project>/public`.

- Apache and LiteSpeed need nothing more than `AllowOverride All` and `mod_rewrite`: `public/.htaccess` carries the rules.
- nginx does not read `.htaccess`. The project ships `nginx.conf.example`: copy its `server` block and adjust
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
# or, with the account in the group of the folder
chmod -R 775 config/ storage/ uploads/
```

Where PHP runs under your own account, as on most shared hosting, nothing has to change. Use `777` only when the host
leaves no other way, as it lets every account on the server write there.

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
- **Editors / JS Plugins:** `Editor` class in `core/classes/editor.php`, pluggable editor system under `public/plugins/editors/` (bundled drivers: ckeditor, codemirror, plain, tinymce, toastui); additional plugins: altcha, highlightjs, htmx, presentation, tablesort, system
- **Content Parsing:** `Parser` class in `core/classes/parser.php`
- **Security Helpers:** `getVar()`, `getSiteToken()`, `checkSiteToken()`, `getPassHash()`, `checkPassHash()`
- **Languages:** 6 bundled locale files in `lang/`

---

## Features

### Core

- Modular frontend and admin architecture
- Multi-language support
- User groups, roles, and permissions
- Prepared-statement database layer
- Runtime storage directories under `storage/`, including cache, logs, captcha,
  counter, GeoIP, sitemap, and backup data
- Central frontend head assembly through `setHead()` and final page rendering through `setFoot()`
- Runtime-generated sitemap data under `storage/sitemap/`

### Content and Modules

- Typed content through Node, forum, account, search, and other modules
- WYSIWYG editor integrations
- File uploads and media handling
- RSS, SEO metadata and statistics modules

### Themes

Bundled themes currently present in the repository:

- `templates/admin`
- `templates/aurora`

`templates/aurora` is the bundled frontend theme in the current repository. Both themes carry a local copy of Bootstrap Icons under `assets/vendor/bootstrap-icons/` — the icon stylesheet and its WOFF2 font, nothing else of Bootstrap. Icons are rendered through the theme's `fragments/bootstrap-icon.html`.

### Routing and Entry Flow

Every page has one readable address without an id — `/files`, `/files/adaptivnyi-shablon-pure`, `/forum/modul-poiska`, `/users/eduard` — kept in the registry `_routes`; `index.php` resolves the path into the `go`, `name`, `op`, and optional `file` parameters it routes by, and every other form of a page answers one 301 to its address. Standard module requests resolve to `modules/<name>/<file>.php`, while special direct flows include RSS, OpenSearch, XSL, generated CSS, generated JavaScript, and numeric helper endpoints.

The path is cut before the database connects, at the top of `core/security.php`: a path of `index.php` of up to five words of `[A-Za-z0-9_-]` goes on to the resolution of `index.php`, any other one, a `*.html` address included, gets the 404 page; a path after another script (`/admin.php/x`) answers 301 to that script with the same query. `docs/ARCHITECTURE.md`, "Address Boundary", describes the registry, the parsing, the building and the redirect. A request under `uploads/` that the light path does not serve answers 410.

Admin requests enter through `admin.php`, which loads `admin/index.php` and then resolves admin handlers from `admin/modules/*.php` and `modules/*/admin/`.

### SEO and Head Assembly

Frontend SEO data is assembled centrally in `core/system.php` through `setHead()`.

Confirmed current behavior:

- canonical URLs are built centrally from normalized route parameters
- `setHead(['canon' => '...'])` overrides the automatic canonical URL
- `setHead(['robots' => 'noindex, follow'])` overrides the default robots meta value
- Open Graph and schema URL fields are built from the same central URL logic

---

## Project Structure

```text
SLAED/
├── .github/               # Forms of GitHub issues and discussions
├── admin/                 # The panel
│   ├── index.php          # Panel runtime, entered from public/admin.php
│   ├── update.php         # Light mode while the database steps of a new version are pending
│   ├── info/              # Help of every panel page, in Russian
│   ├── lang/              # Panel texts in six languages
│   └── modules/           # The 22 core pages of the panel
├── blocks/                # Blocks of the site: menu, login, search, forum, voting and others
├── config/                # Settings, one file per area; the installer writes db.php
├── core/                  # Core runtime
│   ├── access.php         # IP allowlist and basic auth for third-party admin tools
│   ├── admin.php          # Shared helpers of the panel
│   ├── apply.php          # Executor of an update installation
│   ├── gate.php           # The gate every entry passes before the core
│   ├── helpers.php        # Builders of forms, lists, pagers, windows and editors
│   ├── monitor.php        # Server monitor: CPU, memory, network, disk, logs
│   ├── rescue.php         # Rollback of a failed update installation
│   ├── security.php       # Path cut, database, session, user and admin context, input, tokens
│   ├── stream.php         # Upload root and the light path of the public upload folders
│   ├── system.php         # Main bootstrap/runtime layer
│   ├── user.php           # Comments, forum, private messages, favorites, profiles
│   ├── version.php        # Version and code name
│   └── classes/
│       ├── api/           # The connector /api/: router, input, limits, errors, services
│       ├── node/          # Node: typed content, its queries, views and extensions
│       ├── editor.php     # Pluggable editor system
│       ├── parser.php     # Markdown parser with the SLAED tags
│       ├── pdo.php        # Database class
│       ├── template.php   # Template runtime
│       ├── update.php     # Signed updates: manifests, keys, database steps
│       └── ...            # access, backup, cache, captcha, comment, feed, field, filemanager, geoip,
│                          # layout, logger, mail, oauth, point, privat, quick, rating, route, signature, upload
├── docs/                  # Architecture and subsystem documentation
├── lang/                  # Site texts in six languages: de, en, fr, pl, ru, uk
├── modules/               # Site modules; most carry a panel page (admin/) and texts (lang/)
│   ├── node/              # Typed content: 16 bundled type profiles and layout sections
│   └── ...                # account, changelog, contact, forum, master, presentation, recommend, rss,
│                          # search, sitemap, users, voting
├── public/                # The document root: the only part a browser reaches
│   ├── demo/              # Design stand of the themes
│   ├── phoenix/           # Standalone presentation package
│   ├── plugins/           # Editors and JS plugins
│   ├── templates/         # Themes admin and aurora
│   ├── .htaccess          # Rewrite rules of the document root
│   ├── admin.php          # Admin entry point, runs admin/index.php; the installer and the security section rename it
│   ├── error.html         # Server page for 502 and 504
│   ├── favicon.ico
│   ├── index.php          # Frontend entry point, the light path of uploads included
│   ├── robots.txt
│   ├── setup.php          # Installation entry point, deletes itself at the end
│   └── update.php         # Owner's tool: migrates the data of a 6.x site into 8.0
├── storage/               # Data of the site outside the document root
│   ├── geoip/             # GeoIP databases of countries and networks (ASN)
│   ├── sitemap/           # Style sheet of the sitemap and the generated sitemap data
│   ├── update/sql/        # Tables and starting content the installer creates
│   └── ...                # Created at runtime: cache, logs, counter, backup, captcha, layout, update/client
├── tests/                 # PHPUnit: unit tests, fixtures, support and validation tests
├── tools/                 # Release build and signing, audits, gates, screenshot rig, git hook
├── uploads/               # Uploaded files, outside the document root; only presentation/ ships
├── .htaccess              # Rewrites every request into public/ when the document root is the project
├── nginx.conf.example     # Server block for nginx, kept in step with public/.htaccess by a test
├── INSTALL.md             # Installation guide
├── INSTALL.ru.md          # Installation guide in Russian
├── LICENSE                # MIT
└── composer.json, ...     # Development: Composer, npm, PHPUnit, PHPStan, PHP-CS-Fixer
```

A release archive carries only what a site runs. It leaves out `.github/`, `docs/`, `tests/`, `tools/`, `public/demo/`,
`public/phoenix/`, `public/update.php` and the modules `master` and `changelog`; of the files of the root it keeps
`.htaccess`, `nginx.conf.example`, `INSTALL.md`, `INSTALL.ru.md` and `LICENSE`.

---

## Development Notes

SLAED CMS is a modular content management system with a current PHP runtime, a PDO-backed database layer, multi-language support, and an actively evolving template stack.

The repository entrypoints and active runtime files currently include:

- `index.php` for frontend routing
- `admin.php` for the admin entry runtime
- `setup.php` for installation
- `core/system.php` as the main frontend bootstrap
- `core/admin.php` as the shared admin runtime helper layer
- `core/classes/pdo.php` as the database wrapper
- `core/classes/template.php` as the active template runtime

Notes for new work:

- New template work targets `core/classes/template.php`, the shared `$tpl` runtime object, and HTML files under `public/templates/*`.
- Current theme directories are `admin` and `aurora`.
- Current module directories are `account`, `changelog`, `contact`, `forum`, `master`, `node`, `presentation`, `recommend`, `rss`, `search`, `sitemap`, `users`, and `voting`; `master` and `changelog` stay out of a release.

For contribution rules and coding conventions, see [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Contributing

Contributions are welcome. Start here:

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- [SECURITY.md](SECURITY.md)

---

## Updates and Release Keys

A site updates itself from the panel, page "Обновления": it learns of a new release once a day from
`slaed.net`, downloads it, verifies its signature and installs it in steps at the click of its administrator, with a
rollback of files, settings and database on any failure. A site accepts a release only under the signature of the
SLAED primary key, whatever server or page the archive came from. How releases are built, signed and served is
[docs/UPDATE.md](docs/UPDATE.md).

The factory keys of the core (`Update::PRIMARY` and `Update::RECOVERY` in `core/classes/update.php`) have these
fingerprints, the SHA-256 of the public key; compare them before you trust an archive you received by hand:

| Key | Signs | Fingerprint |
|-----|-------|-------------|
| Primary | releases and notes | `f842 cafa 9f62 d439 0079 5d48 1413 9fb2 127a dc1c de74 13e3 6b60 e137 ebee a574` |
| Recovery | key statements only | `95e7 dc3c de9e 10a8 5583 7afd 67b3 1e30 6ac8 149e 64d2 64fa c57f 2b37 2655 b7d5` |

A key change reaches sites as a statement signed by the recovery key; this table always names the factory keys a
release ships.

---

## Documentation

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
- Copyright © 2005 - 2026 SLAED

---

*SLAED CMS © 2005 - 2026 Eduard Laas. Released under MIT License.*
