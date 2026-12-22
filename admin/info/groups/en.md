# Users Groups

The section **Users Groups** divides the users of the site into groups of two kinds. Point groups form a ladder: a member climbs it alone by earning points for their actions. The administrator assigns members to special groups, and the points threshold does not apply to them.

Every group has a color and a rank. The color paints the name of the group and the ring of the avatar. The rank is a row of marks under the avatar on the forum, in comments, in the profile and in the user block. There are from one to ten marks in all, the first of them lit in the color of the rank and the rest dimmed.

A member belongs to every step of the ladder whose threshold they have reached. The highest of them gives them its rank and color. While a member has 0 points, they stand on no step. A step with the threshold 0 comes with the first point. If a member is assigned to a special group, the site shows the rank and the color of that group.

A group can limit the entry to a module. For that a module in the section "Modules" has the field "Users of the group". Groups are also marked in the rights of categories on the inner tab "Access", and in the submission of Node content in the fields "Who may submit" and "Publish without review". One rule works everywhere. Membership lets a user into a special group, and the reached threshold lets a user into a point group. A member with 0 points passes into no point group, even one with the threshold 0.

Only an administrator with full access opens this section.

---

## 1. Home

The tab shows two windows with lists of equal steps:

* **Points ladder** — the point groups, by rising threshold.
* **Special groups** — by the number of members, the largest first.

An empty list is not shown. While there is no group at all, the tab shows an empty screen with a link to the form of a new group. The button at the right of the title of a list turns the order around. The order is saved nowhere, and after a reload the list goes in its usual order again.

### A step

* **Threshold** — the number of points from which a member enters the group. A special group shows the mark "Special" in this place, and its list line is dashed: such groups have no sequence. On a narrow screen only the icon of the mark stays.
* **Rank and name** — the rank of the group and its name in the color of the group, with the description under them. The name leads to the form of the group. The panel adjusts the brightness of the color of the name so that it reads in both the light and the dark theme, and the saved color does not change.
* **Members** — the link "Members: N" leads to the list of users. For a special group these are its members, for a point group everyone with at least the threshold of points and more than zero. The bar under the link shows the number of members against the largest group. A group without members shows "Empty — no members".
* **Options** — "Full editing" and deleting the group. Before deleting, the panel asks for a confirmation.

A deleted group cannot be brought back. The members of a special group stay on the site without it. If the group limited the entry to a module, the field "Users of the group" of that module is reset to "None". After deleting, the panel answers "The object was deleted successfully." The answer "Error" means that the group is already deleted or the database did not accept the request.

---

## 2. Add

The form creates a new group, and an existing group opens in it for editing. It consists of three windows: **Ready rank**, **Own rank** and **Group**. While editing, the header of the window "Group" shows the name of the group, and the buttons stand under the last window.

A new group comes as the next step of the ladder, and the form is already filled:

* **Threshold** — one and a half times the top step, rounded up to a multiple of the increment. The increment is 25 while the top step is below a thousand, and 1000 when it is a thousand or more. The threshold is always above the top step by at least one increment. For example, after a step of 100 points the form offers 150, after 40 it offers 75, after 1500 it offers 3000.
* **Rank** — the icon and the color of the top step, with one more mark lit. If all marks were lit there, one more mark is added, but no more than ten in all.
* **Group color** — the next one in the palette after the color of the top step.

What is left is to name the group. If the ladder is empty, the form offers the threshold 0 and one lit star out of five.

### Ready rank

Eighteen ready ranks. A click on one of them carries its icon, number of marks and color into "Own rank", where they can be adjusted.

### Own rank

* **Icon** — forty common icons, and under them a field with the button "Choose icon". The button opens the whole catalog of Bootstrap Icons, and the name of an icon can be typed by hand too.
* **Marks in all** — from 1 to 10.
* **Lit** — how many of them are lit in the color of the rank, from none to all. The other marks of the same icon show in the dimmed tone of the theme.
* **Rank color** — sixteen samples, "Own color" and "Same as the group color". While "Same as the group color" is chosen, the rank changes its color together with the group.

A preview stands at the right: the rank in the three sizes the site uses, and two tiles, "Light theme" and "Dark theme". A tile shows the contrast that the rank and the name of the group give against its background. If even one value is below 3:1, a warning shows under the tiles. Such a color can be saved, but it will be hard to see on one of the backgrounds.

### Group

* **Name** — the name of the group that the site shows. A required field.
* **Description** — a short text under the name in the list of groups.
* **Group color** — fourteen samples or "Own color". This color paints the name of the group and the ring of the avatar.
* **Special group** — makes the group special. The field of the threshold is then hidden.
* **Points threshold** — from what number of points a member enters the group alone. The text under the field tells where the group will stand on the ladder, such as: Will stand between "Novice" (100 points) and "Expert" (500 points). The form does not save a threshold that another step already has.

Each row of choices (ready ranks, icons, color samples) is one stop of the key Tab, on the chosen item. Inside a row the arrows ← and → move by one item, ↑ and ↓ by a line, and Home and End go to the first and the last item.

Under the form stand the buttons "Cancel" and "Add". While editing, "Save" stands in place of "Add". After saving, the panel returns to the tab "Home" and answers "Changes were saved successfully."

If you leave a changed form by a tab, by the button "Cancel" or by closing the page, the panel asks whether to leave without saving.

**Refusals of the form.** The form comes back with the typed data and a message.

* "The title/name field is left empty!" — the name is not filled.
* "The group color is invalid: it takes the form #rrggbb." — the color of the group came in another form. Choose a sample or "Own color" again.
* "The rank is invalid: the icon takes letters, digits and hyphens, the color the form #rrggbb." — the name of an icon typed by hand is empty or holds a sign that is not allowed. Only small Latin letters, digits and the hyphen are allowed.
* ""…" already has this threshold (… points): choose another one." — another step has this threshold.
* "Security token mismatch!" — the page is out of date. Reload it and repeat the action.
* "A configuration operation was interrupted. New configuration saves are refused until it is restored." — first restore the configuration in the section "Preferences".

> [!NOTE]
> A special group is assigned to a user by hand, in their profile in the module "Users". Administrators, moderators and partners are usually marked this way.

---

## 3. Points (the scoring system)

The tab "Points" manages the common scoring of the site. At the top, in the window **Points**, stands the switch **Enable counting of user points?**. With "No", ordinary awards stop, and the balance, the page of rules and the column of points in the list of users leave the site. The rank and the color of the steps of the ladder are not shown on the site either, and special groups show as usual. Access by the steps stays. A module, a category and the submission of Node content let a member in by the points reached before the switch was turned off. Cancelling awards already given and manual corrections of the administrator keep working.

Below is the table of the actions that earn points. Each action has three numbers:

* **Points** — the award for one event, from 0 to 1000. Zero turns off the award for this action.
* **Period** — the stretch of time in seconds over which the limit is counted, from 60 to 31536000. The stretch is counted back from the present moment, not from the start of the day. A day is written as 86400. For example, the period 86400 and the limit 5 give no more than five awards in any 24 hours in a row.
* **Limit** — how many times this action counts for one user in a period, from 1 to 10000. When the limit is used up, the action works as usual but brings no points.

The period and the number of awards go as a pair. Either both are zero (no limit), or both are positive. A save with a value that is not allowed is refused whole, and the screen shows the saved rules again. The panel then answers "The points value is not a number!" If it answers "An error occurred while writing the file!", the file `config/points.php` is closed for writing.

The table holds thirteen actions. These are "Publication of a material or a topic", "Comment or reply", "Counted view", "Counted download", "Counted visit of an external link", "Vote in a poll" and "Adding to favorites". Besides them, the table has "Message or request", "Recommendation of the site", "Registration", "Counted login", "Confirmed useful report" and "Completed moderator action". A manual correction of the administrator is not set in the table. The administrator sets its sum in the form of the user.

> [!IMPORTANT]
> **When points are given and when they are taken back**
>
> * One event is awarded once: a repeated publication, a repeated vote in the same poll or a repeated visit of the same link gives no new points.
> * A comment, a topic and a forum post are awarded when they first become visible, and an entry under premoderation waits for approval. Hiding an entry does not change the points, and deleting it cancels the award.
> * "Counted login" brings points once a day.
> * Only a "Counted view" of content gives points for viewing. Viewing other pages of the site and giving ratings bring no points. Guests get no points.

---

## 4. Journal

The tab "Journal" shows every award, cancellation and correction, newest first. The list has the columns "No.", "Date", "User" with their number, "Type", "Source", "Points" and "Note". The column "Source" holds the place of the event and its key, separated by a slash. The rows of a reset from the tab "Reset" of the section "Users" carry the note `reset`.

The filters "User No.", "Type" and "Date" combine, and each narrows the selection of the others. A choice in the list "Type" applies at once. The number of rows on a page is set above the list. The journal shows no more than the last 5000 rows of the selection, and the filter finds older ones. The rows of the journal are not changed or deleted.
