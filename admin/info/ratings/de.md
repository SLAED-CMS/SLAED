# Bewertungen

Der Bereich **„Bewertungen“** legt fest, wo und wie Besucher von 1 bis 5 bewerten, und zeigt das Journal der Stimmen. Die Einstellungen liegen auf dem Reiter **„Home“**, das Journal auf dem Reiter **„Bewertungen“**. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

> [!NOTE]
> Bei Beiträgen erscheint die Bewertung als fünf Sterne. Bei Profilen und Forenthemen sind es zwei Schaltflächen. „Schlecht“ gibt die Bewertung 1, „Ausgezeichnet“ die Bewertung 5. Für Bewertungen werden keine Punkte vergeben. Was Punkte bringt, wird im Bereich **„Benutzergruppen“** auf dem Reiter „Punkte“ festgelegt.

---

## 1. Wo bewertet wird

Auf dem Reiter „Home“ hat jeder Ort einen eigenen Block mit Einstellungen. Der Block ist eingeklappt: In der Kopfzeile stehen der Name des Ortes, das Intervall und die Markierungen der eingeschalteten Einstellungen. Ein Klick auf die Kopfzeile oder auf das Zeichen „+“ rechts darin klappt den Block auf, und der Browser merkt sich die Wahl.

* **Profil** — die Bewertung des Profils eines Benutzers.
* **Forum** — die Bewertung eines ganzen Themas: Die Schaltflächen stehen nur an seiner ersten Nachricht.
* **Inhalte - Name des Typs**, zum Beispiel „Inhalte - Neuigkeiten“ — ein Block für jeden Inhaltstyp.

Unter denselben Namen erscheinen die Orte in der Liste „Ziel“ auf dem Reiter „Bewertungen“.

> [!IMPORTANT]
> Für den Inhaltstyp muss in seinen Einstellungen im Bereich *„Inhalte“* die Funktion **„Bewertung“** eingeschaltet sein. Ist sie ausgeschaltet, hat dieser Typ keine Bewertung, ganz gleich, was hier eingestellt ist.

---

## 2. Einstellungen eines Ortes

1. **Bewertung aktiv** — bei `Nein` werden keine neuen Stimmen angenommen. Die bereits erreichte Bewertung bleibt sichtbar.
2. **Intervall zwischen den Abstimmungen, in Tagen** — wie viele Tage ein Besucher wartet, bevor er denselben Beitrag erneut bewerten kann. Bei `0` gibt es keine Wartezeit, und er kann sofort wieder abstimmen. Das Feld nimmt nur eine ganze Zahl ab null an. Leer bleiben darf es nicht.
3. **Bewertung nur in der Detailansicht** — bei `Ja` zeigen Listen die Bewertung nur an, abstimmen kann man auf der Seite des Beitrags selbst. Bei `Nein` kann man auch in Listen abstimmen.
4. **Bewertung durch Gäste** — erlaubt das Bewerten ohne Anmeldung auf der Website.

Die Schaltfläche „Speichern“ gilt für alle Blöcke und speichert sie auf einmal. Ist auch nur in einem Block das Intervall falsch angegeben, speichert das Formular nichts und antwortet „Das Intervall muss eine ganze Zahl von Tagen sein, null oder mehr.“ Wurde ein Inhaltstyp hinzugefügt oder gelöscht, während das Formular offen war, speichert es ebenfalls nichts. Dann nennt es den Typ und bittet, die Seite neu zu laden und die Änderung zu wiederholen.

---

## 3. Wer was bewerten kann

* Einen Benutzer erkennt das System am Konto, einen Gast an der IP-Adresse. Das Intervall läuft für jeden Beitrag getrennt.
* Niemand kann das eigene Profil oder den eigenen Beitrag bewerten.
* Bewerten lässt sich nur ein vorhandener und veröffentlichter Beitrag.

Eine Ablehnung sieht der Besucher an der Stelle der Bewertung:

* „Bewertung nicht möglich: Die Bewertung ist deaktiviert, für Gäste gesperrt oder es ist Ihr eigener Beitrag.“ — die Bewertung des Ortes ist ausgeschaltet, für Gäste ist sie gesperrt, oder der Autor bewertet etwas Eigenes.
* „Ihre Bewertung wurde bereits gezählt. Erneut bewerten können Sie ab dem …“ — das Intervall ist noch nicht abgelaufen, die Meldung nennt das Datum.
* „Das bewertete Objekt wurde nicht gefunden.“ — den Beitrag gibt es nicht, oder er ist für diesen Besucher gesperrt.
* „Die Bewertung ist hier vorübergehend nicht verfügbar: Die Regel dieses Bereichs ist fehlerhaft.“ — die Einstellungen des Ortes in der Konfigurationsdatei sind beschädigt. Öffnen Sie den Reiter „Home“ und speichern Sie die Einstellungen erneut.
* „Die Bewertung wurde nicht gespeichert, bitte versuchen Sie es erneut.“ — das Schreiben ist fehlgeschlagen.
* „Diese Anfrage wurde bereits mit einem anderen Wert angenommen.“ — ein und derselbe Klick kam zweimal mit verschiedenen Bewertungen an, gezählt wird die erste.

---

## 4. Bewertungen

Der Reiter **„Bewertungen“** zeigt die Stimmen, die neuesten oben.

* **№** — die Nummer der Stimme.
* **Datum** — wann die Stimme abgegeben wurde.
* **Ziel** — der Systemname des Ortes und die Nummer des Beitrags nach dem Zeichen `#`. Bei Benutzern heißt der Ort `account`, beim Forum `forum`, bei Beiträgen `node.` mit dem Namen des Typs.
* **Teilnehmer** — wer abgestimmt hat: `u:` und die Nummer des Benutzers oder `g:` und die IP-Adresse des Gastes.
* **Wert** — die Bewertung von 1 bis 5.
* **Status** — ein Symbol: ein grünes Häkchen bei einer gültigen Stimme, ein grauer durchgestrichener Kreis bei einer annullierten. Der Tooltip über dem Symbol einer annullierten Stimme zeigt die Worte „Die Bewertung wurde annulliert.“, das Datum, die Nummer des Administrators nach dem Zeichen `#` und den Grund.
* **Optionen** — ein Menü mit dem Menüpunkt **„Annullieren“**. Bei einer annullierten Stimme fehlt dieser Menüpunkt.

**Filter.** Die Liste „Ziel“ wählt den Ort: „Alle“ oder einen der Orte. Die Auswahl gilt sofort. Das Feld „№“ grenzt die Liste auf einen Beitrag ein und wirkt nur zusammen mit einem gewählten Ort. Passt nichts zur Bedingung, meldet die Liste „Nichts gefunden“ und bietet die Schaltfläche „Filter zurücksetzen“ an. Gibt es überhaupt keine Stimmen, meldet sie „Keine Information“.

**Annullieren** hebt eine Stimme auf. Der Menüpunkt öffnet über der Liste das Formular „Annullieren #N“ mit dem Feld **„Grund der Annullierung“**. Der Grund ist Pflicht. Er ist reiner Text bis 255 Zeichen ohne HTML-Tags. Die Schaltfläche „Annullieren“ zieht den Wert der Stimme von der Bewertung des Beitrags ab und antwortet „Die Bewertung wurde annulliert.“ Die Zeile bleibt mit dem Datum, der Nummer des Administrators und dem Grund im Journal. Das Intervall des Teilnehmers wird dabei nicht zurückgesetzt, erneut bewerten kann er, sobald das Intervall abgelaufen ist.

Das Formular lehnt in drei Fällen ab:

* „Die Bewertungsanfrage ist fehlerhaft.“ — der Grund ist leer, länger als 255 Zeichen oder enthält Tags.
* „Das bewertete Objekt wurde nicht gefunden.“ — die Stimme oder ihr Beitrag existiert nicht mehr.
* „Die Bewertung wurde nicht gespeichert, bitte versuchen Sie es erneut.“ — das Schreiben ist fehlgeschlagen.
