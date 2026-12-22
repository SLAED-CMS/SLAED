# Private Nachrichten

Der Bereich **„Private Nachrichten“** verwaltet die interne Post der Website, über die registrierte Benutzer einander schreiben. Der Administrator kann den gesamten Schriftverkehr einsehen, einzelne Nachrichten löschen und die Regeln einstellen, nach denen die Post im Benutzerbereich arbeitet. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

---

## 1. Home (Liste der Nachrichten)

Eine gemeinsame Tabelle aller Nachrichten der Datenbank, die neuesten oben. Der Seitenwechsel und das Löschen einer Nachricht aktualisieren nur die Tabelle selbst, die Seite des Admin-Panels wird nicht neu geladen.

### Inhalt der Tabelle

* **№** — die Kennung der Nachricht in der Datenbank.
* **Titel** — der Betreff der Nachricht. Das blaue Symbol **`(i)`** vor dem Betreff öffnet ein Popup mit dem vollständigen Text der Nachricht — man muss also nicht jede Nachricht „von innen“ lesen. Unter dem Text stehen im Popup der Status der Nachricht und die IP-Adresse, von der sie gesendet wurde. Das Popup öffnet sich beim Überfahren mit der Maus und beim Fokus über die Tastatur (Tab).
* **Absender** und **Empfänger** — Nicknames als Links zu den Profilen. Gibt es das Konto nicht mehr in der Datenbank, steht in der Zelle „*Gast*“.
* **Datum** — wann die Nachricht gesendet wurde, relativ zur aktuellen Zeit („vor 2 Tagen“). Die genaue Zeit erscheint beim Überfahren mit der Maus.
* **Status** — ein Symbol für einen der fünf Zustände der Nachricht, auch im Spaltenkopf steht ein Symbol. Die Spalte wird nach dem Zustand sortiert. Den Namen des Zustands zeigen der Tooltip beim Überfahren mit der Maus und die Zeile „Status“ im Popup der Nachricht:
  * **Ungelesene Nachricht** (Uhr) — zugestellt, aber vom Empfänger noch nicht geöffnet.
  * **Nachricht gelesen** (grünes Häkchen) — der Empfänger hat die Nachricht geöffnet.
  * **Gespeicherte Nachricht** (grünes Häkchen) — der Empfänger hat die Nachricht in den Ordner „Gespeichert“ verschoben.
  * **Vom Empfänger gelöscht** / **Vom Absender gelöscht** (grauer durchgestrichener Kreis) — eine Seite hat die Nachricht bei sich entfernt, bei der anderen ist sie geblieben. Diese Status erhalten auch die Nachrichten eines gelöschten Kontos: Beim Gesprächspartner bleiben sie erhalten.
* **Optionen** — ein Menü mit der einzigen Aktion „Objekt löschen“. Die Zeile verschwindet sofort, an den Server geht das Löschen aber erst nach 10 Sekunden. Bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung es zurück. Nach dem Löschen antwortet das Admin-Panel „Das Objekt wurde erfolgreich gelöscht.“ Gibt es die Nachricht nicht mehr, antwortet es „Fehler“.

### Sortierung und seitenweise Anzeige

Alle Spaltenköpfe außer „Optionen“ sind anklickbar und sortieren **die Zeilen der aktuellen Seite** — das ist ein schnelles Umordnen der bereits geladenen Liste, keine neue Abfrage an die ganze Datenbank. Der Server liefert immer in der Reihenfolge „Neueste zuerst“. Wie viele Zeilen eine Seite hat und wie viele Schaltflächen der Seitenwechsler zeigt, legen die allgemeinen Einstellungen des Admin-Panels („Einstellungen“, Fenster „Listen und Live-Blöcke“) und die Auswahl der Zeilenzahl am Seitenwechsler fest.

> [!CAUTION]
> Das Löschen im Admin-Panel entfernt die Nachricht physisch aus der Datenbank — sofort bei beiden Teilnehmern des Schriftverkehrs, beim Absender und beim Empfänger. Das Löschen durch einen Benutzer funktioniert anders. Es blendet die Nachricht nur bei der Seite aus, die sie gelöscht hat. Deshalb bleiben solche Nachrichten in dieser Liste mit dem Status „Vom Empfänger gelöscht“ oder „Vom Absender gelöscht“.

**Filter.** Über der Tabelle steht die Filterleiste. Sie enthält **Status** (ungelesen, gelesen, gespeichert, vom Empfänger gelöscht, vom Absender gelöscht) und **Suche**. Wo gesucht wird, wählt man in der Liste neben dem Feld. Das sind „№“, „Titel“, „Absender“, „Empfänger“ oder „IP-Adresse“. Zu Beginn ist „Titel“ gewählt. Die Suche findet auch einen Teil eines Wortes und nimmt von einer langen Anfrage die ersten 64 Zeichen. Treffer sind hervorgehoben, die Taste „/“ setzt den Cursor in das Suchfeld. Zählung, Seiten und Aktionen für ausgewählte Zeilen folgen derselben Bedingung. Passt nichts zur Bedingung, meldet die Liste „Nichts gefunden“ und bietet die Schaltfläche „Filter zurücksetzen“ an.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende einer Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unter der Tabelle stehen „Ausgewählt: N“, die Wahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung sie zurück. Es gibt nur eine Aktion — **Löschen**, und die ausgewählten Nachrichten werden bei beiden Teilnehmern des Schriftverkehrs gelöscht.

**Alle Seiten.** Ist die ganze Seite ausgewählt und gibt es mehr als eine Seite, bietet die Tabelle darüber **„Alle N auswählen“** an, also alle Zeilen des aktuellen Filters. Die gewählte Aktion geht dann nach denselben 10 Sekunden an den Server, in Paketen zu je 100 Zeilen. Eine Zeile über der Tabelle zeigt „X von N verarbeitet“. Die Schaltfläche „Pause“ hält die Arbeit an und setzt sie fort, und „Auswahl aufheben“ beschränkt die Auswahl wieder auf die Seite. Zeilen, die nach dem Anzeigen der Liste hinzugekommen sind, bleiben unberührt. Wird der Tab geschlossen, stoppt die Arbeit, und das bereits Verarbeitete bleibt.

> [!NOTE]
> Den Verlauf eines Schriftverkehrs erkennt man am Betreff: Bei einer Antwort erhält der Benutzer einen Titel mit dem Präfix `Antwort: `, bei einer Weiterleitung mit dem Präfix `Weitergeleitet: `.

---

## 2. Einstellungen

Die Regeln, nach denen die Post im Benutzerbereich arbeitet, und die Größe ihrer Seiten. Alle Einstellungen stehen in einem Fenster „Allgemein“ und werden mit der Schaltfläche „Speichern“ gespeichert. Das Admin-Panel antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Konnte die Datei der Einstellungen nicht geschrieben werden, antwortet es „Fehler beim Schreiben der Datei!“

### Anzeige der Listen

* **Einträge pro Seite der Website** — die Seitengröße in der Post des Benutzers. Ein leeres Feld übernimmt die Zahl aus den „Einstellungen“ (Fenster „Listen und Live-Blöcke“), sie ist im Feld grau zu sehen.
* **Seitennummern im Seitenwechsler der Website** — wie viele Schaltflächen mit Zahlen der Seitenwechsler der Post zeigt, bevor die Reihe mit Auslassungspunkten gekürzt wird (`1 2 3 4 5 … 30`). Im Lieferumfang steht *5*: Die Post ist schmal, und die allgemeine Zahl passt nicht hinein.
* Die Seitengröße und die Zahl der Seitennummern auf dem Reiter „Home“ dieses Bereichs gelten gemeinsam für alle Listen des Admin-Panels und werden in den „Einstellungen“ festgelegt.

### Regeln für das Senden

* **Maximal zulässige Anzahl der Zeichen in einem Wort** — schützt das Layout vor „Bandwürmern“ ohne Umbruch. Eine Nachricht, in deren Text auch nur ein Wort länger als das Limit ist, wird nicht zum Senden angenommen. Den Titel der Nachricht liest diese Prüfung nicht. Die Länge wird in Zeichen gezählt, nicht in Bytes, deshalb zählen kyrillische und lateinische Buchstaben gleich. Standardmäßig *100*.
* **Mindestabstand zwischen Beiträgen, in Sekunden** — die Pause zwischen zwei Nachrichten desselben Absenders, ein Schutz vor Massenversand. Standardmäßig *60*; den geltenden Wert sieht der Benutzer im Hinweis des Sendeformulars — „Intervall 60 Sek.“
* **Das Senden von Nachrichten an sich selbst verbieten?** — bei `Ja` wird eine Nachricht an das eigene Konto abgelehnt, und der Ordner „Eingehende“ lässt sich nicht als persönlicher Notizblock nutzen.

### Kapazität der Ordner

* **Maximale Anzahl eingehender Nachrichten** — wie viele Nachrichten in den Ordner „Eingehende“ eines Benutzers passen (standardmäßig *250*). Ist der Ordner voll, werden diesem Benutzer keine neuen Nachrichten zugestellt: Der Absender erhält eine Ablehnung mit Begründung, der Inhaber des Postfachs den Vorschlag, alte Nachrichten zu löschen.
* **Maximale Anzahl gespeicherter Nachrichten** — dieselbe Kapazität für den Ordner „Gespeichert“ (standardmäßig *250*). Das Limit wird in dem Moment geprüft, in dem der Benutzer eine Nachricht in diesen Ordner verschiebt. Ist kein Platz mehr, werden die Nachrichten nicht verschoben, und der Benutzer sieht „Das Limit von 250 gespeicherten Nachrichten ist erreicht!“ mit dem Rat, alte Nachrichten zu löschen.

> [!IMPORTANT]
> Die Felder, unter denen der Hinweis „Geben Sie ‚0‘ ein, um alle Beschränkungen aufzuheben.“ steht, verstehen die Null gleich — als **keine Begrenzung**, nicht als Verbot. Eine Null bei der Kapazität eines Ordners schaltet die Prüfung auf Überfüllung ab, und der Benutzer sieht am Ring die Aufschrift „Ohne Begrenzung“. Eine Null beim Sendeintervall hebt die Pause auf. Eine Null bei der Wortlänge hebt die Prüfung der Länge auf. Der Ordner „Ausgehende“ ist nie begrenzt — sein Umfang lässt sich nicht einstellen.

### Benachrichtigungen und Gestaltung

* **Benutzer über neue Nachrichten benachrichtigen?** — bei `Ja` geht bei einer neuen Nachricht zusätzlich eine E-Mail an die Adresse des Empfängers. Die Benachrichtigung wird nur gesendet, wenn der Empfänger selbst in seinem Profil die Option „Benachrichtigungen über neue private Nachrichten erhalten?“ eingeschaltet hat — die globale Einstellung setzt sie nicht außer Kraft.
* **Schaltfläche zum Benutzerprofil anzeigen?** — beim Lesen einer Nachricht eine Schaltfläche zum Profil des Gesprächspartners anzeigen.
* **Schaltfläche zur Website des Benutzers anzeigen?** — eine Schaltfläche zu der Website anzeigen, die der Gesprächspartner in seinem Profil angegeben hat. Die Schaltfläche erscheint nur, wenn die Website im Profil eingetragen ist.
* **Private Nachrichten aktivieren?** — der globale Hauptschalter. Bei `Nein` wird die Post auf der ganzen Website abgeschaltet: Es verschwinden die Seite im Benutzerbereich, der Menüpunkt in der Navigation und die Schaltflächen „Private Nachricht senden“ in Profilen, Kommentaren und im Forum.

---

## 3. Wie der Bereich beim Benutzer aussieht

Die Seite der Post im Benutzerbereich ist `Profil → Private Nachrichten`. Wer ihren Aufbau kennt, versteht Anfragen an den Support besser.

### Regale und Kontingente

Über der Post steht eine Leiste aus vier Kacheln. Das sind **Eingehende**, **Ausgehende**, **Gespeichert** und die Aktion **Schreiben**. Jede Kachel trägt einen Ring, der die Füllung des Ordners zeigt, und eine Beschriftung wie „240 von 250“. Ist ein Ordner zu mehr als 95 % gefüllt, kommt zur Beschriftung „10 frei“ hinzu. Bei Ordnern ohne Limit ist der Ring geschlossen und trägt die Beschriftung „Ohne Begrenzung“. Die Farbe des Rings ändert sich mit der Füllung — von ruhig zu alarmierend. Auf „Eingehende“ und „Gespeichert“ stehen Zähler der ungelesenen Nachrichten. Zusammen ergeben sie dieselbe Zahl wie der Zähler in der Navigation des Benutzerbereichs.

### Zwei Spalten

Links steht die Liste der Nachrichten, rechts der Lesebereich. Eine geöffnete Nachricht ersetzt die Liste nicht: Die Scrollposition, die mit Häkchen ausgewählten Nachrichten und die aktuelle Filterung bleiben erhalten. Auf schmalen Bildschirmen erscheinen die Spalten nacheinander, mit der Schaltfläche „Zur Liste“. Eine eingehende Nachricht wird beim Öffnen als gelesen markiert.

### Suche, Filter, Sortierung

Über der Liste steht eine Leiste mit der Suche nach Betreff, Text und Autor, mit Filter-Chips und der Sortierung. Die Chips „Alle“, „Ungelesene“, „Gelesene“, „Letzte Woche“ (Nachrichten der letzten 7 Tage) und „Älter als ein Monat“ (älter als 30 Tage) sind in jedem Ordner dieselben. Sortiert wird nach „Neueste zuerst“, „Älteste zuerst“, „Ungelesene zuerst“ oder „Nach Gegenüber“. Die Zahl an jedem Chip zeigt, wie viele Nachrichten diese Bedingung im aktuellen Ordner finden würde. Am rechten Rand der Filterleiste steht der Zähler „Angezeigt 1–25“, bei aktiver Filterung „N von M gefunden“. Unter der Liste stehen der Seitenwechsler mit der Zeile „1 von 2 · Angezeigt 1–25 · Gesamt 33“ und die Leiste der Massenaktionen.

### Massenaktionen und Fokus-Stapel

Mit Häkchen wählt man Nachrichten aus und wendet eine der Aktionen auf sie an. Im Ordner „Eingehende“ sind das „Als gelesen markieren“, „Als ungelesen markieren“, „Speichern“ und „Löschen“. Im Ordner „Gespeichert“ steht statt „Speichern“ die Aktion „Aus den Gespeicherten entfernen“. Im Ordner „Ausgehende“ gibt es nur „Löschen“. Ist keine Nachricht ausgewählt, antwortet die Seite „Wählen Sie die Nachrichten aus, für die die Aktion gilt.“ Die Aktion führt den Benutzer auf dieselbe Seite mit derselben Suche, demselben Filter und derselben Sortierung zurück.

Solange der Benutzer ungelesene Nachrichten hat, steht über der Liste des Ordners „Eingehende“ der „Fokus“ — ein Stapel aus den sechs neuesten ungelesenen Nachrichten, die gespeicherten mitgezählt. Jede Nachricht des Stapels hat die Aktionen „Zeigen“, „Antwort“, „Als gelesen markieren“, „Speichern“ oder „Aus den Gespeicherten entfernen“ und „Löschen“. Gibt es keine ungelesenen Nachrichten, wird der Stapel nicht angezeigt. Die Kopfzeile des Stapels trägt einen Chip mit dem Zähler der ungelesenen Nachrichten und klappt den Stapel per Klick ein. Der Zustand wird im Browser gespeichert, wie bei den Regalen der Favoriten.

### Benachrichtigungen

Alle Benachrichtigungen der Seite — eine abgelehnte Aktion, die Meldung über das Senden, ein voller Ordner — erscheinen an einer festen Stelle unter dem Fokus-Stapel, nicht innerhalb der Spalten. Diese Stelle wird bei jeder Aktion vollständig neu gezeichnet, deshalb überdauert eine alte Benachrichtigung die nächste nicht.

### Senden, Antworten und Weiterleiten

Das Sendeformular öffnet sich in der rechten Spalte. Das Empfängerfeld schlägt beim Tippen Namen vor. Stimmt ein Name genau mit einem Konto überein, zeigt das Feld die Karte des Empfängers mit einer Einschätzung seines Postfachs. Die Einschätzung lautet „Postfach hat Platz“, „Postfach fast voll“ oder „Postfach ist voll“. „Postfach fast voll“ bedeutet, dass der Ordner für eingehende Nachrichten des Empfängers zu mehr als 75 % gefüllt ist. Genaue Zahlen eines fremden Postfachs zeigt die Karte nicht. Daneben stehen Hinweise zu den geltenden Grenzen für das Sendeintervall, die Länge des Namens und die Länge des Titels. Die Schaltflächen „Antwort“ und „Weiterleiten“ öffnen dasselbe Formular mit bereits eingesetzten Daten, die Schaltfläche „Leeren“ leert alle drei Felder.

Nach dem Senden sieht der Benutzer „Die Nachricht an den Benutzer … wurde erfolgreich gesendet.“ Eine Ablehnung nennt den Grund:

* „Der Name des Empfängers fehlt! Geben Sie den vollständigen Benutzernamen ein oder wählen Sie ihn aus der Liste.“ — das Empfängerfeld ist leer.
* „Kein Empfänger mit diesem Namen gefunden! Überprüfen Sie den eingegebenen Benutzernamen und versuchen Sie es erneut.“ — ein Konto mit diesem Namen gibt es nicht.
* „Das Senden von Nachrichten an sich selbst ist verboten!“ — das Verbot, sich selbst zu schreiben, ist eingeschaltet.
* „Das Feld mit dem Titel/Namen ist leer!“ und „Das Feld mit dem Text ist leer!“ — der Titel oder der Text ist leer.
* „Sie haben ein zu langes Wort eingegeben!“ — ein Wort im Text ist länger als das Limit aus den Einstellungen.
* „Zwischen zwei Beiträgen müssen mindestens 60 Sekunden vergehen.“ — die Pause nach der letzten Nachricht ist noch nicht abgelaufen. Die Zahl stammt aus den Einstellungen.
* „Die Nachricht an den Benutzer … kann nicht gesendet werden, weil sein Posteingang voll ist.“ — das Postfach des Empfängers ist voll.

> [!TIP]
> Ein direkter Link wie `/account/privat/123` öffnet eine bestimmte Nachricht — genau diesen Link enthalten die Benachrichtigungen per E-Mail. Eine fremde Nachricht öffnet sich über einen solchen Link nicht: Der Benutzer sieht einen leeren Lesebereich.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert. Um die allgemeine Zahl aus den „Einstellungen“ zu übernehmen, lassen Sie das Feld des eigenen Seitenwechslers leer: Eine Null nimmt der Browser nicht an.

| Feld | Von | Bis |
| --- | --- | --- |
| Einträge pro Seite der Website | 1 | 100 |
| Seitennummern im Seitenwechsler der Website | 1 | 20 |
| Maximal zulässige Anzahl der Zeichen in einem Wort | 0 | 1000 |
| Mindestabstand zwischen Beiträgen, in Sekunden | 0 | 86400 |
| Maximale Anzahl eingehender Nachrichten | 0 | 100000 |
| Maximale Anzahl gespeicherter Nachrichten | 0 | 100000 |
