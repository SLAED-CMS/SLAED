# Kontaktaufnahme

Der Bereich **„Kontaktaufnahme“** richtet die Seite ein, über die ein Besucher der Administration der Website schreibt. Die Nachricht des Besuchers geht an die E-Mail-Adresse des Administrators. Der Bereich hat zwei Reiter: „Einstellungen“ und „Hilfe“.

---

## 1. Einstellungen

Zwei Einstellungen stehen im Fenster „Allgemein“. Die Schaltfläche **„Speichern“** steht unter dem Fenster.

| Feld | Bedeutung |
|---|---|
| **Alle Administratoren kontaktieren?** | „Ja“ fügt dem Formular auf der Website die Auswahl des Empfängers „An“ hinzu. Bei „Nein“ gibt es keine Auswahl, und die Nachricht geht an die Adresse der Website |
| **Kontaktinformationen** | Der Text, den die Seite über dem Formular zeigt. Hier stehen Öffnungszeiten, Telefon, Postanschrift |

**Wer in der Auswahl „An“ steht.** In die Auswahl gelangen die Administratoren, bei denen im Profil „E-Mails und Benachrichtigungen erhalten?“ eingeschaltet ist. Auf einer mehrsprachigen Website sieht ein Besucher die Administratoren seiner Sprache und die Administratoren ohne Sprache. Gibt es keinen solchen Administrator, fehlt das Feld „An“ im Formular, und die Nachricht geht an die Adresse der Website.

**Adresse der Website.** Das ist das Feld „E-Mail des Administrators“ in den allgemeinen Einstellungen der Website.

**Kontaktinformationen.** Der Text wird in Markdown geschrieben, HTML steht innerhalb von `[usehtml]`. Die Tags `[usehtml]`, `[usephp]` und `[block=id]` bleiben nur bei einem Administrator mit vollem Zugriff erhalten, bei den übrigen Administratoren entfernt das Formular sie. Der Text fasst 65 535 Bytes, das sind etwa 65 000 lateinische oder 32 000 kyrillische Buchstaben. Einen längeren Text speichert das Formular nicht und nennt die Grenze. Ist das Feld ausgefüllt, heißt die Seite auf der Website „Kontaktinformationen“. Mit einem leeren Feld heißt sie „Kontaktaufnahme“.

Bei Erfolg antwortet das Admin-Panel „Die Änderungen wurden erfolgreich gespeichert.“ Ließ sich die Datei der Einstellungen nicht schreiben, antwortet es „Fehler beim Schreiben der Datei!“ Die Antwort „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ bedeutet, dass ein früheres Speichern der Einstellungen der Website abgebrochen ist und die Website vorerst keine neuen annimmt.

---

## 2. Das Formular auf der Website

Der Besucher sieht die Kontaktinformationen und darunter das Formular.

| Feld | Bedeutung |
|---|---|
| **An** | Die Auswahl des Administrators. In der Zeile stehen sein Nickname und sein Titel. Das Feld gibt es nicht immer, siehe Abschnitt 1 |
| **Ihr Name** | Der Name des Absenders, bis 25 Zeichen |
| **Ihre E-Mail** | Die Adresse, an die der Administrator antwortet |
| **Nachricht** | Der Text der Anfrage |

Einem angemeldeten Benutzer trägt das Formular Name und Adresse aus seinem Profil selbst ein. Einem Gast zeigt das Formular ein Captcha, wenn das Captcha eingeschaltet und in seinen Einstellungen „Kontakt- und Empfehlungsformulare schützen“ eingeschaltet ist. Einen angemeldeten Benutzer prüft das Captcha nicht. Die Schaltfläche **„Senden“** sendet das Formular ab.

---

## 3. Prüfungen beim Senden

Die Website prüft das Formular als Ganzes. Ist auch nur eine Prüfung nicht bestanden, geht die Nachricht nicht ab. Das Formular zeigt alle Ablehnungen auf einmal und lässt das Eingegebene in den Feldern stehen.

| Antwort des Formulars | Ursache |
|---|---|
| „Fehler“ | Der Sicherheitscode des Formulars stimmte nicht überein. Laden Sie die Seite neu und senden Sie das Formular erneut. Dieselbe Antwort kommt, wenn die Mail-Warteschlange die Nachricht nicht angenommen hat, zum Beispiel weil der Empfänger keine Adresse hat. Die Ursache steht dann im Protokoll `error_site.log` des Bereichs „Protokolle“, und der Text des Besuchers bleibt im Formular |
| „Sie haben Ihren Namen nicht eingegeben!“ | Das Feld „Ihr Name“ ist leer |
| „Das Feld mit dem Text ist leer!“ | Das Feld „Nachricht“ ist leer |
| „Der Text ist länger, als dieses Feld aufnehmen kann“ mit der Angabe der Grenze | Die Nachricht ist länger als 65 535 Bytes, das sind etwa 65 000 lateinische oder 32 000 kyrillische Buchstaben |
| „Die E-Mail-Adresse ist ungültig!“ mit einer Erläuterung | Die Adresse sieht nicht wie eine E-Mail-Adresse aus, beginnt mit `www.` oder enthält ein Leerzeichen |
| „Die Prüfung auf einen echten Benutzer wurde nicht bestanden. Senden Sie das Formular erneut, und wenden Sie sich an die Projektverwaltung, falls sich die Ablehnung wiederholt.“ | Das Captcha ist nicht bestanden |

---

## 4. Die E-Mail und ihre Zustellung

Sobald die Nachricht in der Mail-Warteschlange steht, antwortet die Seite „Danke, Ihre Nachricht wurde gesendet!“ und öffnet nach 5 Sekunden die Startseite der Website.

**Wer die E-Mail erhält.** Ist die Auswahl „An“ eingeschaltet, geht die E-Mail an die Adresse aus dem Profil des gewählten Administrators. Als Erstes steht in der Auswahl der Name der Website. Hat der Besucher die Auswahl nicht geändert, geht die E-Mail an die Adresse der Website. Dorthin geht sie auch, wenn das Feld „An“ im Formular fehlt.

**Was in der E-Mail steht.** Der Betreff besteht aus dem Namen der Website und dem Wort „Kontaktaufnahme“. Im Text stehen „Name des Absenders“, „E-Mail des Absenders“ und „Nachricht“. Darunter ergänzt die Website „IP-Adresse“, „Browser“ und „Hash des Browsers“ des Besuchers.

**Wie man antwortet.** Die E-Mail wird von der Adresse der Website gesendet, nicht von der Adresse des Besuchers. Die Adresse des Besuchers steht in der E-Mail als Antwortadresse. Deshalb schreibt die Schaltfläche „Antworten“ des E-Mail-Programms direkt an den Besucher.

**Wie die E-Mail zugestellt wird.** Die Website sendet die E-Mail nicht sofort. Sie stellt sie mit höchster Priorität in die gemeinsame Mail-Warteschlange. Die Warteschlange arbeitet der Scheduler-Job `maildrain` ab. Einen fehlgeschlagenen Versand wiederholt die Warteschlange. Den Zustand der E-Mail zeigt der Bereich „Mail“ auf dem Reiter „Warteschlange“, in der Spalte „Modul“ steht bei ihr `contact`.

Einem angemeldeten Benutzer wird das Senden im Punktesystem als Aktion „Nachricht oder Anfrage“ angerechnet.

> [!IMPORTANT]
> Ist der Job `maildrain` ausgeschaltet oder startet er nicht, sammeln sich die Anfragen der Besucher in der Warteschlange und erreichen den Administrator nicht.

> [!TIP]
> Die Anfragen lassen sich aufteilen, zum Beispiel „Technische Fragen“ an einen Administrator und „Fragen zur Zahlung“ an einen anderen. Schalten Sie dazu die Option „Alle Administratoren kontaktieren?“ ein und prüfen Sie, ob bei jedem Administrator im Profil eine korrekte E-Mail-Adresse angegeben und „E-Mails und Benachrichtigungen erhalten?“ eingeschaltet ist.
