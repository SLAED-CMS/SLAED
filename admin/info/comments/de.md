# Kommentare

Der Bereich **Kommentare** ist das zentrale Werkzeug für alle Diskussionen, die Besucher zu den Beiträgen der Website führen. Kommentare unterstützen die Benutzerprofile (`account`), die Umfragen (`voting`) und die Node-Typen mit eingeschalteter Kommentarfunktion. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

> [!NOTE]
> Ein Kommentar wird so gespeichert, wie der Autor ihn eingegeben hat, mit Markdown-Markup. Die Formatierung baut die Website beim Anzeigen auf, und jeder Zeilenumbruch des Autors bleibt erhalten. Alle Einträge haben dasselbe Format, deshalb ändert ein Wechsel des Editors auf der Website das Aussehen früher geschriebener Nachrichten nicht.

---

## 1. Home

Die Liste der veröffentlichten Kommentare. Die Tabelle hat die Spalten „№“, „Kommentar“, „Modul“, „Geschrieben von“, „Datum“, „Status“ und „Optionen“. In der Spalte „Kommentar“ stehen die ersten 120 Zeichen des Textes ohne Markup. Das Modul ist in der Sprache des Admin-Panels benannt. Ein Kommentar zu einem Beitrag zeigt das Modul und den Inhaltstyp, zum Beispiel „Inhalte - Neuigkeiten“. Bei einem Gast steht in der Spalte „Geschrieben von“ der Name, den er angegeben hat, oder „Gast“. Die Reihenfolge der Zeilen legt das Feld „Sortierung“ auf dem Reiter „Einstellungen“ fest.

**Filter.** Über der Tabelle stehen die Liste **Modul** und die **Suche**. Die Liste „Modul“ enthält „Alle“ und die Module, die Kommentare haben. Die Auswahl eines Moduls gilt sofort, die Suche startet die Schaltfläche „OK“. Gesucht wird nach einem Teil des Wertes in einem der Felder: „№“, „Kommentar“, „Geschrieben von“, „Modul“ oder „IP-Adresse“. Im Feld „Geschrieben von“ durchsucht sie sowohl den Nickname des Benutzers als auch den Namen des Gastes. Im Feld „Modul“ sucht sie den Systemnamen des Moduls in lateinischen Buchstaben, zum Beispiel `voting`, nicht den übersetzten Namen. Treffer sind hervorgehoben. Der Filter wirkt auf beiden Reitern der Liste. Zählung, Seiten und Aktionen für ausgewählte Zeilen folgen derselben Bedingung. Passt nichts zur Bedingung, meldet die Liste „Nichts gefunden“ und bietet die Schaltfläche „Filter zurücksetzen“ an. Gibt es überhaupt keine Kommentare, meldet sie „Keine Information“.

**Status** — ein Symbol des Zustands, auch im Spaltenkopf steht ein Symbol. Ein grünes Häkchen bedeutet, dass der Kommentar aktiviert ist, ein grauer durchgestrichener Kreis, dass er deaktiviert ist. Die Spalte wird nach dem Zustand sortiert. Der Tooltip beim Überfahren mit der Maus nennt den Zustand. Das Symbol selbst ist nicht anklickbar, den Status ändert ein Menüpunkt im Menü „…“ der Zeile.

**Menü „…“ der Zeile:**
* **Detaillierte Ansicht** — die Seite des Beitrags, geöffnet auf der Seite der Diskussion mit diesem Kommentar.
* **Auf der Website antworten** — dieselbe Seite, gleich im Formular für die Antwort auf diesen Kommentar.
* **Volle Bearbeitung** — das Formular zum Bearbeiten des Textes. Über dem Feld „Kommentar“ zeigt es das Modul, die Nummer des Beitrags, den Autor, das Datum, die Zeit der letzten Bearbeitung, die IP-Adresse und den Status. Die Bearbeitung durchläuft weder die zeitliche Begrenzung noch die Prüfungen für Autoren, also die Wortlänge, das Linkverbot und die Zensur. Einen leeren Text speichert das Formular nicht und antwortet „Das Feld mit dem Text ist leer!“ Einen Text über der zulässigen Größe speichert es ebenfalls nicht. Auch einen Text, in den `[attach=…]` mit dem Namen einer Datei eingefügt wurde, die dieser Beitrag nicht hat, speichert es nicht. Die Tags `[usehtml]`, `[usephp]` und `[block=id]` werden aus dem Text entfernt. Nach dem Speichern erhält der Kommentar die Markierung „Geändert“.
* **Alle Kommentare des Autors** und **Alle Kommentare von dieser IP** — die Liste wird durch eine Suche im Feld „Geschrieben von“ oder „IP-Adresse“ eingegrenzt. Der Filter bleibt in der Adresse. So lässt sich Spam aus einer einzigen Quelle bequem aufräumen.
* **Aktivieren** oder **Deaktivieren** — je nach Reiter. Der Kommentar wechselt auf den anderen Reiter, deshalb verschwindet die Zeile aus der Liste.
* **Objekt löschen** — ohne Rückfrage. Solange der Countdown läuft, nimmt „Rückgängig“ das Löschen zurück. Später lässt sich der Kommentar aus dem Admin-Panel nicht mehr zurückholen.

**„Rückgängig“.** Das Löschen und der Wechsel des Status geschehen sofort, ohne Neuladen: Die Zeile verschwindet, der Fokus geht auf die nächste Zeile, unten erscheint eine Benachrichtigung mit der Schaltfläche „Rückgängig“ und einem Countdown-Ring. An den Server geht die Aktion nach 10 Sekunden; bis dahin holt „Rückgängig“ die Zeile zurück, und in der Datenbank ändert sich nichts. Verlässt man die Seite früher, wird die Aktion beim Verlassen gesendet. Hat der Server abgelehnt, kehrt die Zeile zurück, und die Benachrichtigung meldet einen Fehler. Sind alle zurückgestellten Aktionen gesendet, wird die Liste an Ort und Stelle neu gezeichnet, damit Seitenwechsler und Zähler stimmen.

**Ausgewählte Zeilen:**
* die Kontrollkästchen sind für den Screenreader mit dem Namen der Zeile beschriftet („Kommentar 20679“), das Kontrollkästchen im Tabellenkopf wählt alle angezeigten aus und zeigt eine teilweise Auswahl an;
* unten steht der Zähler „Ausgewählt: N“, daneben die Liste der Aktionen (**Aktivieren** oder **Deaktivieren** — je nach Reiter, **Löschen**) und „OK“. „OK“ ist nur verfügbar, wenn etwas ausgewählt ist. Auch diese Aktion lässt sich mit „Rückgängig“ zurücknehmen;
* ist die ganze Seite ausgewählt und gibt es mehr als eine Seite, bietet die Tabelle darüber **„Alle N auswählen“** an — alle Kommentare des aktuellen Filters. Die gewählte Aktion geht dann in Paketen zu je 100 Zeilen an den Server: Eine Zeile über der Tabelle zeigt „X von N verarbeitet“, die Schaltfläche „Pause“ hält die Arbeit an und setzt sie fort. Jede Zeile wird wie bei einer einzelnen Aktion verarbeitet, mit denselben Punkten und Zählern. Wird der Tab geschlossen, stoppt die Arbeit; das bereits Verarbeitete bleibt.

**Tasten** (solange der Cursor nicht in einem Eingabefeld steht; alle sind im Hinweis ⓘ links am Seitenwechsler aufgeführt):
* `J` und `K` — die Zeile darunter und darüber, die Zeile wird umrandet und erhält den Fokus;
* `X` — die Zeile auswählen, `E` — ihre Bearbeitung öffnen;
* `/` — das Suchfeld der Liste, `Strg`+`K` — Schnellzugriff, `[` — das Menü einklappen;
* die Pfeiltasten links und rechts — die Seiten.

**Listenansicht** — vier Schaltflächen rechts über der Tabelle, zwischen ihnen wechseln die Pfeiltasten:
* **Standard** — eine Zeile in einer Linie, langer Text wird mit Auslassungspunkten abgeschnitten;
* **Vollständig** — Kommentar und Modul werden vollständig umbrochen, die Zeile wächst mit dem Text;
* **Kompakt** — die Zeilen sind niedriger, die Schrift kleiner, auf den Bildschirm passt mehr;
* **Karten** — ein Raster aus Karten: Status, Nummer und Modul, der Text in zwei Zeilen, Autor und Datum.

Die Wahl wird für alle Listen des Admin-Panels gespeichert und gilt ab der ersten Darstellung. Auf dem Telefon ist jede Zeile eine Karte mit den Beschriftungen der Spalten, und beim Auswählen von Zeilen rückt die Aktion an den unteren Rand des Bildschirms.

**Sortierung** — ein Klick auf den Spaltenkopf oder Tab bis zu ihm und dann Eingabe; eine Wiederholung kehrt die Reihenfolge um. Sortiert wird die angezeigte Seite; die Wahl wird in diesem Browser gespeichert, kehrt beim nächsten Öffnen zurück und wird dem Screenreader angesagt.

Das **Datum** wird relativ zur aktuellen Zeit angezeigt („vor 9 Monaten“), die genaue Zeit steht im Tooltip beim Überfahren mit der Maus. Das Symbol ⓘ am Kommentar ist eine Schaltfläche: Beim Überfahren mit der Maus oder im Fokus zeigt es das Modul, die CID (die Nummer des Beitrags, zu dem der Kommentar geschrieben ist), das Datum und die IP.

Zeilen, die ein Filter, ein Reiter oder eine Seite des Seitenwechslers bringt, erscheinen nacheinander; bei ausgeschalteter Bewegung („Optionen“ → „Bewegung“) sofort.

---

## 2. Moderation

Kommentare, die in die Vormoderation geschickt wurden. Das geschieht, wenn:
* Beim Beitrag im Feld „Kommentare“ der Wert „Mit Prüfung durch einen Moderator“ gewählt ist.
* Ein Gast den Kommentar geschrieben hat und im Feld „Dürfen unangemeldete Benutzer schreiben?“ der Wert „Mit Prüfung durch einen Moderator“ gewählt ist.
* Beim Autor im Benutzerformular des Admin-Panels im Feld „Nachrichten des Benutzers vom Moderator prüfen lassen?“ der Wert „Ja“ steht.

Der Kommentar eines Administrators mit vollem Zugriff und eines Administrators dieses Moduls wird sofort veröffentlicht.

Der Moderator seines Moduls sieht solche Einträge auch auf der Website selbst — blass; für die übrigen Besucher gibt es sie nicht.

Liste, Filter, das Menü der Zeile und die Aktionen für ausgewählte Zeilen sind hier dieselben wie auf dem Reiter „Home“. Statt „Deaktivieren“ steht „Aktivieren“. Ist die Warteschlange leer und kein Filter gesetzt, meldet die Liste „Alles geprüft: Die Warteschlange ist leer.“

---

## 3. Einstellungen

Alle Felder liegen in einem Fenster „Allgemein“. Die Schaltfläche „Speichern“ schreibt sie auf einmal und antwortet „Die Änderungen wurden erfolgreich gespeichert.“

**Anzeige und Seitenwechsel:**
* **Einträge pro Seite der Website** — wie viele Kommentare **der obersten Ebene** eine Seite zeigt. Antworten zählen nicht: Sie kommen zusammen mit ihrem Ausgangskommentar. Ein leeres Feld übernimmt die Zahl aus den „Einstellungen“ (Fenster „Listen und Live-Blöcke“), sie ist im Feld grau zu sehen.
* **Seitennummern im Seitenwechsler der Website** — wie viele Seitennummern der Seitenwechsler unter den Kommentaren zeigt; ein leeres Feld übernimmt ebenso die allgemeine Zahl.
* **Antworten unter einem Kommentar** — wie viele Antworten sofort angezeigt werden; die übrigen verbergen sich hinter dem Link „Antworten anzeigen (N)“. Das begrenzt die Länge der Seite, wenn unter einer Nachricht eine große Diskussion gewachsen ist.
* Die Seitengröße und die Zahl der Seitennummern in der Liste dieses Bereichs gelten gemeinsam für alle Listen des Admin-Panels und werden in den „Einstellungen“ festgelegt.
* **Sortierung** — die Reihenfolge der Kommentare auf der Website und in den Listen dieses Bereichs. „Aufsteigend“ stellt die alten nach oben, „Absteigend“ die neuen.

**Limits und Schutz vor Spam:**
* **Maximal zulässige Anzahl der Zeichen in einem Wort** — geprüft wird das **längste** Wort der Nachricht, und gezählt werden Zeichen, nicht Bytes. Bei einer Nachricht mit einem längeren Wort antwortet die Website „Sie haben ein zu langes Wort eingegeben!“ Der Wert `0` hebt die Begrenzung auf.
* **Zeit, in der ein Benutzer eine Nachricht bearbeiten darf, in Minuten** — wie viel Zeit der Autor hat, um seinen Kommentar auf der Website schnell zu bearbeiten, gerechnet ab dem Senden. Bei `0` kann der Autor seinen Kommentar nicht bearbeiten.
* **Mindestabstand zwischen Beiträgen, in Sekunden** — die Flood-Kontrolle. Die Website nimmt die Zeit des letzten Kommentars von derselben IP-Adresse und nimmt bis zum Ende des Zeitraums keinen neuen von dieser Adresse an. Der Wert `0` hebt die Begrenzung auf. Der Autor sieht die Ablehnung „Zwischen zwei Beiträgen müssen mindestens N Sekunden vergehen.“ Die Begrenzung gilt gemeinsam für alle, die von einer Adresse aus schreiben (Büro, gemeinsames WLAN), und wirkt auch auf Administratoren.
* **Dürfen unangemeldete Benutzer schreiben?** — „Deaktivieren“ verbietet Gästen das Schreiben, „Mit Prüfung durch einen Moderator“ schickt ihre Kommentare auf den Reiter „Moderation“, „Ohne Prüfung durch einen Moderator“ veröffentlicht sie sofort. Ein Gast muss einen Namen angeben: Ohne ihn antwortet die Website „Sie haben Ihren Namen nicht eingegeben!“

**Umgang mit Links:**

> [!CAUTION]
> Die Verbote gelten nicht für einen Administrator mit vollem Zugriff und für die Administratoren der jeweiligen Module.

* **Verbot der Linksetzung** — „Keine“ erlaubt Links. „Nur anonyme Benutzer“ lehnt eine Nachricht eines Gastes mit Link ab. „Alle Benutzer“ lehnt eine solche Nachricht sowohl beim Gast als auch beim Benutzer ab. Der Autor sieht die Ablehnung „Links sind in Kommentaren nicht erlaubt!“ Das Verbot findet eine Website-Adresse an jeder Stelle des Textes, sogar in einem Codeblock. Das ist eine Adresse mit `http://`, `https://` oder `ftp://` und eine Adresse, die mit `www.` beginnt. Einen Markdown-Link auf eine andere Website findet das Verbot, wie auch immer er geschrieben ist. Ein Link auf eine Seite dieser Website, der vom Stammverzeichnis aus geschrieben ist, zum Beispiel `[Neuigkeiten](/index.php?name=news)`, kommt durch. Eine E-Mail-Adresse lässt das Verbot unberührt.

**Benachrichtigungen und Oberfläche:**
* **Administratoren über neue Beiträge benachrichtigen?** — eine E-Mail erhalten die Administratoren, die Benachrichtigungen abonniert haben und Zugriff auf das jeweilige Modul haben. Die E-Mail **kommt in die Warteschlange**, statt während der Anfrage gesendet zu werden, deshalb wartet der Besucher nicht auf den Mailserver. Die Zustellung übernimmt der Job `maildrain` des Schedulers.
* **Schaltfläche für private Nachricht anzeigen?** — ein Menüpunkt im Menü des Autors eines Kommentars. Es gibt ihn nur bei einem registrierten Autor und nur bei eingeschalteten privaten Nachrichten.
* **Schaltfläche zum Benutzerprofil anzeigen?** — den Menüpunkt gibt es nur bei einem registrierten Autor.
* **Schaltfläche zur Website des Benutzers anzeigen?** — den Menüpunkt gibt es, wenn der Autor im Profil eine Website angegeben hat.

---

## 4. Antworten und Diskussionszweige

Ein Kommentar kann eine Antwort auf einen anderen Kommentar sein.

* Die Schaltfläche **„Antworten“** im Menü des Kommentars bindet das Formular an diese Nachricht; ein erneuter Klick hebt die Bindung auf und setzt die Antwort auf die oberste Ebene zurück. Der Kommentar, auf den Sie antworten, wird hervorgehoben.
* Antworten erscheinen unter ihrem Ausgangskommentar in der Reihenfolge, in der sie geschrieben wurden, und mit einem Einzug nach ihrer Tiefe.
* **Die Tiefe ist auf 20 Ebenen begrenzt.** Eine Antwort auf eine Nachricht, die bereits auf der maximalen Tiefe steht, wird nicht angenommen.
* Antworten kann man nur auf einen Kommentar desselben Beitrags. Ein Verweis auf einen fremden, gelöschten oder für Sie unsichtbaren Kommentar wird abgelehnt.
* Die Nummerierung gilt für die Kommentare der obersten Ebene — Antworten haben keine.

**Ein gelöschter Kommentar mit noch vorhandenen Antworten** verschwindet nicht, sondern bleibt als Platzhalter mit einem Löschvermerk stehen — sonst würde der Zweig darunter abreißen. Werden auch alle Antworten gelöscht, verschwindet der Platzhalter von selbst.

---

## 5. Moderation auf der Website

Der Administrator und der Moderator eines Moduls verwalten Kommentare direkt auf der Seite des Beitrags, ohne das Admin-Panel zu öffnen. Im Menü jedes Kommentars stehen zur Verfügung:

* **Schnelle Bearbeitung** — der Editor öffnet sich an der Stelle des Textes (siehe den nächsten Abschnitt).
* **Zur Überprüfung schließen** — der Kommentar geht in die Vormoderation. Für Sie bleibt er blass, für die übrigen verschwindet er.
* **Aktivieren** — stellt die Veröffentlichung wieder her.
* **Objekt löschen** — mit Bestätigung.

Eine Aktion aktualisiert **nur den Kommentar, den sie betrifft**: Die Seite wird nicht neu geladen, die Liste nicht neu gezeichnet, die Scrollposition bleibt erhalten.

> [!IMPORTANT]
> Das Löschen eines Kommentars ist „weich“. Der Eintrag bleibt mit einem Löschvermerk in der Datenbank, verschwindet aus allen Listen und Zählern, bleibt aber erhalten. Ein erneutes Löschen ändert nichts und verschiebt die Zähler nicht noch einmal.

---

## 6. Schnelle Bearbeitung

Der Menüpunkt **„Schnelle Bearbeitung“** im Menü des Kommentars verwandelt seinen Text an derselben Stelle in einen Editor. **„Speichern“** (oder Strg+Eingabe) schreibt den Text und zeigt das Ergebnis ohne Neuladen. **„Zurück“** (oder Esc) stellt ohne Anfrage an den Server die vorige Ansicht wieder her; ist der Text bereits geändert, wird zuerst eine Bestätigung abgefragt.

Wer bearbeiten darf:
* **Moderator des Moduls** — jeden Kommentar dieses Moduls zu jeder Zeit.
* **Autor** mit einem Konto — den eigenen Kommentar, solange die **„Zeit, in der ein Benutzer eine Nachricht bearbeiten darf“** aus den „Einstellungen“ nicht abgelaufen ist, gerechnet ab dem Senden des Kommentars. Ein Gast kann seinen Kommentar nicht bearbeiten.

Beim Speichern gelten dieselben Regeln wie für den Autor: die Begrenzung der Wortlänge, das Linkverbot (außer für Moderatoren), die Zensur von Wörtern (außer für Administratoren) und die zulässige Größe des Textes. Recht und Zeitraum werden **erneut im Moment des Schreibens** geprüft, deshalb lehnt ein Zeitraum, der während der Bearbeitung abgelaufen ist, das Speichern ab.

> [!NOTE]
> Der Kommentar kann in der Zwischenzeit auf der Website oder mit dem Formular „Volle Bearbeitung“ im Admin-Panel geändert werden. Dann schreibt das Speichern nichts und fragt, ob der neue Text durch Ihren ersetzt werden soll. Eine Ablehnung aus jedem Grund wird als Popup-Meldung angezeigt, und der Editor und der eingegebene Text bleiben an ihrem Platz. Ein erneutes Speichern desselben Textes ändert nichts.

Die Markierung **„Geändert“** mit der Zeit der Bearbeitung wird sofort nach dem Speichern aktualisiert.

---

## 7. Wie sich die Seite verhält

* Ein neuer Kommentar wird der Liste **als ein Block** hinzugefügt, nicht durch Neuladen der ganzen Liste. Fällt er nicht auf die geöffnete Seite, erscheint eine Benachrichtigung mit einem Link zu ihm.
* Ein Kommentar, der auf die Prüfung wartet, wird **nie** in die allgemeine Liste eingesetzt — stattdessen erscheint eine Meldung über die Vormoderation.
* Der Link **„Mehr“** hängt die nächste Seite an die bereits geöffnete an. Der nummerierte Seitenwechsler bleibt: Er adressiert die Seiten und funktioniert bei ausgeschaltetem JavaScript.
* Das Formular wird **erst nach einem gespeicherten Kommentar** geleert. Ein abgelehntes Senden behält den eingegebenen Text.
* Wiederholtes Senden derselben Nachricht (Doppelklick, Neuladen der Seite) erzeugt **einen** Eintrag, nicht zwei.
* Ein Link auf einen bestimmten Kommentar aus einer Benachrichtigungs-E-Mail öffnet die Seite der Diskussion, auf der er tatsächlich steht.

---

## 8. Kommentarzähler

Jeder Beitrag speichert die Zahl seiner Kommentare — sie zeigen Karten und Chips, ohne auf die Tabelle der Kommentare zuzugreifen. Gelesen wird sie tausende Male auf jeden Schreibvorgang, deshalb wird sie getrennt gespeichert.

**Die Zahl wird nicht um eins verschoben, sondern neu berechnet**, und zwar nach jeder Veröffentlichung, jedem Ausblenden und jedem Löschen eines Kommentars. Deshalb kommt ein Beitrag, dessen Zähler einmal abgewichen ist, von selbst in Ordnung — schon mit dem nächsten Kommentar darunter. Bei Node-Beiträgen wird die Zahl zusammen mit dem Kommentar selbst geschrieben. Bei Umfragen läuft die Neuberechnung, nachdem die Seite an den Besucher ausgeliefert wurde, und verlängert seine Wartezeit nicht.

Bleibt ein Fall — eine Umfrage, zu der seit der Abweichung niemand geschrieben hat. Solche findet **die Liste dieses Bereichs selbst** auf den Reitern „Home“ und „Moderation“. Sie gleicht die Zähler der Umfragen ab und zeigt bei einer Abweichung oben die Warnung „Kommentarzähler stimmen nicht mit den darunter liegenden Diskussionen überein. Inhalte: N.“ mit der Schaltfläche „Zähler reparieren“. Die Schaltfläche antwortet „Reparierte Zähler: N.“ Stimmt alles, erscheint nichts. Die Zähler der Node-Beiträge liest diese Prüfung nicht.

> [!NOTE]
> Die Abweichung wird angezeigt, nicht stillschweigend behoben: Ein falscher Zähler ist ein Symptom, und man sollte ihn sehen. Die Schaltfläche löscht nichts und rührt die Punkte nicht an — sie bringt nur die Zahlen mit den Kommentaren in Übereinstimmung.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Wert einer neuen Installation. Das sind 5 Antworten, 100 Zeichen im Wort, 10 Minuten für die Bearbeitung und 30 Sekunden zwischen Veröffentlichungen. Um die allgemeine Zahl aus den „Einstellungen“ zu übernehmen, lassen Sie das Feld des eigenen Seitenwechslers leer: Eine Null nimmt der Browser nicht an.

| Feld | Von | Bis |
| --- | --- | --- |
| Einträge pro Seite der Website | 1 | 100 |
| Seitennummern im Seitenwechsler der Website | 1 | 20 |
| Antworten unter einem Kommentar | 1 | 100 |
| Maximal zulässige Anzahl der Zeichen in einem Wort | 0 | 1000 |
| Zeit, in der ein Benutzer eine Nachricht bearbeiten darf, in Minuten | 0 | 525600 |
| Mindestabstand zwischen Beiträgen, in Sekunden | 0 | 86400 |
