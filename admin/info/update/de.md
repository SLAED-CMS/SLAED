# Updates

Der Bereich **„Updates“** hält Ausschau nach neuen Versionen von SLAED CMS. Einmal am Tag fragt die Website den Update-Master danach — einen Dienst auf `https://slaed.net` — und zeigt die gefundene Version auf der Startseite des Admin-Panels und hier. Der Bereich ist in den Kern eingebaut: Er lässt sich nicht löschen und funktioniert auch dann, wenn alle Module der Website ausgeschaltet sind.

Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich. Er hat drei Reiter: **Home** (Abschnitt 2), **Einstellungen** (Abschnitt 7) und **Hilfe**.

> [!TIP]
> Die Website nimmt vom Master nur an, was mit dem Release-Schlüssel von SLAED signiert ist. Signiert wird auf dem Rechner des Projektinhabers, nicht auf dem Server: Selbst ein gehacktes slaed.net kann der Website kein fremdes Release unterschieben. Eine Antwort ohne gültige Signatur verwirft die Website einfach.

---

## 1. Kanäle

* **Stable — für die produktive Website.** Das Release ist bereits geprüft. Der Standardkanal; er eignet sich für jede produktive Website.
* **Beta — für eine Testkopie.** Das Release kommt früher, wird aber noch geprüft und kann Fehler enthalten. Eine Website auf dem Kanal Beta erhält sowohl Beta als auch Stable. Wählen Sie ihn nur für eine Testkopie der Website, wenn Sie eine neue Version früher sehen wollen.

Der Master rollt ein Release schrittweise aus: zuerst an einen Teil der Websites, dann an alle. Sieht ein Nachbar die neue Version schon, Ihre Website aber noch nicht, ist das der Anteil des Rollouts und kein Fehler. Hat der Master ein Release angehalten, verschwindet die gefundene Version bei der nächsten Prüfung von selbst von der Website.

---

## 2. Home

Die Seite besteht aus Fenstern. Im Fenster **Zustand** sind die Zeilen oben Angaben: links der Name, rechts der Wert. Der Zustand einer Angabe steht als farbiger Chip daneben. Ein grüner Chip bedeutet, dass alles in Ordnung ist, ein gelber verlangt Aufmerksamkeit, ein roter meldet eine Störung. Die Erklärung, was geschehen ist und was zu tun ist, steht in der Warnung unter der Liste.

* **Version** — die Nummer und der Codename des installierten Codes.
* **Kanal** — der Kanal, der auf dem Reiter **Einstellungen** gewählt ist.
* **Letzte Prüfung** — wann die Website den Master zuletzt gefragt hat. Solange sie ihn noch nie gefragt hat, steht in der Zeile „Nie“. Ist die Prüfung nicht abgeschlossen, steht daneben der Chip „Nicht abgeschlossen“ und unter der Liste eine Warnung mit dem Grund (Tabelle unten).
* **Gefundene Version** — die neue Version, die der Master dieser Website anbietet, oder „Keine neuere Version“.
* **Signaturprüfung** — womit die Website Signaturen prüft: mit der PHP-Erweiterung `sodium` oder, wenn sie fehlt, mit der eigenen Klasse `Signature`. Das Ergebnis ist dasselbe, die Klasse ist nur langsamer (Bruchteile einer Sekunde pro Prüfung).
* **Archivleser** — womit die Website das Archiv eines Releases lesen wird: `ZipArchive` (die Erweiterung `zip`) oder `PharData` (die Erweiterungen `phar` und `zlib`). Fehlt beides, steht in der Zeile der rote Chip „Keine“ und unter der Liste eine Warnung. Die Schaltfläche **Herunterladen** und das Formular **Archiv hochladen** werden dann nicht gezeigt, und es bleibt der manuelle Weg (Abschnitt 9).
* **Installations-ID** — 32 zufällige Zeichen, an denen der Master die Websites unterscheidet. Sie entsteht bei der Installation und wird nicht aus der Adresse, dem Namen oder den Daten der Website abgeleitet. Die Schaltfläche rechts kopiert sie. **Nennen Sie sie, wenn Sie dem Support schreiben**: Der Master kann dann gerade Ihrer Website mit einem persönlichen Hinweis antworten. Eine Website, die an eine andere Adresse kopiert wird, erhält von selbst eine neue ID.
* **Letztes Rollback** — vorhanden, wenn eine Installation gescheitert und zurückgerollt worden ist oder wenn Sie zur vorherigen Version zurückgekehrt sind. Die Zeile nennt, von welcher Version zu welcher und wann. Im Chip steht „Vorherige Version wiederhergestellt“ oder „Installation gescheitert“, und dann steht unter der Liste, in welchem Schritt und warum (Abschnitt 6). Ein Rollback, das Sie mit dem Rettungscode oder mit der Datei `rescue.now` gestartet haben, erscheint mit demselben Chip „Installation gescheitert“. Die Zeile verschwindet, wenn die nächste Installation beginnt.
* **Letzte Installation** — vorhanden nach einer erfolgreichen Installation aus dem Admin-Panel. Die Zeile nennt, von welcher Version zu welcher und wann die Installation lief. Der Chip zeigt, was die Selbstprüfung ergeben hat (Abschnitt 5). Das ist „Die Website antwortet“, „Die Website antwortet nicht (Code …)“ oder „Keine Selbstprüfung“ mit einer Warnung unter der Liste. Daneben stehen **Zur vorherigen Version zurückkehren**, solange die Sicherung dieser Installation aufbewahrt wird, und **Alles in Ordnung**, wenn die Website sich nicht selbst prüfen konnte.
* **Paket** — nur vorhanden, wenn eine neue Version gefunden ist: ihre Nummer, welches Archiv die Website nimmt (Abschnitt 3) und seine Größe. Ist das Paket bereit, kommen die Zeit des Entpackens und der grüne Chip „Entpackt, Dateien: …“ hinzu.
* **Balken „Paket“** — vorhanden nach einem abgebrochenen Download, steht über der Liste: wie viel von der Größe des Archivs heruntergeladen ist.
* **Speicherplatz** — ein Balken über der Liste: wie viel Platz der Download braucht und wie viel frei ist (Abschnitt 3). Reicht der Platz nicht, steht daneben, wie viel freizugeben ist, und die Schaltfläche **Herunterladen** fehlt.
* **Letzte Ablehnung** — wann die Website zuletzt ein Archiv nicht angenommen hat, mit dem roten Chip „Archiv nicht angenommen“. Der Code des Grundes (Tabelle in Abschnitt 3) steht in der Warnung unter der Liste. Betrifft die Ablehnung einen einzelnen Eintrag des Archivs, steht dort auch sein Name. Die Zeile verschwindet, sobald ein Download oder ein Hochladen gelingt.
* **Integrität** — das Ergebnis des letzten Klicks auf **Dateien abgleichen** (Abschnitt 4). Solange die Dateien noch nie abgeglichen wurden, steht in der Zeile „Nie“. Nach einem Abgleich stehen darin die Zeit und ein Chip. „Dateien unverändert“ bedeutet, dass die mitgelieferten Dateien nicht verändert sind und es keine überzähligen PHP-Dateien gibt. „Befunde“ bedeutet, dass unter der Tabelle Listen der Befunde stehen. „Keine Dateiliste“ bedeutet, dass die Website nicht aus einem Release-Archiv installiert wurde, das erklärt die Warnung unter der Liste.

Die Schaltflächen der Zeile **Optionen** tun Verschiedenes und heißen deshalb auch verschieden:

* **Dateien abgleichen** — vergleicht die Dateien, die auf der Website liegen, mit der Dateiliste des installierten Releases und sucht veränderte, fehlende und fremde PHP-Dateien (Abschnitt 4). Sie verbindet sich nicht mit dem Server von SLAED und ändert nichts.
* **Nach Updates suchen** — fragt den Master (den Server `slaed.net`) sofort, ob es eine neue Version gibt, ohne die tägliche Prüfung abzuwarten. Sie funktioniert auch, wenn die tägliche Prüfung ausgeschaltet ist. Das Ergebnis steht in den Zeilen **Letzte Prüfung** und **Gefundene Version**.
* **Herunterladen** — vorhanden, wenn eine neue Version gefunden ist: lädt ihr Archiv von `https://slaed.net` herunter (Abschnitt 3). Wurde der Download abgebrochen, heißt die Schaltfläche **Download fortsetzen** und lädt ab der Abbruchstelle weiter.
* **Probeinstallation** — steht anstelle von **Herunterladen**, wenn das Paket bereits entpackt ist: zeigt alles, was die Installation tun wird, ohne etwas zu ändern (Abschnitt 5).

Die Schaltflächen stehen in einer Reihe, die blaue als letzte, rechts. Es gibt nur eine blaue Schaltfläche auf dem Bildschirm, und das ist **Herunterladen**. Ist das Paket entpackt, ist es **Installieren** im Fenster darunter. Nach der Installation, solange die Website ihre Funktion nicht bestätigt hat, ist es **Alles in Ordnung**. Gibt es nichts zu erwarten, ist es **Nach Updates suchen**. Grüne Schaltflächen prüfen nur und ändern nichts, die rote **Zur vorherigen Version zurückkehren** lässt sich nicht rückgängig machen.

Die Seite folgt den Schritten **Nach Updates suchen** → Release gefunden → **Herunterladen** oder Fenster **Archiv hochladen** → Fenster **Installieren**. Das Fenster **Archiv hochladen** mit dem Formular erscheint weiter unten, wenn der Master ein Release angeboten hat. Das ist derselbe Weg, nur laden Sie das Archiv selbst herunter (Abschnitt 3). Solange es kein Release gibt oder die Prüfung fehlgeschlagen ist, gibt es nichts hochzuladen und kein Fenster. Ist das Paket bereits entpackt, steht an seiner Stelle das Fenster **Installieren** mit der Berechnung des Platzes und der Schaltfläche (Abschnitt 5).

**Banner.** Die gefundene Version erscheint als Banner „Version … von SLAED CMS ist verfügbar“ hier und auf der Startseite des Admin-Panels. Es sieht nur ein Administrator mit vollem Zugriff. Im Banner stehen zwei Links: **Versionshinweise** öffnet die Seite des Releases auf GitHub, **Updates** führt in diesen Bereich. Ein **rotes** Banner bedeutet, dass das Release Sicherheitslücken behebt — es sollte so bald wie möglich installiert werden.

**Hinweise des Masters** — kurze Mitteilungen des Projektinhabers. Er schreibt sie an alle Websites, an Websites bestimmter Versionen oder persönlich an Ihre Website. Auch sie sind signiert, deshalb lassen sie sich nicht fälschen. Der Text wird so gezeigt, wie er ist, ohne Formatierung. Zum Link wird nur eine Adresse auf `https://slaed.net/` oder `https://github.com/SLAED-CMS/`, jede andere bleibt Text. Ist die Sprache des Admin-Panels Russisch, erscheint ein Hinweis auf Russisch, bei jeder anderen Sprache auf Englisch. Die Schaltfläche **Ausblenden** entfernt einen Hinweis nur auf Ihrer Website — der Master erfährt davon nichts. Ein Hinweis, den der Master zurückgezogen hat oder dessen Frist abgelaufen ist, verschwindet von selbst.

### Warum die Prüfung nicht abgeschlossen wurde

Das Banner nennt den Grund in Worten und sagt, was zu tun ist. Die Tabelle enthält dieselben Gründe, in der ersten Spalte ihren internen Code. Kennt das Admin-Panel einen Grund nicht, zeigt das Banner diesen Code.

| Grund | Was geschehen ist | Was zu tun ist |
|---|---|---|
| `master` | der Master hat nicht oder mit einem Fehler geantwortet | nichts: Die nächste Prüfung ist morgen. Ist das immer so, verbietet der Hoster der Website ausgehende HTTPS-Anfragen (`allow_url_fopen`, Firewall) — fragen Sie den Support des Hosters |
| `size` | die Antwort des Masters ist größer als 1 MB | nichts: Die Website hat die Antwort vollständig verworfen |
| `sign` | die Signatur des angebotenen Releases ist ungültig | nichts installieren und an den SLAED-Support schreiben |
| `format` | das Release ist signiert, aber anders aufgebaut, als die Website erwartet | an den SLAED-Support schreiben |
| `channel` | der Master hat ein Release eines anderen Kanals angeboten | den Kanal auf dem Reiter **Einstellungen** prüfen |
| `stale` | das angebotene Release ist älter als ein bereits gesehenes | nichts: So schützt sich die Website davor, dass ein neues Angebot durch ein altes ersetzt wird |
| `expired` | die Frist des Angebots ist abgelaufen | nichts: Der Master erneuert das Angebot |
| `write` | die Website konnte keine Dateien in `storage/update/client/` schreiben | PHP das Schreibrecht für diesen Ordner geben |

---

## 3. Herunterladen und Archiv hochladen

Jedes Release hat zwei Archive: das **Vollarchiv** und das **Delta** — nur die Dateien, die sich seit der vorigen Version geändert haben. Eine Website, die genau auf der Version steht, von der aus das Delta gebaut ist, nimmt das Delta; jede andere das Vollarchiv. In der Zeile **Paket** steht, welches der beiden.

**Herunterladen.** Die Website lädt das Archiv nur von `https://slaed.net` herunter, über HTTPS und ohne Weiterleitungen. Der Master erfährt aus der Anfrage nur die Versionsnummer und die Art des Archivs. Eine Anfrage lädt höchstens 40 Sekunden lang (oder die Hälfte von `max_execution_time`, wenn diese kleiner ist), damit der Hoster sie nicht mittendrin abbricht. Reicht die Zeit nicht, schreibt die Seite „X von Y heruntergeladen“, und die Schaltfläche **Download fortsetzen** lädt an derselben Stelle weiter. Ist das Archiv vollständig heruntergeladen, bleibt in dieser Anfrage aber keine Zeit zum Entpacken, schreibt die Seite dasselbe. Klicken Sie noch einmal auf **Download fortsetzen**, und die Website entpackt das Archiv. Ist das Paket bereit, antwortet die Seite „Version … ist heruntergeladen, geprüft und entpackt.“ Das Heruntergeladene liegt in `storage/update/client/tmp/`.

**Archiv hochladen.** Das Archiv können Sie selbst herunterladen — zum Beispiel von der Seite des Releases auf GitHub — und mit dem Formular hochladen. Das Fenster mit dem Formular steht nur bei einem gefundenen Release auf der Seite, deshalb klicken Sie zuerst auf **Nach Updates suchen**. Vor der Annahme **fragt die Website den Master erneut**. Die Website nimmt die Datei nur an, wenn sie Byte für Byte (Größe und SHA-256) mit dem Vollarchiv oder dem Delta des Releases übereinstimmt, das der Master **jetzt** anbietet. Deshalb:

* ein Release, das der Master angehalten hat, lässt sich auch mit einem Archiv von GitHub nicht installieren;
* ist der Master nicht erreichbar, ist das Hochladen gesperrt — versuchen Sie es später erneut;
* ein Delta nimmt nur eine Website an, die auf seiner Ausgangsversion steht; alle anderen brauchen das Vollarchiv.

Die Größe der Datei begrenzen die PHP-Einstellungen des Hosters `upload_max_filesize` und `post_max_size` — sie stehen im Hinweistext des Formulars. Ist das Archiv größer, lässt es sich nicht hochladen: Verwenden Sie die Schaltfläche **Herunterladen**.

**Was mit dem Archiv geschieht.** Ein heruntergeladenes oder hochgeladenes Archiv prüft die Website selbst in dieser Reihenfolge, und jede Ablehnung hält alles an:

1. die Größe und die Prüfsumme des Archivs (SHA-256) werden mit dem signierten Angebot des Masters verglichen;
2. vor dem Entpacken sieht die Website die Dateiliste des Archivs durch und lehnt das ganze Archiv ab, wenn auch nur ein Eintrag gefährlich ist (Tabelle unten);
3. das Archiv wird in einen temporären Ordner innerhalb von `storage/update/client/` entpackt, auf der Website selbst ändert sich dabei nichts;
4. jede entpackte Datei wird mit der Dateiliste des Releases verglichen, die im Archiv selbst liegt. Beim Vollarchiv müssen alle Dateien der Liste vorhanden sein. Beim Delta müssen die fehlenden Dateien mit den bereits installierten übereinstimmen;
5. das Archiv wird gelöscht, das entpackte Paket wartet auf die Installation.

Solange der Download oder das Entpacken läuft, erhält ein zweiter Klick die Ablehnung `busy`. Hat der Master das Release angehalten oder eine andere Version angeboten, löscht die Website bei der nächsten Prüfung selbst das für die frühere Version Heruntergeladene und Entpackte.

**Speicherplatz.** Der Download braucht: Archiv + entpacktes Paket + 10 % Reserve (mindestens 50 MB); der bereits heruntergeladene Teil wird abgezogen. Die Größen stammen aus dem signierten Angebot, der freie Platz vom Datenträger, auf dem `storage/update/` liegt. Meldet der Hoster den freien Platz nicht, schreibt die Seite nur „Der Download braucht …“, und der Download läuft ohne Prüfung — einen Fehler beim Schreiben zeigt die Website dann als `write`.

**Geänderte Dateien.** Nach dem Entpacken vergleicht die Website die Dateien auf dem Datenträger mit der Liste der **installierten** Version (`storage/update/files.json` der Website). Unter der Tabelle zählt sie diejenigen auf, die auf der Website geändert sind und vom Release ersetzt werden. Ihre Änderungen darin gehen bei der Installation verloren — übertragen Sie sie vorher. Die Einstellungsdateien `config/` und `public/robots.txt` sind Dateien der Website, sie kommen nie in diese Liste. Sprachdateien und die Dateien der Themes `admin` und `aurora` stehen ebenfalls nicht in dieser Liste. Das Release ersetzt sie ohne Nachfrage vollständig, und die alten Dateien bleiben in der Sicherung der Installation. Davor warnen die Seite „Spracheditor“ und der Reiter „Theme“ des Datei-Managers. Wurde die Website nicht aus einem Release-Archiv installiert (zum Beispiel aus git), fehlt die Datei der Liste. Dann warnt die Seite, dass alte Dateien beim Update nicht gelöscht und geänderte nicht erkannt werden.

### Warum das Archiv nicht angenommen wurde

| Grund | Was geschehen ist | Was zu tun ist |
|---|---|---|
| `offer` | der Master bietet gerade kein Release an, oder die hochgeladene Datei ist weder das Vollarchiv noch das Delta des angebotenen Releases | auf **Nach Updates suchen** klicken; genau das Archiv hochladen, dessen Nummer in der Zeile **Paket** steht |
| `delta` | ein Delta wurde hochgeladen, die Website steht aber nicht auf seiner Ausgangsversion | das Vollarchiv hochladen |
| `master` | der Master ist nicht erreichbar oder hat das Archiv nicht ausgeliefert (das Release wurde gerade angehalten) | später erneut versuchen |
| `sign`, `format`, `stale`, `expired`, `channel` | beim Hochladen des Archivs ist die erneute Prüfung beim Master fehlgeschlagen (Abschnitt 2) | wie in der Tabelle von Abschnitt 2 |
| `reader` | weder `zip` noch `phar` mit `zlib` ist vorhanden | den Hoster bitten, die Erweiterung `zip` einzuschalten, oder manuell aktualisieren (Abschnitt 9) |
| `space` | der Speicherplatz reicht nicht | so viel freigeben, wie unter dem Balken **Speicherplatz** genannt ist |
| `busy` | ein Download oder ein Entpacken läuft bereits | warten und die Seite neu laden |
| `upload` | die Datei ist nicht angekommen: größer als `upload_max_filesize` oder `post_max_size`, oder nicht gewählt | eine Datei wählen oder die Schaltfläche **Herunterladen** verwenden |
| `size` | das Archiv hat eine andere Größe als signiert, oder der Master hat mehr geschickt | erneut herunterladen; wiederholt es sich, an den SLAED-Support schreiben |
| `hash` | der SHA-256 des Archivs stimmt nicht mit dem signierten überein | erneut herunterladen; wiederholt es sich, wurde das Archiv unterwegs ausgetauscht — an den SLAED-Support schreiben |
| `write` | die Website konnte nicht in `storage/update/client/` schreiben | PHP das Schreibrecht für diesen Ordner geben und den Speicherplatz prüfen |
| `zip` | das Inhaltsverzeichnis des Archivs ist beschädigt, verschlüsselt, im Format ZIP64, oder es enthält zwei Dateien mit demselben Namen | erneut herunterladen |
| `path` | ein Eintrag mit absolutem Pfad, `..`, Backslash, Laufwerksbuchstaben, außerhalb der Ordner des Lieferumfangs oder unter `storage/update/client/` und `storage/update/master/` | nichts installieren und an den SLAED-Support schreiben: Ein signiertes Archiv kann so nicht aussehen |
| `link` | ein Eintrag ist ein symbolischer Link oder eine Spezialdatei | wie `path` |
| `usize` | der entpackte Umfang ist größer als der signierte (Archivbombe) | wie `path` |
| `entry` | ein Eintrag hat mehr oder weniger Bytes geliefert, als im Inhaltsverzeichnis angegeben | erneut herunterladen |
| `list` | das Entpackte stimmt nicht mit der Dateiliste des Releases überein | erneut herunterladen; beim Delta das Vollarchiv hochladen |

Neben dem Code steht der Name des Eintrags im Archiv, wenn die Ablehnung einen davon betrifft.

---

## 4. Dateien abgleichen

Die Schaltfläche **Dateien abgleichen** vergleicht die Dateien der Website mit der Liste des Lieferumfangs `storage/update/files.json` — jedes Release-Archiv legt sie ab — und sucht, was nicht zum Lieferumfang gehört:

* **Auf dieser Website geänderte ausgelieferte Dateien** — der SHA-256 der Datei stimmt nicht mit der Liste überein. Das ist Ihre Änderung, die Änderung eines Entwicklers — oder ein Einbruch.
* **Auf dieser Website fehlende ausgelieferte Dateien** — eine Datei aus der Liste wurde gelöscht. Am Ende der Installation löscht der Installer `public/setup.php` und den Ordner `setup/`, deshalb gilt ihr Fehlen nicht als Befund.
* **PHP-Dateien, die kein Release ausliefert** — Dateien `.php` (und `.php5`, `.php7` usw.), `.phtml`, `.phar` in den Ordnern `admin/`, `core/`, `lang/` und `public/`, die nicht in der Liste stehen. In diesen Ordnern darf die Website keine eigenen PHP-Dateien haben: Eine solche Datei ist das erste Anzeichen eines Einbruchs (Webshell).

Die Einstellungsdateien `config/` und `public/robots.txt` ändert die Website selbst, deshalb werden sie nicht abgeglichen. Sprachdateien und die Themes `admin` und `aurora` werden abgeglichen. Eine Änderung im Bereich „Spracheditor“ oder auf dem Reiter „Theme“ des Datei-Managers erscheint hier als geänderte mitgelieferte Datei. Der Zugang zum Admin-Panel, der bei der Installation oder im Bereich „Sicherheit“ umbenannt wurde, wird unter seinem neuen Namen als mitgelieferte `public/admin.php` abgeglichen. Module, Blöcke und Themes von Drittanbietern gehören nicht zum Lieferumfang und werden nicht geprüft. Einen Ordner, den PHP nicht lesen kann, überspringt die Prüfung.

Jede Liste unter der Tabelle zeigt die ersten 100 Dateien, die übrigen sind nur gezählt, mit der Zeile „und … weitere“.

Wurde die Website nicht aus einem Release-Archiv installiert (aus git), gibt es keine Liste und nichts zu prüfen — das sagt die Seite auch. Änderungen in Dateien korrigiert niemand von selbst: Vergleichen Sie die gefundene Datei mit derselben Datei aus dem Archiv Ihrer Version und entscheiden Sie, woher die Änderung stammt. Löschen Sie eine fremde PHP-Datei und ändern Sie die Passwörter der Administratoren und der Datenbank.

---

## 5. Installation

Ist das Paket heruntergeladen, geprüft und entpackt, erscheint unter dem Fenster **Zustand** das Fenster **Installieren** und neben **Nach Updates suchen** die Schaltfläche **Probeinstallation**.

Die **Probeinstallation** schließt nichts, schreibt nichts und verschiebt nichts. Sie durchläuft dieselbe Vorprüfung wie die Installation und zeigt:

* das Ergebnis: „Die Vorprüfung ist bestanden“ oder „Die Installation kann nicht starten“ mit dem Code des Grundes (Tabelle unten);
* den Speicherplatz: wie viel nötig und wie viel frei ist (Berechnung unten);
* welche Dateien **ersetzt**, **hinzugefügt** und **gelöscht** werden und welche davon **auf dieser Website geändert** sind;
* welche **Optionen der Einstellungen** in den Dateien `config/` **ergänzt** werden;
* welche **Datenbankschritte ausgeführt** werden — nach Versionen, mit der Markierung `SQL`, `PHP` oder „kein Schritt, nur die Markierung der Version“;
* die Dateien und Ordner, für die PHP **kein Schreibrecht** hat.

Die Installation wendet danach genau diese Liste an. Listen mit mehr als 100 Zeilen zeigen die ersten 100 und die Zahl der übrigen.

Beide Häkchen des Fensters **Installieren** betrachtet die Probeinstallation als gesetzt. Deshalb nennt sie die Gründe `changed` und `free` nicht, sondern zeigt die geänderten Dateien und den Speicherplatz im Bericht. Von mehreren Gründen einer Ablehnung nennt die Seite den ersten.

**Speicherplatz.** Das Fenster **Installieren** schreibt zum Beispiel „Die Installation braucht 140 MB, frei sind 900 MB – die Sicherung der letzten Installation (60 MB) wird zuerst gelöscht“. Nötig ist Platz für den Dump der Datenbank (Umfang der Tabellen der Website × 1,2) plus 10 % Reserve, mindestens 50 MB. Liegen der Ordner des Pakets oder der Ordner der Sicherungen auf einem anderen Datenträger als die Website, lassen sich die Dateien nicht durch Umbenennen verschieben — dann kommen die alten und die neuen Dateien zur Berechnung hinzu. Die Sicherung der letzten Installation wird zu Beginn der neuen gelöscht, deshalb gilt ihr Platz als frei. Reicht der Platz nicht, ist die Schaltfläche **Installieren** inaktiv, und der Block sagt, wie viel freizugeben ist. Meldet der Hoster den freien Platz nicht, schreibt der Block nur „Die Installation braucht …“ und bittet, **Der freie Speicher ist von Hand geprüft** anzukreuzen.

**Häkchen.** Ersetzt das Release Dateien, die auf der Website geändert sind (Abschnitt 3, „Geänderte Dateien“), beginnt die Installation nur mit dem Häkchen **Auf der Website geänderte Dateien überschreiben**. Ihre Änderungen in diesen Dateien gehen verloren; die alten Dateien bleiben in der Sicherung der Installation. Die Liste berechnet die Website bei jedem Klick auf **Installieren** neu, nach dem jetzigen Stand der Dateien: Auch eine Änderung, die erst nach dem Entpacken gemacht wurde, hält die Installation auf, und die Liste unter der Tabelle wird aktualisiert. Das Vollarchiv ersetzt auch eine auf der Website geänderte Datei, die das Release selbst nicht geändert hat — eine solche Datei steht ebenfalls in der Liste.

**Rettungscode.** Nach dem Klick auf **Installieren** zeigt die Seite einmal den **Rettungscode** — fünf Gruppen zu je vier Zeichen. **Notieren Sie ihn.** Auf dem Server liegt nur sein Hash, ein zweites Mal lässt sich der Code nicht anzeigen. Der Code wird gebraucht, wenn die Installation so abbricht, dass sich das Admin-Panel nicht öffnet (Abschnitt 6). Die Schaltfläche **Installation starten** unter dem Code schließt die Website und startet die Installation. Die Bestätigung gilt 30 Minuten und nur einmal. Auf einen Klick nach dieser Frist oder einen zweiten Klick antwortet die Seite „Die Bestätigung ist abgelaufen oder schon verwendet – beginnen Sie neu.“ Klicken Sie dann noch einmal auf **Installieren** und notieren Sie den neuen Code.

### Wie die Installation abläuft

Die Installation läuft in Schritten, jeder ist eine eigene kurze Anfrage, deshalb bricht das Zeitlimit des Hosters sie nicht ab. Die Seite geht von selbst zum nächsten Schritt über und schreibt, was gerade geschieht, zum Beispiel „Step 5 of 9: files, 340 of 2500“. Diese Seiten erscheinen ohne Admin-Panel und ohne Theme, auf Englisch. Der Grund ist, dass es in dieser Zeit auf dem Server weder einen vollständigen alten noch einen vollständigen neuen Kern gibt. Geht die Seite nicht von selbst weiter, klicken Sie auf ihr auf den Pfeil **Continue**. Die Überschriften dieser Seiten sind in der Tabelle von Abschnitt 6 übersetzt.

1. **Vorprüfung, die Website ist noch offen.** Die Signatur und der SHA-256 des Pakets wurden schon beim Entpacken geprüft. Geprüft werden die PHP-Version, die das Release verlangt, und die Version der Website, von der aus sich das Release installieren lässt. Danach werden das Schreibrecht für jede Datei und jeden Ordner, der freie Speicherplatz, das Häkchen für geänderte Dateien, opcache und die Rechte der Datenbank geprüft.
2. **Rettungscode.** Er wird einmal gezeigt.
3. **Die Website wird geschlossen.** Die Datei `storage/update/client/apply.lock` entsteht. Solange sie da ist, antworten die Website, der Pseudo-Cron, `setup.php` und das Admin-Panel selbst mit `503` und der statischen Seite `public/error.html`, und die API (`/api/`) antwortet mit `503` in JSON mit dem Code `maintenance`. Der Scheduler startet keinen einzigen Job. Durch kommen nur die Anfragen dieser Installation (sie haben ein eigenes Token) und das Rollback-Formular. Die Sicherung der letzten Installation wird gelöscht.
4. **Sicherung der Datenbank.** Die Tabellen der Website, also die Tabellen mit ihrem Präfix, werden portionsweise nach `storage/backup/update/<alt>-<neu>/dump/` kopiert. Tabellen anderer Programme in derselben Datenbank bleiben unberührt.
5. **Dateien.** Jede zu ersetzende und zu löschende Datei wandert in die Sicherung der Installation, und die neue aus dem Paket tritt an ihre Stelle. Die Dateien werden verschoben, nicht kopiert, deshalb wird kaum Platz gebraucht. Die Dateien, über die die Website geöffnet wird (`public/*.php`), und die Hilfsdateien der Installation selbst wandern zuletzt. Der Zugang zum Admin-Panel kommt unter dem Namen an seinen Platz, den er auf Ihrer Website hat, und ein nach der Installation gelöschtes `public/setup.php` kehrt nicht zurück. Vor jeder Portion wird der Platz erneut geprüft.
6. **Der neue Kern im Minimalmodus.** Eine Kopie von `config/` kommt in die Sicherung der Installation, danach werden die Datenbankschritte der neuen Version ausgeführt. Nach ihnen werden die neuen Optionen in den Dateien `config/` ergänzt.
7. **Bereinigung.** Gelöscht werden der zusammengestellte Cache der Einstellungen `config/local.php` und der Cache der Seiten und Ressourcen. Der opcache wird zurückgesetzt.
8. **Die Website wird geöffnet.** Die neue `core/rescue.php` kommt an ihren Platz, das entpackte Paket und die Hilfsdateien der Installation werden gelöscht, `apply.lock` wird entfernt.
9. **Selbstprüfung.** Die Seite **Updates** ruft von der Website ihre Startseite und `/api/v1/system/ping` ab. Die Anfragen kommen mit dem User-Agent `SLAED/<version> (Self-check)`, deshalb zählen die Statistik und die „Beobachtung“ sie nicht. Der Chip der Zeile **Letzte Installation** zeigt eine von drei Antworten. „Die Website antwortet“ bedeutet, dass alles in Ordnung ist. Bei „Die Website antwortet nicht (Code …)“ kehren Sie zur vorherigen Version zurück (Abschnitt 6) und schreiben Sie an den Support. „Keine Selbstprüfung“ bedeutet, dass die Website sich nicht selbst erreichen konnte, weil manche Hoster einer Website nicht erlauben, sich selbst abzufragen. Öffnen Sie die Website dann in einem neuen Tab, sehen Sie sie sich an und klicken Sie auf **Alles in Ordnung** oder **Zur vorherigen Version zurückkehren**. Die Version selbst wird nicht zurückgerollt, die Entscheidung liegt bei Ihnen.

Gewöhnlich dauert die Installation einige Sekunden bis ein paar Minuten; am längsten dauert die Sicherung einer großen Datenbank.

**Wenn sich der Browser geschlossen hat oder eine Anfrage abgebrochen ist.** Die Installation geht nicht verloren: Sie steht bei dem Schritt, bei dem sie verlassen wurde, und die Website ist geschlossen. Rufen Sie die Adresse der Website mit `?rescue` am Ende auf (zum Beispiel `https://example.com/?rescue`) und geben Sie den Rettungscode ein. Mit dem Pfeil wird die Installation an der Abbruchstelle **fortgesetzt**, mit dem Kreispfeil wird sie **zurückgerollt** (Abschnitt 6). Ist nur eine Anfrage abgebrochen und das Fenster offen, genügt es, die Seite neu zu laden — die Installation setzt denselben Schritt fort.

### Warum die Installation nicht startet

| Grund | Was geschehen ist | Was zu tun ist |
|---|---|---|
| `stage` | es gibt kein Paket, oder es gehört zu einer anderen Version | das Archiv erneut herunterladen oder hochladen (Abschnitt 3) |
| `lock` | eine Installation läuft bereits | ihr Ende abwarten oder den Rettungscode verwenden |
| `php` | die PHP-Version ist niedriger als die vom Release verlangte (daneben die nötige) | den Hoster bitten, PHP zu aktualisieren |
| `min` | die Website ist zu alt für dieses Release: Zuerst ist eine Zwischenversion nötig (daneben, ab welcher es geht) | über eine Zwischenversion oder auf dem manuellen Weg aktualisieren |
| `deny` | PHP hat kein Schreibrecht für eine Datei oder einen Ordner (daneben der erste davon; die ganze Liste in der **Probeinstallation**) | PHP das Schreibrecht für die genannten Dateien und Ordner geben, einschließlich `storage/backup/` |
| `changed` | das Release ersetzt Dateien, die auf der Website geändert sind, und das Häkchen fehlt (daneben, wie viele solcher Dateien es gibt) | die eigenen Änderungen übertragen und **Auf der Website geänderte Dateien überschreiben** ankreuzen |
| `opcache` | opcache prüft Änderungen an Dateien nicht (`validate_timestamps` = 0), und das Zurücksetzen ist der Website verboten (`opcache.restrict_api`) — der neue Kern würde alten Code ausführen | den Hoster bitten, `opcache_reset()` zu erlauben oder `validate_timestamps` einzuschalten; sonst der manuelle Weg |
| `grant` | dem Datenbankbenutzer fehlen Rechte für Sicherung und Wiederherstellung (daneben, welche: `SELECT`, `INSERT`, `CREATE`, `DROP`, `REFERENCES`) | die Rechte im Hosting-Panel vergeben |
| `space` | der Speicherplatz reicht nicht | so viel freigeben, wie im Block **Installieren** genannt ist |
| `free` | der Hoster meldet den freien Platz nicht, und das Häkchen fehlt | den Platz im Hosting-Panel prüfen und **Der freie Speicher ist von Hand geprüft** ankreuzen |
| `config` | eine Einstellungsdatei der Website oder des Pakets ist anders aufgebaut, als die Zusammenführung erwartet (daneben, welche). Das Wort `shape` vor dem Namen bedeutet eine Datei der Website, das Wort `pack` eine Datei des Pakets | die genannte Datei `config/` prüfen. Die Datei der Website darf nicht aus dem Lieferumfang einer alten Version überschrieben worden sein |
| `back` | die Sicherung der Installation ließ sich nicht anlegen, oder dem Paket fehlt das Ausführungsskript `core/apply.php`. Bei der Rückkehr zur vorherigen Version bedeutet das, dass die Sicherung der Installation gelöscht oder unvollständig ist | PHP das Schreibrecht für `storage/backup/` geben und das Paket erneut herunterladen. Ohne Sicherung der Installation ist eine Rückkehr nur aus der eigenen Sicherung möglich |
| `run` | die Kopie des Ausführungsskripts der Installation stimmt nicht mit dem Paket überein | das Paket erneut herunterladen |
| `write` | die Website konnte die Hilfsdateien der Installation nicht in `storage/update/client/` schreiben | PHP das Schreibrecht für diesen Ordner geben |
| `offer`, `sign`, `expired`… | die gefundene Version wird nicht mehr durch eine Signatur bestätigt (Abschnitt 2) | auf **Nach Updates suchen** klicken |

Die Seite nennt einen Grund — den ersten in der Reihenfolge der Prüfung. Beheben Sie ihn und klicken Sie erneut auf **Installieren**. Gibt es einen weiteren Grund, nennt die Seite ihn.

---

## 6. Rollbacks

Ein Rollback setzt **die Dateien, die Einstellungen `config/` und die Datenbank** auf den Stand vor der Installation zurück und endet mit dem Leeren der Caches: `config/local.php`, des Caches der Seiten und Ressourcen, opcache. Das alte Theme erhält wieder seine CSS und JS. Auch ein Rollback läuft in Schritten, mit eigenen Seiten auf Englisch, und hält die Website ebenfalls bis zum Ende geschlossen.

**Automatisch.** Scheitert einer der Schritte 5–8, rollt die Installation sich selbst zurück. Das geschieht, wenn eine Datei nicht verschoben wurde, der Platz ausging, ein Datenbankschritt abbrach oder die Einstellungen nicht ergänzt wurden. Das Rollback stellt die Datenbank aus dem Dump wieder her, wenn die Datenbankschritte schon begonnen haben. Danach stellt es `config/` samt den Markierungen der Datenbankschritte wieder her, sonst würde eine erneute Installation einen Schritt überspringen. Zuletzt kehren die Dateien zurück. Die Zeile **Letztes Rollback** nennt den Schritt und den Grund; bei der nächsten Prüfung meldet die Website dem Master die Version und die Nummer des Schritts — nur diese zwei Zahlen. Scheitert die Sicherung der Datenbank (Schritt 4), ist noch nichts angerührt: Der unvollständige Dump wird gelöscht, die Website wird geöffnet, das Paket bleibt für einen neuen Versuch.

**Mit dem Rettungscode.** Öffnet sich das Admin-Panel nicht, rufen Sie die Adresse der Website mit `?rescue` am Ende auf und geben Sie den Code ein, der vor der Installation gezeigt wurde. Den Code können Sie mit Bindestrichen und Leerzeichen oder ohne sie eingeben, in beliebiger Groß- und Kleinschreibung. Der Pfeil setzt die abgebrochene Installation fort, der Kreispfeil rollt sie zurück. Hat das Rollback schon begonnen, setzen beide Pfeile das Rollback fort. Ein falscher Code wird nicht angenommen. Das Rollback-Formular zeigt die frühere Version der Website, nicht das neue Paket: Die Installation ersetzt diesen Teil erst in Schritt 8. Deshalb kann ein misslungenes Paket sein eigenes Rollback nicht zerstören.

**Ohne Code — die Datei `rescue.now`.** Ist der Code verloren, legen Sie per FTP eine leere Datei `storage/update/client/rescue.now` ab und öffnen Sie eine beliebige Seite der Website. Der Zugang per FTP beweist bereits, dass Sie der Inhaber sind, deshalb beginnt das Rollback sofort; nach dem Rollback löscht sich die Datei selbst.

Das Rollback löscht die Sicherung der Installation und das entpackte Paket, auf welchem der drei Wege es auch begonnen hat. Um die Installation zu wiederholen, laden Sie das Archiv erneut herunter oder hoch (Abschnitt 3). Das Paket bleibt nur dann erhalten, wenn die Sicherung der Datenbank in Schritt 4 von selbst gescheitert ist.

**Zur vorherigen Version zurückkehren.** Nach einer erfolgreichen Installation stellt die Schaltfläche in der Zeile **Letzte Installation** die Dateien, `config/` und die Datenbank der Version wieder her, die davor installiert war. Die Schaltfläche funktioniert, solange die Sicherung der Installation aufbewahrt wird (Einstellung **Sicherung der letzten Installation für die Rückkehr behalten**, Abschnitt 7). Vor der Rückkehr warnt die Seite und zeigt einen eigenen Rettungscode. Die Rückkehr startet die rote Schaltfläche **Zurückkehren** unter dem Code. Wie bei der Installation gilt die Bestätigung 30 Minuten und nur einmal. **Alles, was sich nach der Installation in der Datenbank und in den Einstellungen geändert hat, geht verloren**: neue Beiträge, Benutzer, Kommentare, gespeicherte Einstellungen. Die Sicherung wird dabei verbraucht; die nächste Installation legt eine neue an.

### Der Grund in der Zeile „Letztes Rollback“

Die Warnung unter der Liste schreibt „Die Installation scheiterte in Schritt … und wurde zurückgerollt (…).“ In den Klammern stehen der Code des Grundes und, falls vorhanden, der Text des Fehlers.

| Grund | Schritt | Was geschehen ist |
|---|---|---|
| `dump` | 4 | die Sicherung der Datenbank ist fehlgeschlagen, Dateien und Datenbank sind unberührt |
| `space` | 5 | vor der nächsten Portion Dateien reichte der Speicherplatz nicht |
| `files` | 5 | eine Datei ließ sich nicht verschieben (daneben, welche) |
| `config` | 6 | `config/` ließ sich nicht in die Sicherung der Installation kopieren |
| `steps` | 6 | ein Datenbankschritt wurde nicht ausgeführt (daneben die Version und der Fehler) |
| `merge` | 6 | die neuen Optionen wurden in einer Datei `config/` nicht ergänzt (daneben, in welcher) |
| `fatal` | 6 | der neue Kern hielt mit einem fatalen PHP-Fehler an (daneben sein Text) |
| `open` | 8 | die neue `core/rescue.php` kam nicht an ihren Platz |
| `code` | der, bei dem die Installation stand | Sie haben die Installation mit dem Rettungscode zurückgerollt |
| `now` | der, bei dem die Installation stand | Sie haben die Installation mit der Datei `rescue.now` zurückgerollt |

### Die Seiten der Installation und des Rollbacks

Diese Seiten sind englisch. An der Überschrift sieht man, was geschieht und was zu tun ist.

| Überschrift | Bedeutung | Was zu tun ist |
|---|---|---|
| `Installing SLAED CMS …` | die Installation läuft | warten, die Seite geht von selbst zum nächsten Schritt über |
| `SLAED CMS … is installed` | die Installation ist beendet, die Website ist offen | nichts tun, die Seite öffnet von selbst den Bereich **Updates** |
| `Installation stopped` | die Sicherung der Datenbank ist fehlgeschlagen, nichts wurde geändert, die Website ist offen | den Grund auf der Seite lesen. Der Pfeil führt in den Bereich **Updates**, dort steht der Grund noch einmal unter der Liste |
| `Installation failed` | ein Schritt ist gescheitert, das automatische Rollback hat begonnen | warten, die Seite geht von selbst zum Rollback über |
| `Installation paused` | die Website konnte die Datei `storage/update/client/apply.lock` nicht schreiben | PHP das Schreibrecht für `storage/update/client/` geben und die Seite neu laden oder mit dem Rettungscode zurückrollen |
| `Installation refused` | die Anfrage kam ohne das Token dieser Installation | die Adresse der Website mit `?rescue` am Ende aufrufen und den Rettungscode eingeben |
| `The installation is not finished` | das Formular für den Rettungscode. Die Worte `This rescue code is wrong` bedeuten, dass der Code falsch ist | den Code eingeben und einen Pfeil wählen |
| `Rolling back to SLAED CMS …` | das Rollback läuft, zuerst die Datenbank, dann die Dateien | warten |
| `Rollback stopped` | das Rollback konnte die Datenbank, eine Einstellungsdatei oder eine Datei nicht wiederherstellen. Der Grund steht auf der Seite | den Grund beheben und auf den Pfeil klicken. Bis zum Ende des Rollbacks ist die Website geschlossen |
| `Rollback paused` | die Website konnte die Datei `storage/update/client/apply.lock` nicht schreiben | PHP das Schreibrecht für `storage/update/client/` geben und die Seite neu laden |
| `Rollback refused` | die Datei `storage/update/client/apply.lock` ist verschwunden oder beschädigt | die Dateien, `config/` und die Datenbank manuell aus der Sicherung der Installation in `storage/backup/update/` wiederherstellen |
| `SLAED CMS … is back` | die frühere Version ist wiederhergestellt, die Website ist offen | nichts tun, die Seite öffnet von selbst den Bereich **Updates** |

---

## 7. Einstellungen und Datenschutz

Die Einstellungen stehen auf dem Reiter **Einstellungen**, im Fenster **Allgemein**. Jede hat zwei Stellungen, die Änderungen schreibt die Schaltfläche **Speichern**. Schlägt das Schreiben fehl, antwortet die Seite „Fehler beim Schreiben der Datei!“ Geben Sie PHP dann das Schreibrecht für die Datei `config/update.php`. Die Antwort „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ bedeutet, dass ein früheres Schreiben der Einstellungen abgebrochen ist. Führen Sie zuerst die Wiederherstellung im Bereich „Einstellungen“ aus, Reiter „Wiederherstellung“.

* **Kanal** — Stable oder Beta (Abschnitt 1).
* **Täglich nach einer neuen Version suchen** — der Job `updatecheck` des Schedulers, einmal am Tag zu einer für jede Website eigenen Zeit. Ist die Einstellung ausgeschaltet, fragt die Website den Master nur über die Schaltfläche **Nach Updates suchen**, und der Reiter **Home** erinnert mit einer Warnung daran.
* **Domain an den Master melden** — für den Support und persönliche Hinweise. Ist die Einstellung ausgeschaltet, sendet die Website die Domain nicht mehr, und der Master löscht sie bei der nächsten Prüfung. `localhost`, IP-Adressen und Testzonen (`.local`, `.test`, `.localhost`, `.example`, `.invalid`) werden nie gesendet.
* **Sicherung der letzten Installation für die Rückkehr behalten** — „Ja“: Die Sicherung der Installation (die alten Dateien, `config/` vor der Zusammenführung und der Dump der Datenbank) wird bis zur nächsten Installation aufbewahrt. Die Schaltfläche **Zur vorherigen Version zurückkehren** funktioniert dann (Abschnitt 6). Daneben steht, wie viel Platz die Sicherung belegt. „Nein“: Die Sicherung wird sofort nach einer erfolgreichen Installation gelöscht, eine Rückkehr ist nur über die Wiederherstellung aus der eigenen Sicherung möglich.

**Was wohin gesendet wird.** Die Prüfung wendet sich nur an `https://slaed.net`, immer über HTTPS und ohne Weiterleitungen, und sendet nur:

* die Installations-ID
* die Version und den Kanal von SLAED und die Nummer der angenommenen Schlüsselerklärung
* die PHP-Version, die Art der Datenbank (MySQL oder MariaDB) und ihre Version, das Vorhandensein der Erweiterungen `sodium`, `zip` und `phar`
* die Zahl der PHP- und Datenbankfehler seit der vorigen Prüfung — nur die Zahl, nie Text und Pfade
* die Domain der Website, wenn sie nicht ausgeschaltet ist
* einmal — die Version und den Schritt einer gescheiterten Installation

Die Anfragen an den Master kommen mit dem User-Agent `SLAED/<version> (Update)`. Der Master schreibt keine IP in seine Datenbank, und das Journal des Webservers von slaed.net wird für den Update-Dienst ohne Query-String geführt. Der Download eines Archivs übermittelt dem Master nur die Versionsnummer und die Art des Archivs (Vollarchiv oder Delta). Nichts anderes teilt die Website dem Master mit: weder ausgeblendete Hinweise noch Inhalte noch Benutzer.

Die Einstellungen liegen in `config/update.php`, in der Gruppe `check`, neben den Markierungen der Datenupdates; der Zustand der Prüfung liegt in `storage/update/client/`.

---

## 8. Journal

Die Einträge dieses Bereichs in `admin.log` sind im Bereich **Protokolle** zu sehen, Filter **Modul** — **Updates**. Aktionen im Admin-Panel werden nur aufgezeichnet, wenn im Bereich **Protokolle** auf dem Reiter **Einstellungen** „Protokoll der Administratoraktionen und -anmeldungen führen?“ eingeschaltet ist. Dort ist zu sehen, wer wann nach Updates gesucht, ein Archiv heruntergeladen und hochgeladen, Dateien abgeglichen, Einstellungen gespeichert, Hinweise ausgeblendet und Datenbankschritte angewendet hat. Dort ist auch zu sehen, wer wann eine Probeinstallation gestartet und eine Installation begonnen und abgeschlossen hat (`update start`, `Update installed`). Aufgezeichnet ist auch, wer wann die Funktion der Website mit der Schaltfläche **Alles in Ordnung** bestätigt (`update selfok`) und wer wann zur vorherigen Version zurückgekehrt ist (`update revert`, `update back`). Schritte, die ohne Kern laufen (Sicherung der Datenbank, Verschieben der Dateien, Rollbacks), werden nicht ins Journal geschrieben. Ihr Ergebnis ist in den Zeilen **Letzte Installation** und **Letztes Rollback** zu sehen.

---

## 9. Manueller Weg und Minimalmodus

Den Code können Sie auch ohne Admin-Panel aktualisieren — die Dateien der neuen Version per FTP oder aus git hochladen. **Überschreiben Sie den Ordner `config/` nicht**: Er enthält die Einstellungen der Website, und die Dateien des Lieferumfangs würden sie überschreiben.

Der manuelle Weg ist eine Reserve: Die Signatur des Archivs prüft nur das Admin-Panel (Abschnitt 3). Nehmen Sie das **Vollarchiv** nur von der Release-Seite `https://github.com/SLAED-CMS/SLAED/releases` oder von `slaed.net`. Beim Hochladen:

* **Zugang zum Admin-Panel.** Wurde der Zugang bei der Installation oder im Bereich „Sicherheit“ umbenannt, laden Sie `public/admin.php` aus dem Archiv unter Ihrem Namen des Zugangs hoch, nicht als `admin.php`. Sonst entsteht daneben ein zweiter Zugang unter einem allen bekannten Namen.
* **`public/setup.php` und der Ordner `setup/`** — der Installer. Eine installierte Website lässt ihn nicht über eine Warnung hinaus, aber beide löschen Sie besser sofort.
* **`public/robots.txt`** — eine Datei Ihrer Website, nicht überschreiben.
* **Im Release gelöschte Dateien** löscht das Hochladen nicht. **Dateien abgleichen** zeigt nach den Datenbankschritten die überzähligen PHP-Dateien in den Ordnern des Kerns; gleichen Sie sie mit der Liste des Releases ab und löschen Sie sie.
* Ohne den Ordner `config/` kommen die neuen Optionen des Releases nicht in die Einstellungsdateien; die Website funktioniert auch ohne sie, mit den Standardwerten.

Neuer Code kann von der Datenbank neue Spalten und Tabellen erwarten. Deshalb ist die Website geschlossen, solange die Version des Codes neuer ist als die letzte Markierung der **Datenbankschritte**:

* die Seiten der Website und der Pseudo-Cron antworten mit `503` und der statischen Seite `public/error.html`, und die API (`/api/`) antwortet mit `503` in JSON mit dem Code `maintenance`;
* der Scheduler schweigt, kein Job startet;
* auch `setup.php` antwortet mit `503`;
* offen ist nur das Admin-Panel — im **Minimalmodus**.

Der **Minimalmodus** ist eine kurze Seite auf der Karte des Admin-Panels. Sie lädt weder Theme noch Module noch Blöcke und liest aus der Datenbank nur die Tabelle der Administratoren, deshalb funktioniert sie auch mit dem alten Schema der Datenbank.

1. **Anmeldung.** Ist die Sitzung des Admin-Panels abgelaufen, zeigt der Minimalmodus ein eigenes Anmeldeformular. Darin geben Sie Login und Passwort eines **Administrators mit vollem Zugriff** ein. Falsche Versuche werden zusammen mit dem gewöhnlichen Formular des Admin-Panels gezählt. Nach fünf falschen Versuchen mit einem Login oder zehn von einer Adresse innerhalb von 15 Minuten ist die Anmeldung bis zum Ende dieser 15 Minuten gesperrt.
2. **Datenbankschritte.** Die Seite nennt die Version des Codes und die letzte Markierung und zeigt die Liste. In der Liste steht zuerst die Sicherung der Datenbank, dann jede Version mit ihrem Schritt (`SQL`, `PHP`) oder mit dem Vermerk „Kein Schritt, nur die Markierung der Version“.
3. **Datenbankschritte anwenden.** Zuerst wird eine Sicherung der Tabellen der Website angelegt, mit demselben portionsweisen Dump wie bei der Installation aus dem Admin-Panel (Abschnitt 5, Schritt 4). In die Sicherung kommen nur Tabellen mit dem Präfix der Website, mit beliebiger Speicher-Engine. Tabellen anderer Programme in derselben Datenbank bleiben unberührt. Die Sicherung landet in `storage/backup/steps/<code-version>/`. Nach erfolgreichen Schritten erhält der Ordner Datum und Uhrzeit an seinen Namen angehängt (`8.0.1-20261017-184500`), damit der nächste manuelle Weg eine eigene Sicherung anlegt. Passt die Sicherung nicht in die Zeit einer Anfrage, schreibt die Seite, bei welcher Tabelle sie angehalten hat. Klicken Sie noch einmal auf die Schaltfläche, und die Sicherung macht an derselben Stelle weiter. Ist die Sicherung misslungen, wird kein Schritt ausgeführt. Danach werden die Schritte in der Reihenfolge der Versionen ausgeführt, und jede Version wird in `config/update.php` markiert (Gruppe `steps`), auch die, für die es keine Schrittdatei gibt. Nach der letzten Markierung werden der Cache der Einstellungen `config/local.php` und der Cache der Seiten und Ressourcen gelöscht, und der opcache wird zurückgesetzt, wie in Schritt 7 der Installation. Das ist nötig, damit die hochgeladenen Dateien nichts vom alten Code vorfinden. Danach öffnet sich die Website von selbst, und das Admin-Panel empfängt Sie mit der Meldung „Die Datenbankschritte sind angewendet, die Website ist wieder offen.“

Wurde ein Schritt nicht ausgeführt, nennt die Seite seine Version und den Grund, und die Website bleibt geschlossen. Die davor ausgeführten Versionen bleiben markiert, deshalb macht ein erneuter Klick mit dem gescheiterten Schritt weiter. Die Sicherung wird dabei nicht neu angelegt — die vor dem ersten Schritt angelegte bleibt der Punkt für die Rückkehr. Um die Datenbank auf den Stand vor den Schritten zurückzusetzen, importieren Sie ihre Teile `000001.sql.gz`, `000002.sql.gz`… in der Reihenfolge der Nummern. Beim Hoster nimmt phpMyAdmin `.sql.gz` an, und auf einem Server ohne die Erweiterung `zlib` heißen die Teile `000001.sql`. Jede Tabelle in der Sicherung beginnt mit `DROP TABLE` und `CREATE TABLE`, und das Inhaltsverzeichnis ist die Datei `dump.json`.

> [!WARNING]
> Die Markierungen der Schritte liegen in `config/update.php`. Die Datei gehört nicht zum Lieferumfang und darf nicht überschrieben werden: Ohne sie weiß die Website nicht, welche Schritte bereits ausgeführt sind.
