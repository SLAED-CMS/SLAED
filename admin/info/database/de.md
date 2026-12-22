# Datenbank

Der Bereich **Datenbank** zeigt die Tabellen der Datenbank der Website, prüft und optimiert sie und führt SQL-Abfragen aus. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

> [!WARNING]
> Der Bereich ist für erfahrene Administratoren gedacht. Das Leeren und Löschen einer Tabelle auf dem Reiter „Home“ und die Abfragen auf dem Reiter „Abfrage“ lassen sich nicht rückgängig machen und können alle Daten der Website löschen. Erstellen Sie vor solchen Aktionen eine Sicherungskopie der Datenbank. Sie wird vom Job „Database backup“ des Bereichs „Scheduler“ erstellt, Einzelheiten stehen in Abschnitt 6 seiner Hilfe.

---

## 1. Home

Der Reiter zeigt alle Tabellen der Datenbank der Website in einer Liste ohne Seitenaufteilung. Darüber stehen Kacheln mit Summen: „Tabellen“, „Zeilen“, „Gesamtgröße“ und „Überhang“.
**Spalten:**
* **№** — die laufende Nummer der Zeile.
* **Tabelle** — der Systemname (zum Beispiel `port_users`).
* **Typ** — die Speicher-Engine der Tabelle, meist `InnoDB`.
* **Kollation** — die Regel für den Vergleich und die Sortierung von Zeichenketten (Collation), zum Beispiel `utf8mb4_unicode_520_ci`.
* **Zeilen** — die genaue Anzahl der Datensätze. Das Admin-Panel zählt jede Tabelle beim Öffnen des Reiters neu.
* **Datum** — der Zeitpunkt der Erstellung.
* **Größe** — der Platz, den die Daten und die Indizes der Tabelle belegen.
* **Überhang** — „freier Speicherplatz“ (Data Free). Bei Speicher-Engines wie MyISAM können sich hier Reste gelöschter Zeilen ansammeln, und ein Wert ungleich null ist rot markiert. `InnoDB` hält diesen Platz für neue Zeilen frei: Der Wert erscheint in normaler Farbe, und eine Null ist ausgegraut.
* **Optionen** — eine Schaltfläche mit drei Punkten (Tooltip „Editor“). Wenn Sie mit der Maus darauf zeigen, öffnet sich ein Menü mit zwei Aktionen, die sich nicht rückgängig machen lassen:
  * **Leeren (TRUNCATE)** — löscht alle Daten in der Tabelle vollständig und setzt die ID-Zähler zurück (die leere Struktur bleibt).
  * **Objekt löschen (DROP)** — entfernt die gewählte Tabelle physisch und endgültig aus der Datenbank.

  Beide Optionen verlangen eine Bestätigung mit dem Namen der Tabelle. Nach dem Leeren antwortet das Admin-Panel „Die Daten wurden erfolgreich bereinigt.“, nach dem Löschen „Das Objekt wurde erfolgreich gelöscht.“ Gibt es die Tabelle nicht mehr oder hat der Server den Befehl abgelehnt, antwortet das Admin-Panel „Fehler“.

Direkt nach einem Lauf auf dem Reiter **Wartung** öffnet sich die Liste einmalig mit einer Zusammenfassung über den Kacheln und mit zwei Spalten anstelle von **Optionen**: **Status** (ein Symbol) und **Ergebnis** (Text). Die Zusammenfassung nennt die ausgeführten Aktionen und die Anzahl der Tabellen, nach einer Optimierung auch, wie viel Platz frei wurde und die Gesamtgröße vorher und nachher, und danach, wie viele Tabellen welches Ergebnis erhalten haben. Sie ist grün, und wenn auch nur eine Tabelle beschädigt ist oder mit einem Fehler endete, ist sie rot. Die Spalte **Ergebnis** wird nach dem frei gewordenen Platz sortiert.

---

## 2. Wartung

Der Reiter zeigt eine Erläuterung und ein Formular mit zwei Schaltern — **Prüfung** und **Optimierung**, beide standardmäßig auf „Nein“. Die Schaltfläche **Aktion ausführen** startet die Auswahl sofort für alle Tabellen der Datenbank und kehrt zu **Home** zurück, mit der Antwort „Die Änderungen wurden erfolgreich gespeichert.“ und der Zusammenfassung. Stehen beide Schalter auf „Nein“, bleibt das Admin-Panel auf dem Reiter und antwortet „Wählen Sie eine Aktion: Prüfung oder Optimierung.“

* **Prüfung** läuft zuerst: `CHECK TABLE` für jede Tabelle. Eine beschädigte `MyISAM`- oder `Aria`-Tabelle repariert sie sofort mit dem Befehl `REPAIR TABLE`. Eine `InnoDB`-Tabelle repariert der Befehl `REPAIR TABLE` nicht (der Server antwortet „OK“, ohne etwas zu tun), deshalb wird eine beschädigte `InnoDB`-Tabelle nur markiert: Sie wird aus einer Sicherungskopie wiederhergestellt.
* **Optimierung** (`ANALYZE TABLE` und `OPTIMIZE TABLE`) baut die Tabellen neu auf und aktualisiert die internen Statistiken; `InnoDB` wird dabei vollständig neu erstellt, und in der Spalte **Datum** steht danach die Zeit der Optimierung. Der Platz einer Tabelle (Daten, Indizes und freier Platz) wird vorher und nachher gemessen. Eine beschädigte Tabelle und eine Tabelle, die sich nicht reparieren ließ, lässt die Optimierung unberührt.

Die Antwort des Servers liest das Admin-Panel Zeile für Zeile: Ein Fehler in einer Zeile der Antwort gilt als Fehler, auch wenn der Befehl selbst ausgeführt wurde.

Ergebnisse:
* **Intakt** — die Prüfung hat keine Schäden gefunden. Zusammen mit einer Optimierung wiederholt sich dieses Wort nicht in der Spalte, die Zusammenfassung zählt es.
* **Repariert** — eine `MyISAM`- oder `Aria`-Tabelle war beschädigt und wurde repariert; nach dem Wort steht, was die Prüfung gefunden hat.
* **Beschädigt** — eine beschädigte `InnoDB`-Tabelle, mit dem Text des Servers.
* **−16 KB** und Ähnliches — die Optimierung hat so viel Platz freigegeben. Die Zusammenfassung zählt solche Tabellen in der Zeile „Optimiert“.
* **Bereits optimiert** — nach dem Neuaufbau ist die Tabelle nicht kleiner geworden.
* **Fehler** — der Server hat den Befehl abgelehnt; der Text des Servers steht nach dem Wort.

> [!TIP]
> Tabellen mit `InnoDB` brauchen keine regelmäßige Optimierung. Es lohnt sich, sie nach großen Änderungen zu starten (zum Beispiel nach dem massenhaften Löschen von Datensätzen). Eine Prüfung ist jederzeit sicher: Sie liest die Tabellen nur und repariert nur beschädigte `MyISAM`- und `Aria`-Tabellen.

---

## 3. Abfrage

Der Reiter führt SQL-Abfragen und ganze Dumps direkt aus dem Admin-Panel aus, ohne phpMyAdmin.

**Platzhalter:**
Im Text der Abfrage können Sie Platzhalter statt der echten Namen schreiben. Das Admin-Panel ersetzt sie vor dem Parsen und der Ausführung durch die Werte der Website:
* `{prefix}` — das Präfix der Tabellen der Website (zum Beispiel `port`).
* `{engine}` — die Speicher-Engine der Tabellen aus den Datenbankeinstellungen (zum Beispiel `InnoDB`).
* `{charset}` — der Zeichensatz aus den Datenbankeinstellungen (zum Beispiel `utf8mb4`).
* `{collate}` — die Kollation aus den Datenbankeinstellungen (zum Beispiel `utf8mb4_unicode_520_ci`).

**Aktionsschaltflächen:**
* **Parsing prüfen** — zeigt, in welche Blöcke das Admin-Panel den Text aufteilt, und führt nichts aus. Nach SQL-Fehlern sucht diese Prüfung nicht, deshalb erhält jeder Block den Status „OK“.
* **Aktion ausführen** — führt die Blöcke der Reihe nach aus.

**Wie das Admin-Panel den Text aufteilt.** Ein Block ist ein Befehl bis zum Semikolon. Das Admin-Panel versteht Zeichenketten in Anführungszeichen, die Kommentare `--`, `#` und `/* */` und den Befehl `DELIMITER`. Ein Block, der nur aus Kommentaren besteht, wird übersprungen. Ein nicht geschlossenes Anführungszeichen oder ein nicht geschlossener Kommentar `/*` stoppt das Parsen. Das Admin-Panel antwortet `Unclosed quoted string in SQL input` oder `Unclosed block comment in SQL input` und führt nichts aus.

**Ergebnis.** Über dem Formular erscheint eine Zusammenfassung. Darin stehen „Datenbankabfrage“ mit dem Namen der Datenbank, „Modus“ („Prüfung“ oder „Ausführung“), „Blöcke“, „OK“, „Fehler“ und „Status“. Darunter steht die Tabelle der Blöcke mit den Spalten „№“, „Typ“, „Tabelle“, „Abfrage“ und „Status“. In der Spalte „Typ“ steht das erste Wort des Befehls (`SELECT`, `UPDATE`, `CREATE`…). In der Spalte „Tabelle“ steht die Tabelle, mit der der Befehl arbeitet, oder „Keine“, wenn das Admin-Panel sie nicht erkannt hat. Eine lange Abfrage ist in der Spalte „Abfrage“ auf 160 Zeichen gekürzt, ausgeführt wird sie aber vollständig. Bei einem Block mit Fehler stehen im Status der Code und der Text des Serverfehlers. Die Zeilen, die ein `SELECT` zurückgegeben hat, zeigt der Reiter nicht an. Sichtbar ist nur der Status des Blocks. Der Text der Abfrage bleibt im Feld stehen.

> [!CAUTION]
> Die Ausführung stoppt beim ersten Block mit Fehler, die Zusammenfassung nennt seine Nummer in der Zeile „Stopp-Block“. Die Blöcke davor sind bereits ausgeführt und werden nicht rückgängig gemacht, die Blöcke danach wurden nicht gestartet.

Eine leere Abfrage führt keine der beiden Schaltflächen aus, und das Admin-Panel antwortet „Das Feld mit dem Text ist leer!“ Ist zu dieser Zeit schon ein anderer Lauf von Abfragen aktiv, antwortet das Admin-Panel „Ein anderer Lauf der Abfragen ist bereits aktiv: Warten Sie, bis er endet, und starten Sie die Abfragen erneut.“ Jede Ausführung und jeder ihrer Blöcke werden in das Protokoll `database.log` geschrieben. Es öffnet sich im Bereich „Protokolle“ unter dem Namen „Datenbank-Änderungsprotokoll“.

### Beispiele für Abfragen

**1. Inaktive Benutzer löschen (die sich seit einem bestimmten Datum nicht angemeldet haben):**
```sql
DELETE FROM `{prefix}_users` WHERE lastvis < "2020-02-29 18:15:00";
```

**2. Spam-Bots nach der IP-Adresse des letzten Besuchs löschen:**
```sql
DELETE FROM `{prefix}_users` WHERE ip = "193.201.225.104";
```

**3. „Karteileichen“ löschen (registriert, aber nie angemeldet):**
```sql
DELETE FROM `{prefix}_users` WHERE lastvis IS NULL;
```

---

## Für den Serveradministrator und den Entwickler

SLAED CMS verwendet eine moderne Abstraktionsschicht für die Datenbank auf der Basis von **PDO (PHP Data Objects)**. Die Hauptlogik steckt in der Klasse `Database` (`core/classes/pdo.php`).

### Vorbereitete Abfragen

Zum Schutz vor SQL-Injection dient der Mechanismus der vorbereiteten Abfragen (Prepared Statements). Das System unterstützt in der Methode `getSqlQuery()` zwei Arten von Platzhaltern:

* **Benannte Platzhalter (`:name`):**
  ```php
  $db->getSqlQuery('SELECT * FROM '.PREFIX_DB.'_users WHERE id = :id', ['id' => 1]);
  ```
* **Positionale Platzhalter (`?`):**
  ```php
  $db->getSqlQuery('SELECT * FROM '.PREFIX_DB.'_users WHERE id = ?', [1]);
  ```

Die Methode `getSqlQuery()` ersetzt den Platzhalter `{prefix}` nicht. Ihn verstehen der Reiter „Abfrage“ und die SQL-Dateien der Installation. Im Code liefert die Konstante `PREFIX_DB` das Präfix.

### Werte der Parameter

Die Werte der Parameter gehen getrennt vom Text der Abfrage an den Server und können deshalb die Abfrage selbst nicht verändern. Für das Protokoll und das Debugging setzt das System den vollständigen Text der Abfrage zusammen und schreibt die Werte darin so:
* **NULL** → SQL `NULL`.
* **Boolean** → `1` oder `0`.
* **Integer / Float** → die Zahl, wie sie ist.
* **String** → eine Zeichenkette in Anführungszeichen über `PDO::quote()`, Binärdaten in hexadezimaler Schreibweise `0x…`.

### Fehler und Protokoll

* **Fehlercode** — schlägt eine Abfrage fehl, gibt die Datenbank den SQLSTATE-Code und den Text des Fehlers zurück (`PDOException`).
* **Fehlerprotokoll** — ist im Bereich „Protokolle“ auf dem Reiter „Einstellungen“ die Option „Fehlerprotokoll führen?“ eingeschaltet, wird jede fehlerhafte Abfrage ins Protokoll geschrieben. Der Eintrag enthält die Ausführungszeit, den Typ der Abfrage, den Code und den Text des Fehlers sowie den vollständigen Text der Abfrage.
* **Vollständiger Text der Abfrage** — für das Debugging setzt das System die Werte der Parameter in den Text der SQL-Abfrage ein. Eine solche Abfrage lässt sich kopieren und von Hand prüfen.

### Abfragezeit

* **Messung** — die Website misst die Zeit jeder Abfrage auf die Mikrosekunde genau.
* **Hervorhebung** — im Debug-Modus hebt die Liste der Abfragen einer Seite Abfragen, die länger als 0,01 Sekunden dauern, rot hervor und die übrigen grün.
