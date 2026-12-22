# Umfragen

Im Bereich **„Umfragen“** werden Abstimmungen für die Besucher der Website angelegt. Eine Umfrage hat ihre eigene Seite oder ist an einen Beitrag eines Inhaltstyps gebunden, bei dem die Funktion „Umfragen“ eingeschaltet ist.

---

## 1. Home (Liste der Umfragen)

Der Hauptreiter zeigt die Liste aller Umfragen, die neuesten oben. Die Spalten sind „№“, „Titel“, auf einer mehrsprachigen Website „Sprache“, „Modul“, „Ende“, „Status“ und „Optionen“.
* **Ende** — wann die Umfrage schließt, vom aktuellen Zeitpunkt aus gerechnet, zum Beispiel „in 3 Tagen“ oder „vor 2 Monaten“. Die genaue Zeit erscheint beim Überfahren mit der Maus. Das Veröffentlichungsdatum und den Typ der Umfrage zeigt der Tooltip „i“ beim Titel.
* **Status** — die Lampe leuchtet, solange die Abstimmung läuft, also zwischen dem Veröffentlichungsdatum und dem Enddatum.
* **Detaillierte Ansicht** — öffnet die Seite der Umfrage auf der Website. Die Schaltfläche gibt es nur bei einer Umfrage ohne Modul, deren Abstimmung gerade läuft. Bei einer noch nicht begonnenen, einer beendeten und einer an ein Modul gebundenen Umfrage fehlt sie.
* **Volle Bearbeitung** — öffnet dasselbe Formular wie der Reiter „Hinzufügen“. Das Formular speichert die Umfrage nur, gelöscht wird sie in der Liste. Über dem Formular stehen die aktuellen Ergebnisse der Abstimmung.
* **Objekt löschen** — löscht die Umfrage mit allen Stimmen und Kommentaren. Die Zeile verschwindet sofort, an den Server geht das Löschen nach 10 Sekunden. Bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung es zurück. Die Adresse einer gelöschten Umfrage antwortet „410 Gone“.

**Filter.** Über der Tabelle steht die Filterleiste:
* **Modul** — „Keine“ zeigt die Umfragen ohne Modul, danach folgen die Module, an die Umfragen gebunden sind. Ein Inhaltstyp ist nach Modul und Typ benannt, „Inhalte - Neuigkeiten“.
* **Status** — der Stand der Umfrage nach ihrem Veröffentlichungs- und Enddatum: „Abstimmung läuft“, „Abstimmung hat noch nicht begonnen“ oder „Abstimmung beendet“. Die Einstellung „Nach dem Ablauf“ wirkt sich darauf nicht aus.
* **Sprache** — auf einer mehrsprachigen Website. Zeigt die Umfragen der gewählten Sprache zusammen mit den Umfragen für alle Sprachen.
* **Titel** — die Suche nach dem Titel der Umfrage.

Treffer sind hervorgehoben, die Taste „/“ setzt den Cursor in das Suchfeld. Zählung, Seiten und Aktionen für ausgewählte Zeilen folgen derselben Bedingung. Passt nichts zur Bedingung, meldet die Liste „Nichts gefunden“ und bietet die Schaltfläche „Filter zurücksetzen“ an. Gibt es überhaupt keine Umfragen, meldet die Liste „Keine Information“ und bietet die Schaltfläche „Hinzufügen“ an.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende einer Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unter der Tabelle stehen „Ausgewählt: N“, die Wahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung sie zurück. Es gibt nur eine Aktion — **Löschen**, und die Umfragen werden mit allen Stimmen gelöscht. Nach dem Löschen antwortet die Liste „Das Objekt wurde erfolgreich gelöscht.“ Die Antwort „Fehler“ bedeutet, dass sich mindestens eine Umfrage nicht löschen ließ.

**Alle Seiten.** Ist die ganze Seite ausgewählt und gibt es mehr als eine Seite, bietet die Tabelle darüber **„Alle N auswählen“** an, also alle Zeilen des aktuellen Filters. Die gewählte Aktion geht dann nach denselben 10 Sekunden an den Server, in Paketen zu je 100 Zeilen. Eine Zeile über der Tabelle zeigt „X von N verarbeitet“. Die Schaltfläche „Pause“ hält die Arbeit an und setzt sie fort, und „Auswahl aufheben“ beschränkt die Auswahl wieder auf die Seite. Zeilen, die nach dem Anzeigen der Liste hinzugekommen sind, bleiben unberührt. Wird der Tab geschlossen, stoppt die Arbeit, und das bereits Verarbeitete bleibt.

---

## 2. Eine Umfrage anlegen (Reiter „Hinzufügen“)

Das Formular enthält ausführliche Einstellungen:

* **Titel / Frage** — der Text der Frage, bis 255 Zeichen. Ohne ihn wird das Formular nicht gespeichert und antwortet „Das Feld mit dem Titel/Namen ist leer!“
* **Adresse** — der Teil des Pfads nach `/voting/` bei einer Umfrage ohne Modul. Ein leeres Feld nimmt die Adresse aus dem Titel. Die alte Adresse leitet dauerhaft mit 301 auf die neue weiter. Eine an ein Modul gebundene Umfrage hat keine eigene Seite und keine Adresse.
* **Modul** — ein Inhaltstyp, bei dem die Funktion „Umfragen“ eingeschaltet ist. Um eine Umfrage an einen Beitrag anzuhängen, öffnen Sie das Formular des Beitrags und tragen Sie in das Feld „Umfragen“ die Nummer der Umfrage aus der Spalte „№“ ein. Die Umfrage erscheint auf der Seite des Beitrags. Der Wert „Keine“ lässt die Umfrage ohne Modul, mit einer eigenen Seite im Bereich „Umfragen“ der Website.
* **Veröffentlichungsdatum** und **Enddatum** — dazwischen läuft die Abstimmung. Vor dem Veröffentlichungsdatum gibt es die Umfrage auf der Website nicht. In einem neuen Formular entspricht das Veröffentlichungsdatum der aktuellen Zeit, und das Enddatum liegt 30 Tage später.
* **Sprache** — die Sprachversion der Website, in der die Umfrage erscheint. Das Feld gibt es auf einer mehrsprachigen Website.
* **Kommentare** — „Deaktivieren“ schließt die Diskussion der Umfrage, „Mit Prüfung durch einen Moderator“ und „Ohne Prüfung durch einen Moderator“ öffnen sie. Bei einer an ein Modul gebundenen Umfrage sind die Kommentare immer ausgeschaltet.
* **Auswahl mehrerer Varianten erlauben?** — bei „Ja“ markiert ein Besucher mehrere Antworten mit Kontrollkästchen statt einer mit einem Optionsfeld.
* **Typ** — „Öffentliche Umfrage“ zeigt die Ergebnisse jedem, der abgestimmt hat, und nach dem Ende allen. „Geschlossene Umfrage“ zeigt auf der Website keine Ergebnisse. Wer abgestimmt hat, liest „Danke für Ihre Stimme! Diese Umfrage ist geschlossen, nur die Administration der Website kann die Ergebnisse sehen.“ Die Ergebnisse einer geschlossenen Umfrage sind im Admin-Panel über ihrem Bearbeitungsformular zu sehen. Eine geschlossene Umfrage wird immer mit dem Verhalten „Umfrage deaktivieren“ gespeichert.
* **Nach dem Ablauf** — was mit der Umfrage nach dem Enddatum geschieht:
  * „Umfrage deaktivieren“ — die Umfrage verschwindet von der Website.
  * „Abstimmung deaktivieren“ — die Umfrage bleibt sichtbar, nimmt aber keine neuen Stimmen mehr an.
* **Antwortmöglichkeiten** — jede Möglichkeit steht in einem eigenen Fenster „Antwortmöglichkeit“ unter dem Fenster „Umfrage“. Klicken Sie auf „+“ rechts in der Kopfzeile der letzten Möglichkeit, um die nächste hinzuzufügen. Ihre Zahl legt der Reiter „Einstellungen“ fest. Die anfängliche Zahl der Stimmen ist das Feld „Stimmen“ im Fenster der Möglichkeit. Eine Möglichkeit mit leerem Text wird nicht gespeichert. So wird eine Möglichkeit auch gelöscht: Löschen Sie ihren Text und speichern Sie die Umfrage, dann verschwindet die Möglichkeit mit ihren Stimmen. Das Zeichen `|` im Text einer Möglichkeit wird durch `/` ersetzt.

Die Schaltfläche „Speichern“ speichert die Umfrage und führt mit der Antwort „Die Änderungen wurden erfolgreich gespeichert.“ zur Liste zurück. Die Antwort „Fehler“ bedeutet, dass die Umfrage nicht gespeichert ist. Die Antwort „Sicherheits-Token stimmt nicht überein!“ bedeutet, dass das Formular veraltet ist und neu geöffnet werden muss.

### Wie ein Besucher abstimmt

Ein Besucher markiert eine Möglichkeit und klickt auf „Abstimmen“. Danach sieht er die Ergebnisse einer öffentlichen Umfrage oder den Dank einer geschlossenen. Die Stimme wird über ein Cookie, die IP-Adresse und das Konto für die Dauer aus dem Feld „Intervall zwischen den Abstimmungen, in Tagen“ gespeichert. Deshalb wird von einer IP-Adresse, zum Beispiel aus einem Büro, in einer Umfrage nur eine Stimme angenommen. Ablehnungen der Abstimmung:
* **„Sie haben keine Antwort angegeben!“** Keine Möglichkeit ist markiert.
* **„Ihre Stimme wurde nicht angenommen! Sie haben in dieser Umfrage bereits abgestimmt.“** Die Stimme dieses Besuchers ist bereits gezählt.

Die Seite „Umfragen“ auf der Website listet die Umfragen ohne Modul auf, deren Veröffentlichungsdatum erreicht ist. Eine beendete Umfrage bleibt nur mit dem Verhalten „Abstimmung deaktivieren“ in der Liste.

---

## 3. Einstellungen

* **Intervall zwischen den Abstimmungen, in Tagen** — wie viele Tage sich die Website die Stimme eines Besuchers merkt. Solange die Frist nicht abgelaufen ist, sieht der Besucher statt des Formulars die Ergebnisse, bei einer geschlossenen Umfrage den Dank, und kann kein zweites Mal abstimmen. Im Lieferzustand sind es 30 Tage.
* **Einträge pro Seite der Website** — wie viele Umfragen die Seite der Umfragenliste auf der Website zeigt. Ein leeres Feld nimmt die Zahl aus den „Einstellungen“ (Fenster „Listen und Live-Blöcke“), und diese Zahl ist im Feld grau zu sehen.
* **Seitennummern im Seitenwechsler der Website** — wie viele Seitennummern der Seitenwechsler der Umfragenliste zeigt. Ein leeres Feld nimmt ebenso die allgemeine Zahl.
* **Anzahl der Antwortmöglichkeiten** — wie viele Antwortmöglichkeiten sich im Formular der Umfrage hinzufügen lassen. Im Lieferzustand 25. Eine Umfrage, die schon mehr Möglichkeiten hat, zeigt im Formular alle ihre Möglichkeiten.
* **Im Umfragenblock anzeigen** — welche Umfrage der Block `blocks/voting.php` zeigt. Damit der Block auf der Website erscheint, fügen Sie ihn im Bereich **„Blöcke und Banner“** hinzu und schalten Sie ihn ein. Der Block zeigt eine Umfrage ohne Modul:
  * „Letzte aktive“ — die neueste der Umfragen, deren Abstimmung läuft.
  * „Letzte abgeschlossene“ — die neueste der beendeten.
  * „Zufällige aktive“ — eine zufällige der Umfragen, deren Abstimmung läuft.
  * „Zufällige abgeschlossene“ — eine zufällige der beendeten.

  Eine beendete Umfrage gelangt nur mit dem Verhalten „Abstimmung deaktivieren“ in den Block. Gibt es keine passende Umfrage, zeigt der Block keine Umfrage.

Die Schaltfläche „Speichern“ speichert die Einstellungen und antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Ablehnungen beim Speichern:
* **„Das Feld ‚…‘ nimmt eine Zahl von … bis … an.“** Die Zahl liegt außerhalb der Grenzen, siehe die Tabelle unten.
* **„Sicherheits-Token stimmt nicht überein!“** Das Formular ist veraltet. Öffnen Sie den Reiter „Einstellungen“ erneut und speichern Sie noch einmal.
* **„Fehler beim Schreiben der Datei!“** Die Website konnte die Einstellungsdatei `config/voting.php` nicht schreiben. Prüfen Sie die Rechte dafür.
* **„Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“** Ein früheres Speichern der Einstellungen der Website ist abgebrochen, und die Website nimmt vorerst keine neuen an.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert: 1 im Feld „Intervall zwischen den Abstimmungen, in Tagen“ und 10 im Feld „Anzahl der Antwortmöglichkeiten“. Ein leeres Feld des eigenen Seitenwechslers oder eine Null darin nimmt die allgemeine Zahl aus den „Einstellungen“.

| Feld | Von | Bis |
| --- | --- | --- |
| Intervall zwischen den Abstimmungen, in Tagen | 1 | 3650 |
| Einträge pro Seite der Website | 1 | 100 |
| Seitennummern im Seitenwechsler der Website | 1 | 20 |
| Anzahl der Antwortmöglichkeiten | 1 | 100 |
