# Einstellungen

Der Bereich **Einstellungen** enthält die allgemeinen Einstellungen der Website und des Admin-Panels. Alles, was auf seinen Reitern gespeichert wird, wird in die Datei `config/global.php` geschrieben. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

Die Einstellungen sind auf 5 thematische Reiter verteilt, und alle ihre Änderungen speichert die gemeinsame Schaltfläche „Speichern“ unten auf jedem Reiter. Daneben stehen in derselben Leiste „Ersetzungen“ — eine eigene Seite mit eigener Datei `config/replace.php` und eigenem Formular — und „Hilfe“, die diese Hilfe öffnet. Die Einstellungen für ausgehende E-Mails liegen im Bereich **„Mail“** auf dem Reiter „Transport“.

**Einstellung finden.** Das Feld im Kopf des Bereichs sucht in den Namen aller Felder aller Reiter: Eine gewählte Zeile öffnet ihren Reiter und setzt den Cursor in das Feld. Die Taste „/“ setzt den Fokus in die Suche, und Strg+K zeigt dieselben Einstellungen als Gruppe „Einstellungen“.

**Prüfung vor dem Speichern.** Ein Feld wird nach dem ersten Speicherversuch und beim Verlassen geprüft. Ist etwas falsch ausgefüllt, wird das Formular nicht abgeschickt: Oben erscheint die Übersicht „Nicht gespeichert, bitte korrigieren: …“ mit Links zu den Feldern, auch zu den Feldern verborgener Reiter. Ein Reiter mit geänderten Feldern ist mit einem Punkt markiert.

**Verlassen ohne Speichern.** Gibt es auf der Seite Änderungen, fragt das Admin-Panel nach, bevor ein Link geöffnet oder ein anderes Formular abgeschickt wird; beim Schließen und Neuladen des Tabs fragt der Browser. Ein Feld, das wieder seinen vorigen Wert hat, gilt nicht als Änderung. So verhält sich jedes Formular des Admin-Panels.

**Antwort nach dem Speichern.** Ein erfolgreiches Speichern antwortet „Die Änderungen wurden erfolgreich gespeichert.“ und öffnet denselben Reiter. Bei einer Ablehnung wird nichts gespeichert. Das Formular öffnet sich mit den gespeicherten Werten, deshalb muss das Eingegebene erneut eingetippt werden. Es gibt folgende Ablehnungen:

* „Sicherheits-Token stimmt nicht überein!“ — das Sicherheits-Token des Formulars stimmte nicht überein. Öffnen Sie den Bereich neu und wiederholen Sie den Vorgang.
* „Prüfen Sie den Wert des Feldes ‚…‘“ — der Name der Website oder das Logo der Website wurde nicht angenommen.
* „Das Feld ‚…‘ nimmt eine Zahl von … bis … an.“ — die Zahl liegt außerhalb der Grenzen. Die Grenzen stehen in der Tabelle am Ende der Hilfe.
* „Ungültige SEO-Vorlage“ mit einer Erläuterung — ein Fehler in der Vorlage für Open Graph oder Schema.org, die Regeln der Vorlagen beschreibt Abschnitt 2.
* „Fehler beim Schreiben der Datei!“ — der Server konnte `config/global.php` nicht schreiben. Prüfen Sie die Schreibrechte. Kann PHP die Datei nicht schreiben, zeigt der Bereich oben eine Warnung.
* „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ — führen Sie zuerst die Wiederherstellung aus, sie ist unten im Abschnitt „Wiederherstellung der Konfiguration“ beschrieben.

---

## 1. Allgemein

Hier werden die grundlegenden Systemangaben und das Verhalten der Website verwaltet. Der Reiter besteht aus sechs Fenstern; die Schaltfläche „Speichern“ darunter schreibt alle Reiter des Formulars auf einmal.

**Fenster „Website“**:
* **Name der Website** — der globale Titel des Projekts: Pflicht, bis zu 255 Zeichen, ohne Steuerzeichen. Er wird so gespeichert, wie er geschrieben ist, und genauso geprüft wie im Website-Baukasten.
* **URL der Website** — die vollständige URL des Projekts mit Schema (zum Beispiel `https://slaed.loc`). Ein Schrägstrich am Ende wird beim Speichern entfernt.
* **Beschreibung** — eine kurze Beschreibung der Website, ein Pflichtfeld. Sie steht im Titel der Startseite nach dem Namen der Website, wenn sie nicht länger als 60 Zeichen ist, und in der Beschreibung des RSS-Feeds.
* **Startdatum der Website** — das Datum, an dem das Projekt gestartet ist.
* **E-Mail des Administrators** — die Absenderadresse (`Von`) in den E-Mails der Website. An sie gehen auch die Benachrichtigungen des Sicherheitssystems.
* **Modul auf der Hauptseite** — die Module, die auf der Startseite der Website ausgegeben werden. Sind mehrere ausgewählt, wird ein zufälliges von denen gezeigt, die für den Besucher geöffnet sind.
* **Globale Systemzeit** — die Zeitzone der Website. Nach ihr zeigen Website und Admin-Panel Datum und Uhrzeit.
* **Website für Wartungsarbeiten schließen?** — bei „Ja“ sieht ein Besucher statt jeder Seite der Website die Meldung „Die Website ist wegen Wartungsarbeiten vorübergehend nicht erreichbar.“, und der Server antwortet mit dem Code 503. Ein angemeldeter Administrator sieht die Website wie gewohnt, das Admin-Panel funktioniert.

**Fenster „Erscheinungsbild“**:
* **Theme** — die Wahl der aktuellen Vorlage aus dem Ordner `public/templates/`.
* **Logodatei der Website** — eine Liste der Dateien `.gif`, `.png`, `.jpg`, `.jpeg`, `.svg` und `.webp` aus dem Ordner `public/templates/IHR_THEME/images/logos/`. Die Liste zeigt die Logos des Themes, das gerade gespeichert ist. Wenn Sie das Theme wechseln, speichern Sie es zuerst und wählen Sie dann ein Logo des neuen Themes. Die Zeile **Logo der Website** darunter zeigt die gewählte Datei. Eine Datei, die es im Ordner nicht gibt, nimmt das Formular nicht an und nennt das Feld in einer Warnung.
* **Logodatei des Admin-Panels** — dieselbe Liste aus dem Ordner `public/templates/admin/images/logos/`, die gewählte Datei zeigt die Zeile **Logo des Admin-Panels**. Gibt es die Datei im Ordner nicht, wird statt einer Ablehnung das Standardlogo `slaed-logo-wordmark-gradient-blue.svg` gespeichert.
* **Benutzer-Editor** — der Inhaltseditor für Besucher und Benutzer. Das ist die einzige Stelle, an der er gewählt wird. Der Editor eines Administrators wird hier nicht festgelegt, er wird im Profil jedes Administrators im Bereich „Administration“ gewählt. Alle Editoren, Speicherformate und der Umgang mit rohem HTML sind unten im Abschnitt „Inhaltseditoren“ beschrieben.
* **Syntaxhervorhebung für Code** — wie die Website Codeblöcke in Texten zeigt. „PHP-Standardmethode“ färbt den Code mit den Mitteln von PHP ein. „PHP-Standardmethode mit Zeilennummern“ tut dasselbe und nummeriert die Zeilen. „Bibliothek Syntax Highlighter“ bindet für den Block ein Skript zur Hervorhebung ein und übergibt ihm die Sprache des Blocks.

**Fenster „Sitzungen und Cookies“**:
* **Cookie-Name für Benutzer** / **Sitzungsname für Administratoren** — interne Namen für die Anmeldung. Gleiche Namen werden nicht gespeichert. Stimmen sie überein, erhalten sie die Präfixe `user-` und `admin-`.
* **Lebensdauer des Benutzer-Cookies, in Tagen** — die Lebensdauer des Anmelde-Cookies und des Cookies der gewählten Sprache.
* **Lebensdauer der Sitzung, in Minuten** — wie viele Minuten ein Besucher ohne neue Aufrufe in der Liste „Jetzt online“ bleibt. Ältere Einträge werden gelöscht. Das Feld wirkt, solange die Sitzungen der Besucher eingeschaltet sind.
* **Sitzungen der Besucher aktivieren?** — schaltet die Erfassung der Online-Besucher und den Abschnitt „Jetzt online“ im Block „Benutzerinformationen“ ein (Zähler, „Mehr lesen“ mit der Liste der Besucher, „Aktualisieren“).
* **Suchmaschinen-Bots im Benutzerblock anzeigen?** — bei „Ja“ erscheinen Bots als eigene Zeile im Zähler des Abschnitts „Jetzt online“ und kommen in die Liste „Mehr lesen“. Bei „Nein“ gibt es keine Zeile für Bots, und die Bots selbst zählen als Gäste. Welcher Besucher als Bot gilt, wird in den Einstellungen des Bereichs „Statistik“ festgelegt.

**Fenster „Listen und Live-Blöcke“**:
* Die ersten vier Felder des Fensters legen die Aufteilung in Seiten für das ganze System fest:
  * **Einträge pro Seite der Website** (standardmäßig 15) — die Seitengröße der Listen der Website. Das sind Kommentare, private Nachrichten, Suche, Forum, Umfragen, Benutzer, das Journal der Anmeldungen und „Meine Beiträge“ im Benutzerbereich, Changelog. Ein Modul kann in seinen Einstellungen eine eigene Zahl festlegen; ein leeres Feld dort übernimmt diese. Ein Inhaltstyp legt die Seitengröße selbst fest, in seinem eigenen Formular.
  * **Seitennummern im Seitenwechsler der Website** (standardmäßig 8) — wie viele Nummern rund um die aktuelle Seite der Seitenwechsler der Website zeigt; die erste und die letzte Seite sind immer sichtbar, eine Lücke wird durch Auslassungspunkte ersetzt. Ein Modul mit wenig Platz für den Seitenwechsler kann eine eigene Zahl festlegen, wie die privaten Nachrichten (5).
  * **Zeilen pro Seite des Panels als Standard, bis in der Liste eine eigene Zahl gewählt ist** (standardmäßig 50) — die Seitengröße aller Listen des Admin-Panels. Die Zahl gilt, solange in der Zeilenauswahl am Seitenwechsler keine eigene gewählt ist. Module haben keine eigene Zahl für das Admin-Panel.
  * **Seitennummern im Seitenwechsler des Panels** (standardmäßig 10) — eine Zahl für alle Listen des Admin-Panels.
* Die nächsten drei Felder legen die Intervalle der Hintergrundaktualisierung für alles fest, was sich selbst aktualisiert. Einen Wert außerhalb der Grenzen speichert das Formular nicht und nennt das Feld mit seinen Grenzen.
  * **Live-Blöcke der Website, Sekunden (5–300, 0 = aus)** (standardmäßig 10) — die Blöcke „Benutzerinformationen“ und „Umfrage“. Bei `0` aktualisieren sie sich nicht selbst und haben keinen Live-Chip. Beim Block „Benutzerinformationen“ bleibt die Schaltfläche „Aktualisieren“. Die Hintergrundaktualisierung zeichnet den Block „Benutzerinformationen“ neu, deshalb klappt die mit „Mehr lesen“ aufgeklappte Liste bei der nächsten Aktualisierung wieder zu.
  * **Live-Blöcke des Panels, Sekunden (10–300)** (standardmäßig 10) — das Cockpit der Startseite des Admin-Panels, „Monitoring“, der laufende Monat der „Statistik“ und das Fenster „Beobachtung“. Im selben Intervall wird die Momentaufnahme des Servers erstellt, also nicht öfter, als das Admin-Panel abfragt, und nicht öfter als einmal in 10 Sekunden.
  * **Benachrichtigungen, Sekunden (30–600)** (standardmäßig 60) — die Glocke und der Block „Erfordern Aufmerksamkeit“ im Admin-Panel, die Warteschlange des schwebenden Menüs und der Zähler der privaten Nachrichten auf der Website.

**Fenster „Panel“**:
* **Notizen des Administrators** — ein Notizblock für Administratoren. Der Text ist für alle Administratoren oben auf der Startseite des Admin-Panels sichtbar, bei leerem Feld gibt es dort keine Notiz.
* **Link zur Website für die IP-Prüfung** — die Adresse des Prüfdienstes, zum Beispiel `https://whatismyipaddress.com/ip/`. Eine IP-Adresse in Listen wird zu einem Link, der sich in einem neuen Tab öffnet. Der Link besteht aus dieser Adresse und der IP selbst, deshalb muss die IP ans Ende der Adresse passen.
* **Editor für die Hilfeseiten aktivieren?** — bei „Ja“ bearbeitet ein Administrator mit vollem Zugriff den Text der Hilfe direkt auf dem Reiter „Hilfe“ des Bereichs.

**Fenster „Debugging“**:
* **Aktivieren von Debug-Erweiterungen** — die Kontrollkästchen wählen, welche Blöcke die Debug-Leiste zeigt. „Deaktivieren“ schaltet sie ganz aus, gleich welche Kontrollkästchen daneben gesetzt sind. „Systemleistung“ fügt den gleichnamigen Block hinzu, für einen Administrator zusätzlich den Block „Fehler und Warnungen“. `POST`, `GET`, `COOKIE`, `FILES`, `SESSION` und `SERVER` zeigen diese Daten der Anfrage, ein leerer Satz wird nicht ausgegeben. `MySQL` zeigt die Abfragen an die Datenbank.
* **Sichtbarkeit der Debug-Funktionen** — wem die Debug-Leiste gezeigt wird. „Alle Besucher“ zeigt sie jedem, der die Website besucht. „Nur Administratoren“ zeigt sie nur einem Administrator mit vollem Zugriff, die übrigen Administratoren sehen sie nicht.
* **Geschwindigkeit der Seitengenerierung anzeigen?** — eine Zeile mit der Erstellungszeit und der Zahl der Abfragen in der Fußzeile der Seite.
* **Entwicklermodus?** — bei „Ja“ erhält die Adresse jedes Stils und Skripts bei jeder Anfrage neu eine Version nach dem Inhalt der Datei, deshalb ist eine Änderung der Datei sofort sichtbar. Statt einer Vorlage, die nicht gefunden wurde oder sich nicht zusammensetzen ließ, zeigt die Seite eine Warnung mit ihrem Pfad. Auf der produktiven Website lassen Sie „Nein“ eingestellt.

---

## 2. SEO

Die Einstellungen der Suchmaschinenoptimierung liegen in drei Fenstern: „Titel und Beschreibung“, „Weiterleitungen“ und „Auszeichnung“.

**Fenster „Titel und Beschreibung“**:
* **Trennzeichen zwischen Namen und Überschriften** — das Zeichen zwischen den Teilen des Seitentitels, zum Beispiel `-` oder `|`. Gespeichert wird ein Zeichen, das erste der eingegebenen.
* **Lange Titel verwenden?** — bei „Ja“ besteht der Seitentitel aus dem Namen des Beitrags, der Kategorie, des Moduls und der Website, getrennt durch das gewählte Zeichen. Bei „Nein“ steht im Titel nur der Name der Seite. Der Titel der Startseite hängt von diesem Schalter nicht ab.
> [!NOTE]
> **Seitenadressen** müssen nicht eingerichtet werden. Jede Seite hat eine lesbare Adresse ohne Nummer, zum Beispiel `/files/moduli`, `/forum/modul-poiska` oder `/users/eduard`. Sie ist zugleich die kanonische (`rel=canonical`). Die Seiten einer Liste erhalten `?page=2`.
>
> * Die Adresse eines Beitrags entsteht beim ersten Veröffentlichen aus dem Titel. Danach ändert sie nur das Feld „Adresse“ im Formular des Beitrags.
> * Die alte Adresse bleibt für immer ihrer Seite zugeordnet und leitet auf die neue weiter.
> * Jede andere Schreibweise derselben Adresse leitet die Website mit einer einzigen dauerhaften Weiterleitung mit dem Code **301** auf die richtige um. Das sind die Abfrageadresse `index.php?name=…`, Großbuchstaben, ein Schrägstrich am Ende, `/index.php/…` und `?num=`.
> * Die Adresse einer gelöschten Seite antwortet mit dem Code **410**. Eine Nummer hinter der letzten Seite einer Liste und `?page=` auf einer Seite ohne Liste antworten mit dem Code **404**.
> * Kennzeichen von Werbung und Zählern (`utm_*`, `PHPSESSID`, `fbclid`, `gclid` und ähnliche) gelangen nicht in die kanonische Adresse. Die Suchseite ist für die Indexierung gesperrt.
> * Lesbare Adressen lassen sich nicht abschalten. Auch die Trennzeichen sind fest: `/` zwischen Bereich und Name, `-` zwischen den Wörtern des Namens.
>
> **Was der Server braucht.** Der Server liefert `index.php` für jede Adresse aus, zu der es keine Datei und keinen Ordner gibt. Bei Apache und LiteSpeed erledigt das die Datei `public/.htaccess`, sie braucht das Modul `mod_rewrite`. Bei nginx ist es die Regel `try_files` aus der Datei `nginx.conf.example`. Ohne das öffnet sich nur die Startseite, und jede andere Seite antwortet mit einem 404-Fehler des Servers selbst.

**Fenster „Weiterleitungen“**:
* **Immer HTTPS verwenden (von http umleiten)?** — eine 301-Weiterleitung jeder `http`-Anfrage auf `https`. Sie berücksichtigt den Header `X-Forwarded-Proto` und gerät deshalb hinter einem Proxy/Load Balancer (SSL wird außerhalb terminiert) nicht in eine Schleife. **Schalten Sie sie nur ein, wenn HTTPS auf dem Server eingerichtet ist.** Ohne HTTPS öffnen sich Website und Admin-Panel nicht mehr, weil jede Anfrage auf `https` umgeleitet wird. Ein Proxy, der den Header `X-Forwarded-Proto` nicht weitergibt, erhält eine endlose Weiterleitung.
* **Einheitliche Domain (www auf die Hauptdomain umleiten)?** — eine 301-Weiterleitung von jedem anderen Namen der Website auf den, der im Feld **„URL der Website“** steht: zum Beispiel `www.site.ru` → `site.ru` oder umgekehrt. Sie beseitigt Dubletten mit www und Spiegel; Pfad und Parameter der Anfrage bleiben erhalten.

> [!NOTE]
> Beide Weiterleitungen und die Zusammenführung der Seitenadressen erledigt das System selbst. Regeln in `.htaccess` oder in den Einstellungen von nginx sind dafür nicht nötig, deshalb funktionieren sie auf jedem Server und gelten für die ganze Website samt Admin-Panel. Ein falsches Protokoll oder einen falschen Host zusammen mit einer alten Seitenadresse korrigiert eine einzige Weiterleitung. Im Lieferumfang sind beide Schalter **ausgeschaltet**.

**Fenster „Auszeichnung“**:
* **Open Graph aktivieren?** — bei „Ja“ erhält jede Seite der Website Open-Graph-Tags für die Vorschaukarten in sozialen Netzwerken. Der Standardsatz enthält den Namen der Website, die Sprache, den Titel, die Beschreibung, das Bild, den Typ und die Adresse der Seite.
* **Open-Graph-Vorlage** — eigene Tags. Ein Tag mit dem Namen eines Standard-Tags ersetzt dieses, die übrigen kommen hinzu. Die Vorlage besteht nur aus `<meta>`-Tags, und jedes hat `property="og:…"` und `content="…"`. Eine leere Vorlage lässt den Standardsatz stehen.
* **Schema.org aktivieren?** — bei „Ja“ erhält die Seite ein Schema.org-Markup für Suchmaschinen. Es beschreibt die Seite, auf der Startseite auch die Website, und den Pfad zur Seite über die Bereiche.
* **Schema.org-Vorlage** — eigene Objekte, sie kommen zu den Standardobjekten hinzu. Die Vorlage besteht aus einem oder mehreren Blöcken `<script type="application/ld+json">`, in jedem ein JSON-Objekt. Außerhalb dieser Blöcke darf im Feld nichts stehen.

In beiden Vorlagen funktionieren Platzhalter. Ihre Liste mit Erklärungen steht unter jedem Feld: `[site]`, `[loc]`, `[title]`, `[desc]`, `[img]`, `[type]`, `[url]`, `[homeurl]`, `[logo]`, `[time]`, `[mtime]`, `[ctitle]`, `[headline]`, `[author]`. Ein Formular mit einem anderen Wort in eckigen Klammern oder mit einer Vorlage, die diesen Regeln nicht folgt, speichert das System nicht. Es antwortet „Ungültige SEO-Vorlage“ und nennt den überzähligen Platzhalter, das Feld oder den Grund.

---

## 3. Lokalisierung

Hier werden die Mehrsprachigkeit des Projekts und die Erkennung des Landes eines Besuchers verwaltet.

**Fenster „Sprache“**:
* **Standardsprache** — die Hauptsprache der Website, die standardmäßig gilt (die Dateien kommen aus dem Verzeichnis `lang/`).
* **Mehrsprachigkeit aktivieren?** — erlaubt mehrere Sprachen; Beiträge mit einer angegebenen Sprache werden nur in dieser Sprache gezeigt.
* **Flaggen statt Auswahlliste anzeigen?** — die Sprachauswahl als Flaggen statt als Ausklappliste.
* **Sprache der Website automatisch an das Land des Besuchers anpassen?** — beim ersten Besuch (solange es kein Cookie der Sprachwahl gibt) wird das Land per GeoIP an der IP erkannt. Der Besucher wird auf die passende Sprache umgeleitet (zum Beispiel DE → Deutsch, US/GB → Englisch). Suchmaschinen-Bots betrifft die automatische Umschaltung nicht. Sie setzt die eingeschaltete Erkennung des Landes voraus (unten).

**Fenster „GeoIP“**:
* **Land des Besuchers per IP erkennen?** — der Hauptschalter. Von ihm hängen die Länderflaggen in den Besucherlisten („Jetzt online“, Bereich „Monitoring“), die Umschaltung der Sprache nach Land und die Länder in der Statistik ab.
* **GeoIP-Cache-Laufzeit, Sekunden** — das Ergebnis der Erkennung per IP wird im Cache gehalten, damit die Datenbank nicht bei jedem Aufruf gelesen wird (standardmäßig 86400 = ein Tag).
* **IP vor dem Speichern anonymisieren?** — beim Speichern der Geodaten wird die Adresse durch einen unumkehrbaren Hash (sha1) ersetzt — empfohlen für die Einhaltung der DSGVO.
* **Vollständige IP-Adresse speichern?** — die ursprüngliche Adresse vollständig aufbewahren. Die vollständige IP wird nur geschrieben, wenn „Vollständige IP-Adresse speichern?“ auf „Ja“ und „IP vor dem Speichern anonymisieren?“ auf „Nein“ steht; in allen anderen Fällen wird der Hash gespeichert.
* **Test-IP** — ein Feld zum Prüfen. Geben Sie eine Adresse ein und speichern Sie. Die Tabelle „Parameter“ unten auf dem Reiter zeigt das Land, den Namen des Landes, den Kontinent, die ASN, die Organisation, den Anbieter und den Status. Eine Zeile ohne Daten zeigt „Keine“, und bei ausgeschalteter Erkennung des Landes steht „Keine“ in allen Zeilen. Eine Eingabe, die keine IP-Adresse ist, wird nicht gespeichert, und das Feld bleibt leer.
* **Tabelle der Datenbanken** unter dem Fenster — die lokalen Datenbanken von MaxMind: **Länderdatenbank** (`storage/geoip/country.mmdb`) und **ASN-Datenbank** (`storage/geoip/asn.mmdb`). Die Spalten zeigen Größe, Datum und Pfad der Datei, in der Spalte „Status“ steht „Gefunden“ oder „Nicht gefunden“. Die Datenbanken liegen auf dem Server — bei der Erkennung werden keine externen Anfragen gestellt.

---

## 4. Zensur

Automatisches Ersetzen verbotener Wörter in den Texten der Besucher. Die drei Felder stehen im Fenster „Zensur“.

* **Zensurmodus** — „Keine“ schaltet die Zensur aus, „Wörter überall im Text filtern“ schaltet sie ein.
* **Verbotene Wörter ersetzen durch** — die Zeichen, die an die Stelle des Wortes treten, zum Beispiel `***`. Ein Pflichtfeld, bis zu 10 Zeichen. Leerzeichen werden beim Speichern daraus entfernt, und lateinische Buchstaben werden klein: `[CUT OFF]` wird als `[cutoff]` gespeichert.
* **Verbotene Wörter** — eine Pflichtliste, durch Kommas getrennt, ohne Leerzeichen. Leerzeichen werden beim Speichern entfernt, deshalb verschmelzen zwei durch ein Leerzeichen getrennte Wörter zu einem.

**So funktioniert es.** Ein Wort wird ersetzt, wenn ein Besucher oder Benutzer einen Text absendet. Die Texte von Administratoren lässt die Zensur unberührt. Ein Wort wird auch innerhalb eines anderen Wortes ersetzt. Lateinische Buchstaben werden ohne Rücksicht auf Groß- und Kleinschreibung verglichen, kyrillische mit, deshalb kommen „Слово“ und „слово“ beide in die Liste.

---

## 5. Ersetzungen

Regeln, nach denen ein Wort im Text bei der Ausgabe durch einen anderen Text oder durch HTML ersetzt wird, zum Beispiel durch einen Link. Die Seite ist nur für einen Administrator mit vollem Zugriff zugänglich, weil die Regeln HTML ohne Prüfung einfügen.

**Wo es wirkt.** Jeder Inhaltstyp hat eigene Regeln: Der Typ wird in der zweiten Reiterleiste gewählt, und die Schaltfläche „Speichern“ schreibt nur ihn. Die Regeln gelten für die Texte der Beiträge dieses Typs, für die Kommentare dazu und für ihre zusätzlichen Felder vom Typ „Textfeld“. Pro Typ lassen sich bis zu 50 Regeln anlegen. Nach dem Speichern wirken die neuen Regeln sofort, den Cache muss man nicht leeren.

**Felder einer Regel:**
* **Wort** — wonach gesucht wird. Gespeichert werden Buchstaben, Ziffern, Leerzeichen im Inneren und die Zeichen `% & / . : ; _ - =`. Ein Plus wird beim Speichern zum Leerzeichen, andere Zeichen werden verworfen, ebenso Leerzeichen an den Rändern. Ein Punkt im Wort steht für ein beliebiges Zeichen.
* **Inhalt** — wodurch ersetzt wird, Text oder HTML. Lassen Sie dieses Feld nicht leer: Das ausgefüllte Wort wird sonst durch die Ziffer `0` ersetzt.

Das Zeichen `|` darf in keinem der beiden Felder stehen, weil es die Teile einer Regel trennt. Ein Formular mit einer solchen Regel speichert nichts und antwortet „Das Zeichen | trennt die Regeln und wird in einer Ersetzung nicht angenommen“ mit den Nummern solcher Blöcke.

**Hinzufügen und entfernen.** Das Symbol „+“ rechts in der Kopfzeile des Blocks „Ersetzung N“ öffnet den nächsten Block, ein zweiter Klick verbirgt ihn. Um eine Regel zu entfernen, leeren Sie beide Felder oder tragen Sie in beide `0` ein und speichern Sie: Der Block verschwindet, und die folgenden rücken an seine Stelle. Wird nur „Wort“ geleert, bleibt die Regel in der Liste, wirkt aber nicht.

> [!WARNING]
> **Groß- und Kleinschreibung, Wortteile.** Bei lateinischen Buchstaben spielt die Schreibung keine Rolle: Die Regel `slaed` greift bei „SLAED“ ebenso wie bei „Slaed“. Bei kyrillischen Buchstaben spielt sie eine Rolle: „Новость“ und „новость“ sind zwei verschiedene Regeln. Eine Regel greift auch innerhalb anderer Wörter: „Spiel“ wird auch im Wort „Beispiel“ ersetzt. Leerzeichen an den Rändern werden beim Speichern abgeschnitten, deshalb lässt sich auf diese Weise kein einzelnes Wort abgrenzen.

> [!NOTE]
> **Reihenfolge.** Die Regeln wirken von oben nach unten. Die Tags des Ausgangstextes lassen sie unberührt, ersetzt wird nur der Text zwischen den Tags. Aber jede weitere Regel sieht das Ergebnis der vorigen, auch das von ihr eingefügte HTML, deshalb kann ein Wort aus der Adresse eines Links in der nächsten Regel greifen.

---

## 6. Optimierung

> [!TIP]
> Das Fenster „Cache“ zeigt einen Bericht über den Cache. Die Kacheln „Gesamtzahl der Dateien“ und „Gesamtgröße der Dateien“ zeigen die Zahl der Dateien und den belegten Platz. Die Zeilen darunter zeigen die Zahl der Dateien in `storage/cache` selbst und in jedem seiner Unterordner, benannt mit dem vollen Pfad (`storage/cache/templates/<design>`, `storage/cache/data`). Die Liste entsteht automatisch — jeder neue Cache-Ordner erscheint darin von selbst.

**Aufbau des Cache**:
* `storage/cache/templates/<design>` — kompilierte Vorlagen (verwaltet von der Template-Engine, werden automatisch wiederhergestellt).
* `storage/cache/data` — vom Parser verarbeiteter Inhalt: das fertige Markup einer Neuigkeit, einer Seite oder eines Kommentars. Gespeichert wird nur, was das Schreiben lohnt: Texte ab 2048 Byte. Kurze Texte werden neu geparst — das Schreiben der Datei würde mehr kosten, als beim Lesen gespart wird. Hier liegen auch die Kategorienkarte und der Cache der MX-Einträge für E-Mail.

**Schaltfläche „Leeren“** (eine normale, in derselben Reihe links neben der blauen „Speichern“) — löscht **alle** Dateien in allen Unterordnern von `storage/cache` vollständig (Vorlagen, Daten der Module). Sperrdateien (`*.lock`) und die Ordnerstruktur selbst bleiben erhalten. Alles Gelöschte wird bei den nächsten Aufrufen automatisch neu erstellt. Verwenden Sie sie nach Änderungen an Vorlagen/Stilen/Skripten oder für ein vollständiges Zurücksetzen. Die Schaltfläche ist nur auf dem Reiter „Optimierung“ sichtbar und antwortet „Die Daten wurden erfolgreich bereinigt.“ Änderungen im Formular speichert sie nicht, speichern Sie diese deshalb zuerst.

**Fenster „Cache“**:
* **Geparste Inhalte zwischenspeichern?** — schaltet das Speichern des fertigen Markups langer Texte in `storage/cache/data` ein. Die Seiten der Website werden bei jeder Anfrage zusammengesetzt; der Parser-Cache erspart nur das wiederholte Parsen desselben Textes. Der Schlüssel eines Eintrags umfasst den Ausgangstext, die Einstellungen des Parsers, das Theme und die Sprache. Deshalb macht eine Änderung des Textes oder der Einstellung den alten Eintrag von selbst ungültig — den Cache von Hand zu leeren ist nicht nötig.
Im selben Ordner liegt die Kategorienkarte jedes Moduls. Sie wird bei jedem Speichern, Löschen oder Sortieren der Kategorien von selbst zurückgesetzt. Cache-Dateien, die länger als einen Tag nicht überschrieben wurden, löscht ein Job des Schedulers. Im Fenster „Cache“ heißt er „Scheduler cachegc“. Die Schaltfläche „Leeren“ löscht alles auf einmal.

**Fenster „Stile und Skripte“**:
* **Stilverzeichnisse** — Dateien und Verzeichnisse mit Stilen, durch Kommas getrennt; der Wert `[theme]` wird durch das aktuelle Theme ersetzt. Jede Datei wird mit einem eigenen Link eingebunden, die Dateien des Themes kommen von selbst hinzu.
* **Skriptdateien** — Dateien und Verzeichnisse mit Skripten, durch Kommas getrennt. Jede Datei wird mit einem eigenen Tag mit `defer` eingebunden, deshalb lädt der Browser sie parallel und führt sie nach dem Parsen der Seite in der angegebenen Reihenfolge aus. Der Wert `[theme]` wird auch hier durch das aktuelle Theme ersetzt.

> [!TIP]
> Die automatische Bereinigung des Cache erledigt der **Scheduler** — der System-Job „Cache cleanup“, standardmäßig **eingeschaltet**, Start um 03:45. Er löscht nur veraltete Dateien, anders als die Schaltfläche „Leeren“ im Fenster „Cache“, die alles entfernt. Wird der Job ausgeschaltet, wächst der Cache ohne Grenze — das Fenster „Cache“ meldet das mit der Zeile „Scheduler cachegc“ und dem Wert „Deaktiviert“.

> [!CAUTION]
> In den Feldern „Stilverzeichnisse“ und „Skriptdateien“ trennt ein Komma die Einträge. Ein Zeilenumbruch statt eines Kommas klebt zwei Einträge zu einem zusammen. Ein Eintrag, der zu keiner Datei und keinem Ordner passt, wird ohne Warnung übergangen, und die Seite bleibt ohne diesen Stil oder dieses Skript. Das Feld „Skriptdateien“ ist Pflicht, aus ihm werden die Hauptskripte der Website und des Admin-Panels eingebunden.

---

## 7. Wiederherstellung der Konfiguration

Die Einstellungen werden in mehreren Schritten gespeichert. Bricht das Speichern ab, zeigt der Bereich die Warnung „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ mit dem Link „Konfiguration wiederherstellen“. Solange die Warnung steht, wird kein Einstellungsformular des Admin-Panels gespeichert.

Der Link öffnet eine Seite mit den Reitern „Einstellungen“, „Wiederherstellung“ und „Hilfe“. Ihre Tabelle enthält diese Zeilen:

* **Vorgang** — die Nummer des unterbrochenen Vorgangs.
* **Datum** — wann er begonnen hat.
* **Phase** — `prepared` oder `committed`. Bei `prepared` bringt die Wiederherstellung die Dateien auf den Stand vor dem Vorgang zurück, bei `committed` führt sie den Vorgang zu Ende.
* **Typ** — der Inhaltstyp, falls der Vorgang ihn geändert hat.
* **Datei** mit dem Namen der Einstellungsdatei — ihr Zustand. `old` bedeutet den Stand vor dem Vorgang, `new` den neuen Stand, `other` bedeutet, dass etwas anderes die Datei geändert hat.
* **Anzuwendender Stand** — was die Wiederherstellung wählt. `old` bringt die Dateien auf den Stand vor dem Vorgang zurück, `new` führt ihn zu Ende. Bei einem Vorgang an einem Inhaltstyp und bei einer Veröffentlichung des Website-Baukastens steht hier ein Satz, dass die Datenbank den Stand bestimmt.

Die Schaltfläche „Konfiguration wiederherstellen“ unter der Tabelle gibt es, wenn das System den Stand selbst wählen kann. Eine erfolgreiche Wiederherstellung antwortet „Die Konfiguration wurde erfolgreich wiederhergestellt.“ und leert den Cache. Danach werden die Einstellungen wieder gespeichert.

Die Schaltfläche fehlt, wenn die Zeile „Anzuwendender Stand“ meldet: „Die Wiederherstellung kann nicht selbst entscheiden, Grund: …. Prüfen Sie die Dateien des Vorgangs in storage/backup/config manuell.“ Es gibt drei Gründe:

* `journal` — der Eintrag über den Vorgang ist nicht lesbar oder passt nicht zu seiner Markierung.
* `source` — die Einstellungsdatei entspricht weder dem Stand vor dem Vorgang noch dem neuen.
* `backup` — die gesicherte Kopie der Datei passt nicht zum Eintrag über den Vorgang.

Auch die Schaltfläche selbst kann ablehnen. Eine Antwort mit dem Grund `proof` bedeutet, dass die Datenbank weder den Stand vor dem Vorgang noch den neuen bestätigt hat. Die Antwort „Fehler beim Schreiben der Datei!“ bedeutet, dass der Server die Einstellungsdatei nicht schreiben konnte. Prüfen Sie die Schreibrechte für den Ordner `config` und klicken Sie erneut auf die Schaltfläche.

Gibt es keinen unterbrochenen Vorgang, antwortet die Seite „Kein unterbrochener Konfigurationsvorgang gefunden, die Konfiguration ist konsistent.“

---

## 8. Inhaltseditoren

Der Inhaltseditor wird **getrennt für zwei Rollen** festgelegt, aber an verschiedenen Stellen:

* **Für Benutzer** — auf dem Reiter „Allgemein“ im Feld **„Benutzer-Editor“**. Das ist die einzige Stelle, an der der Editor der Besucher gewählt wird. Sie selbst ändern ihn nicht.
* **Für Administratoren** — in der Hauptkonfiguration **nicht festgelegt**. Der Editor wird im Profil jedes Administrators im Bereich „Administration“ gewählt oder mit dem Schnellumschalter im Admin-Panel. Ist bei einem neuen Administrator kein Editor gewählt, setzt das Admin-Panel `plain` ein.

Der gewählte Editor gilt für alle Inhaltsfelder in allen Modulen, nicht nur für einen einzelnen Bereich. Die **Schnelle Bearbeitung** von Kommentaren, Nachrichten im Forum und Beiträgen auf den Seiten der Website öffnet den Benutzer-Editor. Das gilt für alle, auch für Administratoren, weil die Bearbeitung auf der Website stattfindet und nicht im Admin-Panel. Die Skripte des Editors werden einmal auf die Seite geladen, ganz gleich, wie viele Editoren dort geöffnet werden. Ein Wechsel des Editors wirkt nur auf **neue** Speicherungen — bereits gespeicherter Inhalt wird nicht umgewandelt und weiterhin korrekt angezeigt, weil die Ausgabe immer durch denselben Parser läuft.

Daneben gibt es den **Code-Editor** (standardmäßig CodeMirror) — in Codefeldern steht er immer; dasselbe CodeMirror lässt sich auch als Inhaltseditor wählen (siehe Tabelle unten). Der Code-Editor dient zum Bearbeiten von Code und Markup in den Dienstbereichen des Admin-Panels: Vorlagen, Blöcke, SQL-Abfragen, Dateien der Kopfzeile / `.htaccess` / `robots.txt` usw.

### Verfügbare Inhaltseditoren

| Editor | Rollen | Speicherformat | Zweck |
|---|---|---|---|
| **Plain Plus** (`plain`) | Benutzer, Admin | Text / Markdown (HTML wird maskiert) | ein einfaches Feld ohne Zusätze; Markup — über Markdown und Spezial-Tags; rohes HTML — nur über `[usehtml]` |
| **TOAST UI** (`toastui`) | Benutzer, Admin | Markdown | ein Editor mit zwei Modi — **Markdown** (Quelltext) und **HTML WYSIWYG** (visuell); beide Modi schreiben beim Speichern **Markdown** |
| **CodeMirror** (`codemirror`) | Benutzer, Admin | Markdown | ein Quelltext-Editor mit Hervorhebung von Markdown, Suche und Einklappen. Speichert Markdown wie TOAST UI, deshalb wechselt die Website zwischen beiden ohne Änderung der Texte |
| **TinyMCE** (`tinymce`) | nur Admin | HTML | visuelles WYSIWYG, speichert fertiges HTML |
| **CKEditor** (`ckeditor`) | nur Admin | HTML | visuelles WYSIWYG, speichert fertiges HTML |

### Wie der Inhalt verarbeitet wird

* **Plain Plus, TOAST UI und CodeMirror** — die Eingabe gilt als **Text / Markdown-Quelltext** und wird so gespeichert, wie sie getippt wurde. Bei der Ausgabe verarbeitet sie der Parser: Markdown plus Spezial-Tags (`[hide]`, `[tabs]`, `[attach]` usw.), und die HTML-Sonderzeichen (`<`, `>`, `&`) werden als Text angezeigt. Das ist der sichere Standardmodus — HTML von Benutzern kann nicht ausgeführt werden.
* **TinyMCE und CKEditor** — die Eingabe gilt als **fertiges HTML**. Maskiert werden nur Anführungszeichen und Sonderzeichen (`"`, `$`, `'`, `\`), spitze Klammern bleiben erhalten, und bei der Ausgabe wird das HTML unverändert ausgeliefert. Deshalb stehen diese Editoren **nur Administratoren** zur Verfügung.

> [!NOTE]
> TOAST UI hat zwei Modi — **Markdown** und **HTML WYSIWYG**, sie werden über Reiter umgeschaltet. „HTML WYSIWYG“ ist die visuelle Bearbeitung desselben Markdown-Dokuments (mit Formatierung, Tabellen usw.) und kein eigenes Speicherformat. Beim Speichern wird in jedem Modus Markdown geschrieben. Fertiges („aktives“) HTML in der Datenbank liefern nur echte HTML-Editoren (TinyMCE/CKEditor).

### Rohes HTML in den Modi Plain Plus, TOAST UI und CodeMirror (für den Administrator)

Rohes HTML im Inhalt wird selten gebraucht, deshalb gibt es keinen eigenen „raw“-Modus — für einzelne Fälle dient das paarige Spezial-Tag **usehtml**. Das öffnende Tag `[usehtml]` steht vor dem HTML-Fragment, das schließende (dasselbe Tag, aber mit einem Schrägstrich vor dem Wort) dahinter. Alles, was dazwischen steht, wird bei der Ausgabe als echtes HTML gerendert. Im Editor TOAST UI fügt die Schaltfläche „HTML“ in der Werkzeugleiste dieses Tag-Paar ein — von Hand tippen muss man es nicht.

Regeln für die Verwendung:

* Schreiben Sie innerhalb des Blocks normale Anführungszeichen `"`, **nicht** `&#034;` (sonst erhalten Sie bei der Ausgabe wörtlich `&#034;`).
* Lassen Sie Struktur-Tags (`[tabs]`, `[tab=…]`) **außerhalb** des usehtml-Blocks, damit der Parser sie verarbeitet.
* Das Tag **ist nur für einen Administrator mit vollem Zugriff verfügbar** — bei allen anderen wird es bei der Eingabe entfernt.

Ebenso funktioniert das paarige Tag **usephp** (öffnend `[usephp]`) — es führt PHP-Code aus: die Schaltfläche „PHP“ in der Werkzeugleiste von TOAST UI, mit Bedacht einsetzen.

> [!CAUTION]
> Die Tags `[usehtml]`, `[usephp]` und `[block=ID]` sind **nur für einen Administrator mit vollem Zugriff** verfügbar. Bei allen anderen, auch bei gewöhnlichen Administratoren, werden die Tags beim Speichern entfernt, in jedem Feld und in jedem Editor. Bei der Ausgabe kehrt diese Möglichkeit nicht zurück. Was im gespeicherten Text fehlt, wird weder dargestellt noch ausgeführt.

### Markup des Inhalts — vollständige Liste

Alles, was unten aufgeführt ist, verarbeitet derselbe Parser bei der Ausgabe, unabhängig vom gewählten Editor. Das ist Markdown nach dem Standard CommonMark mit den Erweiterungen von GFM und darüber sechs Spezial-Tags von SLAED. Emojis sind gewöhnliche Textzeichen, sie fügt die Emoji-Leiste des Editors ein.

**Markdown** — für alle verfügbar

| Schreibweise | Ergebnis |
|---|---|
| `**fett**`, `*kursiv*`, `~~durchgestrichen~~`, `==hervorgehoben==` | Formatierung des Textes |
| `# Überschrift` … `###### Überschrift` | Überschriften in sechs Ebenen; jede hat einen Anker für einen Link |
| `- Punkt` oder `1. Punkt` | Aufzählung und nummerierte Liste; ein verschachtelter Punkt wird mit Einrückung geschrieben |
| `- [ ] Aufgabe`, `- [x] Aufgabe` | Checkliste |
| `> Text` | Zitat; `> > Text` — ein Zitat im Zitat |
| `> [!NOTE]` als erste Zeile eines Zitats | Hinweiskasten; außer `NOTE` gibt es `TIP`, `IMPORTANT`, `WARNING` und `CAUTION` |
| `[Text](https://example.com)` | Link |
| `https://example.com`, `www.example.com`, `<https://example.com>` | Link aus der Adresse selbst |
| `name@example.com` | E-Mail-Link |
| `![Beschreibung](Adresse des Bildes)` | Bild |
| `` `Code` `` | Code innerhalb der Zeile |
| eine Zeile ` ``` ` oder ` ```php `, dann der Code, dann eine Zeile ` ``` ` | Codeblock; die Sprache nach den Backticks schaltet die Hervorhebung ein |
| `***` auf einer eigenen Zeile | Horizontale Linie |
| Zeilen mit durch senkrechte Striche getrennten Zellen und eine Zeile aus Bindestrichen unter dem Tabellenkopf | Tabelle; Doppelpunkte in der Bindestrichzeile legen die Ausrichtung der Spalte fest |
| ein Backslash oder zwei Leerzeichen am Ende der Zeile | Zeilenumbruch innerhalb eines Absatzes |

**Spezial-Tags von SLAED**

Die Spalte „Für wen“ gibt an, wer das Tag **speichern** darf. Geprüft wird beim Schreiben: Ein Tag, das im gespeicherten Text fehlt, erscheint bei der Ausgabe nicht.

| Tag | Was es bewirkt | Für wen |
|---|---|---|
| `[hide]…[/hide]` | Der Inhalt ist nur für angemeldete Benutzer und im Admin-Panel sichtbar; ein Gast sieht einen Platzhalter | alle |
| `[tabs=N]…[/tabs]` mit `[tab=Titel]…[/tab]` darin | Reiter; `N` — die Nummer des Satzes auf der Seite | alle |
| `[attach=datei align=X title=Y]` | Ein Anhang aus `uploads/<modul>/`, beim Typ Node aus `uploads/node/<typ>/`; für Bilder wird automatisch ein Vorschaubild erstellt. Die optionalen Teile folgen in dieser Reihenfolge: `width=W height=H`, dann `rel=R` für eine Galerie, zuletzt `size=full` — das Bild in voller Größe statt der Miniatur | alle |
| `[block=ID]` | Fügt einen freien Block anhand seiner Nummer ein (Bereich „Blöcke und Banner“) | Administrator mit vollem Zugriff |
| `[usehtml]…[/usehtml]` | Der Inhalt wird als echtes HTML ausgegeben | Administrator mit vollem Zugriff |
| `[usephp]…[/usephp]` | Der Inhalt wird als PHP-Code ausgeführt | Administrator mit vollem Zugriff |

Ein Tag wird ohne Leerzeichen nach `[` und vor `]` geschrieben; alles andere in eckigen Klammern bleibt Text oder wird als Markdown gelesen.

> [!NOTE]
> Unsichere Link-Schemata (`javascript:`, `data:`, `vbscript:`) werden immer blockiert — im Inhalt von Benutzern ebenso wie in dem von Administratoren.

> [!TIP]
> Um ein Tag als Beispiel zu zeigen, statt es auszuführen, setzen Sie es in Backticks. Code wird vor den Spezial-Tags verarbeitet, deshalb bleiben `[hide]` und sogar das Paar `[usehtml]…[/usehtml]` innerhalb der Backticks Text.

**Unter den Tags gibt es keine Umfrage — und das soll so bleiben.** Eine Umfrage wird nicht per Tag eingefügt. Sie wird im Formular zum Hinzufügen mit dem Feld **„Umfragen“** an einen Beitrag gebunden (bei Inhaltstypen mit der Funktion „Umfragen“) und als eigener Block über dem Text ausgegeben. Eine Umfrage in der Seitenspalte ist der Block `voting`, der nach der Einstellung des Moduls selbst eine passende Umfrage wählt. Einen freien Block mit einer Umfrage kann ein Administrator mit vollem Zugriff mit dem Tag `[block=ID]` in den Text setzen.

### Empfehlungen zur Wahl

* **Für Benutzer** — belassen Sie `plain` oder `toastui`: Der Inhalt wird immer maskiert, ein XSS-Risiko ist ausgeschlossen.
* **Für Administratoren, die visuell arbeiten**, — `tinymce` oder `ckeditor`.
* **Für Administratoren, die Markup von Hand schreiben**, — `plain` oder `toastui` (Markdown), beliebiges HTML dagegen über `[usehtml]`.

> [!CAUTION]
> Erweitern Sie die Rechte des Benutzer-Editors nicht auf das Speichern von rohem HTML. Inhalt von Benutzern muss immer maskiert werden, sonst entsteht ein XSS-Risiko. HTML-Editoren sind nur für vertrauenswürdige Administratoren gedacht, die Tags `[usehtml]`/`[usephp]` nur für einen Administrator mit vollem Zugriff.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minus oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es antwortet „Das Feld ‚…‘ nimmt eine Zahl von … bis … an.“, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert. Bei den drei Intervallen der Live-Blöcke ist es anders. Ein leeres Feld der Live-Blöcke der Website wird als 0 gespeichert und schaltet sie aus, ein leeres Feld der Live-Blöcke des Admin-Panels wird als 10 gespeichert, ein leeres Feld der Benachrichtigungen als 30.

| Feld | Von | Bis |
| --- | --- | --- |
| Lebensdauer des Benutzer-Cookies, in Tagen | 1 | 3650 |
| Lebensdauer der Sitzung, in Minuten | 1 | 1440 |
| Einträge pro Seite der Website | 1 | 100 |
| Seitennummern im Seitenwechsler der Website | 1 | 20 |
| Zeilen pro Seite des Panels als Standard, bis in der Liste eine eigene Zahl gewählt ist | 5 | 1000 |
| Seitennummern im Seitenwechsler des Panels | 1 | 20 |
| Live-Blöcke der Website, Sekunden (5–300, 0 = aus) | 0 oder 5 | 300 |
| Live-Blöcke des Panels, Sekunden (10–300) | 10 | 300 |
| Benachrichtigungen, Sekunden (30–600) | 30 | 600 |
| GeoIP-Cache-Laufzeit, Sekunden | 0 | 31536000 |
