# Treści

Dział **„Treści”** obsługuje wszystkie sekcje treści witryny jednym rdzeniem. To aktualności, strony, pytania i odpowiedzi, pliki, mediateka, linki, dokumentacja, pomoc techniczna i wszelkie inne sekcje, które tworzysz samodzielnie. Każda taka sekcja to **typ**. Typ otrzymuje własny publiczny adres `index.php?name=<nazwa typu>`, własne kategorie, dodatkowe pola, reguły przesyłania plików i ocen oraz własny wygląd na witrynie.

> [!TIP]
> Nową sekcję najwygodniej zacząć od profilu z pakietu: są w nim już zebrane tryb wyświetlania, funkcje, role zasobów i pola pod dane zadanie. Szesnaście profili wymieniono w sekcji 5.

---

## 1. Podstawowe pojęcia

* **Typ** — sekcja witryny i jej reguły: co można robić z materiałami, jak wygląda lista, kto może przysyłać materiały, jakie pliki są dołączane. Typ włącza się i wyłącza w całości.
* **Materiał** — jeden wpis typu: aktualność, strona, plik, pytanie, zgłoszenie do pomocy technicznej.
* **Zasób** — plik lub link zewnętrzny dołączony do materiału według **roli**: okładka, galeria, plik do pobrania, źródło dla odtwarzacza. Role ustawia się w ustawieniach typu.
* **Rozszerzenie** — dodatkowe zachowanie typu: `support` robi z typu pomoc techniczną, `sync` pobiera tekst materiałów z zewnętrznego źródła, `event` zamienia typ w afisz wydarzeń.
* **Profil** — gotowa definicja typu z pakietu, od której wygodnie zacząć nowy typ (sekcja 5).

---

## 2. Strona główna (lista materiałów)

Lista pokazuje materiały tych typów, które moderujesz. Nad tabelą są dwa filtry. **„Typ”** wybiera jeden typ albo „Wszystkie”, **„Status”** wybiera stan, domyślnie „Opublikowany”. Kolumny tabeli to „Nr”, „Tytuł”, „Typ”, „Data”, „Umieścił”, „Status” i „Opcje”. W kolumnie „Data” jest data publikacji. Gdy nic nie czeka na sprawdzenie, lista informuje, że kolejka jest pusta.

### Stany materiału

| Stan | Co oznacza |
|---|---|
| **Szkic** | zapisany, ale nigdzie nie wysłany; widoczny tylko dla moderatorów |
| **Oczekuje na sprawdzenie** | wysłany i czeka na decyzję moderatora |
| **Opublikowany** | widoczny dla odwiedzających, ale tylko od daty publikacji do daty zakończenia, jeśli jest ustawiona |
| **Wyłączony** | zdjęty z publikacji i zachowany |
| **W koszu** | usunięty ze wszystkich stron witryny; powiązania i pliki są zachowane |

Dozwolone przejścia:

| Z | Do |
|---|---|
| Szkic | Oczekuje na sprawdzenie, Opublikowany, W koszu |
| Oczekuje na sprawdzenie | Szkic, Opublikowany, W koszu |
| Opublikowany | Oczekuje na sprawdzenie, Wyłączony, W koszu |
| Wyłączony | Oczekuje na sprawdzenie, Opublikowany, W koszu |
| W koszu | Wyłączony |

> [!IMPORTANT]
> Aby przenieść materiał do stanu „Oczekuje na sprawdzenie” lub „Opublikowany”, musi on mieć wypełnione pola obowiązkowe i dołączoną minimalną liczbę zasobów każdej roli. Szkic i wyłączony materiał mogą pozostać niewypełnione. Materiału, którego data zakończenia już minęła, również nie można przenieść do tych dwóch stanów. Przy odmowie panel informuje, że materiał nie został zapisany, i prosi o sprawdzenie pól. Klucz pola lub roli, z powodu których nastąpiła odmowa, stoi w nawiasie.

> [!NOTE]
> Z kosza materiał zawsze wraca jako **wyłączony** — nic nie publikuje się ponownie samo. Moderator, który zatwierdził cudzy materiał (przejście „Oczekuje na sprawdzenie” → „Opublikowany”), otrzymuje punkty za moderację.

### Menu działań

W menu wiersza są „Szczegółowy podgląd” (materiał na witrynie), „Pełna edycja” (formularz edycji), przejścia do dozwolonych stanów i „Usuń”. Przejścia są nazwane działaniem — „Do szkiców”, „Do sprawdzenia”, „Opublikuj”, „Wyłącz”, „Do kosza”. Po przejściu panel pisze „Stan został zmieniony.” i wraca do listy. „Usuń” **usuwa trwale**.

> [!CAUTION]
> **Trwałego usunięcia nie można cofnąć.** Materiał jest usuwany razem z komentarzami i oznaczeniami „Ulubione”; punkty za publikację materiału i za komentarze do niego są odejmowane. Pliki jego zasobów są usuwane z dysku razem z nim. Jeśli materiał może się przydać, przenieś go do kosza.

**Zaznaczone.** Pole wyboru na końcu wiersza albo klawisz X na wierszu pod kursorem (kursor przesuwają J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Pod tabelą są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Działanie to **Usuń**, czyli to samo trwałe usunięcie. Wersję każdego materiału serwer pobiera w chwili usuwania, dlatego edycja wykonana po otwarciu listy go nie zatrzyma. Przeniesienie do innego stanu pozostaje w menu wiersza.

**Wszystkie strony.** Gdy zaznaczona jest cała strona, a stron jest więcej niż jedna, nad tabelą pojawia się propozycja **„Zaznacz wszystkie N”**, czyli wszystkie wiersze wybranego typu i stanu. Wybrane działanie trafia wtedy na serwer po tych samych 10 sekundach, porcjami po 100 wierszy. Wiersz nad tabelą pokazuje „Przetworzono X z N”. Przycisk „Pauza” zatrzymuje i wznawia pracę, a „Wyczyść zaznaczenie” przywraca wybór do strony. Wiersze, które pojawiły się po wyświetleniu listy, nie są objęte działaniem. Zamknięta karta zatrzymuje pracę, a to, co już przetworzono, pozostaje.

> [!NOTE]
> Zmiana stanu sprawdza wersję wpisu. Jeśli w międzyczasie materiał zmienił inny moderator, stan się nie zmienia. Otwórz aktualny wpis i spróbuj ponownie.

Gdy w filtrze „Typ” wybrany jest typ z pomocą techniczną, zamiast tej listy otwiera się kolejka zgłoszeń (sekcja 6).

---

## 3. Dodawanie i edycja materiału

Karta **„Dodaj”** od razu otwiera formularz pierwszego z typów, które moderujesz. Inny typ wybiera się w selektorze **„Typ”** w nagłówku działu: formularz przebudowuje się pod niego, a niezapisane dane przy zmianie typu nie są przenoszone. Typy z pomocą techniczną nie są pokazywane w selektorze.

Przy nowym materiale obok przycisku „Zapisz” jest wybór stanu: „Szkic”, „Oczekuje na sprawdzenie” lub „Opublikowany”. Domyślnie wybrany jest „Szkic”. Po utworzeniu panel pisze „Materiał został utworzony.” i otwiera formularz edycji tego materiału. Zapisanie edycji nie zmienia stanu. Zmienia się go w menu wiersza listy (sekcja 2).

Zestaw pól formularza zależy od funkcji typu (sekcja 4):

* **Tytuł** — obowiązkowy, do 100 znaków.
* **Kategorie** — jedno drzewo pól wyboru. Materiał trafia do wszystkich zaznaczonych kategorii. Przy zaznaczonym wierszu stoi chip „Główna” albo „Dodatkowa”. Kliknięcie „Dodatkowa” czyni kategorię główną. Jeśli główna nie została wybrana, staje się nią pierwsza zaznaczona. Kategoria główna określa język materiału i prawo do jego oglądania.
* **Wstęp** i **tekst** — w aktywnym edytorze witryny.
* **Dodatkowe pola** typu — na przykład wersja i witryna przy plikach, rok, reżyser, czas trwania w mediatece.
* **Powiązane materiały** — numery materiałów tego samego typu oddzielone przecinkami. W formularzu na witrynie to pole widzą tylko moderatorzy typu.
* **Materiał nadrzędny** — numer materiału, pod którym ten stoi w drzewie dokumentów.
* **Zasoby** — osobny wiersz na każdą rolę typu: przycisk menedżera plików i tytuł zasobu. Rola do pobierania ma etykietę „Pliki”. Jeśli rola przyjmuje kilka zasobów, przed etykietą stoi zielona ikona „+”, która dodaje kolejny wiersz. Dozwolone formaty i rozmiary pokazuje menedżer plików.
* **Plik znika razem ze swoim wierszem.** Witryna usuwa plik z dysku, gdy w wierszu zasobu zapisano inny plik, gdy wiersz wyczyszczono i gdy materiał usunięto trwale. Jeśli zapis został odrzucony, plik przysłany w tym wysłaniu również jest usuwany i trzeba go wybrać ponownie. Plik zostaje, dopóki pokazuje go inny zasób, tekst lub komentarz tego typu. Plik z nazwą, której nie nadała witryna, zostaje zawsze. Usuwa się go w dziale „Menedżer plików”.
* **Komentarze** — „Dezaktywuj”, „Ze sprawdzeniem przez moderatora” albo „Bez sprawdzenia przez moderatora”.
* **Ankiety** — numer włączonej ankiety albo puste.
* **Strona główna** i **przypinanie** — oznaczenia do wyświetlania materiału.
* **Data publikacji** i **data zakończenia**. Pusta data publikacji oznacza „w momencie publikacji”. Datę publikacji w przyszłości przyjmuje tylko typ z funkcją „Publikacja zaplanowana i wygaśnięcie” i tylko on ma w formularzu datę zakończenia. Data zakończenia musi być późniejsza niż data publikacji.
* **Adres** — pojawia się, gdy materiał ma już adres na witrynie, i ustawia jego część po nazwie typu: `/files/adaptivnyi-shablon-pure`. Do pierwszej publikacji adres podąża za tytułem, po niej zmienia się tylko tym polem; poprzedni adres na zawsze odpowiada przekierowaniem 301 na nowy. Podpowiedź pod polem pokazuje pełną ścieżkę. Materiały typu z pomocą techniczną nie mają adresu: otwierają się według numeru i nie są indeksowane.

### Publikacja zaplanowana

Opublikowany materiał z przyszłą datą pojawi się na witrynie sam, gdy nadejdzie ta data. Jeśli datę się przesunie albo materiał zostanie zdjęty z publikacji, naliczenie punktów jest przesuwane albo anulowane. Ponowna edycja już opublikowanego materiału nie dodaje punktów.

> [!NOTE]
> Punkty autorowi za zaplanowaną publikację nalicza zadanie w tle `nodepublish`: co minutę znajduje publikacje, których termin nadszedł. Jeśli Harmonogram zadań się nie uruchamia, materiał i tak pojawi się na czas, ale punkty przyjdą dopiero przy pierwszym uruchomieniu zadania.

### Pliki i załączniki

Plik wstawiony do tekstu przez edytor trafia do tekstu znacznikiem `[attach=…]` z nazwą pliku, wyrównaniem i podpisem; edytor wstawia go sam. Dla obrazu okno wstawiania proponuje rozmiar: **„Miniatura”** — pomniejszony podgląd z linkiem do pełnego pliku, **„Pełny rozmiar”** — sam obraz w tekście (znacznik otrzymuje `size=full`).

> [!NOTE]
> Katalog `uploads/node/<typ>` leży poza katalogiem głównym dokumentów i nie należy do listy otwartych folderów, dlatego jego pliki nie mają bezpośredniego adresu. Opublikowany materiał wydaje plik przez sprawdzany adres. Plik otrzymuje tylko ten, kto ma dostęp do samego materiału.

### Szybka edycja na witrynie

Na stronie materiału w menu działań są pozycje **„Szybka edycja: Wstęp”** i **„Szybka edycja: Tekst”**. Tekst zamienia się w edytor od razu na miejscu. „Zapisz” (albo Ctrl+Enter) zapisuje go i pokazuje wynik. „Wstecz” (albo Esc) przywraca poprzedni widok bez pytania, a niezapisane zmiany trzeba przedtem potwierdzić.

* **Moderator typu** widzi te pozycje przed pełną edycją i edytuje materiał w każdym stanie.
* **Autor** z kontem edytuje swój opublikowany materiał na jego stronie, dopóki nie upłynie limit z „Konfiguracji” (sekcja 7), liczony od utworzenia. Wartość 0 w tym limicie zamyka szybką edycję dla autorów. Materiału napisanego przez gościa autor nie edytuje.
* Edycja **opublikowanego** materiału przez autora odsyła go z powrotem **do sprawdzenia**, jeśli w typie włączona jest moderacja, a grupa autora nie należy do „Publikują bez sprawdzenia” (sekcja 4). Autor widzi zapisany tekst i komunikat o wysłaniu do moderacji, a do zatwierdzenia materiał nie jest pokazywany na witrynie. Ponowne zatwierdzenie nie dodaje ani nie odejmuje punktów za publikację, a moderator nie otrzymuje za nie punktów.
* Szybka edycja zmienia tylko wstęp lub tekst: kategorie, pola, zasoby i ankieta pozostają bez zmian. Tytuł edytuje się tylko w pełnym formularzu.
* Typy z własnym rozszerzeniem (na przykład pomoc techniczna) nie mają szybkiej edycji.

> [!NOTE]
> Jeśli tekst w międzyczasie zmieniono, nic nie zostaje zapisane, a edytor pyta, czy zastąpić nowy tekst Twoim. Odmowa z dowolnego powodu jest pokazywana w wyskakującym komunikacie, a edytor i wpisany tekst zostają na miejscu. Ponowne zapisanie tego samego tekstu niczego nie zmienia.

### Jednoczesna edycja

Jeśli zapis zderzył się ze zmianą innego moderatora, formularz nie zapisuje Twoich danych i pokazuje, które części się różnią:

* **Otwórz aktualną wersję** — link nad formularzem, wczytuje zapisany wpis;
* **Kontynuuj z moimi danymi** — opcja listy obok przycisku „OK”. Przenosi Twoje wartości na aktualną wersję bez zapisu, następny zapis je zapisze.

### Zgłoszenia zasobów

Jeśli rola ma włączone zgłoszenia, odwiedzający mogą zgłosić, że plik lub link nie działa. Odwiedzający wysyła nie więcej niż jedno zgłoszenie na minutę. Dopóki zgłoszenie dotyczące zasobu jest otwarte, ponowne niczego nie zmienia. Otwarte zgłoszenia widać nad formularzem edycji materiału, w bloku „Zgłoszenia zasobów”. W menu wiersza są dwie decyzje:

* **Przydatne** — zgłoszenie przyjęte, autor zgłoszenia otrzymuje punkty;
* **Odrzuć** — zgłoszenie zostaje zamknięte bez naliczenia punktów.

Po decyzji panel pisze „Zgłoszenie zostało rozpatrzone.” i wraca do listy materiałów. Za decyzję w sprawie cudzego zgłoszenia moderator otrzymuje punkty za moderację.

---

## 4. Typy

Karty **„Typy”**, **„Nowy typ”**, **„Import”** i **„Konfiguracja”** widzi administrator z pełnym dostępem i administrator z prawem „Typy Node i ich ustawienia”.

Karta **„Typy”** pokazuje tabelę z kolumnami „Nr”, „Adres”, „Tytuł”, „Widok”, „Wersja”, „Status” i „Opcje”. W kolumnie „Adres” jest nazwa typu, w kolumnie „Widok” — jego tryb wyświetlania, na przykład `article`. Lampka w kolumnie „Status” włącza i wyłącza typ. W menu wiersza są „Pełna edycja”, „Zobacz na stronie” przy włączonym typie i „Kategorie” przy typie z kategoriami. Po nich idą „Dodatkowe pola”, „Klonuj”, „Eksport”, „Aktywuj” albo „Dezaktywuj” i „Usuń”.

### Życie typu

* **Nowy typ** jest tworzony jako **wyłączony**: sprawdź ustawienia i włącz go. Można go zacząć od czystej kartki albo od profilu z pakietu.
* **Nazwa** — adres sekcji z małych liter łacińskich i cyfr, do 20 znaków, zaczyna się od litery. Panel nie przyjmuje nazwy modułu witryny, folderu systemowego ani nazwy już zajętej.
* **Włączanie** sprawdza katalog plików typu `uploads/node/<typ>`: musi być zapisywalny dla PHP i zamknięty przed bezpośrednim dostępem z przeglądarki. Zamyka go sama witryna: katalog leży poza katalogiem głównym dokumentów `public/`, a odwołanie do niego przez adres jest odrzucane. Przed włączeniem witryna sprawdza to sama: pobiera pod swoim adresem plik kontrolny `uploads/check.txt`. Typ włącza się tylko wtedy, gdy serwer nie wydał pliku. Jeśli plik został wydany albo witryna nie odpowiedziała, typ pozostaje wyłączony, a panel pisze „Typ … nie został włączony: serwer WWW nie blokuje bezpośredniego dostępu do jego katalogu plików lub katalog nie jest zapisywalny.”
* **Klonowanie**, **eksport** i **import** przenoszą definicję typu plikiem `node-<nazwa>.json` — bez materiałów i plików. „Klonuj” pyta o „Nową nazwę” i tworzy wyłączoną kopię typu. Import przyjmuje plik `.json` nie większy niż 1 MB i zawsze tworzy nowy wyłączony typ. Wypełnione pole „Nowa nazwa” zastępuje nazwę z pliku.
* **Usuwanie** jest możliwe tylko dla typu bez materiałów, kategorii i przesłanych plików. Razem z typem znika jego pusty katalog `uploads/node/<typ>`, a prawo `node-<typ>` zostaje odebrane wszystkim administratorom. Jeśli w katalogu są pliki, panel o tym poinformuje i niczego nie usunie. Usuń lub przenieś pliki w dziale „Menedżer plików” i spróbuj ponownie.
* **Wpisy usuniętych działów** — komentarze i „Ulubione” pozostałe po sekcjach, których już nie ma. Są pokazane osobnym blokiem na karcie „Typy” z przyciskiem usuwania; typu o takiej samej nazwie nie można utworzyć, dopóki te wpisy nie zostaną usunięte.

> [!IMPORTANT]
> **Nazwa typu po utworzeniu się nie zmienia** — to adres sekcji na witrynie. Wybierz ją przed utworzeniem.

> [!WARNING]
> Jeśli katalog główny dokumentów serwera wskazuje na cały projekt, a serwer sam wydaje pliki `uploads/`, typ się nie włączy. Skieruj katalog główny na `public/`; w nginx każdy adres `/uploads/` musi trafiać do `index.php` (`location ^~ /uploads/`).

Dodatkowe pola, reguły przesyłania plików i ocen typu zmienia się na wspólnych ekranach **„Dodatkowe pola”**, **„Menedżer plików”** i **„Oceny”**.

### Ustawienia typu

Formularz typu jest podzielony na karty: **„Podstawowe”**, **„Lista”**, **„Funkcje”**, **„Wysyłanie”**, **„Zasoby”** i **„Integracje”**. Karty przełączają się bez przeładowania, przycisk **„Zapisz”** zapisuje wszystkie karty naraz. Kropka przy nazwie karty oznacza niezapisane zmiany, a pole z błędem otwiera swoją kartę. Włączanie i wyłączanie ustawia przełącznik **„Tak / Nie”**.

> [!NOTE]
> Jeśli ustawienia nie przeszły kontroli, panel informuje, że typ odrzucił zmianę i niczego nie zapisano. W nawiasie po komunikacie stoi klucz ustawienia, które nie przeszło, na przykład `list.limit` dla pola „Materiałów na stronie”.

Jeśli typ w międzyczasie zapisał inny administrator, formularz niczego nie zapisuje i wymienia różniące się części. Dalej są te same dwie drogi co w formularzu materiału (sekcja 3, „Jednoczesna edycja”).

Nowy typ można zacząć od profilu z pakietu: selektor **„Profil”** w nagłówku działu przeładowuje formularz z wartościami profilu, opcja „Nie” daje czystą kartkę.

**Podstawowe.** „Nazwa (adres sekcji)”, „Tytuł” do 100 znaków, „Opis” do 1000 znaków, **„Rozszerzenie”** (`event`, `support`, `sync` albo puste) i „Sortowanie”, czyli kolejność typu na listach. „Rozszerzenie” zmienia się tylko w wyłączonym typie bez materiałów.

**Lista.**

* **Dozwolone sortowania** — jakie porządki może wybrać odwiedzający. To pola wyboru „Nowe”, „Zaktualizowane”, „Tytuł”, „Popularne” i „Najlepsze”. Co najmniej jedno musi być zaznaczone.
* **Sortowanie domyślne** i **kierunek sortowania**. Sortowanie domyślne musi być wśród dozwolonych.
* **Materiałów na stronie** — nie więcej niż limit z „Konfiguracji” (sekcja 7).
* **Indeks alfabetyczny** — filtr według pierwszej litery tytułu.
* **Pokazuj na liście** — pola wyboru „Kategoria”, „Umieścił” (autor), „Data” i „Wyświetlenia”.
* **Dozwolone widoki listy** — w jakich widokach odwiedzający może oglądać listę: „Karty”, „Kompaktowy”, „Lista”, „Akordeon”, „Kafelki”, „Panel boczny”. Jeśli dozwolony jest więcej niż jeden widok, w nagłówku listy na witrynie pojawia się przełącznik. Wybór odwiedzającego witryna pamięta przez rok.
* **Widok domyślny** — widok, który lista otrzymuje przed wyborem odwiedzającego. Zawsze należy do dozwolonych.

**Tryb wyświetlania** — zestaw szablonów motywu dla listy i strony materiału:

| Tryb | Jak wygląda |
|---|---|
| `default`, `article` | zwykła lista artykułów |
| `docs` | spis treści: tytuł, kategoria i jeden wiersz wstępu; strona bez autora i wyświetleń |
| `faq` | rozwijane pytania z odpowiedzią i linkiem „Więcej” |
| `files` | karty z przyciskiem pobierania, rozmiarem i liczbą pobrań; na stronie pliki stoją nad tekstem |
| `media` | kafelki z okładką; na stronie — odtwarzacz i galeria, potem pola i tekst |
| `support` | tylko dla rozszerzenia `support`: stan i priorytet zgłoszenia, formularz zamknięcia i ponownego otwarcia |
| `event` | tylko dla rozszerzenia `event`: data wydarzenia dużymi cyframi, jak kartka kalendarza, godzina, koniec i miejsce |

Okładką karty jest pierwszy obraz roli `poster`, a jeśli jej nie ma — pierwszy obraz roli z wyświetlaniem `image` lub `gallery`. Ta sama okładka trafia do mediów społecznościowych jako obraz strony.

**Bloki boczne** i **Bloki środkowe** — dwie listy pod trybem. Określają, które kolumny bloków są wyświetlane na stronach typu, czyli na liście, w kategorii i na stronie materiału. Bloki boczne przyjmują wartości „Lewe i prawe”, „Tylko lewe”, „Tylko prawe” albo „Wyłączone”. Bloki środkowe przyjmują wartości „Górne i dolne”, „Tylko górne”, „Tylko dolne” albo „Wyłączone”. Każdy typ ma własne kolumny, nowy typ otrzymuje „Tylko prawe” i „Górne i dolne”. To, co stoi w kolumnach, ustawia dział **„Bloki i banery”**.

**Funkcje** — co jest dozwolone dla materiałów typu:

| Funkcja | Co daje |
|---|---|
| Kategorie | kategoria główna i dodatkowe |
| Komentarze | dyskusja pod materiałem |
| Ocena | oceny materiałów |
| Ulubione | przycisk „Dodaj do ulubionych” |
| Ankiety | powiązanie ankiety z materiałem |
| Strona główna | oznaczenie do wyświetlania na stronie głównej |
| Przypinanie | przypięte materiały stoją na początku listy |
| Publiczne wysyłanie | odwiedzający przysyłają materiały przez formularz na witrynie |
| Sprawdzenie przed publikacją | to, co przysłali odwiedzający, trafia „Do sprawdzenia” |
| Publikacja zaplanowana i wygaśnięcie | data publikacji w przyszłości i data zakończenia |
| Powiązane materiały | linki do materiałów tego samego typu |
| Drzewo | zagnieżdżanie materiałów: dokument nadrzędny i podrzędne |

„Kategorie” nie dają się wyłączyć, dopóki typ ma kategorie. „Powiązane materiały” i „Drzewo” nie dają się wyłączyć, dopóki materiały typu mają takie powiązania.

**Wysyłanie.**

* **Kto może wysyłać** — wszyscy odwiedzający, zarejestrowani użytkownicy albo członkowie wybranych grup.
* **Publikują bez sprawdzenia** — grupy, których materiały są publikowane od razu, z pominięciem sprawdzenia. Po szybkiej edycji przez autora z takiej grupy opublikowany materiał pozostaje opublikowany. Jeśli wysyłać mogą tylko wybrane grupy, zaznacza się tu grupy spośród nich.
* **Powiadomienia** — „Powiadamiaj moderatorów o nowych materiałach do sprawdzenia” i „Powiadamiaj autora o decyzji”. Wiadomość o decyzji otrzymuje autor z kontem, gdy moderator publikuje jego materiał po sprawdzeniu, przenosi go do szkiców albo do kosza.
* **Okres wyświetlania, dni** — `0` oznacza brak terminu, największa wartość to 3650. W przeciwnym razie materiał autora jest zdejmowany z wyświetlania po tylu dniach od publikacji. Termin jest ustawiany, gdy autor publikuje od razu albo gdy moderator zatwierdza materiał po sprawdzeniu, jeśli data zakończenia nie jest jeszcze ustawiona. Własne materiały moderator publikuje bez tego terminu. Zdjęty materiał pozostaje w bazie. Autor widzi go w panelu użytkownika na stronie **„Moje materiały”**. Przyciskiem **„Przedłuż”** autor przywraca go na witrynę na ten sam okres, liczony od chwili kliknięcia, a jeśli publikacja dopiero nastąpi — od jej daty. W typie bez funkcji „Publikacja zaplanowana i wygaśnięcie” edycja materiału w panelu nie zmienia daty zakończenia.
* Częstotliwość wysyłania z jednego adresu IP ogranicza limit z „Konfiguracji” (sekcja 7).

> [!CAUTION]
> Jeśli wysyłać mogą wszyscy odwiedzający, a sprawdzenie przed publikacją jest wyłączone, **każdy gość publikuje od razu**. Taki typ nie zapisze się bez wyraźnego potwierdzenia **„Potwierdzam bezpośrednią publikację przez gości”**. Potwierdzenie działa na jeden zapis, przy następnym zaznacza się je ponownie. Przy otwartym wysyłaniu zostaw sprawdzenie włączone.

**Zasoby** — jakie pliki i linki są dołączane do materiałów. Każda rola stoi własnym zwiniętym blokiem: w nagłówku jej tytuł, klucz i tryb wyświetlania, po prawej — oznaczenia „Aktywna”, „Linki zewnętrzne” i „Zgłoszenia”. Kliknięcie nagłówka lub znaku „+” po jego prawej stronie rozwija wiersze bloku, ponowne je zwija; przeglądarka zapamiętuje wybór. Trzy bloki z oznaczeniem „Dodaj” są puste, dla nowych ról. Blok z pustym polem „Rola” przy zapisie nie jest brany pod uwagę: w ten sposób nowa rola pozostaje nierozpoczęta, a istniejąca zostaje usunięta, jeśli nie ma przesłanych zasobów. Każda rola ma:

* **Rola** — klucz z małych liter łacińskich, cyfr i `_`, zaczyna się od litery, do 50 znaków;
* **Tytuł** i **opis**;
* **Wyświetlanie** — jak rola jest pokazana na witrynie (tabela niżej);
* **Rodzaje** — pola wyboru `file` (plik), `image` (obraz), `audio` (dźwięk), `video` (wideo);
* **Rozszerzenia plików** — oddzielone przecinkami;
* **Limit rozmiaru** w bajtach;
* **Minimum** i **maksimum** zasobów tej roli w jednym materiale, maksimum nie mniejsze niż 1 i nie mniejsze niż minimum;
* **Sortowanie** — kolejność roli;
* **Linki zewnętrzne** — zezwolenie na link zamiast przesłanego pliku;
* **Zgłoszenia** — zezwolenie odwiedzającym na zgłaszanie niedziałającego zasobu; tylko przy wyświetlaniu `download` i `link`;
* **Aktywna** — rola działa.

| Wyświetlanie | Co pokazuje | Rodzaje |
|---|---|---|
| `image` | jeden obraz | `image` |
| `gallery` | galerię obrazów | `image` |
| `download` | pliki do pobrania z licznikiem | dowolne |
| `player` | odtwarzacz | `audio`, `video` |
| `link` | link zewnętrzny | `file` |
| `none` | nic — zasób jest przechowywany, ale nie jest wyświetlany (na przykład plakat na okładkę) | dowolne |

Typ ma jedną rolę w trybie `link`. Ma ona włączone „Linki zewnętrzne”, „Maksimum” równe 1, a „Rozszerzenia plików” i „Limit rozmiaru, bajty” puste. Tego samego adresu nie można przypisać dwóm materiałom typu.

Uczestnik, który nie moderuje typu, dodaje link zewnętrzny tylko do materiału, który trafia do sprawdzenia. Materiał publikowany od razu nie zapisze się z takim linkiem.

**Integracje** — przełączniki „Szukaj”, „Kanały RSS”, „Mapa strony” i „Bloki i banery”. Określają udział materiałów w wyszukiwaniu, RSS, mapie strony i w bloku materiałów. **Rodzaj strony dla wyszukiwarek** — `website`, `article` albo `news`. Określa, jak strona materiału jest opisywana dla wyszukiwarek i mediów społecznościowych.

---

## 5. Typy z pakietu

Nowa instalacja tworzy i włącza szesnaście typów z profili pakietu; każdy z nich można wziąć za podstawę nowego typu.

| Typ | Przeznaczenie | Tryb | Rozszerzenie |
|---|---|---|---|
| `news` | aktualności, z ankietami | `article` | — |
| `pages` | strony | `article` | — |
| `faq` | pytania i odpowiedzi | `faq` | — |
| `help` | pomoc techniczna | `support` | `support` |
| `jokes` | krótkie teksty | `default` | — |
| `content` | materiały z zewnętrznych źródeł | `article` | `sync` |
| `links` | katalog linków | `default` | — |
| `files` | archiwum plików | `files` | — |
| `media` | mediateka z odtwarzaczem | `media` | — |
| `docs` | dokumentacja z drzewem rozdziałów | `docs` | — |
| `album` | albumy zdjęć: okładka i galeria do 100 zdjęć, widok kafelków | `default` | — |
| `portfolio` | projekty witryny: klient, rok, link, usługi; na witrynie nie przyjmuje materiałów | `article` | — |
| `board` | tablica ogłoszeń: cena, miasto, telefon i e-mail widoczne dla wszystkich, z moderacją; ogłoszenie autora jest zdejmowane z wyświetlania po 30 dniach | `default` | — |
| `reviews` | opinie z obowiązkową oceną od 1 do 5; opinię może zostawić także gość, z moderacją | `default` | — |
| `events` | afisz wydarzeń: początek, koniec i miejsce, nadchodzące i archiwum, z moderacją | `event` | `event` |
| `jobs` | oferty pracy: wynagrodzenie, miasto, wymiar pracy, e-mail i link, z moderacją; oferta autora jest zdejmowana z wyświetlania po 30 dniach | `default` | — |

---

## 6. Rozszerzenia

### Pomoc techniczna (`support`)

Typ z rozszerzeniem `support` to zamknięty system zgłoszeń. Zgłoszenie to materiał; korespondencja — komentarze; kategorie — działy obsługi. Zgłoszenie widzą tylko jego autor i moderatorzy typu; dla gości sekcja jest niedostępna. Zgłoszenie tworzy użytkownik na witrynie, dlatego na karcie „Dodaj” panelu nie ma typów pomocy technicznej.

Lista materiałów takiego typu otwiera się jako **kolejka pomocy technicznej**. Na prawo od tytułu są **typ** i **status** publikacji, jak na zwykłej liście, oraz trzecie pole — **zgłoszenie** z wartościami „Oczekuje”, „Odpowiedziano”, „Zamknięte” albo wszystkie. Według priorytetu i osoby odpowiedzialnej sortuje się kliknięciem nagłówka kolumny. Kolumny kolejki to „Nr”, „Tytuł”, „Umieścił”, „Zgłoszenie”, „Priorytet”, „Odpowiedzialny”, „Aktywność” i „Opcje”. W menu wiersza są „Karta robocza zgłoszenia” i „Szczegółowy podgląd”, który otwiera zgłoszenie na witrynie. Domyślnie pokazane są opublikowane zgłoszenia, które czekają na odpowiedź pomocy technicznej. Przy innym statusie publikacji pole zgłoszenia domyślnie obejmuje wszystkie. Najpierw idą pilne, a wśród równych — te, które czekają dłużej.

Kartę otwiera pozycja „Karta robocza zgłoszenia” w menu wiersza kolejki. Pod kartą są tekst zgłoszenia i korespondencja. Odpowiada się na stronie zgłoszenia na witrynie, otwiera ją tytuł nad tekstem. Zapis karty sprawdza jej wersję. Jeśli kartę w międzyczasie zmieniono, panel niczego nie zapisuje i prosi o otwarcie aktualnego wpisu.

**Karta robocza** zgłoszenia ustawia:

* **Odpowiedzialny** — administrator z prawem do tego typu albo „Nieprzypisane”;
* **Stan** — „Oczekuje” (ruch po stronie pomocy technicznej), „Odpowiedziano” (ruch po stronie autora) albo „Zamknięte”. Odpowiedź autora przenosi zgłoszenie do stanu „Oczekuje”, odpowiedź pomocy technicznej — do stanu „Odpowiedziano”. Autor na witrynie widzi te same stany pełnym zdaniem: „Oczekuje na pomoc techniczną”, „Oczekuje na autora”;
* **Priorytet** — niski, normalny, wysoki, pilny.

Wiersz **Ostatnia aktywność** na karcie jest tylko wyświetlany.

Autor może sam zamknąć swoje zgłoszenie i otworzyć je ponownie. W zamkniętym zgłoszeniu nowa odpowiedź nie jest przyjmowana, dopóki zgłoszenie nie zostanie ponownie otwarte. Jeśli typ ma włączoną pocztę, o nowym zgłoszeniu dowiadują się subskrybujący administratorzy z prawem do typu. O odpowiedzi autora wiadomość otrzymuje osoba odpowiedzialna, o odpowiedzi pomocy technicznej — autor. W wiadomości nie ma tekstu odpowiedzi, tylko link. Jeśli osoba odpowiedzialna nie jest przypisana, o odpowiedzi autora dowiadują się wszyscy subskrybujący administratorzy z prawem do typu.

> [!IMPORTANT]
> Typ pomocy technicznej wymaga takich ustawień. Kategorie, komentarze i publiczne wysyłanie są włączone. Pozostałe funkcje, wszystkie integracje i role zasobów są wyłączone. Wysyłać mogą tylko zarejestrowani użytkownicy lub grupy. Tryb wyświetlania — `support`. Typ z innymi ustawieniami się nie zapisze.

### Zewnętrzne źródła (`sync`)

W typie z rozszerzeniem `sync` tekst materiału przychodzi z kanału RSS lub Atom. W formularzu materiału zamiast tekstu są pola **„Źródło tekstu (RSS lub Atom)”** i **„Okres sprawdzania, sekundy”**. Okres ustawia się od 300 sekund (5 minut) do 31536000 (rok), 0 oznacza tylko ręczne sprawdzanie. W nowym materiale pole ma wartość 3600, czyli godzinę. Źródło ustawia tylko moderator, dlatego publiczne wysyłanie w takim typie jest wyłączone. Kanał witryna pobiera z agentem `SLAED/<wersja> (Feed)`.

* Źródła sprawdza zadanie w tle `nodesync` co 5 minut. Za jednym uruchomieniem bierze tylko źródła, których termin nadszedł. Ich liczbę ogranicza ustawienie „Elementów na uruchomienie” tego zadania w dziale „Harmonogram zadań”, od 1 do 50. Źródła wyłączonego typu i materiałów w koszu zadanie pomija.
* Przycisk **„Sprawdź źródło teraz”** stoi pod formularzem edycji materiału, w bloku źródła, i sprawdza je natychmiast. Panel odpowiada „Tekst został zaktualizowany ze źródła.”, „Źródło się nie zmieniło.” albo „Źródło nie zostało sprawdzone: materiał został w międzyczasie zmieniony lub jest w koszu.” Jeśli źródła nie udało się odczytać, odpowiedź brzmi „Nie udało się odczytać źródła (…), poprzedni tekst został zachowany.”
* Jeśli materiał zdążono zmienić albo przenieść do kosza w trakcie sprawdzania, nowy tekst nie jest zapisywany.

> [!NOTE]
> Jeśli źródła nie udało się odczytać, poprzedni tekst zostaje zachowany, a następna próba jest odkładana: o 5 minut, potem dwa razy dłużej po każdym kolejnym błędzie, ale nie dłużej niż o dobę. W bloku źródła widać „Następne sprawdzenie”, „Ostatnie sprawdzenie”, „Ostatnia zmiana tekstu”, „Błędy z rzędu” i tekst ostatniego błędu.

### Wydarzenia (`event`)

W typie z rozszerzeniem `event` każdy materiał to wydarzenie. W formularzu materiału, w panelu i na witrynie, pod kategoriami są trzy pola. To **„Początek”** (obowiązkowe), **„Koniec”** (późniejszy niż początek, można zostawić pusty) i **„Miejsce”** (do 255 znaków).

* Lista typu pokazuje tylko **nadchodzące** wydarzenia, najbliższe jako pierwsze. Wydarzenie pozostaje nadchodzącym, dopóki nie minął jego koniec; bez końca — do końca dnia rozpoczęcia. Wydarzenie, które już się zaczęło i jeszcze się nie skończyło, stoi na liście jako pierwsze.
* Przycisk **„Archiwum”** w nagłówku listy pokazuje minione wydarzenia, nowsze na górze; ponowne kliknięcie wraca do nadchodzących.
* Kolejność ustawia samo rozszerzenie, dlatego w nagłówku takiej listy nie ma menu sortowania i kierunku.
* Strona wydarzenia otwiera się także po jego zakończeniu. Bloki, kanały RSS i wyszukiwanie pokazują wszystkie wydarzenia typu według daty publikacji, jak w zwykłym typie.

> [!IMPORTANT]
> Typ wydarzeń wymaga trybu wyświetlania `event`, a tryb `event` — rozszerzenia `event`. Typ z innym połączeniem się nie zapisze.

---

## 7. Konfiguracja

Karta **„Konfiguracja”** ustawia systemowe limity dla wszystkich typów:

| Limit | Domyślnie | Znaczenie |
|---|---|---|
| Zasobów jednego materiału | 100 | ile zasobów wszystkich ról może mieć jeden materiał; pułap dla maksimum każdej roli |
| Materiałów na stronie, najwyżej | 100 | największy rozmiar strony listy w dowolnym typie |
| Materiałów na przebieg synchronizacji | 500 | po ile materiałów naraz witryna przetwarza, gdy aktualizuje komentarze, powiązane materiały i mapę strony. Ta sama liczba ogranicza, ile dodatkowych kategorii i powiązań może mieć jeden materiał |
| Sekund między publicznymi zgłoszeniami z jednego IP, 0 — bez limitu | 60 | jak często jeden adres może przysyłać materiały przez formularz na witrynie. Limit nie dotyczy moderatorów typu |
| Sekund od utworzenia, w których autor może szybko edytować własny materiał, 0 — autor nie edytuje | 600 | ile czasu po utworzeniu autor ma na szybką edycję wstępu i tekstu na witrynie |

Pierwszy wiersz formularza, „Wersja formatu”, tylko pokazuje wartość i nie jest edytowany. W pola limitów wpisuje się liczby całkowite. Dwa terminy w sekundach przyjmują wartości od 0, pozostałe limity od 1. Liczba ma nie więcej niż dziewięć cyfr. W przeciwnym razie panel odpowiada „Limity nie zostały zapisane: podaj liczby całkowite, dla terminów od 0, dla pozostałych od 1.” i niczego nie zapisuje.

> [!NOTE]
> Zapis jest odrzucany w całości, jeśli choć jeden typ nie zmieści się w nowych limitach — komunikat podaje ten typ. Najpierw popraw ustawienia tego typu, potem obniżaj limit.

---

## 8. Prawa

Prawa nadaje się w formularzu administratora w dziale „Administracja”, polami wyboru na liście modułów. Ich etykiety są takie:

* **„Typy Node i ich ustawienia”** (prawo `node`) — zarządzanie typami, importem i ustawieniami. Nie daje praw do materiałów. Listę, edycję i stany otwiera tylko prawo do typu.
* **Tytuł typu**, na przykład „Aktualności” (prawo `node-<typ>`) — moderacja materiałów tego typu: lista, edycja, stany, zgłoszenia, kolejka pomocy technicznej, szybka edycja na witrynie w każdym stanie materiału.
* **Autor** materiału z kontem nie otrzymuje praw w panelu. Na witrynie ma dostęp tylko do szybkiej edycji wstępu i tekstu swojego materiału w granicach terminu z „Konfiguracji” (sekcja 7). Szczegóły — w sekcji 3, „Szybka edycja na witrynie”.

> [!NOTE]
> Administrator z pełnym dostępem ma wszystkie prawa do wszystkich typów. Moderatorowi z prawem tylko do `node-<typ>` karty „Typy”, „Nowy typ”, „Import” i „Konfiguracja” nie są pokazywane.
