# Sitemap

Der Bereich **„Sitemap“** steuert die Einstellungen der automatischen Erzeugung der Datei `sitemap.xml`, die Suchmaschinen (Google, Yandex, Bing) hilft, den Inhalt Ihrer Website effizienter zu indexieren.

---

## 1. Ansicht und Aktualisierung (Reiter „Home“)

Oben stehen die Kacheln „Gesamtzahl der Dateien“, „Gesamtgröße der Dateien“ und „Links“. Darunter zeigt die Zeile „Adresse“ die Adresse der Sitemap für Suchmaschinen. Dann folgt eine Zeile für jede Datei der Sitemap mit Datum, Größe und Zahl der Links. Darunter steht eine Vorschau des Codes der Datei `sitemap.xml`.

Die Schaltfläche **„Aktualisieren“** erstellt die Sitemap sofort, ohne auf den Zeitplan zu warten. Bei Erfolg antwortet das Admin-Panel „Die Änderungen wurden erfolgreich gespeichert.“ Die Erstellung übernimmt der Scheduler-Job `sitemap`, deshalb wird die Sitemap in manchen Fällen nicht neu erstellt. Dann steht über der Seite eine Meldung des Jobs auf Englisch.

| Meldung | Was passiert ist |
|---|---|
| `Scheduler is disabled` | Der Scheduler ist ausgeschaltet |
| `An update is being installed` | Ein Update wird installiert |
| `Job is already running` | Der Job läuft bereits |
| `Sitemap has no modules selected, the existing map was left untouched` | In den Einstellungen ist kein Modul und kein Inhaltstyp markiert. Die vorhandene Sitemap bleibt, wie sie ist |
| `Sitemap storage directory is unavailable` | Der Ordner `storage/sitemap` für die Daten der Sitemap-Seite ließ sich nicht anlegen |
| `Sitemap generation failed` | Die Erstellung ist abgebrochen. Die Ursache steht im Protokoll der Website, begonnene Dateien sind gelöscht |

Nach Zeitplan erstellt derselbe Job die Sitemap. Bei jedem Start sieht er in die Einstellungen. Die Sitemap wird erstellt, wenn die automatische Erzeugung eingeschaltet und die Datei `sitemap.xml` älter als das eingestellte Intervall ist. Eine leere oder fehlende Datei gilt als veraltet.

Was die Erstellung tut:

* schreibt die Datei `sitemap.xml` in das Stammverzeichnis der Website
* trägt die Adresse der Sitemap in `robots.txt` ein
* bereitet die Daten der Seite „Sitemap“ vor, wenn sie in den Einstellungen eingeschaltet ist

---

## 2. Gestaltungsvorlage (Reiter „Vorlage“)

Die XSL-Vorlage sorgt für eine ansprechende Darstellung von `sitemap.xml` für Menschen, die die Datei direkt im Browser öffnen. Für Suchroboter spielt diese Vorlage keine Rolle. Sie können sie ändern oder in den Einstellungen ganz abschalten.

Den Reiter sieht und speichert nur ein Administrator mit vollem Zugriff. Der Browser führt die Vorlage unter der Adresse der Website aus, deshalb kommt ihre Bearbeitung einem Recht auf die ganze Website gleich. Einem Administrator, der nur das Recht für die Sitemap hat, wird der Reiter nicht angezeigt, und die direkte Adresse führt auf den Hauptreiter mit der Meldung „Zugriff verweigert“.

Die Datei `storage/sitemap/sitemap.xsl` wird mit einer Version geschrieben. Wurde sie geändert, während der Editor offen war, wird das Speichern abgelehnt, und Ihr Text bleibt im Formular. Das Admin-Panel antwortet „Die Datei wurde nach dem Öffnen geändert, daher wurde nichts geschrieben. Ein erneutes Speichern überschreibt die Änderung des anderen Autors.“ Eine leere Vorlage wird nicht gespeichert. Das Admin-Panel antwortet „Das Feld mit dem Text ist leer!“, und die Datei bleibt unverändert.

Die Vorlage wird bei der Erstellung der Sitemap eingebunden. Dafür muss die XSL-Einstellung eingeschaltet sein, und die Datei der Vorlage muss existieren. Klicken Sie nach einer Änderung der Einstellung auf dem Hauptreiter auf „Aktualisieren“.

---

## 3. Einstellungen

Das Formular besteht aus fünf Fenstern:

* **Inhalt** — die Module, die Inhaltstypen und welche Links in die Sitemap geschrieben werden.
* **Datei der Karte** — die automatische Erzeugung und ihr Intervall, die XSL-Vorlage, die Sitemap auf der Website und die Zahl der Seiten einer Kategorie darin.
* **Aktualisierungsrate**, **Priorität** und **Änderungsdatum** — je vier Felder: für die Startseite, die Module, die Kategorien und die Veröffentlichungen.

| Parameter | Beschreibung |
|---|---|
| **Module** | Markieren Sie die Module, deren Seiten in die Sitemap gehören. Das Forum liefert die Themen, die für Gäste offen sind. Die Umfragen liefern die Umfragen, die ihre Seite zeigt, und das Modul `account` die Profile der Benutzer. Die übrigen Module liefern nur die Adresse ihrer Seite |
| **Inhalte** | Markieren Sie die Inhaltstypen, die in die Sitemap gehören. Die Markierung wird in den Einstellungen des Typs selbst gespeichert. Ein ausgeschalteter Typ gelangt nicht in die Sitemap |
| **Einen Link auf die Hauptseite erzeugen?**, **Links auf die Module erzeugen?**, **Links auf die Kategorien erzeugen?**, **Links auf die Veröffentlichungen erzeugen?** | Welche Adressen in die Datei der Sitemap geschrieben werden. Zusammen mit den Modulen gelangen einzelne Seiten der Website in die Datei, deren Indexierung nicht verboten ist |
| **Aktualisierungsrate** | Ein Hinweis für Suchmaschinen, wie oft sich die Seite ändert (optionales Attribut). Wird getrennt für die Startseite, die Module, die Kategorien und die Veröffentlichungen festgelegt. Bei „Keine“ wird das Attribut nicht in die Datei geschrieben |
| **Priorität** | Die Wichtigkeit der Seiten für die Indexierung. Empfohlene Skala: Startseite → `1.0`, Bereiche → `0.9`, Kategorien → `0.8`, Veröffentlichungen → `0.7`. Bei `0` wird das Attribut nicht in die Datei geschrieben |
| **Zeitraum zwischen den Aktualisierungen der Datei der Karte in Stunden** | Wie oft das System die Datei automatisch neu erzeugt |
| **Automatische Generierung und Aktualisierung der Datei der Karte?** | „Ja“ erlaubt dem Scheduler-Job, die Sitemap nach Zeitplan neu zu erstellen. Bei „Nein“ erstellt nur die Schaltfläche „Aktualisieren“ die Sitemap |
| **Datum der letzten Änderung angeben** für die Startseite, die Module, die Kategorien oder die Veröffentlichungen | Ob das Attribut `lastmod` an die URL angehängt wird (optional). Bei der Startseite, den Modulen und den Kategorien ist das der Tag der Erstellung der Sitemap. Bei einem Beitrag ist es der Tag seiner letzten Bearbeitung, bei einem Forenthema und einer Umfrage der Tag der Veröffentlichung, bei einem Benutzerprofil der Tag des letzten Besuchs |
| **XSL-Designvorlage für die Datei der Karte verwenden?** | Ob die Gestaltungsvorlage vom Reiter „Vorlage“ eingebunden wird |
| **Herkömmliche Struktur der Karte für die Anzeige auf der Website generieren?** | Die Daten der Seite „Sitemap“ erstellen. Dazu gehören die Bereiche der Website, ihre Kategorien und die neuesten Seiten jeder Kategorie. Die Seite zeigt das Modul `sitemap`, schalten Sie es im Bereich „Module“ ein. Bei „Nein“ werden die Daten der Seite nicht aktualisiert, und sie zeigt, was bei der letzten Erstellung mit „Ja“ gesammelt wurde |
| **Seiten einer Kategorie in der Karte auf der Website** | Wie viele der neuesten Seiten jede Kategorie zeigt. Die übrigen lädt der Link „Mehr“ direkt auf der Seite der Sitemap nach, 50 Zeilen pro Klick. Standardmäßig 5 |

Die Markierung eines Inhaltstyps wird in die Einstellungen des Typs selbst geschrieben. Wurde dieser Typ während der Bearbeitung in einem anderen Fenster geändert, wird seine Markierung nicht geschrieben, und das Admin-Panel nennt den Typ. Die übrigen Einstellungen sind zu diesem Zeitpunkt schon gespeichert. Laden Sie die Seite neu und setzen Sie die Markierung des Typs erneut.

---

## 4. Die Seite „Sitemap“ auf der Website

Die Seite zeigt die Bereiche der Website als Fenster. Im Fenster eines Bereichs stehen seine Kategorien. Eine Kategorie klappt mit einem Klick auf und zeigt ihre neuesten Seiten, die übrigen lädt der Link „Mehr“ nach. Seiten ohne Kategorie stehen direkt im Fenster.

Im Kopf der Seite stehen die Zahl der Bereiche, Kategorien und Seiten und die Zeit der letzten Erstellung. Die Schaltfläche „Ausklappen“ klappt alle Kategorien auf einmal auf, „Einklappen“ schließt sie. Das Feld „Suche“ lässt auf der Seite die Bereiche, Kategorien und Seiten stehen, deren Name den eingegebenen Text enthält. Solange die Daten der Seite nicht erstellt sind, steht anstelle der Fenster eine Leeranzeige.

---

## 5. Einrichtung von robots.txt

Die Erstellung der Sitemap trägt in `public/robots.txt` selbst eine Zeile mit der Adresse der Sitemap ein:

```
Sitemap: https://ihre-website/sitemap.xml
```

Steht in `robots.txt` bereits eine Zeile `Sitemap:` für die Datei `sitemap.xml`, ersetzt die Erstellung sie durch die aktuelle Adresse. Andernfalls wird die Zeile ans Ende der Datei angehängt.

Bearbeiten lässt sich `robots.txt` im Bereich **„Datei-Manager“** → Reiter **„System“**, Link `public/robots.txt`.

---

## 6. Was in die Sitemap gelangt

> [!IMPORTANT]
> Die Sitemap erhält Links **nur für Module, die aktiv und für alle Besucher sichtbar sind**. Prüfen Sie die Sichtbarkeit der Module im Bereich „Module“. Kategorien, die für Gäste gesperrt sind, gelangen nicht in die Sitemap.

Auf einer mehrsprachigen Website gelangen die Kategorien der Hauptsprache der Website und die Kategorien ohne Sprache in die Sitemap. Beiträge in Kategorien anderer Sprachen gelangen nicht in die Sitemap.

> [!NOTE]
> **Technische Grenzen des Formats.** Eine Datei der Sitemap fasst 50 000 Adressen. Gibt es mehr Adressen, teilt die Erstellung die Sitemap in die Dateien `sitemap-1.xml`, `sitemap-2.xml` und so weiter auf, und `sitemap.xml` wird zu ihrem Inhaltsverzeichnis. Ein Teil ab 10 MB Größe wird zu `.gz` komprimiert, wenn der Server das kann.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minuszeichen oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es nennt das Feld und seine Grenzen, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert. Das ist 1 Stunde im Feld „Zeitraum zwischen den Aktualisierungen der Datei der Karte in Stunden“ und 5 im Feld „Seiten einer Kategorie in der Karte auf der Website“.

| Feld | Von | Bis |
| --- | --- | --- |
| Zeitraum zwischen den Aktualisierungen der Datei der Karte in Stunden | 1 | 8760 |
| Seiten einer Kategorie in der Karte auf der Website | 1 | 1000 |
