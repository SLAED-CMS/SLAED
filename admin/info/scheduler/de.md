# Scheduler

Der Bereich **„Scheduler“** führt die Hintergrundjobs der Website nach Zeitplan aus. Das sind die Zustellung der E-Mails, Newsletter, die geplante Veröffentlichung von Beiträgen, die Prüfung externer Quellen, die Sitemap, Sicherungen, die Prüfung der Dateien und die Bereinigung des Caches. Sie können auch eigene Jobs hinzufügen — der Scheduler ruft dann die angegebene Adresse nach Zeitplan auf.

> [!TIP]
> Der Scheduler arbeitet auf zwei Arten: mit dem echten Cron des Servers und als Pseudo-Cron, bei dem Besuche auf der Website die Jobs starten. Der echte Cron ist zuverlässiger; Pseudo-Cron wird gebraucht, wenn der Hoster keinen Cron bietet. Ausführlich in Abschnitt 4.

---

## 1. Home (Liste der Jobs)

Eine Tabelle aller Jobs, sortiert nach Priorität.

* **Titel** — der Name des Jobs. Das Symbol `(i)` davor öffnet einen Tooltip. Darin stehen der Schlüssel des Jobs, der Typ, der Zustand, der Zeitplan, der letzte Lauf, der letzte erfolgreiche Lauf und der nächste Lauf. Danach folgen der Auslöser (`cron`, `pseudo` oder `manual`), die Dauer in Sekunden, die Zahl der Fehler in Folge und die Meldung des letzten Laufs.
* **Start** — wann der Job laut Zeitplan startbereit wird.
* **Priorität** — in welcher Reihenfolge Jobs laufen, die gleichzeitig startbereit sind: je kleiner die Zahl, desto früher.
* **Ausführung** — im Tabellenkopf ein Uhrsymbol mit Pfeil, in der Zeile das Symbol des Ergebnisses des letzten Laufs, das Wort steht im Tooltip:
  * Grauer durchgestrichener Kreis, `Wartet` — der Job ist noch nicht gelaufen oder wartet auf seine Zeit.
  * Grünes Häkchen, `Ja` — der letzte Lauf endete erfolgreich.
  * Rotes Kreuz, `Nein` — der letzte Lauf endete mit einem Fehler. Der Text des Fehlers steht im Tooltip.
  * Uhr, `Läuft` — der Job arbeitet gerade. Solange er nicht fertig ist, startet er kein zweites Mal.
  * Rotes Kreuz, `Abgestürzt` — der Prozess endete, ohne den Job ordnungsgemäß freizugeben (Neustart von PHP-FPM, Verbindungsabbruch, fataler Fehler). Der Job **bleibt nicht für immer gesperrt**, denn die Sperre verschwindet zusammen mit dem Prozess. Der nächste Lauf bringt den Zustand von selbst in Ordnung. Die Schaltfläche **Entsperren** tut das sofort und lehnt ab, wenn der Job tatsächlich läuft.
  * Grauer durchgestrichener Kreis, `Deaktiviert` — der Handler des Jobs hat die Arbeit verweigert, weil die nötige Funktion ausgeschaltet ist. So antworten die Datenbanksicherung, wenn sie im Formular ihres Jobs ausgeschaltet ist, und die Dateiprüfung, solange in ihrem Formular das Feld „Statistik der Dateiänderungen führen?“ ausgeschaltet ist. Ebenso antworten die Update-Prüfung bei ausgeschalteter täglicher Prüfung und der Job eines Moduls, solange das Modul ausgeschaltet ist.
* **Status** — ein Symbol im Tabellenkopf und in der Zeile: grünes Häkchen — der Job ist eingeschaltet, grauer durchgestrichener Kreis — ausgeschaltet.
* **Optionen** — die Schaltfläche mit drei Punkten öffnet die Aktionen:
  * **Bearbeiten** — das Formular des Jobs (Abschnitt 3).
  * **Starten** — den Job sofort ausführen, ohne auf den Zeitplan zu warten. Den Menüpunkt gibt es nur, wenn für den Job der manuelle Start erlaubt ist. Auch ein ausgeschalteter Job wird gestartet. Bei Erfolg antwortet das Admin-Panel „Die Änderungen wurden erfolgreich gespeichert.“, sonst zeigt es die Meldung des Jobs. Die Meldungen der Jobs sind auf Englisch. Die häufigsten:

    | Meldung | Bedeutung |
    |---|---|
    | `Scheduler is disabled` | Der Scheduler ist mit dem Parameter `active` ausgeschaltet (Abschnitt 4) |
    | `Job is already running` | Der Job läuft bereits, warten Sie, bis er fertig ist |
    | `Database backup is disabled in the form of this job` | Im Formular des Jobs ist „Automatisches Kopieren der Datenbank aktivieren?“ ausgeschaltet |
    | `File scan is disabled in the form of this job` | Im Formular des Jobs ist „Statistik der Dateiänderungen führen?“ ausgeschaltet |
    | `The daily update check is switched off` | Im Bereich „Updates“ ist die tägliche Prüfung ausgeschaltet |
  * **Entsperren** — einen Job im Zustand `Abgestürzt` in Ordnung bringen. Das Admin-Panel antwortet „Sperre des Schedulers aufgehoben.“ Arbeitet der Job gerade, antwortet es „Läuft“ und ändert nichts. Die Antwort „Fehler: …/storage/logs/scheduler“ bedeutet, dass die Website den Zustand des Jobs nicht schreiben konnte. Geben Sie PHP das Schreibrecht für diesen Ordner und wiederholen Sie den Vorgang.
  * **Löschen** — nur bei benutzerdefinierten Jobs. Systemjobs lassen sich nicht löschen.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende der Zeile oder die Taste X auf der Zeile unter dem Cursor (der Cursor wird mit J und K bewegt) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unten in der Tabelle stehen „Ausgewählt: N“, die Auswahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin lässt sie sich mit der Schaltfläche „Rückgängig“ in der Benachrichtigung abbrechen. Ein Kontrollkästchen haben nur benutzerdefinierte Jobs. Es gibt nur eine Aktion — **Löschen**.

> [!WARNING]
> Über der Tabelle können orangefarbene Warnungen stehen: Die automatische Sicherung der Datenbank oder die Journalführung der Dateiprüfung ist ausgeschaltet. Solange sie ausgeschaltet sind, arbeiten die Jobs `dbbackup` und `filescan` nicht. Der Link in der Warnung führt in das Formular dieses Jobs, wo der Parameter eingeschaltet wird (Abschnitt 3).

> [!NOTE]
> Die Lampe der Startseite des Admin-Panels zeigt das Signal „Scheduler“ gelb, wenn sich ein eingeschalteter Job um mehr als eine Stunde verspätet. Daneben steht „verspätet: N“ — die Zahl solcher Jobs.

---

## 2. Systemjobs

Systemjobs sind in das System eingebaut und standardmäßig eingeschaltet. Ihren Schlüssel kann man nicht ändern — über ihn findet das System den Handler. Ein Systemjob lässt sich nicht löschen, aber man kann ihn ausschalten und seinen Titel, den Zeitplan, die Priorität, die maximale Ausführungszeit und die Erlaubnis des manuellen Starts ändern.

| Job | Schlüssel | Zeitplan | Priorität |
|---|---|---|---|
| Newsletter | `newsletter` | alle 5 Minuten | 1 |
| File scan | `filescan` | 03:00 | 2 |
| Sitemap | `sitemap` | 03:15 | 3 |
| Database backup | `dbbackup` | 03:30 | 4 |
| Cache cleanup | `cachegc` | 03:45 | 5 |
| Node publication | `nodepublish` | jede Minute | 6 |
| Node sync | `nodesync` | alle 5 Minuten | 7 |
| Mail delivery | `maildrain` | alle 5 Minuten | 8 |
| Server monitor sample | `monitor` | jede Minute | 9 |
| Self-check | `selfcheck` | jede Stunde, zur Minute 20 | 10 |
| Update check | `updatecheck` | einmal am Tag, zu einer für jede Website eigenen Zeit | 11 |

* **Newsletter** — steuert die Newsletter: wandelt die Zielgruppe in Portionen in E-Mails um, überwacht die Probepartie und den Anteil der Fehlschläge. Die E-Mails selbst stellt `maildrain` zu.
* **File scan** — Kontrolle der Integrität und Sicherheit der Dateien. Der Job arbeitet nur, wenn in seinem Formular die Journalführung eingeschaltet ist. Dort stehen auch die Liste der Ausnahmen und die E-Mail über Änderungen (Abschnitt 3). Die Ordner `storage` und `node_modules` überspringt die Prüfung immer.
* **Sitemap** — erstellt die Sitemap `public/sitemap.xml`. Gibt es mehr als 50000 Adressen, entstehen die Dateien `sitemap-N.xml` und `sitemap.xml` als ihr Index. Der Job arbeitet nur, wenn im Bereich *„Sitemap“* die automatische Erstellung und Aktualisierung der Sitemap-Datei eingeschaltet ist (im Lieferumfang eingeschaltet). Die Sitemap wird nicht öfter erstellt, als es der dort in Stunden festgelegte Abstand zwischen den Aktualisierungen erlaubt. Ein übersprungener Lauf lässt in der Liste `Wartet` stehen. Ein manueller Start aus dem Admin-Panel erstellt die Sitemap immer. Ist für die Sitemap weder ein Modul noch ein Inhaltstyp gewählt, antwortet der Job `Deaktiviert` und lässt die fertige Sitemap unberührt. In die Sitemap kommt nur, was für Gäste offen ist. Geschlossene Foren und Themen des Forums sowie Node-Beiträge, die für Gäste gesperrt sind, nimmt sie nicht auf. Nach jeder erstellten Sitemap schreibt der Job in `public/robots.txt` die Zeile `Sitemap:` mit der vollständigen Adresse der Sitemap.
* **Database backup** — Sicherung der Datenbank. Der Job arbeitet nur, wenn in seinem Formular das automatische Kopieren eingeschaltet ist (Abschnitt 3). Details, Einstellungen und Wiederherstellung stehen in Abschnitt 6.
* **Cache cleanup** — löscht aus `storage/cache` geparste Inhalte und kompilierte Vorlagen, aber nur Dateien, die länger als einen Tag nicht neu geschrieben wurden. Frische Einträge bleiben. Nebenbei löscht der Job Einträge über Anmeldungen, die älter als 90 Tage sind. Bei ausgeschalteter Bereinigung wächst der Ordner unbegrenzt. Die Schaltfläche „Leeren“ des Fensters „Cache“ im Bereich *„Einstellungen“ → „Optimierung“* ist ein anderer Vorgang. Sie löscht alles, unabhängig vom Alter.
* **Node publication** — schließt geplante Veröffentlichungen von Node ab: Ist das Veröffentlichungsdatum eines Beitrags erreicht, vergibt der Job dem Autor die Punkte für die Veröffentlichung. Für Besucher wird der Beitrag zum Datum von selbst sichtbar, auch ohne diesen Job; der Job ist nur für die Vergabe zuständig, und bei einer Wiederholung werden die Punkte nicht doppelt vergeben. In einem Lauf bearbeitet er nicht mehr Veröffentlichungen, als im Feld **Einträge pro Lauf** angegeben ist (standardmäßig 50, höchstens 500); die übrigen warten auf den nächsten Lauf.
* **Node sync** — prüft die externen Quellen von Node, deren Prüftermin gekommen ist. In einem Lauf fragt er höchstens so viele Quellen ab, wie **Einträge pro Lauf** angibt (standardmäßig 10, höchstens 50).
* **Mail delivery** — arbeitet die gemeinsame Mail-Warteschlange ab und übergibt die E-Mails an den Transport. Die Website **sendet keine E-Mails während einer Anfrage**. Jede E-Mail kommt zuerst in die Warteschlange, ob Registrierung, Wiederherstellung des Passworts, Benachrichtigung oder Newsletter. Im selben Lauf liest der Job das Bounce-Postfach, wenn in den Mail-Einstellungen sein POP3-Server angegeben ist.
* **Self-check** — prüft, dass aus dem Netz nur der Ordner `public/` erreichbar ist. Im Stammverzeichnis des Projekts und in den Ordnern `storage/`, `config/`, `uploads/` und `admin/info/` liegt die Kontrolldatei `check.txt` mit zufälligem Inhalt. Der Job ruft jede über die Adresse der Website ab und vergleicht die Antwort mit der Datei. Der Antwortcode spielt keine Rolle — es zählt nur der Inhalt. Das Ergebnis für jeden Ort ist „geschlossen“, „offen“ oder „unbekannt“, wenn die Website nicht geantwortet hat. Bei „offen“ oder „unbekannt“ endet der Job mit einem Fehler, und die Startseite des Admin-Panels und der Bereich *„Sicherheit“* zeigen eine Warnung mit den Adressen. Ist das letzte Ergebnis älter als einen Tag — zum Beispiel, weil der Scheduler stehen geblieben ist —, gilt es als nicht vorhanden, und das Admin-Panel warnt, dass kein frisches Ergebnis vorliegt. Eine verschwundene Kontrolldatei legt der Job neu an.
* **Update check** — fragt einmal am Tag bei slaed.net nach einer neuen Version; was genau gesendet wird und wie man die Prüfung ausschaltet, steht in der Hilfe des Bereichs *„Updates“*. Die Minute des Tages ergibt sich aus der Installations-ID, deshalb hat jede Website ihre eigene, und die Websites eines Hosters kommen nicht alle zugleich zum Update-Master. Der Installer trägt sie selbst in den Zeitplan ein. Eine Website, die auf eine andere Adresse kopiert wird, erhält eine neue Installations-ID und eine neue Minute. Ist die tägliche Prüfung in den Einstellungen des Bereichs ausgeschaltet, antwortet der Job „Deaktiviert“, und die Schaltfläche **Nach Updates suchen** auf der Seite des Bereichs funktioniert weiterhin.
* **Server monitor sample** — erfasst einmal pro Minute die Kennzahlen des Servers, damit der Verlauf auch ohne geöffnetes Admin-Panel weiterläuft. Das ist dieselbe Momentaufnahme, die das Cockpit der Startseite des Admin-Panels, „Monitoring“ und das Modul „Präsentation“ lesen. Hat die Polling-Anfrage des Admin-Panels die Kennzahlen vor Ablauf des Intervalls „Live-Blöcke des Panels“ erfasst, übernimmt der Job deren Momentaufnahme. Liegt die Momentaufnahme mehr als eine Minute hinter diesem Intervall zurück, endet der Job mit einem Fehler, weil die Kennzahlen nicht aktualisiert werden. Solange es keine Momentaufnahmen gibt, zeigt „Präsentation“ nur, was der öffentlichen Seite zugänglich ist — ohne die Zahl der Kerne und die Betriebszeit des Servers.

Ein Modul kann der Liste eigene Systemjobs hinzufügen. Solange das Modul ausgeschaltet ist, antwortet ein solcher Job `Deaktiviert`.

> [!IMPORTANT]
> Ist `maildrain` ausgeschaltet oder startet nicht, **stoppt die gesamte ausgehende Mail der Website** und sammelt sich in der Warteschlange. Den Zustand der Warteschlange zeigt der Bereich *„Mail“ → Reiter „Warteschlange“*; Transport, Geschwindigkeit und Wiederholungen werden dort auf dem Reiter *„Transport“* eingestellt.

> [!IMPORTANT]
> Solange der installierte Code neuer ist als die letzte Markierung der Datenbankschritte, ist die Website geschlossen und **der Scheduler schweigt**. Pseudo-Cron und der Aufruf durch Cron erhalten die Antwort 503, kein Job startet. Der Scheduler erwacht von selbst, sobald im Minimalmodus des Admin-Panels die Datenbankschritte ausgeführt sind — ausführlich in der Hilfe des Bereichs *„Updates“*.

> [!IMPORTANT]
> Ebenso **schweigt der Scheduler während der gesamten Installation eines Updates** aus dem Admin-Panel und während jedes Rollbacks — solange die Datei `storage/update/client/apply.lock` existiert. Pseudo-Cron und Cron erhalten 503, das Admin-Panel selbst ist in dieser Zeit ebenfalls geschlossen, und ein Lauf, der an den Einstiegspunkten vorbei gestartet wird, bricht von selbst ab. Sobald die Installation oder das Rollback beendet ist und die Datei entfernt wird, arbeitet der Scheduler wie gewohnt.

> [!NOTE]
> Die schweren nächtlichen Jobs sind absichtlich zeitlich verteilt, damit sie nacheinander laufen und nicht gleichzeitig.

---

## 3. Hinzufügen und Bearbeiten

Der Reiter **„Hinzufügen“** legt einen benutzerdefinierten Job an; der Menüpunkt **Bearbeiten** öffnet dasselbe Formular für einen vorhandenen Job.

* **Job-Schlüssel** — ein eindeutiger Name aus lateinischen Kleinbuchstaben, zum Beispiel `mycustomtask`, bis 32 Zeichen. Bei einem vorhandenen Job ist das Feld gesperrt.
* **Titel** — der Name des Jobs in der Tabelle, bis 100 Zeichen.
* **Typ** — `Benutzerdefiniert` oder `System`; wird angezeigt, aber nicht gewählt. Ein neuer Job ist immer benutzerdefiniert.
* **Ziel-URL** — *nur bei benutzerdefinierten Jobs.* Eine Adresse bis 255 Zeichen, die der Scheduler mit der Methode GET abfragt und dabei bis zu 15 Sekunden auf die Antwort wartet. Eine relative Adresse wird ab der Startadresse der Website gerechnet. Eine Antwort mit dem Code 400 oder höher gilt ebenso wie eine fehlende Antwort als Fehler. Die Anfrage geht mit dem User-Agent `SLAED/<version> (Scheduler)`, und eine SLAED-Website zählt sie nicht mit.
* **System** — *nur bei Systemjobs.* Der Handler im System; ändern lässt er sich nicht.
* **Zeitplan** — Cron-Format: `Minute Stunde Tag Monat Wochentag`.
  * `0 2 * * *` — jeden Tag um 02:00;
  * `*/5 * * * *` — alle 5 Minuten;
  * `0 3 * * 1` — montags um 03:00.

  Im Feld sind eine Zahl, `*`, eine Liste mit Kommas (`1,15`), eine Spanne (`1-5`) und ein Schritt (`*/5`) zulässig. Namen von Monaten und Wochentagen werden nicht angenommen. Der Wochentag wird als Zahl von 0 bis 7 geschrieben, der Sonntag ist sowohl 0 als auch 7. Sind sowohl der Tag des Monats als auch der Wochentag angegeben, startet der Job an jedem der beiden. Im Formular eines neuen Jobs steht `*/5 * * * *`.
* **Einträge pro Lauf** — *nur bei `nodepublish` und `nodesync`.* Wie viele Einträge der Job in einem Lauf bearbeitet; einen Wert außerhalb der zulässigen Spanne speichert das Formular nicht.
* **Automatisches Kopieren der Datenbank aktivieren?** und **Höchstalter der Sicherung, in Tagen** — *nur bei `dbbackup`.* Das erste Feld erlaubt dem Job zu arbeiten. Das zweite legt fest, ab welchem Alter die letzte Sicherung das gelbe Signal „Sicherung“ in der Lampe der Startseite des Admin-Panels auslöst (standardmäßig 7). Das Signal ist auch bei ausgeschaltetem Kopieren gelb, rot ist es, wenn es keine einzige Sicherung gibt. Solange der eingeschaltete Job noch nie gelaufen ist, meldet das Signal statt Rot „wartet auf den ersten Lauf“.
* **Statistik der Dateiänderungen führen?**, **Ausnahmeliste für Dateistruktur-Prüfung** und **Über Dateiänderungen per E-Mail benachrichtigen?** — *nur bei `filescan`.* Das erste Feld erlaubt dem Job zu arbeiten. In der Liste steht ein relativer Pfad pro Zeile. Geben Sie Ordner an (zum Beispiel `.git/` oder `vendor/`), damit die Prüfung keine Zeit mit Zehntausenden Dateien von Abhängigkeiten verliert. An jeden Pfad hängt das Formular selbst `/` an, und eine Zeile mit `..` verwirft es. Diese Werte werden in `config/security.php` gespeichert.
* **Priorität** — die Reihenfolge unter Jobs, die gleichzeitig startbereit sind. Je kleiner die Zahl, desto früher. Jeder Job hat seine **eigene** Priorität, deshalb speichert das Formular einen Job mit einer bereits vergebenen Nummer nicht. Im Formular eines neuen Jobs steht 100.
* **Max. Ausführungszeit, Sek.** — für die meisten Jobs ist das ein Richtwert und keine Grenze: Der Scheduler bricht einen laufenden Job nicht ab, weil PHP einen fremden Prozess nicht anhalten kann. Ein Job, der den Richtwert überschreitet, läuft weiter und lässt sich nicht erneut starten; im Tooltip am Namen steht währenddessen die Dauer seit dem Start. Für die beiden Mail-Jobs wirkt der Wert:
  * bei `maildrain` ist es das Reservierungsfenster. Eine E-Mail, die ein Lauf reserviert hat, der in dieser Zeit nicht fertig wurde, kommt für den nächsten Lauf zurück in die Warteschlange. Beim Start über die Kommandozeile ist es außerdem die Zeitgrenze eines Laufs.
  * bei `newsletter`, über die Kommandozeile gestartet, ist es die Zeitgrenze eines Laufs.

  Für einen neuen Job wird das Feld mit dem Wert `lock_timeout` aus `config/scheduler.php` gefüllt.
* **Aktivieren?** — einen Job ausschalten, ohne ihn zu löschen.
* **Manuellen Start erlauben** — ob im Menü der Menüpunkt **Starten** angezeigt wird.

Die übrigen Einstellungen innerhalb eines Jobs zeigt das Formular nicht. Zum Beispiel wird nur in der Datei festgelegt, welche Tabellen gesichert werden und wie viele Sicherungen erhalten bleiben (Abschnitt 6).

Ein Formular, das den Job nicht speichern kann, bleibt mit allen Eingaben offen und nennt oben den Grund:

| Meldung | Was zu korrigieren ist |
|---|---|
| **„Der Job-Schlüssel besteht nur aus lateinischen Kleinbuchstaben.“** | im Schlüssel steht eine Ziffer, ein Großbuchstabe, ein Leerzeichen oder ein anderes Zeichen |
| **„Einen Job mit dem Schlüssel … gibt es bereits“** | auf dem Reiter „Hinzufügen“ wurde der Schlüssel eines vorhandenen Jobs eingegeben; ändern lässt er sich nur über **Bearbeiten** in der Liste |
| **„Das Feld mit dem Titel/Namen ist leer!“** | leerer Titel |
| **„Die Ziel-URL des Jobs ist leer oder keine Adresse.“** | ein benutzerdefinierter Job hat keine Adresse, sie enthält ein Leerzeichen, oder einer absoluten Adresse fehlt der Host; eine relative Adresse beginnt mit `/` |
| **„Der Zeitplan ist nicht im Cron-Format…“** | im Zeitplan stehen nicht fünf Felder, oder ein Wert liegt außerhalb der Spanne |
| **„Einträge pro Lauf: von 1 bis …“** | das Limit von `nodepublish` oder `nodesync` liegt außerhalb der Spanne |
| **„Die Priorität … hat bereits der Job …“** | die Nummer der Priorität gehört einem anderen Job |

Nach dem Speichern öffnet das Admin-Panel wieder das Formular dieses Jobs und antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Konnte die Einstellungsdatei nicht geschrieben werden, antwortet es „Fehler beim Schreiben der Datei!“ Prüfen Sie dann die Rechte für `config/scheduler.php` und bei den Jobs `dbbackup` und `filescan` auch für `config/security.php`. Die Antwort „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ bedeutet, dass das vorige Schreiben der Einstellungen abgebrochen ist. Solange die Konfiguration nicht wiederhergestellt ist, speichert das Formular nicht.

Ein gelöschter benutzerdefinierter Job verschwindet zusammen mit der Datei seines Zustands in `storage/logs/scheduler/`: Ein Job, der später unter demselben Schlüssel hinzugefügt wird, beginnt ohne fremden Verlauf der Läufe.

---

## 4. Wie der Scheduler gestartet wird

**In einem Aufruf führt der Scheduler alle Jobs aus, deren Zeit gekommen ist**, einen nach dem anderen, in der Reihenfolge der Priorität und jeden höchstens einmal. Ein neuer Job beginnt nicht, wenn der Aufruf sein Zeitbudget bereits verbraucht hat. Das Budget beträgt 60 % von `max_execution_time` in PHP, aber mindestens 10 Sekunden. Ohne Begrenzung beträgt es 120 Sekunden. Die verbleibenden Jobs führt der nächste Aufruf aus. Ein Job, den in diesem Moment ein anderer Prozess ausführt, wird übersprungen, und der Aufruf geht in der Liste weiter.

Ein manueller Start aus dem Admin-Panel und ein Aufruf mit dem Parameter `job` führen nur den einen angegebenen Job aus.

### Echter Cron

Der Empfangspunkt ist `index.php?go=3&op=scheduler`. Er nimmt **nur POST** an, und der Schlüssel wird im Body der Anfrage übergeben: Ein Schlüssel in der Adresse käme in den Verlauf des Browsers, in die Serverprotokolle und in den Header `Referer`.

So richten Sie den Aufruf ein:

1. Öffnen Sie die Datei `config/scheduler.php` per FTP oder im Dateimanager des Hosters. Tragen Sie in den Parameter `token` eine lange zufällige Zeichenfolge aus lateinischen Buchstaben und Ziffern ein. Das ist ein Schlüssel, zeigen Sie ihn niemandem.
2. Löschen Sie die Datei `config/local.php` oder speichern Sie beliebige Einstellungen im Admin-Panel. Sonst arbeitet die Website mit den alten Werten, und Cron erhält die Antwort `denied`.
3. Fügen Sie den Aufruf zum Cron des Hosters hinzu. Der Befehl:

```bash
curl -sS -X POST https://example.com/index.php?go=3\&op=scheduler \
     -d "trigger=cron" \
     -d "token=IHR_SCHLUESSEL"
```

Die Zeile für crontab, jede Minute:

```
* * * * * curl -sS -X POST "https://example.com/index.php?go=3&op=scheduler" -d "trigger=cron" -d "token=IHR_SCHLUESSEL" >/dev/null 2>&1
```

Der Parameter `trigger` nimmt zwei Werte an: `cron` (ein externer Aufruf mit statischem Schlüssel) und `pseudo` (ein Aufruf von einer Seite der Website mit dem Schlüssel der Sitzung). Jeder andere Wert, ein fehlender oder leerer Schlüssel und eine Anfrage mit der Methode GET werden abgelehnt, bevor irgendeine Arbeit beginnt. Der Parameter `job=job_schluessel` führt nur diesen Job aus, und nur, wenn seine Zeit gekommen ist.

Der Empfangspunkt antwortet im JSON-Format. Das Feld `status` sagt, wie der Aufruf geendet hat:

| `status` | Was passiert ist |
|---|---|
| `denied` | die Anfrage wurde abgelehnt, weil sie kein POST ist, `trigger` unbekannt ist oder der Schlüssel leer oder falsch ist |
| `disabled` | der Scheduler ist mit dem Parameter `active` ausgeschaltet |
| `idle` | es gibt keine startbereiten Jobs |
| `done` | die Jobs wurden ausgeführt, das Feld `jobs` führt jeden mit seinem Ergebnis auf |

Ein Aufruf mit dem Parameter `job` antwortet mit dem Ergebnis eines Jobs: `success`, `failed`, `disabled`, `idle` oder `locked`, wenn diesen Job bereits ein anderer Prozess ausführt. Solange ein Update installiert wird, startet der Job nicht, und sein Ergebnis ist `paused`.

Ein Aufruf von Cron erscheint weder in der Statistik noch in „Beobachtung“, weil der Empfangspunkt antwortet, bevor die Website den Besuch zählt. Seine Arbeit zeigt der Tooltip des Jobs, in dem der letzte Lauf und der Auslöser `cron` stehen.

> [!IMPORTANT]
> Ein Aufruf per Link (GET) mit dem Schlüssel in der Adresse funktioniert nicht: Der Schlüssel muss mit der Methode POST kommen. In crontab muss die Zeile genau in der angegebenen Form stehen.

### Pseudo-Cron

Ist Pseudo-Cron eingeschaltet, sendet eine öffentliche Seite der Website nach dem Laden aus dem Browser des Besuchers eine POST-Anfrage im Hintergrund an denselben Empfangspunkt, mit dem Schlüssel der Sitzung. Eine solche Anfrage geht höchstens einmal in `trigger_cooldown` Sekunden ab und nur dann, wenn ein startbereiter Job vorhanden ist. Die Seiten des Admin-Panels starten Pseudo-Cron nicht.

Pseudo-Cron schaltet sich selbst ab, solange der echte Cron arbeitet. Hat ein Aufruf mit `trigger=cron` vor höchstens `cron_timeout` Sekunden einen Job ausgeführt, senden die Seiten nichts. Kommt Cron nicht mehr, starten Besuche die Jobs nach `cron_timeout` Sekunden wieder. Ein manueller Start aus dem Admin-Panel und ein Start durch einen Besuch beeinflussen diese Zählung nicht.

> [!NOTE]
> Pseudo-Cron hängt von den Besuchern ab: keine Besuche — keine Läufe, und die nächtlichen Jobs laufen beim ersten Besuch nach ihrer Zeit.

### Allgemeine Parameter

Sie werden in der Datei `config/scheduler.php` festgelegt, auf der obersten Ebene der Sektion `scheduler`:

| Parameter | Standard | Bedeutung |
|---|---|---|
| `active` | `1` | `0` schaltet den Scheduler ganz aus: Weder Cron noch Pseudo-Cron noch ein manueller Start führen etwas aus |
| `pseudo` | `1` | `1` erlaubt Pseudo-Cron, `0` — Start nur durch Cron und manuell |
| `token` | leer | der Schlüssel für den Aufruf durch Cron; solange er leer ist, werden Aufrufe mit `trigger=cron` abgelehnt |
| `cron_timeout` | `600` | wie viele Sekunden nach dem letzten Aufruf durch Cron Pseudo-Cron schweigt; mindestens 60 |
| `trigger_cooldown` | `60` | höchstens einmal in so vielen Sekunden starten die Seiten der Website Pseudo-Cron; mindestens 15 |
| `lock_timeout` | `1800` | der Wert des Feldes **Max. Ausführungszeit** für einen neuen Job |

Die Website liest diese Einstellungen aus der zusammengeführten Datei `config/local.php`. Löschen Sie nach einer manuellen Änderung von `config/scheduler.php` die Datei `config/local.php` oder speichern Sie beliebige Einstellungen im Admin-Panel, sonst arbeitet der Scheduler mit den alten Werten.

---

## 5. Anforderung an den Server für Sicherungen

Die Dumps der Datenbank liegen in `storage/backup`. Das Verzeichnis liegt auf der Ebene des Projekts, außerhalb des Document-Root `public/`, deshalb liefert der Webserver es bei keiner seiner Einstellungen aus.

> [!WARNING]
> Der Document-Root des Servers muss auf `public/` zeigen. Lässt der Hoster keine Änderung zu und dient das ganze Projekt als Document-Root, leitet die `.htaccess` auf der Ebene des Projekts die Anfragen nach `public/` weiter. Das funktioniert nur auf Apache und LiteSpeed mit `mod_rewrite`. Ohne das Modul verweigert dieselbe Datei alles.

---

## 6. Sicherung der Datenbank

Der Job `dbbackup` exportiert **ausgewählte Tabellen** der Datenbank in eine geprüfte Datei. Die Formulierung ist Absicht: Das ist keine Kopie der ganzen Datenbank. Views, Trigger, Events und gespeicherte Prozeduren werden nicht gesichert, deshalb wird genau der angegebene Satz von Tabellen wiederhergestellt und nichts darüber hinaus.

### Was in einem Lauf geschieht

1. Geprüft werden die Einstellungen, die Verfügbarkeit des Packprogramms, das Verzeichnis `storage/backup` und die Rechte des Datenbankbenutzers. Alles, was scheitern kann, wird **vor** dem ersten Byte der Ausgabe geprüft.
2. Die Daten werden in einer konsistenten Transaktion gelesen, deshalb gibt der Dump die Datenbank zu einem einzigen Zeitpunkt wieder und nicht „im Laufe des Lesens“.
3. Die Datei wird in ein temporäres Unterverzeichnis geschrieben und auf den Datenträger übertragen, ihre Prüfsumme wird berechnet.
4. Das Archiv wird wieder entpackt und mit der ursprünglichen Summe verglichen — geprüft wird also nicht „Archiv erstellt“, sondern „das Archiv entpackt sich zu genau demselben Inhalt“.
5. Die fertige Datei wird so in `storage/backup` veröffentlicht, dass eine vorhandene Datei **niemals** ersetzt wird.
6. Die Aufbewahrungsfrist wird angewendet, das temporäre Unterverzeichnis wird gelöscht.

Schlägt etwas vor der Veröffentlichung fehl, entsteht überhaupt keine Datei, und der Job meldet einen Fehler. Schlägt etwas nach der Veröffentlichung fehl (zum Beispiel ließ sich ein altes Archiv nicht löschen), bleibt die fertige Sicherung an ihrem Platz, und der Grund steht in der Meldung des Jobs. Eine geprüfte Sicherung wird nicht wegen eines misslungenen Aufräumens verworfen.

### Dateiname

```
<datenbank>_<JJJJ-MM-TT_HH-MM-SS>_<8 Zeichen>.sql.zip
```

Die zufälligen 8 Zeichen schützen vor dem Erraten des Namens, sind aber keine Garantie: Die Garantie gibt die Art der Veröffentlichung selbst. Die Endung `.sql` ist immer vorhanden, `.zip`, `.gz` oder `.bz2` kommt darüber hinzu, wenn die Komprimierung eingeschaltet ist.

### Einstellungen des Jobs

Die Parameter der Sicherung werden nur in der Datei `config/scheduler.php` festgelegt, in der Sektion `jobs → dbbackup → settings`. Wie bei den allgemeinen Parametern löschen Sie nach einer manuellen Änderung `config/local.php` oder speichern Sie beliebige Einstellungen im Admin-Panel.

| Parameter | Standard | Bedeutung |
|---|---|---|
| `include` | `*` | welche Tabellen aufgenommen werden; Muster durch Kommas getrennt, `*` — eine beliebige Zeichenfolge, `?` — ein Zeichen |
| `exclude` | `ipb_*` | welche ausgeschlossen werden; der Ausschluss ist immer stärker als die Aufnahme |
| `schemaonly` | `MRG_MyISAM,MERGE,HEAP,MEMORY` | Speicher-Engines, bei denen nur die Struktur gesichert wird, ohne Zeilen |
| `compress` | `auto` | `auto`, `zip`, `gz`, `bz2` oder `none`. Der Wert `auto` nimmt das Erste, was auf dem Server vorhanden ist, in der Reihenfolge `zip`, `gz`, `bz2`. Ohne sie bleibt die Datei unkomprimiert |
| `keep` | `0` | wie viele der letzten Sicherungen aufbewahrt werden; `0` — alle aufbewahren |
| `allow_incomplete` | `0` | ob eine unvollständige Sicherung erlaubt ist (siehe unten) |

> [!IMPORTANT]
> Standardmäßig ist `keep = 0`, das heißt, Sicherungen werden **niemals gelöscht**, und das Verzeichnis wächst jede Nacht. Setzen Sie zum Beispiel `7`, damit nur die sieben letzten bleiben. Die Aufbewahrungsfrist zählt alle Sicherungen im Verzeichnis, unabhängig davon, nach welchem Schema die Datei benannt ist.

Die Muster werden mit dem vollständigen Namen der Tabelle verglichen. Im Muster sind lateinische Buchstaben, Ziffern und die Zeichen `_`, `$`, `-`, `*`, `?` zulässig. Das Zeichen `^` am Anfang eines Musters (`^ipb_*`) ist unzulässig und wird mit einer deutlichen Meldung abgelehnt — zum Ausschließen von Tabellen verwenden Sie `exclude`.

### Wann der Job die Arbeit absichtlich verweigert

Eine Sicherung, die stillschweigend einen Teil der Datenbank verloren hat, ist schlimmer als gar keine Sicherung, deshalb hält der Job an, statt „zu tun, was er kann“:

* Unter die Muster fällt eine View, auf einer ausgewählten Tabelle liegt ein Trigger, oder die Datenbank enthält ein Event, eine Prozedur oder eine Funktion — diese sichert der Job nicht. Eine solche Sicherung lässt sich mit dem Parameter `allow_incomplete = 1` erlauben. Dann endet der Durchlauf erfolgreich, aber das Ergebnis wird als unvollständig markiert, und die übersprungenen Objekte werden namentlich aufgeführt.
* Ein Fremdschlüssel verweist auf eine Tabelle außerhalb des ausgewählten Satzes — eine solche Sicherung lässt sich nicht zu einer funktionierenden Datenbank wiederherstellen.
* Eine Tabelle verwendet eine Speicher-Engine, für die keine konsistente Momentaufnahme möglich ist, also jede außer InnoDB, und diese Engine ist nicht in `schemaonly` angegeben.
* Unter die Muster `include` und `exclude` fällt keine einzige Tabelle.
* In den Einstellungen des Jobs steht ein unbekannter Parameter oder ein unzulässiger Wert.
* Das Verzeichnis `storage/backup` lässt sich nicht anlegen, ist nicht beschreibbar, oder sein Dateisystem unterstützt keine Hardlinks.
* Dem Datenbankbenutzer fehlen die Rechte, um das Fehlen von Objekten zu **beweisen** (siehe unten).
* Das Schema der Tabellen hat sich während des Exports geändert.
* Es wurde eine Komprimierung angefordert, die es auf dem Server nicht gibt.

### Rechte des Datenbankbenutzers

Eine leere Liste der Trigger bedeutet beim Server zweierlei: „es gibt keine Trigger“ und „dieser Benutzer sieht sie nicht“. An der Liste selbst lässt sich das nicht unterscheiden, deshalb prüft der Job zuerst die Rechte und verweigert die Arbeit, wenn er die Objekte nicht sehen könnte.

| Was sichtbar sein muss | Es genügt eines davon |
|---|---|
| Tabellen, Spalten, Indizes, Views | `SELECT` auf den ganzen Server oder auf die Datenbank |
| Trigger | `TRIGGER` auf den ganzen Server oder auf die Datenbank |
| Events | `EVENT` auf den ganzen Server oder auf die Datenbank |
| Prozeduren und Funktionen | `SELECT` auf den ganzen Server; oder `SHOW_ROUTINE` (MySQL 8.0.20+); oder `CREATE ROUTINE`, `ALTER ROUTINE` oder `EXECUTE` |

Beachten Sie: Ein `SELECT` auf die Datenbank allein ist für Trigger, Events und Prozeduren **nicht genug** — der Server gibt stillschweigend eine leere Liste zurück. Unterstützt werden MySQL 8.0 und neuer und MariaDB 10.4 und neuer; bei älteren Versionen meldet der Job das und rät nicht.

Wurden die Rechte über eine Rolle vergeben, muss sie in der Sitzung der Verbindung aktiv sein — die Rechte einer inaktiven Rolle zählen nicht.

### Wie man eine Sicherung wiederherstellt

Entpacken Sie das Archiv und spielen Sie die Datei mit einem gewöhnlichen Client ein:

```bash
unzip slaed_2026-08-03_13-41-10_a4312a12.sql.zip
mysql -u BENUTZER -p DATENBANKNAME < dump.sql
```

Stellen Sie am besten in eine **leere** Datenbank wieder her: Die Datei enthält `DROP TABLE` vor jeder Tabelle und überschreibt gleichnamige. Der Dump schaltet die Prüfung der Fremdschlüssel für die Dauer des Ladens selbst aus und setzt die Einstellungen der Sitzung danach zurück, deshalb spielt die Reihenfolge der Tabellen keine Rolle.

> [!TIP]
> Eine Sicherung gilt erst dann als brauchbar, wenn sie mindestens einmal wiederhergestellt wurde. Ein erfolgreicher Durchlauf des Jobs bestätigt die Integrität der Datei und die Übereinstimmung der Prüfsummen, prüft aber nicht die Wiederherstellung auf Ihrem Server — tun Sie das einmal manuell in eine separate Datenbank.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert.

| Feld | Von | Bis |
| --- | --- | --- |
| Priorität | 1 | 999 |
| Max. Ausführungszeit, Sek. | 60 | 86400 |
| Höchstalter der Sicherung, in Tagen | 1 | 3650 |
