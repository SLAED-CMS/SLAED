# Suche

Das Modul „Suche“ erfüllt zwei Aufgaben. Dem Besucher gibt es eine Seite für die Suche in den Bereichen der Website. Dem Administrator zeigt es, was Besucher suchen und wie oft.

Das Modul selbst sucht nichts. Es sammelt die Antworten der Quellen. Eine Quelle ist ein Inhaltstyp oder ein Modul mit einem eigenen Such-Handler.

---

## 1. Home (Journal der Anfragen)

Das Journal ist leer, solange der Analysator ausgeschaltet ist, und im Lieferumfang ist er ausgeschaltet. Schalten Sie „Analysator der Suchanfragen aktivieren?“ auf dem Reiter „Einstellungen“ ein, dann füllt sich die Liste ab der ersten Anfrage eines Besuchers.

Über der Liste stehen die Kacheln „Gesamtanfragen“, „Eindeutige“, „Letzte Anfrage“, „Top-Suchanfragen“ und „Top-Modul“. Die Kacheln zählen dieselben Einträge, die der Filter zeigt.

Die Liste zeigt die Einträge der Statistik, die neuesten oben. Ein Eintrag ist eine Anfrage in einem Bereich. Eine Zeile hat die Spalten „Anfrage“, „Modul“, „Zugriffe“, „Datum“ und „Optionen“. „Zugriffe“ zählt, wie oft die Anfrage eingegeben wurde. „Datum“ zeigt die letzte Eingabe. Bei einer Anfrage über alle Bereiche steht in der Spalte „Modul“ „Alle“.

Der Filter über der Liste besteht aus vier Feldern. „Sortieren“ wählt die Spalte, „Reihenfolge“ aufsteigend oder absteigend. „Modul“ lässt die Einträge eines Bereichs übrig. Das Feld „Anfrage“ sucht im Text der Anfrage.

Die Aktionen der Zeile sind „Volle Bearbeitung“ und „Objekt löschen“.

**Formular des Eintrags.** „Volle Bearbeitung“ öffnet die Felder „Anfrage“, „Modul“, „Datum“ und „Zugriffe“. Eine leere Anfrage wird nicht gespeichert, und das Admin-Panel antwortet „Das Feld mit dem Titel/Namen ist leer!“ Eine Anfrage über 255 Zeichen wird gekürzt. Das Modul wird aus derselben Liste gewählt wie im Filter. Das Modul, das beim Eintrag bereits steht, bleibt in der Auswahl, auch wenn es in dieser Liste fehlt. Zugriffe unter eins werden als 1 gespeichert. Gibt es den Eintrag nicht mehr, kehrt das Admin-Panel mit der Antwort „Nichts gefunden“ zur Liste zurück.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende einer Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unter der Tabelle stehen „Ausgewählt: N“, die Wahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung sie zurück. Genauso funktioniert die Top-Liste. Es gibt nur eine Aktion — **Löschen**. In der Top-Liste löscht sie die ganze Phrase, also alle ihre Einträge innerhalb des Filters.

**Alle Seiten.** Ist die ganze Seite ausgewählt und gibt es mehr als eine Seite, bietet die Tabelle darüber **„Alle N auswählen“** an, also alle Zeilen des aktuellen Filters. Die gewählte Aktion geht dann nach denselben 10 Sekunden an den Server, in Paketen zu je 100 Zeilen. Eine Zeile über der Tabelle zeigt „X von N verarbeitet“. Die Schaltfläche „Pause“ hält die Arbeit an und setzt sie fort, und „Auswahl aufheben“ beschränkt die Auswahl wieder auf die Seite. Zeilen, die nach dem Anzeigen der Liste hinzugekommen sind, bleiben unberührt. Wird der Tab geschlossen, stoppt die Arbeit, und das bereits Verarbeitete bleibt.

---

## 2. Top-Suchanfragen

Die Liste fasst gleiche Anfragen aus allen Bereichen in einer Zeile zusammen. An ihr sieht man, was Besucher am häufigsten suchen.

* „Zugriffe“ — die Summe der Zugriffe über alle Einträge der Anfrage. „Modul“ und „Datum“ stammen vom neuesten Eintrag.
* Die Liste öffnet sich absteigend nach Zugriffen sortiert. Filter und Kacheln sind dieselben wie auf dem Hauptreiter.
* Ein Klick auf eine Anfrage öffnet den Hauptreiter mit den Einträgen, die diesen Text enthalten.
* „Volle Bearbeitung“ öffnet den neuesten Eintrag der Anfrage.
* „Objekt löschen“ entfernt die Anfrage vollständig, alle ihre Einträge innerhalb des Filters.

---

## 3. Einstellungen

Die Seite besteht aus dem Fenster „Allgemein“ und der Tabelle der Quellen darunter. Die Schaltfläche „Speichern“ schreibt sowohl die Einstellungen als auch die Häkchen der Tabelle.

**Allgemein.** Das Fenster hat fünf Felder. Das sind „Analysator der Suchanfragen aktivieren?“, „Minimale Anzahl der Zeichen in der Suchanfrage“ und „Höchstzahl der Ergebnisse aus einem Bereich“. Außerdem stehen hier „Einträge pro Seite der Website“ und „Seitennummern im Seitenwechsler der Website“. Was jedes bedeutet, steht in der Tabelle unten.

**Quellen.** Die Tabelle zeigt alle Orte, an denen die Suche suchen kann. Das sind die Inhaltstypen und die aktiven Module der Website, die allen Besuchern offenstehen. Eine Zeile enthält den Titel, die Kennung, das Modul und den Zustand. Das Häkchen am Ende der Zeile nimmt die Quelle in die Suche auf. Das Häkchen im Spaltenkopf setzt oder entfernt alle Häkchen auf einmal. Zeilen ohne Handler stehen am Ende der Tabelle.

| Modul | Was es ist |
|---|---|
| Inhalte | Ein Inhaltstyp von Node |
| Modul | Ein Modul der Website mit eigener Seite |

| Zustand | Was es ist |
|---|---|
| Ein | Die Quelle nimmt an der Suche teil und steht in der Auswahl des Bereichs auf der Suchseite |
| Aus | Die Quelle kann suchen, ist aber nicht in die Suche aufgenommen |
| Kein Handler | Das Modul hat keinen Such-Handler. Es hat kein Häkchen und lässt sich nicht einschalten |

Der Schalter über der Tabelle lässt die Zeilen eines Zustands übrig. Er zeigt alle Zeilen, die eingeschalteten, die ausgeschalteten oder die Zeilen ohne Handler. Zeilen blendet er nur aus. Die Häkchen ausgeblendeter Zeilen werden zusammen mit den übrigen gespeichert.

Ein Modul, das für einen Teil der Besucher gesperrt ist, kommt nicht in die Tabelle und nimmt nicht an der Suche teil. Ein ausgeschalteter Inhaltstyp steht in der Tabelle, aber auf der Website wird in ihm nicht gesucht, solange der Typ nicht eingeschaltet ist.

Das Häkchen eines Inhaltstyps wird in die Einstellungen des Typs selbst geschrieben. Wurde dieser Typ während der Bearbeitung in einem anderen Fenster geändert, wird sein Häkchen nicht geschrieben, und das Admin-Panel nennt den Typ. Die Einstellungen und die Häkchen der Module sind zu diesem Zeitpunkt bereits gespeichert. Laden Sie die Seite neu und setzen Sie das Häkchen des Typs erneut.

**Was jedes Feld bedeutet.**

| Parameter | Beschreibung |
|---|---|
| **Quellen** | Die Module, in denen die Suche erlaubt ist. Sie werden in der Tabelle der Quellen mit einem Häkchen versehen. Das Häkchen eines Inhaltstyps wird in den Einstellungen des Typs selbst gespeichert. |
| **Minimale Anzahl der Zeichen in der Suchanfrage** | Die Mindestlänge der Suchzeichenfolge. |
| **Höchstzahl der Ergebnisse aus einem Bereich** | Mehr Ergebnisse als diese Zahl nimmt die Suche aus einem Bereich nicht. Alle Inhaltstypen zusammen zählen als ein Bereich. Die Länge der Anfrage begrenzt diese Zahl nicht. |
| **Einträge pro Seite der Website** | Wie viele Ergebnisse die Seite der Suchergebnisse auf der Website zeigt. Ein leeres Feld übernimmt die Zahl aus den „Einstellungen“ (Fenster „Listen und Live-Blöcke“), sie ist im Feld grau zu sehen. |
| **Seitennummern im Seitenwechsler der Website** | Wie viele Seitennummern der Seitenwechsler der Ergebnisse zeigt; ein leeres Feld übernimmt ebenso die allgemeine Zahl. |
| **Analysator der Suchanfragen aktivieren?** | „Ja“ schaltet das Schreiben der Anfragen der Besucher in die Statistik ein. Bei „Nein“ wachsen das Journal und die Top-Liste nicht. |

> [!WARNING]
> Der Wert des Parameters **„Minimale Anzahl der Zeichen in der Suchanfrage“** ist wichtig für die Geschwindigkeit der Website. Eine Anfrage aus einem oder zwei Buchstaben zwingt die Website, alle Einträge durchzugehen, und findet fast alles. Die Suche dauert lange, und das Ergebnis ist nutzlos. Setzen Sie mindestens 3 Zeichen. Dieselbe Zahl legt fest, ab welcher Länge die Vorschläge bei der Benutzersuche im Admin-Panel und die Vorschläge der Suche in den Beiträgen erscheinen.

---

## 4. Löschen

Der Reiter löscht Einträge der Statistik. Das Formular hat drei Felder.

| Feld | Was es ist |
|---|---|
| Modul | Der Bereich für den Modus „Nach Modul löschen“ |
| Tage | Das Alter der Einträge für den Modus „Einträge löschen, die älter sind als“. Im Feld steht 30 |
| Löschen | Der Modus des Löschens |

| Modus | Was gelöscht wird |
|---|---|
| Suchstatistik löschen | Alle Einträge. Dieser Modus ist gewählt, wenn sich das Formular öffnet |
| Nach Modul löschen | Die Einträge des gewählten Moduls |
| Einträge löschen, die älter sind als | Einträge, deren letzte Eingabe älter als die angegebene Zahl von Tagen ist |
| Leere Suchanfragen löschen | Einträge ohne Text der Anfrage |

Die Schaltfläche „Löschen“ fragt zuerst nach der Bestätigung „Die gewählten Einträge der Statistik löschen?“ Gelöschte Einträge lassen sich nicht wiederherstellen. Gelöscht wird nur, was der gewählte Modus nennt. Nach dem Löschen antwortet das Admin-Panel „Das Objekt wurde erfolgreich gelöscht.“ Der Modus „Nach Modul löschen“ mit dem Punkt „Alle“ oder mit einem Modul, das nicht in der Liste steht, löscht nichts, und das Admin-Panel antwortet „Fehler“. Genauso antwortet der Modus „Einträge löschen, die älter sind als“ mit 0 Tagen.

---

## 5. Die Suchseite auf der Website

Die öffentliche Suche ist unter der Adresse `/search` erreichbar.

Das Suchformular nimmt eine Zeile ein. Darin stehen die Auswahl des Bereichs, das Feld „Suche“ und die Schaltfläche „Suche“.

* Die Auswahl des Bereichs öffnet sich auf dem Punkt „In allen Bereichen“. Dann läuft die Suche über alle eingeschalteten Quellen. Die übrigen Punkte grenzen die Suche auf eine Quelle ein.
* Das Feld „Suche“ nimmt bis zu 100 Zeichen an. Die Anfrage wird als Ganzes gesucht, als eine Zeichenfolge, im Titel und im Text der Einträge.
* Solange keine Anfrage eingegeben ist, steht unter dem Formular eine Erklärung zur Suche.
* Eine Zeile des Ergebnisses enthält den Bereich und die Kategorie des Eintrags, den Titel, einen Auszug aus dem Text und das Datum. Die Zahl der Kommentare, die Zahl der Aufrufe und der Autor erscheinen, wenn die Quelle sie liefert.
* Die Ergebnisse sind nach Quellen geordnet, nicht als gemeinsamer Strom nach Datum. Zuerst stehen die Ergebnisse der Module (Forum, Umfragen), innerhalb eines Moduls die neuesten oben. Danach folgen die Beiträge.
* Die Anfrage ist im Titel und im Auszug hervorgehoben. Über den Link eines Ergebnisses geht die Anfrage auch auf die Seite des Eintrags mit, deshalb hebt die Seite eines Forenthemas sie ebenfalls hervor.
* Der Moderator eines Bereichs sieht am Ergebnis ein Menü zum Bearbeiten des Eintrags.
* Die Zahl der Ergebnisse pro Seite und die Zahl der Seitennummern werden in den „Einstellungen“ des Moduls festgelegt.

> [!IMPORTANT]
> Eine Anfrage, die kürzer als die Mindestlänge ist, wird nicht gesucht und kommt nicht in die Statistik. Die Seite antwortet „Minimale Anzahl der Zeichen in der Suchanfrage“ und nennt die Zahl aus den Einstellungen. Bei eingeschaltetem Analysator wird jede ausgeführte Anfrage in die Statistik geschrieben. Anfragen von Suchrobotern kommen nicht hinein.

---

## 6. Statistik und Last

Die Statistik speichert nicht jede Eingabe als eigene Zeile. Die erste Eingabe einer Anfrage in einem Bereich legt einen Eintrag mit einem Zugriff an. Jede weitere Eingabe derselben Anfrage im selben Bereich fügt ihm einen Zugriff hinzu und aktualisiert das Datum. Dieselbe Anfrage in einem anderen Bereich erhält einen eigenen Eintrag. So bleibt die Statistik kompakt.

> [!CAUTION]
> **Kontrolle der Last.** Die Suche vergleicht die Anfrage mit dem Titel und dem Text jedes Eintrags und nutzt keine Volltextindizes. Auf einer Website mit Zehntausenden von Einträgen belastet eine solche Suche die Datenbank. Nehmen Sie dann weniger Quellen in die Suche auf und leeren Sie die Statistik rechtzeitig auf dem Reiter „Löschen“.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert. Das ist 3 im Feld „Minimale Anzahl der Zeichen in der Suchanfrage“ und 500 im Feld „Höchstzahl der Ergebnisse aus einem Bereich“. Ein leeres Feld des eigenen Seitenwechslers oder eine Null darin übernimmt die allgemeine Zahl aus den „Einstellungen“.

| Feld | Von | Bis |
| --- | --- | --- |
| Minimale Anzahl der Zeichen in der Suchanfrage | 1 | 50 |
| Höchstzahl der Ergebnisse aus einem Bereich | 1 | 100000 |
| Einträge pro Seite der Website | 1 | 100 |
| Seitennummern im Seitenwechsler der Website | 1 | 20 |

---

## Für den Serveradministrator und den Entwickler

### Such-Handler eines Moduls

> [!NOTE]
> Dieser Abschnitt ist für den Entwickler eines Moduls geschrieben. Dem Administrator der Website genügt es, eines zu wissen. Ein Modul ohne Handler steht in der Tabelle der Quellen mit dem Zustand „Kein Handler“, und es lässt sich nicht in die Suche aufnehmen.

Das Suchmodul kennt kein einziges Modul beim Namen. Damit ein Modul an der Suche teilnimmt, bringt es selbst einen Handler mit. Das ist die Datei `modules/<name>/search.php`. Handler haben das Forum und die Umfragen. Inhaltstypen durchsucht der Reader von Node, sie brauchen keine Datei.

### Was der Handler tut

Die Datei gibt eine einzige Funktion zurück. Die Suche übergibt ihr den Zustand der Anfrage und erhält die Zeilen des Moduls.

* Aus dem Zustand nimmt der Handler das Wort `word` und die Grenze der Zeilenzahl `lim`.
* Der Handler entscheidet selbst, was der Besucher sieht. Er weiß, welche Einträge veröffentlicht sind, welche Bereiche offen sind und in welcher Sprache sie angezeigt werden. Die Suche kennt diese Regeln nicht und fügt nichts hinzu.
* Das Wort wird als Parameter in die Abfrage eingesetzt. Die Zeichen `%` und `_` werden darin maskiert, wie im Handler des Forums.

### Was eine Zeile zurückgibt

| Schlüssel | Was es ist |
|---|---|
| `link` | Die Parameter der Adresse des Eintrags für `getSeoUrl()`. Pflicht |
| `title` | Der Titel, bereits für HTML maskiert. Pflicht |
| `time` | Das Datum des Eintrags. Pflicht |
| `content` | Der Text, aus dem die Suche einen Auszug schneidet |
| `safe`, `trust` | Wie der Parser `content` liest. `safe` liest den Text sicher. `trust` führt zusätzlich die Tags `[usehtml]`, `[usephp]` und `[block]` aus, man setzt es nur dort, wo das Schreiben dieser Tags beim Speichern geprüft wird |
| `edit` | Die Adresse zum Bearbeiten des Eintrags, sie sieht der Moderator des Moduls |
| `cid` | Die Kategorie des Eintrags |
| `nick`, `upath`, `user`, `post` | Der Autor des Eintrags |
| `comments`, `reads` | Die Zähler der Kommentare und Aufrufe |

Eine Zeile ohne `link` und eine Antwort, die keine Liste ist, überspringt die Suche und schreibt dies mit dem Namen des Moduls in das Protokoll der Website. Die übrigen Quellen werden dabei wie gewohnt durchsucht.

> [!IMPORTANT]
> Der Handler läuft nur für ein aktives Modul, das allen Besuchern offensteht und in der Tabelle der Quellen eingeschaltet ist. Die Suche richtet sich nicht nach den Spaltennamen der Tabelle, weil sich an ihnen nicht erkennen lässt, welche Einträge das Modul zeigt und welche es verbirgt.
