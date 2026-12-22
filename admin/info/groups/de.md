# Benutzergruppen

Der Bereich **„Benutzergruppen“** teilt die Benutzer der Website in Gruppen zweier Arten ein. Punktegruppen bilden eine Leiter: Ein Mitglied steigt von selbst auf, indem es Punkte für seine Aktionen sammelt. In Spezialgruppen weist der Administrator die Mitglieder zu, und die Punkteschwelle gilt für sie nicht.

Jede Gruppe hat eine Farbe und einen Rang. In der Farbe erscheinen der Name der Gruppe und der Ring des Avatars. Der Rang ist eine Reihe von Zeichen unter dem Avatar im Forum, in den Kommentaren, im Profil und im Benutzerblock. Es sind ein bis zehn Zeichen, die ersten leuchten in der Farbe des Rangs, die übrigen sind gedämpft.

Ein Mitglied gehört allen Stufen der Leiter an, deren Schwelle es erreicht hat. Rang und Farbe gibt ihm die höchste davon. Solange ein Mitglied 0 Punkte hat, steht es auf keiner Stufe. Die Stufe mit der Schwelle 0 erhält es mit dem ersten Punkt. Ist ein Mitglied einer Spezialgruppe zugewiesen, zeigt die Website deren Rang und Farbe.

Mit einer Gruppe lässt sich der Zugang zu einem Modul beschränken. Dafür hat ein Modul im Bereich „Module“ das Feld „Benutzergruppe“. Gruppen werden auch in den Rechten der Kategorien auf dem Unterreiter „Zugriff“ markiert und beim Einreichen von Node-Beiträgen in den Feldern „Wer einreichen darf“ und „Veröffentlichen ohne Prüfung“. Überall gilt eine Regel. Zugang zu einer Spezialgruppe gibt die Mitgliedschaft, zu einer Punktegruppe die erreichte Schwelle. Ein Mitglied mit 0 Punkten gelangt in keine Punktegruppe, auch nicht in eine mit der Schwelle 0.

Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

---

## 1. Home

Der Reiter zeigt zwei Fenster mit Listen aus gleich aufgebauten Stufen:

* **Punkteleiter** — die Punktegruppen, aufsteigend nach der Schwelle.
* **Spezialgruppen** — nach der Zahl der Mitglieder, die größten zuerst.

Eine leere Liste wird nicht angezeigt. Solange es keine Gruppe gibt, zeigt der Reiter eine Leeranzeige mit einem Link zum Formular einer neuen Gruppe. Die Schaltfläche rechts neben dem Titel einer Liste kehrt die Reihenfolge um. Die Reihenfolge wird nirgends gespeichert, und nach dem Neuladen der Seite ist die Liste wieder wie gewohnt geordnet.

### Stufe

* **Schwelle** — die Zahl der Punkte, ab der ein Mitglied in die Gruppe wechselt. Bei einer Spezialgruppe steht an dieser Stelle die Markierung „Speziell“, und die Linie der Liste ist gestrichelt: Solche Gruppen haben keine Reihenfolge. Auf einem schmalen Bildschirm bleibt von der Markierung nur das Symbol.
* **Rang und Name** — der Rang der Gruppe und ihr Name in der Gruppenfarbe, darunter die Beschreibung. Der Name führt zum Formular der Gruppe. Die Helligkeit der Farbe des Namens passt das Admin-Panel so an, dass er im hellen wie im dunklen Design lesbar ist; die gespeicherte Farbe ändert sich dabei nicht.
* **Mitglieder** — der Link „Mitglieder: N“ führt zur Liste der Benutzer. Bei einer Spezialgruppe sind das ihre Mitglieder, bei einer Punktegruppe alle, deren Punkte mindestens die Schwelle erreichen und über null liegen. Der Balken unter dem Link zeigt die Zahl der Mitglieder im Verhältnis zur größten Gruppe. Eine Gruppe ohne Mitglieder zeigt „Leer — keine Mitglieder“.
* **Optionen** — „Volle Bearbeitung“ und das Löschen der Gruppe. Vor dem Löschen bittet das Admin-Panel um eine Bestätigung.

Eine gelöschte Gruppe lässt sich nicht wiederherstellen. Die Mitglieder einer Spezialgruppe bleiben ohne sie auf der Website. War mit der Gruppe der Zugang zu einem Modul beschränkt, wird das Feld „Benutzergruppe“ dieses Moduls auf „Keine“ zurückgesetzt. Nach dem Löschen antwortet das Admin-Panel „Das Objekt wurde erfolgreich gelöscht.“ Die Antwort „Fehler“ bedeutet, dass die Gruppe bereits gelöscht ist oder die Datenbank die Anfrage nicht angenommen hat.

---

## 2. Hinzufügen

Das Formular legt eine neue Gruppe an, und in ihm öffnet sich auch eine vorhandene zum Bearbeiten. Es besteht aus drei Fenstern: **Fertiger Rang**, **Eigener Rang** und **Gruppe**; beim Bearbeiten zeigt die Kopfzeile des Fensters „Gruppe“ den Namen der Gruppe, und die Schaltflächen stehen unter dem letzten Fenster.

Eine neue Gruppe kommt als nächste Stufe der Leiter, und das Formular ist schon ausgefüllt:

* **Schwelle** — anderthalbmal so hoch wie die oberste Stufe, aufgerundet auf ein Vielfaches des Schritts. Der Schritt beträgt 25, solange die oberste Stufe unter tausend liegt, und 1000, wenn sie bei tausend oder darüber liegt. Die Schwelle liegt immer mindestens einen Schritt über der obersten Stufe. Zum Beispiel schlägt das Formular nach einer Stufe mit 100 Punkten 150 vor, nach 40 — 75, nach 1500 — 3000.
* **Rang** — Icon und Farbe der obersten Stufe, es leuchtet ein Zeichen mehr. Leuchteten dort alle Zeichen, kommt eines hinzu, insgesamt aber höchstens zehn.
* **Gruppenfarbe** — die nächste Farbe der Palette nach der Farbe der obersten Stufe.

Es bleibt, die Gruppe zu benennen. Ist die Leiter leer, schlägt das Formular die Schwelle 0 und einen leuchtenden Stern von fünf vor.

### Fertiger Rang

Achtzehn fertige Ränge. Ein Klick auf einen davon überträgt Icon, Zahl der Zeichen und Farbe in „Eigener Rang“, wo sie sich anpassen lassen.

### Eigener Rang

* **Icon** — vierzig häufige Icons, darunter ein Feld mit der Schaltfläche „Icon auswählen“. Die Schaltfläche öffnet den ganzen Katalog Bootstrap Icons, und den Namen des Icons kann man auch von Hand eingeben.
* **Zeichen insgesamt** — von 1 bis 10.
* **Leuchtet** — wie viele davon in der Farbe des Rangs leuchten, von keinem bis zu allen. Die übrigen Zeichen desselben Icons erscheinen im gedämpften Ton des Designs.
* **Rangfarbe** — sechzehn Farbfelder, „Eigene Farbe“ und „Wie die Gruppenfarbe“. Solange „Wie die Gruppenfarbe“ gewählt ist, wechselt der Rang die Farbe zusammen mit der Gruppe.

Rechts steht die Vorschau: der Rang in den drei Größen, in denen die Website ihn ausgibt, und zwei Kacheln, „Helles Design“ und „Dunkles Design“. Eine Kachel zeigt, welchen Kontrast Rang und Gruppenname zu ihrem Hintergrund ergeben. Liegt auch nur ein Wert unter 3:1, erscheint unter den Kacheln eine Warnung. Eine solche Farbe lässt sich speichern, auf einem der Hintergründe ist sie aber schlecht zu sehen.

### Gruppe

* **Bezeichnung** — der Name der Gruppe, der auf der Website zu sehen ist. Pflichtfeld.
* **Beschreibung** — ein kurzer Text unter dem Namen in der Liste der Gruppen.
* **Gruppenfarbe** — vierzehn Farbfelder oder „Eigene Farbe“. In dieser Farbe erscheinen der Name der Gruppe und der Ring des Avatars.
* **Spezialgruppe** — macht die Gruppe zur Spezialgruppe. Das Feld der Schwelle wird dabei ausgeblendet.
* **Punkteschwelle** — ab wie vielen Punkten ein Mitglied von selbst in die Gruppe wechselt. Unter dem Feld steht, wo die Gruppe auf der Leiter stehen wird, zum Beispiel: Wird zwischen „Neuling“ (100 Punkte) und „Erfahrener“ (500 Punkte) stehen. Eine Schwelle, die eine andere Stufe schon hat, speichert das Formular nicht.

Jede Auswahlreihe — fertige Ränge, Icons, Farbfelder — ist ein einziger Halt der Taste Tab auf dem gewählten Element. Innerhalb einer Reihe bewegen die Pfeile ← und → um ein Element, ↑ und ↓ um eine Zeile, Pos1 und Ende springen zum ersten und zum letzten Element.

Unter dem Formular stehen die Schaltflächen „Abbrechen“ und „Hinzufügen“. Beim Bearbeiten steht „Speichern“ anstelle von „Hinzufügen“. Nach dem Speichern führt das Admin-Panel zurück auf den Reiter „Home“ und antwortet „Die Änderungen wurden erfolgreich gespeichert.“

Verlassen Sie ein geändertes Formular über einen Reiter, über die Schaltfläche „Abbrechen“ oder durch Schließen der Seite, fragt das Admin-Panel, ob Sie ohne Speichern gehen wollen.

**Ablehnungen des Formulars.** Das Formular kehrt mit den eingegebenen Daten und einer Meldung zurück.

* „Das Feld mit dem Titel/Namen ist leer!“ — die Bezeichnung ist nicht ausgefüllt.
* „Die Gruppenfarbe ist ungültig: Sie hat die Form #rrggbb.“ — die Gruppenfarbe kam in einer anderen Form an. Wählen Sie ein Farbfeld oder „Eigene Farbe“ erneut.
* „Der Rang ist ungültig: Das Symbol besteht aus Buchstaben, Ziffern und Bindestrichen, die Farbe hat die Form #rrggbb.“ — der von Hand eingegebene Name des Icons ist leer oder enthält ein unzulässiges Zeichen. Zulässig sind nur lateinische Kleinbuchstaben, Ziffern und der Bindestrich.
* „‚…‘ hat diese Schwelle bereits (… Punkte): Wählen Sie eine andere.“ — die Schwelle ist von einer anderen Stufe belegt.
* „Sicherheits-Token stimmt nicht überein!“ — die Seite ist veraltet. Laden Sie sie neu und wiederholen Sie die Aktion.
* „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ — stellen Sie zuerst die Konfiguration im Bereich „Einstellungen“ wieder her.

> [!NOTE]
> Eine Spezialgruppe wird einem Benutzer von Hand zugewiesen, in seinem Profil im Modul „Benutzer“. So kennzeichnet man üblicherweise Administratoren, Moderatoren und Partner.

---

## 3. Punkte (Vergabesystem)

Der Reiter „Punkte“ steuert das gesamte Punktesystem der Website. Oben, im Fenster **Punkte**, steht der Schalter **„Punktezählung der Benutzer aktivieren?“** Bei „Nein“ hört die gewöhnliche Vergabe auf, und der Punktestand, die Seite der Regeln und die Spalte der Punkte in der Benutzerliste werden auf der Website ausgeblendet. Rang und Farbe der Stufen der Leiter erscheinen auf der Website ebenfalls nicht, Spezialgruppen sind wie gewohnt zu sehen. Der Zugang nach Stufen bleibt dabei bestehen. Modul, Kategorie und das Einreichen von Node-Beiträgen lassen ein Mitglied nach den Punkten ein, die es vor dem Ausschalten gesammelt hat. Rücknahmen bereits vergebener Belohnungen und manuelle Korrekturen des Administrators funktionieren weiterhin.

Darunter steht die Tabelle der Aktionen, für die Punkte vergeben werden. Jede Aktion hat drei Zahlen:

* **Punkte** — die Belohnung für ein Ereignis, von 0 bis 1000. Null schaltet die Belohnung für diese Aktion ab.
* **Zeitraum** — die Zeitspanne in Sekunden, für die das Limit gezählt wird, von 60 bis 31536000. Die Spanne wird vom aktuellen Zeitpunkt rückwärts gerechnet, nicht vom Beginn des Tages. Ein Tag wird als 86400 angegeben. Zum Beispiel ergeben der Zeitraum 86400 und das Limit 5 höchstens fünf Belohnungen in beliebigen 24 Stunden am Stück.
* **Limit** — wie oft diese Aktion einem Benutzer im Zeitraum angerechnet wird, von 1 bis 10000. Ist das Limit ausgeschöpft, läuft die Aktion wie gewohnt ab, bringt aber keine Punkte.

Zeitraum und Zahl der Belohnungen werden als Paar angegeben. Entweder sind beide null (keine Beschränkung), oder beide sind positiv. Ein Speichern mit einem unzulässigen Wert wird ganz abgelehnt, und der Bildschirm zeigt wieder die gespeicherten Regeln. Das Admin-Panel antwortet dabei „Der Punktwert ist keine Zahl!“ Antwortet es „Fehler beim Schreiben der Datei!“, ist die Datei `config/points.php` schreibgeschützt.

Die Tabelle hat dreizehn Aktionen. Das sind „Veröffentlichung eines Beitrags oder Themas“, „Kommentar oder Antwort“, „Gezählter Aufruf“, „Gezählter Download“, „Gezählter Besuch eines externen Links“, „Stimme in einer Umfrage“ und „Hinzufügen zu den Favoriten“. Außerdem stehen in der Tabelle „Nachricht oder Anfrage“, „Empfehlung der Website“, „Registrierung“, „Gezählte Anmeldung“, „Bestätigte nützliche Meldung“ und „Abgeschlossene Moderatoraktion“. Die manuelle Korrektur des Administrators wird nicht in der Tabelle eingestellt. Ihren Betrag legt der Administrator im Formular des Benutzers fest.

> [!IMPORTANT]
> **Wann Punkte vergeben und wann sie zurückgenommen werden**
>
> * Ein Ereignis wird einmal belohnt: Eine erneute Veröffentlichung, eine erneute Stimme in derselben Umfrage oder ein erneuter Besuch desselben Links bringen keine neuen Punkte.
> * Ein Kommentar, ein Thema und eine Nachricht des Forums werden belohnt, sobald sie zum ersten Mal sichtbar werden; ein Eintrag in der Vormoderation wartet auf die Freigabe. Das Ausblenden eines Eintrags ändert die Punkte nicht, das Löschen nimmt die Belohnung zurück.
> * „Gezählte Anmeldung“ bringt einmal pro Tag Punkte.
> * Punkte für einen Aufruf gibt nur der „Gezählte Aufruf“ eines Beitrags. Der Aufruf anderer Seiten der Website und das Abgeben von Bewertungen bringen keine Punkte. Gäste erhalten keine Punkte.

---

## 4. Journal

Der Reiter „Journal“ zeigt jede Vergabe, Rücknahme und Korrektur, die neuesten oben. Die Liste hat die Spalten „№“, „Datum“, „Benutzer“ mit seiner Nummer, „Typ“, „Quelle“, „Punkte“ und „Anmerkung“. In der Spalte „Quelle“ stehen, durch einen Schrägstrich getrennt, der Ort des Ereignisses und sein Schlüssel. Die Zeilen eines Zurücksetzens vom Reiter „Zurücksetzen“ des Bereichs „Benutzer“ tragen die Anmerkung `reset`.

Die Filter „Benutzer №“, „Typ“ und „Datum“ lassen sich kombinieren, jeder grenzt die Auswahl der anderen weiter ein. Die Wahl in der Liste „Typ“ gilt sofort. Die Zahl der Zeilen pro Seite wird über der Liste festgelegt. Das Journal zeigt höchstens die letzten 5000 Zeilen der Auswahl, ältere findet der Filter. Die Zeilen des Journals werden weder geändert noch gelöscht.
