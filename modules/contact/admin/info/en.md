# Feedback

The section **Feedback** sets up the page through which a visitor writes to the administration of the site. The letter of the visitor goes to the mail of the administrator. The section has two tabs: "Preferences" and "Help".

---

## 1. Preferences

Two settings stand in the window "General". The button **Save** stands under the window.

| Field | What it is |
|---|---|
| **Contact all administrators?** | "Yes" adds the choice of a recipient "To" to the form on the site. With "No" there is no choice, and the letter goes to the address of the site |
| **Contact information** | The text that the page shows above the form. Working hours, a phone number and a postal address are written here |

**Who stands in the choice "To".** The choice lists the administrators who have "Receive mail and notifications?" on in their profile. On a multilingual site a visitor sees the administrators of their language and the administrators without a language. If there is no such administrator, the form has no field "To", and the letter goes to the address of the site.

**The address of the site.** This is the field "Administrator E-Mail" in the general settings of the site.

**Contact information.** The text is written in Markdown, and HTML goes inside `[usehtml]`. The tags `[usehtml]`, `[usephp]` and `[block=id]` are kept only for an administrator with full access, and the form removes them for other administrators. The text holds 65 535 bytes, about 65 thousand Latin or 32 thousand Cyrillic letters. The form does not save a longer text and names the limit. While the field is filled, the page on the site is called "Contact info". With an empty field it is called "Feedback".

On success the panel answers "Changes were saved successfully." If the file of settings could not be written, it answers "An error occurred while writing the file!" The answer "A configuration operation was interrupted. New configuration saves are refused until it is restored." means that an earlier save of the site settings broke off, and the site does not accept new ones yet.

---

## 2. The form on the site

The visitor sees the contact info and the form under it.

| Field | What it is |
|---|---|
| **To** | The choice of an administrator. A row holds their nick and title. The field is not always there, see part 1 |
| **Your name** | The name of the sender, up to 25 characters |
| **Your E-Mail** | The address the administrator replies to |
| **Message** | The text of the request |

For a signed-in user the form fills in the name and the address from their profile. The form shows a guest the captcha if the captcha is on and "Protect contact and recommend forms" is on in its settings. The captcha does not check a signed-in user. The button **Send** sends the form.

---

## 3. Checks on sending

The site checks the form as a whole. If even one check fails, the letter does not leave. The form shows all refusals at once and keeps what was typed in the fields.

| Answer of the form | Cause |
|---|---|
| "Error" | The security code of the form did not match. Reload the page and send the form again. The same answer comes when the mail queue did not take the letter, such as when the recipient has no address. The cause is then written to the log `error_site.log` of the section "Logs", and the text of the visitor stays in the form |
| "You have not entered your name!" | The field "Your name" is empty |
| "The text field is left empty!" | The field "Message" is empty |
| "The text is longer than this field can hold" with the limit | The message is longer than 65 535 bytes, about 65 thousand Latin or 32 thousand Cyrillic letters |
| "The E-Mail address is invalid!" with an explanation | The address does not look like a mail address, starts with `www.` or holds a space |
| "The check for a real user has not been passed. Send the form once more, and if the refusal repeats, contact the project administration." | The captcha was not passed |

---

## 4. The letter and its delivery

When the letter has entered the mail queue, the page answers "Thank you, your message has been sent!" and opens the home page of the site after 5 seconds.

**Who gets the letter.** If the choice "To" is on, the letter goes to the e-mail from the profile of the chosen administrator. The name of the site stands first in the choice. If the visitor did not change the choice, the letter goes to the address of the site. It goes there too when the form has no field "To".

**What the letter holds.** The subject of the letter consists of the name of the site and the word "Feedback". The text holds "Sender name", "Sender's E-Mail" and "Message". Below, the site adds the "IP address", the "Browser" and the "Browser hash" of the visitor.

**How to reply.** The letter is sent from the address of the site, not from the address of the visitor. The address of the visitor stands in the letter as the reply address. So the button "Reply" of a mail program writes straight to the visitor.

**How the letter is delivered.** The site does not send the letter at once. It puts it into the common mail queue with the highest priority. The scheduler job `maildrain` works through the queue. The queue repeats a failed sending. The state of the letter shows in the section "Mail" on the tab "Queue", and the column "Module" has `contact` for it.

For a signed-in user the sending counts in the points system as the action "Message or request".

> [!IMPORTANT]
> If the job `maildrain` is off or does not run, the requests of visitors pile up in the queue and do not reach the administrator.

> [!TIP]
> The flows of requests can be split, such as "Technical questions" to one administrator and "Payment questions" to another. For that turn on the option "Contact all administrators?" and make sure that each administrator has a correct e-mail and "Receive mail and notifications?" turned on in their profile.
