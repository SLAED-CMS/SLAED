# Sitemap

The section **Sitemap** manages the settings of the automatic generation of the file `sitemap.xml`, which helps search engines (Google, Yandex, Bing) index the content of your site more effectively.

---

## 1. Viewing and updating (the tab "Home")

On top stand the tiles "The total number of files", "General size of files" and "Links". Under them the row "Address" shows the address of the map for search engines. Then comes a row for each map file with the date, the size and the number of links. Below stands a preview of the code of the file `sitemap.xml`.

The button **Update** builds the map at once, without waiting for the schedule. On success the panel answers "Changes were saved successfully." The build is run by the scheduler job `sitemap`, so in some cases the map is not rebuilt. Then a message of the job in English stands above the page.

| Message | What happened |
|---|---|
| `Scheduler is disabled` | The scheduler is off |
| `An update is being installed` | An update is being installed |
| `Job is already running` | The job is already running |
| `Sitemap has no modules selected, the existing map was left untouched` | No module and no content type is ticked in the settings. The ready map stays as it is |
| `Sitemap storage directory is unavailable` | The folder `storage/sitemap` for the data of the map page could not be created |
| `Sitemap generation failed` | The build broke off. The cause is written to the site log, and the files begun are deleted |

The same job builds the map on schedule. At each run it looks into the settings. The map is built when the automatic generation is on and the file `sitemap.xml` is older than the set interval. An empty or missing file counts as outdated.

What the build does:

- writes the file `sitemap.xml` to the root of the site
- writes the address of the map into `robots.txt`
- prepares the data of the page "Sitemap", if it is on in the settings

---

## 2. The design template (the tab "Template")

The XSL template gives `sitemap.xml` a good-looking view for people who open the file directly in the browser. The template means nothing to search robots. You can change it or turn it off completely in the settings.

Only an administrator with full access sees and saves the tab. The browser runs the template at the address of the site, so editing it equals a right to the whole site. An administrator with only the right to the sitemap does not see the tab, and the direct address leads to the home tab with the message "Access Denied".

The file `storage/sitemap/sitemap.xsl` is written with a version. If it was changed while the editor was open, the saving is refused, and your text stays in the form. The panel answers "The file changed after it was opened, so nothing was written. Saving again overwrites the change of the other writer." An empty template is not saved. The panel answers "The field with the text Is left empty!", and the file stays as it was.

The template is attached to the map when it is built. For this the XSL setting must be on, and the template file must exist. After editing the setting press "Update" on the home tab.

---

## 3. Preferences

The form consists of five windows: **Contents** (the modules, the content types and which links to generate), **Map file** (the automatic generation, its interval, XSL, the map on the site and the number of category pages in it), **Update frequency**, **Priority** and **Modification date**.

| Parameter | Description |
|---|---|
| **Modules** | Tick the modules whose pages should go into the map. The forum gives the topics open to guests. The surveys give the polls their page shows, and the module `account` the profiles of users. The other modules give only the address of their page |
| **Content** | Tick the content types that should go into the map. The tick is kept in the settings of the type itself. A type that is off does not get into the map |
| **Generate a link to the home?**, **Generate the links for the modules?**, **Generate links to the category?**, **Generate links to publications?** | Which addresses to write into the map file. Together with the modules, the separate pages of the site that are not forbidden from indexing go into the file |
| **Update frequency** | A hint for search engines about how often the page is updated (an optional attribute). It is set separately for the home page, modules, categories and publications. With "No" the attribute is not written to the file |
| **Priority** | The importance of pages in indexing. The recommended scale: Home → `1.0`, Sections → `0.9`, Categories → `0.8`, Publications → `0.7`. With `0` the attribute is not written to the file |
| **The time interval between updates of the map file in hours** | How often the system regenerates the file automatically |
| **Automatic generation and updating of the map file?** | "Yes" lets the scheduler job rebuild the map on schedule. With "No" only the button "Update" builds the map |
| **To specify the last modified date** of the home page, modules, categories or publications | Whether to add the attribute `lastmod` to a URL (optional). For the home page, modules and categories it is the day the map was built, and for publications the date of the publication itself |
| **Use the design template for the XSL map file?** | Whether to attach the visual template from the tab "Template" |
| **Create a regular structure card to view on the website?** | Build the data of the page "Sitemap". It holds the sections, their categories and the fresh pages of each category. The module `sitemap` shows the page, so turn it on in the section "Modules". With "No" the page data are not updated, and it shows what was gathered at the last build with "Yes" |
| **Pages of a category in the map on the website** | How many fresh pages to show in each category. The link "More" adds the rest right on the map page, 50 rows per press. 5 by default |

The tick of a content type is written into the settings of the type itself. If this type was changed in another window during the edit, its tick is not written, and the panel names the type. The other settings are already saved by then. Reload the page and set the tick of the type again.

---

## The page "Sitemap" on the site

The page shows the sections of the site in windows. The window of a section holds its categories. A category unfolds with a press and shows its fresh pages, and the link "More" adds the rest. Pages without a category stand in the window at once.

The header of the page holds the numbers of sections, categories and pages and the time of the last build. The button "Expand" unfolds all categories at once, and "Collapse" closes them. The field "Search" leaves on the page the sections, categories and pages whose names hold the typed text. While the page data are not gathered, an empty screen stands in place of the windows.

---

## Setting up robots.txt

The build of the map writes the line with the address of the map into `public/robots.txt` itself:

```
Sitemap: https://your-site/sitemap.xml
```

If `robots.txt` already has a line `Sitemap:` for the file `sitemap.xml`, the build replaces it with the current address. Otherwise the line is added at the end of the file.

You can edit `robots.txt` in the section **File Manager** → the tab **System**, the link `public/robots.txt`.

---

> [!IMPORTANT]
> Links in the sitemap are generated **only for modules active for viewing by all visitors**. Check the visibility settings of modules in the section "Modules". Categories closed to guests do not get into the map.

> [!NOTE]
> **Technical limits of the format.** One map file holds 50 000 addresses. When there are more addresses, the build splits the map into the files `sitemap-1.xml`, `sitemap-2.xml` and so on, and `sitemap.xml` becomes their index. A part of 10 MB or more is compressed into `.gz`, if the server can do it.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value.

| Field | From | To |
| --- | --- | --- |
| The time interval between updates of the map file in hours | 1 | 8760 |
| Pages of a category in the map on the website | 1 | 1000 |
