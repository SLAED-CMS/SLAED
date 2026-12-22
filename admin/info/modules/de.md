# Module

Der Bereich **„Module“** ist die Anwendungsverwaltung Ihres CMS. Er steuert global alle eingebundenen System- und Benutzermodule (Bereiche der Website). Von hier aus legen Sie fest, welche Funktionen der Website arbeiten, wer Zugriff auf sie hat und wie sich das Layout um sie herum aufbaut (Seitenblöcke). Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

> [!TIP]
> **Automatischer Scan:** SLAED CMS ist ein offenes System mit modularer Architektur. Wenn Sie ein Modul eines Drittanbieters herunterladen oder ein eigenes schreiben, genügt es, seinen Ordner vollständig in das Verzeichnis `modules/` auf dem Server zu kopieren. Öffnen Sie dann diesen Bereich. Das System findet den Ordner selbst, trägt das Modul in das Modulregister ein und meldet das über der Liste. Neue Inhaltsmodule werden im **inaktiven** Zustand registriert — sie müssen von Hand eingeschaltet werden (siehe das Feld „Status“). Wird der Ordner eines Moduls vom Server gelöscht, meldet das System das Modul ebenso automatisch ab.

Was die Prüfung gefunden hat, melden die Benachrichtigungen über der Liste:

* **„Neue Module gefunden“** — die aufgeführten Module sind in das Register eingetragen. Ein Modul der Website wird ausgeschaltet eingetragen, ein Bereich des Admin-Panels eingeschaltet.
* **„Module gelöscht“** — die aufgeführten Module gibt es auf dem Server nicht, und ihre Einträge sind samt den Einstellungen aus dem Register entfernt.
* **„Doppelte Module gefunden“** — ein Bereich des Admin-Panels und ein Modulordner tragen denselben Namen. Benennen Sie eines von beiden um.
* **„Fehler beim Schreiben der Datei!“** — das Modulregister ließ sich nicht speichern, und das Gefundene wird beim nächsten Aufruf erneut angezeigt.
* **„Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“** — ein früheres Speichern der Einstellungen ist abgebrochen, das Register ist nicht geschrieben. Stellen Sie zuerst die Konfiguration im Bereich „Einstellungen“ wieder her.

---

## 1. Home (Liste der Module)

Auf dem Reiter „Home“ steht das Register aller vorhandenen Module.
Die Liste **„Typ“** in der oberen Leiste wählt, was angezeigt wird. **„Alle“** zeigt alle Module. **„Benutzer“** lässt nur die Inhaltsmodule der Website übrig, **„Administration“** nur die Bereiche des Admin-Panels. In der Liste stehen zuerst die Bereiche des Admin-Panels, danach die Module der Website, innerhalb jedes Teils nach dem Systemnamen geordnet.

### Spalten der Liste

* **№** — die laufende Nummer der Zeile.
* **Bezeichnung** — der lokalisierte Titel des Moduls (aus einer Sprachkonstante) mit dem Symbol seines Typs. Das Symbol „Person mit Zahnrad“ kennzeichnet einen Bereich des Admin-Panels, das Symbol „Personen“ ein Inhaltsmodul der Website. Das Symbol `(i)` vor der Bezeichnung steht bei einem Modul, das im Modulblock ausgeblendet ist. Sein Tooltip lautet „Im Modulblock unsichtbar“.
* **Modul** — der Systemname des Moduls (der Name seines Ordners).
* **Zugriff** — wer das Modul sieht: „Alle Besucher“, „Nur angemeldete Benutzer“ oder „Nur Administratoren“.
* **Gruppe** — die Gruppe, für die das Modul geöffnet ist, oder „Keine“.
* **Status** — ob das Modul eingeschaltet oder deaktiviert ist.
* **Optionen** — die Schaltfläche mit drei Punkten öffnet die Aktionen (siehe unten).

### Optionen (Aktionen)

In der Spalte **„Optionen“** öffnet bei jedem Modul die Schaltfläche mit drei Punkten die Aktionen. Die grundlegenden Aktionen:

* **Volle Bearbeitung** — öffnet das Formular für die flexible Einrichtung des gewählten Moduls (siehe Abschnitt 2 unten).
* **Aktivieren / Deaktivieren** — ein schneller globaler Schalter für den Status des Moduls direkt in der Liste. Das Symbol in der Spalte „Status“ ändert sich sofort, unten erscheint eine Benachrichtigung mit „Rückgängig“, und gespeichert wird nach 10 Sekunden. Das Symbol selbst ist nicht anklickbar.

Derselbe Schalter steht im Menü „…“ jedes Bereichs im Seitenmenü des Admin-Panels und auf den Karten der Startseite des Admin-Panels. Dort wirkt er sofort und ohne Rückfrage: Das Lämpchen erlischt, der Bereich wird blass, und unten erscheint eine Benachrichtigung mit „Rückgängig“. In das Modulregister geschrieben wird nach 10 Sekunden (oder beim Verlassen der Seite); bis dahin stellt „Rückgängig“ alles wieder her.

Ein ausgeschalteter Bereich des Admin-Panels verschwindet von der Startseite des Admin-Panels, aus dem Seitenmenü, aus dem schwebenden Menü und aus dem Schnellzugriff Strg+K. Unter seiner Adresse öffnet er sich für einen Administrator mit vollem Zugriff trotzdem, und wieder eingeschaltet wird er in dieser Liste. Der Bereich „Module“ lässt sich nicht ausschalten, deshalb hat er keinen Schalter. Die Felder „Wer kann es anschauen?“ und „Benutzergruppe“ braucht ein Bereich des Admin-Panels nicht, das sind Einstellungen der Module der Website.

Wichtig ist, zwei Ebenen zu unterscheiden. Das **Modulregister** selbst (welche Module installiert sind und ihre Einstellungen) speichert das System in seiner Einstellungsdatei `config/modules.php`, nicht in der Datenbank. Viele Inhaltsmodule (zum Beispiel „Neuigkeiten“, „Bestellformular“ oder „Forum“) speichern ihre Beiträge jedoch in **eigenen Tabellen** der Datenbank. Für die Verwaltung dieser Tabellen erscheinen im Menü „Optionen“ zusätzliche Aktionen:

* **Datenbanktabellen installieren** — legt die Tabellen des Moduls in der Datenbank an. Die Aktion gibt es nur, solange das Modul noch keine Tabellen hat.
* **Datenbanktabellen löschen** — löscht die Tabellen des Moduls unwiderruflich aus der Datenbank, mit allen darin gespeicherten Informationen. Die Aktion steht an der Stelle der Installation, wenn die Tabellen schon vorhanden sind.
* **Datenbanktabellen aktualisieren** — bringt die Tabellen auf den Stand der neuen Version des Moduls. Die Aktion gibt es bei einem Modul, das ein solches Update mitliefert.

Jede der drei Aktionen fragt zuerst nach einer Bestätigung. Nach der Ausführung steht über der Liste ein Bericht. Er nennt die Aktion und das Modul und gibt für jeden Schritt eine Zeile aus: „Tabelle: Name - OK“ oder „Tabelle: Name - Fehler“. Eine Tabelle kann in mehreren Zeilen stehen. „Fehler“ ohne Namen bedeutet, dass im Ordner des Moduls keine Installationsdatei liegt.

Solange die Tabellen eines solchen Moduls nicht installiert sind, öffnet sich sein Bereich im Admin-Panel nicht. Auf jeder seiner Seiten, auch in der Hilfe, steht der Hinweis „Die Tabellen dieses Moduls sind nicht installiert“ mit dem Namen der nötigen Aktion.

---

## 2. Formular zur Bearbeitung eines Moduls

Über das Menü **„Optionen“** → **„Volle Bearbeitung“** öffnet sich das Formular für die flexible Einrichtung jedes gewählten Moduls. Sie können die folgenden Parameter neu festlegen:

1. **Sprache** — die Sprachkonstante (zum Beispiel `_NEWS`), die auf der ganzen Website als lokalisierter Titel dieses Moduls dient (in Menüs, in der Navigation).
2. **Icon** — das Symbol des Moduls aus dem Satz Bootstrap Icons, das in den administrativen Systemblöcken und Menüs angezeigt wird. Das Icon wird mit der Schaltfläche **„Icon auswählen“** gewählt (ein modales Fenster mit Suche im ganzen Satz). Es wird als Klassenname gespeichert (zum Beispiel `newspaper` oder `puzzle`), nicht als hochgeladene Datei. Wird der Name nicht erkannt, gilt das Standardsymbol `puzzle`.
3. **Status** — ein globaler Schalter `Ja / Nein`. Die Adresse eines ausgeschalteten Moduls antwortet Besuchern mit dem Fehler 404. Ein Administrator mit vollem Zugriff und ein Administrator mit dem Recht für dieses Modul öffnen es auch im ausgeschalteten Zustand.
4. **Wer kann es anschauen?** — die globalen Zugriffsrechte für das Modul:
   * *Alle Besucher* — der Bereich ist ganz offen.
   * *Nur angemeldete Benutzer* — der Bereich ist für Gäste gesperrt (erfordert eine Anmeldung). Ein Gast sieht an seiner Stelle die Einladung, sich zu registrieren.
   * *Nur Administratoren* — der Bereich ist auf der Website ganz verborgen und für interne Zwecke gedacht. Öffnen können ihn ein Administrator mit vollem Zugriff und ein Administrator mit dem Recht für dieses Modul. Alle anderen sehen die Meldung „Es tut uns leid, aber dieser Bereich ist unseren Administratoren vorbehalten.“
5. **Benutzergruppe** — ist oben „Nur angemeldete Benutzer“ gewählt, lässt sich das Modul hier für nur eine Gruppe öffnen. Einer Spezialgruppe muss der Benutzer angehören. In eine Punktegruppe gelangt, wer mindestens ihre Punktzahl gesammelt hat. Allen anderen antwortet die Website „Dieses Modul ist nur für die Benutzergruppe verfügbar“ und nennt die Gruppe. „Keine“ öffnet das Modul für alle Benutzer. Bei einem anderen Wert des Feldes „Wer kann es anschauen?“ wird die Gruppe nicht gespeichert.
6. **Seitenblöcke** und **Mittlere Blöcke** — zwei getrennte Listen, die die Ausgabe der Blöcke auf allen Seiten dieses Moduls steuern. In der Liste der Seitenblöcke lässt sich „Links und rechts“, „Nur links“, „Nur rechts“ oder „Aus“ wählen. In der Liste der mittleren Blöcke lässt sich „Oben und unten“, „Nur oben“, „Nur unten“ oder „Aus“ wählen. So lässt sich der Arbeitsbereich verbreitern. Beim Modul **Forum** zum Beispiel ist es praktisch, die Seitenblöcke abzuschalten, damit sie seine Breite nicht einengen. Diese beiden Listen wirken auch auf der Seite des Moduls im Website-Baukasten, weil sie keine eigenen Spalten hat.
7. **Im Modulblock sichtbar?** — ein Schalter `Ja / Nein`, der dem Systemblock `blocks/modules.php` sagt, ob er einen direkten Link zu diesem Bereich in der Modulliste der Website ausgibt. Besuchern zeigt der Block ein ausgeschaltetes Modul und ein Modul mit „Nur Administratoren“ unabhängig vom Wert nicht. Einem Administrator mit dem Recht für das Modul zeigt der Block sie unter der Hauptliste, in den Gruppen „Inaktive Module“ und „Administration“. Dort stehen auch, in der Gruppe „Unsichtbare Module“, die Module mit dem Wert „Nein“.

Die Schaltfläche **„Speichern“** speichert das Formular und kehrt zur Liste mit demselben Filter „Typ“ zurück. Das Admin-Panel antwortet:

* „Die Änderungen wurden erfolgreich gespeichert.“ — die Einstellungen sind gespeichert.
* „Fehler beim Schreiben der Datei!“ — das Modulregister ließ sich nicht speichern, die Einstellungen des Moduls bleiben unverändert.
* „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ — ein früheres Speichern der Einstellungen ist abgebrochen, und nichts ist gespeichert.
* „Sicherheits-Token stimmt nicht überein!“ — das Formular ist veraltet. Laden Sie die Seite neu und wiederholen Sie den Vorgang.
