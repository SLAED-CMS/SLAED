# Language editor

The module **Language editor** manages the languages of SLAED CMS. It translates every system message, button and text of the interface right from the panel, with no need to edit the `.php` files of the engine by hand. Only an administrator with full access opens this section.

---

## 1. Home (the list of modules)

The tab "Home" holds a table of all modules and system parts of the site that can be translated. It lists the core and the modules that have a page of their own on the site. The modules go in the alphabetical order of their system names.

* **No.** — the number in order. (Number 1 is always the core `System`.)
* **Name** — the public name of the module in the language of the panel.
* **Module** — the technical name of the folder with the files (such as `news`, `forum`). The row "System" has "All" here.
* **Access** — who may open the module on the site (All Visitors / Registered Users Only / Only administrators).
* **Status** — an icon: a green tick "Activated" or a grey crossed circle "Deactivated". A hint shows the word, and the column sorts by the state. The status is only shown here, and the section "Modules" changes it.
* **Options** — the button with three dots opens the actions:
  * `Full editing: Administrator` — editing the language files of the admin panel of this module. For the row "System" these are the texts of the whole panel.
  * `Full editing: Module` — editing the texts of the site (the texts that ordinary visitors see). For the row "System" these are the common texts of the site.
  * *If one of the buttons is missing, the module has no such language files.*

---

## 2. The translation screen

A click on editing a module opens the dictionary of its constants. The constants go in the alphabetical order of their names and are split into pages, and the page numbers stand under the last constant. The tab "Preferences" sets how many constants a page holds. On the last page, after all constants, stand empty windows for new constants, and the tab "Preferences" sets their number too. Each constant stands in its own window "Language constant N" with the name of the constant in the header:

1. **Language constant** — the technical name (such as `_ACCESS`) used in the PHP code. If you change the name in this field, the editor writes the constant under the new name, and the constant with the old name stays in the files. A constant cannot be deleted from a file here.
2. Then come the fields of the translation of this constant, one for each language file in the folder of this set of texts (German, English, French, Russian and so on).
3. **Auto translation (the button OK)** — the button `OK` stands at the right of the field of each language except the source one. The tab "Preferences" sets the source language. The button takes the text from the field of the source language, asks for a translation and writes it into the field of its language in place of what stood there. Your browser asks the outside service MyMemory for the translation, so the text of the constant goes to that service. If the tab "Preferences" holds an API key, the browser sends it to the service as well. If the field of the source language is empty, the button answers "Not found the text for translation!" A translation reaches the files only after the button "Save".
4. **Save** writes the page into all language files of the module and opens the same page again. On success the panel answers "Changes were saved successfully." An empty field does not erase a translation. The text stays in the file, and the form names such constants in a warning. A line break is removed from a value, because the value of a constant is kept on one line. Each file is replaced whole or not changed at all. If the file of some language could not be written, a warning names that language, and the other languages are written. A warning about permissions stands above the form when PHP cannot write the file.

Press "Save" before moving to another page of constants, because a jump by page number does not write unsaved fields.

**A new constant.** Open the last page of constants and fill an empty window. Type the name of the constant and its texts, then press "Save". The name takes Latin letters, digits and the sign `_`, usually with `_` at the start, such as `_MYTEXT`. The form does not write a name with a space or a Cyrillic letter. The constant goes into the files of the languages whose fields are filled, and after saving it takes its place in the alphabetical order.

---

## 3. Preferences

The settings for automatic translation and for ease of work:

* **API-Key** — the key of the service MyMemory, which the service gives out for your account. The button `OK` sends the key together with the text, and then MyMemory looks for a translation in your private translation memories too. The button works without a key as well. MyMemory decides how much text a day it translates for free.
* **Language, which will be used translation** — the base language (Russian by default) that the system translates from into other languages (English, French and so on).
* **The number of new fields of linguistic constants** — how many empty windows for new constants stand on the last page of constants. With 0 there are none.
* **Constants per page** — the number of constants on one page. The recommended value is 100, so as not to overload the browser and the limits of a POST request of the server.

The button **Save** writes the settings, and the panel answers "Changes were saved successfully." If a number is out of its limits, the form names the field and the limits and writes nothing (see the table at the end of this help).

---

## 4. Language files and updates

An update from the panel (the section "Updates") replaces the language files of the release whole: of the core (`lang/`), of the panel (`admin/lang/`) and of the shipped modules (`modules/<module>/lang/` and `modules/<module>/admin/lang/`). This way the corrected translations of a new release reach the site on their own. That is why the home page and the translation screen show a yellow warning.

* Edits made here in these files are lost on an update. The old files stay in the backup of the installation while it is kept, and the edits can be moved from it by hand.
* Edited language files do not go into the list "Shipped files changed on this site" on the page "Updates": the release replaces them without asking.
* "Compare files" on the page "Updates" shows a file edited here as a changed shipped file, and that is expected.
* An update does not touch the language files of third-party modules that are not part of the release.

> [!NOTE]
> **How to publish content in several languages?**
> The language editor translates only the interface. To publish news fully in English, open the section "Categories", create the category "International News" there and choose English in its field "Language". The form of a category has the field "Language" only on a multilingual site. Then add the English news into this very category.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the value of a new installation. That is 5 new fields and 100 constants per page.

| Field | From | To |
| --- | --- | --- |
| The number of new fields of linguistic constants | 0 | 1000 |
| Constants per page | 1 | 1000 |
