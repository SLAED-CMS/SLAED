# RSS-Kanäle

Der Bereich **„RSS-Kanäle“** verwaltet die Konfiguration der RSS-Feeds der Website und fügt dem System Kanäle fremder Websites hinzu, die Benutzer lesen können.

---

## 1. Was RSS ist und wozu es dient

RSS ist ein Standard-Webformat für die Übertragung von Daten zwischen Websites und News-Aggregatoren. Mit RSS ist Folgendes möglich:
* Andere Websites und Programme erhalten die aktuellen Neuigkeiten Ihrer Website.
* Ihre Benutzer abonnieren Aktualisierungen über die Aggregator-Programme, die ihnen am besten passen.

### Direkter Zugriff auf RSS

Die Website liefert ihre Kanäle unter der Adresse:
```
https://ihre_website/index.php?go=rss
```

Einen eigenen Kanal hat jeder eingeschaltete Inhaltstyp, bei dem in den Einstellungen des Typs auf dem Reiter „Integrationen“ die Option „RSS-Kanäle“ angehakt ist. Die Adresse ohne Parameter liefert den Kanal des Moduls der Startseite. Hat dieses Modul keinen Kanal, liefert die Adresse den Kanal des ersten Typs mit Kanal. Hat kein Typ einen Kanal, antwortet die Adresse mit dem Fehler 404.

| Parameter der Adresse | Was er bedeutet |
|---|---|
| `name` | Der Inhaltstyp, dessen Kanal gebraucht wird. Ein Typ ohne Kanal antwortet mit dem Fehler 404 |
| `cat` | Die Nummer einer Kategorie. Der Kanal liefert nur ihre Beiträge. Eine nicht zugängliche Kategorie antwortet mit dem Fehler 404 |
| `num` | Die Anzahl der Einträge im Kanal |

Die Adresse mit Parametern stellt die Seite „RSS-Kanäle“ auf der Website zusammen. Der Besucher wählt „Bereich“, „Kategorien“ und „Anzahl“ und klickt auf „Link bekommen“. Die fertige Adresse erscheint im Feld „Code“.

---

## 2. Kanäle verwalten (Reiter „Home“)

Es gibt zwei Arten von Kanälen, und ein einziges Formular listet sie auf. Die Art wählen Sie im Feld „Nutzung“.

| Typ | Beschreibung |
|---|---|
| **Standardkanal** | Der Kanal Ihrer Website. Ein Link darauf wird in den technischen Teil des Seitencodes (`<head>`) eingefügt, den der Besucher nicht sieht. Über diesen Link finden Browser, Suchmaschinen und Aggregator-Programme den Kanal. Dazu muss auf dem Reiter „Einstellungen“ die Ausgabe der Kanäle auf den Seiten der Website eingeschaltet sein |
| **Fremder Kanal** | Der Kanal einer anderen Website. Er gelangt nicht in den `<head>` der Seiten |

Kanäle beider Arten stehen in der Liste „Informationen lesen“ auf der Seite „RSS-Kanäle“ der Website und im Benutzerbereich.

Jeder Kanal hat ein eigenes Fenster „RSS-Kanal“ mit einer Nummer. Im Fenster stehen drei Felder: „Bezeichnung“, „Adresse“ und „Nutzung“. Im Feld „Adresse“ steht die vollständige Adresse des Kanals mit `http://` oder `https://`. Vor eine Adresse ohne diese Angabe setzt die Website ihre eigene Adresse, sowohl auf der Seite „RSS-Kanäle“ als auch im Code der Seiten. Das Formular fasst 50 Kanäle. Das Zeichen `|` und Zeilenumbrüche werden beim Speichern aus der Bezeichnung und der Adresse entfernt.

Die Zeilen im Formular verwalten Sie so:
* Um einen neuen Kanal hinzuzufügen, klicken Sie auf **„+“** rechts in der Kopfzeile des letzten Kanals.
* Um einen nicht ausgefüllten Kanal zu entfernen, klicken Sie auf dasselbe Symbol in der Kopfzeile des **vorherigen** Kanals.
* Um einen vorhandenen gespeicherten Kanal zu löschen, leeren Sie die Felder „Bezeichnung“ und „Adresse“ seiner Zeile oder tragen Sie darin `0` ein, und speichern Sie.

> [!IMPORTANT]
> Alle Änderungen werden erst wirksam, wenn Sie auf die Schaltfläche **„Speichern“** klicken.

---

## 3. Einstellungen

Vier Einstellungen stehen im Fenster „Allgemein“. Die Schaltfläche **„Speichern“** steht unter dem Fenster.

* **Minimale Anzahl als Standard** — wie viele Einträge der Kanal der Website liefert, wenn die Adresse keinen Parameter `num` enthält. Dieselbe Zahl ist im Feld „Anzahl“ auf der Seite „RSS-Kanäle“ vorausgewählt.
* **Maximale Anzahl als Standard** — die größte Anzahl von Einträgen im Kanal der Website. Eine größere Zahl in der Adresse wird auf diesen Wert gesenkt. Ebenso viele Optionen bietet das Feld „Anzahl“, und ebenso viele Einträge liest die Website aus einem fremden Kanal. Der Kanal der Website liefert nicht mehr Einträge, als die Listengrenze des Inhaltstyps erlaubt.
* Das Minimum darf nicht größer sein als das Maximum, ein solches Paar speichert das Formular nicht.
* **Ausgabe der Kanäle auf den Seiten der Website aktivieren?** — „Ja“ fügt in den `<head>` jeder Seite einen Link auf den Kanal der Website und Links auf alle Standardkanäle ein. Diese lesen Browser und Aggregator-Programme. Der Kanal der Website stammt aus dem geöffneten Bereich der Website, und wenn dieser Bereich keinen Kanal hat, aus dem Modul der Startseite.
* **Anzeige von RSS-Kanälen aktivieren?** — „Ja“ zeigt auf der Seite „RSS-Kanäle“ und im Benutzerbereich die Auswahl „Informationen lesen“ und das Feld „RSS/XML-Link“. Ein Gast sieht auf der Seite nur die Auswahl. Bei „Nein“ bleibt auf der Seite nur das Formular, das die Adresse des Kanals der Website zusammenstellt.

---

## 4. Kanäle auf der Website lesen

Der Besucher wählt einen Kanal in der Liste „Informationen lesen“ und klickt auf „OK“. Ein Mitglied der Website kann zusätzlich eine eigene Adresse in das Feld „RSS/XML-Link“ eintragen, einem Gast wird dieses Feld nicht angezeigt. Die Seite zeigt die Zeile „Informationen von der Website“ mit dem Namen der Quell-Website und die Einträge des Kanals. Der Name der Website ist ein Link auf den Kanal selbst. Ein Eintrag hat einen Titel, ein Datum, einen Link und einen Text ohne Formatierung.

Den Kanal liest die Website selbst, deshalb durchläuft die Adresse Prüfungen:

* Die Adresse beginnt mit `http://` oder `https://` und führt auf einen üblichen Port, 80 oder 443.
* Die Adresse führt auf einen öffentlich erreichbaren Server, Adressen eines internen Netzes werden abgelehnt.
* Die Antwort ist nicht größer als 2 MB, kommt innerhalb von 10 Sekunden an und durchläuft höchstens 3 Weiterleitungen.

Der Kanal wird mit dem User-Agent `SLAED/<version> (Feed)` abgerufen. Die Grenzen für Größe, Zeit und Weiterleitungen liegen in der Datei `config/rss.php` unter den Schlüsseln `bytes`, `timeout` und `redirects`. Im Formular der Einstellungen gibt es sie nicht.

Ließ sich der Kanal nicht lesen, antwortet die Seite „Es gibt ein Problem mit den Headern!“ Das Ergebnis des Lesens speichert die Website 15 Minuten lang, ob erfolgreich oder nicht. Deshalb erscheint ein korrigierter Kanal nicht sofort auf der Seite.

Für eine Besucheradresse liest die Website höchstens 3 neue Kanäle hintereinander und höchstens 6 pro Minute. Darüber hinaus antwortet die Seite mit derselben Meldung und liest den Kanal nicht. Ein Kanal, der in den letzten 15 Minuten gelesen wurde, zählt nicht mit.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minus oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Beide Felder sind Pflicht, mit einem leeren Feld sendet der Browser das Formular nicht ab.

| Feld | Von | Bis |
| --- | --- | --- |
| Minimale Anzahl als Standard | 1 | 1000 |
| Maximale Anzahl als Standard | 1 | 1000 |
