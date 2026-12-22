# Inhalte

Der Bereich **„Inhalte“** bedient alle Inhaltsbereiche der Website mit einem einzigen Kern. Das sind Neuigkeiten, Seiten, Fragen und Antworten, Dateien, eine Mediathek, Links, Dokumentation, Support und alle anderen Bereiche, die Sie selbst anlegen. Jeder solche Bereich ist ein **Typ**. Ein Typ erhält eine eigene öffentliche Adresse `index.php?name=<typname>`, eigene Kategorien, zusätzliche Felder, Regeln für Uploads und Bewertungen und ein eigenes Aussehen auf der Website.

> [!TIP]
> Einen neuen Bereich beginnen Sie am besten mit einem mitgelieferten Profil: Darin sind Darstellungsmodus, Funktionen, Rollen der Ressourcen und Felder für die Aufgabe bereits zusammengestellt. Die sechzehn Profile sind in Abschnitt 5 aufgeführt.

---

## 1. Grundbegriffe

* **Typ** — ein Bereich der Website und seine Regeln: was man mit den Beiträgen tun kann, wie die Liste aussieht, wer Beiträge einreichen darf, welche Dateien angehängt werden. Ein Typ wird als Ganzes ein- und ausgeschaltet.
* **Beitrag** — ein Eintrag eines Typs: eine Neuigkeit, eine Seite, eine Datei, eine Frage, eine Support-Anfrage.
* **Ressource** — eine Datei oder ein externer Link, die nach einer **Rolle** an einen Beitrag angehängt sind: Titelbild, Galerie, Datei zum Herunterladen, Quelle für den Player. Die Rollen werden in den Einstellungen des Typs festgelegt.
* **Erweiterung** — ein zusätzliches Verhalten des Typs: `support` macht den Typ zum Support, `sync` holt den Text der Beiträge aus einer externen Quelle, `event` macht den Typ zum Veranstaltungskalender.
* **Profil** — eine fertige Definition eines Typs aus dem Lieferumfang, mit der sich ein neuer Typ bequem beginnen lässt (Abschnitt 5).

---

## 2. Home (Liste der Beiträge)

Die Liste zeigt die Beiträge der Typen, die Sie moderieren. Über der Tabelle stehen zwei Filter. **„Typ“** wählt einen Typ oder „Alle“, **„Status“** wählt den Status, standardmäßig „Veröffentlicht“. Die Spalten der Tabelle sind „№“, „Titel“, „Typ“, „Datum“, „Geschrieben von“, „Status“ und „Optionen“. In der Spalte „Datum“ steht das Veröffentlichungsdatum. Wartet nichts auf Prüfung, meldet die Liste, dass die Warteschlange leer ist.

### Status eines Beitrags

| Status | Bedeutung |
|---|---|
| **Entwurf** | gespeichert, aber nirgendwohin gesendet; nur für Moderatoren sichtbar |
| **Wartet auf Prüfung** | eingereicht, wartet auf die Entscheidung eines Moderators |
| **Veröffentlicht** | für Besucher sichtbar, aber erst ab dem Veröffentlichungsdatum und bis zum Enddatum, wenn eines gesetzt ist |
| **Deaktiviert** | von der Veröffentlichung genommen und gespeichert |
| **Im Papierkorb** | von allen Seiten der Website entfernt; Verknüpfungen und Dateien bleiben erhalten |

Zulässige Übergänge:

| Von | Nach |
|---|---|
| Entwurf | Wartet auf Prüfung, Veröffentlicht, Im Papierkorb |
| Wartet auf Prüfung | Entwurf, Veröffentlicht, Im Papierkorb |
| Veröffentlicht | Wartet auf Prüfung, Deaktiviert, Im Papierkorb |
| Deaktiviert | Wartet auf Prüfung, Veröffentlicht, Im Papierkorb |
| Im Papierkorb | Deaktiviert |

> [!IMPORTANT]
> Um einen Beitrag auf „Wartet auf Prüfung“ oder „Veröffentlicht“ zu setzen, müssen seine Pflichtfelder ausgefüllt und von jeder Rolle die Mindestzahl an Ressourcen angehängt sein. Ein Entwurf und ein deaktivierter Beitrag dürfen unvollständig bleiben. Ein Beitrag, dessen Enddatum bereits vorbei ist, lässt sich ebenfalls nicht in diese zwei Status setzen. Bei einer Ablehnung meldet das Admin-Panel, dass der Beitrag nicht gespeichert wurde, und bittet, die Felder zu prüfen. Der Schlüssel des Feldes oder der Rolle, an denen die Ablehnung lag, steht in Klammern.

> [!NOTE]
> Aus dem Papierkorb kehrt ein Beitrag immer **deaktiviert** zurück — nichts wird von selbst erneut veröffentlicht. Ein Moderator, der einen fremden Beitrag freigibt (Übergang „Wartet auf Prüfung“ → „Veröffentlicht“), erhält Punkte für die Moderation.

### Aktionsmenü

Im Menü der Zeile stehen „Detaillierte Ansicht“ (der Beitrag auf der Website), „Volle Bearbeitung“ (das Bearbeitungsformular), die Übergänge in die zulässigen Status und „Löschen“. Die Übergänge sind nach der Aktion benannt — „Zu den Entwürfen“, „Zur Prüfung“, „Veröffentlichen“, „Deaktivieren“, „In den Papierkorb“. Nach einem Übergang meldet das Admin-Panel „Der Status wurde geändert.“ und kehrt zur Liste zurück. „Löschen“ **löscht endgültig**.

> [!CAUTION]
> **Das endgültige Löschen lässt sich nicht rückgängig machen.** Der Beitrag wird zusammen mit den Kommentaren und den Markierungen als „Favoriten“ gelöscht; die Punkte für die Veröffentlichung des Beitrags und für die Kommentare dazu werden abgebucht. Die Dateien seiner Ressourcen werden mit ihm vom Datenträger gelöscht. Wenn Sie den Beitrag noch brauchen könnten, verschieben Sie ihn in den Papierkorb.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende einer Zeile oder die Taste X in der Zeile unter dem Cursor (der Cursor wird mit J und K bewegt) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unter der Tabelle stehen „Ausgewählt: N“, die Auswahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin bricht sie die Schaltfläche „Rückgängig“ in der Benachrichtigung ab. Die Aktion ist **Löschen**, dasselbe endgültige Löschen. Die Version jedes Beitrags liest der Server im Moment des Löschens, deshalb hält eine Bearbeitung nach dem Öffnen der Liste das Löschen nicht auf. Der Wechsel in einen anderen Status bleibt im Menü der Zeile.

**Alle Seiten.** Ist die ganze Seite ausgewählt und gibt es mehr als eine Seite, wird über der Tabelle **„Alle N auswählen“** angeboten, also alle Zeilen des gewählten Typs und Status. Die gewählte Aktion geht dann nach denselben 10 Sekunden an den Server, in Paketen zu je 100 Zeilen. Die Zeile über der Tabelle zeigt „X von N verarbeitet“. Die Schaltfläche „Pause“ hält die Verarbeitung an und setzt sie fort, und „Auswahl aufheben“ setzt die Auswahl auf die Seite zurück. Zeilen, die nach dem Anzeigen der Liste hinzukommen, bleiben unberührt. Ein geschlossener Tab hält die Verarbeitung an, das bereits Verarbeitete bleibt.

> [!NOTE]
> Der Statuswechsel prüft die Version des Beitrags. Hat ein anderer Moderator den Beitrag inzwischen geändert, ändert sich der Status nicht. Öffnen Sie den aktuellen Stand und wiederholen Sie den Vorgang.

Ist im Filter „Typ“ ein Typ mit Support gewählt, öffnet sich statt dieser Liste die Warteschlange der Anfragen (Abschnitt 6).

---

## 3. Beiträge hinzufügen und bearbeiten

Der Reiter **„Hinzufügen“** öffnet sofort das Formular des ersten Typs, den Sie moderieren. Einen anderen Typ wählen Sie in der Auswahlliste **„Typ“** im Kopf des Bereichs: Das Formular baut sich für ihn neu auf, und nicht gespeicherte Eingaben werden beim Wechsel des Typs nicht übernommen. Typen mit Support zeigt die Auswahlliste nicht.

Bei einem neuen Beitrag steht neben der Schaltfläche „Speichern“ die Wahl des Status „Entwurf“, „Wartet auf Prüfung“ oder „Veröffentlicht“. Standardmäßig ist „Entwurf“ gewählt. Nach dem Anlegen meldet das Admin-Panel „Der Beitrag wurde angelegt.“ und öffnet das Bearbeitungsformular dieses Beitrags. Das Speichern einer Bearbeitung ändert den Status nicht. Er wird im Menü der Zeile in der Liste geändert (Abschnitt 2).

Welche Felder das Formular hat, hängt von den Funktionen des Typs ab (Abschnitt 4):

* **Titel** — Pflichtfeld, bis 100 Zeichen.
* **Kategorien** — ein Baum aus Kontrollkästchen. Der Beitrag gelangt in alle ausgewählten Kategorien. Eine ausgewählte Zeile trägt den Chip „Primär“ oder „Zusätzlich“. Ein Klick auf „Zusätzlich“ macht die Kategorie zur primären. Wurde keine primäre gewählt, wird es die erste ausgewählte. Die primäre Kategorie bestimmt die Sprache des Beitrags und das Recht, ihn zu sehen.
* **Einleitung** und **Text** — im aktiven Editor der Website.
* **Zusätzliche Felder** des Typs — zum Beispiel Version und Website bei Dateien, Jahr, Regisseur und Dauer bei der Mediathek.
* **Verwandte Beiträge** — Nummern von Beiträgen desselben Typs, durch Kommas getrennt. Im Formular auf der Website sehen dieses Feld nur die Moderatoren des Typs.
* **Übergeordneter Beitrag** — die Nummer des Beitrags, unter dem dieser im Dokumentenbaum steht.
* **Ressourcen** — eine eigene Zeile für jede Rolle des Typs: die Schaltfläche des Datei-Managers und der Titel der Ressource. Die Rolle zum Herunterladen heißt „Dateien“. Nimmt eine Rolle mehrere Ressourcen an, steht vor der Beschriftung ein grünes Symbol „+“, das eine weitere Zeile hinzufügt. Zulässige Formate und Größen zeigt der Datei-Manager.
* **Eine Datei geht mit ihrer Zeile.** Die Website löscht die Datei vom Datenträger, wenn in der Zeile der Ressource eine andere Datei gespeichert wird, wenn die Zeile geleert wird und wenn der Beitrag endgültig gelöscht wird. Wird das Speichern abgelehnt, wird auch die mit diesem Absenden geschickte Datei gelöscht, und Sie müssen sie erneut wählen. Die Datei bleibt, solange eine andere Ressource, ein Text oder ein Kommentar dieses Typs sie zeigt. Eine Datei, deren Namen nicht die Website vergeben hat, bleibt immer. Sie wird im Bereich „Datei-Manager“ entfernt.
* **Kommentare** — „Deaktivieren“, „Mit Prüfung durch einen Moderator“ oder „Ohne Prüfung durch einen Moderator“.
* **Umfragen** — die Nummer einer eingeschalteten Umfrage oder leer.
* **Startseite** und **Anheften** — Markierungen für die Ausgabe des Beitrags.
* **Veröffentlichungsdatum** und **Enddatum**. Ein leeres Veröffentlichungsdatum bedeutet „im Moment der Veröffentlichung“. Ein Veröffentlichungsdatum in der Zukunft nimmt nur ein Typ mit der Funktion „Geplante Veröffentlichung und Ablauf“ an, und nur sein Formular hat ein Enddatum. Das Enddatum muss nach dem Veröffentlichungsdatum liegen.
* **Adresse** — erscheint, wenn der Beitrag bereits eine Adresse auf der Website hat, und legt ihren Teil nach dem Namen des Typs fest: `/files/adaptivnyi-shablon-pure`. Bis zur ersten Veröffentlichung folgt die Adresse dem Titel, danach ändert sie sich nur über dieses Feld; die bisherige Adresse antwortet dauerhaft mit einer Weiterleitung 301 auf die neue. Der Hinweis unter dem Feld zeigt den vollständigen Pfad. Beiträge eines Typs mit Support haben keine Adresse: Man öffnet sie über ihre Nummer, und sie werden nicht indexiert.

### Geplante Veröffentlichung

Ein veröffentlichter Beitrag mit einem Datum in der Zukunft erscheint von selbst auf der Website, wenn das Datum erreicht ist. Wird das Datum verschoben oder der Beitrag von der Veröffentlichung genommen, wird die Vergabe der Punkte verschoben oder zurückgenommen. Eine erneute Bearbeitung eines bereits veröffentlichten Beitrags bringt keine weiteren Punkte.

> [!NOTE]
> Die Punkte für eine geplante Veröffentlichung vergibt dem Autor der Hintergrund-Job `nodepublish` des Schedulers: Jede Minute sucht er die fällig gewordenen Veröffentlichungen. Startet der Scheduler nicht, erscheint der Beitrag trotzdem rechtzeitig, die Punkte kommen aber erst mit dem ersten Lauf des Jobs.

### Dateien und Anhänge

Eine Datei, die über den Editor in den Text eingefügt wird, landet im Text als Tag `[attach=…]` mit dem Dateinamen, der Ausrichtung und der Beschriftung; der Editor setzt es selbst. Für ein Bild bietet das Einfügefenster eine Größe an: **„Miniaturansicht“** — eine Vorschau mit Link auf die vollständige Datei, **„Volle Größe“** — das Bild selbst im Text (das Tag erhält `size=full`).

> [!NOTE]
> Das Verzeichnis `uploads/node/<typ>` liegt außerhalb des Document Root und gehört nicht zur Liste der offenen Ordner, deshalb haben seine Dateien keine direkte Adresse. Ein veröffentlichter Beitrag liefert die Datei über eine geprüfte Adresse aus. Die Datei erhält nur, wer den Beitrag selbst sehen darf.

### Schnelle Bearbeitung auf der Website

Auf der Seite des Beitrags hat das Aktionsmenü die Menüpunkte **„Schnelle Bearbeitung: Einleitung“** und **„Schnelle Bearbeitung: Text“**. Der Text wird direkt an Ort und Stelle zum Editor. „Speichern“ (oder Strg+Eingabe) schreibt ihn und zeigt das Ergebnis. „Zurück“ (oder Esc) stellt die vorherige Ansicht ohne Rückfrage wieder her, nur nicht gespeicherte Änderungen müssen vorher bestätigt werden.

* Der **Moderator des Typs** sieht diese Menüpunkte vor der vollen Bearbeitung und bearbeitet den Beitrag in jedem Status.
* Ein **Autor** mit Konto bearbeitet seinen veröffentlichten Beitrag auf dessen Seite, solange die Frist aus „Einstellungen“ (Abschnitt 7), gerechnet ab dem Anlegen, nicht abgelaufen ist. Der Wert 0 dieser Frist sperrt die schnelle Bearbeitung für Autoren. Einen Beitrag, den ein Gast geschrieben hat, kann sein Autor nicht bearbeiten.
* Bearbeitet der Autor einen **veröffentlichten** Beitrag, geht dieser zurück **zur Prüfung**, wenn im Typ die Moderation eingeschaltet ist und die Gruppe des Autors nicht zu „Veröffentlichen ohne Prüfung“ gehört (Abschnitt 4). Der Autor sieht den gespeicherten Text und eine Meldung, dass der Beitrag zur Moderation gesendet wurde, und bis zur Freigabe zeigt die Website den Beitrag nicht. Die erneute Freigabe bringt keine Punkte für die Veröffentlichung hinzu und bucht keine ab, und der Moderator erhält dafür keine Punkte.
* Die schnelle Bearbeitung ändert nur die Einleitung oder den Text: Kategorien, Felder, Ressourcen und Umfrage bleiben, wie sie waren. Der Titel lässt sich nur im vollen Formular bearbeiten.
* Typen mit eigener Erweiterung (zum Beispiel Support) haben keine schnelle Bearbeitung.

> [!NOTE]
> Wurde der Text inzwischen geändert, schreibt das Speichern nichts und fragt, ob der neue Text durch Ihren ersetzt werden soll. Eine Ablehnung aus jedem Grund erscheint als Popup-Meldung, Editor und eingegebener Text bleiben an ihrem Platz. Erneutes Speichern desselben Textes ändert nichts.

### Gleichzeitige Bearbeitung

Kollidiert das Speichern mit einer Änderung eines anderen Moderators, schreibt das Formular Ihre Daten nicht und zeigt, welche Teile sich unterscheiden:

* **Aktuelle Version öffnen** — ein Link über dem Formular, lädt den gespeicherten Stand;
* **Mit meinen Daten fortfahren** — ein Eintrag der Liste neben der Schaltfläche „OK“. Er überträgt Ihre Werte ohne Schreiben auf die aktuelle Version, das nächste Speichern schreibt sie.

### Meldungen zu Ressourcen

Sind bei einer Rolle Meldungen eingeschaltet, können Besucher melden, dass eine Datei oder ein Link nicht funktioniert. Ein Besucher sendet höchstens eine Meldung pro Minute. Solange eine Meldung zu einer Ressource offen ist, ändert eine weitere nichts. Offene Meldungen stehen über dem Bearbeitungsformular des Beitrags, im Block „Meldungen zu Ressourcen“. Im Menü der Zeile gibt es zwei Entscheidungen:

* **Hilfreich** — die Meldung ist angenommen, ihr Verfasser erhält Punkte;
* **Ablehnen** — die Meldung wird ohne Punkte geschlossen.

Nach der Entscheidung meldet das Admin-Panel „Über die Meldung wurde entschieden.“ und kehrt zur Liste der Beiträge zurück. Für die Entscheidung über eine fremde Meldung erhält der Moderator Punkte für die Moderation.

---

## 4. Typen

Die Reiter **„Typen“**, **„Neuer Typ“**, **„Import“** und **„Einstellungen“** sehen ein Administrator mit vollem Zugriff und ein Administrator mit dem Recht „Node-Typen und ihre Einstellungen“.

Der Reiter **„Typen“** zeigt eine Tabelle mit den Spalten „№“, „Adresse“, „Titel“, „Ansicht“, „Version“, „Status“ und „Optionen“. In der Spalte „Adresse“ steht der Name des Typs, in der Spalte „Ansicht“ sein Darstellungsmodus, zum Beispiel `article`. Die Lampe in der Spalte „Status“ schaltet den Typ ein und aus. Im Menü der Zeile stehen „Volle Bearbeitung“, „Auf der Website ansehen“ bei einem eingeschalteten Typ und „Kategorien“ bei einem Typ mit Kategorien. Danach folgen „Zusätzliche Felder“, „Klonen“, „Export“, „Aktivieren“ oder „Deaktivieren“ und „Löschen“.

### Lebenszyklus eines Typs

* Ein **neuer Typ** wird **ausgeschaltet** angelegt: Prüfen Sie die Einstellungen und schalten Sie ihn ein. Sie können ihn mit einem leeren Blatt oder mit einem mitgelieferten Profil beginnen.
* **Name** — die Adresse des Bereichs aus lateinischen Kleinbuchstaben und Ziffern, bis 20 Zeichen, beginnt mit einem Buchstaben. Den Namen eines Moduls der Website, eines Systemordners und einen bereits vergebenen Namen nimmt das Admin-Panel nicht an.
* Das **Einschalten** prüft das Upload-Verzeichnis des Typs `uploads/node/<typ>`: Es muss für PHP beschreibbar und gegen direkten Zugriff aus dem Browser gesperrt sein. Gesperrt wird es von der Website selbst: Das Verzeichnis liegt außerhalb des Document Root `public/`, und ein Aufruf über eine Adresse wird abgewiesen. Vor dem Einschalten prüft die Website das selbst: Sie fragt über ihre eigene Adresse die Kontrolldatei `uploads/check.txt` ab. Der Typ wird nur eingeschaltet, wenn der Server die Datei nicht ausgeliefert hat. Wurde die Datei ausgeliefert oder hat die Website nicht geantwortet, bleibt der Typ ausgeschaltet, und das Admin-Panel meldet „Der Typ … wurde nicht eingeschaltet: Der Webserver verweigert den direkten Zugriff auf sein Upload-Verzeichnis nicht oder das Verzeichnis ist nicht beschreibbar.“
* **Klonen**, **Export** und **Import** übertragen die Definition des Typs als Datei `node-<name>.json` — ohne Beiträge und Dateien. „Klonen“ verlangt einen Wert im Feld „Neuer Name“ und legt eine ausgeschaltete Kopie des Typs an. Der Import nimmt eine Datei `.json` bis 1 MB an und legt immer einen neuen ausgeschalteten Typ an. Ein ausgefülltes Feld „Neuer Name“ ersetzt den Namen aus der Datei.
* **Löschen** ist nur bei einem Typ ohne Beiträge, Kategorien und hochgeladene Dateien möglich. Mit dem Typ verschwindet sein leeres Verzeichnis `uploads/node/<typ>`, und das Recht `node-<typ>` wird allen Administratoren entzogen. Liegen Dateien im Verzeichnis, meldet das Admin-Panel dies und löscht nichts. Löschen oder verschieben Sie die Dateien im Bereich „Datei-Manager“ und wiederholen Sie den Vorgang.
* **Einträge entfernter Bereiche** — Kommentare und „Favoriten“, die von Bereichen übrig sind, die es nicht mehr gibt. Sie stehen in einem eigenen Block auf dem Reiter „Typen“ mit einer Schaltfläche zum Löschen; einen Typ mit demselben Namen kann man erst anlegen, wenn diese Einträge gelöscht sind.

> [!IMPORTANT]
> **Der Name eines Typs ändert sich nach dem Anlegen nicht** — er ist die Adresse des Bereichs auf der Website. Wählen Sie ihn vor dem Anlegen.

> [!WARNING]
> Zeigt der Document Root des Servers auf das ganze Projekt und liefert der Server die Dateien aus `uploads/` selbst aus, lässt sich der Typ nicht einschalten. Richten Sie den Document Root auf `public/`; bei nginx muss jede Adresse `/uploads/` an `index.php` gehen (`location ^~ /uploads/`).

Die zusätzlichen Felder und die Regeln für Uploads und Bewertungen eines Typs werden in den gemeinsamen Bereichen **„Zusätzliche Felder“**, **„Datei-Manager“** und **„Bewertungen“** geändert.

### Einstellungen des Typs

Das Formular des Typs ist in Reiter geteilt: **„Allgemein“**, **„Liste“**, **„Funktionen“**, **„Einreichung“**, **„Ressourcen“** und **„Integrationen“**. Die Reiter wechseln ohne Neuladen, die Schaltfläche **„Speichern“** speichert alle Reiter auf einmal. Ein Punkt am Namen eines Reiters markiert nicht gespeicherte Änderungen, und ein Feld mit einem Fehler öffnet seinen Reiter. Ein- und Ausschalten wird mit dem Schalter **„Ja / Nein“** festgelegt.

> [!NOTE]
> Haben die Einstellungen die Prüfung nicht bestanden, meldet das Admin-Panel, dass der Typ die Änderung abgelehnt hat und nichts geschrieben wurde. In Klammern nach der Meldung steht der Schlüssel der Einstellung, die nicht bestanden hat, zum Beispiel `list.limit` beim Feld „Beiträge pro Seite“.

Hat inzwischen ein anderer Administrator den Typ gespeichert, schreibt das Formular nichts und nennt die abweichenden Teile. Danach gibt es dieselben zwei Wege wie beim Formular eines Beitrags (Abschnitt 3, „Gleichzeitige Bearbeitung“).

Einen neuen Typ können Sie mit einem mitgelieferten Profil beginnen: Die Auswahlliste **„Profil“** im Kopf des Bereichs lädt das Formular mit den Werten des Profils neu, der Eintrag „Keine“ ergibt ein leeres Blatt.

**Allgemein.** „Name (Adresse des Bereichs)“, „Titel“ bis 100 Zeichen, „Beschreibung“ bis 1000 Zeichen, **„Erweiterung“** (`event`, `support`, `sync` oder leer) und „Sortierung“, also die Reihenfolge des Typs in Listen. „Erweiterung“ lässt sich nur bei einem ausgeschalteten Typ ohne Beiträge ändern.

**Liste.**

* **Erlaubte Sortierungen** — welche Reihenfolgen ein Besucher wählen kann. Das sind die Kontrollkästchen „Neu“, „Aktualisierte“, „Titel“, „Populär“ und „Beste“. Mindestens eines muss ausgewählt sein.
* **Standardsortierung** und **Sortierrichtung**. Die Standardsortierung muss zu den erlaubten gehören.
* **Beiträge pro Seite** — nicht mehr als die Grenze aus „Einstellungen“ (Abschnitt 7).
* **Buchstabenindex** — ein Filter nach dem ersten Buchstaben des Titels.
* **In der Liste zeigen** — die Kontrollkästchen „Kategorie“, „Geschrieben von“ (der Autor), „Datum“ und „Aufrufe“.
* **Erlaubte Listenansichten** — in welchen Ansichten ein Besucher die Liste sehen kann: „Karten“, „Kompakt“, „Liste“, „Akkordeon“, „Kacheln“, „Seitenleiste“. Ist mehr als eine Ansicht erlaubt, erscheint im Kopf der Liste auf der Website ein Schalter für die Ansicht. Die Wahl des Besuchers merkt sich die Website ein Jahr lang.
* **Standardansicht** — die Ansicht, die die Liste hat, bevor der Besucher wählt. Sie gehört immer zu den erlaubten.

**Darstellungsmodus** — ein Satz von Vorlagen des Themes für die Liste und die Seite des Beitrags:

| Modus | Aussehen |
|---|---|
| `default`, `article` | eine gewöhnliche Liste von Artikeln |
| `docs` | ein Inhaltsverzeichnis: Titel, Kategorie und eine Zeile der Einleitung; die Seite ohne Autor und Aufrufe |
| `faq` | aufklappbare Fragen mit Antwort und dem Link „Mehr lesen“ |
| `files` | Karten mit einer Schaltfläche zum Herunterladen, der Größe und der Zahl der Downloads; auf der Seite stehen die Dateien über dem Text |
| `media` | Kacheln mit Titelbild; auf der Seite Player und Galerie, dann Felder und Text |
| `support` | nur für die Erweiterung `support`: Status und Priorität der Anfrage, ein Formular zum Schließen und Wiederöffnen |
| `event` | nur für die Erweiterung `event`: das Datum der Veranstaltung groß wie ein Kalenderblatt, Uhrzeit, Ende und Ort |

Als Titelbild der Karte dient das erste Bild der Rolle `poster`, und gibt es dieses nicht, das erste Bild einer Rolle mit der Darstellung `image` oder `gallery`. Dasselbe Titelbild geht als Bild der Seite an soziale Netzwerke.

**Seitenblöcke** und **Mittlere Blöcke** — zwei Listen unter dem Modus. Sie legen fest, welche Blockspalten auf den Seiten des Typs erscheinen, also in der Liste, in einer Kategorie und auf der Seite des Beitrags. Seitenblöcke nehmen die Werte „Links und rechts“, „Nur links“, „Nur rechts“ oder „Aus“ an. Mittlere Blöcke nehmen die Werte „Oben und unten“, „Nur oben“, „Nur unten“ oder „Aus“ an. Jeder Typ hat seine eigenen Spalten, ein neuer Typ erhält „Nur rechts“ und „Oben und unten“. Was in den Spalten steht, legt der Bereich **„Blöcke und Banner“** fest.

**Funktionen** — was den Beiträgen des Typs erlaubt ist:

| Funktion | Was sie bietet |
|---|---|
| Kategorien | primäre und zusätzliche Kategorien |
| Kommentare | eine Diskussion unter dem Beitrag |
| Bewertung | Bewertungen der Beiträge |
| Favoriten | die Schaltfläche „Zu Favoriten hinzufügen“ |
| Umfragen | die Zuordnung einer Umfrage zum Beitrag |
| Startseite | eine Markierung für die Ausgabe auf der Startseite |
| Anheften | angeheftete Beiträge stehen am Anfang der Liste |
| Öffentliche Einreichung | Besucher reichen Beiträge über ein Formular auf der Website ein |
| Prüfung vor der Veröffentlichung | von Besuchern Eingereichtes erhält den Status „Wartet auf Prüfung“ |
| Geplante Veröffentlichung und Ablauf | ein Veröffentlichungsdatum in der Zukunft und ein Enddatum |
| Verwandte Beiträge | Links auf Beiträge desselben Typs |
| Baum | eine Verschachtelung der Beiträge: übergeordnetes und untergeordnete Dokumente |

„Kategorien“ lassen sich nicht ausschalten, solange der Typ Kategorien hat. „Verwandte Beiträge“ und „Baum“ lassen sich nicht ausschalten, solange Beiträge des Typs solche Verknüpfungen haben.

**Einreichung.**

* **Wer einreichen darf** — alle Besucher, registrierte Benutzer oder Mitglieder ausgewählter Gruppen.
* **Veröffentlichen ohne Prüfung** — Gruppen, deren Beiträge sofort und ohne Prüfung veröffentlicht werden. Nach einer schnellen Bearbeitung durch einen Autor aus einer solchen Gruppe bleibt der veröffentlichte Beitrag veröffentlicht. Dürfen nur ausgewählte Gruppen einreichen, wählt man hier Gruppen aus deren Kreis.
* **Benachrichtigungen** — „Moderatoren über neue Beiträge zur Prüfung benachrichtigen“ und „Den Autor über die Entscheidung benachrichtigen“. Die E-Mail über die Entscheidung erhält ein Autor mit Konto, wenn ein Moderator seinen Beitrag aus der Prüfung veröffentlicht, zu den Entwürfen zurückschickt oder in den Papierkorb verschiebt.
* **Anzeigedauer, Tage** — `0` bedeutet ohne Frist, der größte Wert ist 3650. Sonst wird der Beitrag eines Autors so viele Tage nach der Veröffentlichung aus der Anzeige genommen. Die Frist wird gesetzt, wenn der Autor sofort veröffentlicht oder wenn ein Moderator einen Beitrag aus der Prüfung freigibt und noch kein Enddatum gesetzt ist. Eigene Beiträge veröffentlicht ein Moderator ohne diese Frist. Ein ausgeblendeter Beitrag bleibt in der Datenbank. Der Autor sieht ihn im Benutzerbereich auf der Seite **„Meine Beiträge“**. Mit der Schaltfläche **„Verlängern“** bringt der Autor ihn für dieselbe Frist zurück auf die Website, gerechnet ab dem Klick oder, wenn die Veröffentlichung noch bevorsteht, ab deren Datum. Bei einem Typ ohne „Geplante Veröffentlichung und Ablauf“ ändert die Bearbeitung des Beitrags im Admin-Panel das Enddatum nicht.
* Wie oft von einer IP-Adresse eingereicht werden kann, regelt eine Grenze aus „Einstellungen“ (Abschnitt 7).

> [!CAUTION]
> Dürfen alle Besucher einreichen und ist die Prüfung vor der Veröffentlichung ausgeschaltet, **veröffentlicht jeder Gast sofort**. Ein solcher Typ wird ohne die ausdrückliche Bestätigung **„Ich bestätige die direkte Veröffentlichung durch Gäste“** nicht gespeichert. Die Bestätigung gilt für ein Speichern, beim nächsten wird sie erneut ausgewählt. Lassen Sie bei offener Einreichung die Prüfung eingeschaltet.

**Ressourcen** — welche Dateien und Links an Beiträge angehängt werden. Jede Rolle hat einen eigenen eingeklappten Block: In der Kopfzeile stehen ihr Titel, ihr Schlüssel und ihre Darstellung, rechts die Markierungen „Aktiv“, „Externe Links“ und „Meldungen“. Ein Klick auf die Kopfzeile oder auf „+“ rechts darin klappt die Zeilen des Blocks auf, ein weiterer klappt sie ein; der Browser merkt sich die Wahl. Drei Blöcke mit der Markierung „Hinzufügen“ sind leer, für neue Rollen. Ein Block mit leerem Feld „Rolle“ wird beim Speichern nicht berücksichtigt: So bleibt eine neue Rolle unangelegt, und eine bestehende wird gelöscht, wenn sie keine hochgeladenen Ressourcen hat. Jede Rolle hat:

* **Rolle** — ein Schlüssel aus lateinischen Kleinbuchstaben, Ziffern und `_`, beginnt mit einem Buchstaben, bis 50 Zeichen;
* **Titel** und **Beschreibung**;
* **Darstellung** — wie die Rolle auf der Website gezeigt wird (Tabelle unten);
* **Arten** — die Kontrollkästchen `file` (Datei), `image` (Bild), `audio` (Audio), `video` (Video);
* **Dateiendungen** — durch Kommas getrennt;
* **Größengrenze** in Bytes;
* **Minimum** und **Maximum** der Ressourcen dieser Rolle bei einem Beitrag, das Maximum mindestens 1 und nicht kleiner als das Minimum;
* **Sortierung** — die Reihenfolge der Rolle;
* **Externe Links** — einen Link statt einer hochgeladenen Datei erlauben;
* **Meldungen** — Besuchern erlauben, eine nicht funktionierende Ressource zu melden; nur bei der Darstellung `download` und `link`;
* **Aktiv** — die Rolle ist in Betrieb.

| Darstellung | Was sie zeigt | Arten |
|---|---|---|
| `image` | ein Bild | `image` |
| `gallery` | eine Bildergalerie | `image` |
| `download` | Dateien zum Herunterladen mit Zähler | beliebige |
| `player` | einen Player | `audio`, `video` |
| `link` | einen externen Link | `file` |
| `none` | nichts — die Ressource wird gespeichert, aber nicht ausgegeben (zum Beispiel ein Poster für das Titelbild) | beliebige |

Ein Typ hat nur eine Rolle mit der Darstellung `link`. Bei ihr ist „Externe Links“ eingeschaltet, „Maximum“ ist 1, und „Dateiendungen“ und „Größengrenze, Bytes“ sind leer. Dieselbe Adresse kann nicht zwei Beiträgen des Typs gegeben werden.

Ein Benutzer, der den Typ nicht moderiert, kann einen externen Link nur an einen Beitrag anhängen, der zur Prüfung geht. Ein Beitrag, der sofort veröffentlicht wird, lässt sich mit einem solchen Link nicht speichern.

**Integrationen** — die Schalter „Suche“, „RSS-Kanäle“, „Sitemap“ und „Blöcke und Banner“. Sie legen fest, ob die Beiträge in der Suche, im RSS, in der Sitemap und im Block der Beiträge erscheinen. **Seitenart für Suchmaschinen** — `website`, `article` oder `news`. Sie legt fest, wie die Seite des Beitrags für Suchmaschinen und soziale Netzwerke beschrieben wird.

---

## 5. Mitgelieferte Typen

Eine neue Installation legt sechzehn Typen aus den mitgelieferten Profilen an und schaltet sie ein; jeder von ihnen kann als Grundlage eines neuen Typs dienen.

| Typ | Zweck | Modus | Erweiterung |
|---|---|---|---|
| `news` | Neuigkeiten, mit Umfragen | `article` | — |
| `pages` | Seiten | `article` | — |
| `faq` | Fragen und Antworten | `faq` | — |
| `help` | Support | `support` | `support` |
| `jokes` | kurze Texte | `default` | — |
| `content` | Beiträge aus externen Quellen | `article` | `sync` |
| `links` | Linkverzeichnis | `default` | — |
| `files` | Dateiarchiv | `files` | — |
| `media` | Mediathek mit Player | `media` | — |
| `docs` | Dokumentation mit einem Baum von Kapiteln | `docs` | — |
| `album` | Fotoalben: Titelbild und Galerie mit bis zu 100 Fotos, Ansicht als Kacheln | `default` | — |
| `portfolio` | Projekte der Website: Kunde, Jahr, Link, Leistungen; nimmt auf der Website keine Beiträge an | `article` | — |
| `board` | Schwarzes Brett: Preis, Stadt, Telefon und E-Mail für alle sichtbar, mit Moderation; die Anzeige eines Autors wird nach 30 Tagen ausgeblendet | `default` | — |
| `reviews` | Rezensionen mit einer Pflichtbewertung von 1 bis 5; auch ein Gast kann eine Rezension schreiben, mit Moderation | `default` | — |
| `events` | Veranstaltungskalender: Beginn, Ende und Ort, anstehende und Archiv, mit Moderation | `event` | `event` |
| `jobs` | Stellenangebote: Gehalt, Stadt, Beschäftigungsart, E-Mail und Link, mit Moderation; das Stellenangebot eines Autors wird nach 30 Tagen ausgeblendet | `default` | — |

---

## 6. Erweiterungen

### Support (`support`)

Ein Typ mit der Erweiterung `support` ist ein geschlossenes System für Anfragen. Eine Anfrage ist ein Beitrag, der Schriftverkehr sind Kommentare, die Kategorien sind Abteilungen. Eine Anfrage sehen nur ihr Autor und die Moderatoren des Typs; Gästen ist der Bereich nicht zugänglich. Eine Anfrage legt ein Benutzer auf der Website an, deshalb hat der Reiter „Hinzufügen“ des Admin-Panels keine Support-Typen.

Die Liste der Beiträge eines solchen Typs öffnet sich als **Support-Warteschlange**. Rechts vom Titel stehen **Typ** und **Status** der Veröffentlichung wie bei der gewöhnlichen Liste und ein drittes Feld — **Anfrage** mit den Werten „Wartet“, „Beantwortet“, „Geschlossen“ oder alle. Nach Priorität und Zuständigem sortiert ein Klick auf den Spaltenkopf. Die Spalten der Warteschlange sind „№“, „Titel“, „Geschrieben von“, „Anfrage“, „Priorität“, „Zuständig“, „Aktivität“ und „Optionen“. Im Menü der Zeile stehen „Arbeitskarte der Anfrage“ und „Detaillierte Ansicht“, die die Anfrage auf der Website öffnet. Standardmäßig sind die veröffentlichten Anfragen zu sehen, die auf eine Antwort des Supports warten. Bei einem anderen Veröffentlichungsstatus steht „Anfrage“ standardmäßig auf alle. Zuerst kommen die dringenden, unter gleichen die, die länger warten.

Die Karte öffnet der Menüpunkt „Arbeitskarte der Anfrage“ im Menü der Zeile der Warteschlange. Unter der Karte stehen der Text der Anfrage und der Schriftverkehr. Geantwortet wird auf der Seite der Anfrage auf der Website, diese öffnet der Titel über dem Text. Das Speichern der Karte prüft ihre Version. Wurde die Karte inzwischen geändert, schreibt das Admin-Panel nichts und bittet, den aktuellen Stand zu öffnen.

Die **Arbeitskarte** der Anfrage legt fest:

* **Zuständig** — ein Administrator mit dem Recht auf diesen Typ oder „Nicht zugewiesen“;
* **Status** — „Wartet“ (der Support ist am Zug), „Beantwortet“ (der Autor ist am Zug) oder „Geschlossen“. Eine Antwort des Autors setzt die Anfrage auf „Wartet“, eine Antwort des Supports auf „Beantwortet“. Der Autor sieht auf der Website dieselben Status als ganze Wendung: „Wartet auf den Support“, „Wartet auf den Autor“;
* **Priorität** — niedrig, normal, hoch, dringend.

Die Zeile **Letzte Aktivität** wird in der Karte nur angezeigt.

Der Autor kann seine Anfrage selbst schließen und wieder öffnen. In einer geschlossenen Anfrage wird keine neue Antwort angenommen, bis sie wieder geöffnet wird. Sind beim Typ E-Mails eingeschaltet, erfahren abonnierte Administratoren mit dem Recht auf den Typ von einer neuen Anfrage. Über eine Antwort des Autors erhält der Zuständige eine E-Mail, über eine Antwort des Supports der Autor. Die E-Mail enthält keinen Text der Antwort, nur einen Link. Ist niemand zugewiesen, erfahren alle abonnierten Administratoren mit dem Recht auf den Typ von einer Antwort des Autors.

> [!IMPORTANT]
> Ein Support-Typ verlangt folgende Einstellungen. Kategorien, Kommentare und öffentliche Einreichung sind eingeschaltet. Die übrigen Funktionen, alle Integrationen und die Rollen der Ressourcen sind ausgeschaltet. Einreichen dürfen nur registrierte Benutzer oder Gruppen. Der Darstellungsmodus ist `support`. Ein Typ mit anderen Einstellungen wird nicht gespeichert.

### Externe Quellen (`sync`)

Bei einem Typ mit der Erweiterung `sync` kommt der Text des Beitrags aus einem RSS- oder Atom-Feed. Im Formular des Beitrags stehen statt des Textes die Felder **„Quelle des Textes (RSS oder Atom)“** und **„Prüfintervall, Sekunden“**. Das Intervall reicht von 300 Sekunden (5 Minuten) bis 31536000 (ein Jahr), 0 bedeutet nur manuelle Prüfung. In einem neuen Beitrag steht im Feld 3600, also eine Stunde. Die Quelle legt nur ein Moderator fest, deshalb ist die öffentliche Einreichung bei einem solchen Typ ausgeschaltet. Den Feed fragt die Website mit dem User-Agent `SLAED/<version> (Feed)` ab.

* Die Quellen prüft der Hintergrund-Job `nodesync` des Schedulers alle 5 Minuten. In einem Lauf nimmt er nur Quellen, die fällig sind. Ihre Zahl begrenzt die Einstellung „Einträge pro Lauf“ dieses Jobs im Bereich „Scheduler“, von 1 bis 50. Quellen eines ausgeschalteten Typs und von Beiträgen im Papierkorb überspringt der Job.
* Die Schaltfläche **„Quelle jetzt prüfen“** steht unter dem Bearbeitungsformular des Beitrags, im Block der Quelle, und prüft sie sofort. Das Admin-Panel antwortet „Der Text wurde aus der Quelle aktualisiert.“, „Die Quelle hat sich nicht geändert.“ oder „Die Quelle wurde nicht geprüft: Der Beitrag wurde inzwischen geändert oder liegt im Papierkorb.“ Konnte die Quelle nicht gelesen werden, lautet die Antwort „Die Quelle konnte nicht gelesen werden (…), der bisherige Text bleibt erhalten.“
* Wurde der Beitrag während der Prüfung geändert oder in den Papierkorb verschoben, wird der neue Text nicht geschrieben.

> [!NOTE]
> Konnte die Quelle nicht gelesen werden, bleibt der bisherige Text erhalten, und der nächste Versuch wird verschoben: 5 Minuten, dann nach jedem neuen Fehler doppelt so lange, aber höchstens einen Tag. Im Block der Quelle stehen „Nächste Prüfung“, „Letzte Prüfung“, „Letzte Änderung des Textes“, „Fehler in Folge“ und der Text des letzten Fehlers.

### Veranstaltungen (`event`)

Bei einem Typ mit der Erweiterung `event` ist jeder Beitrag eine Veranstaltung. Im Formular des Beitrags, im Admin-Panel und auf der Website, stehen unter den Kategorien drei Felder. Das sind **„Beginn“** (Pflichtfeld), **„Ende“** (nach dem Beginn, darf leer bleiben) und **„Ort“** (bis 255 Zeichen).

* Die Liste des Typs zeigt nur **anstehende** Veranstaltungen, die nächste zuerst. Eine Veranstaltung bleibt anstehend, bis ihr Ende vorbei ist; ohne Ende bis zum Ende des Tages ihres Beginns. Eine bereits begonnene und noch nicht beendete steht in der Liste zuerst.
* Die Schaltfläche **„Archiv“** im Kopf der Liste zeigt vergangene Veranstaltungen, die neuesten oben; ein weiterer Klick kehrt zu den anstehenden zurück.
* Die Reihenfolge legt die Erweiterung selbst fest, deshalb hat der Kopf einer solchen Liste kein Menü für Sortierung und Richtung.
* Die Seite einer Veranstaltung öffnet sich auch nach ihrem Ende. Blöcke, RSS-Feeds und die Suche zeigen alle Veranstaltungen des Typs nach dem Veröffentlichungsdatum, wie bei einem gewöhnlichen Typ.

> [!IMPORTANT]
> Ein Veranstaltungstyp verlangt den Darstellungsmodus `event`, und der Modus `event` verlangt die Erweiterung `event`. Ein Typ mit einer anderen Kombination wird nicht gespeichert.

---

## 7. Einstellungen

Der Reiter **„Einstellungen“** legt die Systemgrenzen für alle Typen fest:

| Grenze | Standard | Bedeutung |
|---|---|---|
| Ressourcen eines Beitrags | 100 | wie viele Ressourcen aller Rollen ein Beitrag haben kann; die Obergrenze für das Maximum jeder Rolle |
| Beiträge pro Seite, höchstens | 100 | die größte Seitengröße einer Liste in jedem Typ |
| Beiträge pro Synchronisationsdurchlauf | 500 | wie viele Beiträge die Website auf einmal verarbeitet, wenn sie Kommentare, verwandte Beiträge und die Sitemap aktualisiert. Dieselbe Zahl begrenzt, wie viele zusätzliche Kategorien und Verknüpfungen ein Beitrag haben kann |
| Sekunden zwischen öffentlichen Einreichungen von einer IP-Adresse, 0 — ohne Grenze | 60 | wie oft eine Adresse Beiträge über das Formular auf der Website einreichen kann. Für Moderatoren des Typs gilt die Grenze nicht |
| Sekunden nach dem Anlegen, in denen der Autor seinen Beitrag schnell bearbeiten darf, 0 — der Autor bearbeitet nicht | 600 | wie lange der Autor nach dem Anlegen die Einleitung und den Text auf der Website schnell bearbeiten kann |

Die erste Zeile des Formulars, „Formatversion“, zeigt den Wert nur an und lässt sich nicht bearbeiten. In die Felder der Grenzen gibt man ganze Zahlen ein. Die zwei Fristen in Sekunden nehmen Werte ab 0 an, die übrigen Grenzen ab 1. Eine Zahl hat höchstens neun Ziffern. Sonst antwortet das Admin-Panel „Die Grenzen wurden nicht gespeichert: Geben Sie ganze Zahlen ein, für die Fristen ab 0, für die übrigen ab 1.“ und schreibt nichts.

> [!NOTE]
> Das Speichern wird vollständig abgelehnt, wenn auch nur ein Typ nicht in die neuen Grenzen passt — die Meldung nennt diesen Typ. Korrigieren Sie zuerst die Einstellungen dieses Typs und senken Sie dann die Grenze.

---

## 8. Rechte

Die Rechte werden im Formular eines Administrators im Bereich „Administration“ vergeben, mit Kontrollkästchen in der Liste der Module. Sie sind so beschriftet:

* **„Node-Typen und ihre Einstellungen“** (Recht `node`) — die Verwaltung der Typen, des Imports und der Einstellungen. Rechte an Beiträgen verleiht es nicht. Liste, Bearbeitung und Status öffnet nur das Recht auf einen Typ.
* **Titel des Typs**, zum Beispiel „Neuigkeiten“ (Recht `node-<typ>`) — die Moderation der Beiträge dieses Typs: Liste, Bearbeitung, Status, Meldungen, Support-Warteschlange, schnelle Bearbeitung auf der Website in jedem Status des Beitrags.
* Der **Autor** eines Beitrags mit Konto erhält keine Rechte im Admin-Panel. Auf der Website steht ihm nur die schnelle Bearbeitung der Einleitung und des Textes seines Beitrags zur Verfügung, innerhalb der Frist aus „Einstellungen“ (Abschnitt 7). Einzelheiten stehen in Abschnitt 3, „Schnelle Bearbeitung auf der Website“.

> [!NOTE]
> Ein Administrator mit vollem Zugriff hat alle Rechte für alle Typen. Einem Moderator, der nur das Recht `node-<typ>` hat, werden die Reiter „Typen“, „Neuer Typ“, „Import“ und „Einstellungen“ nicht angezeigt.
