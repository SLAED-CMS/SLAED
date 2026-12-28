# Versions

## 8.0.0

The first release of SLAED CMS 8. `setup.php` installs a new site; later releases reach the site through the page
"Updates" of the panel (`docs/UPDATE.md`).

- **Node** — typed content in one module. A new site gets sixteen types from the shipped profiles, and the panel
  creates more from a profile or from scratch (`docs/NODE.md`).
- **Site builder** — sections of pages, two menus, the header, the footer and the side blocks are set up in the panel
  beside the page itself, with a draft and the last ten publications (`docs/ARCHITECTURE.md`, "Layout Boundary").
- **Readable addresses** — every page has one address without an id, every other form of it answers one 301 and a
  deleted page 410 (`docs/ARCHITECTURE.md`, "Address Boundary").
- **Markdown** — texts are written in CommonMark with GFM, beside the SLAED tags (`docs/PARSER.md`).
- **Community** — comments with threads and a moderation queue, a forum, polls, private messages and favorites.
- **Points, ratings and extra fields** — a points journal with groups by points, ratings with their rules, own fields
  in the forms of the site (`docs/POINTS.md`, `docs/RATINGS.md`).
- **Panel** — a quick jump to every section and setting, a bell for what waits for a decision, a floating menu and a
  tab "Help" in every section.
- **Tools** — a scheduler, statistics without external scripts, server monitoring, mail with a queue and newsletters,
  logs, a file manager and database backups.
- **Security** — a random address of the panel, the ALTCHA captcha on the site itself, sign-in with Google and
  Microsoft, an hourly check that nothing outside `public/` is open to the web.
- **REST API** — `/api/v1/` with a live schema, extended by the modules.
- **Signed updates** — a site checks the signature of a release, installs it in steps and can go back
  (`docs/UPDATE.md`).
- **Themes** — `aurora` for the site and `admin` for the panel, both light, dark or by the system (`docs/TEMPLATES.md`).
- **Languages** — English, German, French, Polish, Russian and Ukrainian for the site, the panel and its help.
- **Requirements** — PHP 8.4 and newer, MariaDB 10.5.2 or MySQL 8.0.16 and newer.
