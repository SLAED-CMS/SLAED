# Spracheditor

Der Bereich **„Spracheditor“** bearbeitet die Texte der Oberfläche — Meldungen, Beschriftungen von Schaltflächen und Feldern — in allen Sprachen der Website direkt im Admin-Panel. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

---

## 1. Home (Liste der Module)

Der Reiter „Home“ zeigt eine Tabelle aller im System verfügbaren Module und Systemkomponenten, die sich in verschiedene Sprachen übersetzen lassen. Darin stehen der Kern und die Module, die eine eigene Seite auf der Website haben. Die Module sind alphabetisch nach ihren Systemnamen geordnet.

* **№** — die laufende Nummer. (Die Nummer 1 trägt immer der Kern `System`).
* **Bezeichnung** — der öffentliche Name des Moduls in der Sprache des Admin-Panels.
* **Modul** — der technische Name des Verzeichnisses mit den Dateien (zum Beispiel: `news`, `forum`). Bei der Zeile „System“ steht hier „Alle“.
* **Zugriff** — wer das Modul auf der Website sieht (Alle Besucher / Nur angemeldete Benutzer / Nur Administratoren).
* **Status** — ein Symbol: ein grünes Häkchen „Aktiv“ oder ein grauer durchgestrichener Kreis „Inaktiv“. Das Wort zeigt der Tooltip, die Spalte lässt sich nach dem Zustand sortieren. Hier wird der Status nur angezeigt, geändert wird er im Bereich „Module“.
* **Optionen** — die Schaltfläche mit drei Punkten öffnet die Aktionen:
  * `Volle Bearbeitung: Administrator` — die Bearbeitung der Sprachdateien, die im Admin-Panel dieses Moduls verwendet werden. Bei der Zeile „System“ sind das die Texte des ganzen Admin-Panels.
  * `Volle Bearbeitung: Modul` — die Texte, die die Besucher der Website sehen. Bei der Zeile „System“ sind das die allgemeinen Texte der Website.
  * *Fehlt eine der Schaltflächen, hat das Modul keine entsprechenden Sprachdateien.*

---

## 2. Übersetzungsoberfläche

Ein Klick auf die Bearbeitung eines Moduls öffnet die Oberfläche für das Wörterbuch der Konstanten. Die Konstanten sind alphabetisch nach Namen geordnet und auf Seiten verteilt, die Seitennummern stehen unter der letzten Konstante. Wie viele Konstanten auf einer Seite stehen, legt der Reiter „Einstellungen“ fest. Auf der letzten Seite stehen nach allen Konstanten leere Fenster für neue Konstanten, ihre Zahl legt ebenfalls der Reiter „Einstellungen“ fest. Jede Konstante steht in einem eigenen Fenster „Sprachkonstante N“ mit dem Namen der Konstante in der Kopfzeile:

1. **Sprachkonstante** — der technische Name (zum Beispiel `_ACCESS`), der im PHP-Code verwendet wird. Wird der Name in diesem Feld geändert, schreibt der Editor die Konstante mit dem neuen Namen, und die Konstante mit dem alten Namen bleibt in den Dateien. Eine Konstante lässt sich hier nicht aus der Datei löschen.
2. Danach folgen die Felder für die Übersetzung dieser Konstante, eines für jede Sprachdatei im Ordner dieses Textsatzes (Deutsch, Englisch, Französisch, Russisch usw.).
3. **Automatische Übersetzung (Schaltfläche OK)** — die Schaltfläche `OK` steht rechts neben dem Feld jeder Sprache außer der Ausgangssprache. Die Ausgangssprache legt der Reiter „Einstellungen“ fest. Die Schaltfläche nimmt den Text aus dem Feld der Ausgangssprache, fordert eine Übersetzung an und trägt sie anstelle des bisherigen Inhalts in das Feld ihrer Sprache ein. Antwortet der Dienst nicht oder ohne Übersetzung, bleibt das Feld unverändert, und der Browser zeigt das Fenster „Der Übersetzungsdienst hat keine Übersetzung geliefert. Versuchen Sie es später oder übersetzen Sie von Hand.“ In einem Text mit HTML-Tags wird jeder Teil getrennt übersetzt, und ein Teil ohne Übersetzung bleibt in der Ausgangssprache. Die Übersetzung fordert Ihr Browser beim externen Dienst MyMemory an, deshalb geht der Text der Konstante an diesen Dienst. Ist auf dem Reiter „Einstellungen“ ein API-Schlüssel angegeben, übermittelt der Browser dem Dienst auch diesen. Ist das Feld der Ausgangssprache leer, antwortet die Schaltfläche „Kein Text zum Übersetzen gefunden!“ In die Dateien gelangt die Übersetzung erst mit der Schaltfläche „Speichern“.
4. **Speichern** schreibt die Seite in alle Sprachdateien des Moduls und öffnet dieselbe Seite erneut. Bei Erfolg antwortet das Admin-Panel „Die Änderungen wurden erfolgreich gespeichert.“ Ein leeres Feld löscht die Übersetzung nicht. Der Text in der Datei bleibt, und das Formular nennt solche Konstanten in der Warnung „Ein leerer Wert wird nicht gespeichert, der bisherige Text bleibt: …“. Die übrigen Felder der Seite sind dabei gespeichert, obwohl die Antwort „Die Änderungen wurden erfolgreich gespeichert.“ ausbleibt. Ein Zeilenumbruch wird aus dem Wert entfernt, weil der Wert einer Konstante in einer Zeile gespeichert wird. Jede Datei wird ganz ersetzt oder gar nicht geändert. Ließ sich die Datei einer Sprache nicht schreiben, nennt die Warnung diese Sprache, und die übrigen Sprachen werden geschrieben. Über dem Formular steht eine Warnung zu den Rechten, wenn PHP nicht in die Datei schreiben kann.

Klicken Sie vor dem Wechsel auf eine andere Seite der Konstanten auf „Speichern“, denn der Wechsel über eine Seitennummer speichert ungesicherte Felder nicht.

**Neue Konstante.** Öffnen Sie die letzte Seite der Konstanten und füllen Sie ein leeres Fenster aus. Tragen Sie den Namen der Konstante und ihre Texte ein, und klicken Sie dann auf „Speichern“. Der Name besteht aus lateinischen Buchstaben, Ziffern und dem Zeichen `_`, meist mit `_` am Anfang, zum Beispiel `_MYTEXT`. Einen Namen mit einem Leerzeichen oder einem kyrillischen Buchstaben speichert das Formular nicht, und es meldet das auch nicht. Prüfen Sie nach dem Speichern, ob die Konstante in der Liste erschienen ist. Die Konstante gelangt in die Dateien der Sprachen, deren Felder ausgefüllt sind, und steht nach dem Speichern alphabetisch an ihrem Platz.

---

## 3. Einstellungen

Hier werden die Parameter für die automatische Übersetzung und für bequemes Arbeiten festgelegt:

* **API-Schlüssel** — der Schlüssel des Dienstes MyMemory, den der Dienst selbst für Ihr Konto ausgibt. Die Schaltfläche `OK` übermittelt den Schlüssel zusammen mit dem Text, und dann sucht MyMemory die Übersetzung auch in den Übersetzungen, die in Ihrem MyMemory-Konto gespeichert sind. Ohne Schlüssel funktioniert die Schaltfläche ebenfalls. Wie viel Text pro Tag der Dienst kostenlos übersetzt, entscheidet MyMemory.
* **Sprache, von der die Übersetzung erfolgt** — die Basissprache (Bezugssprache) (standardmäßig Russisch). Von ihr aus fordert das System die Übersetzung in die anderen Sprachen an (Englisch, Französisch usw.).
* **Anzahl neuer Felder für Sprachkonstanten** — wie viele leere Fenster für neue Konstanten auf der letzten Seite der Konstanten stehen. Bei 0 gibt es keine leeren Fenster.
* **Konstanten pro Seite** — die Zahl der Konstanten, die auf einer Seite angezeigt werden. Lassen Sie 100 stehen. Auf einer Seite mit Hunderten von Konstanten gibt es so viele Felder, dass der Server womöglich nicht alle annimmt, und ein Teil der Änderungen der Seite wird nicht gespeichert.

Die Schaltfläche **„Speichern“** speichert die Einstellungen, und das Admin-Panel antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Ließ sich die Datei der Einstellungen nicht schreiben, bleiben die Einstellungen unverändert, und es antwortet „Fehler beim Schreiben der Datei!“ oder „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ Liegt eine Zahl außerhalb der Grenzen, nennt es das Feld und die Grenzen und speichert nichts (siehe die Tabelle am Ende der Hilfe).

---

## 4. Sprachdateien beim Update

Ein Update aus dem Admin-Panel (Bereich „Updates“) ersetzt die Sprachdateien des Releases vollständig: die des Kerns (`lang/`), des Admin-Panels (`admin/lang/`) und der mitgelieferten Module (`modules/<modul>/lang/` und `modules/<modul>/admin/lang/`). So erreichen die korrigierten Übersetzungen eines neuen Releases die Website von selbst. Deshalb steht auf der Hauptseite und in der Übersetzungsoberfläche eine gelbe Warnung.

* Änderungen, die hier an diesen Dateien vorgenommen wurden, gehen beim Update verloren. Die bisherigen Dateien bleiben in der Sicherung der Installation, solange sie aufbewahrt wird; aus ihr lassen sich die Änderungen von Hand übernehmen.
* In die Liste „Geänderte Dateien“ auf der Seite „Updates“ gelangen geänderte Sprachdateien nicht: Das Release ersetzt sie ohne Rückfrage.
* „Dateien abgleichen“ auf der Seite „Updates“ zeigt eine hier bearbeitete Datei als geänderte mitgelieferte Datei an — das ist so vorgesehen.
* Die Sprachdateien von Modulen Dritter, die nicht zum Lieferumfang gehören, lässt das Update unberührt.

> [!NOTE]
> **Wie erstellt man Beiträge in verschiedenen Sprachen?**
> Der Spracheditor übersetzt nur die Oberfläche. Um vollständig englischsprachige Neuigkeiten zu erstellen, öffnen Sie den Bereich „Kategorien“, legen dort die Kategorie „International News“ an und wählen in ihrem Feld „Sprache“ Englisch. Das Feld „Sprache“ gibt es im Formular der Kategorie nur auf einer mehrsprachigen Website. Fügen Sie dann die englischsprachige Neuigkeit genau in diese Kategorie ein.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Wert einer neuen Installation. Das sind 5 neue Felder und 100 Konstanten pro Seite.

| Feld | Von | Bis |
| --- | --- | --- |
| Anzahl neuer Felder für Sprachkonstanten | 0 | 1000 |
| Konstanten pro Seite | 1 | 1000 |
