# Sicherheit

Im Bereich **„Sicherheit“** sind die Sperrungen von Besuchern, der Schutz der Anmeldung im Admin-Panel, die Schlüssel für die Anmeldung über externe Dienste und die Einstellungen zum Schutz vor Angriffen und Spam zusammengefasst. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich. Er hat fünf Reiter: „Sperrung“, „Zugriff“, „OAuth“, „Einstellungen“ und „Hilfe“. Die Journale stehen im Bereich „Protokolle“, die Einstellungen der Sicherungen und der Dateiprüfung in den Formularen der Jobs `dbbackup` und `filescan` im Bereich „Scheduler“.

---

## 1. Sperrung

Der erste Reiter des Bereichs. Über der Tabelle steht das Ergebnis der Selbstprüfung (Abschnitt 5). Eine Sperrung verschließt dem Besucher die ganze Website. Statt der Seite sieht er den Text „Zugriff auf die Website ist für Sie untersagt!“ Bei der ersten Ablehnung stehen daneben die verbleibende Frist und der Grund. Danach ist der Browser mit dem Sperr-Cookie markiert (Punkt 4), und die Website antwortet nur noch mit diesem Text. Der Reiter teilt sich in zwei Listen, „IP-Adressen“ und „Benutzer“. Unter jeder Tabelle steht ein Formular mit der Schaltfläche „Hinzufügen“.

1. **IP-Adressen:**
   * Sie können eine bestimmte IP sperren (zum Beispiel `203.0.113.0`).
   * Sie können ganze Adressbereiche und Provider sperren, indem Sie die **CIDR-Notation** verwenden (zum Beispiel `203.0.113.0/24`).
   * **Mehrere Adressen auf einmal.** Im Feld „IP-Bereich (CIDR)“ können Sie Adressen und Subnetze durch Komma, Leerzeichen oder Zeilenumbruch getrennt aufzählen. Jede davon wird ein eigener Eintrag mit gemeinsamem Hash, gemeinsamer Frist und gemeinsamem Grund. Eine wiederholte Adresse wird nur einmal eingetragen.
   * **Hash des Browsers** — beschränkt die Sperrung auf einen Browser. Ein Eintrag mit Hash wirkt nur, wenn sowohl die Adresse als auch der Hash übereinstimmen; die übrigen Besucher von dieser Adresse kommen durch. Der Hash ist ein Fingerabdruck der User-Agent-Zeichenkette des Browsers, das Angriffsprotokoll zeichnet ihn auf. Ein leeres Feld sperrt die Adresse vollständig.
   * **Grund für die Sperrung** — optional. Ein leeres Feld erhält den Text „Zugriff auf die Website ist für Sie untersagt!“
   * **Eigene Adresse.** Eine Adresse oder ein Adressbereich, der die Adresse erfasst, von der aus Sie gerade im Admin-Panel arbeiten, wird nicht gespeichert. Steht ein solcher Eintrag in der Liste, speichert das Formular die ganze Liste nicht. Es antwortet „Die Sperrung wurde nicht gespeichert“ und nennt Ihre Adresse. So können Sie sich die Website nicht selbst verschließen. Geprüft werden IPv4 und IPv6, einzelne Adressen und Adressbereiche.
   * **Leere oder falsch geschriebene Adresse.** Das Formular antwortet „Fehler“ und speichert nichts, auch wenn die übrigen Adressen der Liste stimmen.
   * Einen Eintrag mit dem Grund „Hackversuch“ hat die automatische Sperrung hinzugefügt (Abschnitt 4).
2. **Benutzer:**
   * Sperrung bestimmter Teilnehmer anhand ihres Nicknames (Logins). Das Feld „Nickname“ schlägt nach einigen eingegebenen Zeichen Benutzer der Website vor. Ob es einen solchen Benutzer gibt, prüft das Formular nicht.
   * Die Sperrung wirkt, solange der Besucher unter diesem Nickname auf der Website angemeldet ist.
   * Den Grund der Sperrung verlangt das Formular als Pflichtangabe.
   * Das Kontrollkästchen „Mitteilung an die E-Mail-Adresse des Benutzers senden?“ öffnet das Feld „Text der Mitteilung“. Im Text wirken die Platzhalter `[time]` (die Zeit bis zum Ende der Sperrung) und `[info]` (der Grund). Die E-Mail geht an die Adresse aus dem Profil des Benutzers, und das Formular antwortet „Die Nachricht wurde an die E-Mail-Adresse des Benutzers gesendet!“
3. **Frist der Sperrung** — das Feld „Zeit, in Tagen“, gleich für Adresse und Benutzer. Das Formular schlägt 30 Tage vor, und 0 ergibt ebenfalls 30 Tage. Leer bleiben darf das Feld nicht. Nach Ablauf der Frist wirkt der Eintrag nicht mehr. Aus der Liste der Adressen verschwindet er beim nächsten Hinzufügen einer Adresse, von Hand oder automatisch. Ein Eintrag eines Benutzers mit abgelaufener Frist bleibt in der Liste, bis er gelöscht wird. Die Spalte „Datum“ zeigt in beiden Tabellen, wann die Sperrung endet.
4. **Markierung im Browser.** Einem gesperrten Besucher setzt die Website für die ganze Frist der Sperrung ein Cookie in den Browser. Solange es besteht, weist die Website diesen Browser von jeder Adresse und unter jedem Nickname ab. Das Löschen des Eintrags aus der Liste entfernt dieses Cookie nicht. Der Besucher bleibt gesperrt, bis die Frist abläuft oder bis er seine Cookies löscht. Der Name des Cookies wird auf dem Reiter „Einstellungen“ festgelegt. Um eine Sperrung sofort aufzuheben, löschen Sie den Eintrag und ändern Sie dort „Cookie-Name für gesperrte Besucher“. Die bisherigen Markierungen wirken dann bei allen Gesperrten nicht mehr, die Einträge der Listen bleiben gültig.

**Einen Eintrag löschen.** In der Spalte „Optionen“ enthält das Menü der Zeile den Menüpunkt „Objekt löschen“.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende der Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unter der Tabelle stehen „Ausgewählt: N“, die Auswahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung sie zurück. So lassen sich Einträge beider Sperrlisten auf einmal entfernen. Es gibt eine Aktion — **Löschen**.

---

## 2. Zugriff (HTTP-Authentifizierung)

> [!CAUTION]
> Die Einstellungen dieses Reiters verschließen das Admin-Panel vor Fremden. Ein Fehler darin kann das Admin-Panel auch für Sie verschließen, prüfen Sie deshalb jeden Wert vor dem Speichern.

* **Erlaubte IP-Bereiche des Administrators (CIDR)** — Adressen und Subnetze, von denen aus sich das Admin-Panel öffnet, zum Beispiel `198.51.100.7` oder `203.0.113.0/24`. Die Einträge werden durch Komma, Leerzeichen oder Zeilenumbruch getrennt. Von jeder anderen Adresse öffnet sich das Admin-Panel nicht und antwortet „Der Zugriff auf diesen Bereich ist von Ihrer IP-Adresse aus gesperrt!“ Ist auch nur ein Eintrag weder eine Adresse noch ein Adressbereich, antwortet das Formular „Fehler“ und speichert kein einziges Feld. Eine Liste, die Ihre eigene Adresse nicht enthält, speichert das Formular ebenfalls nicht und nennt diese Adresse. So können Sie sich das Admin-Panel nicht selbst verschließen. Werden im selben Formular die Proxy-Adressen geändert, prüft das Formular die Adresse, die das Admin-Panel nach dem Speichern sehen wird. Ein leeres Feld hebt die Beschränkung auf.
* **Vertrauenswürdige Proxy-Adressen (CIDR)** — nur für eine Website hinter einem Reverse-Proxy oder CDN nötig, Einzelheiten in Abschnitt 4. Die Adressen werden durch Komma, Leerzeichen oder Zeilenumbruch getrennt. Ein falscher Eintrag lässt das ganze Formular scheitern, genauso wie im Feld darüber.
* **Zusätzlicher Login des Administrators** und **Zusätzliches Passwort des Administrators** — ein zweites Schloss vor dem Admin-Panel. Sind beide Werte gesetzt, zeigt der Browser vor dem Anmeldeformular sein eigenes Fenster für Login und Passwort. Das Anmeldeformular von SLAED öffnet sich erst nach der richtigen Antwort. Bei falschen Daten fragt der Browser erneut, und wird die Eingabe abgebrochen, antwortet die Website „Login fehlerhaft! Bitte noch einmal versuchen...“

**Wenn Login und Passwort gesetzt sind,** verschwinden beide Felder aus dem Formular, und darüber steht die Meldung „Zusätzlicher Login und Passwort wurden erfolgreich eingerichtet“. Die Website speichert sie in nicht umkehrbarer Form und kann sie deshalb nicht wieder anzeigen. Um sie zu ändern oder abzuschalten, öffnen Sie die Datei `config/security.php` und tragen Sie `'login' => ''` und `'password' => ''` ein. Löschen Sie danach die Datei `config/local.php`. Sie ist der zusammengestellte Cache der Einstellungen, die Website legt ihn neu an. Danach kehren die Felder in das Formular zurück.

**Hat sich das Admin-Panel für Sie selbst verschlossen**, weil der Adressbereich nicht passt, zum Beispiel nach einem Adresswechsel beim Provider, dann tragen Sie in derselben Datei `'admin_ip' => ''` ein und löschen ebenfalls `config/local.php`.

---

## 3. OAuth

Schalter und Schlüssel für die Anmeldung über Google und Microsoft. Den Reiter sieht, wie den ganzen Bereich, nur ein Administrator mit vollem Zugriff, denn das Client Secret ist ein Passwort. Die Werte werden in `config/oauth.php` gespeichert und gelangen nicht in die Journale. Die Verknüpfungen der Besucher und ihr Lösen bleiben im Bereich „Benutzer“.

### Schritt 1. Bestimmen Sie die Rücksprungadresse (Redirect URI)

Bei der Einrichtung beim Anbieter brauchen Sie die genaue Adresse, an die der Dienst den Besucher nach der Anmeldung zurückschickt:

```
https://ihre-website/index.php?name=account&op=oauth
```

Ersetzen Sie `ihre-website` durch die tatsächliche Domain. Die Adresse muss **Zeichen für Zeichen** übereinstimmen (Protokoll, Domain, Pfad) — sonst lehnt der Anbieter mit dem Fehler `redirect_uri_mismatch` ab. Es funktioniert nur über HTTPS. Diese Adresse bleibt absichtlich in der Form `index.php?…` statt als lesbarer Pfad: Sie ist beim Anbieter registriert und ändert sich nicht.

### Schritt 2. Holen Sie die Schlüssel beim Anbieter

**Google** (console.cloud.google.com):
1. Legen Sie ein Projekt an (oder öffnen Sie ein vorhandenes).
2. „APIs & Services“ → „OAuth consent screen“ — tragen Sie den Namen der Website und die E-Mail-Adresse ein, wählen Sie den Typ „External“ und veröffentlichen Sie.
3. „APIs & Services“ → „Credentials“ → „Create Credentials“ → „OAuth client ID“ → Typ „Web application“.
4. Fügen Sie im Feld „Authorized redirect URIs“ die Adresse aus Schritt 1 ein und speichern Sie.
5. Kopieren Sie die ausgegebene **Client ID** und das **Client Secret**.

**Microsoft** (entra.microsoft.com oder portal.azure.com):
1. „App registrations“ → „New registration“.
2. Geben Sie einen Namen an und als Kontotyp „Accounts in any organizational directory and personal Microsoft accounts“.
3. Wählen Sie unter „Redirect URI“ die Plattform „Web“ und fügen Sie die Adresse aus Schritt 1 ein.
4. Kopieren Sie nach dem Anlegen die **Application (client) ID** — das ist die Client ID.
5. „Certificates & secrets“ → „New client secret“ → kopieren Sie den **Wert** des Secrets sofort (später wird er ausgeblendet) — das ist das Client Secret.

### Schritt 3. Schalten Sie den Anbieter ein

Auf diesem Reiter:
1. „OAuth-Anmeldung über externe Dienste aktivieren?“ → **Ja**.
2. „Anmeldung über Google aktivieren?“ (und/oder Microsoft) → **Ja**.
3. Fügen Sie Client ID und Client Secret in die Felder Ihres Anbieters ein: „Google Client ID“ und „Google Client Secret“ oder „Microsoft Client ID“ und „Microsoft Client Secret“. Leerzeichen entfernt das Formular selbst aus den Schlüsseln.
4. Klicken Sie auf „Speichern“.

Ein Anbieter gilt nur unter drei Bedingungen als bereit: Der allgemeine Schalter ist eingeschaltet, der Schalter des Anbieters ist eingeschaltet, beide Schlüssel sind ausgefüllt. Solange auch nur eine Bedingung nicht erfüllt ist, erscheint die Schaltfläche auf der Website nicht.

### Schritt 4. Prüfen Sie

Melden Sie sich ab (oder öffnen Sie die Website in einem privaten Fenster) — im Anmeldeformular erscheint die Zeile „Anmelden über“ mit der Schaltfläche Google. Klicken Sie darauf, melden Sie sich bei Ihrem Google-Konto an und vergewissern Sie sich, dass die Website anbietet, ein Konto anzulegen oder ein vorhandenes zu verknüpfen.

> [!IMPORTANT]
> Veröffentlichen Sie das Client Secret nicht und schicken Sie es nicht per E-Mail. Ist es nach außen gelangt, legen Sie in der Konsole des Anbieters ein neues Secret an und tragen Sie es auf diesem Reiter ein.

---

## 4. Einstellungen

Das Formular besteht aus drei Fenstern. Im Fenster **System** stehen die PHP-Fehlermeldungen, der Name der Anmeldedatei, die Leerlaufgrenze der Sitzung und die Neugenerierung des Schlüssels. Im Fenster **Angriffsschutz** stehen die Links in GET und POST, die E-Mails über Angriffe und über verbotene Aktionen, die Sperrung von Angreifern und die Cookies für Gesperrte. Das dritte Fenster ist **Captcha**. Die Schaltfläche „Speichern“ gilt für alle drei Fenster.

Unten sind die Einstellungen nach den Fenstern des Formulars beschrieben, in der Reihenfolge, in der sie auf dem Bildschirm stehen. Am Ende steht, was von selbst funktioniert, ohne Einstellungen.

### Fenster „System“

* **PHP-Fehlermeldungen** — „Keine“ verbirgt PHP-Fehler vor den Besuchern. „Alle Fehler außer Hinweisen anzeigen“ und „Alle Fehler anzeigen“ geben sie direkt auf der Seite aus. Lassen Sie auf einer produktiven Website „Keine“ stehen, denn der Text eines Fehlers verrät die Pfade und den Aufbau der Website.
* **Name der Datei des Admin-Panels** — tragen Sie einen neuen Namen ohne die Endung `.php` ein, zum Beispiel `superpanel23`. Zulässig sind lateinische Kleinbuchstaben, Ziffern, `_` und der Bindestrich. Beim Speichern benennt die Website die Datei `public/admin.php` selbst um und öffnet das Admin-Panel unter der neuen Adresse. Das verbirgt das Admin-Panel vor automatischen Scanner-Bots. Passt der Name nicht oder gibt es bereits eine Datei mit diesem Namen, antwortet das Formular „Die Datei wurde nicht umbenannt. Verwenden Sie nur a-z, 0-9, _ und Bindestrich sowie einen Namen, den keine andere Datei im Stammverzeichnis trägt.“ und speichert keine einzige Einstellung. Teilen Sie die neue Adresse den übrigen Administratoren mit.
* **Leerlaufgrenze der Administratorsitzung, in Minuten** — wie lange das Admin-Panel auf eine Aktion wartet, bevor es die Sitzung beendet (standardmäßig 60). Es gilt der kleinere Wert aus dieser Zahl und `session.gc_maxlifetime` von PHP. Der Hinweis unter dem Feld nennt die geltende Frist. Als Aktion zählt jede Anfrage des Admin-Panels außer den Polling-Anfragen, deshalb verlängern die Glocke, das Cockpit und das Fenster „Beobachtung“ die Sitzung nicht. Zwei Minuten vor dem Ende zeigt das Admin-Panel ein Fenster mit Countdown, der Schaltfläche „Sitzung verlängern“ und dem Abmelden, bei null öffnet es die Anmeldung. Bei einer Frist unter vier Minuten erscheint das Fenster in ihrer Mitte. Eine abgelaufene Sitzung endet bei jeder Anfrage — an das Admin-Panel wie an die Website.
* **Sicherheitsschlüssel neu generieren** — bei „Ja“ erzeugt das Speichern des Formulars ein neues gemeinsames Master-Secret der Website. Es wird in `config/security.php` gespeichert. Mit diesem Schlüssel signiert die Website ihre Formulare und Captcha-Challenges, um sie von gefälschten zu unterscheiden. Alle offenen Formulare und ausgegebenen Captcha-Challenges werden danach nicht mehr angenommen, deshalb müssen Seiten mit Formularen neu geladen werden.

### Fenster „Angriffsschutz“

* **Links in GET im Angriffsprotokoll vermerken?** und **Links in POST im Angriffsprotokoll vermerken?** — bei „Ja“ hinterlässt ein Link in der Anfrage eine Zeile im Angriffsprotokoll. Als Link gilt ein Wert, der mit `http:`, `https:`, `ftp:`, `file:`, `data:` oder `//` beginnt. Die Anfrage geht dabei durch.
* **Über Angriffe per E-Mail benachrichtigen?** und **Über verbotene Aktionen per E-Mail benachrichtigen?** — die E-Mail geht an die E-Mail-Adresse des Administrators der Website. Für beide Schalter gilt ein gemeinsames Limit — höchstens eine E-Mail pro Stunde. Die nächste E-Mail zeigt die Zahl der ausgelassenen als `(+N)`.
* **Angreifende sperren?** (automatische Sperrung) — sperrt die Adresse nach einer gestoppten Anfrage für einen Tag. Einträge mit abgelaufener Frist werden gelöscht, automatische Einträge gibt es höchstens tausend, manuelle werden nicht verdrängt. Eine Anfrage, die eine fremde Seite gesendet hat, wird abgelehnt, sperrt den Besucher aber nicht. Hinter einem Reverse-Proxy tragen Sie zuerst die vertrauenswürdigen Proxy-Adressen ein. Der Eintrag erscheint in der Liste „IP-Adressen“ mit dem Grund „Hackversuch“, und der Browser erhält das Sperr-Cookie (Abschnitt 1).
* **Cookie-Name für gesperrte Besucher** — der Name des Cookies, mit dem die Website den Browser eines gesperrten Besuchers markiert. Nach einer Änderung des Namens wirken die ausgegebenen Markierungen nicht mehr, die Einträge der Listen bleiben gültig.

### Fenster „Captcha“

* **Captcha (ALTCHA)** — ein Schutz vor Spam-Bots auf der Grundlage von Proof-of-Work, der auf der Website selbst arbeitet, ohne externe Dienste, CDN und Google. Das Feld „Captcha-Anbieter“ enthält einen einzigen Wert, „ALTCHA“, und es gibt darin nichts zu wählen. Der allgemeine Schalter „Captcha aktivieren“ schaltet es bei „Nein“ überall aus. Die Schalter „Registrierung schützen“, „Kontakt- und Empfehlungsformulare schützen“ und „Kommentare und Inhaltsformulare schützen“ schalten es einzeln ein. In diesen Formularen müssen nur Gäste das Captcha lösen, angemeldete Benutzer fragt es nicht.
* **Captcha beim Benutzer-Login** und **Captcha beim Administrator-Login** — die Werte „Nie“, „Nach Fehlversuchen“ und „Immer“. „Nach Fehlversuchen“ bedeutet drei fehlgeschlagene Anmeldungen von einer Adresse innerhalb von 15 Minuten. Nach der Installation steht in beiden Feldern „Nach Fehlversuchen“.
* **Warnung zum Verzeichnis** — steht im Fenster „Captcha“ die Meldung „Das Captcha-Verzeichnis storage/captcha ist nicht beschreibbar. ALTCHA kann kein Secret erzeugen oder Lösungen prüfen.“, geben Sie dem Ordner `storage/captcha` Schreibrechte.
* **Darstellung** — eine für alle Formulare der Website und für die Anmeldung im Admin-Panel. **Verborgen** (Standard) nimmt im Formular keinen Platz ein. Der Gast klickt auf die Schaltfläche des Formulars, daneben erscheint für die Dauer der Prüfung die Anzeige „Überprüfung…“, und das Formular wird von selbst gesendet. Meist dauert das etwa eine Sekunde, auf einem schwachen Gerät länger. **Sichtbar** zeigt im Formular einen Rahmen „Ich bin kein Roboter“ mit einem Kontrollkästchen. Das Häkchen zu setzen ist nicht nötig, die Prüfung startet auch über die Schaltfläche des Formulars. Ist die Prüfung nicht bestanden, kehrt das Formular mit einer Meldung zurück, und es genügt, es noch einmal zu senden.
* **Schwierigkeit und Gültigkeitsdauer der Challenge** — die Schwierigkeit („Niedrig“, „Normal“, „Hoch“) legt den Rechenaufwand für den Besucher fest. Die Gültigkeitsdauer begrenzt, wie lange eine ausgegebene Challenge gilt. Ein Formular, das länger als diese Frist offen ist, nimmt die Website ebenfalls nicht an, und der Gast sendet es noch einmal. Solange die Felder nicht geändert wurden, stehen dort „Normal“ und 600 Sekunden. Nach 30 fehlgeschlagenen Prüfungen von einer Adresse lehnt die Website deren Formulare mit Captcha ab, bis die Gültigkeitsdauer der Challenge abgelaufen ist. Die Hilfsdateien des Captchas — die Zähler der Versuche und die Vermerke bereits gelöster Challenges — liegen im Ordner `storage/captcha`.

> [!NOTE]
> **ALTCHA und Content-Security-Policy (CSP).** Das Captcha berechnet den Proof-of-Work in einem Web Worker, der **von Ihrer eigenen Domain** geladen wird (`plugins/altcha/altcha-sha.js`) und nicht aus einer `blob:`-URL. Deshalb funktioniert es auch bei einer strengen CSP der Form `default-src 'self'` — **ohne zusätzliche Servereinstellungen**. Nur wenn in Ihrer CSP die Direktive `worker-src` **ausdrücklich** gesetzt ist, ergänzen Sie darin `'self'` (sonst blockiert der Browser den Worker, und die Prüfung endet mit dem Fehler „Überprüfung nicht bestanden!“). In Nginx werden `add_header`-Direktiven nicht vererbt. Ist die CSP innerhalb eines `location`-Blocks gesetzt, ändern Sie sie genau dort.

### Was ohne Einstellungen funktioniert

* **Lesen der Anfrage** — eine Anfrage stoppen nur Merkmale, die in gewöhnlichen Daten nicht vorkommen. In GET sind das das Verlassen des Ordners (`../`), das Tag `<script` und Wrapper wie `php://`. Die Wörter `SELECT` oder `UNION`, ein Anführungszeichen, Klammern und ein Link stoppen nichts und hinterlassen nur eine Zeile im Angriffsprotokoll, deshalb lohnt es sich, das Protokoll durchzusehen. Der eigentliche Schutz vor Injektionen und manipulierten Daten wirkt weiter hinten. Das sind Datenbankabfragen mit Parametern, Eingabefilter und Formular-Token. Eine gestoppte Anfrage erhält die Seite „Hackversuch!“ Eine Seitenadresse, die länger als 2048 Zeichen ist, lehnt die Website mit den Worten „Untersagte Aktion!“ ab. Anfragen eines Administrators mit vollem Zugriff werden nicht geprüft.
* **Anmeldelimit** — wirkt immer und hängt nicht vom Captcha ab. Nach 5 Fehlversuchen für einen Login wird die Anmeldung unter diesem Login von dieser Adresse gesperrt. Nach 30 Fehlversuchen für alle Logins wird jede Anmeldung von dieser Adresse gesperrt. Die Sperre dauert 15 Minuten ab dem ersten Fehlversuch, das Formular antwortet „Zu viele Fehlversuche. Bitte versuchen Sie es in 15 Minuten erneut.“

### Vertrauenswürdige Proxys

Das Feld steht auf dem Reiter „Zugriff“.

* **Vertrauenswürdige Proxy-Adressen** — nur nötig, wenn die Website hinter einem Reverse-Proxy oder CDN steht. Ohne sie erscheinen alle Besucher als eine Adresse, und das gemeinsame Anmeldelimit und die Sperrung wirken auf alle zugleich. Die Adressen werden auf dem Reiter mit den erlaubten IP-Bereichen des Administrators eingegeben. Die Adresse des Besuchers wird nur dann aus `X-Forwarded-For` gelesen, wenn die Anfrage von einem Proxy aus der Liste kam, deshalb lässt sie sich nicht fälschen. Nach dem Speichern endet die Sitzung im Admin-Panel, melden Sie sich erneut an. Sind auch die erlaubten IP-Bereiche des Administrators ausgefüllt, prüfen Sie, dass Ihre tatsächliche Adresse darin liegt, sonst verschließt sich das Admin-Panel. Übergibt der Webserver die Adresse des Besuchers bereits selbst, zum Beispiel das Modul `real_ip` in nginx, lassen Sie das Feld leer.

---

## 5. Stammverzeichnis der Website und Einrichtung des Servers

Für den Browser ist nur der Ordner `public/` zugänglich. Darin liegen die Einstiegspunkte `index.php`, `admin.php`, `setup.php`, die Dateien `robots.txt`, `error.html`, die Sitemap und die Ordner `templates/` und `plugins/`. Dateien und Ordner, deren Name mit einem Punkt beginnt (`.htaccess` u. a.), gibt der Server an den Browser nicht aus, außer `.well-known/`. Alles Übrige liegt außerhalb: der Code (`core/`, `modules/`, `admin/`), die Einstellungen `config/`, die Journale und Sicherungen der Datenbank `storage/` und alle hochgeladenen Dateien `uploads/`. Dateien der offenen Upload-Ordner — Avatare, `all/` und `presentation/` — öffnen sich unter der Adresse `/uploads/...`: Sie liefert `index.php` aus. Dateien von Inhaltstypen, Forum, privaten Nachrichten, Profil und Kommentaren zu Umfragen gehen nur über die geprüfte Adresse des Textes hinaus, der sie nennt. Die direkte Adresse eines geschlossenen Ordners antwortet mit 410.

Den Modus, den das Installationsprogramm gefunden hat, speichert `config/global.php` unter dem Schlüssel `webroot`:

* `public` — das Stammverzeichnis der Website zeigt auf `public/`. Das ist der empfohlene Modus, er ist auf jedem Server sicher.
* `project` — als Stammverzeichnis dient das ganze Projekt, und die Datei `.htaccess` auf Projektebene leitet jede Anfrage nach `public/` um. Das funktioniert nur unter Apache und LiteSpeed mit dem Modul `mod_rewrite`; ohne das Modul lehnt dieselbe Datei alle Anfragen ab, und die Website öffnet sich überhaupt nicht. Dieselbe Datei schaltet die Umleitung auf die Adresse mit Schrägstrich ab (`DirectorySlash Off`), damit ein Ordner des Projekts — zum Beispiel `docs/` — nicht die gleichnamige Adresse der Website `/docs` überdeckt.

### Apache und LiteSpeed

Nötig sind `AllowOverride All` und `mod_rewrite`; die Regeln liegen bereits in `public/.htaccess` und in der `.htaccess` des Projekts. Beim Hosting ist meist nichts einzurichten.

### Nginx

Nginx liest keine `.htaccess`, deshalb muss das Stammverzeichnis der Website auf `public/` zeigen, und die Adressen `/uploads/` müssen bei `index.php` ankommen. Ein fertiger Block `server` gehört zum Lieferumfang — die Datei `nginx.conf.example` im Ordner des Projekts. Kopieren Sie ihn in die Konfiguration der Website und passen Sie `server_name`, `root` und `fastcgi_pass` an. Er enthält bereits das Stammverzeichnis auf `public/`, die Weitergabe von `/uploads/` und fehlenden Adressen an `index.php` sowie das Verbot von PHP und des Markups der Themes. Dort stehen auch das Verbot von Dateien mit einem Punkt am Anfang des Namens und die Weiterleitung von Fehlern auf die eigene Fehlerseite. Die Weitergabe fehlender Adressen an `index.php` ist Pflicht: Auf ihr beruhen die lesbaren Adressen der Seiten. Die Datei verbietet dasselbe wie `public/.htaccess`.

### Günstiges Hosting

Es passt die erste Variante, die das Hosting zulässt:

1. **Das Hosting-Panel erlaubt, das Stammverzeichnis der Website festzulegen** (Beget, Timeweb, ISPmanager, Plesk, cPanel für zusätzliche Domains und Subdomains). Laden Sie das Projekt hoch, zum Beispiel nach `slaed/`, und geben Sie `slaed/public` als Stammverzeichnis der Website an.
2. **Das Stammverzeichnis der Website ist fest vorgegeben** (`public_html`, `www`), **der Server ist Apache oder LiteSpeed.** Laden Sie das ganze Projekt ins Stammverzeichnis: Die `.htaccess` des Projekts leitet die Anfragen nach `public/` um, und Adressen wie `/config/db.php` oder `/storage/...` antworten mit 404.
3. **Das Stammverzeichnis der Website ist fest vorgegeben, aber der Ordner darüber gehört Ihnen** (das klassische Schema von cPanel `/home/<benutzer>/public_html`). Laden Sie das Projekt in den Ordner über dem Stammverzeichnis und verwenden Sie den Inhalt von `public/` als `public_html` selbst. Dann liegen `core/`, `config/`, `storage/` und `uploads/` neben `public_html` und nicht darin. Die Einstiegspunkte finden das Projekt als den Ordner über ihrem eigenen, deshalb kann der Ordner des Stammverzeichnisses beliebig heißen.

> [!WARNING]
> Liest der Server keine `.htaccess` (Nginx, IIS) und dient das ganze Projekt als Stammverzeichnis, sind die Journale, die Sicherungen der Datenbank und die geschlossenen Upload-Ordner für jeden offen. Auf einem solchen Server ist nur das Stammverzeichnis auf `public/` sicher.

### Selbstprüfung

Das System prüft selbst, dass aus dem Netz nur `public/` zugänglich ist. Im Stammverzeichnis des Projekts und in den Ordnern `storage/`, `config/`, `uploads/` und `admin/info/` liegt eine Kontrolldatei `check.txt` mit zufälligem Inhalt. Der Job `selfcheck` des Schedulers ruft jede davon einmal pro Stunde über die Adresse der Website ab und vergleicht die Antwort mit der Datei. Der Antwortcode entscheidet nichts — die Website kann eine Fehlerseite mit dem Code 200 ausgeben —, es entscheidet nur der Inhalt.

* **Geschlossen** — die Antwort enthält die Kontrollzeichenfolge nicht.
* **Offen** — der Server hat die Datei ausgeliefert. Die Warnung nennt die Adresse; richten Sie das Stammverzeichnis der Website auf `public/` aus oder prüfen Sie, ob eine eigene Regel des Servers den Ordner öffnet (`alias`, virtuelles Verzeichnis).
* **Unbekannt** — die Website hat nicht geantwortet. Die Ursache ist meist eine falsche Adresse in den Einstellungen, ein Server, der sich selbst nicht aufrufen kann, oder eine Firewall. Ebenso zählt ein Ordner, in den die Kontrolldatei nicht geschrieben werden konnte. Ein ungeprüfter Ordner gilt nie als geschlossen.

Die Startseite des Admin-Panels zeigt eine Warnung nur, wenn es ein Problem gibt oder seit mehr als einem Tag kein frisches Ergebnis vorliegt (zum Beispiel, wenn der Scheduler stehen geblieben ist). Hier, auf dem ersten Reiter des Bereichs, ist auch das Ergebnis „alles geschlossen“ mit Datum zu sehen. Auf der Startseite ist das das Signal „Verzeichnisschutz“ mit den Worten „Verzeichnis offen“, „Antwort unklar“, „keine Prüfung“ oder „wartet auf den ersten Lauf“. Eine verschwundene Kontrolldatei legt der Job neu an. Ein ausgeschalteter Inhaltstyp lässt sich nur einschalten, wenn die Selbstprüfung den Ordner `uploads/` in diesem Moment geschlossen findet.

---

## Antworten der Formulare des Bereichs

* „Die Änderungen wurden erfolgreich gespeichert.“ — das Formular ist gespeichert.
* „Sicherheits-Token stimmt nicht überein!“ — die Seite ist veraltet. Laden Sie sie neu und wiederholen Sie die Aktion.
* „Fehler beim Schreiben der Datei!“ — die Website konnte die Datei der Einstellungen nicht schreiben. Prüfen Sie die Schreibrechte im Ordner `config/`. Darauf weist auch vorab eine Meldung über dem Formular hin.
* „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ — ein früheres Speichern der Einstellungen ist abgebrochen. Öffnen Sie den Bereich „Einstellungen“ und folgen Sie dem Link „Konfiguration wiederherstellen“ in derselben Warnung. Stellen Sie die Konfiguration wieder her und wiederholen Sie die Aktion.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es antwortet „Das Feld ‚…‘ nimmt eine Zahl von … bis … an.“, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert: 60 Minuten und 600 Sekunden.

| Feld | Von | Bis |
| --- | --- | --- |
| Leerlaufgrenze der Administratorsitzung, in Minuten | 1 | 1440 |
| Gültigkeitsdauer der Challenge (Sekunden) | 60 | 86400 |
