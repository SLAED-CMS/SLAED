# Language editor

The section **Language editor** edits the texts of the interface — messages, labels of buttons and fields — in all languages of the site right from the panel. Only an administrator with full access opens this section.

---

## 1. Home (the list of modules)

The tab "Home" holds a table of all modules and system parts of the site that can be translated. It lists the core and the modules that have a page of their own on the site. The modules go in the alphabetical order of their system names.

* **No.** — the number in order. (Number 1 is always the core `System`.)
* **Name** — the public name of the module in the language of the panel.
* **Module** — the technical name of the folder with the files (such as `news`, `forum`). The row "System" has "All" here.
* **Access** — who sees the module on the site (All visitors / Registered users only / Administrators only).
* **Status** — an icon: a green tick "Activated" or a grey crossed circle "Deactivated". A hint shows the word, and the column sorts by the state. The status is only shown here, and the section "Modules" changes it.
* **Options** — the button with three dots opens the actions:
  * `Full editing: Administrator` — editing the language files of the admin panel of this module. For the row "System" these are the texts of the whole panel.
  * `Full editing: Module` — the texts that visitors of the site see. For the row "System" these are the common texts of the site.
  * *If one of the buttons is missing, the module has no such language files.*

---

## 2. The translation screen

A click on editing a module opens the dictionary of its constants. The constants go in the alphabetical order of their names and are split into pages, and the page numbers stand under the last constant. The tab "Preferences" sets how many constants a page holds. On the last page, after all constants, stand empty windows for new constants, and the tab "Preferences" sets their number too. Each constant stands in its own window "Language constant N" with the name of the constant in the header:

1. **Language constant** — the technical name (such as `_ACCESS`) used in the PHP code. If you change the name in this field, the editor writes the constant under the new name, and the constant with the old name stays in the files. A constant cannot be deleted from a file here.
2. Then come the fields of the translation of this constant, one for each language file in the folder of this set of texts (German, English, French, Russian and so on).
3. **Auto translation (the button OK)** — the button `OK` stands at the right of the field of each language except the source one. The tab "Preferences" sets the source language. The button takes the text from the field of the source language, asks for a translation and writes it into the field of its language in place of what stood there. If the service did not answer or answered without a translation, the browser shows the window "The translation service gave no translation. Try later or translate by hand.", and the field does not change. In a text with HTML tags each part is translated on its own, and a part without a translation stays in the source language. Your browser asks the outside service MyMemory for the translation, so the text of the constant goes to that service. If the tab "Preferences" holds an API key, the browser sends it to the service as well. If the field of the source language is empty, the button answers "No text found to translate!" A translation reaches the files only after the button "Save".
4. **Save** writes the page into all language files of the module and opens the same page again. On success the panel answers "Changes were saved successfully." An empty field does not erase a translation. The text stays in the file, and the form names such constants in the warning "An empty value is not saved, the previous text stays: …". The other fields of the page are written all the same, though the answer "Changes were saved successfully." does not come. A line break is removed from a value, because the value of a constant is kept on one line. Each file is replaced whole or not changed at all. If the file of some language could not be written, a warning names that language, and the other languages are written. A warning about permissions stands above the form when PHP cannot write the file.

Press "Save" before moving to another page of constants, because a jump by page number does not write unsaved fields.

**A new constant.** Open the last page of constants and fill an empty window. Type the name of the constant and its texts, then press "Save". The name takes Latin letters, digits and the sign `_`, usually with `_` at the start, such as `_MYTEXT`. The form does not write a name with a space or a Cyrillic letter and does not report it. After saving, check that the constant appeared in the list. The constant goes into the files of the languages whose fields are filled, and after saving it takes its place in the alphabetical order.

---

## 3. Preferences

The settings for automatic translation and for ease of work:

* **API key** — the key of the service MyMemory, which the service gives out for your account. The button `OK` sends the key together with the text, and then MyMemory looks for a translation in the translations saved in your MyMemory account too. The button works without a key as well. MyMemory decides how much text a day it translates for free.
* **Language to translate from** — the base language (Russian by default). The system asks for a translation from it into other languages (English, French and so on).
* **Number of new fields for language constants** — how many empty windows for new constants stand on the last page of constants. With 0 there are none.
* **Constants per page** — the number of constants on one page. Leave 100. A page with hundreds of constants has so many fields that the server may not take them all, and a part of the edits of the page is not written.

The button **Save** writes the settings, and the panel answers "Changes were saved successfully." If the file of the settings could not be written, the form answers "An error occurred while writing the file!" or "A configuration operation was interrupted. New configuration saves are refused until it is restored.", and the settings stay as they were. If a number is out of its limits, the form names the field and the limits and writes nothing (see the table at the end of this help).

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
| Number of new fields for language constants | 0 | 1000 |
| Constants per page | 1 | 1000 |
