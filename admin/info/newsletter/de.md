# Mail

Der Bereich **„Mail“** verwaltet die gesamte ausgehende Post der Website. Er vereint die Newsletter an die Benutzer (Neuigkeiten des Projekts, Updates, Aktionen), die gemeinsame Warteschlange der E-Mails, die unzustellbaren Adressen und den Transport, über den die E-Mails hinausgehen. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

Der Versand ist vollständig asynchron. Die Website **sendet keine E-Mails während einer Anfrage**: Jede E-Mail kommt in die Warteschlange, und die Zustellung übernimmt der Job **`maildrain`** des Schedulers. Deshalb lässt ein nicht erreichbarer Mailserver keine Seite hängen. Auch ein Newsletter versendet die E-Mails nicht selbst: Er **beschreibt die Zielgruppe durch ein Kriterium** und legt die E-Mails paketweise in dieselbe Warteschlange. Deshalb hält ein großer Newsletter keine einzige Anfrage an die Website auf und übersteht einen Neustart des Servers — er macht einfach an der Stelle weiter, an der er stehen geblieben ist.

> [!IMPORTANT]
> Ist der Job `maildrain` ausgeschaltet, sammeln sich die E-Mails in der Warteschlange und gehen nirgendwohin. Der Bereich warnt davor direkt auf dem Reiter „Warteschlange“.
>
> Die E-Mails eines Newsletters erzeugt ein zweiter Job, `newsletter`. Solange er ausgeschaltet ist, bleibt ein gestarteter Newsletter im Zustand „Vorbereitung“. Davor warnt der Reiter „Home“.

---

## 1. Home (Liste der Newsletter)

Der Verlauf der angelegten Newsletter:

* **№** — die Nummer des Newsletters.
* **Titel** — der Betreff der E-Mail. Das Symbol „i“ davor öffnet einen Tooltip aus drei Zeilen. **Datum** — wann der Newsletter zuletzt gespeichert oder gestartet wurde. **Verwendete Zeit** — die Zeit vom Start bis zum Abschluss. **Grund des Abbruchs** ist bei einem angehaltenen Newsletter ausgefüllt. Ein manuelles Anhalten schreibt „Newsletter manuell angehalten“. Die Gründe eines automatischen Anhaltens erklärt die Tabelle unter der Liste der Zustände.
* **Empfänger** — das Kriterium, nach dem die Empfänger ausgewählt werden (siehe unten). Gespeichert wird eben das Kriterium und keine Liste von Adressen, deshalb wird die Reichweite im Moment des Versands berechnet. Die Worte „Adressliste der Vorversion“ stehen bei einem Newsletter, der statt eines Kriteriums eine Liste von Adressen speichert. Starten lässt er sich nicht, das Admin-Panel antwortet „Fehler“. Öffnen Sie einen solchen Newsletter und wählen Sie die Zielgruppe selbst. Die frühere Auswahl kennt das Formular nicht und setzt in der Liste die erste Zeile, „Alle Benutzer“, also auch die vom Newsletter abgemeldeten Benutzer. Speichern Sie danach.
* **Vorbereitet** — zwei Zahlen mit Schrägstrich. Die erste zeigt, wie viele E-Mails bereits erzeugt sind, die zweite, wie viele Empfänger der Start gezählt hat. Eine Adresse, die die Prüfung nicht bestanden hat, wird zu keiner E-Mail, deshalb ist die erste Zahl manchmal kleiner als die zweite.
* **Abgesandt / Fehlschläge** — wie viele E-Mails der Transport angenommen hat und wie viele abgelehnt wurden. In der Spalte „Fehlschläge“ steht in Klammern der Anteil der Fehlschläge an den verarbeiteten E-Mails. Eine E-Mail, die der Server des Empfängers erst nach der Annahme mit einem Unzustellbarkeitsbericht zurückgeschickt hat, wechselt von „Abgesandt“ zu „Fehlschläge“ und erscheint auf dem Reiter „Warteschlange“ als abgelehnt, mit dem Code des Berichts.
* **Status** — der Zustand des Newsletters als Symbol, das Wort steht im Tooltip: ein grünes Häkchen — abgeschlossen, eine Uhr — der Newsletter läuft oder wartet auf eine Entscheidung, ein grauer durchgestrichener Kreis — Entwurf oder angehalten. Die Zustände:

| Status | Bedeutung |
|---|---|
| **Entwurf** | gespeichert, nicht gestartet |
| **Vorbereitung** | die Zielgruppe wird in E-Mails umgesetzt |
| **Probepartie** | eine kleine Probe geht hinaus, die übrigen E-Mails werden zurückgehalten |
| **Wartet auf Entscheidung** | die Probepartie ist versendet, die übrigen E-Mails werden bis zur Aktion „An die restlichen Empfänger senden“ zurückgehalten |
| **Wird gesendet** | die Zustellung läuft |
| **Abgeschlossen** | alle E-Mails sind verarbeitet |
| **Angehalten** | manuell beendet oder von selbst angehalten, als der Anteil der Fehlschläge die Schwelle erreicht hat, der Mailserver die Absenderadresse abgelehnt hat oder die Zielgruppe nicht mehr existierte |

Ein automatisches Anhalten nennt einen von drei Gründen:

| Text | Bedeutung |
|---|---|
| „Die Quote harter Fehler hat die eingestellte Grenze überschritten“ | der Anteil der Fehlschläge hat die Schwelle aus den „Einstellungen“ erreicht |
| „Der Mailserver hat die Absenderadresse abgelehnt“ | der Mailserver hat die Absenderadresse abgelehnt |
| „Die Zielgruppe des Newsletters existiert nicht mehr“ | die Zielgruppe existiert nicht mehr, zum Beispiel wurde die Gruppe gelöscht |

* **Optionen** — der Fächer der Aktionen der Zeile, je nach Zustand ein anderer:
  * **Volle Bearbeitung** — bei einem Entwurf sowie bei einem abgeschlossenen oder angehaltenen Newsletter, von dem keine E-Mails mehr in der Warteschlange stehen.
  * **Starten** — bei einem Entwurf. Die Bestätigung nennt die Zielgruppe und die Zahl der Empfänger.
  * **Erneut starten** — bei einem abgeschlossenen oder angehaltenen Newsletter mit leerer Warteschlange. Derselbe Text geht erneut an die ganze Zielgruppe, die Zähler beginnen bei null. Die Bestätigung ist dieselbe.
  * **Newsletter anhalten** — bei einem Newsletter in den Zuständen „Vorbereitung“, „Probepartie“, „Wartet auf Entscheidung“ und „Wird gesendet“. Die Aktion hält alles nicht Versendete zurück, und der Newsletter gilt als angehalten.
  * **An die restlichen Empfänger senden** — bei einem Newsletter, der auf eine Entscheidung wartet, und bei einem angehaltenen. Die Aktion gibt alle nicht versendeten E-Mails frei, auch den Rest der Probepartie, und der Newsletter wechselt zu „Wird gesendet“. Gibt es keine nicht versendeten E-Mails, ist er sofort abgeschlossen. Beide Aktionen fragen nach einer Bestätigung.
  * **In einen neuen Newsletter kopieren** — bei jedem Newsletter außer einem Entwurf. Die Aktion öffnet das Formular mit seinem Text, und das Speichern legt einen neuen Entwurf an.
  * Löschen — wenn keine E-Mails dieses Newsletters in der Warteschlange stehen.

  Einen angehaltenen Newsletter kann man weder bearbeiten noch erneut starten noch löschen, solange seine zurückgehaltenen E-Mails in der Warteschlange stehen. Es gibt zwei Wege. „An die restlichen Empfänger senden“ gibt sie zur Zustellung frei. Sollen sie nicht hinausgehen, löschen Sie diese E-Mails auf dem Reiter „Warteschlange“. Wählen Sie dazu das Modul `newsletter` und den Status „In der Warteschlange“, wählen Sie die E-Mails mit dem Titel dieses Newsletters aus und löschen Sie sie.

**Filter.** Über der Tabelle liegt die Filterleiste: **Status** — einer von sieben Zuständen des Newsletters — und die Suche nach dem **Titel**. Treffer sind hervorgehoben, die Taste „/“ setzt den Cursor in das Suchfeld; Aktionen für ausgewählte Zeilen folgen derselben Bedingung. Passt nichts zur Bedingung, meldet die Liste „Nichts gefunden“ und bietet die Schaltfläche „Filter zurücksetzen“ an; gibt es überhaupt keine Newsletter, meldet sie „Keine Information“ mit der Schaltfläche „Hinzufügen“.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende der Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unten in der Tabelle stehen „Ausgewählt: N“, die Wahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin bricht sie die Schaltfläche „Rückgängig“ in der Benachrichtigung ab. Ein Kontrollkästchen hat nur ein Newsletter, von dem keine E-Mails mehr in der Warteschlange stehen, und löschen lässt sich nur ein solcher Newsletter. Es gibt nur eine Aktion — **Löschen**. Ebenso werden die E-Mails auf dem Reiter der Warteschlange ausgewählt und gelöscht.

> [!NOTE]
> Das Speichern eines bearbeiteten abgeschlossenen Newsletters **erzeugt keine** neue Zeile: Derselbe Datensatz kehrt zu den Entwürfen zurück, seine Zähler werden auf null gesetzt, und der Start sendet ihn erneut an die ganze Zielgruppe. Das Formular warnt davor. Um die Ergebnisse des früheren Versands zu behalten, verwenden Sie die Aktion „In einen neuen Newsletter kopieren“.

---

## 2. Hinzufügen (Anlegen / Bearbeiten)

* **Titel** — der Betreff der E-Mail, bis 50 Zeichen.
* **Text** — der Inhalt der E-Mail im visuellen Editor; das Feld ist anfangs leer. Beim Versand tritt der Text in der Hauptvorlage für E-Mails vom Reiter „Transport“ an die Stelle des Tags `[text]`, wie der Text jeder anderen E-Mail der Website. Deshalb müssen Sie Begrüßung und Signatur nicht eintragen. Über dem Formular ist ein gespeicherter Newsletter so dargestellt, wie ihn der Empfänger erhält, zusammen mit der Begrüßung und der Signatur der Vorlage.
* **Empfänger** — das Kriterium der Zielgruppe. In jeder Zeile der Liste steht nach dem Namen die Zahl der Benutzer, die jetzt zum Kriterium passen. In einem neuen Newsletter sind die Abonnenten gewählt. Ein Konto ohne Adresse gehört nicht zur Zielgruppe. Die Kriterien:
  * `Alle Benutzer` — der erzwungene Versand an alle Konten, **auch an die vom Newsletter abgemeldeten**. Wählen Sie dieses Kriterium nur für E-Mails, die jeder erhalten muss.
  * `Nur Abonnenten` — Benutzer, die im Profil den Empfang des Newsletters gewählt haben.
  * `Benutzer mit Besuch in den letzten Tagen` — zur Zielgruppe gehören nur Abonnenten. Die Zahl der Tage legt das Feld **„Aktivitätsfenster, Tage“** fest, das bei dieser Wahl unter der Liste erscheint. In einem neuen Newsletter steht darin 365, der kleinste Wert ist 1. Dieses Kriterium ist absichtlich **nicht** voreingestellt, denn nur der Betreiber der Website weiß, ob ruhende Konten toter Ballast oder seine Kunden sind.
  * `Gruppe` und `Spezialgruppe` mit dem Namen der Gruppe — ebenfalls nur Abonnenten. Zu einer Spezialgruppe gehören ihre Mitglieder. Zu einer gewöhnlichen Gruppe gehören alle, die mindestens so viele Punkte haben, wie sie verlangt.

  Gab es für diese Zielgruppe schon einen Newsletter, steht sein Ergebnis in Klammern: „zuletzt Fehler 53.1%“. Die Zahl wird nach einer Bereinigung der Adressen nicht neu berechnet und aktualisiert sich nach dem nächsten Newsletter an dieselbe Zielgruppe.

Die Schaltfläche **„Speichern“** speichert den Newsletter als Entwurf: Nichts wird versendet, den Entwurf können Sie beliebig oft bearbeiten. In Gang setzt ihn **„Starten“**: Die Schaltfläche neben „Speichern“ speichert das Formular und startet sofort, dieselbe Aktion gibt es im Fächer der Zeile auf dem Reiter „Home“. Beide fragen nach einer Bestätigung; die Zahl der Empfänger wird im Moment des Starts neu gezählt.

Das Formular speichert den Newsletter nicht und zeigt den Grund über den Feldern, wenn der Titel oder der Text leer ist, der Text nicht in den Datensatz passt oder keine Zielgruppe gewählt ist. Die Antwort „Keine Empfänger gewählt oder die Auswahl existiert nicht mehr“ erscheint auch dann, wenn die Gruppe des Newsletters gelöscht wurde.

Einen laufenden Newsletter bearbeitet das Formular nicht. Auch einen abgeschlossenen oder angehaltenen bearbeitet es nicht, solange seine E-Mails in der Warteschlange stehen. Das Formular warnt: „Ein gestarteter Newsletter wird nicht bearbeitet. Das Speichern legt einen neuen Newsletter mit diesem Text an.“ Das Speichern legt dann einen neuen Entwurf an.

> [!NOTE]
> In jede E-Mail eines Newsletters fügt die Website selbst den Link **„Vom Newsletter abmelden“** ein, persönlich für die Adresse des Empfängers. Außerdem fügt sie die Header für die Abmeldung mit einem Klick (`List-Unsubscribe`) hinzu, nach denen Gmail, Mail.ru und Yandex ihre eigene Schaltfläche zum Abmelden zeigen. Der Link öffnet eine Seite der Website mit einer Frage und der Schaltfläche „Vom Newsletter abmelden“, und abgemeldet wird erst durch einen Klick auf diese Schaltfläche. Die Abmeldung entfernt im Profil das Häkchen „Newsletter per E-Mail erhalten?“ bei allen Konten mit dieser Adresse. Der Benutzer kann es in den Einstellungen seines Profils wieder setzen. Den Link und die Header schaltet die Einstellung **„Abmeldelink hinzufügen“** auf dem Reiter „Einstellungen“ ab.

---

## 3. Warteschlange

Die gemeinsame Mail-Warteschlange der Website — nicht nur für Newsletter, sondern auch für alle System-E-Mails.

Neue E-Mails stehen oben. Eine Zeile beginnt mit den Spalten **№**, **Modul**, **E-Mail**, **Titel**, **Versuche** und **Datum**. „Modul“ nennt die Art der E-Mail. Eine E-Mail eines Newsletters ist mit `newsletter` markiert, eine Testnachricht mit `test`, die übrigen Arten gehören zu den System-E-Mails der Website. „Versuche“ zählt die Versuche des Versands, „Datum“ zeigt, wann die E-Mail in die Warteschlange kam.

Am Ende der Zeile stehen **Fehler**, **Status** und **Optionen**. **Fehler** — ein rotes Kreuz, wenn der letzte Versuch mit einem Fehler endete. Der Tooltip zeigt die Phase, den Code und den Text des Fehlers. Ohne Fehler steht ein grauer durchgestrichener Kreis. **Status** wird als Symbol gezeigt. Ein grünes Häkchen — vom Transport angenommen. Eine Uhr — in der Warteschlange oder zurückgehalten. Ein rotes Kreuz — abgelehnt. Beide Spalten lassen sich sortieren, im Tabellenkopf haben sie Symbole statt Wörtern.

Oben stehen vier Kacheln. Das sind **In der Warteschlange**, **Zurückgehalten**, **Vom Transport angenommen** und **Abgelehnt**. „Zurückgehalten“ zählt E-Mails von Newslettern, die noch nicht freigegeben sind, weil der Newsletter vorbereitet wird, auf eine Entscheidung wartet oder angehalten ist.

Über der Liste steht ein Filter aus zwei Feldern. **Modul** wählt die Art der E-Mail. **Status** wählt einen der Zustände „In der Warteschlange“, „Vom Transport angenommen“ und „Abgelehnt“. Zurückgehaltene E-Mails zeigt der Filter unter „In der Warteschlange“. Im Fächer einer abgelehnten E-Mail gibt es die Aktion **„Erneut senden“**. Sie stellt die E-Mail zurück in die Warteschlange, und die Zählung der Versuche beginnt bei null. Eine abgelehnte E-Mail mit einem Passwort (die Arten `account` und `admins`) behält ihren Text so viele Tage, wie im Feld „Zugestellte Nachrichten aufbewahren, Tage“ angegeben. Später lässt sie sich nicht wiederholen: Das Admin-Panel antwortet „Die Änderungen wurden erfolgreich gespeichert.“, und die E-Mail bleibt abgelehnt.

**Was mit einer E-Mail geschieht.** Nach einem vorübergehenden Fehler bleibt die E-Mail in der Warteschlange und wird erneut versucht. Abgelehnt wird sie, wenn der Mailserver die Zustellung endgültig verweigert hat oder die Versuche aus dem Feld „Zustellversuche“ aufgebraucht sind. Beim Versand über `PHP mail()` und `Sendmail` gilt jeder Fehler als vorübergehend, und abgelehnt wird eine E-Mail erst nach allen Versuchen. Eine abgelehnte E-Mail bleibt in der Liste, bis sie gelöscht oder wiederholt wird. Hat der SMTP-Server die Verbindung oder die Anmeldung abgelehnt, hält der Durchlauf an, und die E-Mails warten in der Warteschlange. Einen solchen Fehler zeigt der Job `maildrain` im Bereich „Scheduler“.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende der Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unten in der Tabelle stehen „Ausgewählt: N“, die Wahl der Aktion und „OK“. Es gibt nur eine Aktion — **Löschen**. Die E-Mails verschwinden nach 10 Sekunden aus der Warteschlange, bis dahin holt sie die Schaltfläche „Rückgängig“ in der Benachrichtigung zurück.

**Alle Seiten.** Ist die ganze Seite ausgewählt und gibt es mehr als eine Seite, wird über der Tabelle **„Alle N auswählen“** angeboten, also alle Zeilen des aktuellen Filters. Die gewählte Aktion geht dann nach denselben 10 Sekunden an den Server, in Paketen zu je 100 Zeilen. Die Zeile über der Tabelle zeigt „X von N verarbeitet“. Die Schaltfläche „Pause“ hält die Arbeit an und setzt sie fort, und „Auswahl aufheben“ setzt die Auswahl auf die Seite zurück. Zeilen, die nach dem Anzeigen der Liste hinzugekommen sind, bleiben unberührt. Wird der Tab geschlossen, hält die Arbeit an, und das bereits Verarbeitete bleibt.

Hier erscheinen auch Warnungen: dass der Job `maildrain` ausgeschaltet ist oder dass die Warteschlange lange nicht abgearbeitet wurde.

> [!TIP]
> Die Adresse, die die Empfänger im Feld „Von“ sehen, den Transport und alle SMTP-Parameter legen Sie auf dem Reiter **„Transport“** fest.

---

## 4. Unzustellbar

Adressen, an die E-Mails nicht zugestellt werden: Der Mailserver des Empfängers hat endgültig abgelehnt (das Postfach existiert nicht, die Domain nimmt keine E-Mails an). Ein Fehlschlag wird in zwei Fällen gezählt:

* der Server hat direkt beim Versand über SMTP mit einer Ablehnung geantwortet;
* der Server hat die E-Mail angenommen und danach einen **Unzustellbarkeitsbericht** an die Bounce-Adresse geschickt.

Die Tabelle zeigt die Adresse, den Grund in Worten, die Zahl der Fehlschläge, das Datum und den Code des letzten Fehlschlags. Die Spalte **Benutzer** nennt den Inhaber der Adresse und führt zu seinem Profil. Bei einer Adresse ohne Inhaber steht dort „Keine“. Beim Finden und Löschen solcher Konten hilft die Wahl „Unzustellbar“ in der Liste „E-Mail“ des Bereichs „Benutzer“. Den Grund entnimmt die Website den Worten der Serverantwort und, wenn diese weder vom Postfach noch von der Domain sprechen, dem Code. Nach dem Code sind das „Postfach existiert nicht“ (`5.1.1`), „Die Domain nimmt keine E-Mails an“ (`5.1.2` und `5.1.10`) und „Postfach deaktiviert“ (`5.2.1`). Der Code `5.2.2` ergibt „Postfach voll“, `5.7.x` ergibt „Vom Server abgelehnt“, jeder andere „Dauerhafter Fehler“. Die Antwort von Yandex „No such user!“ mit dem Code `5.7.1` bedeutet „Postfach existiert nicht“. Die Antwort von Mail.ru „user is terminated“ mit dem Code `5.0.0` bedeutet „Postfach deaktiviert“. Eine Antwort, die vom Absender, seiner IP, Spam, der Häufigkeit der E-Mails oder den Regeln des Servers spricht, bedeutet bei jedem Code „Vom Server abgelehnt“. So lehnt Microsoft mit dem Vermerk S3150 die IP des Mailservers ab und nicht das Postfach. Der Code selbst, zum Beispiel `dsn 5.1.1` aus einem Unzustellbarkeitsbericht, steht in der Spalte **Fehler** als rotes Kreuz und ist im Tooltip zu sehen. Eine Adresse ohne Code eines Fehlschlags erhält einen grauen durchgestrichenen Kreis. Das Symbol „i“ vor der Adresse öffnet alles über die Zeile auf einmal. Dort stehen der Grund, der Code, das genaue Datum, die Zahl der Fehlschläge und die **Antwort des Servers** — die Zeile, mit der der Mailserver des Empfängers die Ablehnung selbst erklärt hat.

Eine Adresse erhält sofort keine **Newsletter** mehr, wenn der Fehlschlag das Postfach selbst betrifft: „Postfach existiert nicht“, „Postfach deaktiviert“, „Die Domain nimmt keine E-Mails an“. Die übrigen Gründe werden gezählt, denn eine Ablehnung wegen der Regeln des Servers oder ein volles Postfach können sich von selbst erledigen. Die Adresse scheidet nach so vielen Fehlschlägen aus, wie im Feld **„Fehler, bis eine Adresse aus Newslettern ausgeschlossen wird“** angegeben. Service-E-Mails (Wiederherstellung des Passworts, Benachrichtigungen) gehen immer an die Adresse.

Der Menüpunkt **„Wiederherstellen“** im Menü der Zeile (Spalte „Optionen“) entfernt die Adresse aus der Liste, und Newsletter gehen wieder an sie. Das tut man, wenn der Benutzer gemeldet hat, dass das Postfach wieder funktioniert. Mit dem nächsten Fehlschlag beginnt die Zählung von vorn.

Das Löschen eines Kontos im Bereich „Benutzer“ entfernt seine Adresse nicht aus der Liste. Newsletter holen ihre Adressen nur aus Konten, deshalb wirkt sich eine solche Zeile auf nichts aus. Um alle solchen Zeilen auf einmal zu entfernen, wählen Sie im Filter **Benutzer** „Nein“, setzen Sie das Kontrollkästchen im Tabellenkopf, klicken Sie auf „Alle N auswählen“ und wenden Sie die Aktion „Wiederherstellen“ an.

**Filter.** Über der Tabelle stehen drei Filterfelder. **Fehler** wählt die Phase, in der die Zustellung an die Adresse fehlgeschlagen ist. Die Phase `rcpt` bedeutet einen Fehlschlag beim Versand, `dsn` einen Fehlschlag nach einem Unzustellbarkeitsbericht. In der Liste stehen nur Phasen, die in der Tabelle vorkommen. **Benutzer** zeigt Adressen mit Konto („Ja“) oder ohne Konto („Nein“). **E-Mail** sucht nach einem Teil der Adresse. Treffer sind hervorgehoben, die Taste „/“ setzt den Cursor in das Suchfeld. Zählung, Seiten und Aktionen für ausgewählte Zeilen folgen derselben Bedingung. Passt nichts zur Bedingung, meldet die Liste „Nichts gefunden“ und bietet die Schaltfläche „Filter zurücksetzen“ an.

**Ausgewählte Zeilen.** Das Kontrollkästchen am Ende der Zeile oder die Taste X auf der Zeile unter dem Cursor (den Cursor bewegen J und K) wählt die Zeile aus, das Kontrollkästchen im Tabellenkopf die ganze Seite. Unten in der Tabelle stehen „Ausgewählt: N“, die Wahl der Aktion und „OK“. Die Aktion geht nach 10 Sekunden an den Server, bis dahin bricht sie die Schaltfläche „Rückgängig“ in der Benachrichtigung ab. Hier ist die Aktion **„Wiederherstellen“** für alle ausgewählten Adressen.

**Alle Seiten.** Ist die ganze Seite ausgewählt und gibt es mehr als eine Seite, wird über der Tabelle **„Alle N auswählen“** angeboten, also alle Zeilen des aktuellen Filters. Die gewählte Aktion geht dann nach denselben 10 Sekunden an den Server, in Paketen zu je 100 Zeilen. Die Zeile über der Tabelle zeigt „X von N verarbeitet“. Die Schaltfläche „Pause“ hält die Arbeit an und setzt sie fort, und „Auswahl aufheben“ setzt die Auswahl auf die Seite zurück. Zeilen, die nach dem Anzeigen der Liste hinzugekommen sind, bleiben unberührt. Wird der Tab geschlossen, hält die Arbeit an, und das bereits Verarbeitete bleibt.

**So schalten Sie den Empfang von Unzustellbarkeitsberichten ein.** Eine E-Mail nimmt zuerst der eigene Mailserver an: bei `PHP mail()` und `Sendmail` der Server des Hosters, bei `SMTP` der Server aus den Einstellungen. Die Ablehnung durch den Server des Empfängers kommt später als eigene E-Mail. Solche E-Mails holt die Website selbst aus einem Postfach ab — auf dem Server ist nichts einzurichten:

1. Legen Sie beim Hoster ein **eigenes** Bounce-Postfach an, zum Beispiel `bounces@ihre-domain`. Alles daraus Gelesene löscht die Website, deshalb darf dort kein gewöhnlicher Schriftverkehr ankommen.
2. Tragen Sie es auf dem Reiter **„Transport“** im Feld **„Bounce-Adresse“** ein — die Website setzt diese Adresse in den Umschlag jeder E-Mail, und die Unzustellbarkeitsberichte gehen dorthin.
3. Füllen Sie dort auch die Felder des Postfachs aus: **„POP3-Server des Bounce-Postfachs“**, Port, Verschlüsselung, Login und Passwort. Die Daten für POP3 finden Sie im Hosting-Panel oder in den Einstellungen Ihres Mailprogramms.

Danach holt jeder Durchlauf des Jobs `maildrain` bis zu 50 E-Mails aus dem Postfach, zählt die Fehlschläge und löscht das Gelesene. Das Ergebnis des Durchlaufs und die Fehler des Postfachs (zum Beispiel ein falsches Passwort) sind im Bereich **„Scheduler“** zu sehen.

> [!NOTE]
> Die Website vertraut nur einem Bericht über eine E-Mail, die sie selbst gesendet hat: Der Header `Message-ID` jeder E-Mail enthält eine Signatur, die an die Adresse des Empfängers gebunden ist. Ein gefälschter Bericht, ein Bericht über eine fremde Adresse, ein vorübergehender Fehler oder eine automatische Antwort „Ich bin im Urlaub“ ändern nichts.

---

## 5. Transport

Die Einstellungen der ausgehenden E-Mails der ganzen Website, ein Formular mit der Schaltfläche „Speichern“. Die Absenderadresse, die Antwortadresse und die Bounce-Adresse werden beim Speichern geprüft. Ist eine davon fehlerhaft, antwortet das Formular „Ungültige E-Mail-Adresse“ und speichert nichts. Das Feld **„Einstellung finden“** in der Kopfzeile des Reiters sucht in den Namen der Felder, die Taste „/“ setzt den Fokus hinein, und Strg+K zeigt dieselben Einstellungen als Gruppe „Einstellungen“. Felder, die eine andere Wahl im Formular ausblendet (zum Beispiel die SMTP-Einstellungen beim Versand über PHP), werden weder durchsucht noch geprüft.

Das Formular besteht aus fünf Fenstern.

**Fenster „Nachricht“:**
* **Name des Absenders** — bleibt es leer, gilt der Name der Website.
* **Adresse des Absenders** — bleibt es leer, gilt die E-Mail-Adresse des Administrators aus dem Bereich „Einstellungen“.
* **Antwortadresse** — bleibt es leer, gilt der Absender der jeweiligen E-Mail.
* **Hauptvorlage für E-Mails** — die Gestaltung der E-Mail.
  * Teile der Vorlage, die durch eine Leerzeile getrennt sind, werden zu Absätzen der E-Mail, und ein Zeilenumbruch innerhalb eines Teils bleibt ein Zeilenumbruch.
  * Das Tag `[text]` ist reserviert: An seine Stelle tritt der Text des jeweiligen Moduls (der Aktivierungslink, der Link zum Ändern des Passworts, eine Benachrichtigung) und der Text eines Newsletters. Es darf nicht gelöscht werden.

**Fenster „Transport“:**
* **Transport** — die Versandart: `PHP mail()` (die eingebaute Mailfunktion von PHP), `Sendmail` oder `SMTP`. Die übrigen Felder dieser Gruppe erscheinen je nach Wahl.
* **SMTP-Server**, **SMTP-Port**, **Verschlüsselung**, **Authentifizierung**, **Benutzer**, **Passwort**, **Zeitlimit der Verbindung, Sekunden** — die Felder für den Versand über `SMTP`.
  * **Verschlüsselung** — „Keine“, `STARTTLS` oder `SSL/TLS`. Fehlt auf dem Server die Erweiterung openssl, steht am Feld die Warnung „Die Erweiterung openssl fehlt, verschlüsselte Verbindungen sind nicht verfügbar.“ Dieselbe Warnung erhält das Feld „POP3-Verschlüsselung“.
  * **Authentifizierung** — „Ja“ oder „Nein“. Bei „Ja“ erhält der Server den Namen aus dem Feld „Benutzer“ und das Passwort.
  * Das Feld des Passworts kann leer bleiben — dann bleibt das aktuelle erhalten.
* **Pfad zu Sendmail** — nur der Pfad zum Programm, ohne Argumente. Das Feld ist beim Versand über `Sendmail` sichtbar. Hat der Hoster `proc_open` abgeschaltet, steht am Feld die Warnung „proc_open ist auf diesem Host deaktiviert, Sendmail ist nicht verfügbar.“
* **Testnachricht** — ein Feld für die Adresse und die Schaltfläche **„Senden“**. Die Schaltfläche sendet eine Test-E-Mail über den gespeicherten Transport, speichert aber das Formular selbst nicht, deshalb speichern Sie zuerst die Einstellungen. Eine leere Adresse bedeutet, dass die E-Mail an den Administrator geht. Zusammen mit der Testnachricht sendet derselbe Durchlauf auch die E-Mails, die in der Warteschlange warten. Die Antworten des Admin-Panels:
  * „Der Transport hat die Testnachricht angenommen.“ — der Versand ist gelungen.
  * „Die Nachricht steht in der Warteschlange, dieser Lauf hat nichts gesendet — Sendelimit prüfen.“ Sie geht mit dem nächsten Zustelldurchlauf hinaus.
  * „Fehler“ und der Grund nach dem Doppelpunkt — der Transport hat abgelehnt.

**Fenster „Bounce-Postfach“:**
* **Bounce-Adresse** — die Adresse des Umschlags (Return-Path), an die Mailserver die Unzustellbarkeitsberichte schicken. Bleibt sie leer, gilt die Adresse des Absenders.
* **POP3-Server des Bounce-Postfachs**, **POP3-Port**, **POP3-Verschlüsselung**, **Benutzername des Bounce-Postfachs** und **Passwort des Bounce-Postfachs** — der Zugang zu dem Postfach, das im Feld „Bounce-Adresse“ angegeben ist. Jeder Zustelldurchlauf (der Job `maildrain`) holt daraus bis zu 50 E-Mails, zählt die Fehlschläge aus den Unzustellbarkeitsberichten und löscht das Gelesene. Bleibt der Server leer, wird das Postfach nicht gelesen.
  * Das Postfach muss ein **eigenes** sein: Gelöscht wird alles Gelesene, nicht nur die Berichte.
  * Das Feld des Passworts kann leer bleiben — dann bleibt das aktuelle erhalten.

**Fenster „Warteschlange“:**
* **Nachrichten pro Durchlauf** — die Größe des Pakets, das der Zustelldurchlauf auf einmal aus der Warteschlange nimmt. Nach einem Paket hält der Durchlauf nicht an. Er nimmt die nächsten, solange E-Mails in der Warteschlange stehen, das Limit der Minute nicht ausgeschöpft und die Zeit des Durchlaufs nicht abgelaufen ist. Wie viele E-Mails in einem Durchlauf hinausgehen, begrenzt das nächste Feld, nicht dieses.
* **Nachrichten pro Minute, 0 hebt die Grenze auf** — die Begrenzung der Geschwindigkeit. Ist das Limit der Minute ausgeschöpft, endet der Durchlauf, und die übrigen E-Mails warten auf den nächsten.
* **Zustellversuche** und **Wartezeit vor dem nächsten Versuch, Sekunden** — wie oft und in welchem Abstand versucht wird, eine E-Mail zu senden, bevor sie als abgelehnt gilt. Nach jedem Misserfolg verdoppelt sich die Wartezeit, überschreitet aber nie einen Tag.
* **Zugestellte Nachrichten aufbewahren, Tage** und **Zugestellte Newsletter aufbewahren, Tage** — wie lange bereits Versendetes aufbewahrt wird, bevor es aus der Warteschlange entfernt wird. Für Newsletter gilt eine eigene, meist kürzere Frist, denn ihr Umfang ist nicht vergleichbar. Abgelehnte E-Mails werden nicht nach einer Frist gelöscht.

**Fenster „Adressprüfung“:**
* **Adressen vor dem Versand prüfen** — die Syntax, frühere Fehlschläge und das Vorhandensein der Domain. Eine nicht verfügbare Prüfung wird übersprungen, die E-Mail geht trotzdem hinaus.
* **Ergebnis der Domain-Prüfung aufbewahren, Sekunden** — wie lange die Antwort über eine Domain gemerkt wird, damit nicht für jede E-Mail das DNS gefragt wird.

---

## 6. Einstellungen

Die Richtlinie für einen sicheren Versand. Alle Werte außer dem letzten Schalter sind Zahlen.

* **Größe der Probepartie** — wie viele E-Mails zuerst versendet werden, um das Ergebnis zu beurteilen, bevor die ganze Auflage hinausgeht. `0` schaltet die Probe ab. In die Probe kommt zuerst je eine Adresse von jeder E-Mail-Domain, der Rest wird zufällig aufgefüllt. Ist die Probe versendet, wechselt der Newsletter zu „Wartet auf Entscheidung“. Die übrigen E-Mails gehen erst nach der Aktion „An die restlichen Empfänger senden“ auf dem Reiter „Home“ hinaus.
* **Kleinste Empfängerzahl für eine Probe** — eine kleinere Zielgruppe geht vollständig hinaus, ohne Probe: Bei einer kleinen Auswahl zeigt eine Probe nichts.
* **Bewertungsfenster für Fehler, Nachrichten** — der Anteil der Fehlschläge wird aus den letzten Ergebnissen berechnet und erst bewertet, wenn sich so viele angesammelt haben.
* **Anteil harter Fehler für den Abbruch, Prozent** — erreicht der Anteil diesen Wert, hält der Newsletter von selbst an und wechselt zu „Angehalten“. In den Anteil gehen nur Fehlschläge ein, die der Mailserver direkt beim Versand gemeldet hat, und das kommt nur beim Transport `SMTP` vor. Beim Versand über `PHP mail()` und `Sendmail` kommen die Fehlschläge später als Unzustellbarkeitsberichte und gehen nicht in den Anteil ein, deshalb hält der Newsletter nicht von selbst an. Beobachten Sie die Spalte „Fehlschläge“ und halten Sie ihn manuell an. Nicht versendete E-Mails bleiben zurückgehalten. Frei gibt sie die Aktion „An die restlichen Empfänger senden“.
* **Fehler, bis eine Adresse aus Newslettern ausgeschlossen wird** — nach so vielen harten Fehlschlägen erhält eine Adresse keine **Newsletter** mehr. Ein Fehlschlag, der das Postfach selbst betrifft (es existiert nicht, es ist deaktiviert, die Domain nimmt keine E-Mails an), schließt die Adresse sofort aus, ohne Zählung. Transaktions-E-Mails (Wiederherstellung des Passworts, Benachrichtigungen) gehen an eine solche Adresse immer.
* **Abmeldelink hinzufügen** — „Ja“: Jede E-Mail eines Newsletters trägt den persönlichen Link „Vom Newsletter abmelden“ und die Header für die Abmeldung mit einem Klick. „Nein“: Die E-Mail geht ohne den Link und ohne diese Header hinaus. Man schaltet die Einstellung ab, wenn die Adresse der Website, von der der Newsletter ausgeht, für die Empfänger nicht erreichbar ist und sich der Link bei ihnen nicht öffnen würde.

> [!CAUTION]
> Eine Null im Bewertungsfenster oder in der Schwelle der Fehlschläge macht die Richtlinie sinnlos, deshalb werden die Felder beim Speichern geprüft. Das Fenster darf nicht null sein, und eine Ausschlussschwelle von null würde eine Adresse schon nach dem ersten Fehlschlag ausschließen.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert, er steht in der letzten Spalte.

| Feld | Von | Bis | Standardwert |
| --- | --- | --- | --- |
| Größe der Probepartie | 0 | 1000000 | 100 |
| Kleinste Empfängerzahl für eine Probe | 0 | 10000000 | 500 |
| Bewertungsfenster für Fehler, Nachrichten | 1 | 1000000 | 100 |
| Anteil harter Fehler für den Abbruch, Prozent | 1 | 100 | 10 |
| Fehler, bis eine Adresse aus Newslettern ausgeschlossen wird | 1 | 100 | 2 |
| SMTP-Port | 1 | 65535 | 587 |
| Zeitlimit der Verbindung, Sekunden | 1 | 600 | 10 |
| POP3-Port | 1 | 65535 | 995 |
| Nachrichten pro Durchlauf | 1 | 10000 | 25 |
| Nachrichten pro Minute, 0 hebt die Grenze auf | 0 | 100000 | 60 |
| Zustellversuche | 1 | 100 | 5 |
| Wartezeit vor dem nächsten Versuch, Sekunden | 1 | 86400 | 300 |
| Zugestellte Nachrichten aufbewahren, Tage | 1 | 3650 | 30 |
| Zugestellte Newsletter aufbewahren, Tage | 1 | 3650 | 3 |
| Ergebnis der Domain-Prüfung aufbewahren, Sekunden | 60 | 31536000 | 604800 |
