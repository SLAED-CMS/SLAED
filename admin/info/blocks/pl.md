# Bloki i banery

Moduł **Bloki i banery** daje narzędzia do zarządzania elementami struktury wyglądu: blokami standardowymi i wolnymi. Możesz wyświetlać kod HTML, osadzać wykonywalne pliki PHP i kanały RSS w wybranych pozycjach witryny albo wstawiać je znacznikiem w tekście, który pisze administrator z pełnym dostępem.

---

## 1. Strona główna

Lista wszystkich utworzonych bloków pogrupowana według pozycji. Nad tabelą jest podpowiedź o zarządzaniu kolejnością i o wolnych blokach.

**Grupy listy** — wiersze nagłówków dla czterech pozycji: *Po lewej stronie*, *Po prawej stronie*, *Na środku u góry*, *Na środku na dole*. Wolne bloki są zebrane w osobnej grupie na końcu listy. Nagłówek grupy można kliknąć: kliknięcie zwija albo rozwija jej bloki (ikony strzałek po prawej pokazują stan; wybór jest zapamiętywany w przeglądarce).

**Kolumny tabeli:**
* **Nr** — numer bloku. Wpisuje się go w znaczniku `[block=numer]`.
* **Tytuł** — nazwa bloku. Ikona `i` obok nazwy pokazuje wyskakującą podpowiedź: „Nazwa”, „Język”, jeśli jest ustawiony, i „Pozostało”. W ostatnim wierszu jest pozostały czas, „Bez limitu” albo „Wygasło”.
* **Typ** — rodzaj zawartości (`HTML`, `Plik` albo `RSS/RDF`, `Systemowy`). Obok mogą być dwa oznaczenia. **„Brak pliku bloku”** oznacza, że pliku z pola „Nazwa pliku” nie ma w folderze `blocks/`, a po najechaniu kursorem widać ścieżkę. **„Brak takiej strony”** oznacza, że wśród miejsc wyświetlania jest wartość, której nie odpowiada żadna strona witryny, na przykład nazwa usuniętego modułu. Po najechaniu kursorem to oznaczenie pokazuje te wartości. Co z nimi zrobić, decyduje administrator w formularzu edycji bloku.
* **Dostęp** — poziom dostępu (Wszyscy odwiedzający, Tylko użytkownicy, Tylko administratorzy, Tylko goście).
* **Pozycja** — kolejność wyświetlania w grupie. W komórce są uchwyt do przeciągania i numer. Wolne bloki mają zamiast numeru chip „Wolny blok” z ikoną wiatru. Wolny stały blok ma na chipie ikonę pinezki, a podpowiedź po najechaniu nazywa go „Wolny stały blok”. Pozycja i kolejność nie dotyczą wolnych bloków.
* **Status** — ikona stanu. W nagłówku kolumny zamiast słowa też jest ikona. Zielony znacznik wyboru oznacza, że blok jest aktywny, a szary przekreślony okrąg — że jest wyłączony. Słowo pokazuje podpowiedź. Blok, którego okres minął, jest pokazany jako wyłączony. Status przełącza się przez wachlarz „Opcje”.
* **Opcje** — przycisk „⋯” rozwija wachlarz działań nad wierszem (sąsiednie wiersze nie są zasłaniane): *„Pełna edycja”*, *„Dezaktywuj”* albo *„Aktywuj”*, *„Usuwanie obiektu”*. Blok systemowy nie ma usuwania.

**Zmiana kolejności** — przytrzymaj uchwyt w kolumnie „Pozycja” i przeciągnij wiersz w nowe miejsce. Przeciąganie działa tylko w obrębie własnej grupy; przy próbie przeniesienia do innej grupy wiersz docelowy podświetla się na czerwono. Nowa kolejność zapisuje się od razu, bez przeładowania strony, zapisany wiersz rozbłyskuje na zielono, a numery są przeliczane automatycznie.

Numery w każdej grupie zawsze idą po kolei od 1. Nowy blok staje na końcu swojej pozycji. Blok przeniesiony w formularzu edycji do innej pozycji staje tam na swoim dawnym numerze (albo na końcu, jeśli bloków jest mniej), a w opuszczonej pozycji luka się zamyka. Po usunięciu bloku luka w numerach jego pozycji też się zamyka.

Przycisk **„Sortowanie”** w podpowiedzi nad tabelą numeruje od nowa bloki wszystkich czterech pozycji po kolei od 1. Przydaje się, gdy numery pomieszały się po ręcznej edycji bazy.

> [!NOTE]
> Status zmienia się przez wachlarz „Opcje” bez przeładowania strony. Ikona w kolumnie „Status” przełącza się od razu, na dole pojawia się powiadomienie z przyciskiem „Cofnij”, a zmiana trafia na serwer po 10 sekundach. Usuwanie działa tak samo. Wiersz znika od razu, a „Cofnij” przywraca go, dopóki nie minie 10 sekund. Zmiana kolejności przeciąganiem też odbywa się bez przeładowania.

---

## 2. Dodaj

Tworzenie nowego bloku (HTML, RSS) albo podłączenie istniejącego pliku z `blocks/`.

* **Tytuł** — nazwa bloku, wymagana, do 60 znaków. Można używać systemowych stałych językowych (na przykład `_LOGIN`, `_SEARCH`).
* **Link do kanału RSS** — adres kanału wiadomości, do 200 znaków. Kanał spod nowego adresu blok odczytuje przy zapisie. Jeśli nie da się go odczytać, blok nie jest zapisywany, a formularz zostaje otwarty z ostrzeżeniem „Problem z plikiem RSS, sprawdź link!” Jeśli nie da się odczytać kanału spod dawnego adresu, blok jest zapisywany z dawnym tekstem kanału.
* **Kanał RSS** — lista gotowych kanałów. Opcja „Standardowy” bierze adres z pola „Link do kanału RSS”, kanał z listy go zastępuje. Dla zwykłego bloku zostaw „Standardowy” i pusty link, wtedy blok wyświetla pole „Treść”.
* **Czas aktualizacji** — częstotliwość parsowania RSS (od 30 min do 24 godzin).
* **Nazwa pliku** — wybór pliku z folderu `blocks/`. Przy dodawaniu na liście są pliki, które nie są podłączone do żadnego bloku, oraz `node.php`, który podłącza się do dowolnej liczby bloków. Opcja „Nie” zostawia blok bez pliku. W formularzu edycji bloku plikowego na liście są wszystkie pliki folderu, a opcji „Nie” nie ma: blok plikowy pozostaje plikowym. Nie wybieraj tam pliku, który jest już podłączony do innego bloku. Jeśli wybrano i plik, i kanał RSS, blok staje się plikowym, a adres kanału nie jest zapisywany. Jeśli pliku bloku nie ma na serwerze, odwiedzający i administratorzy modułów nie widzą bloku. Administrator z pełnym dostępem widzi w jego miejscu „Istnieje problem z tym blokiem!” W formularzu edycji taki blok dostaje ostrzeżenie, a brakujący plik zostaje wybrany z oznaczeniem „Brak pliku bloku”, dopóki nie wybierzesz innego.
* **Typ** (tylko w bloku materiałów `node.php`, w formularzu edycji) — typy treści, z których blok bierze listę. Zaznaczyć można jeden typ, kilka albo żaden. Na liście są typy, które mają w ustawieniach włączone bloki. Bez zaznaczeń lista jest budowana ze wszystkich takich typów. Pod nim są **Pokaż** („Nowe” albo „Strona główna”, czyli materiały oznaczone dla strony głównej) i **Liczba na liście**, liczba od 1 do 50. Nowy blok bierze wszystkie typy, wyświetlanie „Nowe” i 10 wierszy. Liczby spoza tych granic blok nie zapisuje i odpowiada „Istnieje problem z tym blokiem!” Tak samo odpowiada na wyświetlanie „Strona główna”, jeśli zaznaczony typ ma w ustawieniach wyłączoną opcję „Strona główna”.
* **Treść** — tekst bloku w Markdown, w edytorze z podglądem. Jest zapisywany tak, jak go wpisano; znaczniki HTML poza `[usehtml]` są wyświetlane jako tekst. Pole mieści 64 KB, osadzone obrazy się w nim nie mieszczą: obraz prześlij jako plik. Blok bez treści, pliku i RSS nie jest zapisywany — ani przy dodawaniu, ani przy edycji: formularz otwiera się ponownie z wpisanym tekstem i podaje przyczynę. Przy dodawaniu tak samo odmawia kanał RSS, którego nie udało się odczytać.
* **Pozycja** — jedna z czterech pozycji strony: *Po lewej stronie*, *Na środku u góry*, *Na środku na dole*, *Po prawej stronie* (tak jak na liście na karcie „Strona główna”).
* **Wyświetl blok w modułach** — wybór konkretnych stron, na których blok będzie wyświetlany. Blok bez żadnego zaznaczenia jest wyświetlany na wszystkich stronach.

  **Co jest na liście.** Moduły witryny, każdy typ treści osobno („Aktualności”, „Katalog plików”, „Dokumentacja” i inne) oraz strony kreatora, które mają własny adres. Blok zaznaczony przy typie jest wyświetlany na stronach tego typu, przy stronie kreatora — na niej samej. Podpowiedź przy nazwie pokazuje rodzaj i kod, czyli moduł, typ albo stronę kreatora o nazwie `page-<numer>`. Strona kreatora, na której stoi moduł, odpowiada nazwą swojego modułu.

  **Brak takiej strony.** Wartość, której nie odpowiada żadna strona witryny, jest na liście zaznaczona, z rodzajem „Brak takiej strony”, a nad formularzem pojawia się ostrzeżenie. Odznacz ją, a przy zapisie wartość zniknie, albo ją zostaw.

  Na końcu tej samej listy są specjalne przełączniki:
  * **Strona główna** — razem z zaznaczonymi stronami pokazywać blok także na stronie głównej. Bez niej blok z zaznaczonymi stronami nie pojawia się na stronie głównej. Samo to zaznaczenie pokazuje blok tylko na stronie głównej.
  * **Tylko na głównej** — wyświetlać blok *wyłącznie* na stronie startowej witryny. Zaznaczenia stron na liście nie są wtedy zapisywane.
  * **We wszystkich modułach** — wyświetlać blok na wszystkich stronach. Zaznaczenia stron na liście nie są wtedy zapisywane. Razem z „Tylko na głównej” działa „Tylko na głównej”.
  * **Wszystkie oprócz zaznaczonych modułów** — odwraca znaczenie zaznaczeń i blok będzie wyświetlany wszędzie *oprócz* zaznaczonych modułów. Razem z „Tylko na głównej” blok jest wyświetlany wszędzie oprócz strony głównej.
  * **Wolny blok** — wyłącza blok z automatycznego wyświetlania w pozycjach. Jest wyświetlany tylko znacznikiem (zob. „Rodzaje bloków”). Pozostałe zaznaczenia są zapisywane tylko wtedy, gdy zaznaczony jest też „Wolny stały blok”.
  * **Wolny stały blok** — wolny blok, który przy wyświetlaniu znacznikiem dodatkowo uwzględnia ograniczenia listy modułów i przełączników powyżej. Zaznacza się go razem z „Wolny blok”.
* **Język** — język witryny, w którym blok jest wyświetlany, albo „Wszystkie”. Pole pojawia się, gdy witryna jest wielojęzyczna.
* **Aktywować?** — włączyć (Tak) albo wyłączyć (Nie).
* **Czas trwania, w dniach** — liczba dni, przez które blok pozostaje aktywny, nie więcej niż 3650. `0` oznacza bez ograniczenia czasu. U bloku z trwającym okresem pole jest puste, a podpowiedź pod nim podaje, ile zostało. Puste pole zostawia okres, `0` go znosi, liczba ustawia nowy okres od dnia zapisu. Włączenie bloku, którego okres już minął, znosi ten okres.
* **Po upływie** — co witryna robi z blokiem po upływie okresu: „Dezaktywuj” albo „Usuń”. Działanie jest wykonywane przy pierwszym wyświetleniu strony, na której blok się pojawia: w swojej pozycji albo przez znacznik.
* **Kto może zobaczyć?** — komu witryna pokazuje blok: „Wszyscy odwiedzający”, „Tylko użytkownicy”, „Tylko administratorzy” albo „Tylko goście”. Administrator z pełnym dostępem widzi blok przy każdej wartości.

Przycisk **„Utwórz”** zapisuje blok i otwiera listę z komunikatem „Zmiany zostały pomyślnie zapisane.”

> [!TIP]
> Kod banerów, skrypty sieci reklamowych, liczniki analityki i dowolny kod HTML administrator z pełnym dostępem wstawia w pole **Treść** wewnątrz `[usehtml]…[/usehtml]` — bez osobnego pliku bloku.

---

## 3. Utwórz

Służy do szybkiego tworzenia plików bloków PHP i HTML bezpośrednio z panelu (w folderze `blocks/`).

* **Nazwa pliku** — nazwa pliku alfabetem łacińskim, do 200 znaków. W nazwie zostają litery, cyfry, „_” i „-”, pozostałe znaki są usuwane, a rozszerzenie `.php` dodaje się samo.
* **Typ** — `PHP` albo `HTML`.

Po kliknięciu „Utwórz” otworzy się pełnowymiarowy edytor kodu z podświetlaniem składni do wpisania kodu skryptu (albo kodu HTML). Po zapisaniu otwiera się lista bloków z komunikatem „Plik został pomyślnie zapisany.”, a ten plik można wybrać na karcie „Dodaj”. Jeśli nie udało się zapisać pliku, otwiera się karta „Kod” z komunikatem „Wystąpił błąd podczas zapisu pliku!”

Jeśli plik o takiej nazwie już istnieje, edytor otwiera się pusty, a nad nim jest ostrzeżenie. Zapisanie zastąpi całą zawartość tego pliku.

> [!CAUTION]
> Przy pisaniu kodu PHP bloku plikowego:
> Aby wyświetlić informacje na ekranie, trzeba użyć konkatenacji zmiennej **`$content .= 'Twój kod HTML';`**. Bezwzględnie **nie używaj** standardowych funkcji wyświetlania `echo`, `print` ani `printf` bezpośrednio w kodzie pliku PHP bloku — naruszy to strukturę wyświetlania układu motywu witryny.

> [!NOTE]
> W edytorze wpisuje się tylko sam kod bloku: obudowę systemową — nagłówek pliku i ochronę przed bezpośrednim dostępem `if (!defined('BLOCK_FILE')) { ... }` — system dodaje automatycznie przy zapisie. Dla typu `HTML` zawartość jest zapisywana wewnątrz konstrukcji `<<<BLOCKHTML ... BLOCKHTML;`. Jeśli tworzysz plik bloku ręcznie (przez FTP), ochronę `BLOCK_FILE` musisz dodać samodzielnie.

Plik bloku jest zapisywany z wersją. Jeśli ktoś go zmienił, gdy edytor był otwarty, zapis jest odrzucany, a Twój tekst zostaje w formularzu. Nad formularzem pojawia się ostrzeżenie, a ponowne zapisanie nadpisze cudzą zmianę Twoim tekstem. Pusty kod nie jest zapisywany. Formularz zostaje otwarty z ostrzeżeniem, a plik nie jest tworzony ani zmieniany.

---

## 4. Kod

Wbudowany edytor kodu źródłowego dla istniejących bloków plikowych.
* **Nazwa pliku** — rozwijana lista plików z katalogu `blocks/`, które nie są podłączone do żadnego bloku: plik wybrany w bloku nie jest tu pokazywany.

Przycisk „Zapisz” pod listą otwiera wybrany plik w edytorze kodu do bezpośrednich zmian. Dzięki temu do drobnych zmian nie trzeba łączyć się przez FTP. Nad edytorem wiersz **Nazwa pliku** podaje otwarty plik ścieżką od katalogu głównego projektu (`blocks/<plik>`).

---

## 5. Edycja bloku

Formularz edycji otwiera pozycja „Pełna edycja” w menu „Opcje” wiersza listy na karcie „Strona główna”. Jest on w oknie **Blok**. W jego nagłówku po nazwie okna jest tytuł bloku, a po prawej chip z rodzajem: „Blok HTML”, „Blok plikowy” albo „Blok RSS”. W formularzu są tylko pola tego rodzaju. Blok HTML ma „Treść”, blok plikowy „Nazwa pliku”, blok RSS „Link do kanału RSS” i „Czas aktualizacji”. Pozostałe pola są takie same jak na karcie „Dodaj”. Przycisk „Zapisz” otwiera listę bloków z komunikatem „Zmiany zostały pomyślnie zapisane.”

---

## 6. Ogłoszenie na stronie głównej

Ogłoszenie dla odwiedzających to zwykły blok. Na karcie „Dodaj” ustaw:

* **Tytuł** i **Treść** — temat i tekst ogłoszenia;
* **Pozycja** — *Na środku u góry*: blok staje nad zawartością strony;
* **Wyświetl blok w modułach** — *Tylko na głównej*;
* **Czas trwania, w dniach** — ile dni pokazywać, `0` — bez ograniczenia czasu;
* **Po upływie** — *Dezaktywuj*, aby blok został na liście jako wyłączony, albo *Usuń*;
* **Kto może zobaczyć?** — na przykład *Tylko goście* dla zachęty do rejestracji; **Język** — na witrynie wielojęzycznej.

> [!TIP]
> Blok środkowy jest widoczny tylko tam, gdzie pole **Bloki środkowe** strony dopuszcza jego strefę. Strona główna nowej witryny pokazuje obie strefy. Pole zmienia się w ustawieniach strony w dziale **Kreator strony**. Moduł bez strony kreatora ma to pole w swoich ustawieniach w dziale **Moduły**.

---

## 7. Rodzaje bloków

### Bloki standardowe

Są ściśle powiązane z pozycjami w szablonie motywu (Po lewej stronie, Po prawej stronie, Na środku u góry, Na środku na dole). Widocznością, uprawnieniami, okresem wyświetlania i powiązaniem z modułami zarządza się przez standardowe pola w panelu administratora. Wygląd wszystkich bloków ustala jeden fragment motywu, osobnych szablonów dla pozycji nie ma (dla autora motywu: `fragments/block-all.html`).

Na witrynie każdy blok ma po prawej w nagłówku **koło zębate** — widzi je tylko administrator z pełnym dostępem. Rozwija ono trzy działania. **Skonfiguruj** otwiera formularz bloku tutaj, **Wyłącz** zdejmuje blok z witryny, **Usuń** usuwa go po potwierdzeniu. Blok systemowy nie ma usuwania. Po wyłączeniu i usunięciu otwiera się lista bloków z wynikiem. Blok „Ankieta” ma jedno koło zębate. Najpierw są w nim edycja i usunięcie samej ankiety, potem działania bloku. Blok „Administracja” nie ma koła zębatego, ma własny pulpit. Blok z własnym chipem na żywo, na przykład „Informacje użytkownika”, ma koło zębate po lewej od chipa.

Szczególny podrodzaj to **bloki systemowe** (typ `Systemowy` na liście): wbudowane bloki jądra, na przykład „Administracja” i „Blok użytkownika”. Ich zawartość generuje system; pozycją, kolejnością, uprawnieniami i statusem zarządza się jak w zwykłych blokach. Bloku systemowego nie można usunąć ani tutaj, ani w dziale **Kreator strony**: można go tylko wyłączyć. Jego rodzaj się nie zmienia: plik ani adres kanału wysłane z formularzem nie są zapisywane, a pusta treść nie jest powodem odmowy.

Blok „Administracja” ma dwie różnice. Jest widoczny tylko dla administratorów i na witrynie zawsze stoi **pierwszy w swojej kolumnie**, bez względu na jego kolejność. Kolumnę, włączenie, strony wyświetlania i język ustala przy tym jego wiersz. W panelu stoi na stronie głównej, a gdy pływające menu jest wyłączone w menu „Opcje”, to na każdej stronie panelu. Inaczej poza stroną główną nie byłoby własnych linków ani „Obserwacji”. Zawiera podsumowanie odwiedzających w postaci pierścienia udziałów oraz przyciski „Panel administratora”, „Obserwacja”, „Odśwież”, „Witryna” (w panelu), „Własne linki” i „Wyloguj się”. Na witrynie dochodzi do nich przycisk „Ta strona w panelu”, jeśli otwarta strona ma dział panelu, a administrator ma prawo go otworzyć. Prowadzi on do edycji otwartego materiału, do listy jego typu albo do panelu modułu.

**Obserwacja** — okno administratora z pełnym dostępem. Otwierają je pierścień podsumowania i przycisk z pulsem, a administrator modułów widzi tylko podsumowanie. W oknie widać, ilu odwiedzających jest teraz na witrynie, ile stron mają otwartych i z ilu krajów pochodzą. Są tam też pasek udziałów, lista „Kto i gdzie”, najczęściej otwierane strony i kraje. Lista „Kto i gdzie” pokazuje nazwę, otwartą stronę, IP z krajem i czas ostatniego działania. Przełącznik na górze zostawia na liście jeden typ odwiedzających. Boty są na liście pod tymi samymi nazwami co w statystykach, na przykład `No Sec-Fetch`. Zapytań samego systemu z agentem `SLAED/` i wywołań Harmonogramu zadań przez Cron w oknie nie ma, bo nie zapisują one sesji. Okno bierze tylko bieżące sesje, nie ma w nim historii. Dopóki jest otwarte, a karta jest na widoku, dane odświeżają się z odstępem „Bloki na żywo panelu” z działu „Konfiguracja” (domyślnie 10 sekund). Chip na żywo na pasku okna wstrzymuje odświeżanie i pokazuje, kiedy nastąpiło. Okno można przeciągać za nagłówek i rozwijać, a „Statystyki” w stopce prowadzą do modułu statystyk.

**Własne linki** — linki z pola zawartości bloku. Widzą je tylko administratorzy z pełnym dostępem, a każdy otwiera się w nowej karcie. Link zapisuje się w Markdown, po jednym w wierszu listy, w postaci `- [Nazwa](adres "Podpowiedź")`. Podpowiedź jest opcjonalna. Link HTML `<a href="adres">Nazwa</a>` też jest odczytywany. W adresie i podpowiedzi `[homeurl]` jest zastępowany adresem witryny z ustawienia „Adres strony internetowej” (`https://example.com`), a `[host]` — jej nazwą bez protokołu (`example.com`). Dzięki temu link do sprawdzenia witryny w zewnętrznej usłudze zawsze prowadzi do tej witryny, na przykład `- [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=[homeurl])`. `[admin]` jest zastępowany adresem panelu tej witryny z jego prawdziwą nazwą pliku, dlatego dział panelu zapisuje się jako `- [Baza danych]([admin]?name=database)`, a nie przez `admin.php`. Link w postaci `javascript:OpenWindow('adres', …)` staje się zwykłym linkiem do tego adresu, a adres bez początkowego `/` jest odczytywany od katalogu głównego witryny. Jeśli link prowadzi do pliku w witrynie, którego nie ma na serwerze, jest oznaczany „Brak pliku”, a na przycisku „Własne linki” pojawia się pomarańczowa kropka. Pozostały HTML pola poza linkami nie jest pokazywany w bloku.

### Wolne bloki

Specjalny rodzaj bloków. Wolny blok jest wyłączony z automatycznego wyświetlania w pozycjach i jest wyświetlany tylko tam, gdzie w treści umieszczono znacznik wstawienia.
Aby blok stał się wolny, przy jego dodawaniu albo edycji zaznacz w tabeli „Wyświetl blok w modułach” przełącznik `Wolny blok`.

Wolny blok można wyświetlić na dwa sposoby — znacznikiem w treści i znacznikiem w szablonie motywu. W obu przypadkach `id` to numer bloku z kolumny „Nr” listy (dla bloków plikowych używany jest ID ich wpisu na liście).

**1. Znacznik specjalny w treści:** `[block=id]`

Jeden ze znaczników specjalnych formatowania treści (pełna lista — w pomocy działu „Konfiguracja”, w sekcji „Formatowanie treści”). Znacznik wyświetla blok w dowolnym tekście witryny, na przykład w materiale, na stronie albo w wiadomości na forum. Pisać go może tylko **administrator z pełnym dostępem**, tak jak `[usehtml]` i `[usephp]`. U wszystkich pozostałych znacznik jest wycinany przy zapisie, dlatego autor wiadomości na forum albo komentarza nie wstawi bloku. Znacznik w odwrotnych apostrofach albo w bloku kodu pozostaje tekstem.

**2. Znacznik w szablonie motywu:** `{% freeblock id %}`

Umieszcza się go w plikach HTML motywu (`public/templates/motyw/layouts|partials|fragments/*.html`) — tam, gdzie blok jest potrzebny w samym układzie, poza standardowymi pozycjami.

Przykład: `{% freeblock 42 %}` w `layouts/app.html` wyświetli blok o ID 42 na wszystkich stronach, które używają tego układu.

Oba znaczniki używają jednego mechanizmu wyświetlania i tych samych zasad (zob. niżej); dozwolony jest tylko liczbowy ID. Nie myl `{% freeblock id %}` z konstrukcją `{% block nazwa %}` — ta druga dotyczy dziedziczenia układów silnika szablonów i nie ma związku z blokami witryny.

> [!IMPORTANT]
> Blok oznaczony jako `Wolny blok` jest wyłączony z automatycznego wyświetlania na witrynie: przestaje się wyświetlać w swojej pozycji bez względu na ustawienia. Przy wyświetlaniu dowolnym znacznikiem obowiązują status aktywności, okres ważności, powiązanie z językiem i uprawnienia „Kto może zobaczyć?”; dla `Wolnego stałego bloku` dodatkowo stosowane są ograniczenia listy modułów. Jeśli blok nie istnieje, jest wyłączony albo niedostępny według tych warunków — znacznik nie wyświetla niczego, bez komunikatów o błędzie.

> [!NOTE]
> Znaczniki nie są przetwarzane w zawartości samych bloków. Znacznik `[block=id]` wewnątrz bloku HTML i znacznik `{% freeblock id %}` wewnątrz szablonu wyglądu bloku nie dadzą żadnego wyniku. Nie można zagnieżdżać bloków jeden w drugim. Oba znaczniki działają tylko na witrynie i nie wyświetlają bloku na stronach panelu.
