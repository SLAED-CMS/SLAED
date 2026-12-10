# RSS Channels

The section **RSS Channels** manages the RSS feeds of the site and adds the channels of other sites to the system for users to read.

---

## 1. What RSS is and what it is for

RSS is a standard web format for passing data between sites and news readers. RSS lets:
* Other sites and programs get the current news of your site.
* Your users subscribe to updates in the reader programs they like.

### Direct access to RSS
The site serves its channels at the address:
```
https://your_site/index.php?go=rss
```

Every content type that is on and has "RSS Channels" marked on the tab "Integrations" of its settings has a channel of its own. The address without parameters serves the channel of the module of the home page. If that module has no channel, the address serves the channel of the first type with a channel. If no type has a channel, the address answers with the error 404.

| Address parameter | What it is |
|---|---|
| `name` | The content type whose channel is needed. A type without a channel answers with the error 404 |
| `cat` | The number of a category. The channel serves only its content. A category that is not available answers with the error 404 |
| `num` | The number of entries in the channel |

The page "RSS Channels" on the site builds the address with parameters. The visitor chooses "Department", "Categories" and "Amount" and presses "To receive the link". The ready address shows in the field "Code".

---

## 2. Managing channels (the tab "Home")

There are two kinds of channels, and one form lists them. The field "Use" chooses the kind.

| Type | Description |
|---|---|
| **Standard channel** | The channel of your site. It is added to the `<head>` of pages so that search engines and readers find it. For that the output of channels on the pages of the site must be on in "Preferences" |
| **Foreign channel** | The channel of another site. It does not get into the `<head>` of pages |

Channels of both kinds stand in the list "Read the information" on the page "RSS Channels" of the site and in the account of a user.

Each channel has its own window "RSS channel" with a number. The window holds three fields: "Name", "Address" and "Use". The field "Address" holds the full address of the channel with `http://` or `https://`. Before an address without them the site adds its own address and reads it as a page of its own site. The form holds 50 channels. The sign `|` and line breaks are removed from the name and the address on saving.

Managing the rows of the form:
* To add a new channel, press **+** at the right in the header of the last one.
* To remove an unfilled channel, press the same icon in the header of the **previous** one.
* To delete a saved channel, clear the fields "Name" and "Address" of its row or type `0` into them and save.

> [!IMPORTANT]
> All changes apply only after the button **Save** is pressed.

---

## 3. Preferences

Four settings stand in the window "General". The button **Save** stands under the window.

* **Minimum quantity by default** — how many entries the channel of the site serves when the address has no parameter `num`. The same number is chosen in the field "Amount" on the page "RSS Channels".
* **Maximum quantity by default** — the largest number of entries in the channel of the site. A larger number in the address shrinks to it. The field "Amount" has as many items, and the site reads as many entries from a foreign channel. The channel of the site serves no more entries than the list limit of the content type allows.
* The minimum cannot be greater than the maximum, and the form does not save such a pair.
* **To activate a conclusion of channels to pages of a site** — "Yes" adds to the `<head>` of every page a link to the channel of the site and links to all standard channels. Browsers and reader programs read them. The channel of the site comes from the open section, and if the section has no channel, from the module of the home page.
* **Activate Headlines Reader?** — "Yes" shows the choice "Read the information" and the field "Headlines RSS/XML" on the page "RSS Channels" and in the account of a user. With "No" the page keeps only the form that builds the address of the channel of the site.

---

## 4. Reading channels on the site

The visitor chooses a channel in the list "Read the information" or types an address into the field "Headlines RSS/XML" and presses "OK". The page shows the line "The information from a site" with the address of the source and the entries of the channel. An entry has a title, a date, a link and a text without formatting.

The site itself reads the channel, so the address passes checks:

* The address starts with `http://` or `https://` and leads to an ordinary port, 80 or 443.
* The address leads to a public server, and addresses of an internal network are refused.
* The answer weighs no more than 2 MB, comes within 10 seconds and passes no more than 3 redirects.

The limits of size, time and redirects lie in the file `config/rss.php` under the keys `bytes`, `timeout` and `redirects`. The form of settings does not have them.

If the channel could not be read, the page answers "There is a problem with headers!" The site keeps the result of reading for 15 minutes, a success and a failure alike. So a fixed channel shows on the page with a delay.

---

## Limits of number fields

A number field of the settings takes only a number within its limits. The form does not save text, a minus or a number outside the limits. It names the field and its limits, and all settings stay as they were. An empty field gets the default value.

| Field | From | To |
| --- | --- | --- |
| Minimum quantity by default | 1 | 1000 |
| Maximum quantity by default | 1 | 1000 |
