# Monitoring

Dział **„Monitoring”** pokazuje na jednej stronie stan serwera. Są tu procesor, pamięć, dysk i sieć, ustawienia serwera WWW, PHP i bazy danych, zdarzenia bezpieczeństwa.

Na tej stronie widać, czy serwer jest sprawny, czy wystarcza mu pamięci i sieci i czy w dziennikach nie ma podejrzanych zdarzeń.

> [!NOTE]
> Dział jest dostępny tylko dla administratora z pełnym dostępem. Zaglądaj do niego regularnie, a usterkę zobaczysz, zanim stanie się awarią.

---

## 1. Strona główna

Strona składa się z okien. Kokpit i okno „Ruch i obciążenie” odświeżają się same, pozostałe okna pokazują dane z chwili otwarcia strony. Wiersz, którego wartości serwer nie podał, pokazuje „Brak informacji”.

### Kokpit „Stan serwera”

* **Cztery pierścienie** — obciążenie procesora, zajęta pamięć operacyjna, zajęte miejsce na dysku i trafienia w OPcache. Po najechaniu kursorem i w fokusie pierścień pokazuje szczegóły: rdzenie i częstotliwość, zajęte i wolne, pamięć i liczbę skryptów OPcache. Kolor pierścienia jest taki sam jak na stronie głównej panelu; jeśli kontrola lampki zadziałała, pierścień przyjmuje jej kolor.
* **Lampka z pulsem** — w środku kokpitu. Liczba oznacza strony witryny i panelu na minutę, policzone według statystyk z ostatniej godziny; gdy statystyki są wyłączone albo dziś nie ma jeszcze wpisów, zamiast liczby jest kreska. Tempo bicia serca i linia kardiografu pokazują nie odwiedzalność, lecz stan: im gorsze wyniki kontroli i wyższe obciążenie procesora, tym szybsze bicie.
* **Co pokazuje lampka.** Zielona — wszystkie kontrole są zaliczone. Niebieska — cisza. Kontrole są zaliczone, ale w ciągu godziny było mniej niż 20 stron. Jeśli w ciągu godziny nie było żadnej strony, linia staje się płaska, a serce szare. Żółta — coś wymaga uwagi, w linii widać pominięte uderzenie. Czerwona z pulsującą ramką — awaria. Kolor decyduje w pierwszej kolejności, dlatego żółta i czerwona lampka bije także przy zerze stron. Pod linią jest słowo stanu — „Stan stabilny”, „Cisza”, „Wymaga uwagi” albo „Awaria”.
* **Okienko lampki** — po najechaniu kursorem, w fokusie i po kliknięciu pokazuje kontrole, które zadziałały, czerwone na początku, z wynikiem po prawej. Nad nimi jest nagłówek „Wymagają uwagi”. Gdy wszystko jest w normie, w okienku jest jeden wiersz „Zaliczono wszystkie 13 kontroli”.
* **Wiersz liczb** pod pierścieniami — czas pracy serwera, średnie z bieżącej godziny i liczba odwiedzających online. Średnie to czas generowania, liczba zapytań SQL i szczytowa pamięć PHP jednej strony. Na początku godziny, dopóki nie ma jeszcze stron, średnie są wzięte z poprzedniej godziny. Gdy statystyki są wyłączone albo nie ma stron, zamiast średnich jest kreska.
* **Chip na żywo** — kokpit i okno ruchu odpytują serwer, dopóki karta jest otwarta na ekranie. Odstęp ustawia pole „Bloki na żywo panelu, sekundy (10–300)” w dziale „Konfiguracja”, w oknie „Listy i bloki na żywo”. Domyślnie jest to 10 sekund. Każde z nich ma własny chip. Po najechaniu kursorem i w fokusie chip pokazuje odstęp i wiek migawki serwera. Przycisk „Pauza” zatrzymuje odświeżanie tej części strony, „Wznów” je wznawia. Gdy obie części są wstrzymane, zapytania ustają. Jeśli migawka jest starsza niż trzy odstępy, lampka przygasa i zastyga. Oznacza to, że serwer nie zwraca świeżej migawki.

Kontrole lampki i ich progi:

| Kontrola | Żółty | Czerwony |
| --- | --- | --- |
| Procesor | od 75% | od 90% |
| Pamięć operacyjna | od 75% | od 90% |
| Dysk | od 80% | od 95% |
| OPcache | mniej niż 80% trafień albo wyłączony | — |
| Połączenia z bazą | od 75% limitu `max_connections` | od 90% |
| Bufor InnoDB | mniejszy niż rozmiar bazy | — |
| Pamięć PHP | szczyt od 75% `memory_limit` | od 90% |
| Generowanie strony | średnia z godziny ponad 0,5 s | ponad 2 s |
| Wersja PHP | okres wsparcia gałęzi minął | — |
| Baza i serwer WWW | okres wsparcia gałęzi bazy minął | — |
| HTTPS / HTTP/2 | adres witryny nie zaczyna się od `https://` albo żądanie nie przyszło przez HTTP/2 | — |
| Rozszerzenia PHP | brak zalecanego | brak wymaganego |
| Czas pracy | serwer uruchomiono ponownie mniej niż godzinę temu | — |

Okresy wsparcia są zapisane w samym systemie i aktualizują się z każdym wydaniem. Gałąź, której nie ma w tabeli, jest uznawana za neutralną, a nie za przestarzałą. Serwer WWW jest pokazany z wersją, ale bez oceny: dystrybucje łatają luki, nie zmieniając numeru wersji. Jeśli nie ma czym sprawdzić odczytów (na przykład baza nie odpowiedziała), kontrola jest uznawana za zaliczoną. Za load balancerem, który sam terminuje HTTP/2, serwer widzi HTTP/1.1, a kontrola protokołu ostrzega o tym.

### Ruch i obciążenie

Cztery kafelki — ruch wychodzący i przychodzący, CPU i RAM: bieżąca wartość, szczyt i średnia z okna wykresu. Niżej jest wykres na żywo tych samych serii. CPU i RAM są na skali procentowej, sieć — na własnej: wysokość jej linii wyznacza największa wartość w oknie.

Wykres przechowuje 30 punktów, każdy z czasem swojej migawki, dlatego podpis okna i oś są liczone według czasu, a nie według numeru punktu. Dopóki strona jest otwarta, punkty pojawiają się z odstępem panelu (domyślnie 10 sekund), a gdy nikt jej nie ogląda — raz na minutę. Dlatego okno obejmuje od 5 do 30 minut, a po przestoju nawet więcej. Z każdym nowym punktem linie płynnie przesuwają się w lewo. Pod kursorem jest przerywana linia pomocnicza, punkty wszystkich serii i okienko z ich wartościami.

### Serwer i PHP, oprogramowanie, OPcache

Czas pracy serwera, system operacyjny, serwer WWW, HTTPS, protokół, nazwa, adres, port i katalog główny witryny. Obok są pasek pamięci OPcache i ustawienia PHP: SAPI, silnik Zend, kodowanie, strefa czasowa, GD, kompresja. W bocznych oknach są wersje SLAED CMS, PHP, bazy i serwera WWW, stan OPcache, liczba skryptów w pamięci podręcznej i odsetek trafień.

### Baza danych i żądanie

Pasek pokazuje, jaką część bufora InnoDB zajmuje baza. Jest żółty, gdy baza jest większa niż bufor, i nie ma go, gdy serwer bazy nie podał rozmiaru bufora. Niżej są serwer, kodowanie, strefa czasowa, rozmiar pakietu, liczba połączeń i ich limit, rozmiar bazy, liczba tabel, nazwa bazy, użytkownik i tryb SQL. Druga połowa okna to pasek szczytowej pamięci tego żądania i jego szczegóły. Są to adres IP administratora, adres, ciąg zapytania, czas generowania, liczba zapytań do bazy i ich czas, język przeglądarki, ciasteczka i przeglądarka.

> [!NOTE]
> Ciasteczka są pokazane tylko jako liczba i nazwy. Wartości, w tym identyfikator sesji, nie są wyświetlane na ekranie.

### Bezpieczeństwo i magazyn

* **Bezpieczeństwo** — wszystko z ostatniej doby, jak mówi nagłówek okna. Są to nieudane logowania do panelu, ostatnie zdarzenie dzienników (czas, poziom i komunikat, bez surowego wiersza dziennika), błędy bazy i liczba wpisów w dziennikach błędów. Gdy w ciągu doby nie ma ani zdarzeń, ani błędów bazy, w tych wierszach jest „Nie”. Odpowiedzi witryny z kodem poniżej 500 (404, 403 i inne) nie wchodzą do tej liczby. To pomyłki odwiedzających i botów, a nie awarie. Widać je w dziale „Dzienniki”, w `error_site.log`.
* **Magazyn** — rozmiar folderów przesłanych plików, kopii zapasowych, dzienników i pamięci podręcznej, w nagłówku okna — data ostatniej kopii. Rozmiar przesłanych plików jest przeliczany raz na godzinę razem z migawką serwera: przejście dużego drzewa plików trwa zbyt długo, by robić je przy każdym otwarciu strony.

> [!IMPORTANT]
> Pilnuj rozmiaru folderów dzienników i pamięci podręcznej. Jeśli szybko rosną, wyczyść pamięć podręczną w dziale „Konfiguracja” i usuń zbędne dzienniki w dziale „Dzienniki”, aby nie wyczerpać przydziału hostingu.

### Dysk, limity, witryna

* **Dysk** — pasek „Zajęte i zarezerwowane”, wolne miejsce, szybkość odczytu i zapisu (tam, gdzie system ją podaje) i stan. Stan pokazuje „W normie” albo „Mało miejsca”, jeśli wolne jest mniej niż 10%. Mierzona jest partycja, na której leży witryna. Wolne to miejsce dostępne dla witryny. Systemy plików Linuksa trzymają część partycji (zwykle 5%) w rezerwie dla użytkownika root, a PHP nie oddziela tej rezerwy od zajętego miejsca. Dlatego udział tutaj i w pierścieniu „Dysk” jest większy niż „Użyte” polecenia `df`, mniej więcej o rozmiar rezerwy.
* **Limity** — limit pamięci, pamięć skryptu, czas wykonania, rozmiary POST i pliku, zezwolenie na przesyłanie plików, liczba plików i pól wejściowych naraz.
* **Witryna** — pasek pokazuje rozmiar pliku jako część limitu POST. Pełny pasek nie jest tu alarmem: plik po prostu może zająć całe żądanie. Żółknie, gdy limit pliku jest większy niż limit POST, bo dużego pliku serwer i tak nie przyjmie. Niżej jest stan witryny, statystyk, newslettera i pamięci podręcznej, a pod nimi wiersze „Aktualności” i „Katalog plików” z liczbą wpisów. „Newsletter” jest włączony, gdy w dziale „Harmonogram zadań” jest włączone jego zadanie.

### Rozszerzenia PHP

Rozszerzenia są pokazane według ich wagi dla SLAED. Każde wymagane i zalecane rozszerzenie ma ramkę w kolorze stanu i znak, a podpis grupy mówi, ile z nich jest. Pod grupą jest napisane, co tracisz bez brakującego rozszerzenia. Niżej są grupy „Inne włączone” i „Wyłączone”. W drugiej są rozszerzenia, które leżą w katalogu modułów PHP, ale nie są załadowane. Jeśli ten katalog jest zamknięty do odczytu, zamiast listy jest wiersz „Nie odczytano katalogu rozszerzeń” z wartościami `extension_dir` i `open_basedir`. APCu nie ma wśród zalecanych: SLAED go nie wywołuje.

| Grupa | Rozszerzenia |
| --- | --- |
| Wymagane przez SLAED | ctype, curl, filter, gd, json, mbstring, PDO, pdo_mysql, session |
| Zalecane | dom, fileinfo, intl, OPcache, openssl, Phar, sodium, zip, zlib |

---

## 2. Pomoc

Ta karta pokazuje ten tekst. Gdy w dziale „Konfiguracja” jest włączony parametr „Aktywować edytor stron pomocy?”, pod tekstem otwiera się edytor z formatowaniem Markdown. Jest to ten edytor, który wybrano w profilu administratora. Przycisk „Zapisz” zastępuje cały tekst pomocy, pusty tekst nie jest zapisywany. Dzięki temu karta służy jako wewnętrzna tablica ogłoszeń i notatnik zespołu administratorów.

Jej przeznaczenie to przechowywanie ważnych informacji technicznych. Możesz wpisywać tutaj:
* Instrukcje, procedury obsługi i ściągi (na przykład ścieżki do ważnych plików dziennika hostingu).
* Notatki służbowe o pracy serwera albo ostatnich zmianach konfiguracji systemu.
* Aktualne dane kontaktowe pomocy technicznej hostingu, działu rozliczeń albo innych specjalistów.

> [!WARNING]
> Wszystko, co zapisano na karcie „Pomoc”, widzą **wszyscy** administratorzy z pełnym dostępem. Dział jest dostępny tylko dla nich. Zapisuj tu hasła i inne dane dostępowe na własne ryzyko.

---

## 3. Kokpit na stronie głównej panelu

Nad kafelkami modułów na stronie głównej panelu jest kokpit „Stan systemu” — podsumowanie stanu samego systemu. Pierścienie i wiersz liczb są w nim takie same jak na stronie „Monitoring”, ale lampka jest inna. Pokazuje szesnaście kontroli SLAED (katalogi, dzienniki, kopia zapasowa, kolejka poczty, aktualizacje), a nie sygnały serwera. Kokpit widzi tylko administrator z pełnym dostępem, tak samo jak sam moduł.

* **Cztery pierścienie** — udział w limicie: obciążenie procesora, zajęta pamięć operacyjna, zajęte miejsce na dysku i trafienia w OPcache. Kolor pierścienia zależy od progów: do 50% zielony, do 75% niebieski, do 95% żółty, powyżej — czerwony (w OPcache odwrotnie: niepokój budzi mały odsetek trafień). Po najechaniu kursorem i w fokusie pierścień pokazuje szczegóły — rdzenie i częstotliwość, zajęte i wolne, pamięć i liczbę skryptów OPcache; każdy wiersz prowadzi do działu „Monitoring”.
* **Lampka w środku** — sygnał zbiorczy: szklany krążek, wokół którego biegnie kometa w kolorze najgorszej kontroli. W środku jest znak SLAED z liczbą zaliczonych kontroli z szesnastu, rząd szesnastu kresek (kontrola, która zadziałała, staje się wysoką kreską swojego koloru) i podpis. Zielony — stan stabilny. Żółty z rozchodzącym się pierścieniem i szybką kometą — coś wymaga uwagi. Czerwony z pulsującą ramką kokpitu — awaria. Niebieski z wolną kometą i leżącymi kreskami — cisza. Przy ciszy wszystkie kontrole są zaliczone, ale w ostatniej godzinie witryna miała mniej niż 20 wyświetleń. Ten sam kolor ma wiersz stanu nad pierścieniami, a obok jest liczba kontroli, które zadziałały.
* **Okienko lampki** — po najechaniu kursorem, w fokusie i po kliknięciu lampka pokazuje tylko kontrole, które zadziałały, czerwone na początku. Każda ma wynik po prawej i link do działu, w którym można to naprawić. Cztery kontrole błędów otwierają każda swój dziennik w dziale „Dzienniki”: `error_php.log`, `error_site.log`, `error_file.log` i `error_sql.log`. Gdy wszystko jest w normie, w okienku jest jeden wiersz „Zaliczono wszystkie 16 kontroli”.
* **Wiersz liczb** pod pierścieniami — wartości bez limitu. Są to średni czas generowania, średnia liczba zapytań SQL i średnia szczytowa pamięć PHP jednej strony witryny i panelu w bieżącej godzinie. W wierszu jest też liczba odwiedzających online. Na początku godziny, dopóki nie ma jeszcze stron, średnie są brane z poprzedniej godziny. W pierwszej godzinie doby poprzedniej godziny nie ma i do pierwszej strony jest kreska. Liczby pochodzą ze statystyk witryny, które zapisują obciążenie każdej strony według godzin; tę samą historię według dni i godzin pokazuje dział „Statystyki”. Odpytywania kokpitu i monitora nie są wliczane. Gdy statystyki są wyłączone albo w ciągu godziny nie było żadnej strony, zamiast średnich jest kreska.
* **Chip na żywo** na prawo od wiersza stanu — kokpit odświeża się sam z odstępem „Bloki na żywo panelu” (domyślnie 10 sekund), dopóki karta jest otwarta na ekranie. Po najechaniu kursorem chip pokazuje odstęp i wiek migawki serwera, według której narysowano pierścienie; jeśli wiek rośnie ponad odstęp, migawka się nie odświeża. Przycisk „Pauza” zatrzymuje odświeżanie, „Wznów” od razu pobiera świeże dane.

Kontrole lampki i ich progi. Kontrola, której zadanie jeszcze ani razu się nie uruchomiło, jest oznaczona niebieską kreską z wynikiem „czeka na pierwsze uruchomienie”. Tak bywa z kopią zapasową albo autotestem na świeżo zainstalowanej witrynie. Taka kontrola nie jest uznawana za awarię i nie wchodzi do liczby kontroli, które zadziałały. Jeśli zadanie mimo to się nie uruchomi, godzinę po jego terminie zadziała kontrola „Harmonogram zadań”.

| Kontrola | Żółty | Czerwony |
| --- | --- | --- |
| Ochrona katalogów | autotestu nie było od ponad doby albo odpowiedź jest niejasna | katalog systemowy jest dostępny z sieci WWW |
| Plik instalacyjny | `setup.php` leży w katalogu głównym witryny | — |
| Błędy PHP | od 1 na dobę w `error_php.log` | od 100 na dobę |
| Błędy witryny | od 1 na dobę w `error_site.log`: awarie modułów, poczty, mapy strony i odpowiedzi 500 i wyższe; 404, 403 i inne odpowiedzi poniżej 500 nie są liczone | od 100 na dobę |
| Błędy plików | od 1 na dobę w `error_file.log`: pamięć podręczna, przesyłanie plików, operacje na plikach | od 100 na dobę |
| Błędy bazy danych | od 1 na dobę w `error_sql.log` | od 10 na dobę |
| Dysk | zajęte ponad 75% | wolne mniej niż 10% |
| Kopia zapasowa | starsza niż termin z formularza zadania `dbbackup` w dziale „Harmonogram zadań” (domyślnie 7 dni) albo tworzenie kopii jest wyłączone | brak jakiejkolwiek kopii |
| Nieudane logowania | od 20 nieudanych logowań do panelu na dobę | — |
| Zdarzenia bezpieczeństwa | od 1 na dobę | — |
| Harmonogram zadań | włączone zadanie spóźnia się o ponad godzinę | — |
| HTTPS | adres witryny w dziale „Konfiguracja” nie zaczyna się od `https://` | — |
| OPcache | wyłączony | — |
| Wersja PHP | niższa niż 8.5.0 | — |
| Poczta | wiadomość czeka w kolejce dłużej niż godzinę | — |
| Aktualizacje | znaleziono nowe wydanie | wydanie zawiera poprawki bezpieczeństwa |

> [!TIP]
> Plik instalacyjny, autotest katalogów i wersja PHP nie mają na stronie głównej osobnych komunikatów — informuje o nich lampka. Jeśli lampka nie jest zielona, najedź na nią kursorem. Każdy wiersz okienka prowadzi tam, gdzie można usunąć przyczynę. Wiersz „Plik instalacyjny” nie ma linku. Plik `setup.php` trzeba usunąć z katalogu głównego witryny.

---

## Dla administratora serwera i programisty

* **Odświeżanie strony** — kokpit i okno ruchu pobierają dane jednym żądaniem w tle, które zwraca migawkę w formacie JSON. To żądanie nie przedłuża sesji administratora.
* **Dane serwera** — liczby procesora, sieci i dysku witryna odczytuje z systemu operacyjnego. W Linuksie są to pliki `/proc/cpuinfo`, `/proc/net/dev` i `/proc/diskstats`. W Windows jest to jedno wywołanie PowerShell na migawkę, przerywane po 10 sekundach, jeśli system nie odpowiedział. Taka migawka nie jest zapisywana i zostają poprzednie liczby z rosnącym wiekiem.

> [!CAUTION]
> **Hosting współdzielony.** Na hostingu współdzielonym (shared) odczyt folderu `/proc/` bywa zablokowany ustawieniem `open_basedir` albo regułami dostawcy hostingu. Wtedy wykresy procesora i sieci pozostają puste (0%). To ograniczenie hostingu, a nie błąd witryny.

* **Jedna migawka serwera** — obciążenie procesora, pamięć, dysk, sieć i czas pracy zapisuje do pliku `storage/logs/monitor.json` jeden proces. Kokpit strony głównej, „Monitoring” i strona prezentacji tylko odczytują ten plik. Migawka odświeża się nie częściej niż odpytywanie panelu, czyli raz na odstęp „Bloki na żywo panelu”, a ten odstęp nie jest krótszy niż 10 sekund. Pomiar wykonuje jedno żądanie, pozostałe w tym czasie dostają poprzednie liczby. Dlatego pomiar nie opóźnia innych stron panelu. Dopóki nikt nie otwiera panelu, migawkę raz na minutę wykonuje zadanie „Server monitor sample”. Jeśli migawka jest starsza od odstępu panelu o ponad minutę, zadanie kończy się błędem i widać to w dziale „Harmonogram zadań”.
* **Pamięć podręczna obliczeń** — wyniki parsowania dzienników, rozmiary folderów, rozmiar bazy i kolejki są przechowywane przez minutę w plikach pamięci podręcznej witryny w `storage/cache/`. Dlatego „Monitoring” nie liczy ich od nowa przy każdym żądaniu. Pamięć podręczna nie zależy od rozszerzeń PHP i działa tak samo przy każdym sposobie uruchomienia PHP, czy to FPM, CGI, czy moduł serwera WWW.
