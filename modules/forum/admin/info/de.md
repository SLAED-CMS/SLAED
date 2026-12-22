# Forum

Im Bereich **„Forum“** des Admin-Panels gibt es drei Dinge: die Liste der Foren, die Neuberechnung ihrer Zähler und die Einstellungen. Themen und Nachrichten werden nicht hier moderiert, sondern direkt auf den Seiten des Forums auf der Website.

---

## 1. Struktur und Zugriffsrechte

### Foren (Forenbereiche) anlegen

Die Forenbereiche (Foren und Unterforen) werden im Bereich **„Kategorien“** des Blocks „Administrator“ angelegt. Dort wird auch die Hierarchie festgelegt: zum Beispiel „Webentwicklung“ → Unterforum „CSS und Layout“.

### Zugriffsrechte festlegen

Die Rechte für jede Kategorie des Forums werden ebenfalls dort eingestellt — im Bereich „Kategorien“. Jedes Forum hat sieben Rechte:
* **Können sehen** — sehen das Forum und die Liste seiner Themen.
* **Können lesen** — öffnen Themen.
* **Können erstellen** — eröffnen neue Themen.
* **Können antworten** — antworten in Themen.
* **Können ändern** — bearbeiten ihre eigenen Nachrichten.
* **Können löschen** — löschen ihre eigenen Nachrichten.
* **Können moderieren** — moderieren das Forum.

Unter der Liste der Themen sagt das Forum dem Besucher, was davon er darf. Eine Themenliste ohne das Recht „Können sehen“ und ein Thema ohne das Recht „Können lesen“ antworten mit dem Fehler 403.

---

## 2. Hauptreiter

Die Liste aller Foren mit der Zahl der Themen und Antworten und dem Zustand jedes Forums, als Tabelle wie die anderen Listen des Admin-Panels. Die Spalten sind „№“, „Forum“, „Themen“, „Nachrichten“ und „Status“. Das Symbol „i“ am Namen des Forums öffnet seine Beschreibung, die Lampe in der Spalte „Status“ zeigt, ob das Forum eingeschaltet ist. Die Tabelle wird per Klick auf den Spaltenkopf nach jeder Spalte sortiert, der Schalter der Ansicht darüber ändert die Ansicht der Zeilen („Standard“, „Vollständig“, „Kompakt“, „Karten“). Die Foren selbst werden im Bereich „Kategorien“ angelegt und bearbeitet.

### Synchronisieren

Der Reiter **„Synchronisieren“** öffnet keine eigene Seite. Er gleicht sofort die gespeicherten Zahlen mit dem tatsächlichen Stand ab, behebt Abweichungen und kehrt mit dem Ergebnis auf den Hauptreiter zurück. Geprüft werden zwei Dinge:

* **die Summen der Foren** — wie viele Themen und Antworten jedes Forum hat, die untergeordneten eingeschlossen, und welche Nachricht die letzte ist; die erste Nachricht eines Themas zählt als Thema, nicht als Antwort;
* **die Zahl der Antworten eines Themas** — sie wird zusammen mit dem Thema gespeichert und in der Liste angezeigt.

Starten Sie die Synchronisation nach einer Wiederherstellung aus einer Sicherung und nach Änderungen an der Datenbank am Forum vorbei. Starten Sie sie auch immer dann, wenn die Zahlen der Themen und Nachrichten in der Liste der Foren Zweifel wecken.

> [!NOTE]
> Die Synchronisation **schreibt nicht alles neu**: Sie zählt zuerst und schreibt nur, was abweicht. Ist das Forum in Ordnung, meldet sie das und schreibt nichts in die Datenbank. Wurde etwas behoben, zeigt sie, wie viele Foren und wie viele Themen.
>
> Die Antwort bei einem Forum in Ordnung lautet „Die Forumssummen stimmen mit den Themen und Beiträgen überein.“ Die Antwort nach einer Behebung lautet „Repariert. Foren: …, Themen: ….“ mit den Zahlen des Behobenen.

Von selbst sollte keine Abweichung entstehen. Die üblichen Aktionen — ein neues Thema, eine Antwort, ein Verschieben und ein Löschen — berechnen die Summen selbst neu.

---

## 3. Einstellungen

Das Formular besteht aus drei Fenstern: **Themen und Listen**, **Veröffentlichung** und **Benutzer-Schaltflächen**. Die Einstellungen folgen der Reihenfolge des Formulars.

Fenster „Themen und Listen“:

| Parameter | Beschreibung |
|---|---|
| **Trennzeichen für Kategorien** | Das Zeichen zwischen dem Wort „Forum“ und dem Namen des Forums im Titel der Liste der Unterforen |
| **Anzahl von Themen auf der Seite** | Die Seitengröße der Themenliste des Forums; im Lieferumfang 50. Eine eigene Zahl des Forums: Die allgemeine Zahl der Website wirkt nicht auf sie |
| **Mindestanzahl von Nachrichten in einem beliebten Thema** | Erreicht ein Thema diese Zahl, erhält es das Symbol „Beliebtes Thema“ |
| **Maximal zulässige Anzahl der Zeichen in einem Wort** | Ein Antispam-Filter. Nachrichten mit Wörtern über dem Limit werden mit der Antwort „Sie haben ein zu langes Wort eingegeben!“ abgelehnt, auch bei der schnellen Bearbeitung. Null hebt die Begrenzung auf |
| **Einträge pro Seite der Website** | Wie viele Nachrichten die Seite eines Themas zeigt. Ein leeres Feld übernimmt die Zahl aus den „Einstellungen“ (Fenster „Listen und Live-Blöcke“), sie ist im Feld grau zu sehen |
| **Seitennummern im Seitenwechsler der Website** | Wie viele Seitennummern die Seitenwechsler der Themen und Nachrichten zeigen; ein leeres Feld übernimmt ebenso die allgemeine Zahl |
| **Als Papierkorb verwendetes Forum** | Gelöschte Themen werden nicht endgültig gelöscht, sondern in das angegebene Forum verschoben. Der Wert „Keine“ lässt das Forum ohne Papierkorb, und das Löschen ist endgültig |
| **Sortierung** | Die Reihenfolge der Nachrichten in einem Thema. „Aufsteigend“ stellt die alten Nachrichten nach oben, „Absteigend“ die neuen |

Fenster „Veröffentlichung“:

| Parameter | Beschreibung |
|---|---|
| **Wirkt, wenn in den Kategorien die entsprechenden Rechte gesetzt sind.** | So ist die Auswahl für Nachrichten von Gästen beschriftet. „Mit Prüfung durch einen Moderator“ verbirgt die Nachricht eines Gastes bis zur Prüfung, „Ohne Prüfung durch einen Moderator“ veröffentlicht sie sofort. Die Auswahl wirkt in Foren, in denen Gäste das Recht „Können erstellen“ oder „Können antworten“ haben |
| **Mindestabstand zwischen Beiträgen, in Sekunden** | Die Pause zwischen zwei neuen Themen oder Antworten von einer IP-Adresse und von einem Teilnehmer. Im Lieferumfang 30 Sekunden. Vor Ablauf der Frist antwortet das Formular „Zwischen zwei Beiträgen müssen mindestens 30 Sekunden vergehen.“ und bleibt mit dem eingegebenen Text offen. Das Bearbeiten einer Nachricht wartet nicht auf die Pause. Null hebt die Begrenzung auf |
| **Veröffentlichen, Bearbeiten und Löschen von Nachrichten und Themen im Forum erlauben?** | Die ausgeschaltete Einstellung sperrt das Veröffentlichen, das Bearbeiten und das Löschen und mit ihnen die Aktionen des Moderators an Themen. Die schnelle Bearbeitung ist dann für alle gesperrt, auch für Moderatoren. Das Formular eines neuen Themas oder einer Antwort antwortet „Die Veröffentlichung im Forum ist deaktiviert!“ |
| **Formular für die Schnellantwort aktivieren?** | Das Antwortfeld direkt unter der Liste der Nachrichten eines Themas anzeigen/ausblenden |
| **Datum der letzten Bearbeitung von Nachrichten anzeigen?** | Allen die Markierung mit der Zeit der letzten Bearbeitung einer Nachricht zeigen. Moderatoren sehen sie immer |
| **Autoren der Themen über neue Nachrichten benachrichtigen?** | Der Autor eines Themas erhält eine E-Mail über eine fremde Antwort darin, wenn in seinem Profil „Benachrichtigungen über neue Nachrichten in meinen Forenthemen erhalten?“ eingeschaltet ist. Pro Thema geht höchstens eine E-Mail pro Stunde hinaus. Über eine Antwort, die auf die Prüfung wartet, geht die E-Mail nach ihrer Freigabe hinaus |

Das Fenster „Benutzer-Schaltflächen“ legt die Menüpunkte am Autor einer Nachricht fest:

| Parameter | Beschreibung |
|---|---|
| **Schaltfläche für private Nachricht anzeigen?** | Der Menüpunkt „Private Nachricht senden“. Sichtbar, wenn auf der Website private Nachrichten eingeschaltet sind und der Autor registriert ist |
| **Schaltfläche zum Benutzerprofil anzeigen?** | Der Menüpunkt „Persönliche Informationen“ mit einem Link zum Profil des registrierten Autors |
| **Schaltfläche zur Website des Benutzers anzeigen?** | Der Menüpunkt „Website besuchen“. Sichtbar, wenn der Autor im Profil eine Website angegeben hat |

Die Schaltfläche „Speichern“ schreibt die Einstellungen und antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Ablehnungen beim Speichern:
* **„Das Feld ‚…‘ nimmt eine Zahl von … bis … an.“** Die Zahl liegt außerhalb der Grenzen, siehe die Tabelle am Ende der Seite.
* **„Sicherheits-Token stimmt nicht überein!“** Das Formular ist veraltet. Öffnen Sie den Reiter „Einstellungen“ erneut und speichern Sie noch einmal.
* **„Fehler beim Schreiben der Datei!“** Die Website konnte die Einstellungsdatei `config/forum.php` nicht schreiben. Prüfen Sie die Rechte daran.
* **„Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“** Eine frühere Speicherung der Einstellungen der Website ist abgebrochen, und neue nimmt die Website vorerst nicht an.

---

## 4. Moderation des Forums

Die gesamte Moderation geschieht in der **öffentlichen Oberfläche** des Forums (nicht im Admin-Panel).

### Moderation von Themen

Unter der Liste der Themen steht beim Moderator eine Aktionszeile mit dem Zähler „Markiert“, der Liste „Aktion“ und der Schaltfläche „OK“. Der Moderator wählt ein oder mehrere Themen aus, wählt die Aktion und klickt auf „OK“. Dieselbe Zeile steht unter einem geöffneten Thema und wirkt nur auf dieses. Die Aktionen der Liste:
* **Zur Überprüfung schließen** — das Thema ist vor Benutzern verborgen. Nur die Moderatoren dieses Forums sehen es.
* **Vollständig schließen** — erscheint in der Liste, ist aber zum Lesen und Antworten gesperrt.
* **Nur lesen** — Benutzer können lesen, aber nicht antworten.
* **Zum Lesen und Veröffentlichen** — der übliche Zustand eines Themas.
* **Als wichtig markieren** — erscheint über den gewöhnlichen Themen (aber unter den Ankündigungen).
* **Als Ankündigung markieren** — ist oben über allen Themen des Forums fixiert.
* **Löschen** — wie das Löschen einer Nachricht, siehe unten.
* **In die Kategorie verschieben** — verschiebt das Thema mit allen Antworten in ein anderes Forum. Das Forum wird in derselben Liste gewählt.

Die Aktion wird nur an Themen des Forums ausgeführt, in dem die Liste geöffnet ist. Bei ausgeschalteter Einstellung „Veröffentlichen, Bearbeiten und Löschen von Nachrichten und Themen im Forum erlauben?“ ändert die Aktionszeile nichts.

Die Liste der Themen ist nach dem Zustand geordnet, innerhalb eines Zustands nach der Zeit der letzten Nachricht. Oben stehen die Ankündigungen, danach die wichtigen, dann die gewöhnlichen offenen Themen. Darunter folgen die Themen nur zum Lesen und die vollständig geschlossenen, und die zur Überprüfung geschlossenen stehen ganz am Ende, auf den letzten Seiten. Das Symbol vor dem Titel eines Themas zeigt seinen Zustand, und die Beschriftungen der Symbole stehen unter der Liste.

### Prüfung und verzögerte Veröffentlichung

Eine Nachricht eines Gastes sehen bei der Wahl „Mit Prüfung durch einen Moderator“ nur die Moderatoren, mit der Markierung „Nachricht ist geschlossen, erfordert eine Überprüfung“. Ebenso sind bis zur Prüfung das Thema und die Antwort eines Teilnehmers verborgen, bei dem im Bereich „Benutzer“, im Formular „Volle Bearbeitung“, „Nachrichten des Benutzers vom Moderator prüfen lassen?“ eingeschaltet ist. Das Formular zeigt ihm dieselbe Warnung. Das Formular eines neuen Themas oder einer Antwort zeigt dem Gast die Warnung „Ihre Nachricht wird erst nach Prüfung und Freigabe durch den Administrator veröffentlicht.“ Um die Nachricht zu veröffentlichen, öffnen Sie ihre „Volle Bearbeitung“ und ändern Sie den Wert im Feld „Moderatoraktionen“:
* bei einer Antwort „Öffnen“ statt „Schließen“
* bei einem Thema einen der offenen Zustände aus der Liste oben

Im selben Formular sieht der Moderator das Feld „Veröffentlichungsdatum“. Ein Thema mit einem Datum in der Zukunft ist bis zu diesem Zeitpunkt vor Benutzern verborgen, und der Moderator sieht es in der Liste mit dem Symbol „Geplantes Thema“.

### Moderation von Nachrichten

Neben jeder Nachricht erscheint für den Moderator ein Menüsymbol (Editor) mit den Funktionen:
* **Schnelle Bearbeitung** — das Bearbeiten des Textes einer Nachricht direkt auf der Seite des Themas (siehe unten).
* **Volle Bearbeitung** — das vollständige Bearbeitungsformular.
* **Objekt löschen** — vor dem Löschen fragt das Forum nach einer Bestätigung. Ist in den Einstellungen ein **„Als Papierkorb verwendetes Forum“** festgelegt, wird ein Thema mit allen Antworten dorthin verschoben, und eine Antwort wird dort zu einem eigenen Thema. Das Löschen innerhalb des Papierkorbs oder ohne ihn ist endgültig. Die Adresse eines gelöschten Themas antwortet „410 Gone“.

Ein Autor mit einem Konto sieht dasselbe Menü an seinen Nachrichten. Die Menüpunkte zum Bearbeiten gibt ihm das Recht „Können ändern“, solange das Thema offen ist. Den Menüpunkt zum Löschen gibt das Recht „Können löschen“, und der Zustand des Themas wirkt sich darauf nicht aus.

### Schnelle Bearbeitung

Der Text der Nachricht verwandelt sich an derselben Stelle in einen Editor. **„Speichern“** (oder Strg+Eingabe) schreibt den Text und zeigt das Ergebnis ohne Neuladen. **„Zurück“** (oder Esc) stellt ohne Anfrage an den Server die vorige Ansicht wieder her; ist der Text bereits geändert, wird zuerst eine Bestätigung abgefragt.

Wer bearbeiten darf:
* **Moderator des Forums** — jede Nachricht seines Forums, auch in einem geschlossenen Thema.
* **Autor** mit einem Konto — die eigene Nachricht, wenn seine Gruppe im Forum das Recht **„Können ändern“** hat (Bereich „Kategorien“) und das Thema offen ist. Eine Nachricht, die ein Gast geschrieben hat, bearbeitet niemand außer dem Moderator.

Was beim Speichern geprüft wird:
* Die Einstellung **„Veröffentlichen, Bearbeiten und Löschen von Nachrichten und Themen im Forum erlauben?“** muss eingeschaltet sein — das gilt auch für Moderatoren.
* Die Begrenzung **„Maximal zulässige Anzahl der Zeichen in einem Wort“** und die zulässige Größe des Textes.
* Angehängte Dateien. Ein neuer Dateiname im Tag `[attach=…]` wird angenommen, wenn der Autor die Datei selbst hochgeladen hat, wenn ein Moderator des Forums schreibt oder wenn die Datei bereits in den Nachrichten dieses Themas steht.
* Recht und Zustand des Themas werden **erneut im Moment des Schreibens** geprüft. Wurde das Thema geschlossen oder die Nachricht in ein Forum ohne das Recht zum Ändern verschoben, während der Autor den Text bearbeitete, wird das Speichern abgelehnt.

> [!NOTE]
> Hat in der Zwischenzeit jemand anderes die Nachricht geändert, schreibt das Speichern nichts und fragt, ob der neue Text durch Ihren ersetzt werden soll. Eine Ablehnung aus jedem Grund wird als Popup-Meldung angezeigt, und der Editor und der eingegebene Text bleiben an ihrem Platz. Ein erneutes Speichern desselben Textes ändert nichts.

Die Markierung mit der Zeit der letzten Bearbeitung wird sofort nach dem Speichern aktualisiert; wer sie sieht, entscheidet die Einstellung **„Datum der letzten Bearbeitung von Nachrichten anzeigen?“** — Moderatoren sehen sie immer.

---

## 5. Moderatoren anlegen

Moderatoren des Forums werden in drei Schritten ernannt:
1. Legen Sie im Bereich **„Benutzergruppen“** eine Benutzergruppe für die Moderatoren an.
2. Fügen Sie die gewünschten Benutzer der Gruppe hinzu.
3. Geben Sie im Bereich **„Kategorien“** für die gewünschten Foren diese Gruppe in den Feldern der Moderationsrechte an.

> [!NOTE]
> Ein Mitglied einer solchen Gruppe wird Moderator dieser Foren. Er erhält die Aktionszeile und das Menü der Nachrichten. Er sieht Themen und Nachrichten, die zur Überprüfung geschlossen sind, und Themen mit einem Veröffentlichungsdatum in der Zukunft. Er gibt sie frei und antwortet in einem Thema, das nur zum Lesen offen ist. Dasselbe Recht gilt auch außerhalb der Seiten des Forums. Die Suche der Website findet für ihn vollständig geschlossene Themen, und der Block der neuesten Themen zeigt ihm die verborgenen. Ein solches Thema bewerten und zu den Favoriten hinzufügen kann er ebenfalls. Ein Administrator mit vollem Zugriff und ein Administrator mit dem Recht auf den Bereich „Forum“ moderieren alle Foren.

---

## 6. Die Seite eines Themas

* **Menü des Autors einer Nachricht.** Der Menüpunkt „Mit Zitat dieser Nachricht antworten“ öffnet das Antwortformular mit einem Zitat. Der Menüpunkt „Dem Autor antworten“ setzt den Namen des Autors in das Formular für die Schnellantwort ein und ist sichtbar, wenn dieses eingeschaltet ist. Die übrigen Menüpunkte legt das Fenster „Benutzer-Schaltflächen“ fest.
* **Formular für die Schnellantwort.** Steht unter den Nachrichten bei denen, die im Thema antworten können. Ein Gast gibt darin „Ihr Name“ an.
* **Bewertung.** Ein Thema wird an seiner ersten Nachricht bewertet.
* **IP des Autors.** Nur der Moderator sieht sie an der Nachricht.
* **Ablehnungen des Formulars.** „Das Feld mit dem Titel/Namen ist leer!“, „Das Feld mit dem Text ist leer!“, „Sie haben ein zu langes Wort eingegeben!“ und „Sie haben Ihren Namen nicht eingegeben!“ Bei einem neuen Thema oder einer Antwort vor Ablauf der Pause antwortet das Formular „Zwischen zwei Beiträgen müssen mindestens … Sekunden vergehen.“ Das Formular bleibt mit dem eingegebenen Text offen.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert. In den Feldern „Anzahl von Themen auf der Seite“ und „Mindestanzahl von Nachrichten in einem beliebten Thema“ ist das 10. Im Feld „Maximal zulässige Anzahl der Zeichen in einem Wort“ ist das 0. Im Feld „Mindestabstand zwischen Beiträgen, in Sekunden“ ist das 30. Ein leeres Feld des eigenen Seitenwechslers oder eine Null darin übernimmt die allgemeine Zahl aus den „Einstellungen“.

| Feld | Von | Bis |
| --- | --- | --- |
| Anzahl von Themen auf der Seite | 1 | 1000 |
| Mindestanzahl von Nachrichten in einem beliebten Thema | 1 | 100000 |
| Maximal zulässige Anzahl der Zeichen in einem Wort | 0 | 1000 |
| Mindestabstand zwischen Beiträgen, in Sekunden | 0 | 86400 |
| Einträge pro Seite der Website | 1 | 100 |
| Seitennummern im Seitenwechsler der Website | 1 | 20 |
