# Datei-Manager

Der Bereich **„Datei-Manager“** ist die einheitliche Dateischicht der Website. Von hier aus verwalten Sie die Dateien der Module, lesen und bearbeiten Systemdateien und Dateien der Themes und legen die Upload-Regeln und die Vorlagen fest, mit denen Anhänge in Beiträgen ausgegeben werden.

Die Arbeit ist auf fünf inhaltliche Reiter verteilt (der sechste — „Hilfe“ — öffnet diesen Text). Dateiaktionen wirken sofort, die Einstellungen der Reiter „Vorlagen“ und „Einstellungen“ speichert die Schaltfläche „Speichern“ unten auf dem jeweiligen Reiter.

Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

---

## 1. Home — Dateikatalog

Ein vollwertiger Datei-Manager über dem Verzeichnisbaum der Uploads. Links der Verzeichnisbaum, in der Mitte die Liste, rechts die Eigenschaften des gewählten Objekts. Die Spalte der Eigenschaften ist standardmäßig eingeklappt, und die Liste nimmt ihren Platz ein. Die Schaltfläche „Eigenschaften“ in der Werkzeugleiste klappt sie auf und zu, der Browser merkt sich die Wahl. Genauso ist das Editorfenster aufgebaut.

Der Reiter öffnet sich im **standardmäßig geöffneten Verzeichnis** aus „Einstellungen“; das Stammverzeichnis der Uploads ist die erste Zeile des Baums und das erste Glied der Breadcrumbs. Die Auswahlliste **„Verzeichnis“** im Kopf führt den Browser zum gewünschten Modul. Danach bewegen Sie sich über den Baum, über die Breadcrumbs in der Leiste oder mit den Schaltflächen „Zurück“, „Eine Ebene nach oben“ und „Aktualisieren“.

Im Ordner eines Moduls mit gesetztem Kontingent steht über den Spalten ein Balken: wie viel in diesem Ordner vom **Kontingent des Verzeichnisses** belegt ist. Die Summe ist dieselbe, nach der der Upload geprüft wird, deshalb zählen Unterordner wie `thumb` nicht dazu.

### Werkzeugleiste

```text
← ↑ ⟳ │ neues Verzeichnis · Datei hochladen │ Breadcrumbs … Filter · Liste ▤ ▦ · Eigenschaften ◨ · i
```

Der Filter grenzt das **aktuelle** Verzeichnis nach dem Namen ein und sucht auf allen seinen Seiten. Eine Suche über den ganzen Speicher gibt es nicht. Der Schalter rechts wechselt die Ansicht: Zeilen oder Kacheln. Die Schaltfläche **„Eigenschaften“** in der rechten Ecke klappt die Spalte der Eigenschaften auf und zu.

Die Schaltfläche **„Neues Verzeichnis“** legt einen Ordner im geöffneten Verzeichnis an. Eine Schaltfläche „Neue Datei“ gibt es auf diesem Reiter nicht, eine Datei kommt hierher nur durch Hochladen.

Die Spalte der Eigenschaften zeigt Bezeichnung, Typ, Größe, Auflösung eines Bildes, Datum, Adresse, den vollständigen Pfad auf dem Server und die Zugriffsrechte. Die Zeile **„Verfügbar“** unter der Liste zählt die Aktionen des Reiters auf. Die verfügbaren sind farbig markiert, die übrigen grau.

### Was man mit einem Objekt tun kann

Die Aktionen liegen im Fächer unter dem Objekt — die runde Schaltfläche „⋯“ in der Zeile oder auf der Kachel:

* „Vorschau“ öffnet das Bild in einer Galerie mit Pfeilen;
* „Herunterladen“ liefert die Datei aus;
* „Umbenennen“, „Kopieren“ und „Verschieben“ öffnen eine Zeile mit einem Feld, die Aktion startet die Schaltfläche „Aktion ausführen“;
* „Als ZIP packen“ legt daneben ein Archiv mit dem Dateinamen und dem Zusatz `.zip` ab;
* „Löschen“ fragt nach einer Bestätigung.

Beim Umbenennen steht im Feld der Name des Objekts. Beim Kopieren und Verschieben steht im Feld der Pfad des Objekts ab dem Stamm des Reiters, darin ändert man den Namen oder das Verzeichnis. Ein Verzeichnis hat im Fächer nur „Umbenennen“, „Verschieben“ und „Löschen“. Kopiert, gepackt und heruntergeladen werden nur Dateien. Gelöscht wird nur ein leeres Verzeichnis.

Markieren Sie mehrere Dateien mit den Kontrollkästchen — unten erscheint eine Leiste mit der Zahl der markierten und den Aktionen:

* „Als ZIP packen“ packt jede Datei in ein eigenes Archiv;
* „In ein Archiv packen“ fragt nach dem Namen des Archivs, standardmäßig `archive.zip`, und legt es im geöffneten Verzeichnis ab;
* „Verschieben“ fragt nach dem Zielverzeichnis, ein leeres Feld bedeutet den Stamm des Reiters;
* „Löschen“ fragt „Markierte Objekte löschen?“;
* „Markierungen aufheben“ entfernt alle Markierungen.

Ein Verzeichnis lässt sich nicht markieren. Die Markierungen gelten für Zeilen und Kacheln gemeinsam und werden beim Wechsel des Verzeichnisses zurückgesetzt. Am Ende der Meldung über eine Aktion mit den markierten Objekten steht ein Zähler mit Schrägstrich. Die erste Zahl zeigt die verarbeiteten Objekte, die zweite alle markierten. Bei der Aktion „In ein Archiv packen“ ist der Zähler immer `1/1`, weil es nur ein Archiv gibt. Ist ein Teil der Objekte nicht durchgegangen, nennt die Meldung den Grund der ersten Ablehnung.

Der neue Name einer Datei, eines Verzeichnisses oder eines Archivs ist ein einfacher Name bis 100 Zeichen: ohne `/ \ : * ? " < > |`, ohne Punkt oder Leerzeichen am Ende. Ein anderer Name wird mit einer Meldung abgelehnt, die mit den Worten „Kein gültiger Name“ beginnt und diese Regeln wiederholt. Ein Pfad, der aus dem Stamm des Reiters hinausführt, wird mit „Zugriff verweigert“ abgelehnt.

Eine Datei in den Upload-Verzeichnissen verlässt die Regel ihres Ordners nicht. Der neue Name beim Umbenennen, Kopieren und Verschieben behält die Dateiendung oder nimmt eine Endung aus der Liste **Zulässige Dateiformate** des Ordners, in den die Datei gelangt. Die Datei `photo.png` kann `logo.png` oder `logo.webp` heißen, der Name `logo.php` wird dagegen mit „Unzulässiges Dateiformat!“ abgelehnt, und die Datei behält ihren bisherigen Namen. In einem Ordner ohne eigene Upload-Regel lässt sich die Endung nicht ändern. Verzeichnisse betrifft diese Regel nicht, auf dem Reiter „System“ gilt sie nicht.

Die übrigen Ablehnungen der Dateiaktionen:

| Meldung | Ursache |
|---|---|
| „Ein Objekt mit diesem Namen gibt es in diesem Verzeichnis bereits.“ | Der Name ist vergeben, das vorhandene Objekt wird nicht überschrieben |
| „Gelöscht wird nur ein leeres Verzeichnis: Dieses enthält noch Objekte.“ | Im Verzeichnis sind noch Dateien oder Ordner |
| „Das Ziel liegt innerhalb des Objekts selbst.“ | Ein Verzeichnis wird in sich selbst verschoben |
| „Fehler beim Schreiben der Datei!“ | Der Server hat die Aktion nicht ausgeführt, zum Beispiel fehlen Schreibrechte, das Objekt ist schon verschwunden oder PHP fehlt die Erweiterung `zip` für das Archiv |
| „Sicherheits-Token stimmt nicht überein!“ | Das Sicherheits-Token des Formulars stimmt nicht überein. Laden Sie die Seite neu und wiederholen Sie die Aktion |

> [!IMPORTANT]
> Umbenennen und Verschieben **aktualisieren die Links in veröffentlichten Beiträgen nicht**. Die alte Adresse öffnet sich nicht mehr, und der Text, in dem sie steht, bleibt unverändert. Die Oberfläche verbietet diese Aktionen nicht — sie warnt vor der Folge.

### Wie viele Objekte angezeigt werden

Ein Verzeichnis öffnet sich seitenweise. Auf einer Seite stehen so viele Zeilen wie in jeder Liste des Admin-Panels. Diese Zahl legt die allgemeine Einstellung der Website „Zeilen pro Seite des Panels als Standard, bis in der Liste eine eigene Zahl gewählt ist“ fest. Sie wird durch Ihre Wahl der Zeilenzahl im Seitenwechsler einer beliebigen Liste ersetzt. Unter der Liste steht ein Seitenwechsler mit der Zeile „1 von 50 · Angezeigt 1–50 · Gesamt 2457“. Ein Verzeichnis, das auf eine Seite passt, wird ohne ihn angezeigt.

Der Filter nach dem Namen, der Filter „Unbenutzt“ und die Sortierung lesen das ganze Verzeichnis, nicht die geöffnete Seite. Ein Klick auf den Spaltenkopf „Bezeichnung“, „Typ“, „Größe“ oder „Datum“ sortiert das ganze Verzeichnis, ein weiterer Klick kehrt die Reihenfolge um. Größe und Datum gehen zuerst vom größeren zum kleineren Wert. Ordner stehen immer zuerst. Die Kacheln zeigen dieselben Objekte in derselben Reihenfolge. Die Zeile „Gesamt“ unten zählt alle gefundenen Objekte und ihre Gesamtgröße.

Neben der Zeile „Gesamt“ steht der Chip **„Unbenutzt“** mit der Zahl solcher Dateien im geöffneten Verzeichnis. Ein Klick lässt nur sie in der Liste, ein weiterer bringt die ganze Liste zurück. Als unbenutzt gilt eine Datei, auf die weder ein Text noch ein Kommentar, eine Ressource oder ein Avatar verweist. Eine Datei, die in den letzten 24 Stunden hochgeladen wurde, zählt nicht mit, weil ihr Text vielleicht noch nicht gespeichert ist. Den Chip gibt es in den Verzeichnissen der Inhaltstypen, des Forums, der privaten Nachrichten, der Umfragen, des Profils und der Avatare. In den übrigen Verzeichnissen werden keine Verweise gesammelt, und dort gibt es keinen Chip.

Ein leeres Verzeichnis zeigt „Der Katalog ist noch leer“. Passt kein Objekt zum Filter, erscheint „In diesem Verzeichnis passt keine Datei zum Filter.“, und es wird angeboten, zur vollständigen Liste zurückzukehren. Hat der Server nicht geantwortet, steht statt der Liste „Die Liste kam nicht an“ mit der Schaltfläche „Erneut versuchen“.

Nach einer Aktion mit einem Objekt kehrt die Ansicht auf dieselbe Seite mit demselben Filter und derselben Reihenfolge zurück. Das Kontrollkästchen im Tabellenkopf markiert die Objekte der geöffneten Seite.

Die Liste scrollt mit der Seite, während Baum, Eigenschaften, Spaltenköpfe und die Leiste der Markierungen im Fenster stehen bleiben. Auf dem Smartphone scrollt die Tabelle innerhalb der Spalte seitwärts, und die Spaltenköpfe scrollen dort mit der Liste mit.

Jeder Eintrag der Liste bleibt einzeilig: Ein langer Name wird mit Auslassungspunkten gekürzt, die übrigen Spalten nehmen die Breite ihres Inhalts an. Das Änderungsdatum ist auf die Minute genau angegeben; die genaue Zeit mit Sekunden steht im Tooltip über dem Datum und in den Eigenschaften des Objekts. Die Einstellungen, die Dateien zählen, haben mit dieser Ansicht nichts zu tun — sie gehören zum Editorfenster.

In einem großen Verzeichnis finden Sie die gesuchte Datei schneller mit dem Filter.

### Dateien hochladen

Hochladen lässt sich auf zwei Wegen: Dateien auf Ihrem Computer wählen (auch per Ziehen auf den Browser) oder einen direkten Link angeben — das System lädt die Datei dann selbst herunter.

1. Öffnen Sie das Verzeichnis eines Moduls oder eines Inhaltstyps und klicken Sie in der Werkzeugleiste auf die Schaltfläche „Datei hochladen“.
2. Klicken Sie auf das Feld „Dateien hierher ziehen oder klicken“ und wählen Sie die Dateien. Die Adresse einer Datei im Internet tragen Sie in das Feld „Datei über einen Link hochladen“ ein.
3. Klicken Sie auf „Aktion ausführen“. Wenn die Warteschlange abgearbeitet ist, aktualisiert sich die Liste von selbst.

* **Dateien und Link zusammen** — Sie können gleichzeitig Dateien wählen und eine Adresse in das Feld „Datei über einen Link hochladen“ eintragen. Die Warteschlange sendet zuerst die Dateien, dann den Link, jedes Objekt in einer eigenen Zeile.
* **Regeln für den Link** — zugelassen sind nur die Schemata `http` und `https` und nur öffentlich routbare Adressen. Lokale, private und reservierte Adressen werden abgelehnt, auch nach einer Weiterleitung. Eine Adresse mit Login und Passwort, mit einem Nicht-Standard-Port oder mit einem Teil nach `#` wird ebenfalls abgelehnt. Erlaubt sind höchstens drei Weiterleitungen. Für den Verbindungsaufbau gibt es 5 Sekunden, für den ganzen Upload 30. Die Datenmenge begrenzt die Einstellung der Dateigröße.
* **IPv6-Adressen** — die Regeln für sie und die Analyse einer Ablehnung des Links stehen am Ende der Seite, im Abschnitt für den Serveradministrator.

Die Dateien gehen als Warteschlange an den Server, eine nach der anderen, mit Fortschrittsbalken. Die Ablehnung einer Datei hält die übrigen nicht auf und nennt den Grund mit den Worten des Servers. Die Schaltfläche „Hochladen abbrechen“ im Kopf der Warteschlange bricht die laufende Übertragung ab und nimmt die übrigen Dateien heraus.

Eine über einen Link heruntergeladene Datei wird genauso geprüft wie eine auf dem Computer gewählte. Die Website lädt sie mit dem User-Agent `SLAED/<version> (Upload)` herunter. Die Endung stammt aus der Adresse, an der die Kette der Weiterleitungen endete. Der Inhalt wird nach den Regeln von Abschnitt 7 analysiert. Erst nach Erfolg erhält die Datei einen Namen und erscheint im Katalog. Jede Ablehnung entfernt den Teil-Upload und lässt nichts im Verzeichnis zurück.

Eine angenommene Datei wird unter einem neuen Namen gespeichert, der Name von Ihrem Computer bleibt nicht erhalten. Der neue Name besteht aus dem Namen des Moduls oder des Inhaltstyps, einem Bindestrich und zehn zufälligen Zeichen. Die Endung ändert sich nicht.

Was der Server bei einer Ablehnung des Uploads antwortet:

| Meldung | Ursache |
|---|---|
| „Die hochgeladene Datei ist zu groß!“ | Die Datei ist größer als „Größe einer Datei“ oder als die Upload-Grenze in den PHP-Einstellungen |
| „Fehler beim Laden der Quelldatei!“ | Die Datei hat den Server nicht erreicht, oder der Link wurde abgelehnt oder hat nicht geantwortet |
| „Fehler beim Schreiben der Datei!“ | Das Verzeichnis ist nicht beschreibbar oder hat keine eigene Upload-Regel |
| „Eine Datei mit diesem Namen existiert bereits auf dem Server!“ | Es wurde kein freier Name gefunden. Wiederholen Sie den Upload |

Die Meldungen zum Format, zu den Fähigkeiten des Servers und zur Größe des Bildes behandelt Abschnitt 7.

### Welche Regel gilt

Die Regeln kommen aus dem Eintrag des Reiters „Einstellungen“, zu dem das geöffnete Verzeichnis gehört. Bei einem Modul ist das der erste Ordner des Pfads: In `uploads/all` gilt der Eintrag „Alle“, in `uploads/forum` der Eintrag „Forum“. Bei einem Inhaltstyp ist es der Ordner innerhalb von `uploads/node`: In `uploads/node/files` gilt der Eintrag des Typs „Dateien“. Deshalb kann dieselbe Datei in einem Verzeichnis angenommen und in einem anderen abgelehnt werden. `uploads` und `uploads/node` selbst haben keinen Eintrag, und in sie kann nichts hochgeladen werden.

Von der Regel wirken hier die Liste der zulässigen Formate, die Größengrenze einer Datei und die Grenzen, auf die ein Bild verkleinert wird. „Dateien pro Übertragung“ begrenzt der Katalog nicht: Die Warteschlange sendet die Dateien einzeln, deshalb können Sie beliebig viele wählen. **Das Kontingent des Verzeichnisses gilt hier nicht:** Es begrenzt, was Besucher angesammelt haben, und nicht die Administration.

Die Upload-Leiste nennt die Formate und die Größengrenze genau dieses Verzeichnisses. Hat das Verzeichnis keinen eigenen Eintrag in den Einstellungen, erscheint die Upload-Leiste gar nicht — es gibt keinen Ort, an dem Dateien angenommen werden könnten.

---

## 2. System

Dieselbe Oberfläche, aber der Stamm ist der Ordner der Website, nicht der Uploads. In der Werkzeugleiste stehen hier „Neue Datei“ und „Neues Verzeichnis“, Hochladen gibt es nicht. Eine neue Datei wird leer angelegt. Im Fächer einer Textdatei gibt es die Aktion „Bearbeiten“.

### Direktzugriff

Über dem Baum stehen direkte Links auf drei Dateien, derentwegen man am häufigsten hierher kommt: `public/robots.txt`, `public/.htaccess` und `config/header.php`. Ein Link öffnet die Datei im Editor. Eine Datei, die es auf dem Datenträger nicht gibt, fehlt in der Zeile: Sie wird mit der Schaltfläche „Neue Datei“ im passenden Ordner angelegt.

### Lesen und Bearbeiten

Eine Textdatei öffnet sich im Code-Editor direkt an der Stelle der Liste; der Baum bleibt links. Geöffnet werden Dateien **bis 2 MB** mit bekanntem Typ. Das sind `php`, `html`, `htm`, `tpl`, `css`, `js`, `json`, `sql`, `xml`, `xsl`, `txt`, `md`, `ini`, `log` und außerdem `.htaccess`. Alles andere lässt sich herunterladen, aber nicht bearbeiten.

Eine Datei mit binärem Inhalt öffnet der Editor nicht und antwortet „Diese Datei lässt sich nicht im Quelltexteditor öffnen.“ Ein Text über 2 MB wird nicht gespeichert. Der Editor antwortet „Der Text ist länger, als dieses Feld aufnehmen kann — höchstens 2 MB.“, und das Eingegebene bleibt im Fenster. Wer den Editor mit einer nicht gespeicherten Änderung verlässt, wird gefragt „Die Änderung wurde nicht gespeichert. Den Editor verlassen und sie verlieren?“

> [!IMPORTANT]
> Beim Öffnen erhält die Datei eine **Version** — einen Fingerabdruck ihres Inhalts. Ihre ersten sechs Zeichen stehen unten im Editor. Beim Speichern geht die Version an den Server zurück und wird unter einer Sperre abgeglichen. Hat inzwischen jemand anderes die Datei geändert, wird das Speichern abgelehnt, und die Meldung lautet „Die Datei wurde nach dem Öffnen geändert, daher wurde nichts geschrieben. Ein erneutes Speichern überschreibt die Änderung des anderen Autors.“ Ihr Text bleibt im Editor. Damit die fremde Änderung nicht verloren geht, öffnen Sie die Datei erneut und tragen Sie Ihre Änderungen darin ein.

Das Bearbeiten von Dateien an der Oberfläche vorbei — per FTP oder mit einem Editor auf dem Datenträger — wird während der Arbeit mit ihr nicht unterstützt: Ein externes Programm setzt keine Sperre.

Die Dateien der Blöcke (Bereich „Blöcke und Banner“) und das XSL der Sitemap (Bereich „Sitemap“) werden auf ihren eigenen Seiten bearbeitet. Geschrieben werden sie genauso, mit Version und unter derselben Sperre.

### Kopfbereich der Website: `config/header.php`

Die Datei wird im Abschnitt `<head>` jeder Seite der Website eingebunden, das Admin-Panel betrifft sie nicht. Sie öffnet sich vollständig, samt der ersten Zeile `<?php` und dem Schutz `if (!defined('FUNC_FILE')) die('Illegal file access');`: Diese müssen erhalten bleiben. In der Regel fügt man hier Zähler der Webanalyse und zusätzliche META-Tags ein, zum Beispiel:

```php
echo '<meta name="yandex-verification" content="0123456789">';
```

> [!WARNING]
> Die Datei wird auf jeder Seite der Website ausgeführt. Ein Syntaxfehler darin führt zum Fehler `HTTP 500` auf der ganzen Website, deshalb bearbeiten sie nur Personen, die PHP kennen. Das Speichern verlangt eine Bestätigung.

### Regeln für Robots: `public/robots.txt`

Hier stehen die Anweisungen für Suchmaschinen-Robots. Man kann interne Bereiche von der Indexierung ausschließen (`Disallow`), Seiten erlauben (`Allow`) und den Parameter `Crawl-delay` steuern. Die Schaltfläche **„Standard“** unten im Fenster setzt die Standardregeln in den Editor ein; die Datei ändert sich erst nach dem Speichern. Die Zeile `Sitemap:` mit der vollständigen Adresse der Sitemap schreibt der Job „Sitemap“ des Schedulers nach jeder Sitemap. Er ersetzt die Zeile, die `sitemap.xml` nennt, oder fügt sie hinzu. Die übrigen Zeilen lässt er so, wie Sie sie bearbeitet haben.

### Serverregeln: `public/.htaccess`

Die zentrale Konfigurationsdatei der Server Apache und OpenLiteSpeed im Document Root der Website. Hier stellt man Komprimierung, Browser-Caching und Sicherheit ein; dafür muss der Server `.htaccess` lesen, und das Modul `mod_rewrite` muss eingeschaltet sein. Die Regel, die jede Adresse, die keine Datei und kein Ordner ist, an `index.php` übergibt, darf nicht gelöscht werden: Auf ihr beruhen die lesbaren Seitenadressen (`/files/moduli`, `/forum/modul-poiska`).

Beispielregeln für Apache und Nginx stehen am Ende der Seite, im Abschnitt für den Serveradministrator.

### Was gesperrt ist

Einen Pfad in der Liste auszublenden ist nicht dasselbe, wie ihn zu sperren. Diese Pfade **verweigern jede Operation**, auch eine direkte Anfrage nach dem Namen:

| Pfad | Zustand |
|---|---|
| `.git/` | vollständig gesperrt |
| `.env`, `.env.*` | vollständig gesperrt |
| `storage/sessions/` | vollständig gesperrt |
| `*.part`, `*.lock` | überall gesperrt, auch in den Uploads |
| `storage/logs/*.log` | lassen sich lesen, herunterladen und löschen, aber nicht bearbeiten |

### Kritische Dateien

Die `.htaccess` des Projekts, die `.htaccess` und alle PHP-Dateien direkt im Document Root sowie alles innerhalb von `config/` und `core/` sind voll zugänglich, eine Sperre gibt es nicht. Der Document Root ist `public/`, beim Hoster kann er anders heißen. Die PHP-Dateien darin sind Einstiegspunkte, auch das umbenannte Admin-Panel. In den Eigenschaften einer solchen Datei steht die Warnung „Die Datei ist am Betrieb der Website beteiligt: Ein Fehler darin legt die Website still.“ Das Speichern einer Änderung und das Löschen über den Fächer fragen nach einer Bestätigung und warnen, dass die Website stillstehen kann. Umbenennen und Verschieben fragen nicht gesondert nach, prüfen Sie den Namen deshalb vor dem Klick auf „Aktion ausführen“. Jede Operation wird ins Journal geschrieben.

### Herunterladen

Eine Systemdatei wird über einen eigenen Weg heruntergeladen, nicht über einen direkten Link: Über einen Link würde `index.php` **ausgeführt** und nicht ausgeliefert. Die Datei kommt immer als Anhang mit einem generischen Typ — HTML, SVG und JS lassen sich aus dem Admin-Panel heraus nicht im Browser öffnen.

### Journal

Jede ändernde Aktion geht als POST-Anfrage mit Token und schreibt einen Eintrag in `storage/logs/file.log`: wer, was, mit welchem Pfad und mit welchem Ergebnis. Der Inhalt der Dateien gelangt nicht ins Journal.

---

## 3. Theme

Dieselbe Oberfläche über dem Ordner eines Themes, `public/templates/<theme>`. Welches Theme geöffnet wird, wählt die Liste **„Theme“** im Kopf; ohne Wahl öffnet sich das Theme der Website. Das Theme der Website legt man im Bereich „Einstellungen“ fest, auf dem Reiter „Allgemein“, im Feld „Theme“. Die Teile des Themes bearbeitet der „Website-Baukasten“, hier werden nur seine Dateien bearbeitet.

Der Reiter kann nur anzeigen, herunterladen und bearbeiten: Eine Datei des Themes lässt sich nicht anlegen, umbenennen, kopieren, verschieben, packen oder löschen, und eine direkte Anfrage an der Oberfläche vorbei wird abgelehnt. Die Bearbeitung läuft wie bei Systemdateien: Code-Editor, Version der Datei und Ablehnung bei einer fremden Änderung.

### Woraus ein Theme besteht

* **layouts/** — allgemeine Seitenlayouts.
* **pages/** — Hüllen ganzer Seiten, zum Beispiel der Startseite und der Seite eines Moduls.
* **partials/** — große Teile, zum Beispiel das Markup der Module, Kopfbereich, Menü und Fußbereich.
* **fragments/** — kleine Elemente: Schaltflächen, Felder, Symbole.
* **assets/** — Stile (`assets/css/`), Skripte (`assets/js/`), Bibliotheken (`assets/vendor/`).
* **theme.json** — das Manifest des Themes: die Version des Vertrags, den das Theme erfüllt, und die Version des Themes selbst.
* **sections/** — Abschnitte für den „Website-Baukasten“: die Beschreibung `<typ>.json` und die Vorlage `<typ>.html`.
* **places.json** — die Teile des Themes um den Inhalt, die Menüs und die Blockzonen.
* **presets.json** — fertige Seiten des Baukastens.

### Wann ein Theme angenommen wird

Ein Theme lässt sich der Website nur zuweisen oder im Profil wählen, wenn das System es angenommen hat. Dafür muss der Ordner des Themes Folgendes enthalten:

* das Manifest `theme.json` mit zwei nicht leeren Zeichenketten: `api` — die Version des Vertrags, den das Theme erfüllt, und `version` — die Version des Themes selbst;
* die Stile `assets/css/base.css` und `assets/css/theme.css`;
* die Icons: `assets/vendor/bootstrap-icons/css/bootstrap-icons.min.css` und `assets/vendor/bootstrap-icons/css/fonts/bootstrap-icons.woff2`;
* die Systemavatare `user.svg`, `guest.svg` und `deleted.svg` in `images/avatars/system/` und das Verzeichnis `images/avatars/presets/`;
* die Dateien, die jeder installierte Editor anmeldet: sein Aussehen `assets/editors/<editor>/skin.css` und seine Vorlagen in `partials/`.

```json
{
    "api": "8.0",
    "version": "1.0.0"
}
```

Der Wert `api` muss in der Liste der Vertragsversionen stehen, die das installierte Release des Systems annimmt; derzeit ist das `8.0`. Der Name des Themes ist der Name seines Ordners, im Manifest steht er nicht.

Fehlt etwas, steht über den Dateien des gewählten Themes eine gelbe Warnung. Die Gründe stehen in der Reihenfolge, in der man sie behebt: das Manifest, seine Felder, die Vertragsversion, dann jede fehlende Datei und jedes fehlende Verzeichnis mit Namen. Eine fehlende Datei legt man auf dem Reiter „System“ im Ordner `public/templates/<theme>` an: Der Reiter „Theme“ legt keine Dateien an.

* Ein Theme mit Warnung erscheint nicht in den Auswahllisten für das Theme im Bereich „Einstellungen“, im Profil und in der Karte des Benutzers.
* Ein Benutzer, der ein solches Theme früher gewählt hat, sieht das Theme der Website.
* Ein Theme der Website, das das System nicht mehr annimmt, wird weiter angezeigt, und ins Journal der Website wird die Zeile `Active theme incomplete` mit denselben Gründen im Feld `faults` geschrieben.

### Wie eine Vorlage aufgebaut ist

| Schreibweise | Was sie bewirkt |
|---|---|
| `{{ var }}` | gibt einen Wert aus und maskiert ihn |
| `{{{ var }}}` | gibt einen Wert ohne Maskierung aus, nur für fertiges Markup des Systems |
| `{{ _CONST }}` | gibt eine Sprachkonstante aus |
| `{{ root }}` | der Stamm der Website; mit ihm beginnt jede Adresse in der Vorlage |
| `{% if flag %}`, `{% elseif flag %}`, `{% else %}`, `{% endif %}` | eine Bedingung nach dem Vorhandensein eines Werts; es gibt `and`, `or` und `not`, Vergleiche gibt es nicht |
| `{% for item in items %}`, `{% endfor %}` | eine Schleife |
| `{% include 'fragments/foo.html' %}` | das Einfügen einer anderen Vorlage |
| `{# Notiz #}` | eine Notiz, sie gelangt nicht in die Seite |

Eine Vorlage wird zu PHP kompiliert und in `storage/cache/templates/<theme>/` gespeichert. Nach dem Speichern der Datei wird sie von selbst neu erstellt, den Cache muss man nicht leeren.

> [!CAUTION]
> Ein öffnendes PHP-Tag in einer Datei des Themes entfernt die Template-Engine nicht: Solcher Code wird beim Anzeigen der Seite ausgeführt. Ein Fehler in einer Vorlage legt die Seiten still, die sie ausgeben.

Löschen Sie nach der Bearbeitung eines Stils oder Skripts des Themes `config/local.php` oder speichern Sie beliebige Einstellungen im Admin-Panel. Besucher erhalten eine Kopie der Datei ohne Kommentare, und das System aktualisiert sie nur in diesem Moment.

### Themes bei einem Update

Die Themes `admin` und `aurora` gehören zum Lieferumfang: Ein Update aus dem Admin-Panel (Bereich „Updates“) ersetzt ihre Dateien vollständig. Deshalb steht für diese zwei Themes auf dem Reiter eine gelbe Warnung.

* Änderungen in `admin` und `aurora` gehen bei einem Update verloren, die bisherigen Dateien bleiben in der Sicherung der Installation, solange diese aufbewahrt wird. Geänderte Dateien dieser Themes halten die Installation nicht auf.
* Fremde Themes — jeden anderen Ordner in `public/templates/` — berührt ein Update nicht. Erwartet ein neuer Kern ein Fragment, das ein fremdes Theme nicht hat, fügt es der Autor des Themes hinzu.
* Ein eigenes Design, das Updates überstehen soll, legen Sie als eigenes Theme an, nicht als Änderung von `aurora`.

---

## 4. Vorlagen

Für jedes Format eines Anhangs wird eine eigene HTML-Darstellung festgelegt — mit ihr gibt der Editor die eingefügte Datei aus.

Jedes Format ist ein eingeklappter Block: In der Kopfzeile stehen sein Name, die Gruppe und die Größe der Vorlage in Zeilen und Zeichen. Ein Klick auf die Kopfzeile oder auf das Symbol „+“ rechts darin klappt den Editor der Vorlage auf, der Browser merkt sich die Wahl.

Die Liste der Blöcke auf diesem Reiter ergibt sich aus der Einstellung **„Anhangsformate mit einer Ausgabevorlage“** des Reiters „Einstellungen“. Der letzte Block, **„Volle Größe (size=full)“**, ist immer vorhanden: Mit ihm wird ein Bild ausgegeben, das in voller Größe eingefügt wurde und nicht als Vorschaubild. Er gilt für alle Bildformate, ein Vorschaubild wird für einen solchen Anhang nicht erstellt. Ist der Block leer, wird das Bild mit der Vorlage seines Formats ausgegeben.

Über den Blöcken zählt die Ansicht die Variablen mit Erläuterungen auf. Im Editor der Vorlage fügt man eine Variable aus einer Liste ein, das Markup wird geprüft, und „Vorschau“ zeigt die Vorlage an einem Muster aus dem Theme.

**Variablen der Vorlage:**

* `[src]` — der direkte Link auf die Datei;
* `[tsrc]` — der Link auf das Vorschaubild; solange das Vorschaubild nicht erstellt ist, wird die Datei selbst eingesetzt;
* `[width]`, `[height]` — bei einem Bild seine eigenen Maße, aus der Datei gelesen. Bei den übrigen Formaten sind es die Maße aus dem Tag des Einfügens und, wenn es keine angibt, die Standardwerte aus den allgemeinen Einstellungen.
* `[twidth]` — die Breite des Vorschaubildes aus den Einstellungen des Moduls und bei leerer Einstellung die Standardbreite eines Anhangs;
* `[theight]` — die Höhe des Vorschaubildes, berechnet aus seiner Breite und den Proportionen des Bildes. Bei den übrigen Formaten ist es die Standardhöhe eines Anhangs;
* `[align]` — die Ausrichtung (left, right, center);
* `[title]` — die Beschreibung oder der Titel der Datei;
* `[rel]` — das Attribut zum Gruppieren von Bildern für Galerien; ohne eigenen Wert wird `alternate` eingesetzt;
* `[quot]` — ein doppeltes Anführungszeichen als HTML-Entität, damit es innerhalb eines Attributs stehen kann.

> [!IMPORTANT]
> Das Speichern baut die Datei der Vorlagen vollständig nach der Liste der Formate neu auf. Deshalb löscht das Entfernen einer Endung aus der Liste auch ihre Vorlage, und das Umbenennen einer Endung lässt den neuen Block leer und verliert den alten.

---

## 5. Einstellungen

Ein Reiter aus umrahmten Blöcken: zwei allgemeine — „Dateikatalog“ und „Ausgabe der Anhänge“ — und je ein Block für jedes Modul. Es gibt eine einzige Schaltfläche zum Speichern für alles.

Der Block eines Moduls ist eingeklappt. In seiner Kopfzeile stehen der Name des Moduls, das Verzeichnis und eine Übersicht der Regel: die Zahl der Formate, die Grenze für eine Datei, das Kontingent und die Markierungen für eingeschaltetes Hochladen. Ein Klick auf die Kopfzeile oder auf das Zeichen „+“ rechts darin klappt den Block auf, der Browser merkt sich die Wahl.

Die Formate werden mit Kontrollkästchen ausgewählt, die in Gruppen für Bilder, Audio, Video, Dokumente und Archive zusammengefasst sind. Ist keines ausgewählt, wird der Standardsatz gespeichert. Für „Anhangsformate mit einer Ausgabevorlage“ ist das `gif`, `jpg`, `jpeg`, `png`, für ein Modul `gif`, `jpeg`, `jpg`, `png`, `rar`, `zip`.

Das Speichern antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Die Antwort „Fehler beim Schreiben der Datei!“ bedeutet, dass der Server die Einstellungen nicht schreiben konnte. Die Antwort „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ bedeutet, dass ein früheres Speichern abgebrochen ist. Hat sich die Liste der Modulblöcke geändert, während das Formular offen war, wird das Formular nicht gespeichert. Hat in dieser Zeit jemand anderes einen Inhaltstyp gespeichert, nennt die Ansicht diesen Typ. Laden Sie in beiden Fällen die Seite neu und wiederholen Sie die Änderung.

### Dateikatalog

* **Standardmäßig geöffnetes Verzeichnis** — mit ihm beginnt der Dateikatalog.

### Ausgabe der Anhänge

* **Anhangsformate mit einer Ausgabevorlage** — für welche Formate der Reiter „Vorlagen“ einen Editor zeigt.
* **Standardbreite eines Anhangs** — wird in `[width]` eingesetzt, wenn weder die Datei noch das Tag des Einfügens eine eigene Breite liefern. Sie dient auch als Ersatzbreite des Vorschaubildes, wenn das Modul keine eigene hat.
* **Standardhöhe eines Anhangs** — wird unter denselben Bedingungen in `[height]` eingesetzt. Von den mitgelieferten Vorlagen nutzen sie Video und PDF; Bilder werden nach der Breite des Vorschaubildes gezeichnet.

### Einstellungen eines Moduls

* **Hochladen durch Benutzer** und **Hochladen durch Gäste** — das Recht, aus dem Editor hochzuladen.
* **Zulässige Dateiformate** — was in das Verzeichnis des Moduls hochgeladen werden darf.
* **Größe einer Datei** — die Grenze für eine Datei, in Megabyte. Ein Bruchwert wird mit Punkt geschrieben: `0.5`. Mit der Grenze wird die gesendete Datei verglichen, vor dem Verkleinern eines Bildes.
* **Maximal zulässige Breite und Höhe des Bildes** — die Grenzen, in die ein Bild beim Hochladen eingepasst wird: Ein größeres Bild wird nicht abgelehnt, sondern auf sie verkleinert. Was dabei mit der Datei geschieht, steht weiter unten im Teil „Bild größer als die Grenzen“.
* **Dateien pro Übertragung** — wie viele Dateien das Editorfenster auf einmal annimmt. Der Katalog des Admin-Panels sendet die Dateien einzeln, ihn begrenzt diese Einstellung nicht.
* **Kontingent des Verzeichnisses** — die Grenze für die Summe der Dateien im Verzeichnis des Moduls, in Megabyte.
* **Breite des Vorschaubildes** — die Breite des erstellten Vorschaubildes.
* **Dateien im Editorfenster: Moderator, Benutzer, Gast** — wie viele der letzten Dateien das **Editorfenster** jeder der drei Rollen zeigt. Der Wert `0` hebt die Begrenzung auf.

### Bild größer als die Grenzen

Ein Bild, das breiter oder höher als die Grenzen der Regel ist, wird beim Hochladen auf sie verkleinert und bereits verkleinert gespeichert. Die Regel ist für jedes Verzeichnis dieselbe, für den Katalog, das Editorfenster und das Hochladen über einen Link. Genauso wird ein Avatar behandelt: Seine Grenzen sind Breite und Höhe aus den Einstellungen des Bereichs „Benutzer“.

* **Die Proportionen bleiben erhalten, nichts wird beschnitten.** Das Bild wird in beide Grenzen eingepasst: Eine Aufnahme mit 6000 × 3000 wird bei Grenzen von 4096 × 4096 als 4096 × 2048 gespeichert.
* **Das Format bleibt dasselbe.** Endung und Typ der Datei ändern sich nicht. JPEG und WebP werden mit der Qualität 85 geschrieben, AVIF mit der Qualität 60, PNG verlustfrei, GIF mit einer Palette aus 256 Farben.
* **Eine Aufnahme wird so gespeichert, wie der Browser sie zeigt.** Die Drehung, die die Kamera in die Metadaten geschrieben hat, wird auf die Pixel selbst angewandt, und mit den Grenzen wird bereits die gedrehte Größe verglichen. Eine Hochformataufnahme eines Smartphones mit 4000 × 3000 wird bei Grenzen von 4096 × 3200 als 2400 × 3200 gespeichert.
* **Metadaten werden nicht in die verkleinerte Datei übernommen.** Mit ihnen verschwinden die Aufnahmekoordinaten und das Kameramodell aus der Datei. Es gibt eine Ausnahme — das Farbprofil eines JPEG: Es wird übernommen, deshalb wird die Aufnahme eines Smartphones mit großem Farbraum nicht blass. Ein Profil über 64 KB und ein Profil, das nicht RGB ist, bleiben im Original.
* **Ein Bild innerhalb der Grenzen ändert sich nicht.** Es wird Byte für Byte gespeichert, samt seinen Metadaten.
* **Die Dateigröße wird vor dem Verkleinern verglichen.** „Größe einer Datei“ ist eine Grenze der Übertragung: Eine Aufnahme mit 5 MB wird bei einer Grenze von 1 MB abgelehnt, wie klein sie nach dem Verkleinern auch würde. Das Kontingent des Verzeichnisses zählt die bereits verkleinerte Datei.
* **Eine verkleinerte Datei kann größer sein als die gesendete.** Das kommt bei stark komprimiertem JPEG und bei PNG aus wenigen Farben vor. Eine solche Datei wird gespeichert, auch wenn sie größer ist als „Größe einer Datei“.

Drei Fälle werden mit der Meldung „Die Größe des hochgeladenen Bildes überschreitet das zulässige Maß!“ abgelehnt:

* **Eine Animation größer als die Grenzen** — GIF, WebP, APNG und eine AVIF-Sequenz: Von ihr bliebe nur ein Einzelbild übrig. Eine Animation innerhalb der Grenzen wird gespeichert, wie sie ist.
* **Ein Bild, für das der Speicher von PHP nicht reicht.** Das Bild wird vollständig dekodiert, und der Speicherbedarf hängt von seiner Größe in Pixeln ab, nicht von der Dateigröße.
* **Ein Format, das der Server liest, aber nicht schreibt** — zum Beispiel AVIF in einem PHP-Build ohne Encoder. Ins Journal wird `encoder_missing` geschrieben, siehe Abschnitt 7.

> [!IMPORTANT]
> Alle Limits dieses Abschnitts gelten für **Dateien, die auf dem Server gespeichert werden**. Der Editor-Modus „In den Text einbetten“ speichert keine Datei, er kodiert das Bild direkt in den Text des Beitrags. Deshalb gelten für ihn weder die Liste der Endungen noch die Dateigröße, das Kontingent oder die Maße des Bildes. Die einzige Grenze des Einbettens ist im Code festgelegt und in Abschnitt 9 beschrieben.

> [!TIP]
> Der Eintrag **„Alle“** ist die Regel des Verzeichnisses `uploads/all`, keine allgemeine Regel für die übrigen. Jedes Verzeichnis folgt dem Eintrag seines Moduls, und ein Modul ohne eigenen Eintrag kann weder aus dem Katalog noch aus dem Editor Ziel eines Uploads sein.

> [!IMPORTANT]
> Wenn Sie Gästen das Hochladen erlauben, stellen Sie sicher, dass die Liste der zulässigen Formate keine gefährlichen Endungen enthält und strenge Größenlimits gesetzt sind. Der Typ der Datei wird am Inhalt geprüft (Abschnitt 7), und ausführbare oder im Browser aktive Formate werden auch dann abgelehnt, wenn sie in den Einstellungen stehen.

---

## 6. Unterstützte Formate

Das System kennt 21 Formate, und nur sie können in den Listen der Endungen gespeichert werden:

* **Bilder** — `avif`, `gif`, `jpeg`, `jpg`, `png`, `webp`
* **Audio** — `flac`, `m4a`, `mp3`, `oga`, `ogg`, `opus`, `wav`
* **Video** — `mp4`, `webm`
* **Dokumente** — `pdf`
* **Archive** — `7z`, `gz`, `rar`, `tar`, `zip`

Im Lieferumfang sind für Beiträge alle Formate offen. Für die Blöcke „Forum“, „Private Nachrichten“, „Umfragen“ und „Profil“ sind Bilder und die Archive `rar` und `zip` offen. Alles andere wird manuell eingeschaltet. Ein Format, das nicht in der Liste steht, lässt sich in den Einstellungen nicht speichern, und eine Datei in einem nicht unterstützten Format wird als gewöhnlicher Link ausgegeben.

Die Freigabe eines Formats in den Einstellungen ist nur die Hälfte der Bedingung. Die zweite Hälfte ist der Inhalt der Datei selbst, und davon handelt der nächste Abschnitt.

---

## 7. Wie der Typ einer Datei bestimmt wird

Der Typ ergibt sich aus dem **Inhalt**. Der Dateiname und der Typ-Header, den ein Browser oder ein fremder Server sendet, beeinflussen die Entscheidung nicht. Die Endung gibt nur an, als was sich die Datei ausgibt, und die Prüfung beantwortet, ob das stimmt. Stimmt es nicht, wird die Datei abgelehnt, auch wenn ihre Endung in den Einstellungen erlaubt ist.

Wie der Server den Typ bestimmt und was er ins Journal schreibt, wenn eine Fähigkeit fehlt, steht am Ende der Seite, im Abschnitt für den Serveradministrator.

### Was auf dem Server vorhanden sein muss

| Komponente | Wofür | Pflicht |
|---|---|---|
| `fileinfo` | die bevorzugte Typerkennung | nein, aber empfohlen |
| GD | Dekodieren von Bildern, ihr Verkleinern auf die Grenzen der Regel und das Erstellen von Vorschaubildern | ja, ohne GD werden keine Bilder angenommen |
| cURL | Hochladen über einen Link | ja, ohne cURL funktioniert das Feld für den Link nicht |
| `zip` | zusätzliche Bestätigung eines ZIP-Archivs durch seinen eigenen Leser | nein |
| `zlib` | Entpacken des GZ-Streams bei der Prüfung | nein |

Keine der optionalen Komponenten erweitert die Liste der Formate: Ohne sie werden dieselben Dateien durch Strukturanalyse geprüft.

### Ablehnung einer Datei und fehlende Fähigkeit sind verschiedene Dinge

| Meldung | Worum es geht |
|---|---|
| **„Unzulässiges Dateiformat!“** | es liegt an der Datei: Der Inhalt ist nicht das, als was sich die Datei ausgibt, oder das Format ist in den Einstellungen des Verzeichnisses nicht erlaubt |
| **„Dateien dieses Typs können auf dem Server zurzeit nicht verarbeitet werden!“** | es liegt am Server: Die nötige Komponente fehlt. Eine andere Datei desselben Typs hilft nicht — die Frage löst die Installation der Komponente |
| **„Die Größe des hochgeladenen Bildes überschreitet das zulässige Maß!“** | es liegt an der Größe des Bildes. Das ist eine Animation größer als die Grenzen der Regel, für das Bild reicht der Speicher von PHP nicht, oder es muss verkleinert werden, und der Server schreibt dieses Format nicht. Die Fälle behandelt Abschnitt 5, „Bild größer als die Grenzen“ |

---

## 8. Editorfenster

Die Schaltfläche des Datei-Managers in der Werkzeugleiste des Editors öffnet ein Fenster mit einer seitlichen Leiste aus vier Teilen:

| Teil | Was er bewirkt |
|---|---|
| **Auf den Server hochladen** | nimmt eine Datei an und fügt sie als Bild oder als Anhang ein |
| **Bildadresse** | fügt eine Adresse mit Beschreibung ein, immer verfügbar |
| **In den Text einbetten** | kodiert das Bild in den Text selbst, siehe Abschnitt 9 |
| **Meine Dateien** | der Katalog der bereits hochgeladenen Dateien des Moduls |

Ein nicht verfügbarer Teil verschwindet nicht: Er wird abgeblendet, erhält ein Schloss und erklärt den Grund. Das Fenster öffnet sich mit dem ersten verfügbaren Teil.

**Was in „Meine Dateien“ zu sehen ist** — ein Benutzer und ein Gast sehen nur ihre eigenen Dateien, der Moderator des Moduls sieht alle. Ein Gast wird am Token seiner Sitzung erkannt, deshalb bekommt er fremde Dateien auch nicht zufällig zu sehen.

**Wie viele zu sehen sind** — die kompakte Ansicht zeigt die 6 letzten Dateien. Gibt es mehr Dateien, steht darunter die Zeile „Gezeigt werden die letzten 6 Dateien von …“ mit der Gesamtzahl. Die Schaltfläche „Den ganzen Katalog öffnen“ zeigt die ganze Liste auf einmal, sie scrollt ohne Seiten. Die Gesamtzahl begrenzt die Einstellung der jeweiligen Rolle aus Abschnitt 5.

**Wie viele auf einmal** — der Teil „Auf den Server hochladen“ nimmt nicht mehr Dateien an, als in „Dateien pro Übertragung“ festgelegt ist. Eine Auswahl über diese Zahl hinaus wird ganz abgelehnt, das Fenster nennt die Einstellung und ihre Zahl.

**Aktionen** — Einfügen als Bild oder als Anhang, Herunterladen und Vorschau in der Galerie. Dem Moderator des Moduls stehen außerdem Löschen und Packen als ZIP zur Verfügung, im selben Fächer und mit denselben Markierungen wie im Admin-Panel.

Anders als im Katalog der Uploads gilt hier auch das Kontingent des Verzeichnisses. Das Editorfenster veröffentlicht die Dateien der Besucher, und sie zählen zum „Kontingent des Verzeichnisses“.

---

## 9. Bilder in den Text einbetten

Der Modus **„In den Text einbetten“** legt nichts auf dem Server ab: Das Bild wird in base64 kodiert und wird vollständig Teil des Textes des Beitrags. Daraus folgen zwei Dinge.

### Die Grenze steht im Code, nicht in den Einstellungen

Ein eingebettetes Bild kann **64 KB** nicht überschreiten — das ist die Konstante `Parser::EMBEDMAX`. Ein Bild über dieser Größe wird nicht ausgegeben: Das System verwirft es beim Parsen des Textes. In den Einstellungen lässt sich die Grenze nicht ändern, dafür ist sie in allen Modulen gleich.

### Nicht jedes Feld kann ein eingebettetes Bild aufnehmen

64 KB Binärdaten belegen in base64 etwa 87 KB Text, deshalb kann sie nicht jedes Feld aufnehmen. Das ist eine bewusste Trennung.

**Felder, in die ein eingebettetes Bild passt** — die, in denen der Beitrag selbst gespeichert wird:

| Modul | Feld |
|---|---|
| Inhaltstypen von Node | Text |
| Forum | Nachricht |
| Kommentare, Private Nachrichten | Text |
| Mail | Text |

**Felder, in die es nicht passt** — Kurzbeschreibungen („Einleitung“ in allen Modulen), die Signatur im Profil und der Inhalt eines Blocks.

Der Grund liegt darin, wie diese Felder ausgegeben werden. Die Einleitung wird von einer Listenabfrage gezeichnet: Auf einer Seite mit zwanzig Beiträgen sind es zwanzig. Die Signatur wiederholt sich unter jeder Nachricht des Autors. Zwanzig eingebettete Bilder zu je 87 KB sind fast zwei Megabyte Markup auf einer Seite, die sich zudem nicht vernünftig cachen lässt.

> [!TIP]
> In diesen Feldern **sind Grafiken nicht verboten — verboten ist nur ein Weg, sie zu liefern**. Laden Sie das Bild auf den Server hoch oder geben Sie einen Link an: Ins Feld kommt eine kurze Adresse, und der Browser lädt das Bild einmal herunter und verwendet es bei allen Wiederholungen erneut.

---

## 10. Maus und Tastatur

Beide Ansichten — der Katalog und das Editorfenster — verhalten sich wie ein Datei-Manager auf dem Desktop.

* **Rechte Maustaste** öffnet den Fächer des Objekts, über dem der Mauszeiger steht, direkt an der Stelle des Zeigers.
* **Strg + Klick** markiert ein Objekt oder hebt seine Markierung auf, **Umschalt + Klick** die ganze Spanne. Ein markierender Klick verlässt das Verzeichnis nicht und wechselt nicht das Objekt, dessen Eigenschaften rechts gezeigt werden.
* **Pfeiltasten** bewegen sich über die Objekte, **Pos1** und **Ende** zum Anfang und zum Ende, die **Leertaste** markiert. **Eingabe** wirkt wie ein Klick, öffnet also ein Verzeichnis im Admin-Panel und fügt ein Objekt im Editorfenster ein.
* **Ziehen und Ablegen** gibt es in zwei Arten. Eine Datei vom Desktop, die auf den Browser gezogen wird, geht in das angezeigte Verzeichnis. Ein Objekt der Liste, das auf ein Verzeichnis gezogen wird, wird verschoben — es öffnet sich das Formular zum Verschieben mit bereits eingesetztem Ziel.
* **Esc** schließt das Editorfenster, ein offener Fächer fängt diese Taste aber vorher ab.

Eine Kurzübersicht dieser Tasten öffnet sich über das Zeichen **„i“** am Ende der Werkzeugleiste — im Katalog und im Editorfenster. Auf einem Touchscreen gibt es das Zeichen nicht.

---

## Grenzen der Zahlenfelder

Ein Zahlenfeld der Einstellungen nimmt nur eine Zahl innerhalb seiner Grenzen an. Text, ein Minus oder eine Zahl außerhalb der Grenzen speichert das Formular nicht. Es antwortet „Das Feld ‚…‘ nimmt eine Zahl von … bis … an.“, und alle Einstellungen bleiben unverändert. Ein leeres Feld erhält den Standardwert. Eine Größe in MB nimmt einen Bruch bis auf Hundertstel an.

| Feld | Von | Bis | Leeres Feld |
| --- | --- | --- | --- |
| Standardbreite eines Anhangs, eingesetzt in [width] | 1 | 10000 | 640 |
| Standardhöhe eines Anhangs, eingesetzt in [height] | 1 | 10000 | 360 |
| Größe einer Datei, MB | 0,01 | 1000000 | 5 |
| Maximal zulässige Breite des Bildes, in Pixeln | 1 | 100000 | 4096 |
| Maximal zulässige Höhe des Bildes, in Pixeln | 1 | 100000 | 4096 |
| Dateien pro Übertragung | 1 | 1000 | 10 |
| Kontingent des Verzeichnisses, MB | 0,01 | 1000000 | 512 |
| Breite des Vorschaubildes, in Pixeln | 1 | 10000 | 320 |
| Dateien im Editorfenster: Moderator | 0 | 1000000 | 0 |
| Dateien im Editorfenster: Benutzer | 0 | 1000000 | 0 |
| Dateien im Editorfenster: Gast | 0 | 1000000 | 0 |

---

## Für den Serveradministrator und den Entwickler

### IPv6-Adressen beim Hochladen über einen Link

* **Liste der erlaubten IPv6-Adressen** — das System greift nur auf Adressen zu, deren Präfix die IANA einer der regionalen Registrierungsstellen zugeteilt hat. Nicht zugeteilter Adressraum ist für künftige Nutzung reserviert, und ein Zugriff darauf wird abgelehnt. Die Liste gehört zum Lieferumfang und wird mit dem System aktualisiert.
* **Wenn ein Link ohne sichtbaren Grund abgelehnt wird** — öffnen Sie `storage/logs/file.log`. Eine Ablehnung nach dieser Regel wird als Zeile `Remote address refused by the address policy` zusammen mit dem Hostnamen und der Adresse geschrieben. Eine lokale oder private Adresse in der Zeile bedeutet, dass alles wie vorgesehen funktioniert.
* **Wie man die Liste prüft** — das Werkzeug `php tools/ipv6-registry-check.php` gleicht die Liste mit dem Register der IANA ab und gibt die fehlenden Präfixe aus. Es liegt nur im Repository von SLAED, weil der Ordner `tools/` nicht zum Release-Archiv gehört. Ein Präfix wird mit einer Zeile im Array `ALLOWSIX` der Datei `core/classes/upload.php` hinzugefügt. Das Werkzeug selbst ändert nichts, weil diese Liste entscheidet, wohin der Server zugreifen darf.

### Serverregeln für Apache und Nginx

> [!NOTE]
> **Nginx und IIS lesen `.htaccess` nicht.** Auf solchen Servern werden diese Regeln, einschließlich der Weiterleitung von Fehlern auf die Seite des CMS, in der Konfiguration des Servers selbst festgelegt. Fügen Sie für Nginx die Regeln unten in den Block `server` ein; in der mitgelieferten Datei `nginx.conf.example` sind sie bereits enthalten.

```nginx
fastcgi_intercept_errors off;
error_page 400 401 402 403 404 500 503 /index.php?error=$status;
error_page 502 504 /error.html;
```

Ohne das sieht ein Besucher bei einem Fehler die Standardseite des Webservers und nicht die gestaltete Seite von SLAED.

> [!IMPORTANT]
> Die Direktive `fastcgi_intercept_errors off` ist Pflicht. Sonst fängt Nginx die Antwort von PHP ab, ersetzt die Fehlerseite durch seine eigene und entfernt den Header `Cache-Control: no-store`, und der Fehler kann im Cache landen. Bei Apache wird dieses Verhalten mit den Direktiven `ErrorDocument` festgelegt, sie stehen bereits in der Standard-`.htaccess`.

* **Fehler, die PHP liefert** (`400 401 402 403 404 500 503`), gehen an `/index.php?error=NNN`, und die Seite zeichnet das System selbst. Die Codes werden gegen eine Liste im Kern geprüft, deshalb lässt sich der Status über `?error=` nicht fälschen.
* **Die Codes `502` und `504`** bedeuten, dass PHP nicht erreichbar ist, deshalb liefern sie eine eigene Datei `public/error.html` aus. Sie ist eigenständig: Stile, Icons und Logo sind in sie eingebettet, und sie öffnet sich auch dann, wenn die übrigen Dateien nicht erreichbar sind.

Beispielregeln. Die Regeln `RewriteRule` werden **strikt nach** den Zeilen `RewriteEngine On` und `RewriteBase /` eingefügt.

Schutz vor Hotlinking, ersetzen Sie `slaed\.net` durch Ihre Domain:

```apache
RewriteCond %{HTTP_REFERER} !^https?://(www\.)?slaed\.net/ [NC]
RewriteRule \.(jpe?g|gif|png|webp)$ - [F,L]
```

Weiterleitung von `www` und auf HTTPS:

```apache
RewriteCond %{HTTP_HOST} ^www\.(.*) [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]

RewriteCond %{HTTPS} off
RewriteRule (.*) https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
```

Die Version des Servers verbergen und die Auflistung von Ordnern verbieten, an beliebiger Stelle der Datei:

```apache
ServerSignature Off
Options All -ExecCGI -Indexes -Includes +FollowSymLinks
```

Komprimierung und Cache-Fristen des Browsers sind bereits in der Standard-`.htaccess` eingeschaltet, für Nginx stehen sie in `nginx.conf.example`. Jede Adresse eines Stils oder Skripts, die das System ausgibt, trägt die Version ihres Inhalts: `templates/aurora/assets/css/theme.css?v=0a5af6e4ae`. Eine solche Datei hält der Browser ein Jahr lang vor, ohne beim Server nachzufragen, und eine geänderte Datei erhält eine neue Adresse. Alles andere Statische wird eine Woche gehalten und danach mit dem Server abgeglichen. Seiten der Website werden nie gecacht.

> [!IMPORTANT]
> Die Versionen der Adressen stammen aus dem Konfigurations-Cache `config/local.php`. Wurde eine Datei eines Themes oder Plugins ersetzt, löschen Sie `config/local.php` oder speichern Sie beliebige Einstellungen im Admin-Panel. Sonst gibt die Seite weiter die alte Version aus, und die Besucher bleiben bei der alten Datei.

### Speicher für Bilder

Wie viel Speicher ein Upload braucht, einschließlich 4 MB Reserve:

| Bild | Grenzen | Speicher |
|---|---|---|
| JPEG 12 MP, 4032 × 3024 | 4096 × 4096, Bild innerhalb der Grenzen | 51 MB |
| JPEG 12 MP, 4032 × 3024 | 1920 × 1920 | 63 MB |
| PNG 12 MP mit Transparenz, 4032 × 3024 | beliebige | 98 MB |
| JPEG 24 MP, 5712 × 4284 | 4096 × 4096 | 153 MB |
| JPEG 48 MP, 8064 × 6048 | 4096 × 4096 | 241 MB |

Dieser Speicher muss unterhalb der Grenze `memory_limit` frei sein, zusätzlich zu dem, was die Anfrage bereits belegt. Bei `memory_limit = 128M` geht eine Aufnahme mit 12 MP durch, eine Aufnahme mit 24 MP bei Grenzen von 4096 × 4096 wird dagegen bereits abgelehnt. Bei aufgehobener Grenze (`-1`) wird wie für 128 MB gerechnet. Die Prüfung erfolgt anhand des Dateiheaders, vor dem Dekodieren, deshalb wird ein zu großes Bild abgelehnt, statt die Anfrage abzubrechen.

### Wie der Server den Typ einer Datei bestimmt

#### Bevorzugte Typerkennung — die PHP-Erweiterung `fileinfo`

Als Erstes greift **`fileinfo`** auf die Datei zu — die Standarderweiterung von PHP mit einer Signaturdatenbank. Das ist der bevorzugte Weg, und sie sollte auf dem Server installiert bleiben. Die Signaturdatenbank kennt mehr Formate, als dieser Bereich braucht, wird mit den Systembibliotheken des Servers aktualisiert und verlangt von der Website nichts Eigenes.

Eingeschaltet wird sie mit der Zeile `extension=fileinfo` in `php.ini`. Die Installation lässt sich an der Ausgabe von `php -m` oder auf der Seite `phpinfo()` prüfen — dort muss ein Block `fileinfo` stehen. Eine eigene Einstellung im Admin-Panel gibt es dafür nicht: Das System nimmt selbst den besten verfügbaren Weg.

> [!IMPORTANT]
> Nennt `fileinfo` einen Typ, der nicht zur angegebenen Endung passt, wird die Datei sofort abgelehnt. Der zweite Weg wird in diesem Fall nicht gefragt: Die Abweichung ist eine Antwort und kein Anlass, eine andere Meinung zu suchen.

#### Ersatz-Typerkennung — Analyse der Formatstruktur

Fehlt `fileinfo` auf dem Server, lässt es sich nicht öffnen oder konnte es den Typ nicht nennen, greift die eingebaute Analyse. Sie vergleicht nicht die ersten Bytes mit einer Liste von Signaturen. Für jedes der 21 Formate geht das System dessen eigene Struktur durch und verlangt, dass alles stimmt, was das Format haben muss.

| Format | Was analysiert wird |
|---|---|
| Bilder | die Typkennung im Header und das erfolgreiche Dekodieren der Pixel selbst |
| `mp3` | das Tag ID3v2 nach seiner eigenen Länge, dann zwei aufeinanderfolgende MPEG-Frames desselben Formats |
| `wav` | die Kette der RIFF-Blöcke mit den Pflichtblöcken `fmt ` und `data` innerhalb der Datei |
| `flac` | die Kette der Metablöcke mit dem Pflichtblock der Stream-Informationen |
| `ogg`, `oga`, `opus` | die erste Ogg-Seite mit ihrer Prüfsumme und der Codec Vorbis, Opus oder FLAC |
| `m4a`, `mp4` | die Boxen von ISO BMFF: der Dateityp mit einer zulässigen Marke und eine Spur der passenden Art — Audio für `m4a`, Video für `mp4` |
| `webm` | der EBML-Header mit dem Dokumenttyp `webm` und das darauf folgende Segment |
| `pdf` | die Version im Kopfbereich und die Endmarkierung des Dokuments im Schlussbereich |
| `zip` | das Ende des zentralen Verzeichnisses, die Zahl der Einträge und die Verweise auf die lokalen Header |
| `rar` | die Kennung der Generation und die Kette der Blöcke innerhalb der Datei |
| `gz` | der Header jedes Members und das Entpacken des Streams gegen seine Prüfsumme und Länge |
| `7z` | der Start-Header gegen seine Prüfsumme und der nächste Header gegen seine eigene |
| `tar` | die Prüfsummen der 512-Byte-Header, die Ausrichtung der Daten und zwei Nullblöcke am Ende |

Die Datei wird in Portionen gelesen und nicht vollständig in den Speicher geladen: Ihre Größe beeinflusst den Speicherbedarf nicht. Sehr lange Container — ein Archiv aus Tausenden Einträgen, ein fragmentiertes Video — werden bis zu einer begrenzten Tiefe analysiert und zusätzlich am Ende der Datei abgeglichen. Die Aufgabe der Analyse ist, das Format nachzuweisen, nicht jeden Eintrag nachzuzählen.

### Gründe im Journal

Eine fehlende Fähigkeit wird in `storage/logs/error_file.log` als Zeile `Upload capability missing on this build` mit dem Feld `reason` geschrieben:

| `reason` | Bedeutung |
|---|---|
| `fileinfo_missing` | die Erweiterung `fileinfo` fehlt im PHP-Build — die Strukturanalyse arbeitet |
| `fileinfo_init_failed` | die Erweiterung ist vorhanden, öffnet aber die Signaturdatenbank nicht — die Strukturanalyse arbeitet |
| `decoder_missing` | GD hat keinen Decoder für dieses Bildformat — die Datei wird abgelehnt |
| `encoder_missing` | GD hat einen Decoder für dieses Format, aber keinen Encoder — ein Bild größer als die Grenzen wird abgelehnt, ein Bild innerhalb der Grenzen wird angenommen |
| `curl_missing` | cURL fehlt — Hochladen über einen Link ist nicht möglich |

Die Zeilen `fileinfo_missing` und `fileinfo_init_failed` bedeuten keine Ablehnung des Uploads: Sie sagen, dass der Server ohne die bevorzugte Typerkennung arbeitet, und das ist ein Anlass, sie zu installieren.
