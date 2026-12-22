# Kategorien

Das Modul **Kategorien** ist ein universelles Werkzeug zum Anlegen thematischer Zweige (Rubriken) mit beliebig tiefer Verschachtelung. Das Kategoriensystem dient zur Gliederung der Informationen im Forum und in den Inhaltstypen, bei denen die Funktion „Kategorien“ eingeschaltet ist. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

---

## 1. Auswahl des Moduls

Oben rechts in der Oberfläche steht die Auswahlliste **„Modul“**. Standardmäßig ist der Eintrag **„Alle Module“** gewählt — die Liste zeigt die Kategorien aller Module, nach Modulen gruppiert. Die Kategorien der Inhalte sind nach Modul und Typ benannt — „Inhalte - Neuigkeiten“, die übrigen nach dem Namen des Moduls. Die Wahl eines bestimmten Moduls beschränkt die Liste auf eine Gruppe. Prüfen Sie vor dem Hinzufügen, Bearbeiten oder Sortieren von Kategorien, ob Sie mit dem richtigen Modul arbeiten.

Auf den Reitern „Hinzufügen“, „Unterkategorie“ und „Bearbeiten“ fehlt in dieser Liste der Eintrag „Alle Module“. Die Wahl eines Moduls führt dort zurück auf den Reiter „Home“ mit der Liste seiner Kategorien. Ist auf „Home“ der Eintrag „Alle Module“ gewählt, öffnen sich diese drei Reiter für das Forum.

---

## 2. Home

Der Reiter zeigt die Liste der Kategorien, nach Modulen gruppiert. Der Titel jeder Gruppe ist anklickbar: Ein Klick klappt die Kategorien des Moduls ein oder auf (die Pfeilsymbole rechts zeigen den Zustand; der Browser merkt sich die Wahl). Innerhalb einer Gruppe erscheinen die Kategorien als Baum: Unterkategorien stehen eingerückt und mit dem Zweig `└` unter ihrer übergeordneten Kategorie.

**Spalten der Tabelle:**
* **№** — die ID der Kategorie in der Datenbank.
* **Kategorie** — der Name. Das Symbol `i` daneben zeigt eine eingeblendete Hilfe: die Beschreibung, die Zahl der Unterkategorien und die Sprache.
* **Inhalte** — der Zähler der Beiträge in der Rubrik.
* **Position** — die Reihenfolge innerhalb der Gruppe: ein Griff zum Ziehen und die Nummer.
* **Icon** — das Icon der Kategorie (oder `Keine`).
* **Status** — ein Zustandssymbol, im Spaltenkopf steht ein Symbol statt des Wortes: ein grünes Häkchen — die Kategorie ist aktiv, ein grauer durchgestrichener Kreis — sie ist ausgeschaltet; das Wort zeigt der Tooltip. Umgeschaltet wird der Status über den Fächer „Optionen“.
* **Optionen** — eine Schaltfläche mit drei Punkten und dem Tooltip „Editor“. Sie öffnet einen Fächer von Aktionen über der Zeile:
  * **Volle Bearbeitung** — das Formular der Kategorie (Reiter „Bearbeiten“).
  * **Deaktivieren** oder **Aktivieren** — die Kategorie aus- oder einschalten.
  * **Objekt löschen** — die Kategorie löschen. Die Schaltfläche gibt es nur bei einer Kategorie ohne Beiträge und ohne Unterkategorien. Sie fehlt auch bei den Kategorien eines Inhaltstyps, wenn sich der Zähler der Beiträge dieses Typs nicht lesen ließ.

Der Wechsel des Status und das Löschen sind in der Tabelle sofort zu sehen, an den Server gehen sie nach 10 Sekunden. Bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung die Aktion zurück. Lehnt der Server ab, kehrt die Zeile in ihren vorigen Zustand zurück, und die Benachrichtigung meldet das.

Solange es keine Kategorien gibt, stehen anstelle der Tabelle die Aufschrift „Keine Information“ und die Schaltfläche „Hinzufügen“.

**Reihenfolge ändern** — halten Sie den Griff in der Spalte „Position“ gedrückt und ziehen Sie die Kategorie an eine neue Stelle. Das Ziehen funktioniert nur unter Kategorien mit derselben übergeordneten Kategorie innerhalb ihres Moduls; Unterkategorien ziehen automatisch mit ihrer übergeordneten Kategorie um. Ein unzulässiges Ziel wird rot hervorgehoben. Die neue Reihenfolge wird sofort gespeichert, ohne die Seite neu zu laden, und die gespeicherte Zeile leuchtet kurz grün auf.

Die Schaltfläche **„Sortierung“** im Hinweis über der Tabelle nummeriert die Positionen der Kategorien nach ihrer aktuellen Reihenfolge neu. Sie arbeitet mit dem gewählten Modul, bei „Alle Module“ mit jedem Modul. Klicken Sie darauf, wenn die Nummern in der Spalte „Position“ durcheinandergeraten sind.

> [!CAUTION]
> Die Infotafel auf der Seite warnt: **Eine Kategorie kann nicht gelöscht werden, solange sie Beiträge des Moduls oder Unterkategorien enthält.** Um eine Hauptkategorie zu löschen, leeren Sie sie zuerst oder verschieben Sie die Beiträge in einen anderen Zweig.

> [!NOTE]
> Eine Unterkategorie wird nicht durch Ziehen unter eine andere übergeordnete Kategorie verschoben, sondern über das Feld „Kategorie“ in der vollen Bearbeitung (siehe den Reiter „Bearbeiten“).

---

## 3. Hinzufügen

Das Formular zum Anlegen einer neuen Hauptkategorie. Die Einstellungen sind auf drei innere Unterreiter verteilt:

**Unterreiter „Kategorie“**
* **Aktivieren?** — die sofortige Veröffentlichung (Ja/Nein). In einem neuen Formular ist „Nein“ gewählt, deshalb wird die Kategorie ausgeschaltet angelegt, bis Sie „Ja“ wählen.
* **Titel** — der Name der Rubrik, Pflichtfeld, bis 100 Zeichen. Eine Sprachkonstante ist möglich, zum Beispiel `_FORUM`.
* **Adresse** — das letzte Wort der Adresse der Kategorie: lateinische Buchstaben, Ziffern und Bindestrich, zum Beispiel `moduli`. Die vollständige Adresse ergibt sich von selbst: `/files/moduli` oder `/forum/obshchie-voprosy`. Bei einer neuen Kategorie ergibt ein leeres Feld die Adresse aus dem Titel. Beim Bearbeiten behält ein leeres Feld die aktuelle Adresse. Ist die Adresse vergeben, wird eine Nummer angehängt, zum Beispiel `-2` oder `-3`. Eine neue Adresse ersetzt die alte. Die alte leitet Besucher und Suchmaschinen dauerhaft auf die neue weiter (Antwort 301). Die Adresse einer gelöschten Kategorie antwortet „Seite gelöscht“ (Antwort 410), und eine neue Kategorie erhält sie nicht. Beim Bearbeiten zeigt der Hinweis unter dem Feld den vollständigen Pfad.
* **Beschreibung** — ein Textblock zur Beschreibung des Zweigs (erscheint im Kopf der Rubrik auf der Website).
* **Icon** — der Name des Icons. Tragen Sie ihn in das Feld ein oder wählen Sie das Icon mit der Schaltfläche „Icon auswählen“. Der Name besteht aus lateinischen Buchstaben, Ziffern und Bindestrich. Ein anderer Name wird nicht gespeichert, und die Kategorie bleibt ohne Icon.
* **Modul** — die Zuordnung des angelegten Elements zu einem bestimmten Modul des Systems.
* **Sprache** — die sprachliche Lokalisierung der Rubrik. Das Feld gibt es nur auf einer mehrsprachigen Website. Der Eintrag „Alle“ bindet die Kategorie an keine einzelne Sprache.

**Unterreiter „Zugriff“**
Jedes Recht wird mit einer Liste von Kontrollkästchen festgelegt: „Alle“, „Benutzer“, die Gruppen der Website und „Administrator“. Mehrere Markierungen gelten nur für Gruppen. Ist zusammen mit Gruppen ein anderer Eintrag markiert, wird nur dieser gespeichert. Ist nichts markiert, dürfen alle sehen und lesen. Die Standardwerte der Rechte des Forums sind unten genannt.
* **Können sehen** — den Titel der Kategorie in den allgemeinen Listen sehen (zum Beispiel auf der Startseite des Forums).
* **Können lesen** — die Kategorie öffnen und ihre Texte ansehen (Nachrichten, Neuigkeiten).

**Unterreiter „Forum“**
> [!IMPORTANT]
> Die Einstellungen auf diesem Reiter gelten **NUR für das Modul „Forum“**. Beim Anlegen von Kategorien für andere Module ignoriert das System diese Felder.
> Hier werden die Rechte der Gruppen festgelegt für:
> * Das Erstellen neuer Themen (`Können erstellen`).
> * Das Schreiben von Antworten (`Können antworten`).
> * Das Ändern eigener Nachrichten (`Können ändern`) — mit dem vollen Formular und mit der Schnellbearbeitung auf der Seite des Themas, solange das Thema offen ist; das Recht wird nach der Rubrik geprüft, in der die Nachricht gespeichert ist.
> * Das Löschen eigener Nachrichten (`Können löschen`).
> * Die Vergabe der Moderatorrechte in dieser Rubrik (`Können moderieren`).
>
> Ist nichts markiert, dürfen alle Themen erstellen und antworten, ändern, löschen und moderieren dagegen nur der Administrator. In den Listen „Können ändern“ und „Können löschen“ gibt es den Eintrag „Alle“ nicht. In der Liste „Können moderieren“ stehen nur die Spezialgruppen und „Administrator“.

---

## 4. Unterkategorie

Die Oberfläche dieses Reiters wiederholt das Hinzufügen einer Hauptkategorie mit einer entscheidenden Ergänzung:
Auf dem ersten Unterreiter steht zusätzlich das Pflichtfeld **Kategorie**. Darin wählen Sie das übergeordnete Element (eine Kategorie oder eine andere Unterkategorie), dem der neue Eintrag zugeordnet wird.

Die Liste der übergeordneten Kategorien stammt aus dem Modul, das oben auf der Seite gewählt ist. Lassen Sie deshalb im Feld **Modul** des Formulars dasselbe Modul stehen.

Hat das Modul noch keine Kategorien, steht anstelle des Formulars die Meldung „Für das Modul … wurde keine Kategorie gefunden.“ Legen Sie zuerst eine Hauptkategorie auf dem Reiter „Hinzufügen“ an.

> [!WARNING]
> Die Unterordnung entsteht beim Anlegen. Entscheiden Sie gleich, was Sie hinzufügen — eine Kategorie oder eine Unterkategorie. Bei einer Unterkategorie lässt sich die übergeordnete Kategorie in der vollen Bearbeitung wechseln. Eine Hauptkategorie lässt sich nicht zur Unterkategorie machen, und eine Unterkategorie nicht zur Hauptkategorie.

---

## 5. Bearbeiten

Zum Bearbeiten wählen Sie zuerst die gewünschte Kategorie/Unterkategorie in der Auswahlliste und klicken auf die Schaltfläche „Bearbeiten“. Dasselbe Formular öffnet die Aktion „Volle Bearbeitung“ in der Liste auf dem Reiter „Home“. Es öffnet sich eine Oberfläche wie beim Anlegen (auf dieselben drei Unterreiter verteilt). Die Änderungen speichert die Schaltfläche „Speichern“.

Hat das Modul noch keine Kategorien, steht anstelle der Liste dieselbe Meldung „Für das Modul … wurde keine Kategorie gefunden.“

> [!TIP]
> Beim Bearbeiten einer Unterkategorie wechselt das Feld „Kategorie“ ihre übergeordnete Kategorie. So zieht die Unterkategorie mit allen Themen und Beiträgen darin ohne Datenverlust von einem Zweig in einen anderen um. Eine Hauptkategorie hat dieses Feld nicht.

Die Schaltfläche **Hinzufügen** auf dem Reiter „Hinzufügen“ speichert die Kategorie und öffnet die Liste ihres Moduls. Die neue Kategorie steht an letzter Stelle. Die Antworten des Admin-Panels sind dieselben wie beim Speichern.

**Antworten des Admin-Panels beim Speichern** (Node ist darin das Modul „Inhalte“):
* „Die Änderungen wurden erfolgreich gespeichert.“ — die Kategorie ist gespeichert.
* „Das Feld mit dem Titel/Namen ist leer!“ — füllen Sie das Feld „Titel“ aus.
* „Die Kategorie kann nicht unter sich selbst oder eine ihrer Unterkategorien gestellt werden, nichts wurde gespeichert.“ — wählen Sie im Feld „Kategorie“ eine andere übergeordnete Kategorie.
* „Der Node-Typ … hat die Änderung abgelehnt, es wurde nichts geschrieben.“ — der Inhaltstyp hat die Daten des Formulars nicht angenommen. So antwortet er auch, wenn eine Kategorie mit Beiträgen oder Unterkategorien in ein anderes Modul verschoben werden soll.
* „Der Node-Typ … wurde inzwischen anderweitig gespeichert, es wurde nichts geschrieben. Laden Sie die Seite neu und wiederholen Sie die Änderung.“ — jemand hat den Typ gleichzeitig mit Ihnen gespeichert.
* „Fehler beim Schreiben der Datei!“ oder „Fehler“ — der Server konnte die Änderung nicht schreiben, die Kategorie bleibt unverändert.
* „Sicherheits-Token stimmt nicht überein!“ — das Formular ist veraltet. Laden Sie die Seite neu und wiederholen Sie den Vorgang.
