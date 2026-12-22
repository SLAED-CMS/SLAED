# Administration

Im Bereich **„Administration“** legt man die Konten derer an, die sich im Admin-Panel anmelden. Ein Administrator mit vollem Zugriff sieht das gesamte Admin-Panel, den übrigen stehen nur die Module offen, die in ihrem Profil ausgewählt sind.

Die Konten der Administratoren werden getrennt von den Benutzern der Website gespeichert. Ein Administrator meldet sich mit seinem Nickname und seinem Passwort im Admin-Panel an, ein Benutzerprofil der Website braucht er dafür nicht. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich. Er hat drei Reiter: „Home“, „Hinzufügen“ und „Hilfe“.

Was der Bereich kann:

* Konten anlegen, bearbeiten und löschen.
* Zugriffsrechte fein einstellen — von einem einzelnen Modul bis zum vollen Zugriff auf alles (Kontrollkästchen „Voller Zugriff“).
* Die Zugangsdaten (Login und Passwort) automatisch an die E-Mail-Adresse eines neuen Teammitglieds senden.
* Ein eigener Inhaltseditor und eine eigene Sprache der Benachrichtigungen für jeden Administrator.

---

## 1. Home (Liste der Administratoren)

Der Startbildschirm zeigt eine Übersichtstabelle aller im System registrierten Administratoren.

* **Spalten** — „Nickname“, „Rang“, „E-Mail“, „Sprache“, „Zugriff“ und „Optionen“. Die Adresse in der Spalte „E-Mail“ öffnet eine neue E-Mail im Mailprogramm. In der Spalte „Sprache“ steht „Alle“, wenn für den Administrator keine Sprache festgelegt ist.
* **Zugriff** — im Tabellenkopf und in den Zeilen steht ein Schild-Symbol, das Wort zeigt der Tooltip. Ein violettes Schild mit dem Tooltip „Voller Zugriff“ ist ein Administrator mit vollem Zugriff. Ein grünes mit dem Tooltip „Administrator“ hat mindestens ein Zugriffsrecht. Ein graues mit dem Tooltip „Keine“ hat keine Zugriffsrechte.
* **Details** — das Symbol `(i)` neben dem Nickname zeigt beim Überfahren mit der Maus das Datum der Registrierung und des letzten Besuchs.
* **Optionen** — die Schaltfläche mit drei Punkten (Tooltip „Editor“) öffnet zwei Aktionen. „Volle Bearbeitung“ öffnet das Formular des Profils, „Objekt löschen“ löscht das Profil unwiderruflich.
* **Löschen** — das Admin-Panel fragt „Löschen "Nickname"?“ und antwortet nach der Bestätigung „Das Objekt wurde erfolgreich gelöscht.“ Das eigene Konto lässt sich nicht löschen, das Admin-Panel antwortet „Das aktuelle Administratorkonto kann nicht gelöscht werden.“ Auch den letzten Administrator mit vollem Zugriff kann man nicht löschen, die Antwort lautet „Der letzte Administrator mit vollem Zugriff kann nicht gelöscht oder herabgestuft werden“.

---

## 2. Hinzufügen und Bearbeiten

Das Formular zum Hinzufügen und Ändern eines Profils ist in logische Blöcke gegliedert und enthält Pflichtfelder wie auch Hilfsfelder.

### Grunddaten des Profils

| Feld | Beschreibung |
|---|---|
| **Nickname** | Der eindeutige Name (Login) für die Anmeldung im Admin-Panel, bis 25 Zeichen. Die Zeichen `"`, `'`, `.`, `:`, `;`, `/` und `*` sind darin unzulässig. Beim Hinzufügen schlägt das Feld nach einigen eingegebenen Zeichen Nicknames von Benutzern der Website vor. |
| **Rang** | Rolle, Fachgebiet oder Position (zum Beispiel: Chefredakteur, Kommentar-Moderator, SEO-Spezialist). Bis 50 Zeichen. |
| **E-Mail** | Die persönliche E-Mail-Adresse, ein Pflichtfeld. Zwei Administratoren mit derselben Adresse werden nicht gespeichert. An diese Adresse gehen die Benachrichtigungen und die E-Mail mit den Zugangsdaten. Eine Wiederherstellung des Passworts per E-Mail hat das Admin-Panel nicht, ein neues Passwort legt in diesem Formular ein Administrator mit vollem Zugriff fest. |
| **Link** | Die persönliche Website, der Blog oder eine berufliche Seite des Administrators. |
| **Passwort** und **Passwort wiederholen** | Wird beim Anlegen festgelegt. Beide Felder müssen übereinstimmen und dürfen nicht kürzer sein, als die Einstellung „Minimale Passwortlänge“ des Bereichs „Benutzer“ vorgibt. *Beim Bearbeiten des Profils kann das Feld leer bleiben, wenn das Passwort nicht geändert werden soll — das alte Passwort bleibt dann erhalten.* |

### Technische und Systemeinstellungen

| Feld | Beschreibung |
|---|---|
| **E-Mails und Benachrichtigungen erhalten?** | Bei „Ja“ erhält der Administrator E-Mails über neue Beiträge und Kommentare. Ein Administrator mit vollem Zugriff erhält sie für alle Module, die übrigen nur für die Module aus ihren Zugriffsrechten. Solche Administratoren bietet das Kontaktmodul dem Besucher als Empfänger einer E-Mail an, wenn das in seinen Einstellungen eingeschaltet ist. |
| **Editor** | Der persönliche Inhaltseditor dieses Administrators (Plain Plus / Markdown / visuelles HTML), der sich bei ihm beim Veröffentlichen von Neuigkeiten, Artikeln und anderen Inhalten öffnet. In der Hauptkonfiguration (Bereich „Einstellungen“) gibt es keine Wahl des Editors für Administratoren, dort wird nur der Editor der Benutzer eingestellt. Ist kein Editor gewählt, wird er automatisch eingesetzt (standardmäßig `plain`). Der Administrator selbst wechselt ihn auch im laufenden Betrieb — im Fenster „Optionen“ des Admin-Panels, Zeile „Editor“. |
| **Sprache** | Das Feld gibt es nur, wenn auf der Website die Mehrsprachigkeit eingeschaltet ist. Es legt die Sprachversion der Website fest, nach der der Administrator Benachrichtigungen erhält und in deren Kontaktformular er angezeigt wird. Die Sprache des Admin-Panels wird hier nicht festgelegt. Sie wählt jeder Administrator selbst im Fenster „Optionen“ des Admin-Panels, Zeile „Sprache“. |
| **Voller Zugriff** und **Zugriffsrechte** | Die Rechte des Administrators, beschrieben in Abschnitt 3. |

### Welchen Inhaltseditor wählen

Jeder Administrator wählt seinen Editor selbst im Feld **„Editor“**. Es stehen fünf Inhaltseditoren zur Verfügung. In der Liste des Feldes tragen sie ihre vollen Namen: „Plain Plus“, „TOAST UI Markdown 3“, „CodeMirror 6“, „TinyMCE 8 Community“ und „CKEditor 5“.

| Editor | Was es ist | Für wen er passt |
|---|---|---|
| **Plain Plus** | Ein einfaches Textfeld ohne Zusätze; Markup über Markdown und Spezial-Tags. | Für alle, die schnell schreiben oder das Markup von Hand einfügen. |
| **TOAST UI** | Ein Markdown-Editor mit zwei Modi — **Markdown** (Quelltext) und **HTML WYSIWYG** (visuell); beide Modi speichern Markdown. | Die universelle Wahl: sowohl visuell als auch im Quelltext. |
| **CodeMirror** | Ein Quelltext-Editor mit Hervorhebung von Markdown, Suche und Einklappen; speichert Markdown wie TOAST UI. | Für alle, die Markdown von Hand schreiben und das Markup sehen wollen. |
| **TinyMCE** | Ein visueller WYSIWYG-Editor, speichert fertiges HTML. | Für alle, die an Bearbeitung „wie in Word“ gewöhnt sind. |
| **CKEditor** | Ein visueller WYSIWYG-Editor, speichert fertiges HTML. | Eine Alternative zu TinyMCE. |

> [!NOTE]
> Plain Plus, TOAST UI und CodeMirror speichern den Text so, wie er eingegeben wurde. Das Markdown-Markup und die Spezial-Tags wandelt die Website in Formatierung um, wenn sie die Seite anzeigt. Die Zeichen `<` und `>` erscheinen in einem solchen Text als gewöhnliche Zeichen, nicht als HTML. TinyMCE und CKEditor speichern fertiges HTML. Die vollständige Beschreibung der Formate für Speicherung und Verarbeitung steht in der Hilfe des Bereichs „Einstellungen“, Abschnitt „Inhaltseditoren“.

**Rohes HTML in Plain Plus, TOAST UI und CodeMirror.** Beliebiges HTML wird in diesen Modi mit dem paarigen Spezial-Tag **usehtml** eingefügt. Der öffnende Tag `[usehtml]` steht vor dem Fragment, der gleiche schließende (mit einem Schrägstrich vor dem Wort) danach. In TOAST UI fügt die Schaltfläche „HTML“ in der Werkzeugleiste diesen Tag ein. Daneben fügt die Schaltfläche „PHP“ den paarigen Tag **usephp** ein — die Ausführung von PHP-Code bei der Ausgabe. Beide Tags stehen nur einem Administrator mit vollem Zugriff zur Verfügung. Bei den übrigen werden sie beim Speichern entfernt, und die Schaltflächen erscheinen nicht in der Werkzeugleiste.

**Im Inhalt verfügbares Markup.** Der Umfang ist für alle Editoren gleich, weil ihn ein einziger Parser bei der Ausgabe verarbeitet: Markdown (CommonMark mit den Erweiterungen von GFM) und die Spezial-Tags von SLAED. Emojis sind gewöhnliche Zeichen des Textes.

* **Allen, auch Besuchern** — Markdown, `[hide]`, `[tabs=N]` mit `[tab=…]` und `[attach=…]`
* **Dem Administrator mit vollem Zugriff** — zusätzlich `[usehtml]`, `[usephp]` und `[block=ID]`

Der Tag `[block=ID]` zeigt auf der Website den eingeschalteten Block mit dieser Nummer aus dem Bereich „Blöcke und Banner“. Bei den übrigen Autoren werden `[usehtml]`, `[usephp]` und `[block=ID]` beim Speichern entfernt.

Eine Umfrage wird über das Feld „Umfragen“ im Formular zum Hinzufügen an einen Beitrag gebunden und als Block über dem Text angezeigt. An eine beliebige Stelle des Textes setzt eine Umfrage ein Administrator mit vollem Zugriff. Dazu fügt er mit dem Tag `[block=ID]` den Block der Umfrage ein.

Um einen Tag als Beispiel zu zeigen, statt ihn auszuführen, setzen Sie ihn in Backticks — Code wird vor den Spezial-Tags verarbeitet.

Die vollständige Tabelle mit allen Schreibweisen, Parametern und Einschränkungen steht in der Hilfe des Bereichs „Einstellungen“, Abschnitt „Markup des Inhalts“.

**Automatische Auswahl und Wechsel.** Ist kein Editor gewählt, gilt `plain`. Den Editor kann man jederzeit wechseln — hier im Profil oder im Fenster „Optionen“ des Admin-Panels, Zeile „Editor“. Der Wechsel wirkt sich nur auf neue Speicherungen aus, bereits gespeicherte Inhalte werden nicht umgewandelt.

### Benachrichtigung per E-Mail

Einem neuen Administrator kann das Admin-Panel selbst eine E-Mail mit Nickname und Passwort senden.

* **Text der Mitteilung** — ein fertiger Begrüßungstext mit den Platzhaltern `[login]` und `[pass]`. Beim Senden treten an ihre Stelle der Nickname und das Passwort aus dem Formular. Der Text wird direkt im Formular bearbeitet, in einem einfachen Textfeld, das Markup der E-Mail ist Markdown.
* **Wann verwenden** — beim Hinzufügen eines neuen Redakteurs oder Moderators. Legen Sie das Profil an, geben Sie ein Passwort ein und aktivieren Sie das Kontrollkästchen, dann sendet das Admin-Panel eine E-Mail mit den Anmeldedaten.
* **Wie einschalten** — das Kontrollkästchen „Mitteilung an die E-Mail-Adresse des Benutzers senden?“ öffnet das Feld „Text der Mitteilung“. Nach dem Speichern antwortet das Admin-Panel „Die Nachricht wurde an die E-Mail-Adresse des Benutzers gesendet!“
* **Anmeldeadresse** — der fertige Text enthält nur Nickname und Passwort. Die Adresse für die Anmeldung im Admin-Panel fügen Sie selbst in den Text ein.

> [!WARNING]
> Ist die Option „Mitteilung an die E-Mail-Adresse des Benutzers senden?“ beim **Bearbeiten** eines bestehenden Profils gewählt, geht die E-Mail nur zusammen mit einem neuen Passwort hinaus. Das alte Passwort ist in der Datenbank als nicht umkehrbarer Hash gespeichert und lässt sich nicht in `[pass]` einsetzen. Ohne neues Passwort wird gespeichert, aber keine E-Mail gesendet.

### Speichern und Ablehnungen

Die Schaltfläche „Speichern“ schreibt das Profil, und das Admin-Panel antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Bei einer Ablehnung öffnet sich das Formular erneut mit einer Liste der Gründe. Beim Hinzufügen bleibt das Eingegebene in den Feldern, beim Bearbeiten kehren die Felder zu den gespeicherten Werten zurück.

| Meldung | Grund |
|---|---|
| „Bitte die erforderlichen Felder ausfüllen!“ | Der Nickname ist nicht ausgefüllt. |
| „Der Benutzername enthält unzulässige Zeichen!“ | Der Nickname enthält ein unzulässiges Zeichen. Bei leerem Nickname steht diese Meldung zusammen mit der vorigen. |
| „Der Benutzer existiert schon!“ | Der Nickname ist von einem anderen Administrator belegt. |
| „Diese E-Mail-Adresse ist bereits registriert!“ | Die Adresse ist von einem anderen Administrator belegt. |
| „Die E-Mail-Adresse ist ungültig!“ | Die Adresse ist nicht in der Form `email@domain.com` geschrieben. |
| „Sie haben kein Passwort eingegeben und das Passwort nicht wiederholt!“ | Nur eines der beiden Passwortfelder ist ausgefüllt, beim Hinzufügen keines. |
| „Die eingegebenen Passwörter stimmen nicht überein!“ | Passwort und Wiederholung unterscheiden sich. |
| „Minimal zulässige Anzahl der Zeichen im Passwort“ | Das Passwort ist kürzer als die Zahl, die die Meldung nennt. |
| „Der volle Zugriff des aktuellen Administratorkontos kann nicht entfernt werden“ | Sie haben im eigenen Profil das Kontrollkästchen „Voller Zugriff“ deaktiviert. |
| „Der letzte Administrator mit vollem Zugriff kann nicht gelöscht oder herabgestuft werden“ | Das Kontrollkästchen „Voller Zugriff“ wurde beim einzigen Administrator mit vollem Zugriff deaktiviert. |
| „Sicherheits-Token stimmt nicht überein!“ | Die Seite ist veraltet. Laden Sie sie neu und wiederholen Sie den Vorgang. |
| „Fehler“ | Die Datenbank hat den Eintrag nicht angenommen. Speichern Sie erneut. |
| „Nichts gefunden“ | Das Profil ist bereits gelöscht, zum Beispiel von einem anderen Administrator. |

---

## 3. Zugriffsrechte (Permissions)

In der Liste „Zugriffsrechte“ des Formulars stehen alle Module der Website, die einen eigenen Bereich im Admin-Panel haben. Ein neues Modul (zum Beispiel ein Shop) erscheint von selbst in der Liste, ein gelöschtes verschwindet. Der Tooltip am Titel zeigt den Namen des Moduls.

Um Zugriff zu geben, wählen Sie einfach mit den Kontrollkästchen (Checkboxen) die Module aus, mit denen der Mitarbeiter arbeiten soll. Auf der Startseite des Admin-Panels und im Menü sieht er nur seine Bereiche.

Die Zugriffsrechte des Bereichs „Inhalte“ stehen am Ende der Liste. Das Kontrollkästchen „Node-Typen und ihre Einstellungen“ öffnet den ganzen Bereich mit den Typen, das Kontrollkästchen eines Typs nur die Beiträge dieses Typs. Die Systembereiche des Admin-Panels (Gruppen, Administratoren, Sicherheit, Protokolle und andere Bereiche ohne Modul) sind nur für einen Administrator mit vollem Zugriff zugänglich. Den übrigen Administratoren antworten sie mit der Seite „Fehler 404“, und ihre Anfragen an diese Bereiche schreiben nichts.

> [!TIP]
> **Vorübergehende Sperre.** Einem Administrator kann man vorübergehend alle Bereiche entziehen, ohne das Profil zu löschen, zum Beispiel für die Zeit seines Urlaubs oder einer Untersuchung. Öffnen Sie dazu die Bearbeitung und entfernen Sie alle Häkchen der erlaubten Module und bei „Voller Zugriff“. Anmelden kann er sich weiterhin, sieht im Admin-Panel aber keinen einzigen Bereich. Um auch die Anmeldung zu sperren, legen Sie ein neues Passwort für ihn fest oder löschen Sie das Profil.

### Option „Voller Zugriff“

Ist dieses Kontrollkästchen aktiviert, wirken die einzelnen Kontrollkästchen der Module nicht. Der Administrator erhält Zugriff auf alle Bereiche des Admin-Panels, auch auf die Systembereiche, zum Beispiel „Einstellungen“ und „Datenbank“.

---

## 4. Anmeldung und Sitzung

Der Administrator öffnet die Adresse des Admin-Panels, gibt „Nickname“ und „Passwort“ ein und klickt auf „Anmelden“.

* **Falsche Daten** — das Formular antwortet „Login fehlerhaft! Bitte noch einmal versuchen...“
* **Limit der Versuche** — nach 5 Fehlversuchen mit einem Nickname wird die Anmeldung mit ihm von dieser Adresse aus gesperrt. Nach 30 Fehlversuchen mit beliebigen Nicknames wird jede Anmeldung von dieser Adresse aus gesperrt. Das Formular antwortet „Zu viele Fehlversuche. Bitte versuchen Sie es in 15 Minuten erneut.“ Die Frist läuft ab dem ersten Fehlversuch. Eine erfolgreiche Anmeldung setzt den Zähler des eigenen Nicknames zurück.
* **Captcha** — erscheint im Anmeldeformular, wenn die Einstellung „Captcha beim Administrator-Login“ des Bereichs „Sicherheit“ es vorsieht. Ist die Prüfung nicht bestanden, antwortet das Formular „Die Prüfung auf einen echten Benutzer wurde nicht bestanden.“ und bittet, das Formular erneut zu senden.
* **Eine Adresse** — die Sitzung ist an die Adresse gebunden, von der aus die Anmeldung erfolgte. Eine Anmeldung mit demselben Konto von einer anderen Adresse beendet die bereits offene Sitzung.
* **Wechsel von Nickname oder Passwort** — danach meldet sich der Administrator neu an. Das gilt auch für Ihre Sitzung, wenn Sie Ihr eigenes Profil ändern.
* **Leerlauf** — eine Sitzung ohne Aktionen beendet das Admin-Panel nach der Einstellung „Leerlaufgrenze der Administratorsitzung, in Minuten“ des Bereichs „Sicherheit“.
* **Erster Administrator** — solange es im System keinen einzigen Administrator gibt, zeigt die Adresse des Admin-Panels das Formular „Einrichtung der Administration“. Es legt einen Administrator mit vollem Zugriff an. Der Schalter „Benutzer anlegen?“ legt bei „Ja“ auf der Website einen Benutzer mit demselben Nickname und Passwort an. Gibt es auf der Website bereits einen Benutzer mit diesem Nickname, wird sein Konto gelöscht und neu angelegt: Der Avatar und die übrigen Daten des bisherigen Profils bleiben nicht erhalten. Um den bestehenden Benutzer unverändert zu lassen, wählen Sie „Nein“.

---

## 5. Sicherheit der Konten

> [!IMPORTANT]
> **Getrennte Konten.** Administratoren und Benutzer der Website werden getrennt gespeichert. Das Formular dieses Bereichs legt keinen Benutzer der Website an, und eine Registrierung auf der Website gibt keine Rechte im Admin-Panel.

> [!CAUTION]
> **Grundschutz.** Im Modul **„Sicherheit“** lassen sich die Felder „Zusätzlicher Login des Administrators“ und „Zusätzliches Passwort des Administrators“ ausfüllen. Dann fragt das Admin-Panel sie per HTTP-Authentifizierung vor dem eigenen Anmeldeformular ab. Geben Sie sie jedem neuen Administrator weiter, sonst gelangt er nicht bis zum Anmeldeformular.

> [!CAUTION]
> **Wechsel der URL.** Ist die Anmeldedatei des Admin-Panels im Bereich „Sicherheit“ umbenannt (zum Beispiel wurde aus `admin.php` die Datei `my_office.php`), öffnet das Admin-Panel die alte Adresse nicht. Die E-Mail mit den Zugangsdaten enthält die Anmeldeadresse nicht. Geben Sie die neue Adresse unbedingt jedem Administrator persönlich weiter.
