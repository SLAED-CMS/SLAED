# Statistik

Der Bereich **„Statistik“** ist eine eingebaute Webanalyse ohne externe Skripte. Er zeigt die Besucherzahlen der Website, die Qualität des Publikums und die Quellen des Verkehrs. Alles wird aus den Dateien des Zählers in `storage/counter` berechnet, die Datenbank wird nicht belastet. Der Bereich ist nur für einen Administrator mit vollem Zugriff zugänglich.

---

## 1. Home

Die Seite zeigt einen Monat. Zuerst ist der laufende geöffnet, einen anderen wählen Sie auf drei Arten:

* die Liste **„Statistik anzeigen für“** über den Reitern;
* die Pfeile **‹ ›** in der Kopfzeile des Cockpits, sie springen durch die Monate, für die es Daten gibt;
* ein Klick auf eine Säule im Fenster **„Statistikarchiv“**.

Der Monat öffnet sich an Ort und Stelle, die Adresse der Seite ändert sich, und die Schaltfläche „Zurück“ des Browsers bringt den vorigen Monat zurück.

Steht über der Seite die Warnung „… hat keine Schreibrechte auf dem Server.“ mit dem Ordner `storage/counter`, kann der Zähler seine Dateien nicht schreiben, und die Statistik wird nicht fortgeschrieben. Geben Sie dem Benutzer, unter dem PHP läuft, das Schreibrecht für diesen Ordner.

### Cockpit

* **Vier Balken** werden für den Monat berechnet. **Menschen** — der Anteil der Zugriffe von Menschen an allen Zugriffen. **Vom Telefon** — der Anteil der Telefone an den Zugriffen von Menschen. **Zurückgekehrt** — der Anteil der wiederkehrenden Sitzungen an allen Sitzungen. **Aus der Suche** — der Anteil der Suche an den Sitzungsanfängen. Fahren Sie mit der Maus über einen Balken, um die Zahlen zu sehen, aus denen er sich zusammensetzt.
* **Zifferblatt des Tages** im Zentrum: Jede Stunde hat ihre eigene Speiche, die Länge der Speiche ist die Zahl der Zugriffe, der Punkt außen die mittlere Erstellungszeit der Seite in dieser Stunde. In seiner Mitte stehen die Spitzenstunde und die Zugriffe des Tages, unter dem Mauszeiger die Daten der Stunde.
* **Welcher Tag gezeigt wird.** Im laufenden Monat wählt der Schalter **Jetzt / Gestern** den laufenden oder den letzten vollständigen Tag. In einem Archivmonat ist sein letzter Tag zu sehen. Ein Klick auf einen Tag im Diagramm oder auf eine Zeile der Tagestabelle zeigt diesen Tag, das Kreuz hebt die Auswahl auf.
* **Tempo der Stunde** — ein Wort in der Statuszeile, solange das Zifferblatt die laufende Stunde zeigt. Die Zugriffe der letzten 60 Minuten werden mit der Norm verglichen. Die Norm ist der Durchschnitt derselben Stunde am selben Wochentag über vier Wochen. Weniger als 20 Zugriffe pro Stunde — **Flaute**. Unter der Hälfte der Norm — **Unter der Norm**. Bis zum 1,3-Fachen der Norm — **Stabiler Zustand**. Bis zum Doppelten der Norm — **Über der Norm**. Mehr als das Doppelte der Norm — **Ansturm**. Bei den Wörtern „Unter der Norm“, „Über der Norm“ und „Ansturm“ steht ein Faktor mit dem Zeichen „ד. Er zeigt, um das Wievielfache die Stunde von der Norm abweicht. Eine Norm unter 20 Zugriffen pro Stunde ist für einen Vergleich zu klein, eine solche Stunde gilt als gewöhnlich.
* **Zahlenzeile** unter den Balken: mittlere Erstellungszeit, Abfragen und Speicher einer Seite, Benutzer im Monat und Aufrufe insgesamt.

Das Symbol rechts in der Kopfzeile des Cockpits zeigt die Live-Aktualisierung des laufenden Monats. Dort lässt sie sich auch pausieren. Das Intervall legt die Einstellung „Live-Blöcke des Panels“ im Fenster „Listen und Live-Blöcke“ des Bereichs „Einstellungen“ fest. Standardmäßig sind es 10 Sekunden, zulässig sind 10 bis 300. Dasselbe Symbol steht in der Kopfzeile der Fenster „Statistik / Website-Verkehr“ und „Aufrufe nach Stunden“. Jedes davon pausiert sein eigenes Fenster, das Symbol des Cockpits das Cockpit und alle Fenster ohne eigenes Symbol. Das Polling läuft, solange mindestens eines der drei nicht pausiert ist. Die Wahl eines Tages oder des Modus „Jetzt / Gestern“ aktualisiert die ganze Seite auch bei Pause. Die Aktualisierungsanfragen verlängern die Sitzung nicht und kommen nicht in die Statistik.

### Statistikarchiv

Die ganze Geschichte in einem Streifen: Eine Säule ist ein Monat, ihre Höhe die eindeutigen Besucher im Tagesdurchschnitt, deshalb erscheinen der laufende Monat und der Februar nicht zu niedrig. Farbig markiert sind der gewählte und der laufende Monat, gestrichelt ein Monat ohne Archivdatei. Unter dem Mauszeiger sind die Summen des Monats zu sehen.

### Website-Verkehr

Im Fenster stehen die vier Kacheln **Eindeutige**, **Zugriffe**, **Home** und **Publikum**. Der Prozentwert unter der Zahl vergleicht den Monat mit denselben Tagen des Vormonats, und das Symbol rechts zeigt den Zustand. Ein grüner Pfeil nach oben bedeutet Wachstum, ein roter Pfeil nach unten einen Rückgang. Ein blauer Pfeil nach rechts bedeutet, dass es keine Veränderung gibt, ein grauer Strich, dass es nichts zu vergleichen gibt. Eine Veränderung innerhalb von 1 % gilt als „unverändert“. Gibt es nichts zu vergleichen, steht statt des Prozentwerts „Keine Information“. Darunter stehen die Säulen der eindeutigen Besucher nach Tagen. Wochenenden sind auf der Achse rot markiert, der laufende Tag gestrichelt.

### Quellen, Länder, Browser, Systeme, Geräte

Die Streifen zeigen den Anteil und die Zahl der Zugriffe. Zugriffe von Bots werden in „Länder“ nicht gezählt, in „Browser“ und „Systeme“ sind sie in der Zeile „Bot“ zusammengefasst. In den Fenstern „Länder“ und „Browser“ sind bis zu sechs Zeilen zu sehen, der Rest ist in der Zeile „Andere“ zusammengefasst. **Quellen** werden einmal pro Sitzung gezählt, nach ihrem ersten Zugriff, und die Navigation innerhalb der Website ändert sie nicht. Es gibt fünf Quellen: „Direkt“, „Suche“, „Soziale Netze“, „KI“ und „Websites“. „Direkt“ ist ein Zugriff ohne Link von einer anderen Website. Der Name des Landes hängt von der PHP-Erweiterung `intl` ab. Ohne sie wird der Ländercode ausgegeben. Steht in einer Zeile „Keine Information“, hat der Zähler in diesem Monat solche Daten nicht geschrieben.

### Aufrufe nach Stunden

Ein Diagramm des Rhythmus der Website. **24 Std.** — Zugriffe, Erstellungszeit und Abfragen der durchschnittlichen Seite nach Stunden des gewählten Tages; **7 Tg.** und **30 Tg.** — Zugriffe, Eindeutige und Crawler nach Tagen bis zu diesem Tag. Die Symbole unter dem Diagramm schalten die Ansicht um: Flächen oder Säulen.

### Woche nach Stunden

Die durchschnittliche Zahl der Zugriffe für jede Stunde jedes Wochentags, sechs Farbstufen von der ruhigen bis zur heißen Stunde. Der laufende Tag geht nicht in die Berechnung ein.

### Sitzungen

Neue und wiederkehrende Besucher, Besuchstiefe und Dauer der Sitzung. Jede Sitzung wird einmal gezählt. **Neu** — die erste Sitzung eines Browsers auf der Website. **Wiederkehrend** — der Browser hat bereits ein Cookie des Zählers aus einer früheren Sitzung, es wird ein Jahr lang gespeichert. Tiefe und Dauer zeigen, bis zu welcher Stufe eine Sitzung gewachsen ist. Solange der Besucher auf der Website unterwegs ist, wechselt seine Sitzung in die nächste Stufe. Eine Sitzung beginnt neu, wenn der Besucher 30 Minuten lang keine Seite geöffnet hat. Roboter zählen nicht zu den Sitzungen.

### Einstiegsseiten und woher Besucher kommen

Gezählt werden Sitzungsanfänge über einen Link von anderen Websites. **Woher Besucher kommen** — die Websites, von denen die Besucher kamen; ihre Summe entspricht der Summe von Suche, sozialen Netzen, KI-Diensten und Websites in „Quellen“. Eine IP-Adresse statt eines Website-Namens gilt nicht als Website, ein solcher Zugriff zählt zu „Direkt“. **Einstiegsseiten** — die Seiten, auf denen die Besucher ankamen. Werbeparameter und Parameter der Worthervorhebung (`utm_*`, `gclid`, `word` und ähnliche) in der Adresse werden nicht berücksichtigt, deshalb wird eine Seite einmal gezählt.

Pro Tag werden 10 Websites und 20 Seiten gespeichert. Eine neue Adresse verdrängt die seltenste, und die verdrängte kommt in die Zeile „Andere“, deshalb nimmt eine Welle zufälliger Adressen den häufigen keinen Platz weg. Jedes der beiden Fenster zeigt bis zu zehn Zeilen für den Monat, der Rest ist ebenfalls in „Andere“ zusammengefasst. Ein Journal einzelner Besucher, ihrer IP-Adressen und des Texts ihrer Anfragen gibt es im Bereich nicht.

### Bots

Der Streifen oben teilt die Zugriffe der Bots in die Typen **KI**, **Suche**, **SEO**, **Soziale Netze** (Link-Vorschauen) und **Andere**. Darunter folgen die Bots selbst nach Namen, bis zu zehn Zeilen für den Monat. Gezählt wird jeder Zugriff, pro Tag werden 20 Namen nach derselben Regel der Verdrängung gespeichert. Ein Bot außerhalb der Listen wird im Typ „Andere“ unter dem Namen aus seinem User-Agent gezählt, deshalb enthält der Anteil der KI keine unbekannten Bots. Ein Zugriff ohne den Header `Accept-Language` gilt als Skript und wird als `No Accept-Language` angezeigt, weil ein Browser diesen Header fast immer sendet. Ein Zugriff über HTTPS mit dem User-Agent von Chrome 80, Firefox 90, Safari 16.4 oder neuer, aber ohne den Header `Sec-Fetch-Mode` wird als `No Sec-Fetch` angezeigt. Diese Browser senden ihn bei jeder Anfrage über HTTPS, ein Skript unter ihrem Namen meist nicht. Anfragen des Systems selbst mit dem User-Agent `SLAED/`, zum Beispiel seine Selbstprüfung, erscheinen weder in der Statistik noch in „Beobachtung“. Der Bereich zählt Bots nur und verbietet ihnen den Zugriff nicht. Verbote werden in `robots.txt` festgelegt.

### Tagestabelle

Unter den Fenstern steht eine Tabelle nach Tagen des Monats — eine gewöhnliche Liste des Admin-Panels in der einheitlichen Ansicht: Die Spalten werden per Klick auf den Spaltenkopf sortiert, und die gewählte Sortierung wird gespeichert. Das Datum steht ohne Jahr: Der Monat ist in der Kopfzeile des Cockpits genannt. Beim heutigen Tag steht statt des Wochentags grün „Heute“. Die erste Zeile ist die Summe des Monats, beim Sortieren bleibt sie die erste. Der größte Wert einer Spalte ist hervorgehoben. Ein Klick auf einen Tag zeigt ihn auf dem Zifferblatt, wie die Säule des Diagramms. Auf einem schmalen Bildschirm lässt sich die Tabelle innerhalb ihres Blocks seitlich scrollen.

* **Eindeutige** — verschiedene IP-Adressen pro Tag, einschließlich Roboter.
* **Zugriffe** — alle geladenen Seiten.
* **Home** — Zugriffe auf die Startseite.
* **Referrer** — Besucher, die über einen Link von anderen Websites kamen.
* **Crawler** — Roboter aller Typen, nicht nur Suchmaschinen. Jede Adresse eines Roboters wird einmal pro Tag gezählt.
* **Publikum** — Besucher, die von selbst kamen: Eindeutige ohne Referrer und Crawler.
* **Angemeldet** — registrierte Benutzer, die die Website unter ihrem Namen geöffnet haben. Sie werden nur gezählt, solange im Bereich „Einstellungen“, Fenster „Sitzungen und Cookies“, „Sitzungen der Besucher aktivieren?“ eingeschaltet ist.
* **Zeit** (der Erstellung), **Abfragen** (SQL), **Speicher** — die Last der durchschnittlichen Seite pro Tag. Polling-Anfragen des Admin-Panels im Hintergrund zählen nicht mit. Bei einem Tag, für den keine Last aufgezeichnet ist, steht ein Strich.

> [!TIP]
> Die Zugriffe sind meist um ein Mehrfaches höher als die eindeutigen Besucher, weil ein Besucher mehrere Seiten öffnet. Liegen beide Zahlen nahe beieinander, verlassen die Besucher die Website meist schon nach der ersten Seite.

---

## 2. Einstellungen

Alle Einstellungen stehen in einem einzigen Fenster „Allgemein“ und werden mit der Schaltfläche „Speichern“ gespeichert. Das Admin-Panel antwortet „Die Änderungen wurden erfolgreich gespeichert.“ Konnte die Einstellungsdatei nicht geschrieben werden, antwortet es „Fehler beim Schreiben der Datei!“ Ist die Seite veraltet, antwortet das Admin-Panel „Sicherheits-Token stimmt nicht überein!“: Öffnen Sie den Reiter erneut und wiederholen Sie den Vorgang. Die Antwort „Ein Konfigurationsvorgang wurde unterbrochen. Neue Konfigurationsspeicherungen werden bis zur Wiederherstellung abgelehnt.“ bedeutet, dass zuerst die Konfiguration im Bereich „Einstellungen“ wiederhergestellt werden muss.

* **Statistik aktivieren?** — der Hauptschalter für das Sammeln der Statistik. Wenn Sie eine externe Analyse verwenden, können Sie ihn ausschalten: Die Dateien des Zählers wachsen dann nicht mehr, und das bereits Gesammelte bleibt auf dieser Seite.
* **KI-Bots**, **Suchmaschinen-Bots**, **SEO-Bots**, **Bots sozialer Netze** und **Andere Bots** — fünf Felder, eines pro Typ. Ein Eintrag pro Zeile in der Form `Zeichenfolge aus dem User-Agent=Name`, zum Beispiel `GPTBot=OpenAI GPTBot`. Den Namen kann man weglassen, dann wird die Zeichenfolge selbst angezeigt. Groß- und Kleinschreibung spielt keine Rolle. Ein Komma trennt Einträge genauso wie ein Zeilenumbruch, deshalb darf es im Namen nicht vorkommen. Die Felder werden der Reihe nach von oben nach unten geprüft, und ein Bot erhält den Typ und den Namen des ersten passenden Eintrags. Ein Eintrag ist für den Typ und einen verständlichen Namen nötig. Ein Bot mit dem Wort `bot`, `crawl`, `spider` und ähnlichen im User-Agent wird auch ohne Eintrag erkannt, ebenso ein Skript wie `curl` oder `python`. Ohne Eintrag werden sie im Typ „Andere“ gezählt. Kurze Zeichenfolgen sind gefährlich, weil sie auf gewöhnliche Browser passen. Dieselben Listen erkennen Bots im Abschnitt „Jetzt online“ des Blocks „Benutzerinformationen“ und bei der automatischen Wahl der Sprache.
* **Liste der Websites von Suchmaschinen**, **Liste der sozialen Netzwerke** und **Liste der KI-Dienste** — ein Eintrag pro Zeile, anhand dieser Listen wird ein Besuch den „Quellen“ zugeordnet. Ein Eintrag ohne Punkt passt auf einen ganzen Teil der Domain: `google` ist sowohl `google.fr` als auch `google.com.hk`. Ein Eintrag mit Punkt passt auf das Ende der Domain: `ya.ru`. Zuerst werden die KI-Dienste geprüft, deshalb gilt `gemini.google.com` nicht als Suche. Danach wird die Suche geprüft, dann die sozialen Netze. Alles Übrige gilt als Zugriff über einen Link von anderen Websites. Die Präfixe `www.` und `m.` der Referrer-Adresse werden entfernt, deshalb schreibt man den Eintrag ohne sie. Einträge werden in Kleinbuchstaben gespeichert, Wiederholungen werden entfernt, und ein Komma trennt Einträge genauso wie ein Zeilenumbruch.

Bei einem Update des Systems kommen neue Einträge des Lieferumfangs in die Bot-Listen, deshalb kehrt ein gelöschter oder in einen anderen Typ verschobener Bot an seinen früheren Platz zurück. Die Listen der Websites ändert ein Update nicht.

Die mitgelieferten Listen sind aus offenen Quellen zusammengestellt: [crawler-user-agents](https://github.com/monperrus/crawler-user-agents) und [ai.robots.txt](https://github.com/ai-robots-txt/ai.robots.txt) (MIT), [searchengine-and-social-list](https://github.com/matomo-org/searchengine-and-social-list) (CC0).
