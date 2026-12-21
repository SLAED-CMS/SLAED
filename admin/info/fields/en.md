# Additional fields

The section **Additional fields** adds your own fields to the forms of the site without editing code or templates. Only an administrator with full access opens this section.

---

## 1. Tabs

Each tab has its own set of fields, no more than 256 per tab:

* **Account** — the fields of the user profile.
* **Forum** — the fields of forum topics.
* **One tab for each content type** — the fields of the content of that type, such as "News" or "Files".

The button "Save" writes all tabs at once and keeps the same tab open. On success the panel answers "Changes were saved successfully." If even one definition is wrong, nothing is saved. The form stays with the typed values, except the checkboxes "Delete": tick them again. The first error shows on top with the tab and the field. How to read it is told in the part "The error message" below.

> [!NOTE]
> The definitions of the profile and the forum are kept in `config/fields.php`, the definitions of a content type in the settings of the type itself. If the type was changed in another window meanwhile, its write is refused with a message about it. The fields of the profile, the forum and the types written before it are already saved by then. Reload the page and repeat the change of the refused type.

> [!WARNING]
> Until the data update of 8.0 is done, the section is closed for writing and shows a warning instead of the form.

---

## 2. Setting up a field

Each field is a folded block across the full width. Its header shows the title of the field, the type, the key and the position, and at the right the marks "Required", "Allow several values" and "Active". A click on the header or on the sign "+" at its right opens the rows of the block, with the label at the left and the value at the right, and the browser remembers the choice. The last block, marked "Add", is empty and serves a new field. It creates nothing while its key and title are both empty. One save adds one field on a tab. After a save with an error the blocks are shown open. The fields of a block:

| Field | What it sets |
|---|---|
| **Key** | The name the values are kept under: a small Latin letter, then small Latin letters, digits or underscores, no longer than 32 characters. It does not change in a saved field. |
| **Title** | The label of the field in the form. It is required, up to 255 characters, without HTML tags and the signs `<` and `>`. A value that starts with an underscore is read as a language constant. The constant must be in the common dictionary of the site `lang/`. The form does not take a constant of the panel. |
| **Description** | The hint under the field, up to 1000 characters. The rules are those of the title, but the description may stay empty. |
| **Type** | The kind of the field, see the table below. It does not change in a saved field. |
| **Default value** | The value the form puts into a new entry while the field is not filled in. Entries already saved do not change. It must pass the same checks as the input of a user. For a switch this is `0` or `1`, for a list the key of an active option, for several values the keys of active options separated by commas. |
| **Lower limit** and **Upper limit** | The meaning depends on the type, see the table below. Both limits belong to the allowed range. The lower limit cannot be greater than the upper one. An empty field means there is no limit. |
| **Digits after the point** | Only for a decimal number. It is required, from 1 to 18. Leave the field empty for other types. |
| **Options** | Only for a list. An option has a key, a title, a position and the checkbox "Active". A list needs at least one option, and up to 256 in all. Fill all three fields of a new option. The key follows the rules of the key of a field, and the position is a whole number. Each time the form shows three empty rows for new ones. The key of a saved option does not change. Such an option cannot be deleted, only switched off. Before you switch an option off, remove its key from "Default value", otherwise the form answers with the error `.default`. Leave the rows of options empty for other types. |
| **Required** | The form does not take an empty value. A field that is off cannot be required. |
| **Allow several values** | Only for a list. |
| **Enable?** | A field that is off is hidden, but its values are kept. A new field has the checkbox set. |
| **Position** | The order of the fields in the form, a whole number. Fields with an equal position go in the alphabetical order of their keys. For a new field the form itself offers the next ten: 10, 20, 30. This leaves room between fields for an insertion. |
| **Delete** | Only in a saved field. The field leaves the form. Its value is erased from the profile, the forum topic or the content entry when that entry is saved the next time. |

### Types and limits

| Type | What the limits mean |
|---|---|
| **One line** | The number of characters, no more than 4096 |
| **Text area** | The number of characters, no more than 262144 |
| **Drop-down list** | The number of chosen options, no more than 64, and only with several values |
| **Switch: yes or no** | No limits |
| **Whole number** | The value itself |
| **Decimal number** | The value itself |
| **Date: year-month-day** | The date itself |
| **Date: year-month-day hours:minutes** | The date and time themselves |
| **E-Mail** | The number of characters, no more than 254 |
| **Link** | The number of characters, no more than 2048 |

A field of the type "Link" takes a full address with `http://` or `https://`, or a path from the root of the site that starts with `/`, for example `/files/moduli`. The address must have no spaces.

A limit of the number of characters is a whole number. The lower limit starts at 0, the upper one at 1. In a limit of a decimal number a point separates the fraction, with no more digits after it than the field "Digits after the point" sets. A limit of a date is written as `2026-01-31`, of a date with time as `2026-01-31 18:30:00`. For a switch and for a list with one value, leave both limits empty.

---

## 3. The error message

A refusal looks like "The definitions were refused, first error: account: field1.options.max". The tab stands before the first colon. For the tab "Account" it is `account`, for the tab "Forum" it is `forum`, for the tab of a content type it is `node.` with the name of the type. After the first colon stand the key of the field and what is wrong in it:

| Ending | What to check |
|---|---|
| the key of the field only | The key breaks the rules or repeats on the tab. |
| nothing after the tab | A new field has its title filled in, but its key is empty. |
| `.title` | The title of the field or of an option. |
| `.intro` | The description. |
| `.sort` | The position of the field or of an option. It needs a whole number. |
| `.default` | The default value fails the checks of the field. |
| `.req` | "Required" is set on a field that is off. |
| `.multi` | "Allow several values" is set on a field that is not a list. |
| `.options.min`, `.options.max` | The lower or the upper limit. |
| `.options.scale` | Digits after the point. |
| `.options.items` | The options. A list has none, has more than 256, or another type has them filled. If the key of an option follows, the error is in that option. |
| `fields` | The tab has more than 256 fields. |
| `form` | The form reached the server incomplete. Reload the page and repeat. |

Other answers on saving:

* "The Node type … was changed by another save meanwhile, nothing was written. Reload the page and repeat the change." — the content type was changed in another window.
* "The Node type … refused the change, nothing was written." — the content type did not take its fields.
* "An error occurred while writing the file!" — the settings could not be written on the server.
* "A configuration operation was interrupted. New configuration saves are refused until it is restored." — an earlier save of the settings broke off.
* "Security token mismatch!" — the form is out of date. Reload the page and repeat.
