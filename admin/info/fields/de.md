# Zusätzliche Felder

Der Bereich **„Zusätzliche Felder“** fügt den Formularen der Website eigene Felder hinzu, ohne dass Code oder Vorlagen bearbeitet werden müssen. Er ist nur für einen Administrator mit vollem Zugriff zugänglich.

---

## 1. Reiter

Jeder Reiter hat seinen eigenen Satz von Feldern, höchstens 256 pro Reiter:

* **Profil** — die Felder des Benutzerprofils.
* **Forum** — die Felder der Forenthemen.
* **Ein Reiter für jeden Inhaltstyp** — die Felder der Beiträge dieses Typs, zum Beispiel „Neuigkeiten“ oder „Dateien“.

Die Schaltfläche „Speichern“ speichert alle Reiter auf einmal und lässt denselben Reiter geöffnet. Bei Erfolg antwortet das Admin-Panel „Die Änderungen wurden erfolgreich gespeichert.“ Ist auch nur eine Definition falsch, wird nichts gespeichert. Das Formular behält die eingegebenen Werte, außer den Kontrollkästchen „Löschen“: Diese müssen Sie erneut anhaken. Oben erscheint der erste Fehler mit Angabe des Reiters und des Feldes. Wie Sie ihn lesen, erklärt unten der Abschnitt „Fehlermeldung“.

> [!NOTE]
> Die Definitionen des Profils und des Forums liegen in `config/fields.php`, die Definitionen eines Inhaltstyps in den Einstellungen des Typs selbst. Wurde der Typ inzwischen in einem anderen Fenster geändert, wird das Schreiben dieses Typs mit einer entsprechenden Meldung abgelehnt. Die Felder des Profils, des Forums und der vor ihm geschriebenen Typen sind zu diesem Zeitpunkt bereits gespeichert. Laden Sie die Seite neu und wiederholen Sie die Änderung des abgelehnten Typs.

> [!WARNING]
> Solange die Datenaktualisierung für 8.0 nicht ausgeführt ist, ist der Bereich für das Schreiben gesperrt und zeigt statt des Formulars eine Warnung.

---

## 2. Ein Feld einrichten

Jedes Feld ist ein eingeklappter Block über die volle Breite. In seiner Kopfzeile stehen der Titel des Feldes, der Typ, der Schlüssel und die Position, rechts die Markierungen „Muss ausgefüllt werden“, „Mehrere Werte erlauben“ und „Aktiv“. Ein Klick auf die Kopfzeile oder auf das Symbol „+“ rechts darin klappt die Zeilen des Blocks auf, mit der Beschriftung links und dem Wert rechts, und der Browser merkt sich die Wahl. Der letzte Block mit der Markierung „Hinzufügen“ ist leer und für ein neues Feld gedacht. Er legt nichts an, solange Schlüssel und Titel beide leer sind. Mit einem Speichern kommt auf einem Reiter ein Feld hinzu. Nach einem Speichern mit Fehler werden die Blöcke aufgeklappt angezeigt. Die Felder des Blocks:

| Feld | Was es festlegt |
|---|---|
| **Schlüssel** | Der Name, unter dem die Werte gespeichert werden: ein lateinischer Kleinbuchstabe, danach lateinische Kleinbuchstaben, Ziffern oder Unterstriche, nicht länger als 32 Zeichen. Bei einem gespeicherten Feld ändert er sich nicht. |
| **Titel** | Die Beschriftung des Feldes im Formular, Pflicht, bis 255 Zeichen, ohne HTML-Tags und ohne die Zeichen `<` und `>`. Ein Wert, der mit einem Unterstrich beginnt, wird als Sprachkonstante gelesen. Die Konstante muss im allgemeinen Wörterbuch der Website `lang/` stehen. Eine Konstante des Admin-Panels nimmt das Formular nicht an. |
| **Beschreibung** | Der Hinweis unter dem Feld, bis 1000 Zeichen. Es gelten dieselben Regeln wie beim Titel, aber die Beschreibung darf leer bleiben. |
| **Typ** | Die Art des Feldes, siehe die Tabelle unten. Bei einem gespeicherten Feld ändert er sich nicht. |
| **Standardwert** | Der Wert, den das Formular in einen neuen Eintrag einsetzt, solange das Feld nicht ausgefüllt ist. Bereits gespeicherte Einträge ändern sich nicht. Er muss dieselben Prüfungen bestehen wie die Eingabe eines Benutzers. Für einen Schalter ist das `0` oder `1`, für eine Liste der Schlüssel einer aktiven Option, für mehrere Werte die Schlüssel aktiver Optionen, durch Kommas getrennt. |
| **Untere Grenze** und **Obere Grenze** | Die Bedeutung hängt vom Typ ab, siehe die Tabelle unten. Beide Grenzen gehören zum zulässigen Wertebereich. Die untere Grenze darf nicht größer sein als die obere. Ein leeres Feld bedeutet, dass es keine Grenze gibt. |
| **Nachkommastellen** | Nur für eine Dezimalzahl, Pflicht, von 1 bis 18. Bei anderen Typen lassen Sie das Feld leer. |
| **Optionen** | Nur für eine Liste. Eine Option hat einen Schlüssel, einen Titel, eine Position und das Kontrollkästchen „Aktiv“. Eine Liste braucht mindestens eine Option, insgesamt bis zu 256 Optionen. Füllen Sie bei einer neuen Option alle drei Felder aus. Der Schlüssel folgt den Regeln für den Schlüssel eines Feldes, die Position ist eine ganze Zahl. Das Formular zeigt jedes Mal drei leere Zeilen für neue Optionen. Der Schlüssel einer gespeicherten Option ändert sich nicht. Löschen lässt sich eine solche Option nicht, sie lässt sich nur ausschalten. Bevor Sie eine Option ausschalten, entfernen Sie ihren Schlüssel aus dem Feld „Standardwert“, sonst antwortet das Formular mit dem Fehler `.default`. Bei anderen Typen lassen Sie die Zeilen der Optionen leer. |
| **Muss ausgefüllt werden** | Das Formular nimmt keinen leeren Wert an. Ein ausgeschaltetes Feld kann kein Pflichtfeld sein. |
| **Mehrere Werte erlauben** | Nur für eine Liste. |
| **Aktivieren?** | Ein ausgeschaltetes Feld ist verborgen, seine Werte bleiben aber erhalten. Bei einem neuen Feld ist das Kontrollkästchen gesetzt. |
| **Position** | Die Reihenfolge der Felder im Formular, eine ganze Zahl. Felder mit gleicher Position folgen der alphabetischen Reihenfolge ihrer Schlüssel. Für ein neues Feld schlägt das Formular selbst den nächsten Zehner vor: 10, 20, 30. So bleibt zwischen den Feldern Platz zum Einfügen. |
| **Löschen** | Nur bei einem gespeicherten Feld. Das Feld verschwindet aus dem Formular. Sein Wert wird aus dem Profil, dem Forenthema oder dem Beitrag entfernt, sobald dieser Eintrag das nächste Mal gespeichert wird. |

### Typen und Grenzen

| Typ | Was die Grenzen bedeuten |
|---|---|
| **Eine Zeile** | Die Anzahl der Zeichen, höchstens 4096 |
| **Textfeld** | Die Anzahl der Zeichen, höchstens 262144 |
| **Auswahlliste** | Die Anzahl der gewählten Optionen, höchstens 64, und nur bei mehreren Werten |
| **Schalter: ja oder nein** | Keine Grenzen |
| **Ganze Zahl** | Der Wert selbst |
| **Dezimalzahl** | Der Wert selbst |
| **Datum: Jahr-Monat-Tag** | Das Datum selbst |
| **Datum: Jahr-Monat-Tag Stunden:Minuten** | Datum und Uhrzeit selbst |
| **E-Mail** | Die Anzahl der Zeichen, höchstens 254 |
| **Link** | Die Anzahl der Zeichen, höchstens 2048 |

Ein Feld vom Typ „Link“ nimmt eine vollständige Adresse mit `http://` oder `https://` an oder einen Pfad ab dem Stammverzeichnis der Website, der mit `/` beginnt, zum Beispiel `/files/moduli`. Die Adresse darf keine Leerzeichen enthalten.

Eine Grenze der Zeichenanzahl ist eine ganze Zahl. Die untere Grenze beginnt bei 0, die obere bei 1. In der Grenze einer Dezimalzahl trennt ein Punkt die Nachkommastellen ab, und es dürfen nicht mehr Stellen folgen, als das Feld „Nachkommastellen“ vorgibt. Die Grenze eines Datums schreibt man als `2026-01-31`, die eines Datums mit Uhrzeit als `2026-01-31 18:30:00`. Bei einem Schalter und bei einer Liste mit einem Wert lassen Sie beide Grenzen leer.

---

## 3. Fehlermeldung

Eine Ablehnung lautet zum Beispiel „Die Definitionen wurden abgelehnt, erster Fehler: account: field1.options.max“. Vor dem ersten Doppelpunkt steht der Reiter. Beim Reiter „Profil“ ist das `account`, beim Reiter „Forum“ `forum`, beim Reiter eines Inhaltstyps `node.` mit dem Namen des Typs. Nach dem ersten Doppelpunkt stehen der Schlüssel des Feldes und das, was darin falsch ist:

| Endung | Was zu prüfen ist |
|---|---|
| nur der Schlüssel des Feldes | Der Schlüssel verstößt gegen die Regeln oder kommt auf dem Reiter doppelt vor. |
| nach dem Reiter steht nichts | Bei einem neuen Feld ist der Titel ausgefüllt, aber der Schlüssel leer. |
| `.title` | Der Titel des Feldes oder einer Option. |
| `.intro` | Die Beschreibung. |
| `.sort` | Die Position des Feldes oder einer Option. Nötig ist eine ganze Zahl. |
| `.default` | Der Standardwert besteht die Prüfungen des Feldes nicht. |
| `.req` | „Muss ausgefüllt werden“ ist bei einem ausgeschalteten Feld angehakt. |
| `.multi` | „Mehrere Werte erlauben“ ist bei einem Feld angehakt, das keine Liste ist. |
| `.options.min`, `.options.max` | Die untere oder die obere Grenze. |
| `.options.scale` | Die Nachkommastellen. |
| `.options.items` | Die Optionen. Die Liste hat keine, hat mehr als 256, oder sie sind bei einem anderen Typ ausgefüllt. Folgt danach der Schlüssel einer Option, liegt der Fehler in dieser Option. |
| `fields` | Auf dem Reiter sind mehr als 256 Felder. |
| `form` | Das Formular kam nicht vollständig beim Server an. Laden Sie die Seite neu und wiederholen Sie den Vorgang. |

Weitere Antworten beim Speichern:

* „Der Node-Typ … wurde inzwischen anderweitig gespeichert, es wurde nichts geschrieben. Laden Sie die Seite neu und wiederholen Sie die Änderung.“ — der Inhaltstyp wurde in einem anderen Fenster geändert.
* „Der Node-Typ … hat die Änderung abgelehnt, es wurde nichts geschrieben.“ — der Inhaltstyp hat seine Felder nicht angenommen.
* „Fehler beim Schreiben der Datei!“ — die Einstellungen ließen sich auf dem Server nicht schreiben.
* „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ — ein früheres Speichern der Einstellungen brach ab.
* „Sicherheits-Token stimmt nicht überein!“ — das Formular ist veraltet. Laden Sie die Seite neu und wiederholen Sie den Vorgang.
