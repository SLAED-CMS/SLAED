# Testing Guide

All commands in this document must be run from the project root.

## Tooling
The repository currently ships with:
- PHPUnit
- PHPStan
- PHP-CS-Fixer
- PHP syntax checks via `php -l`
- browser audit scripts backed by Playwright and Chrome Remote Interface

Configuration files:
- `phpunit.xml`
- `phpstan.neon`
- `.php-cs-fixer.dist.php`
- `package.json`

Composer scripts currently present in `composer.json`:

- `composer test`
- `composer test:fast`
- `composer test:release`
- `composer analyse`
- `composer quality`

NPM scripts currently present in `package.json`:

- `npm run browser:audit`
- `npm run browser:inspect`
- `npm run browser:attach`
- `npm run ui:gates`
- `npm run ui:before`
- `npm run ui:after`
- `npm run ui:label`
- `npm run ui:hooks`
- `npm run perf:frame`

The `ui:*` scripts are the theme gates; [TEMPLATES.md](TEMPLATES.md) carries the
full table of what each one checks. `tools/hooks/pre-commit` runs the fast set
on every commit that carries a file able to move a count. `perf:frame` measures
the cost of a frame, as [PERFORMANCE.md](PERFORMANCE.md) describes.

It is enabled per machine, not per repository: `core.hooksPath` lives in
`.git/config`, which a clone and a pull both leave behind. `npm install` sets it
through `postinstall`, and `npm run ui:hooks` sets it by hand. Skip a single
commit with `SLAED_SKIP_GATES=1`. The hook stops with a named reason when `php`
is not on the PATH of the shell git runs hooks in or when `vendor/` is absent -
a gate that steps aside when its tools are missing is the failure it exists to
catch.

## Installation
Install dev dependencies first:

```bash
composer install
```

If Composer is not in PATH:

```bash
php composer.phar install
```

If you use the Composer scripts instead of direct binaries, they resolve to the current repository toolchain defined in `composer.json`.

## A Site For The Tests
The suite `Unit` boots the real core, so the folder it runs in has to be an installed site with content. A fresh clone
becomes one with a single script:

```bash
PHP_CLI_SERVER_WORKERS=4 php -S 127.0.0.1:8080 -t public &
SLAED_SITE_DB='127.0.0.1|root|password|slaed_tests' php tests/Support/setup_site.php http://127.0.0.1:8080
```

The script creates the database, walks through `setup.php` as a browser does and adds the members, polls and comments
the tests look for. It switches the daily check of a new version off and brings the files of the installer back from
git. A folder with `config/db.php` is a site already, and the script refuses it. Leave the server on while the tests
run, because some of them ask the site.

PHP on Windows answers one request at a time and ignores `PHP_CLI_SERVER_WORKERS`. Start a second server on another
port there and name its address as the second argument. A web server whose document root is `public/` does as well.

The installation writes its settings into `config/`. Keep them out of a commit made in that clone.

GitHub Actions (`.github/workflows/ci.yml`) installs a site the same way on Linux and runs both suites whole, the group
`release` included, on PHP 8.4 and 8.5 with MariaDB.

## Core Commands

### PHPUnit
```bash
vendor/bin/phpunit
```

### PHPUnit In Parallel
```bash
vendor/bin/paratest --processes=8 --order-by=duration,reverse --exclude-group=release
```

The suite through ParaTest (`composer test:fast`): one test class per worker,
the longest classes first by the durations PHPUnit keeps in `.phpunit.cache`, about
four times faster than the serial run. It leaves out the group `release`: the clean
installation (`NodeProfileTest`), the installation of a package (`UpdateApplyTest`)
and the data update of `public/update.php` (`UpdateSiteTest`, `PrivatMigrationTest` and
the units `Update{Archive,Attach,Config,Fields,Mails,Points,Ratings,Text}Test`), which
copy the tree or a site and walk it over HTTP. `composer test:release` runs that group
alone; the serial `vendor/bin/phpunit` runs everything. Every probe that creates its own disposable
database and scratch runs alongside the others; a probe started without a scratch
of its own shares the database of the stand, so `tests/Support/probe_boot.php`
lines such probes up on one lock. A test class must therefore stand alone: what
it calls it stubs or loads itself, never relying on a class that ran before it.
A class that memoizes its probe keeps the raw answer in `self::$outs` before any
assertion, so a probe that fails costs its class one run, not one per test.

### PHPUnit By Suite
```bash
vendor/bin/phpunit --testsuite Unit
vendor/bin/phpunit --testsuite Validation
```

### PHPUnit By File
```bash
vendor/bin/phpunit tests/Unit/PasswordHashTest.php
```

### PHPStan
```bash
vendor/bin/phpstan analyse
```

### PHP-CS-Fixer Dry Run
```bash
vendor/bin/php-cs-fixer fix --dry-run --diff --using-cache=no --config=.php-cs-fixer.dist.php <paths>
```

### PHP-CS-Fixer Apply
```bash
vendor/bin/php-cs-fixer fix --using-cache=no --config=.php-cs-fixer.dist.php <paths>
```

### Unused Code Audit
```bash
php tools/unused.php
php tools/unused.php --only=func
php tools/unused.php --only=const
php tools/unused.php --only=var
```

Lists the plain functions of `core/*.php`, the language constants and the local variables that nothing uses, each with
the file and line of its definition. It is a token scan run by hand, never by PHPUnit or the commit hook, and it always
exits 0: a name reached only through a string built at run time reads as unused, so a name goes only after a search of
the whole repository.

### Syntax Check
```bash
php -l path/to/file.php
```

### Browser Audit
```bash
npm run browser:audit
npm run browser:inspect
npm run browser:attach
node tools/browser-audit.mjs --as admin --axe "/admin.php?name=comments"
```

`--as admin` or `--as site` signs in through the form of `tools/ui-shots.json` with `SLAED_UI_USER` and
`SLAED_UI_PASS`, and a path starting with `/` is read from its `base`. `--axe` runs `axe-core` against WCAG 2.2 AA
after load and reports one finding per broken rule. In Git Bash set `MSYS_NO_PATHCONV=1`, or the path becomes a file.

### Theme Independence Audits

`TemplateValidationTest` discovers installed frontend themes dynamically, validates each theme's local runtime directories and CSS files, rejects cross-theme includes/assets, and requires non-zero PHP and template reference counters. Its mixed Windows/POSIX path cases protect the reference scan from silently becoming vacuous.

### CSS Normalization Verification

CSS formatting must be verified per file with a parser-normalized, comment-independent token stream. Record line and comment counts, before/after SHA-256 hashes, property value changes, and removed selectors. Formatting and adjacent-rule consolidation are separate diffs: consolidation additionally compares the flattened at-rule, selector, and declaration stream and checks computed styles against captured DOM at desktop and mobile viewports.

The `admin` and `aurora` reports are independent. Never compare token values, selector inventories, or computed styles across themes.

### Theme Browser Route Matrices

Admin coverage includes login, dashboard/menu grid, module list/searchbox, config forms, monitor charts, voting tables, message/error UI, and desktop/mobile responsive states. Authenticate through the real admin form before checking protected routes.

Frontend coverage includes home and presentation page, voting page/widget, search, account forms, forum list/topic, category list, message/error UI, and desktop/mobile responsive states. Record HTTP status, console/page errors, failed resources, screenshots, and relevant DOM or computed-style assertions. Static fixture rendering alone is not a browser check.

### SEO HTTP Audit
```bash
php tools/seo-audit.php https://slaed.loc
php tools/seo-audit.php https://slaed.loc '/index.php?name=presentation'
```

The default audit discovers one current detail URL for each active content module from its landing page. Additional installation-specific routes may be passed as further arguments. The audit fails on HTTP errors, a missing or duplicate `H1` inside `main`, a heading level that deepens by more than one step, invalid JSON-LD, a missing schema type, an invalid canonical, an Open Graph URL mismatch, or an indexability mismatch. Each route report includes the full `main` heading sequence.

## PHPUnit Layout
`phpunit.xml` defines two suites:

### Unit
Directory:
- `tests/Unit`

One file per feature, named for it: `Comment*`, `Backup*`, `FileManager*`, `Mail*`, `Node*`, `Route*`, `Update*`,
`Upload*`. Pick the one that holds a change by its name or by a search for the function in `tests/Unit/`.

`ScreenSweepTest` opens every section of the panel, every module and every file of `blocks/` once over real requests
and fails when a page breaks or writes an error. It reads its lists from the tree, so a new section, module or block
is covered without a new test.

The updater tests and what each holds are listed in `docs/UPDATE.md`, "Tests". A test run trusts the test keys of
`tests/Fixtures/update/` through `UPDATE_KEYS`, which `tests/Support/test_keys.php` defines before the core.

Contract tests (`CommentNotifyTest`, `CommentReadTest`, `CommentStateTest`, `CommentTargetTest`,
`CommentThreadTest`, `CommentTrustBoundaryTest`, `CommentWriteTest`, `FeedTest`, `FieldViewTest`, `ForumRightTest`,
`GeoipReaderTest`, `InputFilterTest`, `InputVarContractTest`, `ListPortionTest`, `StatsContractTest`,
`VotingViewTest`) drive
production code through `tests/Support/contract_probe.php`, which boots the real
core in an isolated CLI process per scenario. Prefer that route over copying an algorithm into a test:
a replica drifts silently away from the functions it claims to cover.

### Validation
Directory:
- `tests/`

Excludes:
- `tests/Unit`
- `tests/bootstrap.php`

| Test | Holds |
|---|---|
| `PhpFileFormatTest` | the syntax, encoding, line endings, comments and line length of every PHP file of the tree |
| `TextFileEncodingTest` | the encoding of every other text file: HTML, CSS, JS, Markdown, SQL, JSON, YAML, SVG |
| `SecurityValidationTest` | no superglobal in an SQL statement, an `include` or a shell command, no `eval()` on a variable, no deprecated API |
| `InsertValidationTest` | every `INSERT` of the code and of `insert.sql` fits its table: required and unknown columns, the number of values |
| `LanguageValidationTest` | six locales with the same constants, and in each value the placeholders of its Russian original |
| `ModuleStructureTest` | `index.php`, its guard against a direct call, the panel part, unique function names |
| `BlockValidationTest` | the names of the files of `blocks/`, no `eval()` and no shell command in them |
| `ConfigValidationTest` | the required files of `config/`, the parameters of `db.php`, an array from every file |
| `TemplateValidationTest` | conditionals, HTML structure and references of the templates, independent themes |
| `ErrorPageContractTest` | the error pages |
| `SchemaConventionTest`, `SchemaUpdateValidationTest` | the columns of `table.sql` and the statements of the update |
| `SeoSemanticsValidationTest` | the head fragments, the default JSON-LD and the headings |

## Recommended Order
For focused code work:
1. run `php -l` on changed PHP files
2. run relevant PHPUnit
3. run `phpstan analyse` when the change touches shared logic
4. run PHP-CS-Fixer dry-run on changed paths when style is relevant
5. run browser audit scripts when the change touches browser behavior, frontend
   rendering, or live UI flows

## Notes
- test names such as `ViewBridgeSmokeTest` are repository filenames
- the runtime target is `Template`, not `View`
- run only relevant checks, but never claim a check that was not run
