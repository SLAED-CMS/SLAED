# Konfiguracja

Dział **Konfiguracja** przechowuje ogólne ustawienia witryny i panelu. Wszystko, co zapisano na jego kartach, trafia do pliku `config/global.php`. Dział jest dostępny tylko dla administratora z pełnym dostępem.

Ustawienia są podzielone na 5 kart tematycznych, a wszystkie ich zmiany zapisuje wspólny przycisk „Zapisz” na dole każdej karty. Obok nich na tym samym pasku są „Zamiany” — osobna strona z własnym plikiem `config/replace.php` i własnym formularzem — oraz „Pomoc”, która otwiera tę pomoc. Ustawienia poczty wychodzącej są w dziale **„Poczta”**, na karcie „Transport”.

**Znajdź ustawienie.** Pole w nagłówku działu przeszukuje nazwy wszystkich pól wszystkich kart: wybrany wiersz otwiera swoją kartę i ustawia kursor w polu. Klawisz „/” przenosi fokus do wyszukiwania, a Ctrl+K pokazuje te same ustawienia w grupie „Ustawienia”.

**Kontrola przed zapisaniem.** Pole jest sprawdzane po pierwszej próbie zapisu i przy opuszczeniu go. Jeśli coś jest wypełnione błędnie, formularz nie zostaje wysłany: u góry pojawia się podsumowanie „Nie zapisano, popraw: …” z linkami do pól, także do pól ukrytych kart. Karta, na której są zmienione pola, jest oznaczona kropką.

**Wyjście bez zapisania.** Jeśli na stronie są zmiany, panel pyta o potwierdzenie przed otwarciem linku lub wysłaniem innego formularza; przy zamknięciu i odświeżeniu karty pyta przeglądarka. Pole, któremu przywrócono poprzednią wartość, nie liczy się jako zmiana. Tak samo działa każdy formularz panelu.

**Odpowiedź po zapisaniu.** Udany zapis odpowiada „Zmiany zostały pomyślnie zapisane.” i otwiera tę samą kartę. Przy odmowie nic nie zostaje zapisane. Formularz otwiera się z zapisanymi wartościami, więc wprowadzone dane trzeba będzie wpisać ponownie. Odmowy są takie:

* „Niezgodność tokena bezpieczeństwa!” — token bezpieczeństwa formularza się nie zgadza. Otwórz dział ponownie i spróbuj jeszcze raz.
* „Sprawdź wartość pola «…»” — nie przyjęto nazwy witryny lub logo witryny.
* „Pole «…» przyjmuje liczbę od … do ….” — liczba spoza granic. Granice zebrano w tabeli na końcu pomocy.
* „Nieprawidłowy szablon SEO” z wyjaśnieniem — błąd w szablonie Open Graph lub Schema.org; zasady szablonów opisuje sekcja 2.
* „Wystąpił błąd podczas zapisu pliku!” — serwer nie mógł zapisać `config/global.php`. Sprawdź prawa zapisu. Jeśli PHP nie może zapisać pliku, dział pokazuje u góry ostrzeżenie.
* „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” — najpierw wykonaj przywracanie; opisuje je niżej sekcja „Przywracanie konfiguracji”.

---

## 1. Podstawowe

Zarządzanie podstawowymi informacjami systemowymi i zachowaniem witryny. Karta składa się z sześciu okien; przycisk „Zapisz” pod nimi zapisuje naraz wszystkie karty formularza.

**Okno „Witryna”**:
* **Nazwa strony** — globalny tytuł projektu: pole wymagane, do 255 znaków, bez znaków sterujących. Zapisuje się tak, jak została wpisana, i jest sprawdzana tak samo jak w kreatorze strony.
* **Adres strony internetowej** — pełny URL projektu ze schematem (na przykład `https://slaed.loc`). Ukośnik na końcu jest usuwany przy zapisie.
* **Opis** — krótki opis witryny, pole wymagane. Pojawia się w tytule strony głównej po nazwie witryny, jeśli nie jest dłuższy niż 60 znaków, oraz w opisie kanału RSS.
* **Data otwarcia strony** — data uruchomienia projektu.
* **E-Mail administratora** — adres nadawcy (`Od`) w wiadomościach witryny. Na ten adres przychodzą też powiadomienia systemu bezpieczeństwa.
* **Moduł ładowany na stronie głównej** — moduły wyświetlane na stronie głównej witryny. Gdy zaznaczono kilka, wyświetla się losowy spośród tych, które są otwarte dla odwiedzającego.
* **Globalny czas systemowy** — strefa czasowa witryny. Według niej witryna i panel pokazują datę i godzinę.
* **Zamknąć stronę na czas prac konserwacyjnych?** — przy „Tak” odwiedzający zamiast dowolnej strony witryny widzi komunikat „Strona jest chwilowo niedostępna, są prowadzone prace konserwacyjne.”, a serwer odpowiada kodem 503. Zalogowany administrator widzi witrynę jak zwykle, panel działa.

**Okno „Wygląd”**:
* **Motyw** — wybór bieżącego szablonu z folderu `public/templates/`.
* **Wybór logo witryny** — lista plików `.gif`, `.png`, `.jpg`, `.jpeg`, `.svg` i `.webp` z folderu `public/templates/TWOJ_MOTYW/images/logos/`. Lista pokazuje logo motywu, który jest teraz zapisany. Jeśli zmieniasz motyw, najpierw go zapisz, a potem wybierz logo nowego motywu. Wiersz **Logo strony** pod nią pokazuje wybrany plik. Pliku, którego nie ma w folderze, formularz nie przyjmie i wskaże pole w ostrzeżeniu.
* **Wybór logo panelu administratora** — taka sama lista z folderu `public/templates/admin/images/logos/`; wybrany plik pokazuje wiersz **Logo panelu administratora**. Jeśli pliku nie ma w folderze, zamiast odmowy zapisuje się standardowe logo `slaed-logo-wordmark-gradient-blue.svg`.
* **Edytor użytkownika** — edytor treści dla odwiedzających i użytkowników. To jedyne miejsce, w którym się go wybiera. Edytora administratora nie ustawia się tutaj; wybiera się go w profilu każdego administratora w dziale „Administracja”. Wszystkie edytory, formaty przechowywania i pracę z surowym HTML opisuje niżej sekcja „Edytory treści”.
* **Podświetlanie składni kodu** — jak witryna pokazuje bloki kodu w tekstach. „Standardowa metoda PHP” koloruje kod za pomocą PHP. „Standardowa metoda PHP z numeracją” robi to samo i numeruje wiersze. „Biblioteka Syntax Highlighter” dołącza do bloku skrypt podświetlania i przekazuje mu język bloku.

**Okno „Sesje i cookies”**:
* **Nazwa pliku cookie dla użytkowników** / **Nazwa sesji dla administratorów** — wewnętrzne nazwy do autoryzacji. Jednakowe nazwy nie są zapisywane. Gdy się pokrywają, dostają przedrostki `user-` i `admin-`.
* **Czas przechowywania pliku cookie użytkownika, w dniach** — czas życia pliku cookie autoryzacji i pliku cookie wybranego języka.
* **Czas trwania sesji, w minutach** — ile minut odwiedzający bez nowych żądań pozostaje na liście „Teraz online”. Wpisy starsze niż ten czas są usuwane. Pole działa, dopóki są włączone sesje odwiedzających.
* **Aktywować sesje odwiedzających?** — włącza zliczanie odwiedzających online i sekcję „Teraz online” w bloku „Informacje użytkownika” (liczniki, „Więcej” z listą odwiedzających, „Odśwież”).
* **Pokazywać boty wyszukiwarek w bloku użytkowników?** — przy „Tak” boty są osobnym wierszem w liczniku sekcji „Teraz online” i trafiają na listę „Więcej”. Przy „Nie” wiersza botów nie ma, a same boty są liczone jako goście. Którego odwiedzającego uznaje się za bota, ustawia się w ustawieniach działu „Statystyki”.

**Okno „Listy i bloki na żywo”**:
* Pierwsze cztery pola okna ustawiają stronicowanie dla całego systemu:
  * **Wpisów na stronie serwisu** (domyślnie 15) — rozmiar strony list witryny. To komentarze, prywatne wiadomości, wyszukiwanie, forum, ankiety, użytkownicy, dziennik logowań i „Moje materiały” w panelu użytkownika, Changelog. Moduł może ustawić własną liczbę w swoich ustawieniach; puste pole przyjmuje tam tę liczbę. Typ treści ustawia rozmiar strony sam, w swoim formularzu.
  * **Numerów stron w paginacji serwisu** (domyślnie 8) — ile numerów wokół bieżącej strony pokazuje stronicowanie witryny; pierwsza i ostatnia strona są widoczne zawsze, a przerwę zastępuje wielokropek. Moduł z wąskim miejscem na stronicowanie może ustawić własną liczbę, jak prywatne wiadomości (5).
  * **Wierszy na stronie panelu domyślnie, dopóki na liście nie wybrano własnej liczby** (domyślnie 50) — rozmiar strony wszystkich list panelu. Liczba obowiązuje, dopóki w wyborze liczby wierszy przy stronicowaniu nie wybrano własnej. Moduły nie mają własnej liczby dla panelu.
  * **Numerów stron w paginacji panelu** (domyślnie 10) — jedna liczba dla wszystkich list panelu.
* Kolejne trzy pola ustawiają odstępy odświeżania w tle dla wszystkiego, co odświeża się samo. Wartości spoza granic formularz nie zapisuje i podaje pole z jego granicami.
  * **Bloki na żywo strony, sekundy (5–300, 0 = wył.)** (domyślnie 10) — bloki „Informacje użytkownika” i „Ankieta”. Przy `0` nie odświeżają się same i nie mają chipa na żywo. W bloku „Informacje użytkownika” zostaje przycisk „Odśwież”. Odświeżanie w tle rysuje blok „Informacje użytkownika” od nowa, więc rozwinięta lista „Więcej” zwija się przy kolejnym odświeżeniu.
  * **Bloki na żywo panelu, sekundy (10–300)** (domyślnie 10) — kokpit strony głównej, „Monitoring”, bieżący miesiąc działu „Statystyki” i okno „Obserwacja”. Z tym samym odstępem pobierana jest migawka serwera, czyli nie częściej, niż odpytuje panel, i nie częściej niż raz na 10 sekund.
  * **Powiadomienia, sekundy (30–600)** (domyślnie 60) — dzwonek i blok „Wymagają uwagi” w panelu, kolejka pływającego menu i licznik prywatnych wiadomości na witrynie.

**Okno „Panel”**:
* **Notatki administratora** — notatnik dla administratorów. Tekst widzą wszyscy administratorzy u góry strony głównej panelu; gdy pole jest puste, notatki tam nie ma.
* **Link do strony sprawdzania adresu IP** — adres usługi sprawdzania, na przykład `https://whatismyipaddress.com/ip/`. Adres IP na listach staje się linkiem, który otwiera się w nowej karcie. Link składa się z tego adresu i samego IP, dlatego IP musi dać się dopisać na końcu adresu.
* **Aktywować edytor stron pomocy?** — przy „Tak” administrator z pełnym dostępem edytuje tekst pomocy bezpośrednio na karcie „Pomoc” działu.

**Okno „Debugowanie”**:
* **Aktywacja rozszerzeń debugowania** — pola wyboru określają, które bloki pokazuje panel debugowania. „Dezaktywuj” wyłącza go całkowicie, niezależnie od tego, które pola wyboru są zaznaczone obok. „Wydajność systemu” dodaje blok o tej nazwie, a dla administratora także blok „Błędy i ostrzeżenia”. `POST`, `GET`, `COOKIE`, `FILES`, `SESSION` i `SERVER` pokazują te dane żądania; pusty zestaw nie jest wyświetlany. `MySQL` pokazuje zapytania do bazy danych.
* **Widoczność funkcji debugowania** — komu pokazywać panel debugowania. „Wszyscy odwiedzający” otwiera go każdemu, kto wszedł na witrynę. „Tylko administratorzy” pokazuje go tylko administratorowi z pełnym dostępem; pozostali administratorzy go nie widzą.
* **Wyświetlać szybkość generowania strony?** — wiersz z czasem generowania i liczbą zapytań w stopce strony.
* **Tryb deweloperski?** — przy „Tak” adres każdego stylu i skryptu dostaje wersję według zawartości pliku od nowa przy każdym żądaniu, więc zmiana pliku jest widoczna od razu. Zamiast szablonu, którego nie znaleziono lub nie udało się zbudować, strona pokazuje ostrzeżenie z jego ścieżką. Na witrynie produkcyjnej zostaw „Nie”.

---

## 2. SEO

Ustawienia optymalizacji dla wyszukiwarek w trzech oknach: „Tytuły i opis”, „Przekierowania” i „Znaczniki”.

**Okno „Tytuły i opis”**:
* **Znak oddzielający nazwy i nagłówki** — znak między częściami tytułu strony, na przykład `-` lub `|`. Zapisuje się jeden znak, pierwszy z wpisanych.
* **Używać długich tytułów?** — przy „Tak” tytuł strony składa się z nazwy materiału, kategorii, modułu i nazwy witryny, rozdzielonych wybranym znakiem. Przy „Nie” w tytule jest tylko nazwa strony. Tytuł strony głównej nie zależy od przełącznika.
> [!NOTE]
> **Adresów stron** nie trzeba konfigurować. Każda strona ma jeden czytelny adres bez numeru, na przykład `/files/moduli`, `/forum/modul-poiska` lub `/users/eduard`. Jest on zarazem kanoniczny (`rel=canonical`). Strony listy dostają `?page=2`.
>
> * Adres materiału powstaje z tytułu przy pierwszej publikacji. Później zmienia go tylko pole „Adres” w formularzu materiału.
> * Stary adres na zawsze zostaje przy swojej stronie i przekierowuje na nowy.
> * Każdy inny zapis tego samego adresu witryna przekierowuje na poprawny jednym stałym przekierowaniem z kodem **301**. To adres z zapytaniem `index.php?name=…`, wielkie litery, ukośnik na końcu, `/index.php/…` i `?num=`.
> * Adres usuniętej strony odpowiada kodem **410**. Numer za ostatnią stroną listy i `?page=` na stronie bez listy odpowiadają kodem **404**.
> * Znaczniki reklam i liczników (`utm_*`, `PHPSESSID`, `fbclid`, `gclid` i podobne) nie trafiają do adresu kanonicznego. Strona wyszukiwania jest zamknięta dla indeksowania.
> * Czytelnych adresów nie można wyłączyć. Separatory też są stałe: `/` między sekcją a nazwą, `-` między słowami nazwy.
>
> **Czego potrzeba od serwera.** Serwer zwraca `index.php` dla każdego adresu, któremu nie odpowiada plik ani folder. W Apache i LiteSpeed robi to plik `public/.htaccess`, który wymaga modułu `mod_rewrite`. W nginx robi to reguła `try_files` z pliku `nginx.conf.example`. Bez tego otwiera się tylko strona główna, a każda inna strona odpowiada błędem 404 samego serwera.

**Okno „Przekierowania”**:
* **Zawsze używać HTTPS (przekierowywać z http)?** — przekierowanie 301 każdego żądania `http` na `https`. Uwzględnia nagłówek `X-Forwarded-Proto`, więc za proxy lub load balancerem (połączenie SSL kończy się na zewnątrz) nie wpada w pętlę. **Włączaj tylko wtedy, gdy HTTPS jest skonfigurowany na serwerze.** Bez HTTPS witryna i panel przestaną się otwierać, bo każde żądanie trafi na `https`. Proxy, które nie przekazuje nagłówka `X-Forwarded-Proto`, dostanie nieskończone przekierowanie.
* **Jedna domena (przekierowywać www na główną)?** — przekierowanie 301 z każdej innej nazwy witryny na tę, która jest zapisana w polu **„Adres strony internetowej”**: na przykład `www.site.ru` → `site.ru` lub odwrotnie. Usuwa duplikaty www i kopii lustrzanych; ścieżka i parametry żądania zostają zachowane.

> [!NOTE]
> Oba przekierowania i ujednolicanie adresów stron wykonuje sam silnik. Reguły w `.htaccess` ani w ustawieniach nginx nie są do nich potrzebne, więc działają na każdym serwerze i obejmują całą witrynę razem z panelem. Błędny protokół lub host razem ze starym adresem strony poprawia jedno przekierowanie. W pakiecie oba przełączniki są **wyłączone**.

**Okno „Znaczniki”**:
* **Włączyć Open Graph?** — przy „Tak” każda strona witryny dostaje znaczniki Open Graph dla podglądów w mediach społecznościowych. Standardowy zestaw to nazwa witryny, język, tytuł, opis, obraz, typ i adres strony.
* **Szablon Open Graph** — własne znaczniki. Znacznik o nazwie standardowego zastępuje go, pozostałe są dodawane. Szablon składa się tylko ze znaczników `<meta>` i każdy z nich ma `property="og:…"` oraz `content="…"`. Pusty szablon zostawia standardowy zestaw.
* **Włączyć Schema.org?** — przy „Tak” strona dostaje znaczniki Schema.org dla wyszukiwarek. Opisują one stronę, na stronie głównej także witrynę, oraz ścieżkę do strony przez sekcje.
* **Szablon Schema.org** — własne obiekty, dodawane do standardowych. Szablon składa się z jednego lub kilku bloków `<script type="application/ld+json">`, w każdym jeden obiekt JSON. Poza tymi blokami w polu nie może być nic.

W obu szablonach działają symbole zastępcze. Ich lista z objaśnieniami jest pod każdym polem: `[site]`, `[loc]`, `[title]`, `[desc]`, `[img]`, `[type]`, `[url]`, `[homeurl]`, `[logo]`, `[time]`, `[mtime]`, `[ctitle]`, `[headline]`, `[author]`. Formularza z innym słowem w nawiasach kwadratowych lub z szablonem niezgodnym z tymi zasadami system nie zapisuje. Odpowiada wtedy „Nieprawidłowy szablon SEO” i podaje zbędny symbol zastępczy, pole lub przyczynę.

---

## 3. Lokalizacja

Zarządzanie wielojęzycznością projektu i wykrywaniem kraju odwiedzającego.

**Okno „Język”**:
* **Domyślny język** — główny język witryny używany domyślnie (pliki są brane z katalogu `lang/`).
* **Aktywować funkcje wielojęzyczne?** — pozwala używać kilku języków; materiały z podanym językiem są wyświetlane tylko w nim.
* **Wyświetlać flagi zamiast listy rozwijanej?** — przełącznik języków w postaci flag zamiast listy rozwijanej.
* **Automatycznie przełączać język witryny według kraju odwiedzającego?** — przy pierwszej wizycie (dopóki nie ma pliku cookie z wyborem języka) kraj jest ustalany po IP przez GeoIP. Odwiedzający jest przekierowywany na odpowiedni język (na przykład DE → niemiecki, US/GB → angielski). Automatyczne przełączanie nie dotyczy botów wyszukiwarek. Wymaga włączonego wykrywania kraju (niżej).

**Okno „GeoIP”**:
* **Wykrywać kraj odwiedzającego po IP?** — główny przełącznik. Od niego zależą flagi krajów na listach odwiedzających („Teraz online”, dział „Monitoring”), przełączanie języka według kraju i kraje w statystykach.
* **Czas pamięci podręcznej GeoIP, w sekundach** — wynik wykrywania po IP jest przechowywany w pamięci podręcznej, aby nie czytać bazy przy każdej odsłonie (domyślnie 86400 = doba).
* **Anonimizować IP przed zapisaniem?** — przy zapisie danych geograficznych adres jest zastępowany nieodwracalnym skrótem (sha1) — zalecane dla zgodności z RODO.
* **Zapisywać pełny adres IP?** — przechowywać oryginalny adres w całości. Pełny IP jest zapisywany tylko przy połączeniu „Zapisywać pełny adres IP = Tak” i „Anonimizować = Nie”; we wszystkich pozostałych przypadkach zapisywany jest skrót.
* **Test IP** — pole do sprawdzania. Wpisz adres i zapisz. Tabela „Parametry” na dole karty pokaże kraj, nazwę kraju, kontynent, ASN, organizację, dostawcę i status. Wiersz bez danych pokazuje „Nie”, a przy wyłączonym wykrywaniu kraju „Nie” jest we wszystkich wierszach. Wpis, który nie jest adresem IP, nie zostaje zapisany, a pole pozostaje puste.
* **Tabela baz** pod oknem — lokalne bazy MaxMind: **Baza krajów** (`storage/geoip/country.mmdb`) i **Baza ASN** (`storage/geoip/asn.mmdb`). Kolumny pokazują rozmiar, datę i ścieżkę pliku, a w kolumnie „Status” jest „Znaleziono” lub „Nie znaleziono”. Bazy są na serwerze — przy wykrywaniu nie są wykonywane żadne zewnętrzne zapytania.

---

## 4. Cenzura

Automatyczna zamiana zakazanych słów w tekstach odwiedzających. Trzy pola znajdują się w oknie „Cenzura”.

* **Sposób cenzury** — „Nie” wyłącza cenzurę, „Filtrowanie słów w tekście” ją włącza.
* **Zamiana zakazanych słów na** — znaki, które zajmują miejsce słowa, na przykład `***`. Pole wymagane, do 10 znaków. Spacje są z niego usuwane przy zapisie, a litery łacińskie stają się małe: `[CUT OFF]` zapisze się jako `[cutoff]`.
* **Zakazane słowa** — wymagana lista rozdzielona przecinkami, bez spacji. Spacje są usuwane przy zapisie, więc dwa słowa rozdzielone spacją zleją się w jedno.

**Jak to działa.** Słowo jest zamieniane, gdy odwiedzający lub użytkownik wysyła tekst. Tekstów administratorów cenzura nie zmienia. Słowo jest zamieniane także wewnątrz innego słowa. Litery łacińskie są porównywane bez uwzględnienia wielkości liter, cyrylica — z uwzględnieniem, dlatego „Слово” i „слово” trzeba wpisać na listę oba.

---

## 5. Zamiany

Reguły, według których słowo w tekście jest przy wyświetlaniu zamieniane na inny tekst lub HTML, na przykład na link. Strona jest dostępna tylko dla administratora z pełnym dostępem, ponieważ reguły wstawiają HTML bez sprawdzania.

**Gdzie działa.** Każdy typ treści ma własne reguły: typ wybiera się na drugim pasku kart, a przycisk „Zapisz” zapisuje tylko jego. Reguły działają w tekstach materiałów tego typu, w komentarzach do nich i w ich dodatkowych polach typu „Pole tekstowe”. Można ich zapisać do 50 na typ. Po zapisaniu nowe reguły są widoczne od razu, pamięci podręcznej nie trzeba czyścić.

**Pola reguły:**
* **Słowo** — czego szukać. Zapisywane są litery, cyfry, spacje wewnątrz i znaki `% & / . : ; _ - =`. Plus przy zapisie staje się spacją, pozostałe znaki są odrzucane, podobnie jak spacje na brzegach. Kropka w słowie oznacza dowolny znak.
* **Treść** — na co zamienić, tekst lub HTML. Nie zostawiaj tego pola pustego: wpisane słowo zamieni się wtedy na cyfrę `0`.

Znaku `|` nie można wpisywać w żadnym z dwóch pól, ponieważ oddziela on części reguły. Formularz z taką regułą niczego nie zapisuje i odpowiada „Znak | oddziela reguły i nie jest przyjmowany w zamianie” z numerami takich bloków.

**Jak dodać i usunąć.** Ikona „+” po prawej stronie nagłówka bloku „Zamiana N” otwiera następny blok, a ponowne kliknięcie go ukrywa. Aby usunąć regułę, wyczyść oba pola lub wpisz w nie `0` i zapisz: blok zniknie, a następne przesuną się na jego miejsce. Jeśli wyczyścisz tylko „Słowo”, reguła zostanie na liście, ale nie będzie działać.

> [!WARNING]
> **Wielkość liter i części słów.** W przypadku liter łacińskich wielkość liter nie ma znaczenia: reguła `slaed` zadziała zarówno na „SLAED”, jak i na „Slaed”. W przypadku cyrylicy wielkość liter ma znaczenie: „Новость” i „новость” to dwie różne reguły. Reguła działa też wewnątrz innych słów: „płatny” zostanie zamieniony także w słowie „bezpłatny”. Spacje na brzegach są obcinane przy zapisie, więc nie da się w ten sposób wyodrębnić osobnego słowa.

> [!NOTE]
> **Kolejność.** Reguły działają od góry do dołu. Znaczników tekstu źródłowego nie zmieniają, zamieniany jest tylko tekst między znacznikami. Ale każda kolejna reguła widzi wynik poprzedniej, także wstawiony przez nią HTML, więc słowo z adresu linku może zadziałać w kolejnej regule.

---

## 6. Optymalizacja

> [!TIP]
> Okno „Pamięć podręczna” pokazuje raport o pamięci podręcznej. Kafelki „Całkowita liczba plików” i „Całkowity rozmiar plików” pokazują liczbę plików i zajmowane miejsce. Wiersze pod nimi pokazują liczbę plików w samym `storage/cache` i w każdym jego podfolderze, nazwanym pełną ścieżką (`storage/cache/templates/<motyw>`, `storage/cache/data`). Lista tworzy się automatycznie — każdy nowy folder pamięci podręcznej pojawi się w niej sam.

**Struktura pamięci podręcznej**:
* `storage/cache/templates/<motyw>` — skompilowane szablony (zarządza nimi silnik szablonów, odtwarzają się automatycznie).
* `storage/cache/data` — treść przetworzona przez parser: gotowy kod HTML aktualności, strony lub komentarza. Przechowywane jest tylko to, co opłaca zapis: tekst od 2048 bajtów. Krótkie teksty są parsowane od nowa — zapis pliku kosztowałby więcej, niż dałaby oszczędność na odczytach. Tu leżą też mapa kategorii i pamięć podręczna rekordów MX poczty.

**Przycisk „Wyczyść”** (zwykły, w jednym rzędzie na lewo od niebieskiego „Zapisz”) — całkowicie usuwa **wszystkie** pliki we wszystkich podfolderach `storage/cache` (szablony, dane modułów). Pliki blokad (`*.lock`) i sama struktura folderów zostają. Wszystko, co usunięto, odtwarza się automatycznie przy kolejnych odwołaniach. Używaj go po zmianie szablonów, stylów lub skryptów albo do pełnego zresetowania. Przycisk jest widoczny tylko na karcie „Optymalizacja” i odpowiada „Dane zostały pomyślnie wyczyszczone.” Zmian formularza nie zapisuje, więc najpierw je zapisz.

**Okno „Pamięć podręczna”**:
* **Buforować przetworzoną treść?** — włącza przechowywanie gotowego kodu HTML długich tekstów w `storage/cache/data`. Strony witryny są budowane przy każdym żądaniu; pamięć podręczna parsowania oszczędza tylko ponownego parsowania tego samego tekstu. Klucz wpisu obejmuje tekst źródłowy, ustawienia parsera, motyw i język. Dlatego zmiana tekstu lub ustawień sama wycofuje stary wpis z użycia — ręczne czyszczenie pamięci podręcznej nie jest potrzebne.
W tym samym folderze leży mapa kategorii każdego modułu. Resetuje się sama przy każdym zapisie, usunięciu lub sortowaniu kategorii. Pliki pamięci podręcznej, które nie były nadpisywane dłużej niż dobę, usuwa zadanie Harmonogramu zadań. W oknie „Pamięć podręczna” nazywa się ono „Harmonogram zadań cachegc”. Przycisk „Wyczyść” usuwa wszystko naraz.

**Okno „Style i skrypty”**:
* **Katalogi stylów** — pliki i katalogi ze stylami rozdzielone przecinkami; wartość `[theme]` jest zastępowana bieżącym motywem. Każdy plik jest dołączany osobnym linkiem, a pliki motywu dodają się same.
* **Pliki skryptów** — pliki i katalogi skryptów rozdzielone przecinkami. Każdy plik jest dołączany osobnym znacznikiem z `defer`, więc przeglądarka pobiera je równolegle i wykonuje w podanej kolejności po przetworzeniu strony. Wartość `[theme]` również jest tu zastępowana bieżącym motywem.

> [!TIP]
> Automatyczne czyszczenie pamięci podręcznej wykonuje **Harmonogram zadań** — zadanie systemowe „Cache cleanup”, domyślnie **włączone**, uruchamiane o 03:45. Usuwa ono tylko przestarzałe pliki, w przeciwieństwie do przycisku „Wyczyść” w oknie „Pamięć podręczna”, który usuwa wszystko. Jeśli zadanie wyłączysz, pamięć podręczna rośnie bez ograniczeń — okno „Pamięć podręczna” zgłosi to wierszem „Harmonogram zadań cachegc” z wartością „Wyłączone”.

> [!CAUTION]
> W polach „Katalogi stylów” i „Pliki skryptów” wpisy oddziela przecinek. Podział wiersza zamiast przecinka skleja dwa wpisy w jeden. Wpis, który nie pasuje do pliku ani folderu, jest pomijany bez ostrzeżenia, a strona zostaje bez tego stylu lub skryptu. Pole „Pliki skryptów” jest wymagane, z niego są dołączane główne skrypty witryny i panelu.

---

## 7. Przywracanie konfiguracji

Ustawienia są zapisywane w kilku krokach. Jeśli zapis się przerwał, dział pokazuje ostrzeżenie „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” z linkiem „Przywróć konfigurację”. Dopóki ono widnieje, żaden formularz ustawień panelu się nie zapisuje.

Link otwiera stronę z kartami „Konfiguracja”, „Przywracanie” i „Pomoc”. Jej tabela ma wiersze:

* **Operacja** — numer przerwanej operacji.
* **Data** — kiedy się zaczęła.
* **Faza** — `prepared` lub `committed`. Przy `prepared` przywracanie przywraca pliki do stanu sprzed operacji, przy `committed` doprowadza operację do końca.
* **Typ** — typ treści, jeśli operacja go zmieniała.
* **Plik** z nazwą pliku ustawień — jego stan. `old` oznacza stan sprzed operacji, `new` — nowy stan, `other` — że plik zmieniło coś innego.
* **Migawka do zastosowania** — co wybierze przywracanie. `old` przywróci pliki do stanu sprzed operacji, `new` doprowadzi ją do końca. Dla operacji na typie treści i dla publikacji kreatora strony jest tu zdanie, że migawkę ustali baza danych.

Przycisk „Przywróć konfigurację” pod tabelą jest widoczny, gdy system może sam wybrać migawkę. Udane przywracanie odpowiada „Konfiguracja została pomyślnie przywrócona.” i czyści pamięć podręczną. Potem ustawienia znów się zapisują.

Przycisku nie ma, gdy w wierszu „Migawka do zastosowania” jest „Przywracanie nie może samo rozstrzygnąć, powód: …. Sprawdź ręcznie pliki operacji w storage/backup/config.” Są trzy przyczyny:

* `journal` — zapisu o operacji nie da się odczytać lub nie zgadza się on z jej znacznikiem.
* `source` — plik ustawień nie zgadza się ani ze stanem sprzed operacji, ani z nowym.
* `backup` — zapisana kopia pliku nie zgadza się z zapisem o operacji.

Odmówić może też sam przycisk. Odpowiedź z przyczyną `proof` oznacza, że baza danych nie potwierdziła ani stanu sprzed operacji, ani nowego. Odpowiedź „Wystąpił błąd podczas zapisu pliku!” oznacza, że serwer nie mógł zapisać pliku ustawień. Sprawdź prawa zapisu do folderu `config` i kliknij przycisk ponownie.

Jeśli nie ma przerwanej operacji, strona odpowiada „Nie znaleziono przerwanej operacji konfiguracji, konfiguracja jest spójna.”

---

## 8. Edytory treści

Edytor treści ustawia się **osobno dla dwóch ról**, ale w różnych miejscach:

* **Dla użytkowników** — na karcie „Podstawowe” w polu **„Edytor użytkownika”**. To jedyne miejsce, w którym wybiera się edytor odwiedzających. Sami go nie zmieniają.
* **Dla administratorów** — w głównej konfiguracji **nie jest ustawiany**. Edytor wybiera się w profilu każdego administratora w dziale „Administracja” albo szybkim przełącznikiem w panelu. Jeśli nowy administrator nie ma wybranego edytora, panel ustawia `plain`.

Wybrany edytor działa we wszystkich polach treści we wszystkich modułach, a nie w jednym dziale. **Szybka edycja** komentarzy, wiadomości forum i materiałów na stronach witryny otwiera edytor użytkownika. Dzieje się tak u wszystkich, także u administratorów, ponieważ edycja odbywa się na witrynie, a nie w panelu. Skrypty edytora ładują się na stronę raz, niezależnie od liczby otwartych na niej edytorów. Zmiana edytora wpływa tylko na **nowe** zapisy — już zapisana treść nie jest konwertowana i nadal wyświetla się poprawnie, ponieważ wynik zawsze przechodzi przez jeden parser.

Osobno istnieje **edytor kodu** (domyślnie CodeMirror) — w polach kodu jest używany zawsze; ten sam CodeMirror można też wybrać jako edytor treści (zobacz tabelę niżej). Edytor kodu służy do edycji kodu i znaczników w działach technicznych panelu: szablony, bloki, zapytania SQL, pliki nagłówka / `.htaccess` / `robots.txt` itp.

### Dostępne edytory treści

| Edytor | Role | Format przechowywania | Przeznaczenie |
|---|---|---|---|
| **Plain Plus** (`plain`) | użytkownik, administrator | tekst / Markdown (HTML jest kodowany) | proste pole bez dodatków; formatowanie — przez Markdown i znaczniki specjalne; surowy HTML — tylko przez `[usehtml]` |
| **TOAST UI** (`toastui`) | użytkownik, administrator | Markdown | edytor z dwoma trybami — **Markdown** (źródło) i **HTML WYSIWYG** (wizualny); oba tryby przy zapisie zapisują **Markdown** |
| **CodeMirror** (`codemirror`) | użytkownik, administrator | Markdown | edytor tekstu źródłowego z podświetlaniem Markdown, wyszukiwaniem i zwijaniem. Przechowuje Markdown, tak jak TOAST UI, więc witrynę można przełączać między nimi bez zmiany tekstów |
| **TinyMCE** (`tinymce`) | tylko administrator | HTML | wizualny WYSIWYG, przechowuje gotowy HTML |
| **CKEditor** (`ckeditor`) | tylko administrator | HTML | wizualny WYSIWYG, przechowuje gotowy HTML |

### Jak jest przetwarzana treść

* **Plain Plus, TOAST UI i CodeMirror** — wpis jest traktowany jako **tekst / źródło Markdown** i przechowywany tak, jak został wpisany. Przy wyświetlaniu przetwarza go parser: Markdown oraz znaczniki specjalne (`[hide]`, `[tabs]`, `[attach]` itd.), a znaki specjalne HTML (`<`, `>`, `&`) są pokazywane jako tekst. To bezpieczny tryb domyślny — HTML użytkownika nie może się wykonać.
* **TinyMCE i CKEditor** — wpis jest traktowany jako **gotowy HTML**. Kodowane są tylko cudzysłowy i znaki specjalne (`"`, `$`, `'`, `\`), nawiasy ostre zostają, a przy wyświetlaniu HTML jest oddawany bez zmian. Dlatego te edytory są dostępne **tylko administratorom**.

> [!NOTE]
> TOAST UI ma dwa tryby — **Markdown** i **HTML WYSIWYG**, przełączane kartami. „HTML WYSIWYG” to wizualna edycja tego samego dokumentu Markdown (z formatowaniem, tabelami itp.), a nie osobny format przechowywania. Przy zapisie w każdym trybie zapisywany jest Markdown. Gotowy („żywy”) HTML w bazie dają tylko prawdziwe edytory HTML (TinyMCE/CKEditor).

### Surowy HTML w trybach Plain Plus, TOAST UI i CodeMirror (dla administratora)

Surowy HTML w treści jest potrzebny rzadko, dlatego nie ma osobnego trybu „raw” — w pojedynczych przypadkach używa się parzystego znacznika specjalnego **usehtml**. Znacznik otwierający `[usehtml]` stawia się przed fragmentem HTML, a zamykający (taki sam znacznik, ale z ukośnikiem przed słowem) — po nim. Wszystko, co znajdzie się między nimi, zostanie przy wyświetlaniu wyrenderowane jako prawdziwy HTML. W edytorze TOAST UI ten parzysty znacznik wstawia przycisk „HTML” na pasku narzędzi — nie trzeba go wpisywać ręcznie.

Zasady użycia:

* Wewnątrz bloku pisz zwykły cudzysłów `"`, a **nie** `&#034;` (inaczej w wyniku otrzymasz dosłowne `&#034;`).
* Znaczniki specjalne struktury (`[tabs]`, `[tab=…]`) zostawiaj **na zewnątrz** bloku usehtml, aby przetworzył je parser.
* Znacznik jest **dostępny tylko dla administratora z pełnym dostępem** — u wszystkich pozostałych jest usuwany na wejściu.

Podobnie działa parzysty znacznik **usephp** (otwierający `[usephp]`) — wykonanie kodu PHP: przycisk „PHP” na pasku narzędzi TOAST UI; używaj go świadomie.

> [!CAUTION]
> Znaczniki `[usehtml]`, `[usephp]` i `[block=ID]` są dostępne **tylko dla administratora z pełnym dostępem**. U wszystkich pozostałych, także u zwykłych administratorów, znaczniki są wycinane przy zapisie, w każdym polu i w każdym edytorze. Przy wyświetlaniu ta możliwość nie wraca. Czego nie ma w zapisanym tekście, to się nie wyświetli ani nie wykona.

### Formatowanie treści — pełna lista

Wszystko, co wymieniono niżej, przetwarza przy wyświetlaniu jeden parser, niezależnie od wybranego edytora. To Markdown według standardu CommonMark z rozszerzeniami GFM, a na nim sześć znaczników specjalnych SLAED. Emoji to zwykłe znaki tekstu; wstawia je panel emoji edytora.

**Markdown** — dostępny dla wszystkich

| Zapis | Co powstaje |
|---|---|
| `**pogrubiony**`, `*kursywa*`, `~~przekreślony~~`, `==wyróżniony==` | Formatowanie tekstu |
| `# Nagłówek` … `###### Nagłówek` | Nagłówki sześciu poziomów; każdy ma kotwicę do linku |
| `- punkt` lub `1. punkt` | Listy punktowana i numerowana; zagnieżdżony punkt pisze się z wcięciem |
| `- [ ] zadanie`, `- [x] zadanie` | Lista kontrolna |
| `> tekst` | Cytat; `> > tekst` — cytat w cytacie |
| `> [!NOTE]` w pierwszym wierszu cytatu | Ramka informacyjna; oprócz `NOTE` są `TIP`, `IMPORTANT`, `WARNING` i `CAUTION` |
| `[tekst](https://example.com)` | Link |
| `https://example.com`, `www.example.com`, `<https://example.com>` | Link z samego adresu |
| `name@example.com` | Link do adresu e-mail |
| `![opis](adres obrazu)` | Obraz |
| `` `kod` `` | Kod w wierszu |
| wiersz ` ``` ` lub ` ```php `, potem kod, potem wiersz ` ``` ` | Blok kodu; język po grawisach włącza podświetlanie |
| `***` w osobnym wierszu | Linia pozioma |
| wiersze z komórkami rozdzielonymi pionową kreską i wiersz łączników pod nagłówkiem | Tabela; dwukropki w wierszu łączników ustawiają wyrównanie kolumny |
| ukośnik wsteczny lub dwie spacje na końcu wiersza | Podział wiersza wewnątrz akapitu |

**Znaczniki specjalne SLAED**

Kolumna „Dla kogo” oznacza, kto może **zapisać** znacznik. Kontrola działa przy zapisie: znacznik, którego nie ma w zapisanym tekście, nie pojawi się przy wyświetlaniu.

| Znacznik | Co robi | Dla kogo |
|---|---|---|
| `[hide]…[/hide]` | Treść widzą tylko zalogowani użytkownicy, widać ją też w panelu; gość widzi komunikat zastępczy | wszyscy |
| `[tabs=N]…[/tabs]` z `[tab=Nazwa]…[/tab]` wewnątrz | Karty; `N` — numer zestawu na stronie | wszyscy |
| `[attach=plik align=X title=Y]` | Załącznik z `uploads/<modul>/`, w typie Node z `uploads/node/<typ>/`; dla obrazów miniatura tworzy się automatycznie. Części opcjonalne idą w takiej kolejności: `width=W height=H`, potem `rel=R` dla galerii, na końcu `size=full` — obraz w pełnym rozmiarze zamiast miniatury | wszyscy |
| `[block=ID]` | Wstawienie bloku swobodnego według jego numeru (dział „Bloki i banery”) | Administrator z pełnym dostępem |
| `[usehtml]…[/usehtml]` | Treść jest oddawana jako prawdziwy HTML | Administrator z pełnym dostępem |
| `[usephp]…[/usephp]` | Treść jest wykonywana jako kod PHP | Administrator z pełnym dostępem |

Znacznik pisze się bez spacji po `[` i przed `]`; wszystko inne w nawiasach kwadratowych pozostaje tekstem albo jest czytane jako Markdown.

> [!NOTE]
> Niebezpieczne schematy linków (`javascript:`, `data:`, `vbscript:`) są blokowane zawsze — zarówno w treści użytkowników, jak i w treści administratorów.

> [!TIP]
> Aby pokazać sam znacznik jako przykład, a nie go wykonać, ujmij go w grawisy. Kod jest przetwarzany przed znacznikami specjalnymi, dlatego `[hide]`, a nawet parzyste `[usehtml]…[/usehtml]` wewnątrz grawisów pozostają tekstem.

**Wśród znaczników nie ma ankiety — i nie powinno jej być.** Ankiety nie wstawia się znacznikiem. Przypisuje się ją do materiału polem **„Ankiety”** w formularzu dodawania (w typach treści z możliwością „Ankiety”) i wyświetla osobnym blokiem nad tekstem. Ankieta w kolumnie bocznej to blok `voting`, który sam wybiera odpowiednie głosowanie według ustawień modułu. Swobodny blok ankiety administrator z pełnym dostępem może wstawić do tekstu znacznikiem `[block=ID]`.

### Zalecenia dotyczące wyboru

* **Użytkownikom** — zostaw `plain` lub `toastui`: treść jest zawsze kodowana, ryzyko XSS jest wykluczone.
* **Administratorom pracującym wizualnie** — `tinymce` lub `ckeditor`.
* **Administratorom piszącym formatowanie ręcznie** — `plain` lub `toastui` (Markdown), a dowolny HTML — przez `[usehtml]`.

> [!CAUTION]
> Nie rozszerzaj uprawnień edytora użytkownika do przechowywania surowego HTML. Treść użytkowników musi być zawsze kodowana, inaczej pojawia się ryzyko XSS. Edytory HTML są przeznaczone tylko dla zaufanych administratorów, a znaczniki `[usehtml]`/`[usephp]` — tylko dla administratora z pełnym dostępem.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Odpowiada „Pole «…» przyjmuje liczbę od … do ….”, a wszystkie ustawienia pozostają bez zmian. Puste pole dostaje wartość domyślną. Trzy odstępy bloków na żywo działają inaczej. Puste pole bloków na żywo strony zapisuje się jako 0 i wyłącza je, puste pole bloków na żywo panelu zapisuje się jako 10, a puste pole powiadomień jako 30.

| Pole | Od | Do |
| --- | --- | --- |
| Czas przechowywania pliku cookie użytkownika, w dniach | 1 | 3650 |
| Czas trwania sesji, w minutach | 1 | 1440 |
| Wpisów na stronie serwisu | 1 | 100 |
| Numerów stron w paginacji serwisu | 1 | 20 |
| Wierszy na stronie panelu domyślnie, dopóki na liście nie wybrano własnej liczby | 5 | 1000 |
| Numerów stron w paginacji panelu | 1 | 20 |
| Bloki na żywo strony, sekundy (5–300, 0 = wył.) | 0 lub 5 | 300 |
| Bloki na żywo panelu, sekundy (10–300) | 10 | 300 |
| Powiadomienia, sekundy (30–600) | 30 | 600 |
| Czas pamięci podręcznej GeoIP, w sekundach | 0 | 31536000 |
