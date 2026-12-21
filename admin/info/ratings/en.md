# Ratings

The section **Ratings** sets where and how visitors rate from 1 to 5, and shows the log of votes. The settings are on the tab **Home**, the log is on the tab **Ratings**. Only an administrator with full access opens this section.

> [!NOTE]
> Content shows its rating as five stars. Profiles and forum topics show two buttons. "Bad" gives the rating 1, and "Excellent" gives the rating 5. Ratings earn no points. What earns points is set in the section **Users Groups**, on the tab "Points".

---

## 1. Where rating works

On the tab "Home" each area has its own block of settings. A block is folded: its header shows the name of the area, the interval and the marks of the settings that are on. A click on the header or on the sign "+" at its right opens the block, and the browser remembers the choice.

* **Account** — the rating of the profile of a user.
* **Forum** — the rating of a whole topic: the buttons stand only at its first post.
* **Content - the name of the type**, such as "Content - News" — one block for each content type.

The list "Target" on the tab "Ratings" names the areas with the same names.

> [!IMPORTANT]
> The content type must have the feature **Rating** on in its settings in the section *Content*. While it is off, the type has no rating, whatever the settings here say.

---

## 2. Settings of an area

1. **Rating enabled** — with `No` new votes are not taken. The rating already collected stays visible.
2. **Interval between votes, in days** — how many days a visitor waits before rating the same item again. With `0` there is no wait, and a visitor may vote again at once. The field takes only a whole number from zero up. It cannot be left empty.
3. **Rating only on the detailed view** — with `Yes` lists only show the rating, and a vote is cast on the page of the item itself. With `No` visitors vote in lists too.
4. **Rating by guests** — allows rating without signing in.

One button "Save" serves all blocks and writes them at once. If the interval is wrong in even one block, the form saves nothing and answers "The interval has to be a whole number of days, zero or more." If a content type was added or deleted while the form was open, the form saves nothing either. It then names the type and asks to reload the page and repeat the change.

---

## 3. Who can rate what

* The system knows a user by the account and a guest by the IP address. The interval counts separately for each item.
* Nobody can rate their own profile or their own item.
* Only an existing, published item can be rated.

The visitor sees a refusal in place of the rating:

* "You cannot rate this: the rating is switched off, closed to guests, or the item is your own." — the rating of the area is off, rating is closed to guests, or the author rates their own item.
* "Your rating has already been counted. You can rate again from …" — the interval has not passed yet, and the message gives the date.
* "The rated item was not found." — the item does not exist or is closed to this visitor.
* "Rating is temporarily unavailable here: the rule of this section is broken." — the settings of the area in the configuration file are damaged. Open the tab "Home" and save the settings again.
* "The rating was not saved, please try again." — a write failed.
* "This request was already accepted with another value." — one and the same press arrived twice with different ratings, and the first one counts.

---

## 4. Ratings

The tab **Ratings** shows the votes, newest first.

* **No.** — the number of the vote.
* **Date** — when the vote was cast.
* **Target** — the service name of the area and the number of the item after the sign `#`. For users the area is `account`, for the forum `forum`, for content `node.` with the name of the type.
* **Voter** — who voted: `u:` and the number of the user, or `g:` and the IP address of a guest.
* **Value** — the rating from 1 to 5.
* **Status** — an icon: a green tick at a valid vote, a grey crossed circle at an annulled one. A hint on hover over the icon of an annulled vote shows the words "The vote is annulled.", the date, the number of the administrator after the sign `#` and the reason.
* **Options** — a menu with the item **Annul**. An annulled vote has no such item.

**Filter.** The list "Target" picks the area: "All" or one of the areas. The choice applies at once. The field "No." narrows the list to one item and works only together with a chosen area. When nothing matches, the list says "Nothing found" and offers the button "Reset filter". When there are no votes at all, it says "No info".

**Annul** cancels a vote. The item opens the form "Annul #N" above the list, with the field **Reason of the annulment**. The reason is required. It is plain text of up to 255 characters without HTML tags. The button "Annul" subtracts the value of the vote from the rating of the item and answers "The vote is annulled." The row stays in the log with the date, the number of the administrator and the reason. The interval of the voter is not reset, and they can rate again once the interval has passed.

The form refuses in three cases:

* "The rating request is malformed." — the reason is empty, longer than 255 characters or holds tags.
* "The rated item was not found." — the vote or its item no longer exists.
* "The rating was not saved, please try again." — a write failed.
