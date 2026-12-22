# Kreator strony

Dział **„Kreator strony”** buduje strony witryny bez edycji szablonów i kodu. Edytuje się w nim sekcje stron, dwa menu, części motywu wokół treści (logo, kontakty, stopkę) i bloki po bokach. Ekran zajmuje całe okno. Po lewej jest struktura, pośrodku widać samą stronę witryny, po prawej są ustawienia wybranego elementu. Dział otwiera się z menu panelu *„Administrator”* albo przyciskiem **Kreator strony** pływającego menu w panelu i na witrynie. Dział jest dostępny tylko dla administratora z pełnym dostępem.

> [!IMPORTANT]
> Każda zmiana od razu trafia do **szkicu** — pliku `storage/layout/draft.json`. Witryna nadal pokazuje opublikowany układ `config/layout.php` i wiersze działu *„Bloki i banery”*, dopóki szkic nie zostanie opublikowany. Szkic przetrwa wylogowanie z panelu i nie przepada po wgraniu pakietu aktualizacji.

> [!TIP]
> Zacznij od gotowej strony: **Nowa strona** na dole ustawień, gdy nic nie jest wybrane, otwiera okno gotowych stron — „Landing page”, „O firmie”, „Kontakt” i inne. Sekcje zestawu można potem edytować, przestawiać i usuwać jak wszystkie inne. Dopóki witryna działa na układzie z pakietu, czyli do pierwszej publikacji, ten przycisk nazywa się **Wybierz gotową stronę**.

> [!WARNING]
> Szkic wymaga prawa zapisu do folderu `storage/layout`. Jeśli serwer nie może tam zapisywać, ekran odpowiada „Szkic nie został zapisany: folder storage/layout nie pozwala na zapis.”, a zmiany nie są zapisywane. Nadaj serwerowi prawo zapisu do tego folderu i powtórz działanie.

---

## 1. Ekran

| Miejsce | Co tam jest |
|---|---|
| Górny wiersz | **Panel** prowadzi z powrotem do panelu. Dalej są wybór strony, szerokość strony (komputer, tablet, telefon) oraz kroki wstecz i naprzód. Potem idą **Zobacz jako gość**, **Link do podglądu szkicu**, **Otwórz stronę**, **Sprawdź przed publikacją**, **Historia publikacji**, **Wszystkie polecenia**, **Pomoc** i **Ustawienia**. **Pomoc** pokazuje ten przewodnik w oknie nad ekranem. Przy prawej krawędzi są stan szkicu i **Opublikuj** |
| Po lewej | Struktura: karty **Strona**, **Menu**, **Motyw** |
| Pośrodku | Strona witryny ze szkicu — tak zobaczy ją odwiedzający po publikacji |
| Po prawej | Ustawienia wybranego elementu: nagłówek, pola, na dole — działania |

> [!NOTE]
> Przyciski są zawsze w tych samych miejscach. Wszystko, co robi się z wybraną sekcją, stroną, blokiem lub pozycją, jest na dole jej ustawień. Ikony są po lewej, czerwona ikona usuwania i niebieski przycisk głównego działania po prawej, niebieski — jako ostatni. Nazwa ikony pojawia się po najechaniu. Przycisk pola — **Edytuj** przy tekście, **Menedżer plików** przy obrazie — stoi tuż przy polu.

Stan szkicu to zielony chip **Opublikowano**, gdy szkic jest zgodny z witryną, i pomarańczowy **Szkic · 3**, gdy zmiany czekają na publikację. Liczba w chipie odpowiada liczbie wierszy na liście „Co się zmieni” przed publikacją.

Strona pośrodku jest rysowana w szerokości wybranego urządzenia. To 1366 px dla komputera, 820 px dla tabletu i 390 px dla telefonu. Strona zmniejsza się do dostępnego miejsca, więc na każdym monitorze widać układ motywu dla tego urządzenia. Ramki, podpisy i pasek ikon na zmniejszonej stronie zachowują swój rozmiar.

Strona pośrodku przeładowuje się po każdej zmianie i zostaje w miejscu, do którego była przewinięta. Bloki na niej to te, które już są na witrynie: zmiany bloków widać w strukturze po lewej, a na stronie — po publikacji.

### Edycja na stronie

Stronę pośrodku można edytować bezpośrednio na niej. Linki, przyciski i formularze strony nigdzie wtedy nie prowadzą.

| Działanie | Co się dzieje |
|---|---|
| Najechanie | Sekcja, część motywu, pozycja menu lub blok zostają obrysowane linią przerywaną z podpisem |
| Kliknięcie | Wybiera część: zostaje ona obrysowana ramką, po prawej otwierają się jej ustawienia, a struktura przechodzi na jej kartę |
| Kliknięcie tekstu wybranej części, dwukrotne kliknięcie dowolnego tekstu | Tekst edytuje się na miejscu. `Enter` zapisuje wiersz, `Ctrl` + `Enter` — tekst z kilku wierszy, `Esc` przywraca poprzedni tekst. Kliknięcie poza tekstem też go zapisuje. Zapisany tekst od razu widać także w ustawieniach |
| Dwukrotne kliknięcie tekstu Markdown lub sekcji „Własny HTML” | Otwiera okno edytora, tak jak przycisk **Edytuj** przy polu |

Wybrana sekcja ma w prawym górnym rogu pasek ikon. Jego ikony to: przeciągnij, wyżej, niżej, powiel, kopiuj link do sekcji (jeśli sekcja ma kotwicę), ukryj przed odwiedzającymi i usuń. Na dolnej krawędzi sekcji jest **Dodaj sekcję**: biblioteka wstawi nową sekcję pod wybraną. Sekcję można przeciągnąć za ikonę ze strzałkami, a linia pokaże, gdzie stanie. Moduł strony nie ma przycisku powielania: moduł jest na stronie tylko raz. Ukryta sekcja znika ze strony; ponownie pokazać ją można z menu „…” jej wiersza w strukturze.

> [!NOTE]
> Blok na stronie wybiera się kliknięciem, ale jego strefę i kolejność zmienia się tylko w strukturze po lewej: strona pokazuje bloki takie, jakie są na witrynie.

**Kreator strony** w pływającym menu administratora to jeden przycisk w panelu i na witrynie. Na witrynie otwiera kreator na tej stronie, na której jesteś, jeśli to strona główna, strona kreatora lub strona modułu. Z pozostałych stron i z panelu otwiera kreator na stronie głównej. Jeśli moduł nie ma jeszcze własnej strony, kreator pokazuje ją z treścią modułu, a do szkicu trafia ona przy pierwszej zmianie.

**Zobacz jako gość** pokazuje stronę tak, jak widzi ją niezalogowany odwiedzający: sekcje, pozycje menu i strony są dobierane według „Dla kogo” jak dla gościa. Bloki zostają takie, jakimi widzi je administrator. Dwukrotne kliknięcie tego przycisku, `Ctrl` + `Alt` + `P` lub polecenie palety otwierają **podgląd na pełnym ekranie**. Struktura i ustawienia znikają, a nad stroną zostaje cienki pasek z przyciskiem **Wróć do edycji**. `Esc` na stronie lub na ekranie też wraca do edycji.

Po przeładowaniu ekranu w tej samej karcie przeglądarki wracają wybrana część, karta struktury, szerokość strony i tryb gościa. Otwarta strona jest zapisana w adresie ekranu, więc ona również zostaje.

> [!NOTE]
> Strona pośrodku jest otwarta z podpisem, który jest ważny dwie godziny od otwarcia ekranu. Jeśli ekran jest otwarty dłużej, po kolejnej zmianie w jej miejscu pojawia się „Link podglądu wygasł lub jest nieprawidłowy. Poproś administratora strony o nowy.” Przeładuj ekran, a strona wróci. Szkic pozostaje przy tym nienaruszony.

---

## 2. Struktura

**Karta „Strona”** pokazuje wybraną stronę od góry do dołu:

* wiersz samej strony — jej tytuł i „Adres: /…”;
* **Nagłówek** — części motywu i menu, które motyw rysuje w nagłówku; są wspólne dla całej witryny;
* **Treść strony** — sekcje po kolei; przycisk **Dodaj sekcję** otwiera bibliotekę;
* **Bloki** — są wspólne dla całej witryny. Pod nimi są strefy z własnymi ikonami — **Po lewej stronie**, **Po prawej stronie**, **Na środku u góry**, **Na środku na dole**, a potem **Bloki swobodne**. Liczba po prawej stronie bloku to jego pozycja w strefie. Strefa, którą strona wyłączyła, jest oznaczona „Wyłączona”. Przycisk **Dodaj blok** tworzy nowy blok w szkicu.
* **Stopka** — części motywu i menu stopki.

**Karta „Menu”** — pozycje menu motywu. Nad listą jest przełącznik menu, potem idą pozycje. Pod pozycją widnieje nazwa strony lub modułu, do których prowadzi, a własny adres jest pokazany bez zmian. Pozycja bez adresu ma opis „Pozycja rozwijana”. Pełny adres pojawia się po najechaniu. **Dodaj pozycję** wstawia nową pozycję na koniec.

**Karta „Motyw”** — części motywu zebrane według miejsca: nagłówek, górny wiersz, stopka, cała witryna.

Podpis, który nie mieści się w wierszu, jest ucinany wielokropkiem, a w całości pojawia się po najechaniu. Kliknięcie wiersza wybiera go, a po prawej pojawiają się jego ustawienia. Wiersz sekcji, pozycji menu lub bloku można przeciągnąć za uchwyt po lewej stronie ikony. Menu wiersza „…” ukrywa, pokazuje i usuwa. W pozycjach menu dodatkowo zagnieżdża pozycję w pozycji nad nią i przenosi ją o poziom wyżej.

Pod nazwą bloku widnieje jego rodzaj — nazwa pliku, HTML, RSS lub „Systemowy”. Oznaczenie „Wyłączony” ma wyłączony blok, „Nie na tej stronie” — blok, którego otwarta strona nie pokazuje. Wyszarzony jest wiersz ukrytej sekcji, bloku wyłączonego lub niepokazywanego przez stronę oraz pozycji menu tylko dla administratorów.

> [!NOTE]
> Blok przeciąga się w obrębie jego strefy; do innej strefy przenosi go pole **Pozycja** po prawej.

---

## 3. Sekcje

Biblioteka sekcji to okno **Dodaj sekcję**. Kafelki są w nim ułożone w grupy, każda pod własnym nagłówkiem, od grupy „Podstawy” do grupy „Dla zaawansowanych”. Na kafelku jest schemat sekcji, jej ikona i nazwa. Grupy nad kafelkami i wyszukiwanie po nazwie i opisie działają razem. Nowa sekcja staje pod wybraną, a jeśli żadna sekcja nie jest wybrana — na końcu strony. Pod tytułem okna jest napisane, po której sekcji stanie. Bibliotekę otwierają **Ostatnie** i **Moje sekcje**; obie mają własny przycisk w rzędzie grup. Ostatnie to trzy typy dodane jako ostatnie w tej przeglądarce. Są widoczne, dopóki wyszukiwanie jest puste.

| Grupa | Co w niej jest |
|---|---|
| Podstawy | Okładka, Zalety, Tekst i obraz, Tekst, Kroki, Wezwanie |
| Media | Wdrożenia (sekcja modułu *„Prezentacja”*), Galeria, Wideo |
| Treści serwisu | Treść modułu, Najnowsze materiały, Materiał (sekcje modułu *„Treści”*) |
| Zaufanie | Liczby, Opinie, Zespół |
| Kontakt | Pytania i odpowiedzi, Cennik, Mapa i kontakty |
| Dla zaawansowanych | Blok strony, Osadzenie, Własny HTML |

Zestaw sekcji zależy od motywu witryny. Motyw wnosi własne sekcje, moduł — własne. Kafelek sekcji, której motyw nie wyświetla, jest wyszarzony i takiej sekcji nie można dodać. Sekcja, która już jest na stronie, po zmianie motywu zostaje w układzie. Jej wiersz w strukturze ma oznaczenie „Motyw strony nie wyświetla tej sekcji”, a na witrynie jej nie widać, dopóki motyw nie dostanie jej szablonu. **Treść modułu** jest na stronie tylko raz. Wyświetla się w niej odpowiedź modułu, a wpisy modułu edytuje się w jego dziale panelu. Pole **Moduł** w jej ustawieniach wybiera moduł lub typ treści, a wartość „Strona główna” wyświetla moduł strony głównej. Gdy treść modułu już jest na stronie, jej kafelek w bibliotece też jest wyszarzony. Kliknięcie wyszarzonego kafelka pokazuje przyczynę.

Ustawienia sekcji są rozłożone na karty:

* **Treść** — teksty, linki i listy (kafelki, kroki, pytania). Element listy dodaje się na końcu, przesuwa strzałkami i usuwa krzyżykiem. Liczba przy nazwie listy pokazuje, ile jest elementów i ile się zmieści. Gdy lista jest pełna, przycisk **Dodaj** jest nieaktywny. Przycisk sekcji odwiedzający widzi tylko wtedy, gdy ma on zarówno napis, jak i adres. Nowa sekcja pojawia się bez przycisku.
* **Wygląd** — obraz, punkt ostrości, kolumny, ton i inne przełączniki wyglądu. W okładce obraz, jego opis i punkt ostrości są widoczne, dopóki jest włączony **Obraz po prawej**. Sekcja bez ustawień wyglądu nie ma tej karty.
* **Wyświetlanie** — te same pola co w blokach witryny.

Tekst w Markdown edytuje się w oknie edytora panelu. Pole pokazuje początek tekstu. Przycisk **Edytuj** lub kliknięcie pola otwiera okno z edytorem wybranym w profilu administratora — z menedżerem plików i podglądem. Pliki przesłane z okna trafiają do folderu `uploads/layout/`. **Własny HTML** edytuje się w tym samym oknie edytorem kodu i wyświetla bez zmian. **Zapisz** lub `Ctrl` + `Enter` przenosi tekst do szkicu jednym krokiem. Jedno takie pole mieści 65 535 bajtów, to około 65 tysięcy liter łacińskich albo 32 tysięcy liter cyrylicy.

> [!CAUTION]
> **Własny HTML** wyświetla się bez sprawdzania: niezamknięty znacznik psuje całą stronę. Do zwykłego tekstu używaj sekcji „Tekst”.

Obraz sekcji, znak stopki i obraz dla mediów społecznościowych wybiera się przyciskiem **Menedżer plików**. Obraz bierze się z plików kreatora albo jako nowy plik z komputera, który przy wyborze jest przesyłany do `uploads/layout/`. Krzyżyk przy nazwie pliku usuwa obraz.

Pole **Prowadzi do** wybiera adres z listy. Są na niej strona główna i strony kreatora z własnym adresem, potem moduły i typy treści w kolejności alfabetycznej. **Własny adres…** otwiera pole na adres witryny zaczynający się od `/` albo adres `https://`. Pierwsza pozycja listy „— donikąd —” usuwa adres. Pole nie przyjmuje samej kotwicy `#kotwica`. Kotwicę pisze się po adresie strony, dla strony głównej to `/#kotwica`.

| Pole karty „Wyświetlanie” | Co robi |
|---|---|
| Dla kogo | „Wszyscy odwiedzający”, „Tylko użytkownicy”, „Tylko administratorzy” lub „Tylko goście” |
| Język | Tylko w tym języku; pole jest dostępne na witrynie wielojęzycznej |
| Pokaż od, Pokaż do | Daty, poza którymi sekcja jest ukryta |
| Kotwica | Adres sekcji na stronie. Link `#kotwica` prowadzi do niej. Kotwica zaczyna się od litery łacińskiej, dalej są litery łacińskie, cyfry, `-` i `_`, razem do 64 znaków |
| Na telefonie, Na komputerze | Na jakich urządzeniach sekcja jest widoczna |

Na dole ustawień sekcji są jej działania:

| Działanie | Co robi |
|---|---|
| Powiel | Kopia sekcji pod nią |
| Kopiuj na inną stronę | Okno ze stronami witryny: kopia staje na końcu wybranej |
| Zapisz w moich sekcjach | Sekcja ze wszystkimi ustawieniami trafia do **Moje sekcje** w bibliotece: stamtąd jej kopię można wstawić na dowolną stronę. Moje sekcje są wspólne dla wszystkich administratorów; menu kafelka „…” usuwa sekcję stamtąd |
| Wyżej, Niżej | Miejsce sekcji na stronie |
| Kopiuj wygląd, Wklej wygląd | Przenoszą ustawienia karty **Wygląd** (kolumny, ton, przełączniki) na sekcję tego samego typu. Obraz, jego opis, punkt ostrości i ikona zostają, ponieważ to treść. Skopiowany wygląd pamięta ta karta przeglądarki. Wklejanie jest aktywne w innej sekcji tego samego typu |
| Kopiuj link do sekcji | Adres strony z kotwicą sekcji; przycisk jest dostępny, gdy sekcja ma ustawioną kotwicę |
| Ukryj przed odwiedzającymi | Sekcja zostaje w szkicu, ale na witrynie nie jest widoczna. W ukrytej sekcji przycisk nazywa się **Pokaż odwiedzającym** |
| Usuń | Usuwa sekcję ze szkicu |

Sekcji **Treść modułu** nie można powielać, kopiować ani zapisywać: jest na stronie tylko raz.

### Materiały i bloki w sekcjach

Trzy sekcje pokazują to, co witryna przechowuje sama — ich treść edytuje się poza kreatorem:

| Sekcja | Co pokazuje |
|---|---|
| Najnowsze materiały | Ostatnie wpisy wybranych typów, te same, które wyświetla blok `node.php`. Pole **Typy** bez zaznaczeń bierze wszystkie typy, które ustawienia typu udostępniają blokom. Pole **Które** wybiera nowe lub oznaczone dla strony głównej, pole **Ile** — od 2 do 8. Na karcie **Wygląd** wybiera się kafelki lub wiersze, datę i link „Wszystkie” do sekcji typu |
| Materiał | Jeden wpis według numeru — artykuł, strona lub dokument. Pole **Materiał** wyszukuje opublikowane wpisy po nazwie lub numerze i pokazuje do 20 znalezionych, najnowsze jako pierwsze. **Pokaż** — cały tekst lub wstęp z linkiem „Więcej”. Przy pustym tytule sekcja bierze tytuł wpisu |
| Blok strony | Blok z działu *„Bloki i banery”* według numeru, jak znacznik `[block=N]`. Bloki swobodne są na liście jako pierwsze: wyświetlają się tylko w ten sposób. Zwykły blok też można wstawić, ale pozostaje on również w swojej strefie. Bloków systemowych i bloków dodanych w szkicu nie ma na liście: nowy blok pojawi się na niej po publikacji |

Tekst wpisu, wyszukiwanie po nim, komentarze i tłumaczenia zostają przy wpisie i edytuje się je w jego dziale panelu; układ przechowuje tylko numer. Odwiedzający nie może przeczytać wpisu, który został wycofany z publikacji, usunięty lub jest dla niego zamknięty. Taki wpis nie wyświetla się na witrynie, podobnie jak wyłączony blok. Sekcja znika wtedy razem ze swoją ramką.

Strzałki ‹ › w nagłówku ustawień przechodzą do poprzedniej i następnej części w kolejności struktury: sekcje strony, pozycje menu, bloki według stref. Pole, którego wartość różni się od witryny, dostaje obok etykiety przycisk **Przywróć jak na stronie**: przywraca on opublikowaną wartość tego pola, a krok można cofnąć.

---

## 4. Strony

Wybór strony w górnym wierszu otwiera ją na ekranie; adres ekranu zapamiętuje stronę. Pod stronami na tej samej liście są **Moduły** — moduły i typy treści bez własnej strony, w kolejności alfabetycznej. Wybór otwiera stronę modułu tak samo jak przycisk pływającego menu na witrynie. **+ Nowa strona** — ostatnia pozycja tej samej listy, przycisk na dole ustawień, gdy nic nie jest wybrane, oraz polecenie palety — otwiera okno gotowych stron.

| Gotowa strona | Sekcje |
|---|---|
| Z tekstu | Dokument Markdown: wiersz `# Tytuł` z akapitem pod nim — okładka, każdy `## Rozdział` z własnym tekstem — sekcja „Tekst” |
| Pusta | Bez sekcji |
| Landing page | Okładka, Zalety, Liczby, Wdrożenia, Opinie, Wezwanie |
| O firmie | Okładka, Tekst i obraz, Zespół, Liczby, Pytania i odpowiedzi |
| Usługi | Okładka, Zalety w wierszach, Kroki, Cennik, Wezwanie |
| Portfolio | Okładka, Galeria, Opinie, Wezwanie |
| Kontakt | Okładka, Mapa i kontakty, Treść modułu „Kontakt” |
| Pytania i odpowiedzi | Okładka, Pytania i odpowiedzi, Wezwanie |
| Aktualności i artykuły | Okładka, Najnowsze materiały, Materiał |
| Artykuł | Okładka, Materiał w całości |
| Oferty pracy | Okładka, Tekst, Kroki, Wezwanie |
| Strona wideo | Okładka, Wideo, Tekst, Wezwanie |
| Wkrótce otwarcie | Okładka „Wkrótce otwieramy”, Wezwanie |
| Wydarzenie | Okładka, Kroki programu, Mapa i kontakty, Wezwanie |
| Wizytówka | Witryna na jednej stronie: Okładka, Zalety, Tekst i obraz, Pytania i odpowiedzi, Wezwanie — z kotwicami dla pozycji menu |

Gotowe strony opisuje motyw witryny. Sekcja, której motyw nie ma, jest pomijana. W stronach „Aktualności i artykuły” i „Artykuł” materiał sekcji „Materiał” wybiera się po utworzeniu strony. Do tego czasu kontrola przed publikacją o nim przypomina. Stronę z tekstu pisze się w oknie edytora. Bez wiersza `# Tytuł` nie zostanie utworzona, a ekran odpowie „Strona potrzebuje tytułu: wiersza «# Tytuł».” Pod tytułem do okładki i do opisu dla wyszukiwarek trafia tylko pierwszy niepusty wiersz, więc wstęp pisze się w jednym wierszu. Pozostały tekst przed pierwszym `## Rozdział` i wszystko, co stoi nad wierszem `# Tytuł`, nie trafia na stronę. Dokument mieści 65 535 bajtów. Na większy dokument ekran odpowiada „Tekst jest dłuższy, niż to pole może pomieścić — najwyżej 64 KB.”, więc podziel taki tekst na dwie strony. Strona zaczynająca się od okładki jest tworzona bez paska tytułu. Adres nowej strony powstaje z jej tytułu i zmienia się go w polu **Adres**.

| Pole strony | Co robi |
|---|---|
| Tytuł | Tytuł strony i paska nad nią, do 255 znaków |
| Adres | Adres strony na witrynie, literami łacińskimi. Litery cyrylicy pole zamienia na łacińskie, a pusty adres tworzy z tytułu |
| Opis dla wyszukiwarek, Obraz dla mediów społecznościowych | Opis i obraz w nagłówku strony. Opis mieści 500 znaków |
| W wyszukiwarkach | **Pokazuj** lub **Ukrywaj** stronę w wyszukiwarkach |
| Dla kogo | „Wszyscy odwiedzający” lub „Tylko użytkownicy”. Gościowi zamknięta strona odpowiada odmową z kodem 403 i linkiem do logowania |
| Pasek tytułu | Pasek z tytułem nad treścią |
| Bloki boczne, Bloki środkowe | Te same dwa pola co w module w dziale *„Moduły”*. Są tylko na stronie głównej, stronie 404 i stronach bez modułu. Na nowej stronie oba pola są ustawione na „Wyłączone” |

Pola **Adres**, **Opis dla wyszukiwarek**, **Obraz dla mediów społecznościowych**, **W wyszukiwarkach** i **Dla kogo** ma tylko strona z własnym adresem. Strona główna, strona 404 i strona z treścią modułu ich nie mają.

Strona główna nie ma własnego adresu ani opisu: jej adres to katalog główny witryny, a opis pochodzi z działu *„Konfiguracja”*. Strona z treścią modułu odpowiada pod adresem modułu. Kolumny bloków ustawia dla niej sam moduł w swoim formularzu w dziale *„Moduły”*, a typ treści — w formularzu typu. W ustawieniach strony kolumny są tylko pokazane. Przycisk **Kolumny modułu** otwiera ten formularz. Dzięki temu lista modułu i jego strony wewnętrzne mają te same kolumny. **Strona 404** wyświetla się dla każdego nieznalezionego adresu z kodem odpowiedzi 404, dopóki jest na niej sekcja, którą widzi odwiedzający. Bez takiej sekcji witryna pokazuje zwykłą stronę błędu. Strony głównej i strony 404 nie można usunąć, pozostałe — czerwoną ikoną **Usuń** na dole ustawień strony.

**Kopiuj** na dole ustawień strony tworzy jej kopię ze wszystkimi sekcjami, tytułem „Kopia — …” i własnym adresem. Sekcja **Treść modułu** zostaje w oryginale: moduł odpowiada pod jednym adresem. Strony 404 nie można skopiować.

**Link do podglądu szkicu** w górnym wierszu otwiera okno **Link podglądu**. Pole **Ważny** ustawia okres — 1 dzień, 7 dni lub 30 dni; na początku wybrane jest 7 dni. Przycisk **Utwórz** pokazuje link, okres „Ważny do …” i przycisk kopiowania. Link prowadzi do szkicu otwartej strony, otwiera się bez logowania do panelu i tylko do odczytu. Nad treścią strony otwartej z linku jest oznaczenie „Szkic: ta strona nie jest jeszcze opublikowana.”, na ekranie kreatora go nie ma. Nowy link unieważnia wszystkie poprzednie, a strona pośrodku ekranu dostaje nowy. Wygasły lub unieważniony link odpowiada „Link podglądu wygasł lub jest nieprawidłowy. Poproś administratora strony o nowy.”

---

## 5. Menu i części motywu

Ustawienia pozycji menu to **Tytuł**, **Prowadzi do**, **Dla kogo**, **Ikona** i **Nowe okno**. **Prowadzi do** — strona lub moduł z listy albo własny adres witryny od `/` lub `https://`. **Ikona** jest dostępna, jeśli motyw rysuje ikony w tym menu. Pozycja bez adresu tylko rozwija zagnieżdżone pozycje.

**Dodaj pozycję** wstawia na koniec menu pozycję „Nowa pozycja”. Chip nad listą mówi, ile poziomów ma menu — „Jeden poziom” lub „Dwa poziomy”. Zagnieżdżać pozycje można tylko w menu z dwoma poziomami; w motywie aurora to „Menu główne”. Pierwszej pozycji ani pozycji z własnymi zagnieżdżonymi nie można zagnieździć. Pozycję przeciąga się tylko wśród sąsiednich pozycji. Zagnieżdżona pozycja zostaje wewnątrz swojej pozycji nadrzędnej.

Części motywu opisuje sam motyw. W motywie aurora to logo i hasło, plakietka wersji, linki górnego wiersza, pas przed stopką, kontakty, znaki w stopce i boczne etykiety. Kolory, czcionki i odstępy to tokeny motywu, tutaj się ich nie zmienia. Znak w stopce motywu aurora to **Znak motywu** albo przesłany **Obraz**. **Znak motywu** to jedno z logo technologii, które motyw ma w sobie. Jest szary, a po najechaniu — w kolorze firmowym. Pole **Podpis** ustawia tekst alternatywny obrazu i podpowiedź. Pole **Adres** ustawia, dokąd prowadzi znak. Bez adresu znak pozostaje obrazem. Część **Logo i hasło** edytuje nazwę witryny i logo — te same ustawienia co w dziale *„Konfiguracja”*. Pole **Logo stopki** wybiera obraz spośród logo motywu niezależnie od nagłówka. Przy wartości „Nie” w stopce zostaje tylko hasło. Listy części są ograniczone. Linków górnego wiersza mieści się 10, znaków w stopce 6, bocznych etykiet 2.

> [!TIP]
> Wartości części motywu są przechowywane według kluczy, więc zmiana motywu ich nie gubi: inny motyw wyświetli te części, które sam opisuje.

---

## 6. Bloki

Blok w kreatorze to wiersz działu *„Bloki i banery”* z polami jego ekranu. To tytuł, rodzaj (plik, HTML lub RSS) i jego pole, pozycja oraz „Wyświetl blok w modułach”. Pozostałe pola to włączenie, czas działania i działanie po nim, język oraz „Kto może zobaczyć?” Zmiany oraz nowe i usunięte bloki czekają na publikację razem ze szkicem. Blok systemowy (administracja, blok użytkownika) nie zmienia rodzaju i nie można go usunąć: można go tylko wyłączyć. Ustawienia listy `node.php` i wszystko inne, czego tu nie ma, edytuje się w dziale *„Bloki i banery”* — link jest na dole ustawień bloku.

**Dodaj blok** tworzy blok „Nowy blok” rodzaju HTML. Staje on jako ostatni w strefie „Po prawej stronie”, jest wyłączony i oznaczony „We wszystkich modułach”. Wypełnij **Treść** i włącz blok. Tytuł bloku mieści 60 znaków. **Czas trwania, w dniach** przyjmuje liczbę od 0 do 3650, a 0 oznacza brak ograniczenia. Menu „…” wiersza bloku włącza, wyłącza i usuwa blok. Nowy blok nie ma linku **Otwórz w „Blokach i banerach”** do czasu publikacji.

---

## 7. Publikacja i historia

Przycisk **Opublikuj** otwiera okno **Przed publikacją**, a ono przenosi szkic na witrynę jednym działaniem: układ `config/layout.php`, adresy stron i wiersze działu *„Bloki i banery”*. Zapisuje się wszystko albo nic. Przycisk jest nieaktywny, dopóki szkic jest zgodny z witryną.

W oknie są dwie listy, a każdy wiersz prowadzi do swojego miejsca:

* **Co się zmieni** — nowe, zmienione i usunięte strony, sekcje, pozycje menu i bloki, zmienione części motywu oraz kolejność sekcji i pozycji;
* **Uwagi** — to, o co potknie się odwiedzający.

| Uwaga | Kiedy |
|---|---|
| Na stronie nie ma adresu | Link pola lub link w tekście Markdown prowadzi pod adres, pod którym witryna nie odpowiada. To nie jest strona kreatora, moduł, inny adres, który witryna pamięta dla swojej strony, ani plik z przesłanych plików |
| Na stronie nie ma kotwicy | Link `#kotwica` w tekście Markdown prowadzi do kotwicy, której nie mają sekcje strony |
| Obraz nie ma opisu | Obraz sekcji lub tekstu bez opisu, a w przypadku znaku w stopce — znak bez podpisu. Opis czytają wyszukiwarki i czytniki ekranu. Obrazowi dekoracyjnemu można zostawić pusty opis |
| Obraz waży ponad 500 KB | Plik obrazu w przesłanych plikach jest cięższy niż 500 KB |
| Pusty tytuł, brak jakiegokolwiek elementu | Sekcja nie ma czego pokazać; w sekcji „Materiał” pusty tytuł nie jest uwagą — sekcja bierze tytuł wpisu |
| Nie ustawiono wideo, osadzenie wymaga adresu `https://` | Sekcja „Wideo” bez filmu, „Osadzenie” bez bezpiecznego adresu |
| Kotwica się powtarza, daty są pomylone, okres wyświetlania minął, niewidoczna na żadnym urządzeniu, ukryta | Sekcji na witrynie nie zobaczą albo zobaczą ją w złym miejscu |
| Adres jest zajęty, brak opisu dla wyszukiwarek | Strona kreatora |
| Przycisk nigdzie nie prowadzi | Przycisk sekcji lub pozycji cennika ma napis, ale nie ma adresu: takiego przycisku odwiedzający nie zobaczy |
| Pozycja bez nazwy, pozycja nigdzie nie prowadzi | Pozycja menu |
| Blok nie ma treści, tekst bloku się nie mieści, brak adresu kanału | Blok HTML lub RSS |
| Nie wybrano materiału lub nie jest opublikowany | Sekcja „Materiał” bez wpisu lub z wpisem, którego nie ma na witrynie |
| Nie wybrano bloku lub został usunięty, blok jest wyłączony | Sekcja „Blok strony”, która nie ma czego pokazać |

Uwagi nie blokują publikacji, z wyjątkiem trzech uwag o blokach: blok bez treści, tekst bloku, który się nie mieści, i blok RSS bez adresu kanału. Taki blok zatrzymuje publikację. Zatrzymuje ją też blok bez tytułu lub z kanałem, którego nie da się odczytać: informuje o nich powiadomienie. Przy pozostałych uwagach przycisk nazywa się **Opublikuj mimo to**. Pole **Notatka** — do 120 znaków o tym, co zrobiono; `Enter` w nim publikuje, a wpisany tekst zostaje w historii. **Odrzuć wszystkie zmiany** w lewym dolnym rogu okna przywraca szkic do obecnego stanu witryny; to jeden krok, który można cofnąć. Bez publikowania to samo okno otwiera przycisk **Sprawdź przed publikacją**.

Przy publikacji:

* Nowa strona dostaje adres. Jeśli adres jest zajęty, pokrywa się z modułem lub adresem technicznym, dodawany jest do niego numer, a pole **Adres** pokazuje adres, który strona otrzymała.
* Stary adres strony o zmienionej nazwie odpowiada przekierowaniem na nowy.
* Adres usuniętej strony odpowiada stroną błędu z kodem 410 i nowa strona go nie dostanie.
* Nazwa witryny i logo są zapisywane w dziale *„Konfiguracja”* zaraz po publikacji. Jeśli ten zapis się nie powiódł, zostają w szkicu, a powiadomienie o tym informuje.

Po publikacji szkic jest zgodny z witryną, a kroki wstecz liczą się od nowa.

| Publikacja zatrzymana | Dlaczego |
|---|---|
| Blok zmieniono w dziale *„Bloki i banery”* | Wiersz bloku zmieniono lub usunięto tam po tym, jak szkic go dotknął. Witryna pozostaje bez zmian. Sprawdź blok i opublikuj ponownie |
| Blok nie został zapisany | Blok zapisuje się według tych samych zasad co w dziale *„Bloki i banery”*. Bez tytułu, bez treści, z tekstem większym niż pole albo z kanałem, którego nie da się odczytać pod nowym adresem, nie zostaje zapisany. Powiadomienie podaje blok i przyczynę, witryna pozostaje bez zmian |
| Strona zmieniła się po otwarciu tego ekranu | Układ witryny zapisał ktoś inny. Powiadomienie podaje, kto i kiedy; następna publikacja zastąpi witrynę szkicem |
| Adres strony nie został zapisany | Witryna nie przyjęła adresu: wszystkie warianty z numerem są zajęte albo zapis w bazie się nie powiódł. Witryna pozostaje bez zmian |
| Publikacja nie została zapisana | Zapis nie powiódł się z innej przyczyny. Witryna pozostaje bez zmian, a przyczynę podaje dziennik witryny |

Szkic jest jeden dla wszystkich administratorów. Jeśli szkic zmieniono w innym oknie lub zmienił go inny administrator, zmiana z tego okna nie zostaje zapisana. Powiadomienie podaje, kto i kiedy zmienił szkic, a ekran pokazuje te zmiany. Potem działanie można powtórzyć.

Okno **Historia publikacji** przechowuje dziesięć ostatnich publikacji z datą, uwagą, autorem oraz liczbą stron, sekcji i bloków. Oznaczenie „Teraz na stronie” ma wersja zgodna z witryną. **Przywróć do szkicu** ustawia w szkicu układ, bloki, nazwę witryny i logo takie, jakie były w tej wersji. **Przywróć jedną sekcję** rozwija sekcje wersji. Wybrana sekcja wraca na swoje miejsce, jeśli strona jeszcze ją ma, a w przeciwnym razie — na dawne miejsce w kolejności strony. Sekcji strony, której nie ma w szkicu, nie można przywrócić w ten sposób. Wtedy przywróć całą wersję. Oba działania to jeden krok, który można cofnąć. Na witrynę wersja wróci po publikacji.

> [!WARNING]
> Jeśli baza danych nie potwierdziła publikacji, powiadomienie skieruje Cię do działu *„Konfiguracja”*. Otwórz dział i kliknij link **Przywróć konfigurację** w ostrzeżeniu u góry: otwiera on kartę „Przywracanie”. Dopóki operacja nie zostanie doprowadzona do końca, żadne ustawienia się nie zapisują. Doprowadzi ją do końca przycisk **Przywróć konfigurację** pod tabelą na tej karcie.

---

## 8. Kroki i polecenia

| Klawisze | Co robi |
|---|---|
| `Ctrl` + `Z` | Cofnij krok |
| `Ctrl` + `Shift` + `Z`, `Ctrl` + `Y` | Ponów krok |
| `Ctrl` + `D` | Powiel wybraną sekcję |
| `Alt` + `↑`, `Alt` + `↓` | Przesuń wybraną sekcję wyżej lub niżej |
| `Delete` | Usuń wybraną sekcję; przywróci ją `Ctrl` + `Z` lub **Cofnij** w powiadomieniu |
| `Ctrl` + `K` | Wszystkie polecenia |
| `Ctrl` + `Alt` + `P` | Podgląd na pełnym ekranie |
| `Ctrl` + `Enter` | Zapisz tekst w oknie edytora |
| `Esc` | Zamknij okno, wyjdź z podglądu, usuń zaznaczenie; przy edycji tekstu na stronie — przywróć poprzedni tekst |

Klawisze działają także wtedy, gdy kursor jest na stronie pośrodku. Gdy otwarte jest okno, z tych klawiszy działają tylko `Esc` i, w oknie edytora, `Ctrl` + `Enter`. W polu ustawień `Ctrl` + `Z`, `Ctrl` + `D`, `Delete` i strzałki z `Alt` dotyczą pola, a nie sekcji.

Kroki są przechowywane w szkicu: ostatnie 50, po jednym na zmianę. Usunięcie i ukrycie proponują **Cofnij** bezpośrednio w powiadomieniu. Błędna wartość pola nie zostaje przyjęta: powiadomienie podaje pole, a pole wraca do poprzedniej wartości.

Paleta **Wszystkie polecenia** przeszukuje polecenia, typy sekcji, sekcje strony, części motywu i menu oraz strony witryny. Pierwsza grupa palety, „Działania”, zbiera polecenia ekranu. To **Cofnij krok**, **Ponów krok**, **Opublikuj**, **Sprawdź przed publikacją**, **Historia publikacji**, **Zobacz jako gość**, **Link do podglądu szkicu**, podgląd i **Pomoc**. Są tam też **Dodaj sekcję**, **Nowa strona**, **Dodaj blok**, karty struktury, szerokość strony, **Ustawienia** i **Otwórz stronę**. Wiersz „Dodaj: Okładka” wstawia sekcję tak jak kafelek biblioteki. Grupa „Cała witryna” otwiera część motywu lub menu na ich karcie.

---

## 9. Gdzie jeszcze są ustawienia

Okno **Ustawienia** pokazuje na karcie **Plik** opublikowany plik `config/layout.php` — tylko do odczytu: szkic edytuje kreator, a na witrynę trafia on przez publikację.

Na dole okna jest przenoszenie układu między witrynami:

* **Pobierz plik** zapisuje układ szkicu (części motywu, menu, strony z sekcjami) do pliku JSON o nazwie `layout-RRRR-MM-DD.json`.
* **Wczytaj plik** wczytuje taki plik do szkicu jednym krokiem, który można cofnąć. Plik musi mieć rozszerzenie `.json` i ważyć do 1 MB. Każda wartość jest sprawdzana tak samo jak w ustawieniach. Plik z sekcją, której motyw nie ma, lub z wartością, która nie przeszła kontroli, nie zostaje przyjęty, a powiadomienie podaje, co jest nie tak. Wskazuje do pięciu miejsc. Obcy plik JSON ekran odrzuca słowami „To nie jest plik kreatora strony.” Bloków, nazwy witryny ani logo plik nie przenosi. Zostają one przy witrynie. Na witrynę wczytany układ trafia przez publikację.

> [!NOTE]
> Wczytać można tylko JSON. Plik PHP nie jest przyjmowany: byłby to kod, który witryna wykonuje.

Kreator nie ma własnych ustawień — karta **Linki** prowadzi tam, gdzie się znajdują:

| Dział | Co tam jest |
|---|---|
| *„Menedżer plików”* | Obrazy i pliki sekcji, wiersz `layout` i folder `uploads/layout/`. Przesyłać mogą tylko administratorzy |
| *„Edytor”* | Wiersz otwiera dział *„Administracja”*. Którym edytorem pisze się teksty w Markdown, ustawia pole *Edytor* profilu. To samo zmienia okno *Opcje* |
| *„Konfiguracja”* | Nazwa witryny i logo |
| *„Bloki i banery”* | Treść bloków |
| *„Moduły”* | Kolumny bloków na stronach modułów |
