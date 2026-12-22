# Benutzer

Im Bereich **„Benutzer“** verwaltet der Administrator die Konten der Teilnehmer der Website und richtet die Registrierung, die Avatare und die Anmeldung über Google und Microsoft ein.

---

## 1. Verwaltung der Benutzer (Home)

Auf dem Hauptreiter steht die Liste aller registrierten Teilnehmer.

### Tabelle der Teilnehmer

* **Spalten** — „№“, „Nickname“, „IP-Adresse“, „E-Mail“, „Registrierung“ und „Optionen“.
* **Tooltips** — das Symbol `(i)` vor dem Nickname öffnet einen Tooltip. Darin stehen „Hash des Browsers“, „Letzter Besuch“, „Spezialgruppe“, „Website“, „Geschlecht“ und „Punkte“ des Teilnehmers.
* **Schnellsuche** — die Suche läuft über ein Feld, und anfangs ist „Nickname“ gewählt. In der Liste „Suche“ gibt es außerdem „№“, „E-Mail“, „IP-Adresse“, „Link“ und „Punkte“. Wählen Sie das Feld und geben Sie den Wert ein. „Link“ sucht nach der Adresse der Website aus dem Profil. „Punkte“ zeigt die Teilnehmer, die mindestens so viele Punkte haben wie die eingegebene Zahl. Die übrigen Felder finden einen Eintrag anhand eines Teils des Wertes.
* **Optionen** — die Spalte „Optionen“ öffnet die Aktionen der Zeile. „Volle Bearbeitung“ öffnet das Formular des Teilnehmers, ebenso die Taste E auf der Zeile unter dem Cursor. „OAuth-Verknüpfungen“ zeigt die externen Dienste, die mit dem Teilnehmer verknüpft sind. „IP-Adresse sperren“ gibt es, wenn die Adresse des Teilnehmers bekannt ist. „Objekt löschen“ löscht das Konto.
* **Spezialgruppe** — am Nickname eines Mitglieds einer Spezialgruppe steht ein violetter Chip mit ihrem Namen. Der Nickname wird vollständig angezeigt, ein langer Gruppenname wird mit Auslassungspunkten gekürzt. Der volle Name steht im Tooltip des Chips. In der Ansicht „Vollständig“ und in den Karten rückt der Chip vollständig unter den Nickname. Die Liste **„Spezialgruppe“** im Filter zeigt nur ihre Mitglieder. Die Auswahl gilt sofort und lässt sich mit der Suche kombinieren.
* **E-Mail, Besuch, Beiträge und Punkte** — vier weitere Listen des Filters grenzen die Auswahl ein und lassen sich mit der Suche und der Spezialgruppe kombinieren. **E-Mail** „Unzustellbar“ lässt die Teilnehmer übrig, deren Adresse im Bereich „Mail“ auf dem Reiter „Unzustellbar“ steht. **Letzter Besuch** mit der Wahl „Vor über einem Jahr“, „Vor über 5 Jahren“ oder „Vor über 10 Jahren“ zählt ab dem letzten Besuch. Bei jemandem, der nie da war, zählt das Datum der Registrierung. „Nie“ lässt die übrig, die nie da waren. **Beiträge** zählt Kommentare, Forennachrichten und Beiträge des Teilnehmers zusammen, ihre Werte sind „Keine“, „Bis 5“ und „Bis 20“. Die Liste **Punkte** hat die Werte „Bis 100“, „Bis 500“ und „Bis 1000“. Die Auswahl gilt sofort.
* **Sperrung der Adresse** — in der Spalte „IP-Adresse“ steht die Adresse, von der aus sich der Teilnehmer zuletzt angemeldet hat. Die Aktion „IP-Adresse sperren“ öffnet den Bereich „Sicherheit“ mit dieser Adresse im Sperrformular. Gesperrt wird die Adresse, nachdem jenes Formular gespeichert ist.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende der Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unter der Tabelle stehen „Ausgewählt: N“, die Auswahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin nimmt die Schaltfläche „Rückgängig“ in der Benachrichtigung sie zurück. Genauso funktionieren der Reiter „Neu“ und die Liste der OAuth-Verknüpfungen. Es gibt eine Aktion — **Löschen**, und sie tut für jeden ausgewählten Eintrag dasselbe wie das Löschen aus dem Menü der Zeile.

**Alle Seiten.** Ist die ganze Seite ausgewählt und gibt es mehr als eine Seite, erscheint über der Tabelle das Angebot **„Alle N auswählen“**, also alle Zeilen der aktuellen Suche. Die gewählte Aktion geht dann nach denselben 10 Sekunden an den Server, in Paketen zu je 100 Zeilen. Die Zeile über der Tabelle zeigt „X von N verarbeitet“. Die Schaltfläche „Pause“ hält die Arbeit an und setzt sie fort, „Auswahl aufheben“ setzt die Auswahl auf die Seite zurück. Zeilen, die nach dem Anzeigen der Liste hinzugekommen sind, bleiben unberührt. Ein geschlossener Tab hält die Arbeit an, das bereits Verarbeitete bleibt.

**Was das Löschen entfernt.** Das Konto, seine Favoriten, die OAuth-Verknüpfungen, die Adresse des Profils und den hochgeladenen Avatar. Kommentare bleiben ohne den Namen des Autors auf der Website. Private Nachrichten verschwinden aus den Ordnern des Gelöschten, beim Gesprächspartner bleiben sie erhalten. Themen und Nachrichten im Forum und die Beiträge des Teilnehmers bleiben auf der Website. Das Löschen lässt sich nicht rückgängig machen. Danach antwortet das Admin-Panel „Das Objekt wurde erfolgreich gelöscht.“

**Verwaiste Konten.** Wählen Sie „Unzustellbar“ in der Liste „E-Mail“, „Vor über 5 Jahren“ in der Liste „Letzter Besuch“ und „Keine“ in der Liste „Beiträge“. Wählen Sie danach die nötigen Zeilen oder die ganze Auswahl über „Alle N auswählen“ aus und wählen Sie „Löschen“.

### Bearbeiten des Profils

Im Formular „Volle Bearbeitung“ ändert der Administrator beliebige Daten des Teilnehmers. Die Adresse des Profils wird aus dem Nickname gebildet, zum Beispiel `/users/eduard`, deshalb verschiebt ein neuer Nickname auch die Adresse. Die bisherige Adresse antwortet dauerhaft mit einer Weiterleitung 301 auf die neue und geht nicht an den nächsten Inhaber dieses Nicknames über.
> [!IMPORTANT]
> Das Häkchen **„Mitteilung an die E-Mail-Adresse des Benutzers senden?“** öffnet das Feld „Text der Mitteilung“ mit einer fertigen E-Mail. Die E-Mail geht nur zusammen mit einem neuen Passwort hinaus. Beim Bearbeiten ohne neues Passwort geht keine E-Mail hinaus, denn für `[pass]` gibt es nichts einzusetzen. Im Text wird `[login]` durch den Nickname ersetzt und `[pass]` durch das neue Passwort. Nach dem Senden antwortet das Admin-Panel „Die Nachricht wurde an die E-Mail-Adresse des Benutzers gesendet!“

---

## 2. Hinzufügen eines neuen Benutzers

Auf dem Reiter **„Hinzufügen“** registriert der Administrator einen Teilnehmer selbst. Das Formular besteht aus fünf Fenstern — **Benutzer**, **Profil**, **Einstellungen**, **Punkte und Warnungen** und **Benachrichtigung**. Beim Bearbeiten zeigt die Kopfzeile des Fensters „Benutzer“ den Nickname. Pflicht sind „Nickname“, „E-Mail“, „Passwort“ und „Passwort wiederholen“. Das Passwort wird genauso geprüft wie bei der Registrierung auf der Website. Beide Felder müssen ausgefüllt sein, übereinstimmen und mindestens so lang sein wie die Zahl aus der Einstellung „Minimale Passwortlänge“ dieses Bereichs. Beim Bearbeiten behalten leere Passwortfelder das bisherige Passwort bei.

In den Fenstern stehen folgende Felder.

* **Benutzer** — „Nickname“ bis 25 Zeichen, „E-Mail“, „Passwort“ und „Passwort wiederholen“ bis 25 Zeichen, „Rang“, „Spezialgruppe“ und das Datum „Registrierung“. Eine Spezialgruppe wird zuerst im Bereich „Benutzergruppen“ angelegt.
* **Profil** — „URL der Website“, „Tätigkeit“, „Ort“, „Interessen“, „Geburtstag“, „Geschlecht“, die zusätzlichen Felder des Profils und „Signatur“. Das Feld „Avatar“ mit dem Dateinamen des Avatars gibt es nur bei einem Teilnehmer mit Avatar. Löschen Sie den Namen und speichern Sie das Formular, um den Avatar zu entfernen.
* **Einstellungen** — „Anderen Benutzern meine E-Mail-Adresse zeigen?“, „Newsletter per E-Mail erhalten?“, „Theme“, „Sprache“ und das eigene Menü. Das Feld „Sprache“ gibt es nur auf einer mehrsprachigen Website.
* **Punkte und Warnungen** — der Kontostand „Punkte“, fünf Felder „Warnung“ und der Schalter „Nachrichten des Benutzers vom Moderator prüfen lassen?“ Eine Warnung ist ein kurzer Text für den Teilnehmer, zum Beispiel „Flood im Thema über das Wetter“. Die Website zeigt die Warnungen als Liste im Profil des Teilnehmers und im Tooltip an seinem Namen. Ein leeres Feld wird nicht gespeichert. Das Zeichen `|` und HTML-Tags werden aus dem Text entfernt.
* **Benachrichtigung** — das Häkchen „Mitteilung an die E-Mail-Adresse des Benutzers senden?“ und der Text der E-Mail.

Ausführlicher zu vier davon.

* **Eigenes Menü** — der Schalter „Persönliches Menü aktivieren?“ schaltet das persönliche Menü des Teilnehmers ein. Seine Links werden im Feld „Eigenes Menü“ in Markdown geschrieben. Das Menü erscheint für den Teilnehmer in einem seitlichen Block auf allen Seiten der Website. Der Schalter wirkt ab der nächsten Anmeldung des Teilnehmers auf der Website.
* **Punktesystem (Punkte)** — der Kontostand wird nur zum Lesen angezeigt. Ändern lässt er sich mit dem Feld „Änderung des Kontostands, mit Vorzeichen“. Den Grund schreibt man daneben ins Feld „Grund der Änderung“, er ist Pflicht. In das Feld kommt eine ganze Zahl von -1000000 bis 1000000 außer null, zum Beispiel `50` oder `-20`. Die Korrektur wird mit dem Namen des Administrators in das Punktejournal geschrieben. Beide Felder gibt es nur beim Bearbeiten eines Teilnehmers. Ein Plus vor der Zahl wird nicht gesetzt. Der Grund ist reiner Text bis 255 Zeichen, ohne Markup. Abziehen lässt sich nicht mehr, als auf dem Kontostand ist. Die Regeln der Vergabe und das Journal beschreibt die Hilfe zum Bereich „Benutzergruppen“.
* **Moderation der Nachrichten** — der Schalter „Nachrichten des Benutzers vom Moderator prüfen lassen?“ Bei „Ja“ erscheint jede Veröffentlichung des Teilnehmers, zum Beispiel ein Kommentar oder ein Thema im Forum, erst nach der Prüfung durch einen Moderator auf der Website.
* **Themes** — das Feld „Theme“ gibt es, wenn in „Einstellungen“ „Wechsel des Themes erlauben?“ eingeschaltet ist und die Website mehr als ein Theme angenommen hat. Darin wird das persönliche Theme des Teilnehmers gewählt.

**Ablehnungen des Formulars.** Das Formular kehrt mit den eingegebenen Daten und einer Meldung zurück. Die Passwortfelder sind dabei leer, und das Passwort wird neu eingegeben.

* „Bitte die erforderlichen Felder ausfüllen!“ — Nickname oder E-Mail fehlt.
* „Die E-Mail-Adresse ist ungültig! Bitte verwenden Sie das Standardformat (email@domain.com)“ — die Adresse ist falsch geschrieben oder länger als 255 Zeichen.
* „Der Benutzer existiert schon!“ und „Diese E-Mail-Adresse ist bereits registriert!“ — der Nickname oder die Adresse ist durch einen Teilnehmer oder durch einen Antrag vom Reiter „Neu“ belegt.
* „Der Benutzername enthält unzulässige Zeichen!“ — der Nickname enthält ein verbotenes Zeichen.
* „Sie haben kein Passwort eingegeben und das Passwort nicht wiederholt!“, „Die eingegebenen Passwörter stimmen nicht überein!“ und „Minimal zulässige Anzahl der Zeichen im Passwort“ mit einer Zahl — das Passwort hat die Prüfung nicht bestanden.
* „Die Änderung des Kontostands muss eine ganze Zahl von -1000000 bis 1000000 außer null sein und braucht einen Grund.“ — falsche Zahl oder leerer Grund.
* „Diese Korrektur des Kontostands wurde bereits gespeichert. Prüfen Sie den Kontostand; ein erneutes Senden des Formulars bucht eine neue Korrektur.“ — dasselbe Formular wurde ein zweites Mal gesendet.
* „Der Kontostand wurde nicht geändert: Das Punktesystem hat die Korrektur abgelehnt.“ — die übrigen Felder des Formulars sind gespeichert, der Kontostand hat sich nicht geändert.

---

## 3. Neu

Auf dem Reiter stehen die Registrierungsanträge, die noch nicht aktiviert sind. Ein Antrag entsteht nach dem Registrierungsformular auf der Website und wartet, bis der Besucher den Link aus der E-Mail öffnet oder auf die Schaltfläche der Aktivierung klickt. Solange es keine Anträge gibt, antwortet der Reiter „Alles geprüft: Die Warteschlange ist leer.“

Die Liste hat die Spalten „№“, „Nickname“, „E-Mail“, „Code“, „Registrierung“ und „Optionen“. Die Suche läuft über das Feld „Nickname“ oder „E-Mail“. Der Administrator kann:
* **Aktivieren** — öffnet die Aktivierungsseite der Website, und der Antrag wird zu einem Konto.
* **Objekt löschen** im Menü der Zeile und **Löschen** bei ausgewählten Zeilen — entfernen den Antrag, zum Beispiel eine Spam-Registrierung. Das Admin-Panel antwortet „Das Objekt wurde erfolgreich gelöscht.“

> [!IMPORTANT]
> Ein Antrag gilt 24 Stunden. Anträge, die älter als einen Tag sind, löscht die Website bei der nächsten Aktivierung eines beliebigen Antrags, und aktivieren lassen sie sich dann nicht mehr. Bis zum Löschen sind Nickname und E-Mail des Antrags belegt, und eine neue Registrierung mit ihnen wird abgelehnt. Um sie sofort freizugeben, löschen Sie den Antrag.

---

## 4. Einstellungen des Moduls

Der Reiter legt die Regeln für Avatare, Registrierung, Anmeldung und Profile fest. Er hat zwei Fenster — „Avatar“ und „Registrierung, Anmeldung und Profil“, und die Schaltfläche „Speichern“ gilt für beide.

### Block „Avatar“

* **Hochladen von Avataren erlauben?** — erlaubt dem Teilnehmer, ein eigenes Bild hochzuladen. Bei „Nein“ bleibt dem Teilnehmer die Galerie fertiger Avatare, ein Moderator des Bereichs lädt ein Bild auch bei „Nein“ hoch.
* **Avatar-Ordner unter `uploads/`** — der Ordner für hochgeladene Avatare, im Lieferumfang `avatars`. Die Dateien dieses Ordners sind über die direkte Adresse erreichbar. Das ist der Name eines einzelnen Ordners aus lateinischen Buchstaben, Ziffern, `_` und `-`. Ein Name mit anderen Zeichen wird nicht gespeichert, und der bisherige Ordner bleibt.
* **Zulässige Bildformate** — Endungen durch Komma getrennt ohne Leerzeichen, zum Beispiel `jpg,jpeg,gif,png`. Beim Speichern wird aus der Liste alles außer lateinischen Buchstaben, Ziffern und Kommas entfernt. Eine leere Liste wird zu `gif,jpg,jpeg,png`.
* **Größe einer Datei** — die Grenze für die Größe einer gesendeten Datei, in Megabyte. Ein Bruchwert wird mit Punkt geschrieben, zum Beispiel `0.5`. Die Größe wird vor dem Verkleinern des Bildes geprüft, deshalb lässt eine Grenze von 5 MB ein gewöhnliches Handyfoto durch, eine schwerere Datei wird wegen der Größe abgelehnt.
* **Maximal zulässige Breite und Höhe des Bildes** — die Grenzen des Avatars in Pixeln. Ein größeres Bild wird beim Hochladen auf sie verkleinert, unter Wahrung der Proportionen. Eine Animation, die größer als die Grenzen ist, wird abgelehnt. Einzelheiten stehen in der Hilfe des Bereichs „Datei-Manager“, Teil „Bild größer als die Grenzen“.
* **Kontingent des Verzeichnisses** — die Grenze für die Summe der Dateien im Avatar-Ordner, in Megabyte. Ein Upload, mit dem der Ordner das Kontingent überschreiten würde, wird mit der Meldung „Kontingent des Verzeichnisses“ und seiner Größe abgelehnt. Wie viel belegt ist, zeigt das Fenster der Avatar-Dateien im Profil.

**Der bisherige Avatar wird von der Festplatte gelöscht.** Das geschieht, wenn der Teilnehmer einen neuen Avatar hochlädt, einen fertigen aus der Galerie wählt oder wenn das Konto gelöscht wird. Die fertigen Avatare des Themes werden nie gelöscht. Erhalten bleiben auch eine Datei, die ein anderer Teilnehmer nutzt, und ein Bild mit altem Namen, den nicht die Website vergeben hat.

### Block „Registrierung, Anmeldung und Profil“

* **Minimale Passwortlänge** — von 3 bis 10 Zeichen. Ein kürzeres Passwort wird bei der Registrierung und bei der Änderung abgelehnt, die Meldung nennt diese Zahl. Ein Passwort, das das System selbst vergibt, ist mindestens 12 Zeichen lang.
* **Typ der Begrüßung der anonymen Besucher** — „Anmeldeformular“ setzt die Felder für Nickname und Passwort in die Kopfzeile der Website. „Link zur Anmeldung und Registrierung“ lässt dort nur den Link „Anmelden oder registrieren“.
* **Registrierung ohne Bestätigung per E-Mail?** — bei „Ja“ zeigt die Website gleich nach dem Registrierungsformular Nickname, Passwort und die Schaltfläche „Account aktivieren“. Bei „Nein“ erhält der Besucher eine E-Mail mit einem Aktivierungslink, der 24 Stunden gilt. Hat der Besucher kein Passwort eingegeben, vergibt die Website es selbst.
* **Benutzer an der letzten IP-Adresse erkennen?** — bei „Ja“ gilt die Anmeldung nur von der Adresse, von der aus sich der Teilnehmer angemeldet hat. Von einer anderen Adresse aus erkennt ihn die Website nicht, bis er sich erneut anmeldet. Teilnehmer mit wechselnder Adresse (Mobilfunknetz) müssen sich oft anmelden.
* **Registrierung neuer Benutzer aktivieren?** — bei „Nein“ antwortet die Registrierungsseite „Die Registrierung neuer Benutzer ist deaktiviert!“ Ein neues Konto über Google oder Microsoft entsteht ebenfalls nicht, die Verknüpfung eines externen Dienstes mit einem bestehenden Konto funktioniert aber. Der Administrator fügt auch bei „Nein“ Teilnehmer auf dem Reiter „Hinzufügen“ hinzu.
* **Wechsel des Themes erlauben?** — bei „Ja“ erscheint in den Profileinstellungen die Auswahl eines Themes unter denen, die das System angenommen hat.
* **Profile nur registrierten Benutzern zeigen?** — bei „Ja“ öffnet ein Gast keine Profile und sieht keine Links auf sie. Teilnehmern und Moderatoren des Bereichs stehen die Profile offen.
* **Bestätigung der Regeln bei der Registrierung verlangen?** — bei „Ja“ zeigt das Registrierungsformular den Text aus dem Feld „Regeln für die Registrierung“ und das Häkchen „Ich akzeptiere die Nutzungsbedingungen“. Ohne Häkchen antwortet die Website „Sie müssen die Regeln und Nutzungsbedingungen akzeptieren!“
* **Verbotene Namen und Verbotene E-Mail-Adressen** — die Werte werden durch Komma getrennt geschrieben. Beim Speichern werden Leerzeichen entfernt und alle Buchstaben kleingeschrieben. Eine Registrierung mit einem solchen Nickname oder einer solchen Adresse wird mit „Dieser Name darf nicht verwendet werden!“ oder „Diese E-Mail-Adresse darf nicht verwendet werden!“ abgelehnt. Nickname und Adresse werden als Ganzes verglichen, deshalb lässt sich so keine ganze E-Mail-Domain sperren.

Die Schaltfläche „Speichern“ antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Ablehnungen beim Speichern:

* **„Das Feld ‚…‘ nimmt eine Zahl von … bis … an.“** Die Zahl liegt außerhalb der Grenzen, siehe die Tabelle am Ende der Seite.
* **„Sicherheits-Token stimmt nicht überein!“** Das Formular ist veraltet. Öffnen Sie den Reiter „Einstellungen“ erneut und speichern Sie noch einmal.
* **„Fehler beim Schreiben der Datei!“** Die Datei `config/users.php` ist schreibgeschützt.
* **„Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“** Ein früheres Speichern der Einstellungen der Website ist abgebrochen, und neue nimmt die Website vorerst nicht an.

> [!NOTE]
> Eine Zahl der Einträge pro Seite gibt es in diesen Einstellungen nicht. Die Listen der Website nehmen die Zahl ihres Moduls oder die allgemeine Zahl der Website, die Listen des Admin-Panels nehmen die allgemeine Zahl des Admin-Panels. Beide Zahlen werden in „Einstellungen“ im Fenster „Listen und Live-Blöcke“ festgelegt.

---

## 5. Anmeldung über Google und Microsoft (OAuth)

Ein Besucher meldet sich mit einer einzigen Schaltfläche über sein Konto bei Google oder Microsoft auf der Website an und registriert sich auf demselben Weg. Das Passwort seines Postfachs erhält die Website nicht, denn die Anmeldung läuft über das Protokoll OAuth2/OIDC mit PKCE. Die Schaltflächen „Anmelden über…“ erscheinen von selbst im Anmeldeformular, in der Kopfzeile der Website und in den Blöcken, sobald mindestens ein eingerichteter Anbieter eingeschaltet ist.

Die Schalter und Schlüssel der Anbieter richtet nur ein Administrator mit vollem Zugriff im Bereich „Sicherheit“ auf dem Reiter „OAuth“ ein. Dort ist auch beschrieben, wie man die Schlüssel erhält.

### Wie es für den Besucher aussieht

* **Erste Anmeldung** — nach der Bestätigung beim Anbieter wählt der Besucher, ob er die Anmeldung mit seinem bestehenden Konto **verknüpft** oder ein **neues Konto anlegt**. Zum Verknüpfen gibt er einmal Login und Passwort der Website ein. Beim neuen Konto wird der Name automatisch eingesetzt und lässt sich ändern. Ein neues Konto entsteht nur, wenn die Registrierung eingeschaltet ist. Die verbotenen Namen und Adressen vom Reiter „Einstellungen“ gelten auch hier.
* **Weitere Anmeldungen** — eine Schaltfläche, und der Besucher ist sofort in seinem Konto.
* **Konto ohne Passwort** — ein über einen externen Dienst angelegtes Konto hat kein Passwort. Ein Passwort legt der Teilnehmer über „Passwort wiederherstellen“ fest, den Link dafür erhält er per E-Mail. Die E-Mail-Adresse wird nur gespeichert, wenn der Anbieter ihre Echtheit bestätigt hat.
* **Verwaltung der Verknüpfungen** — in den Profileinstellungen auf dem Reiter „Externe Dienste“. Dort ist zu sehen, welche Dienste verknüpft sind, und man kann weitere verknüpfen oder eine Verknüpfung lösen. Die letzte verbleibende Art der Anmeldung lässt das System nicht lösen.

### Werkzeuge des Administrators

* **Liste der Verknüpfungen** — in der Benutzerliste hat jede Zeile die Aktion „OAuth-Verknüpfungen“ (Schlüsselsymbol). Sie zeigt die Verknüpfungen des Benutzers. Eine Verknüpfung entfernt „Objekt löschen“ im Menü der Zeile oder die Aktion „Löschen“ bei ausgewählten Zeilen — jede, auch die letzte Art der Anmeldung. Mit einem solchen Konto ist keine Anmeldung möglich, bis der Teilnehmer über „Passwort wiederherstellen“ ein Passwort festlegt oder der Administrator eines im Formular „Volle Bearbeitung“ festlegt.
* **Spalten und Suche der Liste der Verknüpfungen** — die Spalten „№“ des Teilnehmers, „Nickname“, „Anbieter“, „ID“ im externen Dienst und „E-Mail“. Danach folgen „Registrierung“ mit dem Datum der Verknüpfung und „Letzter Besuch“ mit dem Datum, an dem sich der Teilnehmer zuletzt über den Dienst angemeldet hat. Der Nickname führt zum Formular des Teilnehmers. Die Suche läuft über das Feld „№“, „Nickname“, „E-Mail“ oder „Anbieter“. Einen Reiter hat die Liste nicht, sie öffnet sich nur aus dem Menü der Zeile.
* **Löschen eines Benutzers** — seine Verknüpfungen werden automatisch gelöscht.
* **Journal** — alle Ereignisse (Anmeldung, Anlegen, Verknüpfen, Lösen, Fehler) werden in `storage/logs/oauth.log` geschrieben.

---

## 6. Zurücksetzen

Der Reiter setzt Punkte, Warnungen und Signaturen bei **allen** Teilnehmern auf einmal zurück. Im Fenster „Zurücksetzen“ gibt es drei Schalter — „Punkte“, „Signatur“ und „Warnungen“. Jeder steht anfangs auf „Nein“, und die Schaltfläche „Speichern“ setzt nur das zurück, wo „Ja“ gewählt ist. Nach dem Zurücksetzen kehrt das Admin-Panel auf den Hauptreiter zurück und antwortet „Die Änderungen wurden erfolgreich gespeichert.“

Die Punkte werden durch Korrekturen abgebucht, die ins Punktejournal kommen. Auf einer großen Website läuft das Nullsetzen der Punkte in Teilen. Antwortet das Admin-Panel „Das Zurücksetzen ist nicht abgeschlossen. Senden Sie das Formular erneut, um fortzufahren.“, wählen Sie bei den Punkten erneut „Ja“ und speichern Sie. Bereits Abgebuchtes wird nicht noch einmal abgebucht. Signaturen und Warnungen, die in derselben Sendung gewählt wurden, werden erst zurückgesetzt, wenn das Nullsetzen der Punkte zu Ende gelaufen ist.

> [!CAUTION]
> Das Zurücksetzen lässt sich nicht rückgängig machen. Zurückgesetzte Punkte, Warnungen und Signaturen bringt die Website nicht von selbst zurück.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minus oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert. Das sind 5 MB für die Größe einer Datei, 512 MB für das Kontingent und 256 Pixel für Breite und Höhe. Eine Größe in MB nimmt einen Bruch bis auf Hundertstel an.

| Feld | Von | Bis |
| --- | --- | --- |
| Größe einer Datei, MB | 0,01 | 1000000 |
| Maximal zulässige Breite des Bildes, in Pixeln | 1 | 10000 |
| Maximal zulässige Höhe des Bildes, in Pixeln | 1 | 10000 |
| Kontingent des Verzeichnisses, MB | 0,01 | 1000000 |
