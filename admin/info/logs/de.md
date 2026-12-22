# Protokolle

Der Bereich **„Protokolle“** zeigt, was im System geschehen ist. Hier sind die Protokolldateien aus `storage/logs/` zu sehen, alle Anmeldeversuche und welche Protokolle geführt werden. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

---

## 1. Home (Protokolldateien)

Jede Zeile der Tabelle ist eine Protokolldatei. Archive der Protokolle stehen nicht in der Tabelle.

* **Titel** — der Name des Protokolls. Das Symbol `(i)` davor öffnet einen Tooltip mit dem Pfad zur Datei.
* **Größe** — die Größe der Datei mit einem Balken. Der Balken zeigt den Anteil an der Höchstgröße der Datei aus den Einstellungen des Bereichs.
* **Datum** — die Zeit des letzten Schreibens in die Datei.
* **Optionen** — die Schaltfläche mit drei Punkten öffnet die Aktionen:
  * **Zeigen** — das Protokoll öffnen (siehe „Ansicht eines Protokolls“).
  * **Herunterladen** — die ganze Datei erhalten. Der Dateiname beginnt mit dem heutigen Datum.
  * **Objekt löschen** — die Datei löschen. Die Zeile verschwindet sofort, an den Server geht die Aktion nach 10 Sekunden. Bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung sie zurück.

Ein gelöschtes Protokoll legt das System mit dem ersten neuen Eintrag wieder an. Nach dem Löschen antwortet das Admin-Panel „Das Objekt wurde erfolgreich gelöscht.“ Die Antwort „Fehler“ bedeutet, dass sich mindestens eine Datei nicht löschen ließ: Es gibt sie nicht mehr, oder der Server hat keine Schreibrechte für `storage/logs/`.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende einer Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unter der Tabelle stehen „Ausgewählt: N“, die Wahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung sie zurück. Es gibt nur eine Aktion — **Löschen**, und die ausgewählten Protokolldateien werden gelöscht.

Die Protokolle liegen in `storage/logs/`, und der Dateiname sagt, was darin steht: `error_*.log` — was das System nicht tun konnte, die übrigen — was geschehen ist.

| Protokoll | Datei | Inhalt |
|---|---|---|
| Dynamisches Fehlerprotokoll, Statisches Fehlerprotokoll und Datenbank-Fehlerprotokoll | `error_php.log`, `error_site.log`, `error_sql.log` | Programmfehler mit dem Kontext der Anfrage |
| Dateifehlerprotokoll | `error_file.log` | fehlgeschlagene Dateioperationen: kein Decoder, eine Datei wurde nicht gelöscht |
| Protokoll der Dateioperationen | `file.log` | Dateiereignisse unterhalb der Fehlerstufe, zum Beispiel eine externe Adresse, die die Upload-Richtlinie abgelehnt hat |
| Angriffsprotokoll, Protokoll verbotener Aktionen | `hack.log`, `warn.log` | gestoppte Anfragen und verdächtige Werte, die durchgekommen sind: Die Zeile nennt das Feld, nicht seinen Wert |
| Protokoll eingehender Anfragen | `request.log` | jede Anfrage, solange ihre Aufzeichnung in den Einstellungen des Bereichs eingeschaltet ist |
| Aktionsprotokoll | `admin.log` | jede Änderung im Admin-Panel und die Anmeldungen der Administratoren |
| Benutzer-Anmeldeprotokoll | `user.log` | Anmeldungen auf der Website |
| OAuth-Protokoll | `oauth.log` | Ereignisse der Anmeldung über Google und Microsoft: Beginn, Fehler des Dienstes, Verknüpfen und Trennen, ein neues Konto |
| Datenbank-Änderungsprotokoll | `database.log` | Läufe des Bereichs „Datenbank“: Beginn und Ergebnis jedes Blocks |
| Protokoll geänderter Dateien | `filescan.log` | Änderungen an den Dateien der Website, die der Scheduler-Job `filescan` gefunden hat |
| Struktur der Dateien | `filescan_tree.log` | eine Momentaufnahme der Dateien der Website, mit der die nächste Prüfung vergleicht |

Jeder Eintrag gelangt nur in eine Datei. Ein volles Protokoll wandert in ein Archiv daneben, `<name>_<datum>.log.zip` (oder `.gz`, `.bz2`, ohne Packprogramm — `.log.bak`); „Struktur der Dateien“ wird bei jeder Prüfung ganz neu geschrieben.

> [!NOTE]
> Die Fehlerprotokolle, das Angriffsprotokoll, das Protokoll verbotener Aktionen und das Protokoll der Dateioperationen speichern den Kontext der Anfrage — die Adresse sowie die GET- und POST-Felder. Die Werte von Feldern, deren Name `pass`, `pwd`, `secret`, `token`, `key` oder `code` enthält, werden durch die Markierung `[masked]` ersetzt. Ebenso wird der Query-String in der Adresse und im Referrer behandelt. Die Namen der Felder bleiben erhalten, deshalb lässt sich ein Vorfall anhand des Protokolls untersuchen, ein Passwort oder ein Einmalcode gelangt aber nicht hinein. Das Protokoll eingehender Anfragen (`request.log`) wird ebenso geschrieben. Von Cookies und der Sitzung bleiben darin nur die Namen. Das Aktionsprotokoll, die Anmeldeprotokolle, das OAuth-Protokoll, das Datenbank-Änderungsprotokoll und das Protokoll geänderter Dateien speichern nur die IP-Adresse, die Methode, die URL, den Referrer und den Browser der Anfrage, ohne Formularfelder. Deshalb gelangen weder der Text eines Blocks oder einer E-Mail noch ein Datenbank-Dump hinein. Ein bei der Anmeldung eingegebenes Passwort wird nie gespeichert.

### Ansicht eines Protokolls

„Zeigen“ öffnet das Protokoll als Tabelle, die neuesten Einträge oben, auf Seiten verteilt. Über der Tabelle steht der Name des Protokolls. Die Spalten eines gewöhnlichen Protokolls sind „Datum“, „Stufe“, „Nachricht“ und „IP-Adresse“. Eine lange Nachricht ist gekürzt, vollständig öffnet sie das Symbol in der Zelle. Die Filter:

* **Stufe** — die Einträge ab der gewählten Stufe aufwärts. Zum Beispiel zeigt „≥ warning“ warning, error und critical. Die Stufen aufsteigend — debug, info, notice, warning, error, critical. Beim Dateifehlerprotokoll stehen in der Liste nur error und critical.
* **IP-Adresse** — die Einträge einer Adresse. Eine falsch eingegebene Adresse wendet der Filter nicht an.
* **Datum von** und **Datum bis** — die Tage des Zeitraums, beide einschließlich.

Passt kein Eintrag zum Filter, meldet die Tabelle „Nichts gefunden“. Eine Zeile in einem anderen Format gelangt nicht in die Tabelle. Archive eines Protokolls werden nicht gelesen. „Struktur der Dateien“ öffnet sich als Text. Ebenso öffnet sich eine Datei `.log`, die in der Tabelle oben fehlt. In der Liste steht sie unter ihrem Namen.

Das Aktionsprotokoll zeigt die Zeit, die Stufe, den Administrator, das Modul, die Aktion, das Objekt, die IP und das Ergebnis. Der Administrator ist mit Namen und Kontonummer angegeben. Die Aktion ist mit einem der Wörter „Hinzufügen“, „Speichern“, „Löschen“, „Status“, „Reihenfolge“ benannt, bei einer Anmeldung ist es „Anmeldung“. Die übrigen Aktionen stehen unter dem internen Namen des Vorgangs. Das Ergebnis steht an letzter Stelle als Symbol, das Wort zeigt der Tooltip. Ein grünes Häkchen — erledigt. Eine Uhr — nicht abgeschlossen. Ein rotes Kreuz — abgelehnt. Ein grauer durchgestrichener Kreis — der Eintrag hat kein Ergebnis. Zu den allgemeinen Filtern fügt das Aktionsprotokoll eigene hinzu:

* **Typ** — „Aktionen“, „Anmeldungen“ oder „Alle“. Standardmäßig öffnen sich die Aktionen, die Anmeldungen der Administratoren nach Wahl.
* **Modul** — die Änderungen eines Bereichs des Admin-Panels.
* **Status** — „Erledigt“, „Abgelehnt“ (der Handler hat einen Fehler zurückgegeben) oder „Nicht abgeschlossen“ (das Formular wurde erneut angezeigt, eine Antwort gab es nicht); bei Anmeldungen ihr Ergebnis.

Das Aktionsprotokoll führen alle Bereiche des Admin-Panels, auch die Bereiche später installierter Module. Das Objekt ist die Nummer des Eintrags, bei einer Massenaktion die erste Nummer und die Zahl der übrigen; der Titel und die bisherigen Werte werden nicht gespeichert. Änderungen außerhalb des Admin-Panels — die Schnellbearbeitung auf der Website, der API-Connector, die Jobs des Schedulers, die Installation und das Update — gelangen nicht hierher.

Es gibt ein einziges Aktionsprotokoll für das ganze Admin-Panel. Die Aktionen eines Bereichs wählt der Filter **Modul** aus. Die Protokolle sieht nur ein Administrator mit vollem Zugriff.

---

## 2. Anmeldungen

Alle Anmeldeversuche auf der Website und im Admin-Panel, per Passwort und über einen externen Dienst, werden in einer Tabelle der Datenbank gespeichert, nicht nur in einer Datei. Der Reiter zeigt sie als Tabelle, die neuesten oben. Die Spalten: „Datum“, „Profil“, „Rolle“, „Typ“, „IP-Adresse“, „Browser“ und „Status“. Die Filter:

* **Profil №** — die Nummer des Kontos.
* **Rolle** — „Administrator“ für Anmeldungen im Admin-Panel oder „Benutzer“ für Anmeldungen auf der Website.
* **Status** — das Ergebnis des Versuchs, eines der drei unten.
* **Typ** — die Art der Anmeldung: „Passwort“ oder „Externer Dienst“.
* **Datum von** und **Datum bis** — die Tage des Zeitraums, beide einschließlich.

Die Ergebnisse eines Versuchs:

* **Angemeldet**;
* **Falscher Name oder falsches Passwort**;
* **Vom Schutz gestoppt** — das Captcha mit dem Limit der Versuche oder ein veraltetes Formular hat vor der Prüfung des Passworts abgelehnt.

In der Tabelle steht das Ergebnis an letzter Stelle als Symbol. Ein grünes Häkchen — angemeldet. Ein rotes Kreuz — falscher Name oder falsches Passwort oder vom Schutz gestoppt. Das Wort zeigt der Tooltip. Die Spalte **Rolle** sagt, ob es ein Administrator oder ein Benutzer ist. Die Spalte **Browser** nennt den Browser und das System, die vollständige Browserkennung öffnet der Tooltip. Passt kein Eintrag zum Filter, meldet die Tabelle „Nichts gefunden“.

Ein Versuch mit einem Namen, den es nicht gibt, wird ohne Konto gespeichert und ist nur hier zu sehen. Ein Benutzer sieht seine Anmeldungen in seinem Profil unter „Anmeldeprotokoll“. Die Tabelle wird immer geführt, unabhängig von den Schaltern der Protokolle; Einträge, die älter als 90 Tage sind, löscht der tägliche Scheduler-Job `cachegc`. Die Zahl der fehlgeschlagenen Anmeldungen im Admin-Panel, die das Monitoring zeigt, stammt ebenfalls von hier.

---

## 3. Einstellungen

Die Einstellungen werden in `config/security.php` gespeichert.

* **Maximale Größe der Statistikdateien, in Bytes** — die Grenze, ab der ein Protokoll ins Archiv wandert, und der volle Balken in der Tabelle auf dem Hauptreiter.
* **Fehlerprotokoll führen?** — PHP-Fehler in `error_php.log`, Fehler bei Datenbankabfragen in `error_sql.log` und Fehlerantworten der Website in `error_site.log`. Ausfälle einzelner Teilsysteme, zum Beispiel der Sitemap oder der Inhaltstypen, gelangen auch bei ausgeschaltetem Schalter in `error_site.log`.
* **Statistik der Angriffe führen?** — das Angriffsprotokoll `hack.log`.
* **Statistik der untersagten Handlungen führen?** — das Protokoll `warn.log`.
* **Statistik aller eingehenden Informationen führen?** — das Protokoll eingehender Anfragen `request.log`. Es wächst schnell, schalten Sie es deshalb nur für die Dauer einer Untersuchung ein.
* **Protokoll der Administratoraktionen und -anmeldungen führen?** — das Aktionsprotokoll `admin.log`.
* **Statistik der Benutzeranmeldungen führen?** — das Protokoll `user.log`.

Das Dateifehlerprotokoll, das Protokoll der Dateioperationen, das OAuth-Protokoll und das Datenbank-Änderungsprotokoll werden immer geführt, sie haben keinen Schalter.

Die Schaltfläche „Speichern“ speichert die Einstellungen, und das Admin-Panel antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Ist das Formular veraltet, antwortet das Admin-Panel „Sicherheits-Token stimmt nicht überein!“ Öffnen Sie den Reiter erneut und wiederholen Sie den Vorgang. Ließ sich die Datei der Einstellungen nicht schreiben, antwortet das Admin-Panel „Fehler beim Schreiben der Datei!“ Prüfen Sie die Rechte für `config/security.php`. Vor falschen Rechten für diese Datei warnt auch eine Zeile über dem Formular. Die Antwort „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ bedeutet, dass der unterbrochene Schreibvorgang wiederhergestellt werden muss. Öffnen Sie den Bereich „Einstellungen“ und folgen Sie dem Link „Konfiguration wiederherstellen“ in derselben Warnung.

Was nicht hierher gehört: Die E-Mails über Angriffe werden im Bereich „Sicherheit“ eingerichtet, das Protokoll geänderter Dateien im Formular des Jobs `filescan` im Bereich „Scheduler“. Die Tabelle des Anmeldeprotokolls lässt sich nicht ausschalten.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert, 1048576 Bytes (1 MB).

| Feld | Von | Bis |
| --- | --- | --- |
| Maximale Größe der Statistikdateien, in Bytes | 1024 | 1073741824 |
