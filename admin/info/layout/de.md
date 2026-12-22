# Website-Baukasten

Der Bereich **„Website-Baukasten“** setzt die Seiten der Website ohne Änderungen an Vorlagen und Code zusammen. Hier werden die Abschnitte der Seiten bearbeitet, zwei Menüs, die Teile des Themes rund um den Inhalt (Logo, Kontakte, Fußzeile) und die Blöcke an den Rändern. Der Bildschirm nimmt das ganze Fenster ein. Links steht die Struktur, in der Mitte ist die Seite der Website selbst zu sehen, rechts stehen die Einstellungen des gewählten Teils. Der Bereich öffnet sich über das Menü *„Administrator“* des Admin-Panels oder über die Schaltfläche **Website-Baukasten** des schwebenden Menüs im Admin-Panel und auf der Website. Er ist nur für einen Administrator mit vollem Zugriff zugänglich.

> [!IMPORTANT]
> Jede Änderung kommt sofort in den **Entwurf** — die Datei `storage/layout/draft.json`. Die Website zeigt weiter das veröffentlichte Layout `config/layout.php` und die Zeilen in *„Blöcke und Banner“*, bis der Entwurf veröffentlicht ist. Der Entwurf übersteht das Abmelden vom Admin-Panel und bleibt von einem Update-Paket unberührt.

> [!TIP]
> Beginnen Sie mit einer fertigen Seite: **Neue Seite** unten in den Einstellungen, wenn nichts gewählt ist, öffnet das Fenster der fertigen Seiten — „Landingpage“, „Über uns“, „Kontakt“ und weitere. Die Abschnitte des Satzes lassen sich danach wie alle anderen bearbeiten, umstellen und löschen. Solange die Website auf dem Layout aus dem Lieferumfang läuft, also bis zur ersten Veröffentlichung, heißt diese Schaltfläche **Fertige Seite wählen**.

> [!WARNING]
> Der Entwurf muss in den Ordner `storage/layout` schreiben können. Kann der Server dort nicht schreiben, antwortet der Bildschirm „Der Entwurf wurde nicht geschrieben: Der Ordner storage/layout ist nicht beschreibbar.“, und die Änderungen werden nicht gespeichert. Geben Sie dem Server Schreibrechte für diesen Ordner und wiederholen Sie die Aktion.

---

## 1. Bildschirm

| Ort | Was dort ist |
|---|---|
| Obere Leiste | **Panel** führt zurück ins Admin-Panel. Danach folgen die Wahl der Seite, die Breite der Seite (Computer, Tablet, Telefon) und die Schritte zurück und vor. Dann kommen **Als Gast ansehen**, **Link zur Vorschau des Entwurfs**, **Website öffnen**, **Vor dem Veröffentlichen prüfen**, **Verlauf der Veröffentlichungen**, **Alle Befehle**, **Hilfe** und **Einstellungen**. **Hilfe** zeigt diese Anleitung in einem Fenster über dem Bildschirm. Am rechten Rand stehen der Zustand des Entwurfs und **Veröffentlichen** |
| Links | Die Struktur: die Reiter **Seite**, **Menüs**, **Theme** |
| In der Mitte | Die Seite der Website aus dem Entwurf — so sieht sie ein Besucher nach der Veröffentlichung |
| Rechts | Die Einstellungen des gewählten Teils: Titel, Felder, unten — die Aktionen |

> [!NOTE]
> Die Schaltflächen stehen immer an denselben Stellen. Alles, was mit dem gewählten Abschnitt, der Seite, dem Block oder dem Menüeintrag geschieht, steht unten in seinen Einstellungen. Die Symbole stehen links, das rote Löschsymbol und die blaue Schaltfläche der Hauptaktion rechts, die blaue als letzte. Der Name eines Symbols erscheint beim Überfahren mit der Maus. Die Schaltfläche eines Feldes — **Bearbeiten** beim Text, **Datei-Manager** beim Bild — steht direkt am Feld.

Der Zustand des Entwurfs ist der grüne Chip **Veröffentlicht**, wenn der Entwurf mit der Website übereinstimmt, und der orangefarbene **Entwurf · 3**, wenn Änderungen auf die Veröffentlichung warten. Die Zahl im Chip entspricht der Zahl der Zeilen in der Liste „Was sich ändert“ vor der Veröffentlichung.

Die Seite in der Mitte wird in der Breite des gewählten Geräts gezeichnet. Das sind 1366 px für den Computer, 820 px für das Tablet und 390 px für das Telefon. Die Seite wird auf den Platz verkleinert, den sie hat, deshalb ist auf jedem Monitor das Layout des Themes für dieses Gerät zu sehen. Rahmen, Beschriftungen und die Symbolleiste auf der verkleinerten Seite behalten ihre Größe.

Die Seite in der Mitte wird nach jeder Änderung neu geladen und bleibt an der Stelle, an die sie gescrollt war. Die Blöcke darin sind die, die schon auf der Website stehen: Änderungen an Blöcken sind in der Struktur links zu sehen, auf der Seite erst nach der Veröffentlichung.

### Bearbeiten auf der Seite

Die Seite in der Mitte lässt sich direkt bearbeiten. Links, Schaltflächen und Formulare der Seite führen dabei nirgendwohin.

| Aktion | Was geschieht |
|---|---|
| Überfahren mit der Maus | Abschnitt, Teil des Themes, Menüeintrag oder Block werden gestrichelt umrandet und beschriftet |
| Klick | Wählt den Teil: Er wird umrahmt, rechts öffnen sich seine Einstellungen, die Struktur wechselt auf seinen Reiter |
| Klick auf den Text des gewählten Teils, Doppelklick auf einen beliebigen Text | Der Text wird an Ort und Stelle bearbeitet. `Eingabe` speichert eine Zeile, `Strg` + `Eingabe` einen Text aus mehreren Zeilen, `Esc` stellt den vorigen Text wieder her. Ein Klick außerhalb des Textes speichert ihn ebenfalls. Der gespeicherte Text ist sofort auch in den Einstellungen zu sehen |
| Doppelklick auf einen Markdown-Text oder auf „Eigenes HTML“ | Öffnet das Editorfenster wie die Schaltfläche **Bearbeiten** am Feld |

Beim gewählten Abschnitt steht oben rechts eine Symbolleiste. Ihre Symbole — ziehen, nach oben, nach unten, duplizieren, Link zum Abschnitt kopieren (wenn der Abschnitt einen Anker hat), vor Besuchern verbergen und löschen. Am unteren Rand des Abschnitts steht **Abschnitt hinzufügen**: Die Bibliothek setzt den neuen Abschnitt unter den gewählten. Ein Abschnitt lässt sich am Symbol mit den Pfeilen ziehen, eine Linie zeigt, wo er landet. Das Modul der Seite hat keine Schaltfläche zum Duplizieren: Das Modul steht nur einmal auf der Seite. Ein verborgener Abschnitt verschwindet von der Seite, wieder zeigen lässt er sich über das Menü „…“ seiner Zeile in der Struktur.

> [!NOTE]
> Ein Block auf der Seite wird per Klick gewählt, seine Zone und Reihenfolge ändern sich aber nur in der Struktur links: Die Seite zeigt die Blöcke so, wie sie auf der Website sind.

**Website-Baukasten** im schwebenden Menü des Administrators ist dieselbe Schaltfläche im Admin-Panel und auf der Website. Auf der Website öffnet sie den Baukasten auf der Seite, auf der Sie gerade waren, wenn das die Startseite, eine Seite des Baukastens oder die Seite eines Moduls ist. Von den übrigen Seiten und aus dem Admin-Panel öffnet sie den Baukasten auf der Startseite. Hat ein Modul noch keine eigene Seite, zeigt der Baukasten sie mit dem Inhalt des Moduls, in den Entwurf kommt sie mit der ersten Änderung.

**Als Gast ansehen** zeigt die Seite so, wie ein Besucher ohne Anmeldung sie sieht: Abschnitte, Menüeinträge und Seiten werden nach „Für wen“ für den Gast ausgewählt. Die Blöcke bleiben so, wie der Administrator sie sieht. Ein Doppelklick auf diese Schaltfläche, `Strg` + `Alt` + `P` oder ein Befehl der Palette öffnen die **Vorschau im Vollbild**. Struktur und Einstellungen verschwinden, über der Seite bleibt eine schmale Leiste mit der Schaltfläche **Zurück zur Bearbeitung**. `Esc` auf der Seite oder auf dem Bildschirm führt ebenfalls zur Bearbeitung zurück.

Nach dem Neuladen des Bildschirms im selben Browser-Tab kehren der gewählte Teil, der Reiter der Struktur, die Breite der Seite und der Gastmodus zurück. Die geöffnete Seite steht in der Adresse des Bildschirms, deshalb bleibt auch sie.

> [!NOTE]
> Die Seite in der Mitte ist über eine Signatur geöffnet, die zwei Stunden ab dem Öffnen des Bildschirms gilt. Ist der Bildschirm länger geöffnet, steht nach der nächsten Änderung an ihrer Stelle „Der Vorschaulink ist abgelaufen oder ungültig. Bitten Sie den Administrator der Website um einen neuen.“ Laden Sie den Bildschirm neu, und die Seite kehrt zurück. Der Entwurf bleibt dabei unversehrt.

---

## 2. Struktur

Der **Reiter „Seite“** zeigt die gewählte Seite von oben nach unten:

* die Zeile der Seite selbst — ihr Titel und „Adresse: /…“;
* **Kopfzeile** — die Teile des Themes und die Menüs, die das Theme in der Kopfzeile zeichnet; es gibt sie einmal für die ganze Website;
* **Inhalt der Seite** — die Abschnitte der Reihe nach; die Schaltfläche **Abschnitt hinzufügen** öffnet die Bibliothek;
* **Blöcke** — es gibt sie einmal für die ganze Website. Darunter stehen die Zonen mit ihren Symbolen — **Links**, **Rechts**, **Mitte oben**, **Mitte unten**, dann **Freie Blöcke**. Die Zahl rechts neben einem Block ist seine Stelle in der Reihenfolge der Zone. Eine Zone, die die Seite ausgeschaltet hat, ist mit „Aus“ markiert. Die Schaltfläche **Block hinzufügen** legt einen neuen Block im Entwurf an.
* **Fußzeile** — die Teile des Themes und die Menüs der Fußzeile.

Der **Reiter „Menüs“** zeigt die Einträge der Menüs des Themes. Über der Liste steht der Umschalter der Menüs, dann folgen die Einträge. Unter einem Eintrag steht der Name der Seite oder des Moduls, zu dem er führt, eine eigene Adresse wird so gezeigt, wie sie ist. Bei einem Eintrag ohne Adresse steht „Aufklappender Eintrag“. Die volle Adresse erscheint beim Überfahren mit der Maus. **Eintrag hinzufügen** setzt einen neuen Eintrag ans Ende.

Der **Reiter „Theme“** zeigt die Teile des Themes, nach Ort gesammelt: Kopfzeile, obere Zeile, Fußzeile, die ganze Website.

Eine Beschriftung, die nicht in die Zeile passt, wird mit Auslassungspunkten abgeschnitten und erscheint vollständig beim Überfahren mit der Maus. Ein Klick auf eine Zeile wählt sie, und rechts erscheinen ihre Einstellungen. Die Zeile eines Abschnitts, Menüeintrags oder Blocks lässt sich am Griff links vom Symbol ziehen. Das Menü „…“ der Zeile verbirgt, zeigt und löscht. Bei Menüeinträgen verschachtelt es außerdem einen Eintrag in den Eintrag darüber und holt ihn eine Ebene höher zurück.

Unter dem Namen eines Blocks steht seine Art — der Dateiname, HTML, RSS oder „System“. Die Markierung „Aus“ steht bei einem ausgeschalteten Block, „Nicht auf dieser Seite“ — bei einem Block, den die geöffnete Seite nicht zeigt. Abgeblendet ist die Zeile eines verborgenen Abschnitts, eines ausgeschalteten oder von der Seite nicht gezeigten Blocks und eines Menüeintrags nur für Administratoren.

> [!NOTE]
> Ein Block wird innerhalb seiner Zone gezogen; in eine andere Zone verschiebt ihn das Feld **Position** rechts.

---

## 3. Abschnitte

Die Bibliothek der Abschnitte ist das Fenster **Abschnitt hinzufügen**. Die Karten darin stehen in Gruppen, jede unter ihrer Überschrift, von „Grundlagen“ bis „Für Profis“. Auf einer Karte stehen das Schema des Abschnitts, sein Symbol und sein Name. Die Gruppen über den Karten und die Suche nach Name und Beschreibung wirken zusammen. Ein neuer Abschnitt kommt unter den gewählten, und wenn kein Abschnitt gewählt ist, ans Ende der Seite. Unter dem Titel des Fensters steht, nach welchem Abschnitt er eingefügt wird. Die Bibliothek beginnt mit **Zuletzt verwendet** und **Meine Abschnitte**, beide haben eine eigene Schaltfläche in der Reihe der Gruppen. Die zuletzt verwendeten sind die drei Typen, die in diesem Browser zuletzt hinzugefügt wurden. Sie sind sichtbar, solange die Suche leer ist.

| Gruppe | Was darin ist |
|---|---|
| Grundlagen | Titelbereich, Vorteile, Text und Bild, Text, Schritte, Handlungsaufruf |
| Medien | Referenzen (Abschnitt des Moduls *„Präsentation“*), Galerie, Video |
| Inhalte der Website | Inhalt des Moduls, Neueste Beiträge, Beitrag (Abschnitte des Moduls *„Inhalte“*) |
| Vertrauen | Zahlen, Kundenstimmen, Team |
| Kontakt | Fragen und Antworten, Tarife, Karte und Kontakte |
| Für Profis | Block der Website, Einbettung, Eigenes HTML |

Welche Abschnitte es gibt, hängt vom Theme der Website ab. Das Theme bringt eigene Abschnitte mit, ein Modul ebenfalls. Die Karte eines Abschnitts, den das Theme nicht ausgibt, ist abgeblendet, und ein solcher Abschnitt lässt sich nicht hinzufügen. Ein Abschnitt, der schon auf der Seite steht, bleibt nach einem Wechsel des Themes im Layout. Seine Zeile in der Struktur ist mit „Das Theme der Website gibt diesen Abschnitt nicht aus“ markiert, und auf der Website ist er nicht zu sehen, bis das Theme seine Vorlage erhält. **Inhalt des Moduls** steht nur einmal auf der Seite. Darin wird die Antwort des Moduls ausgegeben, die Datensätze des Moduls werden in seinem Bereich des Admin-Panels bearbeitet. Das Feld **Modul** in seinen Einstellungen wählt ein Modul oder einen Inhaltstyp, der Wert „Home“ gibt das Modul der Startseite aus. Steht der Inhalt des Moduls schon auf der Seite, ist auch seine Karte in der Bibliothek abgeblendet. Ein Klick auf eine abgeblendete Karte zeigt den Grund.

Die Einstellungen eines Abschnitts sind auf Reiter verteilt:

* **Inhalt** — Texte, Links und Listen (Karten, Schritte, Fragen). Ein Listenelement wird ans Ende angefügt, mit Pfeilen verschoben und mit dem Kreuz gelöscht. Die Zahl am Namen der Liste zeigt, wie viele Elemente es gibt und wie viele hineinpassen. Ist die Liste voll, ist die Schaltfläche **Hinzufügen** inaktiv. Die Schaltfläche eines Abschnitts sieht ein Besucher nur, wenn sie eine Beschriftung und eine Adresse hat. Ein neuer Abschnitt kommt ohne Schaltfläche.
* **Aussehen** — Bild, Fokuspunkt, Spalten, Ton und andere Schalter der Gestaltung. Beim Titelbereich sind das Bild, seine Beschreibung und der Fokuspunkt sichtbar, solange **Bild rechts** eingeschaltet ist. Ein Abschnitt ohne Einstellungen der Gestaltung hat diesen Reiter nicht.
* **Anzeige** — dieselben Felder wie bei den Blöcken der Website.

Ein Markdown-Text wird im Editorfenster des Admin-Panels bearbeitet. Das Feld zeigt den Anfang des Textes. Die Schaltfläche **Bearbeiten** oder ein Klick auf das Feld öffnet ein Fenster mit dem Editor, der im Profil des Administrators gewählt ist, mit Datei-Manager und Vorschau. Dateien, die aus dem Fenster hochgeladen werden, landen im Ordner `uploads/layout/`. **Eigenes HTML** wird im selben Fenster mit dem Code-Editor bearbeitet und unverändert ausgegeben. **Speichern** oder `Strg` + `Eingabe` überträgt den Text in einem Schritt in den Entwurf. Ein solches Feld fasst 65 535 Byte, das sind etwa 65 000 lateinische oder 32 000 kyrillische Buchstaben.

> [!CAUTION]
> **Eigenes HTML** wird ohne Prüfung ausgegeben: Ein nicht geschlossenes Tag zerstört die ganze Seite. Für gewöhnlichen Text nehmen Sie den Abschnitt „Text“.

Das Bild eines Abschnitts, das Zeichen der Fußzeile und das Bild für soziale Netzwerke werden mit der Schaltfläche **Datei-Manager** gewählt. Ein Bild kommt aus den Dateien des Baukastens oder als neue Datei vom Computer, die bei der Auswahl nach `uploads/layout/` hochgeladen wird. Das Kreuz neben dem Dateinamen entfernt das Bild.

Das Feld **Führt zu** wählt eine Adresse aus einer Liste. Darin stehen die Startseite und die Seiten des Baukastens mit eigener Adresse, dann Module und Inhaltstypen alphabetisch. **Eigene Adresse…** öffnet ein Feld für eine Adresse der Website ab `/` oder eine Adresse `https://`. Der erste Eintrag der Liste „— nirgendwohin —“ entfernt die Adresse. Einen einzelnen `#anker` nimmt das Feld nicht an. Ein Anker wird nach der Adresse der Seite geschrieben, für die Startseite ist das `/#anker`.

| Feld auf „Anzeige“ | Was es bewirkt |
|---|---|
| Für wen | „Alle Besucher“, „Nur angemeldete Benutzer“, „Nur Administratoren“ oder „Nur anonyme Benutzer“ |
| Sprache | Nur in dieser Sprache; das Feld gibt es auf einer mehrsprachigen Website |
| Anzeigen ab, Anzeigen bis | Daten, außerhalb derer der Abschnitt verborgen ist |
| Anker | Die Adresse des Abschnitts auf der Seite. Ein Link `#anker` führt zu ihm. Ein Anker beginnt mit einem lateinischen Buchstaben, danach folgen lateinische Buchstaben, Ziffern, `-` und `_`, insgesamt bis zu 64 Zeichen |
| Auf dem Telefon, Auf dem Desktop | Auf welchen Geräten der Abschnitt sichtbar ist |

Unten in den Einstellungen eines Abschnitts stehen seine Aktionen:

| Aktion | Was sie bewirkt |
|---|---|
| Duplizieren | Eine Kopie des Abschnitts darunter |
| Auf eine andere Seite kopieren | Ein Fenster mit den Seiten der Website: Die Kopie kommt ans Ende der gewählten |
| In meine Abschnitte speichern | Der Abschnitt kommt mit allen Einstellungen in **Meine Abschnitte** der Bibliothek: Von dort lässt sich seine Kopie auf jede Seite setzen. Meine Abschnitte sind für alle Administratoren gemeinsam; das Menü „…“ der Karte entfernt einen Abschnitt von dort |
| Nach oben, Nach unten | Die Stelle des Abschnitts auf der Seite |
| Gestaltung kopieren, Gestaltung einfügen | Übertragen die Einstellungen des Reiters **Aussehen** (Spalten, Ton, Schalter) auf einen Abschnitt desselben Typs. Bild, seine Beschreibung, Fokuspunkt und Icon bleiben, weil sie Inhalt sind. Die kopierte Gestaltung merkt sich dieser Browser-Tab. Einfügen ist bei einem anderen Abschnitt desselben Typs aktiv |
| Link zum Abschnitt kopieren | Die Adresse der Seite mit dem Anker des Abschnitts; die Schaltfläche gibt es, wenn der Abschnitt einen Anker hat |
| Vor Besuchern verbergen | Der Abschnitt bleibt im Entwurf, ist aber auf der Website nicht zu sehen. Bei einem verborgenen Abschnitt heißt die Schaltfläche **Besuchern zeigen** |
| Löschen | Löscht den Abschnitt aus dem Entwurf |

**Inhalt des Moduls** lässt sich nicht duplizieren, kopieren oder speichern: Er steht nur einmal auf der Seite.

### Beiträge und Blöcke in Abschnitten

Drei Abschnitte zeigen, was die Website selbst speichert — ihr Inhalt wird nicht im Baukasten bearbeitet:

| Abschnitt | Was er zeigt |
|---|---|
| Neueste Beiträge | Die letzten Beiträge der gewählten Typen, dieselben, die der Block `node.php` ausgibt. Das Feld **Typen** ohne Häkchen nimmt alle Typen, die die Einstellungen des Typs an Blöcke weitergeben. Das Feld **Welche** wählt neue oder für die Startseite markierte, das Feld **Wie viele** — von 2 bis 8. Auf dem Reiter **Aussehen** werden Karten oder Zeilen gewählt, das Datum und der Link „Alle“ zum Bereich des Typs |
| Beitrag | Ein Beitrag nach Nummer — ein Artikel, eine Seite oder ein Dokument. Das Feld **Beitrag** sucht veröffentlichte Beiträge nach Titel oder Nummer und zeigt bis zu 20 Treffer, die neuesten zuerst. **Zeigen** — der ganze Text oder die Einleitung mit dem Link „Mehr lesen“. Mit leerer Überschrift übernimmt der Abschnitt den Titel des Beitrags |
| Block der Website | Ein Block aus *„Blöcke und Banner“* nach Nummer, wie das Tag `[block=N]`. Freie Blöcke stehen in der Liste zuerst: Ausgegeben werden sie nur so. Ein gewöhnlicher Block lässt sich ebenfalls setzen, er bleibt aber auch in seiner Zone. Systemblöcke und im Entwurf hinzugefügte Blöcke stehen nicht in der Liste: Ein neuer Block erscheint darin nach der Veröffentlichung |

Der Text eines Beitrags, seine Suche, Kommentare und Übersetzungen bleiben beim Beitrag und werden in seinem Bereich des Admin-Panels bearbeitet; das Layout speichert nur die Nummer. Ein Besucher kann keinen Beitrag lesen, der von der Veröffentlichung zurückgezogen, gelöscht oder für ihn gesperrt ist. Ein solcher Beitrag wird auf der Website nicht ausgegeben, ebenso wenig wie ein ausgeschalteter Block. Der Abschnitt verschwindet dann samt seinem Rahmen.

Die Pfeile ‹ › im Kopf der Einstellungen wechseln zum vorigen und nächsten Teil in der Reihenfolge der Struktur: Abschnitte der Seite, Menüeinträge, Blöcke nach Zonen. Ein Feld, dessen Wert von der Website abweicht, erhält neben seiner Beschriftung die Schaltfläche **Wie auf der Website zurücksetzen**: Sie stellt den veröffentlichten Wert dieses Feldes wieder her, der Schritt lässt sich rückgängig machen.

---

## 4. Seiten

Die Wahl der Seite in der oberen Leiste öffnet sie auf dem Bildschirm; die Adresse des Bildschirms merkt sich die Seite. Unter den Seiten stehen in derselben Liste die **Module** — Module und Inhaltstypen ohne eigene Seite, alphabetisch. Die Wahl öffnet die Seite des Moduls genauso wie die Schaltfläche des schwebenden Menüs auf der Website. **+ Neue Seite** — der letzte Eintrag derselben Liste, die Schaltfläche unten in den Einstellungen, wenn nichts gewählt ist, und ein Befehl der Palette — öffnet das Fenster der fertigen Seiten.

| Fertige Seite | Abschnitte |
|---|---|
| Aus einem Text | Ein Markdown-Dokument: die Zeile `# Titel` mit dem Absatz darunter — der Titelbereich, jedes `## Kapitel` mit seinem Text — ein Abschnitt „Text“ |
| Leer | Ohne Abschnitte |
| Landingpage | Titelbereich, Vorteile, Zahlen, Referenzen, Kundenstimmen, Handlungsaufruf |
| Über uns | Titelbereich, Text und Bild, Team, Zahlen, Fragen und Antworten |
| Leistungen | Titelbereich, Vorteile als Zeilen, Schritte, Tarife, Handlungsaufruf |
| Portfolio | Titelbereich, Galerie, Kundenstimmen, Handlungsaufruf |
| Kontakt | Titelbereich, Karte und Kontakte, Inhalt des Moduls „Kontaktaufnahme“ |
| Fragen und Antworten | Titelbereich, Fragen und Antworten, Handlungsaufruf |
| Neuigkeiten und Artikel | Titelbereich, Neueste Beiträge, Beitrag |
| Artikel | Titelbereich, Beitrag in voller Länge |
| Stellenangebote | Titelbereich, Text, Schritte, Handlungsaufruf |
| Videoseite | Titelbereich, Video, Text, Handlungsaufruf |
| Bald geöffnet | Titelbereich „Wir öffnen bald“, Handlungsaufruf |
| Veranstaltung | Titelbereich, Schritte des Programms, Karte und Kontakte, Handlungsaufruf |
| Visitenkarte | Eine Website auf einer Seite: Titelbereich, Vorteile, Text und Bild, Fragen und Antworten, Handlungsaufruf — mit Ankern für die Menüeinträge |

Die fertigen Seiten beschreibt das Theme der Website. Ein Abschnitt, den das Theme nicht hat, wird übersprungen. In „Neuigkeiten und Artikel“ und „Artikel“ wird der Beitrag des Abschnitts „Beitrag“ nach dem Anlegen der Seite gewählt. Bis dahin erinnert die Prüfung vor dem Veröffentlichen daran. Eine Seite aus einem Text wird im Editorfenster geschrieben. Ohne die Zeile `# Titel` wird sie nicht angelegt, und der Bildschirm antwortet „Die Seite braucht einen Titel: eine Zeile ‚# Titel‘.“ Unter dem Titel kommt nur die erste nicht leere Zeile in den Titelbereich und in die Beschreibung für Suchmaschinen, deshalb wird die Einleitung in einer Zeile geschrieben. Der übrige Text bis zum ersten `## Kapitel` und alles, was über der Zeile `# Titel` steht, kommt nicht in die Seite. Das Dokument fasst 65 535 Byte. Bei einem größeren Dokument antwortet der Bildschirm „Der Text ist länger, als dieses Feld aufnehmen kann — höchstens 64 KB.“, teilen Sie einen solchen Text deshalb auf zwei Seiten auf. Eine Seite, die mit einem Titelbereich beginnt, wird ohne Titelband angelegt. Die Adresse einer neuen Seite entsteht aus ihrem Titel und lässt sich im Feld **Adresse** ändern.

| Feld der Seite | Was es bewirkt |
|---|---|
| Titel | Der Titel der Seite und des Bandes darüber, bis zu 255 Zeichen |
| Adresse | Die Adresse der Seite auf der Website, in lateinischen Buchstaben. Kyrillische Buchstaben ersetzt das Feld durch lateinische, eine leere Adresse bildet es aus dem Titel |
| Beschreibung für Suchmaschinen, Bild für soziale Netzwerke | Beschreibung und Bild im Kopf der Seite. Die Beschreibung fasst 500 Zeichen |
| In Suchmaschinen | Die Seite für Suchmaschinen **Anzeigen** oder vor ihnen **Verbergen** |
| Für wen | „Alle Besucher“ oder „Nur angemeldete Benutzer“. Einem Gast antwortet eine gesperrte Seite mit einer Ablehnung mit dem Code 403 und einem Link zur Anmeldung |
| Titelband | Ein Band mit dem Titel über dem Inhalt |
| Seitenblöcke, Mittlere Blöcke | Dieselben zwei Felder wie beim Modul in *„Module“*. Es gibt sie nur bei der Startseite, der Seite 404 und den Seiten ohne Modul. Bei einer neuen Seite stehen beide Felder auf „Aus“ |

Die Felder **Adresse**, **Beschreibung für Suchmaschinen**, **Bild für soziale Netzwerke**, **In Suchmaschinen** und **Für wen** gibt es nur bei einer Seite mit eigener Adresse. Bei der Startseite, der Seite 404 und einer Seite mit dem Inhalt eines Moduls fehlen sie.

Die Startseite hat keine eigene Adresse und Beschreibung: Ihre Adresse ist das Stammverzeichnis der Website, die Beschreibung kommt aus *„Einstellungen“*. Eine Seite mit dem Inhalt eines Moduls antwortet unter der Adresse des Moduls. Die Spalten der Blöcke legt bei ihr das Modul selbst in seinem Formular in *„Module“* fest, ein Inhaltstyp im Formular des Typs. In den Einstellungen der Seite werden die Spalten nur angezeigt. Die Schaltfläche **Spalten des Moduls** öffnet dieses Formular. So haben die Liste eines Moduls und seine inneren Seiten dieselben Spalten. Die **Seite 404** wird bei jeder nicht gefundenen Adresse mit dem Antwortcode 404 gezeigt, solange sie einen Abschnitt hat, den der Besucher sieht. Ohne einen solchen Abschnitt zeigt die Website die gewöhnliche Fehlerseite. Die Startseite und die Seite 404 lassen sich nicht löschen, die übrigen mit dem roten Symbol **Löschen** unten in den Einstellungen der Seite.

**Kopieren** unten in den Einstellungen der Seite erstellt ihre Kopie mit allen Abschnitten, dem Titel „Kopie — …“ und einer eigenen Adresse. **Inhalt des Moduls** bleibt beim Original: Ein Modul antwortet unter einer einzigen Adresse. Die Seite 404 lässt sich nicht kopieren.

**Link zur Vorschau des Entwurfs** in der oberen Leiste öffnet das Fenster **Vorschaulink**. Das Feld **Gültig** legt die Frist fest — 1 Tag, 7 Tage oder 30 Tage, anfangs sind 7 Tage gewählt. Die Schaltfläche **Erstellen** zeigt den Link, die Frist „Gültig bis …“ und eine Schaltfläche zum Kopieren. Der Link führt zum Entwurf der geöffneten Seite, öffnet sich ohne Anmeldung im Admin-Panel und nur zum Lesen. Auf der Seite, die der Link öffnet, steht über dem Inhalt die Markierung „Entwurf: Diese Seite ist noch nicht veröffentlicht.“, auf dem Bildschirm des Baukastens fehlt sie. Ein neuer Link hebt alle früheren auf, und die Seite in der Mitte des Bildschirms erhält einen neuen. Ein abgelaufener oder aufgehobener Link antwortet „Der Vorschaulink ist abgelaufen oder ungültig. Bitten Sie den Administrator der Website um einen neuen.“

---

## 5. Menüs und Teile des Themes

Die Einstellungen eines Menüeintrags sind **Titel**, **Führt zu**, **Für wen**, **Icon** und **Neues Fenster**. **Führt zu** ist eine Seite oder ein Modul aus der Liste oder eine eigene Adresse der Website ab `/` oder `https://`. **Icon** gibt es, wenn das Theme in diesem Menü Icons zeichnet. Ein Eintrag ohne Adresse klappt nur die verschachtelten Einträge auf.

**Eintrag hinzufügen** setzt ans Ende des Menüs den Eintrag „Neuer Eintrag“. Der Chip über der Liste sagt, wie viele Ebenen das Menü hat — „Eine Ebene“ oder „Zwei Ebenen“. Verschachteln lassen sich Einträge nur in einem Menü mit zwei Ebenen, im Theme aurora ist es das „Hauptmenü“. Der erste Eintrag und ein Eintrag mit eigenen verschachtelten Einträgen lassen sich nicht verschachteln. Gezogen wird ein Eintrag nur unter seinen Nachbarn. Ein verschachtelter Eintrag bleibt innerhalb seines Eintrags.

Die Teile des Themes beschreibt das Theme selbst. Im Theme aurora sind das Logo und Zeile, das Versions-Banner, die Links der oberen Zeile, das Band vor der Fußzeile, die Kontakte, die Zeichen in der Fußzeile und die seitlichen Laschen. Farben, Schriften und Abstände sind Tokens des Themes, hier werden sie nicht geändert. Ein Zeichen in der Fußzeile des Themes aurora ist ein **Zeichen des Themes** oder ein hochgeladenes **Bild**. Ein **Zeichen des Themes** ist eines der Technologie-Logos, die das Theme selbst mitbringt. Es ist grau und beim Überfahren mit der Maus in seiner Markenfarbe. Das Feld **Beschriftung** legt den Alternativtext des Bildes und den Tooltip fest. Das Feld **Adresse** legt fest, wohin das Zeichen führt. Ohne Adresse bleibt das Zeichen ein Bild. Der Teil **Logo und Zeile** bearbeitet den Namen der Website und das Logo — dieselben Einstellungen wie in *„Einstellungen“*. Das Feld **Logo der Fußzeile** wählt ein Bild aus den Logos des Themes, unabhängig von der Kopfzeile. Mit dem Wert „Keine“ bleibt in der Fußzeile nur die Zeile. Die Listen der Teile sind begrenzt. In die obere Zeile passen 10 Links, in die Fußzeile 6 Zeichen, an die Seite 2 Laschen.

> [!TIP]
> Die Werte der Teile des Themes werden nach Schlüsseln gespeichert, deshalb gehen sie beim Wechsel des Themes nicht verloren: Ein anderes Theme gibt die Teile aus, die es beschreibt.

---

## 6. Blöcke

Ein Block im Baukasten ist eine Zeile aus *„Blöcke und Banner“* mit den Feldern ihres Bildschirms. Das sind der Titel, die Art (Datei, HTML oder RSS) und ihr Feld, die Position und „Block in den Modulen anzeigen“. Die übrigen Felder sind das Einschalten, die Dauer und die Aktion danach, die Sprache und „Wer kann es anschauen?“ Änderungen, neue und gelöschte Blöcke warten zusammen mit dem Entwurf auf die Veröffentlichung. Bei einem Systemblock (Administration, Benutzerblock) ändert sich die Art nicht, und löschen lässt er sich nicht: nur ausschalten. Die Einstellungen des Feeds `node.php` und alles andere, was hier fehlt, bearbeitet *„Blöcke und Banner“* — der Link unten in den Einstellungen des Blocks.

**Block hinzufügen** legt einen Block „Neuer Block“ der Art HTML an. Er kommt als letzter in die Zone „Rechts“, ist ausgeschaltet und mit „In allen Modulen“ markiert. Füllen Sie **Inhalt** aus und schalten Sie den Block ein. Der Titel eines Blocks fasst 60 Zeichen. **Dauer, in Tagen** nimmt eine Zahl von 0 bis 3650 an, und 0 bedeutet ohne Begrenzung. Das Menü „…“ der Zeile eines Blocks schaltet ihn ein, aus und löscht ihn. Den Link **In „Blöcke und Banner“ öffnen** hat ein neuer Block bis zur Veröffentlichung nicht.

---

## 7. Veröffentlichung und Verlauf

Die Schaltfläche **Veröffentlichen** öffnet das Fenster **Vor dem Veröffentlichen**, und dieses überträgt den Entwurf mit einer Aktion auf die Website: das Layout `config/layout.php`, die Adressen der Seiten und die Zeilen in *„Blöcke und Banner“*. Entweder wird alles geschrieben oder nichts. Die Schaltfläche ist inaktiv, solange der Entwurf mit der Website übereinstimmt.

Im Fenster gibt es zwei Listen, und jede Zeile führt zu ihrer Stelle:

* **Was sich ändert** — neue, geänderte und gelöschte Seiten, Abschnitte, Menüeinträge und Blöcke, geänderte Teile des Themes und die Reihenfolge der Abschnitte und Einträge;
* **Hinweise** — das, worüber ein Besucher stolpern wird.

| Hinweis | Wann |
|---|---|
| Die Website hat keine solche Adresse | Der Link eines Feldes oder ein Link im Markdown-Text führt zu einer Adresse, auf die die Website nicht antwortet. Es ist keine Seite des Baukastens, kein Modul, keine andere Adresse, die die Website einer ihrer Seiten zuordnet, und keine hochgeladene Datei |
| Die Seite hat keinen solchen Anker | Ein Link `#anker` im Markdown-Text führt zu einem Anker, den kein Abschnitt der Seite hat |
| Das Bild hat keine Beschreibung | Ein Bild eines Abschnitts oder des Textes ohne Beschreibung, beim Zeichen in der Fußzeile ein Zeichen ohne Beschriftung. Die Beschreibung lesen Suchmaschinen und Screenreader. Bei einem schmückenden Bild darf die Beschreibung leer bleiben |
| Das Bild wiegt mehr als 500 KB | Die Bilddatei unter den hochgeladenen Dateien ist größer als 500 KB |
| Leere Überschrift, kein einziges Element | Der Abschnitt hat nichts zu zeigen; beim Abschnitt „Beitrag“ ist eine leere Überschrift kein Hinweis — er übernimmt den Titel des Beitrags |
| Kein Video angegeben, eine Einbettung braucht eine Adresse `https://` | Der Abschnitt „Video“ ohne Videoclip, „Einbettung“ ohne sichere Adresse |
| Der Anker kommt mehrfach vor, die Daten sind vertauscht, der Anzeigezeitraum ist vorbei, auf keinem Gerät sichtbar, verborgen | Auf der Website sieht man den Abschnitt nicht oder an der falschen Stelle |
| Die Adresse ist belegt, keine Beschreibung für Suchmaschinen | Eine Seite des Baukastens |
| Die Schaltfläche führt nirgendwohin | Die Schaltfläche eines Abschnitts oder eines Tarifs hat eine Beschriftung, aber keine Adresse: Eine solche Schaltfläche sieht der Besucher nicht |
| Eintrag ohne Titel, der Eintrag führt nirgendwohin | Ein Menüeintrag |
| Der Block hat keinen Inhalt, der Text des Blocks passt nicht hinein, keine Feed-Adresse | Ein HTML- oder RSS-Block |
| Kein Beitrag gewählt oder er ist nicht veröffentlicht | Der Abschnitt „Beitrag“ ohne Beitrag oder mit einem Beitrag, den es auf der Website nicht gibt |
| Kein Block gewählt oder er wurde gelöscht, der Block ist aus | Der Abschnitt „Block der Website“, der nichts zu zeigen hat |

Hinweise verhindern die Veröffentlichung nicht, außer drei Hinweisen zu Blöcken: ein Block ohne Inhalt, ein Text des Blocks, der nicht hineinpasst, und ein RSS-Block ohne Feed-Adresse. Ein solcher Block stoppt die Veröffentlichung. Sie stoppt auch ein Block ohne Titel oder mit einem Feed, der sich nicht lesen lässt: Darüber informiert eine Benachrichtigung. Bei den übrigen Hinweisen heißt die Schaltfläche **Trotzdem veröffentlichen**. Das Feld **Anmerkung** — bis zu 120 Zeichen darüber, was getan wurde; `Eingabe` darin veröffentlicht, und die Anmerkung bleibt im Verlauf. **Alle Änderungen verwerfen** links unten im Fenster macht den Entwurf so, wie die Website gerade ist; das ist ein Schritt, er lässt sich rückgängig machen. Ohne Veröffentlichung öffnet dasselbe Fenster die Schaltfläche **Vor dem Veröffentlichen prüfen**.

Beim Veröffentlichen:

* Eine neue Seite erhält eine Adresse. Ist die Adresse belegt oder stimmt sie mit einem Modul oder einer Dienstadresse überein, wird eine Nummer angehängt, und das Feld **Adresse** zeigt die Adresse, die die Seite erhalten hat.
* Die alte Adresse einer umbenannten Seite antwortet mit einer Weiterleitung auf die neue.
* Die Adresse einer gelöschten Seite antwortet mit einer Fehlerseite mit dem Code 410, und eine neue Seite erhält sie nicht.
* Der Name der Website und das Logo werden gleich nach der Veröffentlichung in *„Einstellungen“* geschrieben. Ist dieses Schreiben fehlgeschlagen, bleiben sie im Entwurf, und eine Benachrichtigung sagt das.

Nach der Veröffentlichung stimmt der Entwurf mit der Website überein, und die Schritte zurück beginnen von vorn.

| Veröffentlichung gestoppt | Warum |
|---|---|
| Der Block wurde in *„Blöcke und Banner“* geändert | Die Zeile des Blocks wurde dort geändert oder gelöscht, nachdem der Entwurf sie berührt hatte. Die Website bleibt unverändert. Prüfen Sie den Block und veröffentlichen Sie erneut |
| Der Block wurde nicht gespeichert | Der Block wird nach denselben Regeln geschrieben wie in *„Blöcke und Banner“*. Ohne Titel, ohne Inhalt, mit einem Text, der größer ist als das Feld, oder mit einem Feed, der sich unter der neuen Adresse nicht lesen lässt, wird er nicht gespeichert. Die Benachrichtigung nennt den Block und den Grund, die Website bleibt unverändert |
| Die Website wurde nach dem Öffnen des Bildschirms geändert | Das Layout der Website hat jemand anderes geschrieben. Die Benachrichtigung nennt, wer und wann; die nächste Veröffentlichung ersetzt die Website durch den Entwurf |
| Die Adresse der Seite wurde nicht geschrieben | Die Website hat die Adresse nicht angenommen: Alle Varianten mit Nummer sind belegt, oder das Schreiben in die Datenbank ist fehlgeschlagen. Die Website bleibt unverändert |
| Die Veröffentlichung wurde nicht geschrieben | Das Schreiben ist aus einem anderen Grund fehlgeschlagen. Die Website bleibt unverändert, den Grund nennt das Protokoll der Website |

Der Entwurf ist für alle Administratoren derselbe. Wurde der Entwurf in einem anderen Fenster oder von einem anderen Administrator geändert, wird die Änderung aus diesem Fenster nicht geschrieben. Die Benachrichtigung nennt, wer den Entwurf wann geändert hat, und der Bildschirm zeigt diese Änderungen. Danach lässt sich die Aktion wiederholen.

Das Fenster **Verlauf der Veröffentlichungen** bewahrt die zehn letzten Veröffentlichungen mit Datum, Anmerkung, Autor und der Zahl der Seiten, Abschnitte und Blöcke auf. Die Markierung „Jetzt auf der Website“ steht bei der Fassung, die mit der Website übereinstimmt. **In den Entwurf zurückholen** macht Layout, Blöcke, Namen der Website und Logo des Entwurfs so, wie sie in dieser Fassung waren. **Einen Abschnitt zurückholen** klappt die Abschnitte der Fassung auf. Der gewählte Abschnitt kehrt an seine Stelle zurück, wenn die Seite ihn noch enthält, sonst an die frühere Stelle in der Reihenfolge der Seite. Einen Abschnitt einer Seite, die es im Entwurf nicht gibt, kann man so nicht zurückholen. Holen Sie dann die ganze Fassung zurück. Beide Aktionen sind ein Schritt, er lässt sich rückgängig machen. Auf die Website kehrt die Fassung nach der Veröffentlichung zurück.

> [!WARNING]
> Hat die Datenbank die Veröffentlichung nicht bestätigt, schickt die Benachrichtigung Sie zu *„Einstellungen“*. Öffnen Sie den Bereich und klicken Sie in der Warnung oben auf den Link **Konfiguration wiederherstellen**: Er öffnet den Reiter „Wiederherstellung“. Solange der Vorgang nicht zu Ende geführt ist, werden keine Einstellungen gespeichert. Zu Ende führt ihn die Schaltfläche **Konfiguration wiederherstellen** unter der Tabelle auf diesem Reiter.

---

## 8. Schritte und Befehle

| Tasten | Was sie bewirken |
|---|---|
| `Strg` + `Z` | Schritt rückgängig machen |
| `Strg` + `Umschalt` + `Z`, `Strg` + `Y` | Schritt wiederholen |
| `Strg` + `D` | Den gewählten Abschnitt duplizieren |
| `Alt` + `↑`, `Alt` + `↓` | Den gewählten Abschnitt nach oben oder unten verschieben |
| `Entf` | Den gewählten Abschnitt löschen; zurück holt ihn `Strg` + `Z` oder **Rückgängig** in der Benachrichtigung |
| `Strg` + `K` | Alle Befehle |
| `Strg` + `Alt` + `P` | Vorschau im Vollbild |
| `Strg` + `Eingabe` | Den Text im Editorfenster speichern |
| `Esc` | Ein Fenster schließen, die Vorschau verlassen, die Auswahl aufheben; beim Bearbeiten eines Textes auf der Seite den vorigen Text wiederherstellen |

Die Tasten wirken auch dann, wenn der Cursor auf der Seite in der Mitte steht. Solange ein Fenster offen ist, wirken von diesen Tasten nur `Esc` und im Editorfenster `Strg` + `Eingabe`. In einem Feld der Einstellungen beziehen sich `Strg` + `Z`, `Strg` + `D`, `Entf` und die Pfeile mit `Alt` auf das Feld und nicht auf den Abschnitt.

Die Schritte werden im Entwurf gespeichert: die letzten 50, einer pro Änderung. Löschen und Verbergen bieten **Rückgängig** direkt in der Benachrichtigung an. Ein falscher Wert eines Feldes wird nicht angenommen: Die Benachrichtigung nennt das Feld, und das Feld kehrt zum vorigen Wert zurück.

Die Palette **Alle Befehle** sucht in Befehlen, Typen von Abschnitten, Abschnitten der Seite, Teilen des Themes und Menüs und Seiten der Website. Die erste Gruppe der Palette, „Aktionen“, sammelt die Befehle des Bildschirms. Das sind **Schritt rückgängig**, **Schritt wiederholen**, **Veröffentlichen**, **Vor dem Veröffentlichen prüfen**, **Verlauf der Veröffentlichungen**, **Als Gast ansehen**, **Link zur Vorschau des Entwurfs**, die Vorschau und **Hilfe**. Dort stehen auch **Abschnitt hinzufügen**, **Neue Seite**, **Block hinzufügen**, die Reiter der Struktur, die Breite der Seite, **Einstellungen** und **Website öffnen**. Die Zeile „Hinzufügen: Titelbereich“ setzt einen Abschnitt wie eine Karte der Bibliothek. Die Gruppe „Ganze Website“ öffnet einen Teil des Themes oder ein Menü auf ihrem Reiter.

---

## 9. Was anderswo eingestellt wird

Das Fenster **Einstellungen** zeigt auf dem Reiter **Datei** die veröffentlichte Datei `config/layout.php` — nur zum Lesen: Den Entwurf bearbeitet der Baukasten, auf die Website kommt er durch die Veröffentlichung.

Unten im Fenster wird das Layout zwischen Websites übertragen:

* **Datei herunterladen** speichert das Layout des Entwurfs (Teile des Themes, Menüs, Seiten mit Abschnitten) in eine JSON-Datei mit dem Namen `layout-JJJJ-MM-TT.json`.
* **Datei hochladen** übernimmt eine solche Datei in einem Schritt in den Entwurf, er lässt sich rückgängig machen. Die Datei muss die Endung `.json` haben und bis zu 1 MB groß sein. Jeder Wert wird genauso geprüft wie in den Einstellungen. Eine Datei mit einem Abschnitt, den das Theme nicht hat, oder mit einem Wert, der die Prüfung nicht besteht, wird nicht angenommen, und die Benachrichtigung nennt, was nicht stimmt. Sie nennt bis zu fünf Stellen. Eine fremde JSON-Datei lehnt der Bildschirm ab, er antwortet „Das ist keine Datei des Website-Baukastens.“ Blöcke, Name der Website und Logo überträgt die Datei nicht. Sie bleiben bei der Website. Auf die Website kommt das hochgeladene Layout durch die Veröffentlichung.

> [!NOTE]
> Hochgeladen wird nur JSON. Eine PHP-Datei wird nicht angenommen: Das wäre Code, den die Website ausführt.

Eigene Einstellungen hat der Baukasten nicht — der Reiter **Links** führt dorthin, wo sie liegen:

| Bereich | Was dort ist |
|---|---|
| *„Datei-Manager“* | Bilder und Dateien der Abschnitte, die Zeile `layout` und der Ordner `uploads/layout/`. Hochladen dürfen nur Administratoren |
| *„Editor“* | Die Zeile öffnet den Bereich *„Administration“*. Mit welchem Editor die Markdown-Texte geschrieben werden, legt das Feld *Editor* des Profils fest. Dasselbe ändert das Fenster *Optionen* |
| *„Einstellungen“* | Name der Website und Logo |
| *„Blöcke und Banner“* | Inhalt der Blöcke |
| *„Module“* | Spalten der Blöcke auf den Seiten der Module |
