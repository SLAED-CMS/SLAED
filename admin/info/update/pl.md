# Aktualizacje

Dział **„Aktualizacje”** śledzi nowe wersje SLAED CMS. Raz na dobę witryna pyta o nie mastera aktualizacji — usługę na `https://slaed.net` — i pokazuje znalezioną wersję na stronie głównej panelu i tutaj. Dział jest wbudowany w jądro: nie można go usunąć i działa, nawet gdy wszystkie moduły witryny są wyłączone.

Dział jest dostępny tylko dla administratora z pełnym dostępem. Dział ma trzy karty: **Strona główna** (sekcja 2), **Konfiguracja** (sekcja 7) i **Pomoc**.

> [!TIP]
> Witryna przyjmuje od mastera tylko to, co jest podpisane kluczem wydań SLAED. Podpis powstaje na komputerze właściciela projektu, a nie na serwerze: nawet przejęty slaed.net nie zdoła podsunąć witrynie obcego wydania. Odpowiedź bez prawidłowego podpisu witryna po prostu odrzuca.

---

## 1. Kanały

* **Stable — dla działającej strony.** Wydanie jest już sprawdzone. Kanał domyślny; pasuje do każdej działającej witryny.
* **Beta — dla kopii testowej.** Wydanie przychodzi wcześniej, ale jest jeszcze sprawdzane i może zawierać błędy. Witryna na kanale Beta otrzymuje zarówno Beta, jak i Stable. Wybieraj go tylko dla testowej kopii witryny, jeśli chcesz zobaczyć nową wersję wcześniej.

Master udostępnia wydanie stopniowo: najpierw części witryn, potem wszystkim. Jeśli inna witryna widzi już nową wersję, a Twoja jeszcze nie, to skutek stopniowego udostępniania, a nie błąd. Jeśli master wstrzymał wydanie, przy następnym sprawdzeniu znaleziona wersja sama znika z witryny.

---

## 2. Strona główna

Strona składa się z okien. W oknie **Stan** górne wiersze to fakty: po lewej nazwa, po prawej wartość. Stan faktu pokazuje kolorowy chip obok niego. Zielony chip oznacza, że wszystko jest w porządku, żółty wymaga uwagi, czerwony mówi o awarii. Wyjaśnienie, co się stało i co zrobić, jest w ostrzeżeniu pod listą.

* **Wersja** — numer i nazwa kodowa zainstalowanego kodu.
* **Kanał** — kanał wybrany na karcie **Konfiguracja**.
* **Ostatnie sprawdzenie** — kiedy witryna ostatnio pytała mastera. Dopóki nie pytała ani razu, w wierszu stoi „Nigdy”. Jeśli sprawdzenie się nie zakończyło, obok stoi chip „Nie zakończono”, a pod listą — ostrzeżenie z przyczyną (tabela niżej).
* **Znaleziona wersja** — nowa wersja, którą master proponuje tej witrynie, albo „Brak nowszej wersji”.
* **Weryfikacja podpisu** — czym witryna sprawdza podpisy: rozszerzeniem PHP `sodium` albo, jeśli go nie ma, własną klasą `Signature`. Wynik jest taki sam, klasa jest tylko wolniejsza (ułamki sekundy na sprawdzenie).
* **Odczyt archiwum** — czym witryna będzie czytać archiwum wydania: `ZipArchive` (rozszerzenie `zip`) albo `PharData` (rozszerzenia `phar` i `zlib`). Jeśli nie ma ani jednego, ani drugiego, w wierszu stoi czerwony chip „Nie”, a pod listą — ostrzeżenie. Przycisk **Pobierz** i formularz **Wyślij archiwum** nie są wtedy pokazywane i zostaje ścieżka ręczna (sekcja 9).
* **Identyfikator instalacji** — 32 losowe znaki, po których master rozróżnia witryny. Powstaje przy instalacji i nie jest wyprowadzany z adresu, nazwy ani danych witryny. Przycisk po prawej go kopiuje. **Podaj go, gdy piszesz do pomocy technicznej**: master będzie mógł odpowiedzieć właśnie Twojej witrynie osobistym powiadomieniem. Witryna skopiowana pod inny adres sama otrzymuje nowy identyfikator.
* **Ostatnie wycofanie** — jest, jeśli instalacja się nie powiodła i została wycofana albo przywracano poprzednią wersję. Wiersz podaje, z której wersji na którą i kiedy. W chipie stoi „Przywrócono poprzednią wersję” albo „Instalacja nieudana”, i wtedy pod listą jest napisane, w którym kroku i dlaczego (sekcja 6). Wycofanie, które uruchomiono kodem ratunkowym albo plikiem `rescue.now`, jest pokazane tym samym chipem „Instalacja nieudana”. Wiersz znika, gdy zaczyna się następna instalacja.
* **Ostatnia instalacja** — jest po udanej instalacji z panelu. Wiersz podaje, z której wersji na którą i kiedy przebiegła instalacja. Chip pokazuje, co odpowiedział autotest (sekcja 5). To „Strona odpowiada”, „Strona nie odpowiada (kod …)” albo „Brak autotestu” z ostrzeżeniem pod listą. Obok są **Wróć do poprzedniej wersji**, dopóki przechowywana jest kopia zapasowa tej instalacji, i **Wszystko w porządku**, jeśli witryna nie mogła sprawdzić się sama.
* **Pakiet** — jest tylko wtedy, gdy znaleziono nową wersję: jej numer, które archiwum witryna pobierze (sekcja 3) i jego rozmiar. Gdy pakiet jest gotowy, dochodzą do nich czas rozpakowania i zielony chip „Rozpakowany, plików: …”.
* **Pasek „Pakiet”** — jest po przerwanym pobieraniu, stoi nad listą: ile pobrano z rozmiaru archiwum.
* **Miejsce na dysku** — pasek nad listą: ile miejsca potrzeba do pobrania i ile jest wolnego (sekcja 3). Jeśli miejsca brakuje, obok jest napisane, ile zwolnić, a przycisku **Pobierz** nie ma.
* **Ostatnia odmowa** — kiedy witryna ostatnio nie przyjęła archiwum, z czerwonym chipem „Archiwum nieprzyjęte”. Kod przyczyny (tabela w sekcji 3) stoi w ostrzeżeniu pod listą. Jeśli odmowa dotyczy jednego wpisu archiwum, stoi tam też jego nazwa. Wiersz znika, gdy tylko pobieranie lub przesyłanie się powiedzie.
* **Integralność** — wynik ostatniego kliknięcia **Porównaj pliki** (sekcja 4). Dopóki plików ani razu nie porównano, w wierszu stoi „Nigdy”. Po porównaniu stoją w nim czas i chip. „Pliki nienaruszone” oznacza, że dostarczone pliki nie są zmienione i nie ma zbędnych plików PHP. „Wykryto różnice” oznacza, że pod tabelą są listy znalezisk. „Brak listy plików” oznacza, że witryna nie została zainstalowana z archiwum wydania, co wyjaśnia ostrzeżenie pod listą.

Przyciski wiersza **Opcje** robią różne rzeczy, dlatego mają różne nazwy:

* **Porównaj pliki** — porównuje pliki, które leżą na witrynie, z listą plików zainstalowanego wydania i szuka zmienionych, brakujących i obcych plików PHP (sekcja 4). Nie łączy się z serwerem SLAED i niczego nie zmienia.
* **Szukaj aktualizacji** — pyta mastera (serwer `slaed.net`) od razu, czy jest nowa wersja, bez czekania na codzienne sprawdzenie. Działa także przy wyłączonym codziennym sprawdzaniu. Wynik — w wierszach **Ostatnie sprawdzenie** i **Znaleziona wersja**.
* **Pobierz** — jest, gdy znaleziono nową wersję: pobiera jej archiwum z `https://slaed.net` (sekcja 3). Jeśli pobieranie zostało przerwane, przycisk nazywa się **Kontynuuj pobieranie** i pobiera dalej od miejsca przerwania.
* **Instalacja próbna** — jest zamiast **Pobierz**, gdy pakiet jest już rozpakowany: pokazuje wszystko, co zrobi instalacja, niczego nie zmieniając (sekcja 5).

Przyciski stoją w jednym rzędzie, niebieski — ostatni, po prawej. Niebieski przycisk na ekranie jest jeden i jest nim **Pobierz**. Gdy pakiet jest rozpakowany, jest nim **Zainstaluj** w oknie niżej. Po instalacji, dopóki witryna nie potwierdziła, że działa, jest nim **Wszystko w porządku**. Gdy nie ma na co czekać, jest nim **Szukaj aktualizacji**. Zielone przyciski tylko sprawdzają i niczego nie zmieniają, czerwony **Wróć do poprzedniej wersji** jest nieodwracalny.

Strona prowadzi przez kroki **Szukaj aktualizacji** → znaleziono wydanie → **Pobierz** albo okno **Wyślij archiwum** → okno **Zainstaluj**. Okno **Wyślij archiwum** z formularzem pojawia się niżej, gdy master zaproponował wydanie. To ta sama droga, ale archiwum pobierasz samodzielnie (sekcja 3). Dopóki nie ma wydania albo sprawdzenie się nie udało, nie ma czego przesyłać i okna nie ma. Gdy pakiet jest już rozpakowany, zamiast niego stoi okno **Zainstaluj** z wyliczeniem miejsca i przyciskiem (sekcja 5).

**Komunikaty.** Znaleziona wersja jest pokazywana komunikatem „Dostępna jest wersja …” tutaj i na stronie głównej panelu. Widzi go tylko administrator z pełnym dostępem. W komunikacie są dwa linki: **Informacje o wydaniu** otwiera stronę wydania na GitHubie, **Aktualizacje** prowadzi do tego działu. **Czerwony** komunikat oznacza, że wydanie usuwa luki w zabezpieczeniach — warto zainstalować je jak najszybciej.

**Powiadomienia mastera** — krótkie wiadomości właściciela projektu. Właściciel pisze je do wszystkich witryn, do witryn określonych wersji albo osobiście do Twojej witryny. One też są podpisane, dlatego nie można ich podrobić. Tekst jest pokazywany tak, jak jest, bez formatowania. Linkiem staje się tylko adres na `https://slaed.net/` lub `https://github.com/SLAED-CMS/`, każdy inny pozostaje tekstem. Przy rosyjskim języku panelu powiadomienie jest pokazywane po rosyjsku, przy każdym innym — po angielsku. Przycisk **Ukryj** usuwa powiadomienie tylko na Twojej witrynie — master się o tym nie dowiaduje. Powiadomienie, które master wycofał lub któremu minął termin, znika samo.

### Dlaczego sprawdzenie się nie zakończyło

Komunikat podaje przyczynę słowami i mówi, co zrobić. W tabeli są te same przyczyny, w pierwszej kolumnie ich wewnętrzny kod. Jeśli panel nie zna przyczyny, komunikat pokazuje ten kod.

| Przyczyna | Co się stało | Co zrobić |
|---|---|---|
| `master` | master nie odpowiedział albo odpowiedział błędem | nic: następne sprawdzenie — jutro. Jeśli tak jest zawsze, hosting zabrania witrynie wychodzących żądań HTTPS (`allow_url_fopen`, zapora sieciowa) — zapytaj pomoc techniczną hostingu |
| `size` | odpowiedź mastera jest większa niż 1 MB | nic: witryna odrzuciła całą odpowiedź |
| `sign` | podpis proponowanego wydania jest nieprawidłowy | niczego nie instalować i napisać do pomocy technicznej SLAED |
| `format` | wydanie jest podpisane, ale ma inną budowę, niż oczekuje witryna | napisać do pomocy technicznej SLAED |
| `channel` | master zaproponował wydanie z innego kanału | sprawdzić kanał na karcie **Konfiguracja** |
| `stale` | proponowane wydanie jest starsze niż już widziane | nic: tak witryna chroni się przed podmianą świeżej propozycji starą |
| `expired` | termin propozycji minął | nic: master odnowi propozycję |
| `write` | witryna nie mogła zapisać plików w `storage/update/client/` | dać PHP prawo zapisu do tego folderu |

---

## 3. Pobierz i wyślij archiwum

Każde wydanie ma dwa archiwa: **pełne** i **delta** — tylko pliki zmienione od poprzedniej wersji. Witryna, która stoi dokładnie na wersji, od której zbudowano deltę, pobiera deltę; każda inna — pełne archiwum. W wierszu **Pakiet** jest napisane, które z dwóch.

**Pobierz.** Witryna pobiera archiwum tylko z `https://slaed.net`, przez HTTPS i bez przekierowań. Master dowiaduje się z żądania tylko numeru wersji i rodzaju archiwum. Jedno żądanie pobiera nie dłużej niż 40 sekund (albo niż połowa `max_execution_time`, jeśli jest ona mniejsza), aby hosting nie przerwał go w połowie. Jeśli nie zdąży, strona pisze „Pobrano X z Y”, a przycisk **Kontynuuj pobieranie** pobiera dalej od tego samego miejsca. Jeśli archiwum jest pobrane w całości, a w tym żądaniu nie zostało czasu na rozpakowanie, strona pisze to samo. Kliknij **Kontynuuj pobieranie** jeszcze raz, a witryna rozpakuje archiwum. Gdy pakiet jest gotowy, strona odpowiada „Wersja … jest pobrana, sprawdzona i rozpakowana.” Pobrane pliki leżą w `storage/update/client/tmp/`.

**Wyślij archiwum.** Archiwum można pobrać samodzielnie — na przykład ze strony wydania na GitHubie — i przesłać formularzem. Okno z formularzem jest na stronie tylko przy znalezionym wydaniu, dlatego najpierw kliknij **Szukaj aktualizacji**. Przed przyjęciem witryna **ponownie pyta mastera**. Witryna przyjmuje plik tylko wtedy, gdy zgadza się on co do bajtu (rozmiar i SHA-256) z pełnym archiwum lub deltą wydania, które master udostępnia **teraz**. Dlatego:

* wydania, które master wstrzymał, nie da się zainstalować nawet archiwum z GitHuba;
* jeśli master jest niedostępny, przesyłanie jest zamknięte — spróbuj później;
* deltę przyjmuje tylko witryna, która stoi na jej wersji źródłowej; pozostałe potrzebują pełnego archiwum.

Rozmiar pliku ograniczają ustawienia PHP hostingu `upload_max_filesize` i `post_max_size` — są podane w podpowiedzi formularza. Jeśli archiwum jest większe, nie da się go przesłać: użyj przycisku **Pobierz**.

**Co się dzieje z archiwum.** Pobrane lub przesłane archiwum witryna sprawdza sama w takiej kolejności, a każda odmowa zatrzymuje wszystko:

1. rozmiar i suma kontrolna archiwum (SHA-256) są porównywane z podpisaną propozycją mastera;
2. przed rozpakowaniem witryna przegląda listę plików archiwum i odrzuca całe archiwum, jeśli choć jeden wpis jest niebezpieczny (tabela niżej);
3. archiwum jest rozpakowywane do tymczasowego folderu wewnątrz `storage/update/client/`, a na samej witrynie nic się przy tym nie zmienia;
4. każdy rozpakowany plik jest porównywany z listą plików wydania, która leży w samym archiwum. W pełnym archiwum muszą być na miejscu wszystkie pliki z listy. W delcie brakujące pliki muszą zgadzać się z już zainstalowanymi;
5. archiwum jest usuwane, a rozpakowany pakiet czeka na instalację.

Dopóki trwa pobieranie lub rozpakowywanie, drugie kliknięcie dostaje odmowę `busy`. Jeśli master wstrzymał wydanie albo zaproponował inną wersję, przy następnym sprawdzeniu witryna sama usuwa to, co pobrała i rozpakowała dla poprzedniej wersji.

**Miejsce.** Do pobrania potrzeba: archiwum + rozpakowany pakiet + zapas 10 % (nie mniej niż 50 MB); już pobrana część jest odejmowana. Rozmiary pochodzą z podpisanej propozycji, wolne miejsce — z dysku, na którym leży `storage/update/`. Jeśli hosting nie podaje wolnego miejsca, strona pisze tylko „Pobieranie wymaga …”, a pobieranie odbywa się bez sprawdzenia — wtedy błąd zapisu witryna pokaże jako `write`.

**Zmienione pliki.** Po rozpakowaniu witryna porównuje pliki na dysku z listą **zainstalowanej** wersji (`storage/update/files.json` witryny). Pod tabelą wymienia te, które są zmienione na witrynie i zostaną zastąpione przez wydanie. Twoje zmiany w nich przepadną przy instalacji — przenieś je wcześniej. Pliki ustawień `config/` i `public/robots.txt` to pliki witryny, nigdy nie trafiają na tę listę. Plików językowych i plików motywów `admin` i `aurora` też nie ma na tej liście. Wydanie zastępuje je w całości bez pytania, a poprzednie pliki zostają w kopii zapasowej instalacji. Ostrzegają o tym strona „Edytor języków” i karta „Motyw” menedżera plików. Jeśli witryna nie została zainstalowana z archiwum wydania (na przykład z git), pliku listy nie ma. Wtedy strona ostrzega, że stare pliki nie są usuwane przy aktualizacji, a zmienione nie są rozpoznawane.

### Dlaczego archiwum nie zostało przyjęte

| Przyczyna | Co się stało | Co zrobić |
|---|---|---|
| `offer` | master nie proponuje teraz wydania albo przesłany plik nie jest ani pełnym archiwum, ani deltą proponowanego wydania | kliknąć **Szukaj aktualizacji**; przesyłać dokładnie to archiwum, którego numer jest w wierszu **Pakiet** |
| `delta` | przesłano deltę, a witryna nie stoi na jej wersji źródłowej | przesłać pełne archiwum |
| `master` | master jest niedostępny albo nie wydał archiwum (wydanie zostało wstrzymane właśnie teraz) | spróbować później |
| `sign`, `format`, `stale`, `expired`, `channel` | przy przesyłaniu archiwum ponowne sprawdzenie u mastera nie powiodło się (sekcja 2) | jak w tabeli sekcji 2 |
| `reader` | nie ma ani `zip`, ani `phar` z `zlib` | poprosić hosting o włączenie rozszerzenia `zip` albo aktualizować ręcznie (sekcja 9) |
| `space` | brakuje miejsca na dysku | zwolnić tyle, ile podano pod paskiem **Miejsce na dysku** |
| `busy` | pobieranie lub rozpakowywanie już trwa | poczekać i odświeżyć stronę |
| `upload` | plik nie dotarł: jest większy niż `upload_max_filesize` lub `post_max_size` albo nie został wybrany | wybrać plik albo użyć przycisku **Pobierz** |
| `size` | archiwum ma inny rozmiar, niż podpisano, albo master przysłał więcej | pobrać ponownie; jeśli się powtarza — napisać do pomocy technicznej SLAED |
| `hash` | SHA-256 archiwum nie zgadza się z podpisanym | pobrać ponownie; jeśli się powtarza — archiwum zostało podmienione po drodze, napisać do pomocy technicznej SLAED |
| `write` | witryna nie mogła zapisać w `storage/update/client/` | dać PHP prawo zapisu do tego folderu i sprawdzić miejsce |
| `zip` | spis zawartości archiwum jest uszkodzony, zaszyfrowany, w formacie ZIP64 albo są w nim dwa pliki o tej samej nazwie | pobrać ponownie |
| `path` | wpis ze ścieżką bezwzględną, `..`, ukośnikiem wstecznym, literą dysku, poza folderami dostarczanych plików albo pod `storage/update/client/` i `storage/update/master/` | niczego nie instalować i napisać do pomocy technicznej SLAED: podpisane archiwum nie może takie być |
| `link` | wpis jest dowiązaniem symbolicznym albo plikiem specjalnym | jak `path` |
| `usize` | rozpakowana objętość jest większa niż podpisana (bomba dekompresyjna) | jak `path` |
| `entry` | wpis zwrócił więcej lub mniej bajtów, niż zadeklarowano w spisie zawartości | pobrać ponownie |
| `list` | rozpakowana zawartość nie zgadza się z listą plików wydania | pobrać ponownie; przy delcie — przesłać pełne archiwum |

Obok kodu stoi nazwa wpisu archiwum, jeśli odmowa dotyczy jednego z nich.

---

## 4. Porównaj pliki

Przycisk **Porównaj pliki** porównuje pliki witryny z listą dostarczonych plików `storage/update/files.json` — umieszcza ją każde archiwum wydania — i szuka tego, co nie należy do dostarczonych plików:

* **Dostarczone pliki zmienione na tej stronie** — SHA-256 pliku nie zgadza się z listą. To Twoja zmiana, zmiana programisty — albo włamanie.
* **Brak dostarczonych plików na tej stronie** — plik z listy został usunięty. Na końcu instalacji instalator usuwa `public/setup.php` i folder `setup/`, dlatego ich brak nie jest uznawany za znalezisko.
* **Pliki PHP, których nie dostarcza żadne wydanie** — pliki `.php` (oraz `.php5`, `.php7` itp.), `.phtml`, `.phar` w folderach `admin/`, `core/`, `lang/` i `public/`, których nie ma na liście. W tych folderach witryna nie powinna mieć własnych plików PHP: taki plik to pierwszy znak włamania (web shell).

Pliki ustawień `config/` i `public/robots.txt` witryna zmienia sama, dlatego nie są porównywane. Pliki językowe i motywy `admin` i `aurora` są porównywane. Zmiana wprowadzona w dziale „Edytor języków” albo na karcie „Motyw” menedżera plików jest widoczna tutaj jako zmieniony dostarczony plik. Wejście do panelu, którego nazwę zmieniono przy instalacji albo w dziale „Bezpieczeństwo”, jest porównywane pod nową nazwą jako dostarczony `public/admin.php`. Moduły, bloki i motywy firm trzecich nie należą do dostarczonych plików i nie są sprawdzane. Folder, którego PHP nie może odczytać, sprawdzenie pomija.

Każda lista pod tabelą pokazuje pierwsze 100 plików, pozostałe są tylko policzone wierszem „i jeszcze …”.

Jeśli witryna nie została zainstalowana z archiwum wydania (z git), listy nie ma i nie ma czego sprawdzać — strona tak właśnie powie. Zmienionych plików nic nie naprawia samoczynnie: porównaj znaleziony plik z tym samym plikiem z archiwum Twojej wersji i zdecyduj, skąd pochodzi zmiana. Obcy plik PHP usuń i zmień hasła administratorów i bazy danych.

---

## 5. Instalacja

Gdy pakiet jest pobrany, sprawdzony i rozpakowany, pod oknem **Stan** pojawia się okno **Zainstaluj**, a obok **Szukaj aktualizacji** — przycisk **Instalacja próbna**.

**Instalacja próbna** niczego nie zamyka, nie zapisuje i nie przenosi. Przechodzi to samo wstępne sprawdzenie co instalacja i pokazuje:

* wynik: „Wstępne sprawdzenie zaliczone” albo „Instalacja nie może się rozpocząć” z kodem przyczyny (tabela niżej);
* miejsce: ile potrzeba i ile jest wolnego (wyliczenie niżej);
* które pliki zostaną **zastąpione**, **dodane** i **usunięte**, a które z nich są **zmienione na witrynie**;
* jakie **opcje ustawień zostaną dopisane** do plików `config/`;
* jakie **kroki bazy danych zostaną wykonane** — według wersji, z oznaczeniem `SQL`, `PHP` albo „brak kroku, tylko znacznik wersji”;
* pliki i foldery **bez prawa zapisu** dla PHP.

Instalacja stosuje potem dokładnie tę listę. Listy dłuższe niż 100 wierszy pokazują pierwsze 100 i liczbę pozostałych.

Instalacja próbna traktuje oba pola wyboru okna **Zainstaluj** jako zaznaczone. Dlatego nie podaje przyczyn `changed` i `free`, a zmienione pliki i miejsce pokazuje w raporcie. Z kilku przyczyn odmowy strona podaje pierwszą.

**Miejsce.** Okno **Zainstaluj** pisze na przykład „Instalacja potrzebuje 140 MB, wolne 900 MB — kopia ostatniej instalacji (60 MB) zostanie najpierw usunięta”. Potrzeba miejsca na zrzut bazy (objętość tabel witryny × 1,2) plus zapas 10 %, nie mniej niż 50 MB. Jeśli folder pakietu lub folder kopii zapasowych leży na innym dysku niż witryna, plików nie można przenosić przez zmianę nazwy — wtedy do wyliczenia dochodzą stare i nowe pliki. Kopia zapasowa poprzedniej instalacji jest usuwana na początku nowej, dlatego jej miejsce liczy się jako wolne. Jeśli miejsca brakuje, przycisk **Zainstaluj** jest nieaktywny, a blok mówi, ile zwolnić. Jeśli hosting nie podaje wolnego miejsca, blok pisze tylko „Instalacja potrzebuje …” i prosi o zaznaczenie **Wolne miejsce sprawdzone ręcznie**.

**Pola wyboru.** Jeśli wydanie zastąpi pliki zmienione na witrynie (sekcja 3, „Zmienione pliki”), instalacja rozpocznie się tylko po zaznaczeniu **Nadpisz pliki zmienione na stronie**. Twoje zmiany w tych plikach przepadną; poprzednie pliki zostaną w kopii zapasowej instalacji. Listę witryna przelicza przy każdym kliknięciu **Zainstaluj** według plików w ich obecnym stanie: zmiana wprowadzona już po rozpakowaniu też zatrzyma instalację, a lista pod tabelą się zaktualizuje. Pełne archiwum zastępuje także zmieniony na witrynie plik, którego samo wydanie nie zmieniało — taki plik też jest na liście.

**Kod ratunkowy.** Po kliknięciu **Zainstaluj** strona jeden raz pokazuje **kod ratunkowy** — pięć grup po cztery znaki. **Zanotuj go.** Na serwerze jest przechowywany tylko jego skrót, drugi raz kodu nie da się pokazać. Kod jest potrzebny, jeśli instalacja przerwie się tak, że panel się nie otworzy (sekcja 6). Przycisk **Rozpocznij instalację** pod kodem zamyka witrynę i uruchamia instalację. Potwierdzenie działa 30 minut i jeden raz. Na kliknięcie po tym czasie albo drugie kliknięcie strona odpowiada „Potwierdzenie wygasło lub zostało już użyte — zacznij od nowa.” Wtedy kliknij **Zainstaluj** jeszcze raz i zanotuj nowy kod.

### Jak przebiega instalacja

Instalacja przebiega krokami, każdy to osobne krótkie żądanie, dlatego limit czasu hostingu jej nie przerywa. Strona sama przechodzi do następnego kroku i pisze, co się dzieje, na przykład „Step 5 of 9: files, 340 of 2500”. Te strony są pokazywane bez panelu i bez motywu, po angielsku. Powodem jest to, że w tym czasie na serwerze nie ma ani całego starego, ani całego nowego jądra. Jeśli strona sama nie przeszła dalej, kliknij na niej strzałkę **Continue**. Nagłówki tych stron są przetłumaczone w tabeli sekcji 6.

1. **Wstępne sprawdzenie, witryna jest jeszcze otwarta.** Podpis i SHA-256 pakietu zostały już porównane przy rozpakowaniu. Sprawdzane są wersja PHP, której wymaga wydanie, i wersja witryny, z której można zainstalować wydanie. Następnie sprawdzane są prawo zapisu dla każdego pliku i folderu, wolne miejsce, pole wyboru zmienionych plików, opcache i uprawnienia bazy danych.
2. **Kod ratunkowy.** Jest pokazywany jeden raz.
3. **Witryna się zamyka.** Pojawia się plik `storage/update/client/apply.lock`. Dopóki on istnieje, witryna, pseudo-cron, `setup.php` i sam panel odpowiadają `503` statyczną stroną `public/error.html`, a API (`/api/`) odpowiada `503` w JSON z kodem `maintenance`. Harmonogram zadań nie uruchamia żadnego zadania. Przejść mogą tylko żądania tej instalacji (mają własny token) i formularz wycofania. Kopia zapasowa poprzedniej instalacji jest usuwana.
4. **Kopia zapasowa bazy danych.** Tabele witryny, czyli tabele z jej prefiksem, są porcjami kopiowane do `storage/backup/update/<stara>-<nowa>/dump/`. Tabele innych programów w tej samej bazie pozostają nietknięte.
5. **Pliki.** Każdy zastępowany i usuwany plik przenosi się do kopii zapasowej instalacji, a nowy staje na jego miejscu z pakietu. Pliki są przenoszone, a nie kopiowane, dlatego miejsce prawie nie jest potrzebne. Pliki, przez które otwiera się witryna (`public/*.php`), i pliki pomocnicze samej instalacji przenoszą się na końcu. Wejście do panelu staje pod nazwą, którą ma na Twojej witrynie, a usunięty po instalacji `public/setup.php` nie wraca. Przed każdą partią miejsce jest sprawdzane ponownie.
6. **Nowe jądro w trybie lekkim.** Kopia `config/` trafia do kopii zapasowej instalacji, następnie wykonywane są kroki bazy danych nowej wersji. Po nich do plików `config/` dopisywane są nowe opcje.
7. **Czyszczenie.** Usuwane są zbudowana pamięć podręczna ustawień `config/local.php` oraz pamięć podręczna stron i zasobów. Resetowany jest opcache.
8. **Witryna się otwiera.** Na miejsce staje nowy `core/rescue.php`, usuwane są rozpakowany pakiet i pliki pomocnicze instalacji, zdejmowany jest `apply.lock`.
9. **Autotest.** Strona **Aktualizacje** pobiera z witryny jej stronę główną i `/api/v1/system/ping`. Żądania idą z agentem `SLAED/<wersja> (Self-check)`, dlatego statystyki i „Obserwacja” ich nie liczą. Chip wiersza **Ostatnia instalacja** pokazuje jedną z trzech odpowiedzi. „Strona odpowiada” oznacza, że wszystko jest w porządku. Przy „Strona nie odpowiada (kod …)” wróć do poprzedniej wersji (sekcja 6) i napisz do pomocy technicznej. „Brak autotestu” oznacza, że witryna nie mogła odwołać się do siebie, bo niektóre hostingi nie pozwalają witrynie wysłać żądania do samej siebie. Wtedy otwórz witrynę w nowej karcie, obejrzyj ją i kliknij **Wszystko w porządku** albo **Wróć do poprzedniej wersji**. Sama wersja nie jest wycofywana, decyzja należy do Ciebie.

Zwykle instalacja trwa od kilku sekund do paru minut; najdłużej trwa kopia zapasowa dużej bazy.

**Jeśli przeglądarka się zamknęła albo żądanie zostało przerwane.** Instalacja nie przepada: stoi na tym kroku, na którym ją zostawiono, a witryna jest zamknięta. Otwórz adres witryny z `?rescue` na końcu (na przykład `https://example.com/?rescue`) i wpisz kod ratunkowy. Strzałka **wznowi instalację** od miejsca przerwania, okrągła strzałka ją **wycofa** (sekcja 6). Jeśli przerwało się jedno żądanie, a okno jest otwarte, wystarczy odświeżyć stronę — instalacja będzie kontynuować ten sam krok.

### Dlaczego instalacja się nie rozpoczyna

| Przyczyna | Co się stało | Co zrobić |
|---|---|---|
| `stage` | nie ma pakietu albo jest z innej wersji | pobrać lub przesłać archiwum ponownie (sekcja 3) |
| `lock` | instalacja już trwa | poczekać na jej koniec albo użyć kodu ratunkowego |
| `php` | wersja PHP jest niższa niż wymagana przez wydanie (obok — potrzebna) | poprosić hosting o aktualizację PHP |
| `min` | witryna jest za stara dla tego wydania: najpierw potrzebna jest wersja pośrednia (obok — od której można) | zaktualizować przez wersję pośrednią albo ścieżką ręczną |
| `deny` | PHP nie ma prawa zapisu do pliku lub folderu (obok — pierwszy z nich; cała lista — w **Instalacji próbnej**) | dać PHP prawo zapisu do podanych plików i folderów, w tym `storage/backup/` |
| `changed` | wydanie zastąpi pliki zmienione na witrynie, a pole nie jest zaznaczone (obok — ile jest takich plików) | przenieść swoje zmiany i zaznaczyć **Nadpisz pliki zmienione na stronie** |
| `opcache` | opcache nie sprawdza zmian plików (`validate_timestamps` = 0), a witrynie nie wolno go zresetować (`opcache.restrict_api`) — nowe jądro wykonywałoby stary kod | poprosić hosting o zezwolenie na `opcache_reset()` albo o włączenie `validate_timestamps`; w przeciwnym razie — ścieżka ręczna |
| `grant` | użytkownikowi bazy danych brakuje uprawnień do kopii zapasowej i przywracania (obok — jakich: `SELECT`, `INSERT`, `CREATE`, `DROP`, `REFERENCES`) | nadać uprawnienia w panelu hostingu |
| `space` | brakuje miejsca na dysku | zwolnić tyle, ile podano w bloku **Zainstaluj** |
| `free` | hosting nie podaje wolnego miejsca, a pole nie jest zaznaczone | sprawdzić miejsce w panelu hostingu i zaznaczyć **Wolne miejsce sprawdzone ręcznie** |
| `config` | plik ustawień witryny lub pakietu ma inną budowę, niż oczekuje scalanie (obok — który). Słowo `shape` przed nazwą oznacza plik witryny, słowo `pack` oznacza plik pakietu | sprawdzić podany plik `config/`. Plik witryny nie może być nadpisany plikiem dostarczonym ze starą wersją |
| `back` | nie udało się utworzyć kopii zapasowej instalacji albo pakiet jest bez skryptu wykonawczego `core/apply.php`. Przy powrocie do poprzedniej wersji oznacza to, że kopia zapasowa instalacji została usunięta lub jest niepełna | dać PHP prawo zapisu do `storage/backup/`, a pakiet pobrać ponownie. Bez kopii zapasowej instalacji wrócić można tylko z własnej kopii zapasowej |
| `run` | kopia skryptu wykonawczego instalacji nie zgadza się z pakietem | pobrać pakiet ponownie |
| `write` | witryna nie mogła zapisać plików pomocniczych instalacji w `storage/update/client/` | dać PHP prawo zapisu do tego folderu |
| `offer`, `sign`, `expired`… | znaleziona wersja nie jest już potwierdzona podpisem (sekcja 2) | kliknąć **Szukaj aktualizacji** |

Strona podaje jedną przyczynę — pierwszą w kolejności sprawdzania. Usuń ją i kliknij **Zainstaluj** ponownie. Jeśli jest inna przyczyna, strona ją poda.

---

## 6. Wycofania

Wycofanie przywraca **pliki, ustawienia `config/` i bazę danych** do stanu sprzed instalacji i kończy się czyszczeniem pamięci podręcznej: `config/local.php`, pamięci podręcznej stron i zasobów, opcache. Stary motyw znów dostaje swoje CSS i JS. Wycofanie też przebiega krokami, z własnymi stronami po angielsku, i też trzyma witrynę zamkniętą do końca.

**Automatyczne.** Jeśli nie powiódł się krok 5–8, instalacja sama się wycofuje. Dzieje się tak, gdy plik się nie przeniósł, skończyło się miejsce, krok bazy danych się nie powiódł albo ustawienia się nie dopisały. Wycofanie przywraca bazę ze zrzutu, jeśli kroki bazy już się zaczęły. Następnie przywraca `config/` razem ze znacznikami kroków bazy, inaczej ponowna instalacja pominęłaby krok. Na końcu wracają pliki. Wiersz **Ostatnie wycofanie** podaje krok i przyczynę; przy następnym sprawdzeniu witryna przekaże masterowi wersję i numer kroku — tylko te dwie liczby. Jeśli nie powiodła się kopia zapasowa bazy (krok 4), nic jeszcze nie zostało naruszone: niepełny zrzut jest usuwany, witryna się otwiera, a pakiet zostaje na ponowną próbę.

**Kodem ratunkowym.** Jeśli panel się nie otwiera, otwórz adres witryny z `?rescue` na końcu i wpisz kod pokazany przed instalacją. Kod można wpisywać z łącznikami i spacjami albo bez nich, dowolną wielkością liter. Strzałka kontynuuje przerwaną instalację, okrągła strzałka ją wycofuje. Jeśli wycofanie już się zaczęło, obie strzałki kontynuują wycofanie. Nieprawidłowy kod nie jest przyjmowany. Formularz wycofania pokazuje poprzednia wersja witryny, a nie nowy pakiet: instalacja zastępuje tę część dopiero w kroku 8. Dlatego nieudany pakiet nie może zepsuć własnego wycofania.

**Bez kodu — plik `rescue.now`.** Jeśli kod zaginął, umieść przez FTP pusty plik `storage/update/client/rescue.now` i otwórz dowolną stronę witryny. Dostęp do FTP już dowodzi, że jesteś właścicielem, dlatego wycofanie zaczyna się od razu; po wycofaniu plik usuwa się sam.

Wycofanie usuwa kopię zapasową instalacji i rozpakowany pakiet, którąkolwiek z trzech dróg się zaczęło. Aby powtórzyć instalację, pobierz lub prześlij archiwum ponownie (sekcja 3). Pakiet zostaje na miejscu tylko wtedy, gdy sama kopia zapasowa bazy w kroku 4 się nie powiodła.

**Wróć do poprzedniej wersji.** Po udanej instalacji przycisk w wierszu **Ostatnia instalacja** przywraca pliki, `config/` i bazę wersji, która stała przed nią. Przycisk działa, dopóki przechowywana jest kopia zapasowa instalacji (ustawienie **Zachowaj kopię ostatniej instalacji do powrotu**, sekcja 7). Przed powrotem strona ostrzega i pokazuje własny kod ratunkowy. Powrót uruchamia czerwony przycisk **Wróć** pod kodem. Tak jak przy instalacji, potwierdzenie działa 30 minut i jeden raz. **Wszystko, co zmieniło się w bazie i ustawieniach po instalacji, przepadnie**: nowe materiały, użytkownicy, komentarze, zapisane ustawienia. Kopia zapasowa zostaje przy tym zużyta; następna instalacja tworzy nową.

### Przyczyna w wierszu „Ostatnie wycofanie”

Ostrzeżenie pod listą pisze „Instalacja nie powiodła się w kroku … i została wycofana (…).” W nawiasie stoi kod przyczyny i, jeśli jest, tekst błędu.

| Przyczyna | Krok | Co się stało |
|---|---|---|
| `dump` | 4 | nie udała się kopia zapasowa bazy danych, pliki i baza są nienaruszone |
| `space` | 5 | przed kolejną partią plików zabrakło miejsca na dysku |
| `files` | 5 | nie udało się przenieść pliku (obok — którego) |
| `config` | 6 | nie udało się skopiować `config/` do kopii zapasowej instalacji |
| `steps` | 6 | krok bazy danych się nie wykonał (obok — wersja i błąd) |
| `merge` | 6 | nowe opcje nie zostały dopisane do pliku `config/` (obok — którego) |
| `fatal` | 6 | nowe jądro zatrzymało się z błędem krytycznym PHP (obok — jego tekst) |
| `open` | 8 | nowy `core/rescue.php` nie stanął na miejscu |
| `code` | ten, na którym stała instalacja | wycofano instalację kodem ratunkowym |
| `now` | ten, na którym stała instalacja | wycofano instalację plikiem `rescue.now` |

### Strony instalacji i wycofania

Te strony są po angielsku. Z nagłówka widać, co się dzieje i co zrobić.

| Nagłówek | Co oznacza | Co zrobić |
|---|---|---|
| `Installing SLAED CMS …` | instalacja trwa | czekać, strona sama przechodzi do następnego kroku |
| `SLAED CMS … is installed` | instalacja zakończona, witryna otwarta | nic nie robić, strona sama otwiera dział **Aktualizacje** |
| `Installation stopped` | nie udała się kopia zapasowa bazy danych, nic nie zostało zmienione, witryna otwarta | przeczytać przyczynę na stronie. Strzałka prowadzi do działu **Aktualizacje**, gdzie przyczyna jest powtórzona pod listą |
| `Installation failed` | krok się nie powiódł, zaczęło się automatyczne wycofanie | czekać, strona sama przechodzi do wycofania |
| `Installation paused` | witryna nie mogła zapisać pliku `storage/update/client/apply.lock` | dać PHP prawo zapisu do `storage/update/client/` i odświeżyć stronę albo wycofać instalację kodem ratunkowym |
| `Installation refused` | żądanie przyszło bez tokenu tej instalacji | otworzyć adres witryny z `?rescue` na końcu i wpisać kod ratunkowy |
| `The installation is not finished` | formularz kodu ratunkowego. Słowa `This rescue code is wrong` oznaczają, że kod jest nieprawidłowy | wpisać kod i wybrać strzałkę |
| `Rolling back to SLAED CMS …` | wycofanie trwa, najpierw baza danych, potem pliki | czekać |
| `Rollback stopped` | wycofanie nie mogło przywrócić bazy, pliku ustawień albo pliku. Przyczyna jest podana na stronie | usunąć przyczynę i kliknąć strzałkę. Do końca wycofania witryna jest zamknięta |
| `Rollback paused` | witryna nie mogła zapisać pliku `storage/update/client/apply.lock` | dać PHP prawo zapisu do `storage/update/client/` i odświeżyć stronę |
| `Rollback refused` | plik `storage/update/client/apply.lock` zniknął lub jest uszkodzony | przywrócić pliki, `config/` i bazę ręcznie z kopii zapasowej instalacji w `storage/backup/update/` |
| `SLAED CMS … is back` | poprzednia wersja przywrócona, witryna otwarta | nic nie robić, strona sama otwiera dział **Aktualizacje** |

---

## 7. Ustawienia i prywatność

Ustawienia są na karcie **Konfiguracja**, w oknie **Podstawowe**. Każde ma dwa położenia, zmiany zapisuje przycisk **Zapisz**. Jeśli zapis się nie powiódł, strona odpowiada „Wystąpił błąd podczas zapisu pliku!” Wtedy daj PHP prawo zapisu do pliku `config/update.php`. Odpowiedź „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” oznacza, że poprzedni zapis ustawień został przerwany. Najpierw wykonaj przywracanie w dziale „Konfiguracja”, karta „Przywracanie”.

* **Kanał** — Stable albo Beta (sekcja 1).
* **Codziennie sprawdzaj nową wersję** — zadanie `updatecheck`, raz na dobę, o porze własnej dla każdej witryny. Gdy jest wyłączone, witryna pyta mastera tylko po kliknięciu **Szukaj aktualizacji**, a karta **Strona główna** przypomina o tym ostrzeżeniem.
* **Zgłaszaj domenę masterowi** — dla pomocy technicznej i osobistych powiadomień. Po wyłączeniu witryna przestaje przesyłać domenę, a master usuwa ją przy następnym sprawdzeniu. `localhost`, adresy IP i strefy testowe (`.local`, `.test`, `.localhost`, `.example`, `.invalid`) nigdy nie są wysyłane.
* **Zachowaj kopię ostatniej instalacji do powrotu** — „Tak”: kopia zapasowa instalacji (stare pliki, `config/` sprzed scalenia i zrzut bazy) jest przechowywana do następnej instalacji. Przycisk **Wróć do poprzedniej wersji** wtedy działa (sekcja 6). Obok jest napisane, ile zajmuje kopia zapasowa. „Nie”: kopia zapasowa jest usuwana zaraz po udanej instalacji, a wrócić można tylko przez przywrócenie z własnej kopii zapasowej.

**Co jest wysyłane i dokąd.** Sprawdzenie łączy się tylko z `https://slaed.net`, zawsze przez HTTPS i bez przekierowań, i wysyła wyłącznie:

* identyfikator instalacji
* wersję i kanał SLAED oraz numer przyjętego oświadczenia o kluczach
* wersję PHP, rodzaj bazy danych (MySQL lub MariaDB) i jej wersję, obecność rozszerzeń `sodium`, `zip` i `phar`
* liczbę błędów PHP i bazy danych od poprzedniego sprawdzenia — tylko liczbę, nigdy tekst ani ścieżki
* domenę witryny, jeśli nie jest wyłączona
* jeden raz — wersję i krok nieudanej instalacji

Żądania do mastera idą z agentem `SLAED/<wersja> (Update)`. Master nie zapisuje IP w swojej bazie, a dziennik serwera WWW slaed.net dla usługi aktualizacji jest prowadzony bez ciągu zapytania. Pobieranie archiwum przekazuje masterowi tylko numer wersji i rodzaj archiwum (pełne lub delta). Niczego innego witryna masterowi nie przekazuje: ani ukrytych powiadomień, ani treści, ani użytkowników.

Ustawienia są przechowywane w `config/update.php`, w grupie `check`, obok znaczników aktualizacji danych; stan sprawdzenia — w `storage/update/client/`.

---

## 8. Dziennik

Wpisy `admin.log` tego działu otwiera się w dziale **Dzienniki**, filtr **Moduł** — **Aktualizacje**. Działania w panelu są zapisywane tylko wtedy, gdy w dziale **Dzienniki** na karcie **Konfiguracja** włączono „Prowadzić dziennik działań i logowań administratorów?” Widać tam, kto i kiedy szukał aktualizacji, pobierał i przesyłał archiwum, porównywał pliki, zapisywał ustawienia, ukrywał powiadomienia i stosował kroki bazy danych. Widać tam też, kto i kiedy uruchamiał instalację próbną, rozpoczynał i kończył instalację (`update start`, `Update installed`). Zapisane jest też, kto i kiedy potwierdzał działanie witryny przyciskiem **Wszystko w porządku** (`update selfok`) i wracał do poprzedniej wersji (`update revert`, `update back`). Kroki, które przebiegają bez jądra (kopia zapasowa bazy, przenoszenie plików, wycofania), nie są zapisywane w dzienniku. Ich wynik widać w wierszach **Ostatnia instalacja** i **Ostatnie wycofanie**.

---

## 9. Ścieżka ręczna i tryb lekki

Kod można zaktualizować także bez panelu — wgrać pliki nowej wersji przez FTP albo z git. **Nie wgrywaj na wierzch folderu `config/`**: przechowuje ustawienia witryny, a dostarczone pliki by je nadpisały.

Ścieżka ręczna jest zapasowa: podpis archiwum sprawdza tylko panel (sekcja 3). Bierz **pełne archiwum** tylko ze strony wydania `https://github.com/SLAED-CMS/SLAED/releases` albo z `slaed.net`. Przy wgrywaniu:

* **Wejście do panelu.** Jeśli przy instalacji albo w dziale „Bezpieczeństwo” zmieniono nazwę wejścia, wgraj `public/admin.php` z archiwum pod własną nazwą wejścia, a nie jako `admin.php`. Inaczej obok pojawi się drugie wejście pod nazwą znaną wszystkim.
* **`public/setup.php` i folder `setup/`** — instalator. Zainstalowana witryna nie dopuszcza go dalej niż do ostrzeżenia, ale oba lepiej od razu usunąć.
* **`public/robots.txt`** — plik Twojej witryny, nie wgrywaj go na wierzch.
* **Plików usuniętych w wydaniu** wgrywanie nie usuwa. **Porównaj pliki** po krokach bazy pokaże zbędne pliki PHP w folderach jądra; porównaj je z listą wydania i usuń.
* Bez folderu `config/` nowe opcje wydania nie trafią do plików ustawień; witryna działa też bez nich, z wartościami domyślnymi.

Nowy kod może oczekiwać od bazy danych nowych kolumn i tabel. Dlatego, dopóki wersja kodu jest nowsza niż ostatni znacznik **kroków bazy danych**, witryna jest zamknięta:

* strony witryny i pseudo-cron odpowiadają `503` statyczną stroną `public/error.html`, a API (`/api/`) odpowiada `503` w JSON z kodem `maintenance`;
* Harmonogram zadań milczy, żadne zadanie się nie uruchamia;
* `setup.php` też odpowiada `503`;
* otwarty jest tylko panel — w **trybie lekkim**.

**Tryb lekki** to krótka strona w kafelku panelu. Nie ładuje motywu, modułów ani bloków i czyta z bazy tylko tabelę administratorów, dlatego działa także na starym schemacie bazy.

1. **Logowanie.** Jeśli sesja panelu wygasła, tryb lekki pokazuje własny formularz logowania. Wpisuje się w nim login i hasło **administratora z pełnym dostępem**. Nieudane próby są liczone razem ze zwykłym formularzem panelu. Po pięciu nieudanych próbach z jednym loginem albo dziesięciu z jednego adresu w ciągu 15 minut logowanie jest zablokowane do końca tych 15 minut.
2. **Kroki bazy danych.** Strona podaje wersję kodu i ostatni znacznik oraz pokazuje listę. Na liście najpierw jest kopia zapasowa bazy, potem każda wersja ze swoim krokiem (`SQL`, `PHP`) albo z oznaczeniem „Brak kroku, tylko znacznik wersji”.
3. **Zastosuj kroki bazy.** Najpierw powstaje kopia zapasowa tabel witryny tym samym zrzutem porcjami co przy instalacji z panelu (sekcja 5, krok 4). Do kopii zapasowej trafiają tylko tabele z prefiksem witryny, dowolnego silnika. Tabele innych programów w tej samej bazie pozostają nietknięte. Kopia zapasowa trafia do `storage/backup/steps/<wersja kodu>/`. Po udanych krokach folder dostaje do nazwy datę i godzinę (`8.0.1-20261017-184500`), aby następna ścieżka ręczna utworzyła własną kopię zapasową. Jeśli kopia zapasowa nie zmieściła się w czasie jednego żądania, strona pisze, na której tabeli się zatrzymała. Kliknij przycisk jeszcze raz, a kopia zapasowa będzie kontynuowana od tego samego miejsca. Jeśli kopia zapasowa się nie udała, żaden krok nie jest wykonywany. Następnie kroki są wykonywane w kolejności wersji, a każda wersja jest oznaczana w `config/update.php` (grupa `steps`), nawet ta, która nie ma pliku kroku. Po ostatnim znaczniku usuwane są pamięć podręczna ustawień `config/local.php` oraz pamięć podręczna stron i zasobów, a opcache jest resetowany, jak w kroku 7 instalacji. Jest to potrzebne, aby wgrane pliki nie natrafiły na nic ze starego kodu. Potem witryna sama się otwiera, a panel wita komunikatem „Kroki bazy danych zostały zastosowane, strona jest znowu otwarta.”

Jeśli krok się nie wykonał, strona podaje jego wersję i przyczynę, a witryna pozostaje zamknięta. Wersje wykonane przed nim pozostają oznaczone, dlatego ponowne kliknięcie będzie kontynuować od kroku, który się nie powiódł. Kopia zapasowa nie jest przy tym tworzona od nowa — ta utworzona przed pierwszym krokiem pozostaje punktem powrotu. Aby przywrócić bazę do stanu sprzed kroków, zaimportuj jej części `000001.sql.gz`, `000002.sql.gz`… w kolejności numerów. Na hostingu phpMyAdmin przyjmuje `.sql.gz`, a na serwerze bez rozszerzenia `zlib` części nazywają się `000001.sql`. Każda tabela w kopii zapasowej zaczyna się od `DROP TABLE` i `CREATE TABLE`, a spisem zawartości jest plik `dump.json`.

> [!WARNING]
> Znaczniki kroków są w `config/update.php`. Plik nie należy do dostarczanych plików i nie może być nadpisywany przy wgrywaniu: bez niego witryna nie wie, które kroki zostały już wykonane.
