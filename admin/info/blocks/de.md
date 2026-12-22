# Blöcke und Banner

Das Modul **Blöcke und Banner** bietet Werkzeuge zur Verwaltung der strukturellen Elemente des Themes: der Standardblöcke und der freien Blöcke. Sie können HTML-Code anzeigen, ausführbare PHP-Dateien und RSS-Feeds an festgelegten Positionen der Website einbinden oder sie mit einem Tag in einem Text ausgeben, den ein Administrator mit vollem Zugriff schreibt.

---

## 1. Home

Die Liste aller angelegten Blöcke, nach Positionen gruppiert. Über der Tabelle steht ein Hinweis zur Reihenfolge und zu den freien Blöcken.

**Gruppen der Liste** — Überschriftszeilen für die vier Positionen: *Links*, *Rechts*, *Mitte oben*, *Mitte unten*. Die freien Blöcke stehen in einer eigenen Gruppe am Ende der Liste. Die Überschrift einer Gruppe ist anklickbar: Ein Klick klappt ihre Blöcke ein oder auf (die Pfeilsymbole rechts zeigen den Zustand; der Browser merkt sich die Wahl).

**Spalten der Tabelle:**
* **№** — die Nummer des Blocks. Sie wird im Tag `[block=nummer]` angegeben.
* **Titel** — der Name des Blocks. Das Symbol `i` neben dem Namen zeigt einen Tooltip: „Bezeichnung“, „Sprache“, falls sie festgelegt ist, und „Verbleibende Zeit“. In der letzten Zeile steht die restliche Laufzeit, „Unbegrenzt“ oder „Abgelaufen“.
* **Typ** — die Art des Inhalts (`HTML`, `Datei` oder `RSS/RDF`, `System`). Daneben können zwei Markierungen stehen. **„Blockdatei fehlt“** bedeutet, dass die Datei aus dem Feld „Datei-Name“ im Ordner `blocks/` fehlt; beim Überfahren mit der Maus erscheint der Pfad. **„Keine solche Seite“** bedeutet, dass unter den Anzeigeorten ein Wert steht, dem keine Seite der Website entspricht, zum Beispiel der Name eines gelöschten Moduls. Beim Überfahren mit der Maus zeigt sie diese Werte. Was mit ihnen geschieht, entscheidet der Administrator im Bearbeitungsformular des Blocks.
* **Zugriff** — die Zugriffsstufe (Alle Besucher, Nur angemeldete Benutzer, Nur Administratoren, Nur anonyme Benutzer).
* **Position** — die Reihenfolge der Ausgabe innerhalb der Gruppe. In der Zelle stehen ein Griff zum Ziehen und die Nummer. Bei freien Blöcken steht statt der Nummer der Chip „Freier Block“ mit einem Wind-Symbol. Beim freien festgelegten Block trägt der Chip ein Stecknadel-Symbol, und der Tooltip nennt ihn „Freier festgelegter Block“. Position und Reihenfolge wirken auf freie Blöcke nicht.
* **Status** — ein Symbol des Zustands. Auch im Spaltenkopf steht statt eines Wortes ein Symbol. Ein grünes Häkchen bedeutet, dass der Block aktiv ist, ein grauer durchgestrichener Kreis, dass er ausgeschaltet ist. Das Wort zeigt der Tooltip. Ein Block, dessen Laufzeit abgelaufen ist, erscheint als ausgeschaltet. Der Status wird über den Fächer „Optionen“ umgeschaltet.
* **Optionen** — die Schaltfläche „⋯“ öffnet über der Zeile einen Fächer mit Aktionen (die Nachbarzeilen werden nicht verdeckt): *„Volle Bearbeitung“*, *„Deaktivieren“* oder *„Aktivieren“*, *„Objekt löschen“*. Ein Systemblock lässt sich nicht löschen.

**Reihenfolge ändern** — halten Sie den Griff in der Spalte „Position“ gedrückt und ziehen Sie die Zeile an die neue Stelle. Das Ziehen funktioniert nur innerhalb der eigenen Gruppe; beim Versuch, die Zeile in eine fremde Gruppe zu ziehen, leuchtet die Zielzeile rot auf. Die neue Reihenfolge wird sofort gespeichert, ohne die Seite neu zu laden, die gespeicherte Zeile blinkt kurz grün auf, und die Nummern werden automatisch neu berechnet.

Die Nummern in jeder Gruppe laufen immer lückenlos ab 1. Ein neuer Block kommt ans Ende seiner Position. Ein Block, der im Bearbeitungsformular in eine andere Position verschoben wird, erhält dort seine bisherige Nummer (oder kommt ans Ende, wenn es dort weniger Blöcke gibt), und in der verlassenen Position rücken die Nummern zusammen. Nach dem Löschen eines Blocks rücken die Nummern seiner Position ebenfalls zusammen.

Die Schaltfläche **„Sortierung“** im Hinweis über der Tabelle nummeriert die Blöcke aller vier Positionen neu, lückenlos ab 1. Sie wird gebraucht, wenn die Nummern nach einer manuellen Änderung der Datenbank durcheinandergeraten sind.

> [!NOTE]
> Der Status wird über den Fächer „Optionen“ ohne Neuladen der Seite geändert. Das Symbol in der Spalte „Status“ wechselt sofort, unten erscheint eine Benachrichtigung mit „Rückgängig“, und an den Server geht die Änderung nach 10 Sekunden. Das Löschen funktioniert genauso. Die Zeile verschwindet sofort, und „Rückgängig“ holt sie zurück, solange die 10 Sekunden nicht vergangen sind. Auch das Ändern der Reihenfolge durch Ziehen geschieht ohne Neuladen.

---

## 2. Hinzufügen

Anlegen eines neuen Blocks (HTML, RSS) oder Anbinden einer vorhandenen Datei aus `blocks/`.

* **Titel** — der Name des Blocks, Pflichtfeld, bis 60 Zeichen. Sprachkonstanten des Systems sind zulässig (zum Beispiel `_LOGIN`, `_SEARCH`).
* **Link zum RSS-Kanal** — die Adresse des Newsfeeds, bis 200 Zeichen. Einen Feed unter einer neuen Adresse liest der Block beim Speichern. Lässt er sich nicht lesen, wird der Block nicht gespeichert, und das Formular bleibt mit der Warnung „Probleme mit der RSS-Datei, überprüfen Sie den Link!“ offen. Lässt sich der Feed unter der bisherigen Adresse nicht lesen, wird der Block mit dem bisherigen Text des Feeds gespeichert.
* **RSS-Kanal** — eine Liste fertiger Kanäle. Die Variante „Standard“ nimmt die Adresse aus dem Feld „Link zum RSS-Kanal“, ein Kanal aus der Liste ersetzt sie. Für einen gewöhnlichen Block lassen Sie „Standard“ und einen leeren Link stehen, dann gibt der Block das Feld „Inhalt“ aus.
* **Aktualisieren nach** — wie oft der RSS-Feed gelesen wird (von 30 Min. bis 24 Stunden).
* **Datei-Name** — die Auswahl einer Datei aus dem Ordner `blocks/`. Beim Hinzufügen stehen in der Liste die Dateien, die an keinen Block angebunden sind, und `node.php`, die sich an beliebig viele Blöcke anbinden lässt. Die Variante „Keine“ lässt den Block ohne Datei. Im Bearbeitungsformular eines Dateiblocks stehen in der Liste alle Dateien des Ordners, und die Variante „Keine“ fehlt: Ein Dateiblock bleibt ein Dateiblock. Wählen Sie dort keine Datei, die bereits an einen anderen Block angebunden ist. Sind sowohl eine Datei als auch ein RSS-Feed gewählt, wird der Block zum Dateiblock, und die Adresse des Feeds wird nicht gespeichert. Fehlt die Datei des Blocks auf dem Server, sehen Besucher und Moduladministratoren den Block nicht. Einem Administrator mit vollem Zugriff erscheint an seiner Stelle „Es besteht ein Problem mit diesem Block!“ Im Bearbeitungsformular erhält ein solcher Block eine Warnung, und die verschwundene Datei bleibt mit der Markierung „Blockdatei fehlt“ ausgewählt, bis Sie eine andere wählen.
* **Typ** (nur beim Inhaltsblock `node.php`, im Bearbeitungsformular) — die Inhaltstypen, aus denen der Block seine Liste nimmt. Auswählen lassen sich ein Typ, mehrere oder keiner. In der Liste stehen die Typen, in deren Einstellungen Blöcke eingeschaltet sind. Ohne Auswahl wird die Liste aus allen solchen Typen gebildet. Darunter stehen **Zeigen** („Neu“ oder „Home“, also die für die Startseite markierten Beiträge) und **Anzahl in der Liste**, eine Zahl von 1 bis 50. Ein neuer Block nimmt alle Typen, die Anzeige „Neu“ und 10 Zeilen. Eine Zahl außerhalb dieser Grenzen speichert der Block nicht und antwortet „Es besteht ein Problem mit diesem Block!“ Genauso antwortet er auf die Anzeige „Home“, wenn bei einem ausgewählten Typ in den Einstellungen „Startseite“ ausgeschaltet ist.
* **Inhalt** — der Text des Blocks in Markdown, in einem Editor mit Vorschau. Er wird so gespeichert, wie er eingegeben ist; HTML-Tags außerhalb von `[usehtml]` werden als Text ausgegeben. Das Feld fasst 64 KB, eingebettete Bilder passen nicht hinein: Laden Sie ein Bild als Datei hoch. Ein Block ohne Inhalt, Datei und RSS wird nicht gespeichert — weder beim Hinzufügen noch beim Bearbeiten: Das Formular öffnet sich erneut mit dem Eingegebenen und nennt den Grund. Ebenso lehnt das Formular beim Hinzufügen einen RSS-Feed ab, der sich nicht lesen ließ.
* **Position** — eine der vier Positionen der Seite: *Links*, *Mitte oben*, *Mitte unten*, *Rechts* (wie in der Liste „Home“).
* **Block in den Modulen anzeigen** — die Auswahl der Seiten, auf denen der Block ausgegeben wird. Ein Block ohne ein einziges Häkchen wird auf allen Seiten ausgegeben.

  **Was in der Liste steht.** Die Module der Website, jeder Inhaltstyp einzeln („Neuigkeiten“, „Dateien“, „Dokumentation“ und weitere) und die Seiten des Website-Baukastens, die eine eigene Adresse haben. Ein Block mit Häkchen bei einem Typ wird auf den Seiten dieses Typs ausgegeben, bei einer Seite des Baukastens auf dieser Seite selbst. Der Tooltip am Namen zeigt die Art und den Code, also das Modul, den Typ oder die Seite des Baukastens mit dem Namen `page-<nummer>`. Eine Seite des Baukastens, auf der ein Modul steht, antwortet mit dem Namen ihres Moduls.

  **Keine solche Seite.** Ein Wert, dem keine Seite der Website entspricht, steht in der Liste mit Häkchen und mit der Art „Keine solche Seite“, und über dem Formular erscheint eine Warnung. Entfernen Sie das Häkchen, dann verschwindet der Wert beim Speichern, oder lassen Sie ihn stehen.

  Am Ende derselben Liste stehen besondere Schalter:
  * **Home** — den Block zusammen mit den ausgewählten Seiten auch auf der Startseite zeigen. Ohne diesen Schalter steht ein Block mit ausgewählten Seiten nicht auf der Startseite. Dieses Häkchen allein zeigt den Block nur auf der Startseite.
  * **Nur auf der Hauptseite** — den Block *ausschließlich* auf der Startseite der Website ausgeben. Die Häkchen der Seiten in der Liste werden dabei nicht gespeichert.
  * **In allen Modulen** — den Block auf allen Seiten ausgeben. Die Häkchen der Seiten in der Liste werden dabei nicht gespeichert. Zusammen mit „Nur auf der Hauptseite“ gilt „Nur auf der Hauptseite“.
  * **Alle außer den markierten Modulen** — kehrt die Bedeutung der Häkchen um: Der Block wird überall ausgegeben, *außer* in den ausgewählten Modulen. Zusammen mit „Nur auf der Hauptseite“ wird der Block überall außer auf der Startseite ausgegeben.
  * **Freier Block** — nimmt den Block aus der automatischen Ausgabe der Positionen. Er wird nur über ein Tag ausgegeben (siehe „Arten von Blöcken“). Die übrigen Häkchen werden nur gespeichert, wenn auch „Freier festgelegter Block“ ausgewählt ist.
  * **Freier festgelegter Block** — ein freier Block, der bei der Ausgabe über ein Tag zusätzlich die Einschränkungen der Modulliste und der Schalter darüber beachtet. Wird zusammen mit „Freier Block“ ausgewählt.
* **Sprache** — die Sprache der Website, in der der Block ausgegeben wird, oder „Alle“. Das Feld erscheint, wenn die Website mehrsprachig ist.
* **Aktivieren?** — einschalten (Ja) oder ausschalten (Nein).
* **Dauer, in Tagen** — die Zahl der Tage, die der Block aktiv bleibt, höchstens 3650. `0` bedeutet unbefristet. Bei einem Block mit laufender Frist ist das Feld leer, und der Hinweis darunter nennt die verbleibende Zeit. Ein leeres Feld behält die Frist bei, `0` hebt sie auf, eine Zahl setzt eine neue Frist ab dem Tag des Speicherns. Das Einschalten eines Blocks, dessen Frist bereits abgelaufen ist, hebt diese Frist auf.
* **Nach dem Ablauf** — was die Website nach Ablauf der Frist mit dem Block macht: „Deaktivieren“ oder „Löschen“. Die Aktion wird beim ersten Aufruf einer Seite ausgeführt, auf der der Block ausgegeben wird: an seiner Position oder über ein Tag.
* **Wer kann es anschauen?** — wem die Website den Block zeigt: „Alle Besucher“, „Nur angemeldete Benutzer“, „Nur Administratoren“ oder „Nur anonyme Benutzer“. Ein Administrator mit vollem Zugriff sieht den Block bei jedem Wert.

Die Schaltfläche **„Erstellen“** speichert den Block und öffnet die Liste mit der Meldung „Die Änderungen wurden erfolgreich gespeichert.“

> [!TIP]
> Banner-Code, Skripte von Werbenetzwerken, Zähler der Webanalyse und beliebiges HTML-Markup fügt ein Administrator mit vollem Zugriff in das Feld **Inhalt** innerhalb von `[usehtml]…[/usehtml]` ein — ohne eigene Blockdatei.

---

## 3. Erstellen

Dient zum schnellen Anlegen von PHP- und HTML-Blockdateien direkt aus dem Admin-Panel (im Ordner `blocks/`).

* **Datei-Name** — der Name der Datei in lateinischen Buchstaben, bis 200 Zeichen. Im Namen bleiben Buchstaben, Ziffern, „_“ und „-“, andere Zeichen werden entfernt, und die Endung `.php` wird automatisch angehängt.
* **Typ** — `PHP` oder `HTML`.

Ein Klick auf „Erstellen“ öffnet einen Code-Editor im Vollformat mit Syntaxhervorhebung für den Körper des Skripts (oder das HTML-Markup). Nach dem Speichern öffnet sich die Liste der Blöcke mit der Meldung „Die Datei wurde erfolgreich gespeichert.“, und diese Datei lässt sich auf dem Reiter „Hinzufügen“ auswählen. Konnte die Datei nicht geschrieben werden, öffnet sich der Reiter „Code“ mit der Meldung „Fehler beim Schreiben der Datei!“

Gibt es bereits eine Datei mit diesem Namen, öffnet sich der Editor leer, und darüber steht eine Warnung. Das Speichern ersetzt den Inhalt dieser Datei vollständig.

> [!CAUTION]
> Beim Schreiben des PHP-Codes eines Dateiblocks:
> Für die Ausgabe auf dem Bildschirm verketten Sie die Variable: **`$content .= 'Ihr Markup';`**. Verwenden Sie die Standardfunktionen der Ausgabe `echo`, `print` oder `printf` **auf keinen Fall** direkt im Körper der PHP-Datei des Blocks — das zerstört die Struktur der Ausgabe im Layout des Website-Themes.

> [!NOTE]
> Im Editor wird nur der Körper des Blocks eingegeben: Die technische Hülle — den Dateikopf und den Schutz vor direktem Aufruf `if (!defined('BLOCK_FILE')) { ... }` — fügt das System beim Speichern automatisch hinzu. Beim Typ `HTML` wird der Inhalt innerhalb der Konstruktion `<<<BLOCKHTML ... BLOCKHTML;` gespeichert. Wenn Sie eine Blockdatei von Hand anlegen (per FTP), müssen Sie den Schutz `BLOCK_FILE` selbst hinzufügen.

Die Blockdatei wird mit einer Version geschrieben. Wurde sie geändert, während der Editor offen war, wird das Speichern abgelehnt, und Ihr Text bleibt im Formular. Über dem Formular erscheint eine Warnung, und ein erneutes Speichern schreibt Ihren Text über die fremde Änderung. Leerer Code wird nicht gespeichert. Das Formular bleibt mit einer Warnung offen, und die Datei wird weder angelegt noch geändert.

---

## 4. Code

Ein eingebauter Quellcode-Editor für vorhandene Dateiblöcke.
* **Datei-Name** — eine Ausklappliste der Dateien aus dem Verzeichnis `blocks/`, die an keinen Block angebunden sind: Eine Datei, die in einem Block gewählt ist, erscheint hier nicht.

Die Schaltfläche „Speichern“ unter der Liste öffnet die gewählte Datei im Code-Editor zur direkten Bearbeitung. So müssen Sie sich für kleine Änderungen nicht per FTP verbinden. Über dem Editor nennt die Zeile **Datei-Name** die geöffnete Datei mit ihrem Pfad ab dem Stammverzeichnis des Projekts (`blocks/<datei>`).

---

## 5. Bearbeiten eines Blocks

Das Bearbeitungsformular öffnet „Volle Bearbeitung“ in den „Optionen“ einer Zeile der Liste „Home“. Es steht im Fenster **Block**. In dessen Kopfzeile steht nach dem Namen des Fensters der Titel des Blocks, rechts ein Chip mit der Art: „HTML-Block“, „Dateiblock“ oder „RSS-Block“. Im Formular stehen nur die Felder dieser Art. Beim HTML-Block ist das „Inhalt“, beim Dateiblock „Datei-Name“, beim RSS-Block „Link zum RSS-Kanal“ und „Aktualisieren nach“. Die übrigen Felder sind dieselben wie auf dem Reiter „Hinzufügen“. Die Schaltfläche „Speichern“ öffnet die Liste der Blöcke mit der Meldung „Die Änderungen wurden erfolgreich gespeichert.“

---

## 6. Ankündigung auf der Startseite

Eine Ankündigung für Besucher ist ein gewöhnlicher Block. Legen Sie auf dem Reiter „Hinzufügen“ fest:

* **Titel** und **Inhalt** — Betreff und Text der Ankündigung;
* **Position** — *Mitte oben*: Der Block steht über dem Inhalt der Seite;
* **Block in den Modulen anzeigen** — *Nur auf der Hauptseite*;
* **Dauer, in Tagen** — wie viele Tage die Ankündigung erscheint, `0` — unbefristet;
* **Nach dem Ablauf** — *Deaktivieren*, damit der Block ausgeschaltet in der Liste bleibt, oder *Löschen*;
* **Wer kann es anschauen?** — zum Beispiel *Nur anonyme Benutzer* für einen Aufruf zur Registrierung; **Sprache** — auf einer mehrsprachigen Website.

> [!TIP]
> Ein mittlerer Block ist nur dort sichtbar, wo das Feld **Mittlere Blöcke** der Seite seine Zone zulässt. Die Startseite einer neuen Website zeigt beide Zonen. Das Feld wird in den Einstellungen der Seite im **Website-Baukasten** geändert. Bei einem Modul ohne Seite im Baukasten steht dieses Feld in seinen Einstellungen im Bereich **Module**.

---

## 7. Arten von Blöcken

### Standardblöcke

Sie sind fest an die Positionen in der Vorlage des Themes gebunden (Links, Rechts, Mitte oben, Mitte unten). Sichtbarkeit, Rechte, Anzeigefristen und die Bindung an Module werden über die Standardfelder im Admin-Panel gesteuert. Das Aussehen aller Blöcke legt ein einziges Fragment des Themes fest, eigene Vorlagen je Position gibt es nicht (für den Autor des Themes: `fragments/block-all.html`).

Auf der Website steht bei jedem Block rechts in der Überschrift ein **Zahnrad** — nur ein Administrator mit vollem Zugriff sieht es. Es öffnet drei Aktionen. **Einstellen** öffnet hier das Formular des Blocks, **Ausschalten** nimmt den Block von der Website, **Löschen** löscht ihn nach einer Bestätigung. Ein Systemblock lässt sich nicht löschen. Nach dem Ausschalten und dem Löschen öffnet sich die Liste der Blöcke mit dem Ergebnis. Der Block „Umfrage“ hat nur ein Zahnrad. Darin stehen zuerst das Bearbeiten und das Löschen der Umfrage selbst, dann die Aktionen des Blocks. Der Block „Administration“ hat kein Zahnrad, er hat sein eigenes Bedienfeld. Ein Block mit eigenem Live-Chip, zum Beispiel „Benutzerinformationen“, trägt das Zahnrad links vom Chip.

Eine besondere Unterart sind **Systemblöcke** (Typ `System` in der Liste): eingebaute Blöcke des Kerns, zum Beispiel „Administration“ und „Benutzerblock“. Ihren Inhalt erzeugt das System; Position, Reihenfolge, Rechte und Status werden wie bei gewöhnlichen Blöcken gesteuert. Ein Systemblock lässt sich weder hier noch im **Website-Baukasten** löschen: Er lässt sich nur ausschalten. Seine Art ändert sich nicht: Eine Datei oder eine Feed-Adresse, die mit dem Formular gesendet wird, wird nicht gespeichert, und ein leerer Inhalt gilt nicht als Ablehnungsgrund.

Der Block „Administration“ hat zwei Besonderheiten. Er ist nur für Administratoren sichtbar und steht auf der Website immer **als erster in seiner Spalte**, ganz gleich, welche Reihenfolge er hat. Spalte, Einschalten, Anzeigeseiten und Sprache legt dabei seine Zeile fest. Im Admin-Panel steht er auf der Startseite und, wenn das schwebende Menü in den „Optionen“ ausgeschaltet ist, auf jeder Seite des Admin-Panels. Sonst gäbe es außerhalb der Startseite keine eigenen Links und keine „Beobachtung“. Er enthält die Übersicht der Besucher als Ring mit Anteilen und die Tasten „Admin Panel“, „Beobachtung“, „Aktualisieren“, „Website“ (im Admin-Panel), „Eigene Links“ und „Abmelden“. Auf der Website kommt die Taste „Diese Seite im Panel“ hinzu, wenn die geöffnete Seite einen Bereich im Admin-Panel hat und der Administrator ihn öffnen darf. Sie führt zur Bearbeitung des geöffneten Beitrags, zur Liste seines Typs oder in den Bereich des Moduls im Admin-Panel.

**Beobachtung** — ein Fenster des Administrators mit vollem Zugriff. Es öffnen der Ring der Übersicht und die Taste mit dem Puls, ein Moduladministrator sieht nur die Übersicht. Im Fenster ist zu sehen, wie viele Besucher gerade auf der Website sind, wie viele Seiten sie geöffnet haben und aus wie vielen Ländern sie kommen. Dort stehen auch ein Balken mit Anteilen, die Liste „Wer und wo“, die meistgeöffneten Seiten und die Länder. Die Liste „Wer und wo“ zeigt den Namen, die geöffnete Seite, die IP mit dem Land und die Zeit der letzten Aktion. Ein Schalter oben lässt nur eine Art von Besuchern in der Liste. Bots stehen in der Liste unter denselben Namen wie in der Statistik, zum Beispiel `No Sec-Fetch`. Anfragen des Systems selbst mit dem User-Agent `SLAED/` und die Aufrufe des Schedulers per Cron gibt es im Fenster nicht, weil sie keine Sitzung anlegen. Das Fenster nimmt nur die laufenden Sitzungen, einen Verlauf gibt es darin nicht. Solange es offen ist und der Tab sichtbar ist, werden die Daten im Intervall „Live-Blöcke des Panels“ aus „Einstellungen“ aktualisiert (standardmäßig 10 Sekunden). Der Live-Chip in der Leiste des Fensters pausiert die Aktualisierung und zeigt, wann sie zuletzt stattfand. Das Fenster lässt sich an der Überschrift ziehen und maximieren, „Statistik“ in der Fußzeile führt zum Modul der Statistik.

**Eigene Links** — Links aus dem Inhaltsfeld des Blocks. Nur Administratoren mit vollem Zugriff sehen sie, und jeder öffnet sich in einem neuen Tab. Ein Link wird in Markdown geschrieben, einer pro Listenzeile, in der Form `- [Name](adresse "Hinweis")`. Der Hinweis ist optional. Ein HTML-Link `<a href="adresse">Name</a>` wird ebenfalls gelesen. In Adresse und Hinweis wird `[homeurl]` durch die Adresse der Website aus der Einstellung „URL der Website“ ersetzt (`https://example.com`) und `[host]` durch ihren Namen ohne Protokoll (`example.com`). So führt ein Link zur Prüfung der Website bei einem externen Dienst immer zu dieser Website, zum Beispiel `- [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=[homeurl])`. `[admin]` wird durch die Adresse des Admin-Panels dieser Website mit seinem tatsächlichen Dateinamen ersetzt, deshalb wird ein Bereich des Admin-Panels als `- [Datenbank]([admin]?name=database)` geschrieben und nicht über `admin.php`. Ein Link der Form `javascript:OpenWindow('adresse', …)` wird zu einem gewöhnlichen Link auf diese Adresse, und eine Adresse ohne führendes `/` wird ab dem Stammverzeichnis der Website gelesen. Führt ein Link zu einer Datei innerhalb der Website, die auf dem Server fehlt, wird er mit „Keine Datei“ markiert, und auf der Taste „Eigene Links“ erscheint ein orangefarbener Punkt. Das übrige HTML des Feldes außer den Links erscheint im Block nicht.

### Freie Blöcke

Eine besondere Art von Blöcken. Ein freier Block ist von der automatischen Ausgabe der Positionen ausgenommen und erscheint nur dort, wo im Inhalt ein Einfüge-Tag steht.
Damit ein Block frei wird, wählen Sie beim Hinzufügen oder Bearbeiten in der Tabelle „Block in den Modulen anzeigen“ den Schalter `Freier Block` aus.

Ein freier Block lässt sich auf zwei Arten ausgeben — mit einem Tag im Inhalt und mit einem Tag in der Vorlage des Themes. In beiden Fällen ist `id` die Nummer des Blocks aus der Spalte „№“ der Liste (bei Dateiblöcken wird die ID ihres Eintrags in der Liste verwendet).

**1. Spezial-Tag im Inhalt:** `[block=id]`

Eines der Spezial-Tags des Inhalts-Markups (die vollständige Liste steht in der Hilfe des Bereichs „Einstellungen“, Abschnitt „Markup des Inhalts“). Das Tag gibt den Block in jedem Text der Website aus, zum Beispiel in einem Beitrag, auf einer Seite oder in einer Nachricht im Forum. Schreiben darf es nur ein **Administrator mit vollem Zugriff**, wie `[usehtml]` und `[usephp]`. Bei allen anderen wird das Tag beim Speichern entfernt, deshalb kann der Autor einer Forennachricht oder eines Kommentars keinen Block einsetzen. Ein Tag innerhalb von Backticks oder eines Codeblocks bleibt Text.

**2. Tag in der Vorlage des Themes:** `{% freeblock id %}`

Es steht in den HTML-Dateien des Themes (`public/templates/theme/layouts|partials|fragments/*.html`) — dort, wo der Block im Layout selbst gebraucht wird, außerhalb der Standardpositionen.

Beispiel: `{% freeblock 42 %}` in `layouts/app.html` gibt den Block mit der ID 42 auf allen Seiten aus, die dieses Layout verwenden.

Beide Tags nutzen denselben Ausgabemechanismus und dieselben Regeln (siehe unten); zulässig ist nur eine numerische ID. Verwechseln Sie `{% freeblock id %}` nicht mit der Konstruktion `{% block name %}` — diese gehört zur Vererbung der Layouts in der Template-Engine und hat mit den Blöcken der Website nichts zu tun.

> [!IMPORTANT]
> Ein Block, der als `Freier Block` markiert ist, ist von der automatischen Ausgabe der Website ausgenommen: Er erscheint unabhängig von den Einstellungen nicht mehr an seiner Position. Bei der Ausgabe über ein beliebiges Tag gelten der Aktivitätsstatus, die Laufzeit, die Bindung an die Sprache und die Rechte „Wer kann es anschauen?“; für `Freier festgelegter Block` gelten zusätzlich die Einschränkungen der Modulliste. Existiert der Block nicht, ist er ausgeschaltet oder nach diesen Bedingungen nicht zugänglich, gibt das Tag nichts aus, ohne Fehlermeldung.

> [!NOTE]
> Im Inhalt der Blöcke selbst werden die Tags nicht verarbeitet. Das Tag `[block=id]` in einem HTML-Block und das Tag `{% freeblock id %}` in der Vorlage eines Blocks bleiben ohne Ausgabe. Blöcke lassen sich nicht ineinander verschachteln. Beide Tags funktionieren nur auf der Website und geben auf den Seiten des Admin-Panels keinen Block aus.
