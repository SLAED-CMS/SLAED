# Categories

The module **Categories** creates topic branches (sections) with any depth of nesting. The forum uses categories to structure its topics, and so does every content type that has the feature "Categories" on. Only an administrator with full access opens this section.

---

## 1. Choosing a module

The list **Module** stands at the top right of the screen. By default **All modules** is chosen, and the list shows the categories of all modules, grouped by module. The categories of content are named by the module and the type, such as "Content - News", the others by the name of the module. Choosing one module limits the list to one group. Before adding, editing or sorting categories, make sure you work with the right module.

On the tabs "Add", "Subcategory" and "Edit" this list has no item "All modules". Choosing a module there returns to the tab "Home" with the list of its categories. If "All modules" is chosen on "Home", these three tabs open for the forum.

---

## 2. Home

The tab shows the list of categories, grouped by module. The title of each group is clickable: a click folds or opens the categories of the module (the arrow icons at the right show the state, and the browser remembers the choice). Inside a group the categories show as a tree: subcategories are indented under their parent with the branch `└`.

**Columns of the table:**
* **No.** — the ID of the category in the database.
* **Category** — the name. The icon `i` next to it shows a popup with the description, the number of subcategories and the language.
* **Content** — the counter of the items inside the category.
* **Position** — the order inside the group: a drag handle and a number.
* **Icon** — the icon of the category (or `No`).
* **Status** — an icon of the state, and the header of the column shows an icon in place of a word. A green tick means the category is on, a grey crossed circle means it is off, and a hint shows the word. The menu "Options" switches the status.
* **Options** — the button with three dots and the hint "Editor". It opens a menu of actions over the row:
  * **Full editing** — the form of the category (the tab "Edit").
  * **Deactivate** or **Activate** — switches the category off or on.
  * **Deleting an object** — deletes the category. The button shows only at a category without content and without subcategories. It is also missing at the categories of a content type when the counter of the items of that type could not be read.

A change of status and a deletion show in the table at once and reach the server after 10 seconds. Until then the button "Undo" in the notice cancels the action. If the server refused, the row returns to its former look, and the notice says so.

While there are no categories, the words "No info" and the button "Add" stand in place of the table.

**Changing the order** — hold the handle in the column "Position" and drag the category to its new place. Dragging works only among the neighbours under one parent inside their module, and subcategories move together with their parent. A target that is not allowed is highlighted red. The new order is saved at once, without reloading the page, and the saved row flashes green.

The button **Sorting** in the hint above the table numbers the positions of the categories anew by their current order. It works on the chosen module, and with "All modules" on each module. Press it when the numbers in the column "Position" are out of step.

> [!CAUTION]
> The information board of the page warns: **A category cannot be deleted while it holds materials of the module or has subcategories.** To delete a root category, empty it first or move its content to another branch.

> [!NOTE]
> A subcategory moves under another parent not by dragging but through the field "Category" of the full editing (see the tab "Edit").

---

## 3. Add

The form of a new root category. The settings are split into three inner tabs:

**Inner tab "Category"**
* **Enable?** — publish at once (Yes/No). A new form has "No" chosen, so the category is created switched off until you choose "Yes".
* **Title** — the name of the category, required, up to 100 characters. A language constant such as `_FORUM` may be typed in.
* **Address** — the last word of the address of the category: Latin letters, digits and hyphens, such as `moduli`. The full address forms by itself: `/files/moduli` or `/forum/obshchie-voprosy`. In a new category an empty field gives an address made from the title. While editing, an empty field keeps the current address. If the address is taken, a number is added to it, such as `-2` or `-3`. A new address replaces the old one. The old one sends visitors and search engines to the new one forever (answer 301). The address of a deleted category answers "page deleted" (answer 410), and no new category gets it. While editing, the hint under the field shows the full path.
* **Description** — a text that describes the branch (it shows in the header of the category on the site).
* **Icon** — the name of an icon. Type it into the field or choose it with the button "Choose icon". The name consists of Latin letters, digits and hyphens. Another name is not saved, and the category stays without an icon.
* **Module** — ties the new category to one module of the system.
* **Language** — the language of the category. The field shows only on a multilingual site. The item "All" ties the category to no single language.

**Inner tab "Access"**
Each right is a list of checkboxes: "All", "Users", the groups of the site and "Administrator". Several marks work only for groups. If another item is marked together with groups, only that item is saved. If nothing is marked, everyone may look and read. The defaults of the rights of the forum are named below.
* **May look** — see the title of the category in common lists (such as the home page of the forum).
* **May read** — enter the category and read its texts (posts, news).

**Inner tab "Forum"**
> [!IMPORTANT]
> The settings on this tab apply **ONLY to the module "Forum"**. The system ignores these fields when categories of other modules are created.
> Here groups get the rights to:
> * Create new topics (`May create`).
> * Post replies (`May reply`).
> * Edit their own posts (`May edit`) — with the full form and with quick editing on the page of the topic while the topic is open. The right is checked against the category where the post is kept.
> * Delete their own posts (`May delete`).
> * Moderate this category (`May moderate`).
>
> If nothing is marked, everyone may create topics and reply, and only the administrator may edit, delete and moderate. The lists "May edit" and "May delete" have no item "All". The list "May moderate" holds only the special groups and "Administrator".

---

## 4. Subcategory

This tab repeats the form of a main category with one important addition:
The first inner tab has the required field **Category**. Choose the parent there (a category or another subcategory) that the new entry is attached to.

The list of parents comes from the module chosen at the top of the page. So keep the same module in the field **Module** of the form.

If the module has no categories yet, the message "Not found any category for the module…" stands in place of the form. Create a main category on the tab "Add" first.

> [!WARNING]
> The nesting is set when a category is created. Decide at once what you add, a category or a subcategory. A subcategory can get another parent in the full editing. A root category cannot become a subcategory, and a subcategory cannot become a root one.

---

## 5. Edit

To edit, first choose the category or subcategory in the list and press the button "Edit". The action "Full editing" in the list on the tab "Home" opens the same form. A screen like the page of creation opens, split into the same three inner tabs. The button "Save" writes the changes.

If the module has no categories yet, the same message "Not found any category for the module…" stands in place of the list.

> [!TIP]
> While a subcategory is edited, the field "Category" changes its parent. This way a subcategory with all its topics and content moves from one branch to another without losing data. A root category has no such field.

The button **Add** on the tab "Add" writes the category and opens the list of its module. The new category takes the last place. The answers of the panel are the same as on saving.

**Answers of the panel on saving** (Node in them is the module "Content"):
* "Changes were saved successfully." — the category is written.
* "The title/name field is left empty!" — fill the field "Title".
* "The category cannot be placed under itself or one of its subcategories, nothing was written." — choose another parent in the field "Category".
* "The Node type … refused the change, nothing was written." — the content type did not take the data of the form. It gives the same answer to moving a category that has content or subcategories into another module.
* "The Node type … was changed by another save meanwhile, nothing was written. Reload the page and repeat the change." — someone saved the type at the same time as you.
* "An error occurred while writing the file!" or "Error" — the server could not write the change, and the category stays as it was.
* "Security token mismatch!" — the form is out of date. Reload the page and repeat.
