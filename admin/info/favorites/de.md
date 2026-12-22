# Favoriten

Der Bereich **„Favoriten“** sammelt die Lesezeichen, die Benutzer mit dem Stern „Zu Favoriten hinzufügen“ bei Beiträgen und Forenthemen setzen. Seine eigenen Lesezeichen sieht ein Benutzer in seinem Benutzerbereich auf der Seite „Favoriten“. Die Liste dieses Bereichs zeigt die Lesezeichen aller Benutzer: Daran ist zu sehen, welche Beiträge die Besucher interessieren. Hier werden auch die Limits dieser Funktion festgelegt. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

---

## 1. Home

Ein und derselbe Beitrag kann mehrmals in der Liste stehen, wenn verschiedene Benutzer ihn hinzugefügt haben. Die Einträge sind von neu nach alt sortiert.

* **№** — die Nummer des Eintrags.
* **Titel** — der Name der gespeicherten Veröffentlichung als reiner Text; ein langer Name ist gekürzt, der vollständige erscheint beim Überfahren mit der Maus.
* **Modul** — „Forum“ oder das Modul und der Inhaltstyp, zum Beispiel „Inhalte - Neuigkeiten“.
* **Geschrieben von** — der Nickname des Benutzers, der das Lesezeichen gesetzt hat; gibt es den Benutzer nicht, steht in der Zelle „Gast“.
* **Datum** — wann das Lesezeichen gesetzt wurde; die genaue Uhrzeit erscheint beim Überfahren mit der Maus. Ist die Zeit des Lesezeichens nicht gespeichert, bleibt die Zelle leer.
* **Optionen** — die Schaltfläche `…`: **„Detaillierte Ansicht“** öffnet die Seite des Beitrags auf der Website, **„Objekt löschen“** entfernt das Lesezeichen.

> [!CAUTION]
> Das Löschen entfernt die Zeile sofort, an den Server geht es aber erst nach 10 Sekunden, und bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung es zurück. Danach wird das Lesezeichen aus der Datenbank gelöscht und verschwindet aus dem Benutzerbereich des Benutzers.

**Filter.** Über der Tabelle stehen **Modul** („Alle“, das Forum und die Inhaltstypen, die Lesezeichen haben) und **Suche** nach der Nummer des Eintrags („№“) oder nach dem Nickname („Geschrieben von“), zu Beginn ist „Geschrieben von“ gewählt. Die Auswahl eines Moduls gilt sofort, die Suche mit der Schaltfläche „OK“. Gesucht wird nach einem Teil der Nummer oder des Nicknames. Treffer sind hervorgehoben, die Taste „/“ setzt den Cursor in das Suchfeld. Zählung, Seiten und Aktionen für ausgewählte Zeilen folgen derselben Bedingung. Passt nichts zur Bedingung, meldet die Liste „Nichts gefunden“ und bietet die Schaltfläche „Filter zurücksetzen“ an. Gibt es überhaupt keine Lesezeichen, meldet sie „Keine Information“.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende einer Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unter der Tabelle stehen „Ausgewählt: N“, die Wahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung sie zurück. Es gibt nur eine Aktion — **Löschen**.

**Alle Seiten.** Ist die ganze Seite ausgewählt und gibt es mehr als eine Seite, bietet die Tabelle darüber **„Alle N auswählen“** an, also alle Zeilen des aktuellen Filters. Die gewählte Aktion geht dann nach denselben 10 Sekunden an den Server, in Paketen zu je 100 Zeilen. Eine Zeile über der Tabelle zeigt „X von N verarbeitet“. Die Schaltfläche „Pause“ hält die Arbeit an und setzt sie fort, und „Auswahl aufheben“ beschränkt die Auswahl wieder auf die Seite. Zeilen, die nach dem Anzeigen der Liste hinzugekommen sind, bleiben unberührt. Wird der Tab geschlossen, stoppt die Arbeit, und das bereits Verarbeitete bleibt.

> [!TIP]
> Ein Klick auf den Spaltenkopf „Titel“ sortiert die Zeilen der aktuellen Seite: Gleiche Namen stehen nebeneinander, und es ist zu sehen, was am häufigsten gespeichert wird. Bis zu 1000 Lesezeichen auf einer Seite zeigt die Wahl „Alle“ im Chip der Zeilenzahl am Seitenwechsler.

---

## 2. Einstellungen

Der Reiter hat zwei Felder im Fenster „Allgemein“: „Maximale Anzahl“ und „Favoriten aktivieren?“ Die Schaltfläche „Speichern“ speichert beide, und das Admin-Panel antwortet „Die Änderungen wurden erfolgreich gespeichert.“

* Die Seite der Favoriten im Benutzerbereich ist nicht in Seiten aufgeteilt: Alle Lesezeichen liegen in Regalen, ein Regal je Modul. Die Seitengröße und die Zahl der Seitennummern der Favoritenliste im Admin-Panel gelten für alle Listen des Admin-Panels und werden in den „Einstellungen“ festgelegt (Fenster „Listen und Live-Blöcke“).
* **Maximale Anzahl** — die Höchstzahl der Lesezeichen eines Benutzers. Ist sie erreicht, setzt der Stern kein neues Lesezeichen, und sein Tooltip lautet „Die Höchstzahl von N Favoriten ist bereits erreicht“. Wird die Grenze unter den bereits erreichten Stand gesenkt, werden die Lesezeichen der Benutzer nicht gelöscht: Neue lassen sich erst wieder setzen, wenn der Benutzer die überzähligen entfernt hat.
* Lesezeichen setzen nur angemeldete Benutzer. Beim Inhaltstyp muss in seinen Einstellungen im Bereich „Inhalte“ die Funktion „Favoriten“ eingeschaltet sein.

> [!IMPORTANT]
> **Favoriten aktivieren?** — der Hauptschalter. Bei „Nein“ ist der Stern „Zu Favoriten hinzufügen“ auf der ganzen Website ausgeblendet und abgeschaltet, sowohl in den Inhaltstypen als auch im Forum. Die Seite „Favoriten“ und ihr Menüpunkt im Benutzerbereich sind ebenfalls ausgeblendet. Gespeicherte Lesezeichen bleiben in der Datenbank und in der Liste dieses Bereichs.

---

## 3. So sieht es der Benutzer

Die Seite der Lesezeichen im Benutzerbereich ist `Benutzerbereich → Favoriten`. Wer ihren Aufbau kennt, versteht Anfragen an den Support leichter.

* **Kacheln.** Über den Lesezeichen stehen vier Kacheln. Das sind das Kontingent „N von M“ mit der Beschriftung „Frei N von M“ und die Zahl der Module mit der Liste ihrer Namen. Zwei weitere Kacheln zeigen das Modul mit den meisten Lesezeichen und das Datum des letzten Lesezeichens mit seinem Titel. Ist das Limit erreicht, wechselt die Kachel des Kontingents in einen warnenden Farbton.
* **Suche und Regale.** Die Kachel der Suche enthält ein Feld, einen Zähler der Treffer und Chips der Module; die Wahl eines Chips oder eine Eingabe im Feld grenzt die Regale ein, ohne die Seite neu zu laden. Gesucht wird in den Titeln und den Namen der Module, ein Treffer wird hervorgehoben. Darunter steht ein Regal je Modul, absteigend nach der Zahl der Lesezeichen; ein Regal klappt mit einem Klick auf seine Kopfzeile ein und merkt sich den Zustand im Browser. Die Zeile eines Lesezeichens führt zum Beitrag und trägt die Schaltflächen „Zeigen“ und „Löschen“.
* **Leere Liste.** Gibt es keine Lesezeichen oder wurde das letzte gelöscht, steht an der Stelle der Regale die Leeranzeige „Keine Information“. Passt kein Lesezeichen zur Suche oder zum Modul, bleibt die Leeranzeige „Nichts gefunden“ mit der Schaltfläche „Filter zurücksetzen“.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld „Maximale Anzahl“ erhält den Wert einer neuen Installation, 500 Lesezeichen.

| Feld | Von | Bis |
| --- | --- | --- |
| Maximale Anzahl | 1 | 100000 |
