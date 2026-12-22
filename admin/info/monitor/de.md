# Monitoring

Der Bereich **„Monitoring“** zeigt den Zustand des Servers auf einer einzigen Seite. Hier stehen Prozessor, Arbeitsspeicher, Festplatte und Netzwerk, die Einstellungen von Webserver, PHP und Datenbank sowie die Sicherheitsereignisse.

Die Seite zeigt, ob der Server gesund ist, ob ihm Speicher und Netzwerk reichen und ob es in den Protokollen verdächtige Ereignisse gibt.

> [!NOTE]
> Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich. Schauen Sie regelmäßig hinein, dann sehen Sie ein Problem, bevor es zur Störung wird.

---

## 1. Home

Die Seite besteht aus Fenstern. Das Cockpit und das Fenster „Verkehr und Last“ aktualisieren sich selbst, die übrigen Fenster zeigen die Daten zum Zeitpunkt, an dem die Seite geöffnet wurde. Eine Zeile, deren Wert der Server nicht gemeldet hat, zeigt „Keine Information“.

### Cockpit „Serverzustand“

* **Vier Ringe** — die Auslastung des Prozessors, der belegte Arbeitsspeicher, der belegte Platz auf der Festplatte und die Treffer im OPcache. Unter dem Mauszeiger und im Fokus zeigt ein Ring Details: Kerne und Taktfrequenz, belegt und frei, Speicher und die Zahl der Skripte im OPcache. Die Farbe des Rings ist dieselbe wie auf der Startseite des Admin-Panels; ist eine Prüfung der Lampe ausgelöst, übernimmt der Ring ihre Farbe.
* **Lampe mit Puls** — in der Mitte des Cockpits. Die Zahl sind die Seiten der Website und des Admin-Panels pro Minute, berechnet aus der Statistik der letzten Stunde; ist die Statistik ausgeschaltet oder gibt es heute noch keine Einträge, steht statt der Zahl ein Strich. Die Geschwindigkeit des Herzschlags und die Linie des Kardiogramms zeigen nicht die Besucherzahl, sondern den Zustand: Je schlechter die Prüfungen und je höher die Auslastung des Prozessors, desto schneller der Herzschlag.
* **Was die Lampe zeigt.** Grün — alle Prüfungen sind bestanden. Blau — Flaute. Die Prüfungen sind bestanden, aber in einer Stunde gab es weniger als 20 Seiten. Gibt es in einer Stunde überhaupt keine Seiten, wird die Linie flach und das Herz grau. Gelb — etwas erfordert Aufmerksamkeit, in der Linie ist ein ausgelassener Schlag zu sehen. Rot mit pulsierendem Rahmen — Störung. Der Farbton entscheidet zuerst, deshalb schlägt eine gelbe oder rote Lampe auch bei null Seiten. Unter der Linie steht das Wort des Zustands — „Stabiler Zustand“, „Flaute“, „Erfordert Aufmerksamkeit“ oder „Störung“.
* **Popup der Lampe** — zeigt unter dem Mauszeiger, im Fokus und per Klick die ausgelösten Prüfungen, die roten zuerst, mit dem Befund rechts. Darüber steht die Überschrift „Erfordern Aufmerksamkeit“. Ist alles in Ordnung, steht im Popup nur eine Zeile „Alle 13 Prüfungen bestanden“.
* **Zahlenzeile** unter den Ringen — die Betriebszeit des Servers, die Mittelwerte der aktuellen Stunde und die Zahl der Besucher online. Die Mittelwerte sind die Erstellungszeit, die Zahl der SQL-Abfragen und der Spitzenwert des PHP-Speichers einer Seite. Zu Beginn einer Stunde, solange es noch keine Seiten gibt, stammen die Mittelwerte aus der vorigen Stunde. Ist die Statistik ausgeschaltet oder gibt es keine Seiten, steht statt der Mittelwerte ein Strich.
* **Live-Chip** — das Cockpit und das Fenster des Datenverkehrs fragen den Server ab, solange der Tab auf dem Bildschirm offen ist. Das Intervall legt das Feld „Live-Blöcke des Panels, Sekunden (10–300)“ des Bereichs „Einstellungen“ fest, Fenster „Listen und Live-Blöcke“. Standardmäßig sind es 10 Sekunden. Jeder Teil hat seinen eigenen Chip. Unter dem Mauszeiger und im Fokus zeigt er das Intervall und das Alter der Momentaufnahme des Servers. Die Schaltfläche „Pause“ hält die Aktualisierung dieses Teils der Seite an, „Fortsetzen“ setzt sie fort. Sind beide Teile pausiert, hören die Anfragen auf. Ist die Momentaufnahme älter als drei Intervalle, wird die Lampe matt und erstarrt. Das bedeutet, dass der Server keine frische Momentaufnahme liefert.

Die Prüfungen der Lampe und ihre Schwellen:

| Prüfung | Gelb | Rot |
| --- | --- | --- |
| Prozessor | ab 75% | ab 90% |
| Arbeitsspeicher | ab 75% | ab 90% |
| Festplatte | ab 80% | ab 95% |
| OPcache | weniger als 80% Treffer oder ausgeschaltet | — |
| Datenbankverbindungen | ab 75% des Limits `max_connections` | ab 90% |
| InnoDB-Puffer | kleiner als die Datenbank | — |
| PHP-Speicher | Spitze ab 75% von `memory_limit` | ab 90% |
| Seitenerstellung | Mittelwert der Stunde länger als 0,5 s | länger als 2 s |
| PHP-Version | die Unterstützung des Zweigs ist abgelaufen | — |
| Datenbank und Webserver | die Unterstützung des Zweigs der Datenbank ist abgelaufen | — |
| HTTPS / HTTP/2 | die Adresse der Website beginnt nicht mit `https://`, oder die Anfrage kam nicht über HTTP/2 | — |
| PHP-Erweiterungen | eine empfohlene fehlt | eine erforderliche fehlt |
| Betriebszeit | der Server wurde vor weniger als einer Stunde neu gestartet | — |

Die Unterstützungsfristen sind im System selbst gespeichert und werden mit jedem Release aktualisiert. Ein Zweig, den es in der Tabelle nicht gibt, gilt als neutral, nicht als veraltet. Der Webserver wird mit Version angezeigt, aber ohne Einstufung: Distributionen schließen Sicherheitslücken, ohne die Versionsnummer zu ändern. Gibt es nichts, womit sich die Werte prüfen lassen (zum Beispiel hat die Datenbank nicht geantwortet), gilt die Prüfung als bestanden. Hinter einem Load Balancer, der HTTP/2 selbst terminiert, sieht der Server HTTP/1.1, und die Prüfung des Protokolls warnt in diesem Fall.

### Verkehr und Last

Vier Kacheln — ausgehender und eingehender Datenverkehr, CPU und RAM: der aktuelle Wert, die Spitze und der Mittelwert im Zeitfenster des Diagramms. Darunter ein Live-Diagramm derselben Reihen. CPU und RAM laufen auf einer Prozentskala, das Netzwerk auf einer eigenen: Die Höhe seiner Linien bestimmt der größte Wert im Zeitfenster.

Das Diagramm speichert 30 Punkte, jeden mit der Zeit seiner Momentaufnahme, deshalb werden die Beschriftung des Zeitfensters und die Achse nach der Zeit berechnet, nicht nach der Nummer des Punktes. Solange die Seite offen ist, kommen die Punkte im Intervall des Admin-Panels (standardmäßig 10 Sekunden), ohne Zuschauer einmal pro Minute. Deshalb umfasst das Zeitfenster 5 bis 30 Minuten, nach einem Leerlauf auch mehr. Mit jedem neuen Punkt verschieben sich die Linien sanft nach links. Unter dem Mauszeiger erscheinen eine gestrichelte Hilfslinie, die Punkte aller Reihen und ein Popup mit ihren Werten.

### Server und PHP, Software, OPcache

Die Betriebszeit des Servers, das Betriebssystem, der Webserver, HTTPS, das Protokoll, der Name, die Adresse, der Port und das Stammverzeichnis der Website. Daneben die Skala des OPcache-Speichers und die Einstellungen von PHP: SAPI, Zend-Engine, Zeichensatz, Zeitzone, GD, Komprimierung. In den seitlichen Fenstern stehen die Versionen von SLAED CMS, PHP, Datenbank und Webserver, der Zustand des OPcache, die Zahl der Skripte im Cache und der Anteil der Treffer.

### Datenbank und Anfrage

Die Skala zeigt, welchen Anteil des InnoDB-Puffers die Datenbank belegt. Sie ist gelb, wenn die Datenbank größer als der Puffer ist, und sie fehlt, wenn der Datenbankserver die Größe des Puffers nicht gemeldet hat. Darunter stehen der Server, der Zeichensatz, die Zeitzone, die Paketgröße, die Zahl der Verbindungen und ihr Limit, die Größe der Datenbank, die Zahl der Tabellen, der Name der Datenbank, der Benutzer und der SQL-Modus. Die zweite Hälfte des Fensters ist die Skala des Spitzenspeichers dieser Anfrage und ihre Details. Das sind die IP-Adresse des Administrators, die Adresse, der Query-String, die Erstellungszeit, die Zahl der Datenbankabfragen und ihre Zeit, die Sprache des Browsers, die Cookies und der Browser.

> [!NOTE]
> Cookies werden nur mit ihrer Zahl und ihren Namen gezeigt. Die Werte, auch die Sitzungskennung, erscheinen nicht auf dem Bildschirm.

### Sicherheit und Speicher

* **Sicherheit** — alles der letzten 24 Stunden, wie es in der Kopfzeile des Fensters steht. Das sind die fehlgeschlagenen Anmeldungen im Admin-Panel, das letzte Ereignis der Protokolle (Zeit, Level und Meldung, ohne die rohe Zeile des Protokolls), die Datenbankfehler und die Zahl der Einträge in den Fehlerprotokollen. Gibt es in 24 Stunden weder Ereignisse noch Datenbankfehler, steht in diesen Zeilen „Keine“. Antworten der Website mit einem Code unter 500 (404, 403 und andere) zählen nicht dazu. Das sind Fehlaufrufe von Besuchern und Bots, keine Störungen. Sie sind im Bereich „Protokolle“ zu sehen, in `error_site.log`.
* **Speicher** — die Größe der Ordner für Uploads, Sicherungen, Protokolle und den Cache, in der Kopfzeile des Fensters das Datum der letzten Sicherung. Die Größe der Uploads wird einmal pro Stunde zusammen mit der Momentaufnahme des Servers neu berechnet: Das Durchlaufen eines großen Dateibaums dauert zu lange für jedes Öffnen der Seite.

> [!IMPORTANT]
> Achten Sie auf die Größe der Ordner für Protokolle und Cache. Wachsen sie schnell, leeren Sie den Cache im Bereich „Einstellungen“ und löschen Sie überflüssige Protokolle im Bereich „Protokolle“, damit das Kontingent des Hostings nicht ausgeschöpft wird.

### Festplatte, Grenzwerte, Website

* **Festplatte** — die Skala „Belegt und reserviert“, der freie Platz, die Lese- und Schreibgeschwindigkeit (wo das System sie meldet) und der Zustand. Der Zustand zeigt „Normal“ oder „Wenig Platz“, wenn weniger als 10% frei sind. Gemessen wird die Partition, auf der die Website liegt. Frei ist der Platz, der der Website zur Verfügung steht. Linux-Dateisysteme halten einen Teil der Partition (meist 5%) als Reserve für root zurück, und PHP trennt diese Reserve nicht vom belegten Platz. Deshalb ist der Anteil hier und im Ring „Festplatte“ um etwa die Größe der Reserve höher als „Benutzt“ beim Befehl `df`.
* **Grenzwerte** — das Speicherlimit, der Speicher des Skripts, die Ausführungszeit, die Größen von POST und Datei, die Erlaubnis zum Hochladen, die Zahl der Dateien und Eingabefelder auf einmal.
* **Website** — die Skala zeigt die Dateigröße als Anteil am POST-Limit. Eine volle Skala ist hier kein Alarm: Eine Datei kann einfach die ganze Anfrage einnehmen. Gelb wird sie, wenn das Dateilimit größer als das POST-Limit ist, weil der Server eine große Datei ohnehin nicht annimmt. Darunter stehen der Zustand der Website, der Statistik, des Newsletters und des Caches, und unter ihnen die Zeilen „Neuigkeiten“ und „Dateien“ mit der Zahl der Einträge. „Newsletter“ ist eingeschaltet, wenn im „Scheduler“ sein Job eingeschaltet ist.

### PHP-Erweiterungen

Die Erweiterungen sind nach ihrer Bedeutung für SLAED geordnet. Jede erforderliche und empfohlene hat einen Rahmen in der Farbe ihres Zustands und ein Zeichen, in der Beschriftung der Gruppe steht, wie viele davon vorhanden sind. Unter der Gruppe steht, was ohne die fehlende Erweiterung verloren geht. Darunter folgen die Gruppen „Andere geladene“ und „Deaktiviert“. In der zweiten stehen die Erweiterungen, die im Modulverzeichnis von PHP liegen, aber nicht geladen sind. Ist dieses Verzeichnis nicht lesbar, steht statt der Liste die Zeile „Das Erweiterungsverzeichnis wurde nicht gelesen“ mit den Werten von `extension_dir` und `open_basedir`. APCu gehört nicht zu den empfohlenen: SLAED ruft es nicht auf.

| Gruppe | Erweiterungen |
| --- | --- |
| Für SLAED erforderlich | ctype, curl, filter, gd, json, mbstring, PDO, pdo_mysql, session |
| Empfohlen | dom, fileinfo, intl, OPcache, openssl, Phar, sodium, zip, zlib |

---

## 2. Hilfe

Dieser Reiter zeigt diesen Text. Ist in den „Einstellungen“ die Option „Editor für die Hilfeseiten aktivieren?“ eingeschaltet, öffnet sich unter dem Text ein Editor mit Markdown-Markup. Es ist der Editor, der im Profil des Administrators gewählt ist. Die Schaltfläche „Speichern“ ersetzt den Text der Hilfe vollständig, ein leerer Text wird nicht gespeichert. So dient der Reiter als internes Schwarzes Brett und Notizblock für das Team der Administratoren.

Der Zweck ist, wichtige technische Informationen aufzubewahren. Hier können Sie eintragen:
* Anleitungen, Wartungsvorschriften und Spickzettel (zum Beispiel die Pfade zu wichtigen Logdateien des Hostings).
* Interne Notizen über den Betrieb des Servers oder die letzten Änderungen an der Konfiguration des Systems.
* Aktuelle Kontaktdaten des Supports des Hostings, der Abrechnung oder anderer Fachleute.

> [!WARNING]
> Alles, was auf dem Reiter „Hilfe“ gespeichert ist, sehen **alle** Administratoren mit vollem Zugriff. Der Bereich ist nur ihnen zugänglich. Speichern Sie hier Passwörter und andere Zugangsdaten auf eigene Gefahr.

---

## 3. Das Cockpit auf der Startseite des Admin-Panels

Über den Karten der Module auf der Startseite des Admin-Panels steht das Cockpit „Systemzustand“ — eine Übersicht über das System selbst. Die Ringe und die Zahlenzeile sind dieselben wie auf der Seite „Monitoring“, die Lampe aber ist eine andere. Sie zeigt sechzehn Prüfungen von SLAED (Verzeichnisse, Protokolle, Sicherung, Mail-Warteschlange, Updates), keine Signale des Servers. Das Cockpit sieht nur ein Administrator mit vollem Zugriff, wie auch das Modul selbst.

* **Vier Ringe** — der Anteil am Limit: die Auslastung des Prozessors, der belegte Arbeitsspeicher, der belegte Platz auf der Festplatte und die Treffer im OPcache. Die Farbe des Rings folgt Schwellen: bis 50% grün, bis 75% blau, bis 95% gelb, darüber rot (beim OPcache umgekehrt: Bedenklich ist ein geringer Anteil an Treffern). Unter dem Mauszeiger und im Fokus zeigt ein Ring Details — Kerne und Taktfrequenz, belegt und frei, Speicher und die Zahl der Skripte im OPcache; jede Zeile führt zu „Monitoring“.
* **Lampe in der Mitte** — das zusammengefasste Signal: eine gläserne Scheibe, um die ein Komet in der Farbe der schlechtesten Prüfung läuft. Darin stehen das Zeichen von SLAED mit der Zahl der bestandenen Prüfungen von sechzehn, ein Band aus sechzehn Strichen (eine ausgelöste Prüfung erscheint als hoher Strich in ihrer Farbe) und eine Beschriftung. Grün — stabiler Zustand. Gelb mit einem sich ausbreitenden Ring und einem schnellen Kometen — etwas erfordert Aufmerksamkeit. Rot mit pulsierendem Rahmen des Cockpits — Störung. Blau mit einem langsamen Kometen und liegenden Strichen — Flaute. Bei Flaute sind alle Prüfungen bestanden, aber in der letzten Stunde kamen weniger als 20 Seitenaufrufe auf die Website. Dieselbe Farbe hat die Zustandszeile über den Ringen, daneben steht die Zahl der ausgelösten Prüfungen.
* **Popup der Lampe** — unter dem Mauszeiger, im Fokus und per Klick zeigt die Lampe nur die ausgelösten Prüfungen, die roten zuerst. Jede steht mit dem Befund rechts und einem Link zu dem Bereich, in dem sich das beheben lässt. Die vier Fehlerprüfungen öffnen jeweils ihr eigenes Protokoll im Bereich „Protokolle“: `error_php.log`, `error_site.log`, `error_file.log` und `error_sql.log`. Ist alles in Ordnung, steht im Popup nur eine Zeile „Alle 16 Prüfungen bestanden“.
* **Zahlenzeile** unter den Ringen — Größen ohne Limit. Das sind die mittlere Erstellungszeit, die mittlere Zahl der SQL-Abfragen und der mittlere Spitzenwert des PHP-Speichers einer Seite der Website und des Admin-Panels in der aktuellen Stunde. In der Zeile steht auch die Zahl der Besucher online. Zu Beginn einer Stunde, solange es noch keine Seiten gibt, stammen die Mittelwerte aus der vorigen Stunde. In der ersten Stunde des Tages gibt es keine vorige Stunde, und bis zur ersten Seite steht ein Strich. Die Zahlen stammen aus der Statistik der Website, die die Last jeder Seite nach Stunden aufzeichnet; denselben Verlauf nach Tagen und Stunden zeigt der Bereich „Statistik“. Die Abfragen von Cockpit und Monitor zählen nicht mit. Ist die Statistik ausgeschaltet oder gab es in der Stunde keine einzige Seite, steht statt der Mittelwerte ein Strich.
* **Live-Chip** rechts neben der Zustandszeile — das Cockpit aktualisiert sich selbst im Intervall „Live-Blöcke des Panels“ (standardmäßig 10 Sekunden), solange der Tab auf dem Bildschirm offen ist. Unter dem Mauszeiger zeigt der Chip das Intervall und das Alter der Momentaufnahme des Servers, nach der die Ringe gezeichnet sind; wächst das Alter über das Intervall hinaus, wird die Momentaufnahme nicht aktualisiert. Die Schaltfläche „Pause“ hält die Aktualisierung an, „Fortsetzen“ fragt sofort frische Daten ab.

Die Prüfungen der Lampe und ihre Schwellen. Eine Prüfung, deren Job im Scheduler noch nie gelaufen ist, ist mit einem blauen Strich und dem Befund „wartet auf den ersten Lauf“ markiert. Das kommt bei der Sicherung oder beim Selbsttest auf einer gerade installierten Website vor. Als Störung gilt eine solche Prüfung nicht, und sie zählt nicht zu den ausgelösten. Läuft der Job auch dann nicht an, löst eine Stunde nach seinem Termin die Prüfung „Scheduler“ aus.

| Prüfung | Gelb | Rot |
| --- | --- | --- |
| Verzeichnisschutz | kein Selbsttest seit mehr als 24 Stunden oder die Antwort ist unklar | ein Systemverzeichnis ist aus dem Web erreichbar |
| Installationsdatei | `setup.php` liegt im Stammverzeichnis der Website | — |
| PHP-Fehler | ab 1 in 24 Stunden in `error_php.log` | ab 100 in 24 Stunden |
| Website-Fehler | ab 1 in 24 Stunden in `error_site.log`: Störungen von Modulen, des Mailversands und der Sitemap sowie Antworten ab 500; 404, 403 und andere Antworten unter 500 zählen nicht | ab 100 in 24 Stunden |
| Dateifehler | ab 1 in 24 Stunden in `error_file.log`: Cache, Uploads, Dateioperationen | ab 100 in 24 Stunden |
| Datenbankfehler | ab 1 in 24 Stunden in `error_sql.log` | ab 10 in 24 Stunden |
| Festplatte | mehr als 75% belegt | weniger als 10% frei |
| Sicherung | älter als die Frist aus dem Formular des Jobs `dbbackup` im „Scheduler“ (standardmäßig 7 Tage), oder die Sicherung ist ausgeschaltet | keine einzige Sicherung |
| Fehlgeschlagene Anmeldungen | ab 20 fehlgeschlagenen Anmeldungen im Admin-Panel in 24 Stunden | — |
| Sicherheitsereignisse | ab 1 in 24 Stunden | — |
| Scheduler | ein eingeschalteter Job verspätet sich um mehr als eine Stunde | — |
| HTTPS | die Adresse der Website in den „Einstellungen“ beginnt nicht mit `https://` | — |
| OPcache | ausgeschaltet | — |
| PHP-Version | unter 8.5.0 | — |
| Mail | eine E-Mail wartet länger als eine Stunde in der Warteschlange | — |
| Updates | ein neues Release wurde gefunden | das Release behebt eine Sicherheitslücke |

> [!TIP]
> Die Installationsdatei, der Selbsttest der Verzeichnisse und die PHP-Version zeigen auf der Startseite keine eigenen Hinweisleisten — über sie informiert die Lampe. Ist die Lampe nicht grün, bewegen Sie den Mauszeiger darauf. Jede Zeile des Popups führt dorthin, wo sich die Ursache beheben lässt. Die Zeile „Installationsdatei“ hat keinen Link. Die Datei `setup.php` muss aus dem Stammverzeichnis der Website gelöscht werden.

---

## Für den Serveradministrator und den Entwickler

* **Aktualisierung der Seite** — das Cockpit und das Fenster des Datenverkehrs erhalten die Daten mit einer einzigen Hintergrundanfrage, die die Momentaufnahme im JSON-Format zurückgibt. Diese Anfrage verlängert die Sitzung des Administrators nicht.
* **Daten des Servers** — die Werte von Prozessor, Netzwerk und Festplatte liest die Website beim Betriebssystem. Unter Linux sind das die Dateien `/proc/cpuinfo`, `/proc/net/dev` und `/proc/diskstats`. Unter Windows ist es ein Aufruf von PowerShell pro Momentaufnahme, und er bricht nach 10 Sekunden ab, wenn das System nicht geantwortet hat. Eine solche Momentaufnahme wird nicht geschrieben, und die bisherigen Werte bleiben mit wachsendem Alter stehen.

> [!CAUTION]
> **Shared Hosting.** Auf einem Shared Hosting ist das Lesen des Ordners `/proc/` oft durch die Einstellung `open_basedir` oder die Regeln des Hosters gesperrt. Dann bleiben die Diagramme von Prozessor und Netzwerk leer (0%). Das ist eine Einschränkung des Hostings, kein Fehler der Website.

* **Eine Momentaufnahme des Servers** — die Auslastung des Prozessors, den Speicher, die Festplatte, das Netzwerk und die Betriebszeit schreibt ein einziger Prozess in die Datei `storage/logs/monitor.json`. Das Cockpit der Startseite, „Monitoring“ und die Seite der Präsentation lesen diese Datei nur. Die Momentaufnahme wird nicht öfter aktualisiert, als das Admin-Panel abfragt, also einmal pro Intervall „Live-Blöcke des Panels“, und dieses Intervall ist nicht kürzer als 10 Sekunden. Die Messung macht eine einzige Anfrage, die übrigen erhalten in dieser Zeit die bisherigen Werte. Deshalb hält die Messung andere Seiten des Admin-Panels nicht auf. Solange niemand das Admin-Panel öffnet, nimmt der Job des Schedulers „Server monitor sample“ einmal pro Minute die Momentaufnahme auf. Ist die Momentaufnahme um mehr als eine Minute älter als das Intervall des Admin-Panels, endet der Job mit einem Fehler, und das ist im „Scheduler“ zu sehen.
* **Cache der Berechnungen** — die Auswertung der Protokolle, die Größen der Ordner, die Größe der Datenbank und der Warteschlange werden eine Minute lang in Cache-Dateien der Website in `storage/cache/` gehalten. Deshalb berechnet „Monitoring“ sie nicht bei jeder Anfrage neu. Der Cache hängt nicht von PHP-Erweiterungen ab und funktioniert bei jeder Art, PHP zu starten, gleich, ob FPM, CGI oder Modul des Webservers.
