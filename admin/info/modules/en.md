# Modules

The section **Modules** manages the applications of your CMS. It controls all connected system and third-party modules (the sections of the site). Here you decide which functions of the site work, who may open them and how the design is built around them (side blocks). Only an administrator with full access opens this section.

> [!TIP]
> **Automatic scanning:** SLAED CMS is an open system with a modular architecture. If you download a third-party module or write your own, copy its folder whole into the folder `modules/` on the server. Then open this section. The system finds the folder itself, writes the module into the registry of modules and reports it above the list. New content modules are registered **switched off**, and they must be switched on by hand (see the field "Status"). If the folder of a module is deleted from the server, the system removes its registration automatically as well.

Notices above the list tell what the check found:

* **"New modules found"** — the listed modules are written into the registry. A module of the site is written switched off, a section of the panel switched on.
* **"Deleted modules"** — the listed modules are not on the server, and their entries are removed from the registry together with their settings.
* **"Duplicate modules found"** — a section of the panel and the folder of a module have the same name. Rename one of them.
* **"An error occurred while writing the file!"** — the registry of modules could not be saved, and the findings will show again at the next visit.
* **"A configuration operation was interrupted. New configuration saves are refused until it is restored."** — an earlier save of the settings broke off, and the registry is not written. First restore the configuration in the section "Preferences".

---

## 1. Home (the list of modules)

The tab "Home" holds the registry of all working modules.
The list **Type** in the top bar chooses what to show. **All** shows every module. **Users** keeps only the content modules of the site, **Administration** only the sections of the control panel. The sections of the panel come first in the list, then the modules of the site, and inside each part they go by system name.

### Columns of the list

* **No.** — the number of the row in order.
* **Name** — the localized title of the module (from a language constant) with an icon of its type. The icon "person with a gear" marks a section of the panel, the icon "people" a content module of the site. The icon `(i)` before the name stands at a module hidden from the block of modules. Its hint says "Hidden in the modules block".
* **Module** — the system name of the module (the name of its folder).
* **Access** — who sees the module: "All visitors", "Registered users only" or "Administrators only".
* **Group** — the group the module is open to, or "None".
* **Status** — whether the module is on or off.
* **Options** — the button with three dots opens the actions (see below).

### Options (actions)

In the column **Options** the button with three dots of each module opens the actions. The basic actions:

* **Full editing** — opens the form of the settings of the chosen module (see part 2 below).
* **Activate / Deactivate** — a quick switch of the status of the module right in the list. The icon in the column "Status" changes at once, a notice with "Undo" shows at the bottom, and the write leaves after 10 seconds. The icon itself is not clickable.

The same switch stands in the menu "…" of each section in the side menu of the panel and on the cards of the home page. There it works at once and without a question: the lamp goes out, the section dims, and a notice with "Undo" shows at the bottom. The write into the registry of modules leaves after 10 seconds (or when you leave the page), and until then "Undo" brings everything back.

A section of the panel that is off leaves the home page of the panel, the side menu, the floating menu and the quick jump Ctrl+K. An administrator with full access still opens it by its address, and it is switched on again in this list. The section "Modules" cannot be switched off, so it has no switch. The fields "Who can see this?" and "Users of the group" are not for a section of the panel, they are settings of the modules of the site.

Two levels must be told apart. The system keeps the **registry of modules** itself (which modules are installed and their settings) in its own settings file `config/modules.php`, not in the database. But many content modules (such as "News", "Order form" or "Forum") keep their content in **tables of their own** in the database. To manage the tables of such modules, the menu "Options" adds actions:

* **Install database tables** — creates the tables of the module in the database. The action is there only while the module has no tables yet.
* **Delete database tables** — deletes the tables of the module from the database for good, with all data kept in them. The action stands in place of the installation once the tables exist.
* **Update database tables** — brings the tables to the new version of the module. The action is there for a module that ships such an update.

Each of the three actions asks for a confirmation first. After it runs, a report stands above the list. It names the action and the module and gives one line for each step: "Table: name - OK" or "Table: name - Error". One table can stand in several lines. "Error" without a name means that the folder of the module has no installation file.

While the tables of such a module are not installed, its section in the panel does not open. Any of its pages, the help included, shows the hint "The tables of this module are not installed" with the name of the needed action.

---

## 2. The form of a module

The menu **Options** → **Full editing** opens the form of the settings of the chosen module. You can set these parameters:

1. **Language** — a language constant (such as `_NEWS`) that serves as the localized title of this module across the site (in menus and navigation).
2. **Icon** — the icon of the module from the set Bootstrap Icons, shown in the system blocks and menus of the administration. The button **Choose icon** picks the icon (a window with a search through the whole set). The icon is kept as a class name (such as `newspaper` or `puzzle`), not as an uploaded file. If the name is not recognized, the default icon `puzzle` applies.
3. **Status** — the main switch `Yes / No`. The address of a module that is off answers visitors with the error 404. An administrator with full access and an administrator with the right to this module open it even when it is off.
4. **Who can see this?** — the access rights of the module:
   * *All visitors* — the section is fully open.
   * *Registered users only* — the section is closed to guests (it requires signing in). A guest sees an invitation to register in its place.
   * *Administrators only* — the section is fully hidden on the site and serves internal needs. An administrator with full access and an administrator with the right to this module open it. The others see the message "Sorry, this section of the site is for administrators only."
5. **Users of the group** — if "Registered users only" is chosen above, the module can be opened to one group only. A user must belong to a special group. A point group lets in everyone who has at least its points. The site answers the others "This module is available only to the user group" and names the group. "None" opens the module to all users. With another value of the field "Who can see this?" the group is not saved.
6. **Side blocks** and **Centre blocks** — two separate lists that control the blocks on all pages of this module. The list of side blocks offers "Left and right", "Left only", "Right only" or "Off". The list of centre blocks offers "Top and bottom", "Top only", "Bottom only" or "Off". This way the working area can grow. For example, for the module **Forum** it helps to turn off the side blocks, so that they do not narrow it. These two lists also work on the page of the module in the site builder, because that page has no columns of its own.
7. **Show in the modules block?** — the switch `Yes / No` that tells the system block `blocks/modules.php` whether to show a direct link to this section in the list of modules of the site. The block never shows visitors a module that is off or a module for "Administrators only", whatever the value. To an administrator with the right to the module the block shows them under the main list, in the groups "Inactive modules" and "Administration". The modules with the value "No" stand there too, in the group "Invisible modules".

The button **Save** writes the form and returns to the list with the same filter "Type". The panel answers:

* "Changes were saved successfully." — the settings are written.
* "An error occurred while writing the file!" — the registry of modules could not be saved, and the settings of the module stay as they were.
* "A configuration operation was interrupted. New configuration saves are refused until it is restored." — an earlier save of the settings broke off, and nothing is written.
* "Security token mismatch!" — the form is out of date. Reload the page and repeat.
