# Admin Panel

Diese Seite beschreibt, was auf allen Bildschirmen des Admin-Panels gleich ist. Das sind die Kopfzeile und das Menü, das Fenster „Optionen“, der Schnellzugriff Strg+K, die Glocke, das Ende der Sitzung, das schwebende Menü, die Listen und die Formulare. Sie öffnet der Menüpunkt **Hilfe** im Fenster „Optionen“ und in Strg+K.

Wenn Ihnen SLAED CMS hilft, können Sie [dem Projekt auf GitHub einen Stern geben](https://github.com/SLAED-CMS/SLAED).

> [!TIP]
> Fast alles hier funktioniert mit der Tastatur. Eine Übersicht der Tasten steht am Ende der Seite.

---

## 1. Womit beginnen

Das Admin-Panel besteht aus Bereichen. Sie stehen im Menü links und als Karten auf der Startseite, in drei Gruppen:

* **Administrator** — die Bereiche des Systems selbst. Das sind „Einstellungen“, „Website-Baukasten“, „Blöcke und Banner“, „Module“, „Kategorien“, „Kommentare“, „Administration“, „Benutzergruppen“, „Zusätzliche Felder“ und „Sicherheit“. Dazu gehören auch „Datenbank“, „Updates“, „Scheduler“, „Mail“, „Private Nachrichten“, „Favoriten“, „Bewertungen“, „Statistik“, „Monitoring“, „Protokolle“, „Datei-Manager“ und „Spracheditor“.
* **Module** — die Module der Website, die einen eigenen Bereich im Admin-Panel haben, zum Beispiel „Benutzer“, „Inhalte“ und „Forum“.
* **Inhaltstypen** — „Neuigkeiten“, „Dateien“, „Fragen und Antworten“ und die Typen, die Sie angelegt haben. Ein Menüpunkt öffnet die Liste der Beiträge dieses Typs.

Im Admin-Panel arbeiten zwei Arten von Administratoren. Der **Administrator mit vollem Zugriff** sieht alle drei Gruppen. Der **Moduladministrator** sieht nur die Module und Inhaltstypen, die für ihn im Bereich „Administration“ ausgewählt sind. Die Gruppe „Administrator“ hat er nicht.

Die ersten Schritte auf einer neuen Website:

1. **Einstellungen** — Name und Adresse der Website, Sprache, Theme.
2. **Module** — welche Module der Website eingeschaltet sind und wer sie sieht.
3. **Inhalte** und **Kategorien** — die Inhaltstypen und ihre Rubriken.
4. **Blöcke und Banner** und **Website-Baukasten** — was in den Spalten und auf den Seiten der Website steht.
5. **Sicherheit** — die Anmeldung im Admin-Panel, die Sperrungen und die Prüfung auf Roboter.

Jeder Bereich hat seine eigene Hilfe. Sie öffnet der Menüpunkt **Hilfe** im Menü „…“ des Bereichs oder der Reiter „Hilfe“ in seiner Kopfzeile.

---

## 2. Kopfzeile und Menü

* Das **Logo** führt zur Startseite des Admin-Panels. Der erste Druck auf Tab auf der Seite zeigt den Link „Zum Inhalt springen“. Er überspringt die Kopfzeile und das Menü.
* **Links der Kopfzeile** beim Administrator mit vollem Zugriff — „Home“, „Blöcke und Banner“, „Module“, „Kategorien“, „Website“, „Profil“ und „Abmelden“. Ein Moduladministrator sieht eine Begrüßung mit seinem Namen, „Home“, „Website“, „Profil“ und „Abmelden“. „Website“ und „Profil“ öffnen sich in einem neuen Tab.
* Das **Menü der Bereiche** links markiert den Bereich, in dem Sie sich befinden. Das Feld **Bereich finden** über dem Menü grenzt die Liste während der Eingabe ein. Es sucht nach dem Namen und nach dem Schlüssel des Bereichs, und wenn nichts gefunden wurde, antwortet das Menü „Kein Bereich gefunden.“ Ein Klick auf die Überschrift eines Menüblocks klappt den Block ein und auf. Die Zahl am Menüpunkt ist die Warteschlange des Bereichs (neue Benutzer, Kommentare oder Beiträge zur Prüfung). Bei null fehlt sie.
* Das **Menü „…“** an einem Menüpunkt und an einer Karte der Startseite öffnet sich per Klick oder mit der Taste Eingabe. Seine Menüpunkte sind Symbole, der Name jedes Menüpunkts steht im Tooltip. Ein Administrator mit vollem Zugriff sieht „Volle Bearbeitung“ (das Formular des Moduls im Bereich „Module“), „Einstellungen“, „Kategorien“, „Auf der Website ansehen“ und „Hilfe“. Dort stehen auch „Im schwebenden Menü anheften“ und „Deaktivieren“ oder „Aktivieren“. „Einstellungen“ und „Kategorien“ gibt es nur bei einem Modul mit Einstellungen und mit Kategorien, „Auf der Website ansehen“ nur bei einem eingeschalteten Modul der Website. Ein Moduladministrator sieht nur das Anheften. Im geschlossenen Zustand ist das ein einziger Halt der Tab-Taste, die Menüpunkte selbst sind erst nach dem Öffnen erreichbar. Das Ausschalten eines Moduls aus dem Menü geschieht sofort, an den Server geht es nach 10 Sekunden — bis dahin nimmt es „Rückgängig“ in der Benachrichtigung zurück. Ein ausgeschalteter Bereich verschwindet aus dem Menü und von der Startseite, wieder eingeschaltet wird er im Bereich „Module“.
* **Reihenfolge der Bereiche.** Beim Überfahren mit der Maus erscheint an der Stelle des Symbols eines Menüpunkts ein Griff: An ihm wird der Bereich in seinem Block nach oben oder unten gezogen: „Administrator“, „Module“ oder „Inhaltstypen“. Die Reihenfolge wird sofort gespeichert und gilt für Sie in diesem Browser: im Menü, in den Karten der Startseite und in der Liste **Alle Bereiche des Panels** des schwebenden Menüs auf der Website. Ein Klick auf den Griff öffnet den Bereich wie ein Klick auf das Symbol. Im eingeklappten Menü gibt es keinen Griff.
* **Eingeklapptes Menü.** Die Schaltfläche „Menü einklappen“ neben dem Feld **Bereich finden**, die Taste `[` oder die Zeile „Menü einklappen“ in Strg+K klappen das Menü zu einer schmalen Spalte aus Symbolen ein. Ein erneuter Druck klappt es wieder auf. Im eingeklappten Menü bewegen die Pfeiltasten nach oben und unten über die Symbole. Der Zustand wird für diesen Browser gespeichert.
* **Auf dem Smartphone** ist das Menü eine ausfahrende Leiste hinter der Schaltfläche „Menü“; solange sie offen ist, ist die übrige Seite nicht bedienbar, Esc schließt sie.
* Der **Titel des Browser-Tabs** nennt den Bereich und den geöffneten Reiter, zum Beispiel „Kommentare - Moderation - Administrator - Website“.

---

## 3. Optionen

Die Schaltfläche **Optionen** in der Kopfzeile öffnet das Fenster mit den Einstellungen des Administrators. Jede Zeile wirkt sofort, ohne Neuladen; nur die Sprache lädt die Seite neu.

* **Theme** — hell, systemabhängig (wie im Betriebssystem) oder dunkel.
* **Bewegung** — „Aus“ schaltet alle Animationen und Übergänge des Admin-Panels ab: das Laufen der Ziffern, den Glanz auf den Karten, das Licht am Rahmen, die Kreise beim Klicken. Die Ziffern springen dann sofort auf den neuen Wert. Ist im System „Bewegung reduzieren“ eingeschaltet, verhält sich das Admin-Panel auch ohne diese Einstellung so.
* **Ton** — die Klänge des Admin-Panels (Abschnitt 10). Standardmäßig eingeschaltet.
* **Bildschirmschoner** — nach wie vielen Minuten Leerlauf der Bildschirmschoner erscheint (Abschnitt 11): aus, 1, 5 oder 15 Minuten; standardmäßig 1 Minute.
* **Schwebendes Menü** und **Menü auf der Website** — ob das schwebende Menü (Abschnitt 8) im Admin-Panel und auf der Website erscheint, jeweils getrennt. Ohne schwebendes Menü steht der Block „Administration“ mit seinen eigenen Links und der „Beobachtung“ in der linken Spalte jeder Seite des Admin-Panels, nicht nur der Startseite.
* **Menüposition** — an welchen Rand des Bildschirms das schwebende Menü gestellt wird. Das Menü lässt sich oben, rechts, unten oder links platzieren. „Frei“ erscheint von selbst, wenn das Menü gezogen wurde. Solange kein Rand gewählt ist, steht das Menü unten. Am linken und am rechten Rand steht es senkrecht.
* **Editor** — der Texteditor, mit dem Sie im Admin-Panel schreiben.
* **Sprache** — die Sprache des Admin-Panels; nur auf einer mehrsprachigen Website vorhanden.

Design, Bewegung, beide Menüs, das eingeklappte Menü der Bereiche, Ansicht und Zeilenzahl der Listen, die Anheftungen und die Reihenfolge der Bereiche im Menü werden in einem Cookie gespeichert. Das ist das Gedächtnis dieses Browsers für diese Website. Sie wirken in diesem Browser ab dem ersten Zeichnen der Seite. Nach dem Löschen der Browserdaten kehren sie zu den Anfangswerten zurück. Ton, Bildschirmschoner, die Stelle des schwebenden Menüs und die Sortierung der Listen werden im Browser selbst gespeichert und wirken auf einem anderen Gerät nicht. Der Editor wird im Konto des Administrators gespeichert.

Unten im Fenster steht der Link **Hilfe** zu dieser Seite.

---

## 4. Schnellzugriff (Strg+K)

Strg+K (auf dem Mac Cmd+K) öffnet das Fenster des Schnellzugriffs auf jedem Bildschirm, außer wenn ein anderes Fenster offen ist. Tippen Sie einen Teil des Namens ein, und die Zeilen werden während der Eingabe eingegrenzt. Die Pfeiltasten wählen aus, Eingabe führt aus, Esc schließt. Dasselbe Fenster öffnen die Schaltfläche „Schnellzugriff“ neben dem Feld **Bereich finden** und das Symbol „Schnellzugriff“ des schwebenden Menüs im Admin-Panel. Passt nichts, antwortet das Fenster „Nichts gefunden“.

* **Aktionen** — das Menü ein- oder aufklappen, die drei Modi des Designs, die Bewegung, das Fenster „Optionen“, diese Hilfe.
* **Bereiche** — alle Bereiche, die Ihnen offenstehen.
* **Einstellungen** — nur auf einer Seite mit dem Feld „Einstellung finden“. Ein solches Feld gibt es in „Einstellungen“ und auf dem Reiter „Transport“ des Bereichs „Mail“. Hier steht jedes Feld des Formulars, die Auswahl öffnet seinen Reiter und setzt den Cursor in das Feld.

---

## 5. Glocke und „Erfordern Aufmerksamkeit“

Die **Glocke** in der Kopfzeile zeigt, wie viel insgesamt auf eine Entscheidung wartet. Beim Überfahren mit der Maus oder per Klick zeigt sie die Warteschlangen nach Bereichen. Das sind neue Benutzer, Kommentare zur Prüfung, Beiträge zur Prüfung jedes Typs und die Warteschlange des Supports. Ein Menüpunkt öffnet die Liste der Warteschlange. In der Glocke stehen nur Warteschlangen, in denen jemand wartet, die längste oben. Wartet niemand, antwortet sie „Keine Information“.

Auf der Startseite stehen dieselben Warteschlangen als Block **Erfordern Aufmerksamkeit** in der Spalte. Im Block sind alle Warteschlangen zu sehen, die leeren stehen unten. Die Zahlen aktualisieren sich selbst im Intervall „Benachrichtigungen“ aus „Einstellungen“ (standardmäßig einmal pro Minute), auch in einem verborgenen Tab. Solange der Tab verborgen ist, steht die Zahl der neuen Eingänge in Klammern in seinem Titel und verschwindet, wenn Sie zu ihm zurückkehren.

Kommentare sieht nur ein Administrator mit vollem Zugriff. Ein Moduladministrator sieht die Warteschlangen seiner Module. Eine leere Warteschlange meldet in der Liste des Bereichs „Alles geprüft: Die Warteschlange ist leer.“

---

## 6. Ende der Sitzung

Die Sitzung des Administrators endet, wenn es im Admin-Panel länger als die Leerlaufgrenze keine Aktion gab. Die Grenze legt das Feld „Leerlaufgrenze der Administratorsitzung“ im Bereich „Sicherheit“ → „Einstellungen“ fest (standardmäßig 60 Minuten); es gilt der kleinere Wert aus ihm und der Lebensdauer der PHP-Sitzung.

* Eine Aktion ist jede Anfrage des Admin-Panels, zum Beispiel ein Seitenwechsel, ein Speichern oder eine Aktion in einer Liste. Die Polling-Anfragen der Glocke, des Cockpits und des Fensters „Beobachtung“ verlängern die Sitzung nicht, deshalb hält ein offener und vergessener Tab sie nicht ewig. Das Ansehen von Seiten der Website verlängert die Sitzung ebenfalls nicht.
* Zwei Minuten vor dem Ende erscheint das Fenster **Die Sitzung läuft ab** mit einem Countdown. Bei einer Frist unter vier Minuten erscheint das Fenster nach der Hälfte der Frist. **Sitzung verlängern** beginnt die Frist neu, **Abmelden** beendet die Sitzung sofort. Nicht gespeicherte Änderungen eines Formulars gehen am Ende der Sitzung verloren.
* Bei null wechselt die Seite zum Anmeldeformular. Nach der Anmeldung öffnet das Admin-Panel denselben Bereich, in dem die Sitzung endete, auch nach einem falschen Passwort. Der Countdown wird zwischen den Tabs abgeglichen: Eine Aktion in einem Tab verlängert auch die übrigen.
* Das Anmeldeformular fragt nach „Nickname“ und „Passwort“ und zeigt bei eingeschalteter Prüfung auf Roboter auch diese an. Ein falscher Name oder ein falsches Passwort ergeben die Antwort „Login fehlerhaft! Bitte noch einmal versuchen...“ Nach fünf Fehlversuchen von einer Adresse für einen Namen oder dreißig für beliebige Namen antwortet das Formular „Zu viele Fehlversuche. Bitte versuchen Sie es in 15 Minuten erneut.“

---

## 7. Startseite

Oben auf der Startseite stehen Meldungen. Ein Administrator mit vollem Zugriff sieht die Meldung über eine neue Version von SLAED CMS mit Links zur Seite der Version und zum Bereich „Updates“. Behebt die Version Sicherheitslücken, ist die Meldung rot. Darunter folgen die Notizen des Update-Servers, jede entfernt die Schaltfläche **Ausblenden**. Weiter unten stehen die „Notizen des Administrators“ aus „Einstellungen“, sie sehen alle Administratoren.

Über den Karten der Module steht beim Administrator mit vollem Zugriff das **Cockpit** „Systemzustand“. Es enthält vier Ringe, die Lampe des Gesamtsignals, eine Zeile mit Ziffern und das Symbol der Aktualisierung, den „Live-Chip“. Beim Überfahren mit der Maus zeigt er den Zustand „Live“ oder „Pausiert“, das Intervall und die Zeit der letzten Aktualisierung. Die Schaltfläche „Pause“ darin hält die Aktualisierung an, „Fortsetzen“ nimmt sie wieder auf. Die Lampe und ihre sechzehn Prüfungen kommen mit der Seite. Die Ringe kommen mit der ersten Polling-Anfrage gleich nach dem Laden und danach im Intervall „Live-Blöcke des Panels“ (standardmäßig 10 Sekunden), solange der Tab offen ist. Was jeder Ring und jedes Signal bedeutet, erklärt die Hilfe des Bereichs „Monitoring“.

Die Lampe ist eine gläserne Scheibe, um die ein Komet in der Farbe des Zustands läuft. Darin stehen drei Zeilen. Das sind ein Zeichen und die Zahl der bestandenen Prüfungen von sechzehn, ein Streifen aus sechzehn Strichen (einer pro Prüfung) und das Wort des Zustands. Das Wort ist dasselbe wie in der Zeile über den Ringen. Eine bestandene Prüfung ist ein kurzer Strich, eine Prüfung mit Beanstandung steht als hoher Strich in ihrer Farbe; beim Überfahren mit der Maus nennt der Strich seine Prüfung und ihren Befund. Ein Klick auf die Lampe öffnet die Liste der Beanstandungen mit Links zu den Bereichen.

Bringt eine Polling-Anfrage eine Änderung, leuchten die Zahl der bestandenen Prüfungen und der Strich, dessen Stufe sich geändert hat, kurz auf, und die Farbe der Lampe geht weich in die neue über. Die Pause des Live-Chips hält den Kometen und den Lauf über die Striche an: Eine unbewegte Lampe bedeutet, dass die Ziffern nicht aktualisiert werden. Ist die Momentaufnahme des Servers älter als drei Polling-Intervalle (standardmäßig 30 Sekunden), verblasst die Lampe zusätzlich — die Ziffern sind veraltet, obwohl das Polling läuft.

| Zustand | Wann | Lampe |
|---|---|---|
| Stabiler Zustand | alle Prüfungen bestanden | grün, der Komet läuft ruhig |
| Erfordert Aufmerksamkeit · N | es gibt Warnungen | gelb, der Komet ist schneller, die Lampe pulsiert |
| Störung · N | es gibt mindestens eine Störung | rot, der Komet rennt, die Fläche des Cockpits blitzt auf |
| Flaute | alle Prüfungen bestanden, aber in der letzten Stunde kamen weniger als 20 Aufrufe auf die Website (laut Statistik) | blau, der Komet ist langsam, die Striche liegen |

Eine Prüfung, deren Job im Scheduler noch nie gelaufen ist, ergibt einen blauen Strich „wartet auf den ersten Lauf“ und ändert den Zustand der Lampe nicht. So ist es bei der Sicherung und der Selbstprüfung gleich nach der Installation.

„Flaute“ hängt nicht von der Tageszeit ab: Sie tritt ein, wenn die Website leer ist. Zählt das Modul der Statistik keine Besuche, gibt es keine Flaute.

Darunter folgen die Karten zweier Gruppen: „Administrative und System-Steuerungsmodule“ (nur beim Administrator mit vollem Zugriff) und „Benutzer- und öffentliche Website-Module“. Ein Klick auf die Überschrift einer Gruppe klappt sie ein und auf. Auf einer Karte stehen der Name, der Schlüssel des Moduls und wer das Modul auf der Website sieht: „Alle Besucher“, „Nur angemeldete Benutzer“ oder „Nur Administratoren“. Die Lampe am Symbol zeigt, ob das Modul eingeschaltet ist, ihr Tooltip lautet „Aktiv“ oder „Inaktiv“. Das Feld **Bereich finden** über den Karten grenzt sie während der Eingabe ein, „…“ einer Karte ist dasselbe Menü wie an einem Menüpunkt. In der Spalte stehen die Blöcke „Erfordern Aufmerksamkeit“ und „Administration“ (diesen beschreibt die Hilfe des Bereichs „Blöcke und Banner“).

Der Bereich eines Moduls, dessen Tabellen nicht installiert sind, zeigt statt seines Bildschirms die Meldung „Die Tabellen dieses Moduls sind nicht installiert: Öffnen Sie ‚Module‘ und wählen Sie ‚Datenbanktabellen installieren‘ in der Zeile des Moduls.“

Unter den Modulen der Website steht der Block **Inhaltstypen der Website aus dem Modul „Inhalte“**: „Neuigkeiten“, „Dateien“, „Fragen und Antworten“ und die Typen, die Sie im Bereich „Inhalte“ angelegt haben. Derselbe Block steht im Menü links nach „Module“ und als Gruppe in der Liste **Alle Bereiche des Panels** auf der Website. Eine Karte öffnet die Liste der Beiträge des Typs, ihre Zahl ist die Warteschlange des Typs: Beiträge zur Prüfung, beim Support die Anfragen, die auf eine Antwort warten. Im „…“ stehen das Bearbeiten des Typs, seine Kategorien, die Website, die Hilfe von „Inhalte“ und das Anheften. Ein- und ausgeschaltet wird ein Typ auf dem Reiter „Typen“ des Bereichs „Inhalte“. Ein Moduladministrator sieht nur die Typen, die er moderiert.

---

## 8. Schwebendes Menü

Eine schmale schwebende Leiste am Rand des Bildschirms, dieselbe im Admin-Panel und auf der Website. Auf der Website sieht sie nur ein angemeldeter Administrator.

* Das **SLAED-Zeichen** führt zur Startseite des Admin-Panels. Auf der Website steht darauf die Gesamtzahl der Wartenden in allen Warteschlangen.
* **Diese Seite im Panel** (nur auf der Website) — die Bearbeitung des geöffneten Beitrags, wenn Sie ihn bearbeiten dürfen, sonst der Bereich der Beiträge seines Typs oder der Bereich des Moduls der Seite.
* **Website-Baukasten** (Administrator mit vollem Zugriff) öffnet den Bereich „Website-Baukasten“.
* **Angeheftete Bereiche** — bis zu acht. Einen Bereich heftet der Menüpunkt **Im schwebenden Menü anheften** in seinem „…“ im Menü oder auf der Karte der Startseite an. Auf der Website heftet ihn der Stern in der Liste **Alle Bereiche des Panels** an. Die Liste der Anheftungen ist für Admin-Panel und Website gemeinsam. „Rückgängig“ in der Benachrichtigung stellt die bisherige Liste wieder her. Bei einem angehefteten Bereich heißt derselbe Menüpunkt „Vom schwebenden Menü lösen“. Einen neunten Bereich nimmt das Menü nicht an und antwortet „Das schwebende Menü hält schon 8 Bereiche. Lösen Sie einen davon, um einen neuen hinzuzufügen.“
* **Schnellzugriff** (im Admin-Panel) öffnet das Fenster Strg+K.
* **Warteschlange** (auf der Website) — Symbole der Warteschlangen, in denen jemand wartet, höchstens vier. Die Zahlen sind dieselben wie bei der Glocke und aktualisieren sich selbst.
* **Alle Bereiche des Panels** (auf der Website) — die Bereiche, die Ihnen offenstehen, in denselben Gruppen wie im Menü des Admin-Panels. Das Feld „Bereich finden“ grenzt die Liste ein.
* **Ring der „Beobachtung“** (Administrator mit vollem Zugriff) öffnet das Fenster „Beobachtung“. Dort stehen auch **Eigene Links** aus dem Block „Administration“ und **Abmelden**. Den Ring gibt es nicht, solange in „Einstellungen“ die Sitzungen der Besucher ausgeschaltet sind.
* **Karte des Administrators** (Symbol mit Ring) — Name und Rolle, die aktuelle und die vorige Anmeldung, IP, die verbleibende Sitzungszeit und die Einstellungen des Menüs selbst. Die Einstellungen sind die Ausrichtung (waagerecht oder senkrecht), „Zurück an seinen Platz“, die Vergrößerung der Symbole beim Überfahren mit der Maus und „Menü einklappen“.
* **Verschieben.** Das Menü lässt sich am Griff an jede Stelle ziehen und merkt sie sich. Mit der Tastatur setzen Sie den Fokus auf den Griff. Die Pfeiltasten bewegen das Menü (mit Umschalt in großen Schritten), Pos1 bringt es an den Rand aus den „Optionen“ zurück. Neben dem Griff stehen die Schaltflächen „Menü drehen“ und „Menü einklappen“. Stelle, Ausrichtung und Einklappen des Menüs auf der Website werden getrennt vom Admin-Panel gespeichert.

Ein Moduladministrator sieht im Menü nur seine Bereiche und deren Warteschlangen, ohne eigene Links und ohne „Beobachtung“.

---

## 9. Listen der Bereiche

Alle Listen des Admin-Panels sind gleich aufgebaut; was die Zeilen einer bestimmten Liste tun, beschreibt die Hilfe ihres Bereichs.

* **Filter** über der Liste — Felder mit Beschriftungen; die Liste ändert sich ohne Neuladen, Filter und Seite bleiben in der Adresse, deshalb lässt sich der Link speichern, und „Zurück“ stellt die vorige Ansicht wieder her.
* **Listenansicht** — ein Schalter über der Tabelle: Standard, vollständig (der Text wird nicht gekürzt), kompakt und Karten. Eine Wahl für alle Listen des Admin-Panels. Auf dem Smartphone erscheinen die Zeilen immer als Karten.
* **Sortierung** — ein Klick oder Eingabe auf einem Spaltenkopf; die gewählte Sortierung wird für jede Liste getrennt gespeichert.
* **Zeilen pro Seite.** Die Spanne „Angezeigt 1–25“ im Seitenwechsler öffnet die Auswahl der Zeilenzahl. Wählbar sind 10, 25, 50, 100, 250 Zeilen oder eine eigene Zahl von 5 bis 1 000. Es lassen sich auch alle Zeilen auf einer Seite anzeigen, solange der Filter nicht mehr als 1 000 Zeilen ergibt. Eine Wahl für alle Listen des Admin-Panels. „Standard wiederherstellen“ stellt die Zahl aus „Einstellungen“ wieder her („Zeilen pro Seite des Panels als Standard“), sie ist mit einem Punkt markiert. Nach der Wahl bleiben Sie auf derselben Zeile, und die Benachrichtigung über die neue Zeilenzahl trägt „Rückgängig“.
* Das **Datum** wird relativ angezeigt („vor 5 Minuten“), die genaue Zeit steht im Tooltip. Das Symbol **i** in der Zeile öffnet die Einzelheiten der Zeile.
* **Löschen und Statuswechsel** geschehen sofort, ohne Rückfrage. Die Zeile verschwindet oder die Lampe schaltet um, und unten erscheint eine Benachrichtigung mit der Schaltfläche **Rückgängig** und einem Countdown-Ring. An den Server geht die Aktion nach 10 Sekunden oder beim Verlassen der Seite. Lehnt der Server ab, kehrt die Zeile zurück, und eine Fehlermeldung erscheint. Eine Rückfrage kommt nur vor Unumkehrbarem und vor dem, was viele betrifft:
  * das Leeren und Löschen von Datenbanktabellen, das Installieren und Löschen der Tabellen eines Moduls;
  * das Löschen eines Administrators, einer Gruppe, eines Inhaltstyps und seiner Reste;
  * „An die restlichen Empfänger senden“ und „Newsletter anhalten“ im Bereich „Mail“.
* **Zeilen auswählen.** Das Kontrollkästchen am Ende der Zeile, „Ausgewählt: N“ und die Auswahl der Aktion unten. In der Auswahl stehen die Aktionen dieser Liste: „Aktivieren“, „Deaktivieren“, Löschen oder Verschieben. Die Schaltfläche **OK** funktioniert, wenn mindestens eine Zeile ausgewählt ist. Eine ganz ausgewählte Seite bietet **Alle N auswählen** an — die Aktion für die ganze Liste unter dem Filter in Paketen, mit Fortschrittsbalken und Pause. Die Pakete beginnen nach 10 Sekunden, bis dahin nimmt „Rückgängig“ die Aktion zurück. Ein geschlossener Tab hält die Pakete an.
* **Die Liste ist nicht angekommen** — die bisherigen Zeilen bleiben, und darüber erscheint die Meldung „Die Liste konnte nicht geladen werden: Der Server hat nicht geantwortet. Markierungen und Filter bleiben erhalten.“ mit der Schaltfläche **Erneut versuchen**.
* Eine **leere Liste** antwortet „Keine Information“, unter einem Filter „Nichts gefunden“ mit einer Schaltfläche zum Zurücksetzen des Filters.
* **Das Zeichen „i“.** Ein Wert ab 16 Zeichen in einer schmalen Spalte öffnet sich vollständig beim Überfahren mit der Maus oder beim Fokus auf dem blauen Zeichen „i“ davor. Ein kürzerer Wert zeigt den vollen Text im Tooltip des Browsers.

---

## 10. Ton

Kurze Klänge antworten auf eine Aktion oder ein Ereignis. Das sind Erfolg und Fehler einer Benachrichtigung, die Rückfrage und das Fenster des Sitzungsendes, Neues in der Warteschlange der Glocke und „Sieg“. „Sieg“ erklingt, wenn eine verzögerte Aktion die Warteschlange geleert hat. Die Seite bleibt bis zur ersten Berührung still, ein und derselbe Klang ertönt höchstens einmal in 2,5 Sekunden.

Alle Klänge schaltet die Zeile **Ton** in den „Optionen“ aus. Einzelne Gruppen (Meldungen, private Nachrichten, Siege, Moderationswarteschlange) werden in den Profileinstellungen auf der Website eingeschaltet, Abschnitt „Ton“. Beide Einstellungen werden in diesem Browser gespeichert. Im Profil sind das die Zeilen „Ton für Hinweise und Rückfragen“, „Ton für private Nachrichten“, „Ton der Moderationswarteschlange“ und „Ton der geleerten Warteschlange“. Der Ton der Moderationswarteschlange ist anfangs ausgeschaltet, deshalb erklingt der Klang für Neues in der Warteschlange der Glocke erst, nachdem er eingeschaltet wurde.

---

## 11. Bildschirmschoner

Nach den in den „Optionen“ gewählten Minuten ohne Mausbewegung, Tastendruck und Berührung zeigt das Admin-Panel den Bildschirmschoner „Wiedergeburt“ mit dem Abzeichen der Version. Jede Bewegung holt die Seite zurück. Der Bildschirmschoner startet nicht über einem offenen Fenster und nicht in einem verborgenen Tab; bei ausgeschalteter Bewegung steht nur das Abzeichen.

---

## 12. Formulare

Bevor Sie eine Seite mit einem nicht gespeicherten Formular verlassen, fragt das Admin-Panel „Die Änderungen sind nicht gespeichert. Ohne Speichern verlassen?“ — beim Folgen eines Links und beim Senden eines anderen Formulars; beim Schließen und Neuladen des Tabs fragt der Browser. Ein Feld, das seinen bisherigen Wert zurückerhalten hat, gilt nicht als Änderung. Die Kontrollkästchen der Listenzeilen und die Filter lösen keine Rückfrage aus.

---

## 13. Fenster, Kacheln und Skalen

„Statistik“, „Monitoring“ und die Übersichten anderer Bereiche sind aus denselben Teilen gebaut.

* **Ring und Skala** zeigen den Anteil am tatsächlichen Grenzwert. Die Farbe hängt vom Anteil ab: bis 50% grün, bis 75% blau, bis 95% gelb, darüber rot; bei OPcache umgekehrt, dort ist ein kleiner Anteil an Treffern bedenklich. Wo eine volle Skala kein Alarm ist (Journal, Kampagne eines Newsletters, heruntergeladener Teil eines Pakets), bleibt die Skala grün. Eine Größe ohne Grenzwert (Erstellungszeit, Anfragen, online) steht als Zahl.
* **Zahlen** werden nach der Sprache des Admin-Panels geschrieben: Die Nachkommastellen trennt ein Komma, im Englischen ein Punkt.

Bei ausgeschalteter **Bewegung** (Abschnitt 3) stehen die Fenster sofort da, und die Ziffern zeigen sofort den Wert.

Die **Hilfe eines Bereichs** steht ebenfalls in einem Fenster. Darüber verläuft eine Leiste mit den Namen ihrer Abschnitte. Ein Klick auf einen Namen führt zum Abschnitt, und beim Lesen bleibt die Leiste auf dem Bildschirm und markiert den Abschnitt, der gerade zu sehen ist. Passen die Namen nicht hinein, verschieben Pfeile an den Rändern die Leiste. Ein Administrator mit vollem Zugriff bearbeitet die Hilfe im Editor darunter, wenn in „Einstellungen“ „Editor für die Hilfeseiten aktivieren?“ eingeschaltet ist.

---

## 14. Tasten

Tasten ohne Strg wirken, solange der Cursor nicht in einem Eingabefeld steht und kein Fenster offen ist. In einer Liste nennt sie das Zeichen „i“ neben dem Schalter der Ansicht.

| Tasten | Wo | Aktion |
|---|---|---|
| Strg+K | überall | Schnellzugriff |
| `[` | überall außer auf dem Smartphone | Menü ein- oder aufklappen |
| `/` | überall | Suchfeld des Listenfilters, „Einstellung finden“, wo es beide nicht gibt — „Bereich finden“ |
| ↑ ↓ | eingeklapptes Menü | über die Symbole bewegen |
| J, K | Liste | Zeile darunter und darüber |
| X | Liste | Zeile unter dem Cursor auswählen |
| E | Liste | Zeile unter dem Cursor bearbeiten |
| ← → | Liste mit Seitenwechsler | vorige und nächste Seite |
| Esc | Fenster, Hinweisleiste, Menü auf dem Smartphone | schließen |
| Pfeiltasten, Umschalt+Pfeiltasten, Pos1 | Griff des schwebenden Menüs | Menü bewegen, großer Schritt, an seinen Platz zurück |

---

## Für den Serveradministrator und den Entwickler

### Bewegung und Licht

Die Ziffern der Ringe und der Zeile laufen vom bisherigen Wert zum neuen, und die Bögen der Ringe füllen sich hinterher; die erste Polling-Anfrage führt sie von null an. Solange eine Ziffer läuft, ist sie vergrößert und leuchtet grün, und wenn sie stehen bleibt, kehrt sie zu ihrer Größe und Farbe zurück. Ebenso laufen die Zahlen der Warteschlangen im Menü, auf den Karten und im Block „Erfordern Aufmerksamkeit“, die Ziffern der Präsentation auf der Website und die Prozente der Umfrage.

Die Seite öffnet sich sofort vollständig, ohne dass die Karten erst erscheinen. Eine Karte unter dem Mauszeiger hellt sich dort auf, wo der Mauszeiger ist. Unter dem Mauszeiger läuft ein Lichtstreifen über den Rahmen des Cockpits, einer Karte der Startseite und eines Fensters des Bereichs. Ein Klick auf eine Karte, einen Menüpunkt, eine Zeile von „Erfordern Aufmerksamkeit“ und eine Schaltfläche des Cockpits breitet sich als Kreis vom Punkt des Klicks aus; Formulare und Listen der Bereiche erzeugen ihn nicht.

**Fenster** rücken nacheinander an ihren Platz, wenn sie auf den Bildschirm kommen, und die Ziffern darin laufen von null an. Eine Kachel mit Ziffern hellt sich dort auf, wo der Mauszeiger ist. Ein Diagramm wird einmal gezeichnet; bei neuen Daten verschieben sich nur die Linien.

All das schaltet die Zeile **Bewegung** im Fenster „Optionen“ aus (Abschnitt 3).

### Namen der Fenster von Formularen

Ein kurzes Formular mit Einstellungen steht in einem Fenster mit Namen. Das einzige Fenster des Reiters „Einstellungen“ heißt **Allgemein**. Unter einem Reiter mit eigenem Namen („Zugriff“, „OAuth“ in „Sicherheit“) heißt das Fenster wie der Reiter. Ein Formular aus mehreren Gruppen („Benutzer“, „Datei-Manager“) stellt jede Gruppe in ein eigenes Fenster. Ein langes Formular ist nach dem Sinn in Fenster geteilt. So geteilt sind „Einstellungen“, „Transport“ in „Mail“, die Einstellungen von „Sicherheit“, „Forum“ und „Sitemap“, der Benutzer in „Benutzer“. Das Formular einer Gruppe steht in drei Fenstern, und im „Spracheditor“ hat jede Konstante ihr eigenes Fenster. Die Schaltfläche zum Speichern steht unter den Fenstern. Das Formular eines einzelnen Eintrags steht in einem Fenster mit dessen Namen im Singular — „Block“, „Kategorie“, „Job“, „Umfrage“. Beim Bearbeiten steht in der Kopfzeile nach dem Namen der Name des Eintrags selbst, beim Hinzufügen ist die Kopfzeile ohne ihn. Das Formular einer einzelnen Aktion („Wartung“ in „Datenbank“, „Zurücksetzen“ in „Benutzer“, „Import“ in „Inhalte“) übernimmt den Namen seines Reiters. Bei einem Formular mit eigenen Reitern („Kategorien“, ein Typ in „Inhalte“) hat jeder Reiter sein eigenes Fenster mit seinem Namen. Ein Formular aus einem einzigen Editor — der Code eines Blocks, die Datei der Sitemap, eine Abfrage an die Datenbank, die Hilfe eines Bereichs — steht ohne Fenster, denn der Editor hat seinen eigenen Rahmen. Ein Abschnitt der Seite mit eigener Aktion („Archiv hochladen“ in „Updates“, die Arbeitskarte einer Anfrage in „Inhalte“) ist ebenfalls ein Fenster, und seine Schaltfläche steht darin. Eine Tabelle kommt in kein Fenster: Über ihr bleibt die Überschrift.
