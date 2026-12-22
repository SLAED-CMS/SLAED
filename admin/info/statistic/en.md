# Statistics

The section **Statistics** is built-in web analytics without outside scripts. It shows the traffic of the site, the quality of the audience and the sources of visits. Everything is counted from the counter files in `storage/counter`, and the database carries no load. Only an administrator with full access opens this section.

---

## 1. Home

The page shows one month. The current month opens first, and another one is chosen in three ways:

* the list **Show statistics for** above the tabs;
* the arrows **‹ ›** in the header of the cockpit, which step through the months that have data;
* a click on a column in the window **Statistics archive**.

The month opens in place, the address of the page changes, and the button "Back" of the browser returns the former month.

If the warning "… has no write permission on the server." with the folder `storage/counter` stands above the page, the counter cannot write its files, and the statistics do not grow. Give the user PHP runs as the right to write this folder.

### The cockpit

* **Four gauges** count over the month. **People** — the share of human visits among all visits. **From a phone** — the share of phones among people. **Came back** — the share of returning visitors among sessions. **From search** — the share of search among session starts. Point at a gauge to see the numbers it is made of.
* **The dial of the day** in the center: each hour has its own spoke, the length of the spoke is the number of visits, and the dot outside is the average page generation in that hour. The middle shows the peak hour and the visits of the day, and the pointer shows the data of an hour.
* **Which day is shown.** In the current month the switch **Now / Yesterday** chooses the running day or the last full one. In an archived month its last day is shown. A click on a day in the chart or on a row of the table of days shows that day, and the cross clears the choice.
* **Pace of the hour** — a word in the status line while the dial shows the running hour. The visits of the last 60 minutes are compared with the norm. The norm is the average of the same hour on the same weekday over four weeks. Fewer than 20 visits an hour is **Lull**. Below half the norm is **Below the norm**. Up to 1.3 norms is **Stable state**. Up to two norms is **Above the norm**. More than two norms is **Surge**. The words "Below the norm", "Above the norm" and "Surge" carry a multiplier with the sign "×". It shows how many times the hour differs from the norm. A norm below 20 visits an hour is too small to compare, and such an hour counts as usual.
* **A line of figures** under the gauges: the average generation, queries and memory of one page, the users of the month and the hits of all time.

The icon at the right of the header of the cockpit shows the live update of the current month. It can be paused there too. The setting "Live blocks of the panel" in the window "Lists and live blocks" of the section "Preferences" sets the interval. It is 10 seconds by default, from 10 to 300 allowed. The same icon stands in the headers of the windows "Statistics / site traffic" and "Hits by hour". Each of them pauses its own window, and the icon of the cockpit pauses the cockpit and all windows without an icon of their own. Polling goes on while at least one of the three is not paused. Choosing a day or the mode "Now / Yesterday" updates the whole page even while paused. Update requests do not extend the session and do not get into the statistics.

### Statistics archive

The whole history in one strip: a column is a month, and its height is the unique visitors on average per day, so the running month and February are not understated. Color marks the chosen and the running month, and dashes a month without an archive file. The pointer shows the totals of a month.

### Site traffic

The window holds four tiles: **Unique**, **Hits**, **Home** and **Audience**. The percentage under a number compares the month with the same days of the previous month, and the icon at the right shows the state. A green arrow up means growth, and a red arrow down means a fall. A blue arrow right means no change, and a grey dash means there is nothing to compare with. A change within 1 % counts as no change. When there is nothing to compare with, the words "No info" stand in place of the percentage. Below stand the columns of unique visitors by day. Weekends are marked red on the axis, and the running day with dashes.

### Sources, countries, browsers, systems, devices

Bars show the share and the number of visits. Visits of bots do not count in "Countries", and in "Browsers" and "Systems" they are gathered in the row "Bot". The windows "Countries" and "Browsers" show up to six rows, and the rest is gathered in the row "Others". **Sources** are counted once per session, by its first visit, and moves inside the site do not change them. There are five sources: "Direct", "Search", "Social media", "AI" and "Sites". "Direct" is a visit without a link from another site. The name of a country depends on the PHP extension `intl`. Without it the country code shows. If a row says "No info", the counter wrote no such data for this month.

### Hits by hour

The chart of the rhythm of the site. **24h** — the visits, the generation and the queries of an average page by hour of the chosen day. **7d** and **30d** — the visits, unique visitors and crawlers by day up to that day. The icons under the chart switch the view: areas or columns.

### The week by hour

The average number of visits for each hour of each weekday, in six steps of color from a quiet hour to a hot one. The running day does not count.

### Sessions

New and returning visitors, the depth of viewing and the length of a session. Each session counts once. **New** — the first session of a browser on the site. **Returning** — the browser already has the counter cookie from a past session, and it is kept for a year. Depth and length show the step a session has grown to. While a visitor walks around the site, their session moves to the next step. A session starts anew if the visitor opened no page for 30 minutes. Robots do not count in sessions.

### Landing pages and where visitors come from

Session starts by a link from other sites are counted here. **Where visitors come from** — the sites the visitors came from, and their sum equals the sum of search, social media, AI services and sites in "Sources". An IP address in place of a site name counts as no site, and such a visit goes to "Direct". **Landing pages** — the pages they came to. The ad and word highlighting marks (`utm_*`, `gclid`, `word` and the like) in the address are ignored, so one page counts once.

A day keeps 10 sites and 20 pages. A new address pushes out the rarest one, and the pushed one goes into the row "Others", so a burst of random addresses does not take the place of frequent ones. Each of the two windows shows up to ten rows for the month, and the rest is gathered in "Others" too. The section has no log of separate visitors, their IP or the text of their queries.

### Bots

The strip at the top splits the visits of bots into the types **AI**, **Search**, **SEO**, **Social media** (link previews) and **Others**. The bots themselves follow by name, up to ten rows for the month. Every visit counts, and a day keeps 20 names by the same rule of pushing out. A bot outside the lists counts in the type "Others" under the name from its user agent, so the share of AI does not include unknown bots. A visit without the header `Accept-Language` counts as a script and shows as `No Accept-Language`, because a browser sends this header almost always. A visit over HTTPS with the agent of Chrome 80, Firefox 90, Safari 16.4 or newer but without the header `Sec-Fetch-Mode` shows as `No Sec-Fetch`. These browsers send it with every request over HTTPS, and a script under their name usually does not. Requests of the system itself with the agent `SLAED/`, such as its self-check, reach neither the statistics nor "Observation". The section only counts bots and does not forbid them anything. Bans are set in `robots.txt`.

### The table of days

Under the windows stands the table of the days of the month, an ordinary list of the panel in one view: the columns sort by a click on their header, and the chosen sort is remembered. The date shows without the year, because the header of the cockpit names the month. Today has the word "Today" in green in place of the weekday. The first row is the total of the month, and it stays first when sorted. The largest value of a column is highlighted. A click on a day shows it on the dial, as a column of the chart does. On a narrow screen the table scrolls sideways inside its block.

* **Unique** — different IP addresses of the day, robots included.
* **Hits** — all loaded pages.
* **Home** — visits of the home page.
* **Referrers** — visitors who came by a link from other sites.
* **Crawlers** — robots of all types, not only search ones. Each address of a robot counts once a day.
* **Audience** — the visitors who came on their own: unique visitors without referers and crawlers.
* **Signed in** — registered users who opened the site under their name. They are counted only while "Enable visitor sessions?" is on in the section "Preferences", window "Sessions and cookies".
* **Time** (of generation), **Queries** (SQL), **Memory** — the load of an average page of the day. Background polling of the panel does not count. A day without a recorded load shows a dash.

> [!TIP]
> There are usually several times more hits than unique visitors, because one visitor opens several pages. If these numbers are close, visitors most often leave from the first page.

---

## 2. Preferences

All settings stand in one window, "General", and the button "Save" saves them. The panel answers "Changes were saved successfully." If the file of settings could not be written, it answers "An error occurred while writing the file!" If the page is out of date, the panel answers "Security token mismatch!": open the tab again and repeat. The answer "A configuration operation was interrupted. New configuration saves are refused until it is restored." means that the configuration must first be restored in the section "Preferences".

* **Enable statistics?** — the main switch of collecting statistics. If you use outside analytics, it can be turned off: the counter files stop growing, and what is collected stays on this page.
* **AI bots**, **Search bots**, **SEO bots**, **Social media bots** and **Other bots** — five fields, one for each type. One entry per line in the form `string from the user agent=Name`, such as `GPTBot=OpenAI GPTBot`. The name may be left out, and then the string itself shows. Case does not matter. A comma separates entries the same way as a new line, so a name must not hold one. The fields are checked in order from top to bottom, and a bot gets the type and the name of the first entry that matches. An entry is needed for the type and a clear name. A bot with the word `bot`, `crawl`, `spider` and the like in its user agent is found without an entry, and so is a script such as `curl` or `python`. Without an entry they count in the type "Others". Short strings are risky, because they match ordinary browsers. The same lists find bots in the section "Online now" of the block "User information" and in the automatic choice of the language.
* **Search engine sites**, **List of social networks** and **List of AI services** — one entry per line, and they put a visit into "Sources". An entry without a dot matches a whole part of a domain: `google` is both `google.fr` and `google.com.hk`. An entry with a dot matches the end of a domain: `ya.ru`. AI services are checked first, so `gemini.google.com` does not count as search. Search is checked next, then social media. Everything else counts as a referral from other sites. The prefixes `www.` and `m.` of the referring address are dropped, so entries are written without them. Entries are saved in small letters, repeats are removed, and a comma separates entries the same way as a new line.

On a system update the bot lists get the new entries of the release, so a bot that was deleted or moved to another type comes back to its former place. An update does not change the lists of sites.

The shipped lists are gathered from open sources: [crawler-user-agents](https://github.com/monperrus/crawler-user-agents) and [ai.robots.txt](https://github.com/ai-robots-txt/ai.robots.txt) (MIT), [searchengine-and-social-list](https://github.com/matomo-org/searchengine-and-social-list) (CC0).
