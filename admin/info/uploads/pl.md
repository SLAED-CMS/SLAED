# Menedżer plików

Dział **„Menedżer plików”** to jednolita warstwa plików witryny. Tutaj zarządza się plikami modułów, odczytuje się i edytuje pliki systemowe i pliki motywów oraz ustala się reguły przesyłania i szablony, którymi załączniki są wyświetlane w materiałach.

Praca jest rozłożona na pięć kart tematycznych (szósta — „Pomoc” — otwiera ten tekst). Działania na plikach są wykonywane od razu, a ustawienia kart „Szablony” i „Konfiguracja” zapisuje przycisk „Zapisz” na dole danej karty.

Dział jest dostępny tylko dla administratora z pełnym dostępem.

---

## 1. Strona główna — katalog plików

Pełnoprawny menedżer plików nad drzewem przesłanych plików. Po lewej jest drzewo katalogów, pośrodku lista, po prawej — właściwości wybranego obiektu. Kolumna właściwości jest domyślnie zwinięta, a lista zajmuje jej miejsce. Otwiera ją i zamyka przycisk „Właściwości” na pasku narzędzi, a przeglądarka zapamiętuje wybór. Tak samo zbudowane jest okno plików edytora.

Karta otwiera się w **katalogu domyślnym** z karty „Konfiguracja”; katalog główny przesłanych plików to pierwszy wiersz drzewa i pierwsze ogniwo okruszków. Lista **„Katalog”** w nagłówku przenosi przeglądarkę plików do wybranego modułu. Dalej można przechodzić po drzewie, po okruszkach na pasku albo przyciskami „Wstecz”, „Poziom wyżej”, „Odśwież”.

W folderze modułu z ustawionym limitem miejsca nad kolumnami jest pasek: jaka część ustawienia **Limit miejsca katalogu** jest zajęta w tym folderze. To ta sama suma, według której sprawdzane jest przesyłanie, dlatego zagnieżdżone foldery, na przykład `thumb`, się do niej nie wliczają.

### Pasek narzędzi

```text
← ↑ ⟳ │ nowy katalog · wyślij plik │ okruszki … filtr · lista ▤ ▦ · właściwości ◨ · i
```

Filtr zawęża **bieżący** katalog według nazwy i szuka na wszystkich jego stronach. Wyszukiwania w całym magazynie plików nie ma. Przełącznik po prawej zmienia widok: wiersze albo kafelki. Przycisk **„Właściwości”** w prawym rogu otwiera i zwija kolumnę właściwości.

Przycisk **„Nowy katalog”** tworzy folder w otwartym katalogu. Przycisku „Nowy plik” na tej karcie nie ma, plik trafia tutaj tylko przez przesłanie.

Kolumna właściwości pokazuje nazwę, typ, rozmiar, rozdzielczość obrazu, datę, adres, pełną ścieżkę na serwerze i prawa dostępu. Wiersz **„Dostępne”** pod listą wymienia działania karty. Dostępne są wyróżnione kolorem, pozostałe są szare.

### Co można zrobić z obiektem

Działania mieszczą się w wachlarzu pod obiektem — to okrągły przycisk „⋯” w wierszu albo na kafelku:

* „Podgląd” otwiera obraz w galerii ze strzałkami;
* „Pobierz” udostępnia plik do pobrania;
* „Zmień nazwę”, „Kopiuj” i „Przenieś” otwierają wiersz z polem, a działanie uruchamia przycisk „Wykonaj operację”;
* „Spakuj do ZIP” tworzy obok archiwum z nazwą pliku i dopiskiem `.zip`;
* „Usuń” prosi o potwierdzenie.

Przy zmianie nazwy w polu jest nazwa obiektu. Przy kopiowaniu i przenoszeniu w polu jest ścieżka obiektu od katalogu głównego karty, w niej zmienia się nazwę lub katalog. Wachlarz katalogu ma tylko „Zmień nazwę”, „Przenieś” i „Usuń”. Kopiować, pakować i pobierać można tylko pliki. Usunąć można tylko pusty katalog.

Zaznacz kilka plików polami wyboru — na dole pojawi się pasek z liczbą zaznaczonych i działaniami:

* „Spakuj do ZIP” pakuje każdy plik do osobnego archiwum;
* „Spakuj do jednego archiwum” pyta o nazwę archiwum, domyślnie `archive.zip`, i zapisuje je w otwartym katalogu;
* „Przenieś” pyta o katalog docelowy, puste pole oznacza katalog główny karty;
* „Usuń” pyta „Usunąć zaznaczone obiekty?”;
* „Usuń zaznaczenia” usuwa wszystkie zaznaczenia.

Katalogu nie można zaznaczyć. Zaznaczenia są wspólne dla wierszy i kafelków i znikają przy zmianie katalogu. Na końcu komunikatu o działaniu na zaznaczonych obiektach jest licznik z ukośnikiem. Pierwsza liczba pokazuje przetworzone obiekty, druga wszystkie zaznaczone. Działanie „Spakuj do jednego archiwum” ma zawsze licznik `1/1`, bo archiwum jest jedno. Jeśli część obiektów nie przeszła, komunikat podaje przyczynę pierwszej odmowy.

Nowa nazwa pliku, katalogu lub archiwum to prosta nazwa do 100 znaków: bez `/ \ : * ? " < > |`, bez kropki ani spacji na końcu. Inna nazwa dostaje odmowę, która zaczyna się od słów „Niedozwolona nazwa” i powtarza te reguły. Ścieżka wychodząca poza obszar dostaje odmowę „Dostęp zabroniony”.

Plik w katalogach przesłanych plików nie wychodzi poza regułę swojego folderu. Nowa nazwa przy zmianie nazwy, kopiowaniu i przenoszeniu zachowuje rozszerzenie pliku albo bierze rozszerzenie z listy **Dopuszczalne formaty plików** tego folderu, do którego plik trafia. Plik `photo.png` można nazwać `logo.png` albo `logo.webp`, a nazwa `logo.php` dostaje odmowę „Nieprawidłowy format pliku!”, a plik zostaje pod dawną nazwą. W folderze bez własnej reguły przesyłania rozszerzenia zmieniać nie można. Ta reguła nie dotyczy katalogów i nie działa na karcie „System”.

Pozostałe odmowy działań na plikach:

| Komunikat | Przyczyna |
|---|---|
| „Obiekt o tej nazwie już istnieje w tym katalogu.” | Nazwa jest zajęta, istniejący obiekt nie zostaje nadpisany |
| „Usuwany jest tylko pusty katalog: ten wciąż zawiera obiekty.” | W katalogu zostały pliki lub foldery |
| „Cel znajduje się wewnątrz samego obiektu.” | Katalog jest przenoszony do samego siebie |
| „Wystąpił błąd podczas zapisu pliku!” | Serwer nie wykonał działania, na przykład brak prawa zapisu, obiekt już zniknął albo PHP nie ma rozszerzenia `zip` dla archiwum |
| „Niezgodność tokena bezpieczeństwa!” | Token bezpieczeństwa formularza się nie zgadza. Odśwież stronę i powtórz działanie |

> [!IMPORTANT]
> Zmiana nazwy i przeniesienie **nie aktualizują linków w opublikowanych materiałach**. Stary adres przestanie się otwierać, a tekst, w którym jest podany, pozostanie bez zmian. Interfejs nie zabrania tych działań — ostrzega o skutku.

### Ile obiektów jest widocznych

Katalog otwiera się stronami. Na stronie jest tyle wierszy, ile na każdej liście panelu. Tę liczbę ustala ogólne ustawienie witryny „Wierszy na stronie panelu domyślnie, dopóki na liście nie wybrano własnej liczby”. Zastępuje ją Twój wybór liczby wierszy w stronicowaniu dowolnej listy. Pod listą jest przełącznik stron z wierszem „1 z 50 · Pokazano 1–50 · Razem 2457”. Katalog, który mieści się na jednej stronie, jest wyświetlany bez niego.

Filtr według nazwy, filtr „Nieużywane” i sortowanie czytają cały katalog, a nie otwartą stronę. Kliknięcie nagłówka „Nazwa”, „Typ”, „Rozmiar” albo „Data” sortuje cały katalog, a ponowne kliknięcie odwraca kolejność. Rozmiar i datę sortuje się najpierw od największej wartości do najmniejszej. Foldery są zawsze pierwsze. Kafelki pokazują te same obiekty w tej samej kolejności. Wiersz „Razem” na dole liczy wszystkie znalezione obiekty i ich łączny rozmiar.

Obok wiersza „Razem” jest chip **„Nieużywane”** z liczbą takich plików w otwartym katalogu. Kliknięcie zostawia na liście tylko je, a ponowne kliknięcie przywraca całą listę. Za nieużywany uznaje się plik, do którego nie odwołuje się żaden tekst, komentarz, zasób ani awatar. Plik przesłany w ciągu ostatniej doby nie jest liczony, bo jego tekst może jeszcze nie być zapisany. Chip jest w katalogach typów treści, forum, prywatnych wiadomości, ankiet, profilu i awatarów. W pozostałych katalogach odwołania nie są zbierane i chipa tam nie ma.

Pusty katalog pokazuje „Katalog jest jeszcze pusty”. Jeśli żaden obiekt nie pasuje do filtra, ekran pisze „W tym katalogu nie ma plików pasujących do filtra.” i proponuje powrót do pełnej listy. Jeśli serwer nie odpowiedział, zamiast listy jest „Lista nie dotarła” z przyciskiem „Spróbuj ponownie”.

Po operacji na obiekcie ekran wraca na tę samą stronę z tym samym filtrem i kolejnością. Pole wyboru w nagłówku tabeli zaznacza obiekty otwartej strony.

Lista przewija się razem ze stroną, a drzewo, właściwości, nagłówki kolumn i pasek zaznaczeń zostają w oknie. Na telefonie tabela przewija się w bok wewnątrz kolumny, a nagłówki przewijają się tam razem z listą.

Każdy wiersz listy zajmuje jedną linię: długa nazwa jest obcinana wielokropkiem, pozostałe kolumny mają szerokość swojej zawartości. Data zmiany jest podana z dokładnością do minuty; dokładny czas z sekundami jest w podpowiedzi nad datą i we właściwościach obiektu. Ustawienia, które liczą pliki, nie dotyczą tego ekranu — należą do okna edytora.

W dużym katalogu potrzebny plik szybciej znajdziesz filtrem.

### Przesyłanie plików

Przesłać pliki można na dwa sposoby: wybrać je na swoim komputerze (także przeciągnąć je do przeglądarki) albo podać bezpośredni link — system sam pobierze plik.

1. Otwórz katalog modułu lub typu treści i kliknij na pasku narzędzi przycisk „Wyślij plik”.
2. Kliknij pole „Przeciągnij pliki tutaj lub kliknij” i wybierz pliki. Adres pliku w internecie wpisz w pole „Pobierz plik z linku”.
3. Kliknij „Wykonaj operację”. Gdy kolejka się skończy, lista odświeży się sama.

* **Pliki i link razem** — można jednocześnie wybrać pliki i wpisać adres w pole „Pobierz plik z linku”. Kolejka wyśle najpierw pliki, potem link, każdy obiekt w osobnym wierszu.
* **Reguły dla linku** — dozwolone są tylko schematy `http` i `https` i tylko publicznie routowalne adresy. Adresy lokalne, prywatne i zarezerwowane są odrzucane, także po przekierowaniu. Adres z loginem i hasłem, z niestandardowym portem albo z częścią po `#` też jest odrzucany. Dozwolone są najwyżej trzy przekierowania. Na połączenie przypada 5 sekund, na całe pobieranie 30. Objętość ogranicza ustawienie rozmiaru pliku.
* **Adresy IPv6** — reguły dla nich i analiza odrzucenia linku są opisane na końcu strony, w sekcji dla administratora serwera.

Pliki trafiają na serwer w kolejce, po jednym, z paskiem postępu. Odmowa dla jednego pliku nie zatrzymuje pozostałych i podaje przyczynę słowami serwera. Przycisk „Anuluj wysyłanie” w nagłówku kolejki przerywa bieżący transfer i usuwa z kolejki pozostałe pliki.

Plik pobrany z linku jest sprawdzany dokładnie tak samo jak plik wybrany na komputerze. Witryna pobiera go z agentem `SLAED/<wersja> (Upload)`. Rozszerzenie jest brane z adresu, na którym zakończył się łańcuch przekierowań. Zawartość jest parsowana według reguł sekcji 7. Dopiero po powodzeniu plik dostaje nazwę i pojawia się w katalogu plików. Każda odmowa usuwa częściowo pobrany plik i nic nie zostaje w katalogu.

Przyjęty plik jest zapisywany pod nową nazwą, nazwa z Twojego komputera nie zostaje. Nowa nazwa składa się z nazwy modułu lub typu treści, łącznika i dziesięciu losowych znaków. Rozszerzenie się nie zmienia.

Co odpowiada serwer, gdy odmawia przesłania:

| Komunikat | Przyczyna |
|---|---|
| „Ładowany plik jest zbyt duży!” | Plik waży więcej niż „Rozmiar jednego pliku” albo limit przesyłania w ustawieniach PHP |
| „Wystąpił błąd podczas ładowania pliku źródłowego!” | Plik nie dotarł do serwera albo link został odrzucony lub nie odpowiedział |
| „Wystąpił błąd podczas zapisu pliku!” | Katalog jest zamknięty dla zapisu albo nie ma własnej reguły przesyłania |
| „Plik o tej nazwie już istnieje na serwerze!” | Nie udało się dobrać wolnej nazwy. Powtórz przesyłanie |

Komunikaty o formacie, o możliwościach serwera i o rozmiarze obrazu są omówione w sekcji 7.

### Która reguła obowiązuje

Reguły ustala wpis karty „Konfiguracja”, do którego należy otwarty katalog. Dla modułu jest to pierwszy folder ścieżki: w `uploads/all` obowiązuje wpis „Wszystkie”, w `uploads/forum` — wpis „Forum”. Dla typu treści jest to folder wewnątrz `uploads/node`: w `uploads/node/files` obowiązuje wpis typu „Pliki”. Dlatego ten sam plik może zostać przyjęty w jednym katalogu i odrzucony w innym. Same `uploads` i `uploads/node` nie mają wpisu i nie można do nich przesyłać plików.

Spośród ustawień reguły działają tutaj lista dopuszczalnych formatów, limit rozmiaru pliku i granice, do których zmniejszany jest obraz. Ustawienie „Plików na jedno przesłanie” nie ogranicza katalogu plików: kolejka wysyła pliki po jednym, dlatego wybrać można dowolnie wiele. **Limit miejsca katalogu nie jest stosowany:** ogranicza to, co zgromadzili odwiedzający, a administracji nie ogranicza.

Panel przesyłania podaje formaty i limit rozmiaru właśnie tego katalogu. Jeśli katalog nie ma własnego wpisu w ustawieniach, panel przesyłania w ogóle się nie pojawia — nie ma dokąd przyjmować plików.

---

## 2. System

Ta sama powłoka, ale katalogiem głównym jest folder witryny, a nie przesłane pliki. Na pasku narzędzi są tu „Nowy plik” i „Nowy katalog”, przesyłania nie ma. Nowy plik jest tworzony pusty. Wachlarz pliku tekstowego ma działanie „Edytuj”.

### Szybki dostęp

Nad drzewem są bezpośrednie linki do trzech plików, po które przychodzi się tu najczęściej: `public/robots.txt`, `public/.htaccess` i `config/header.php`. Link otwiera plik w edytorze. Pliku, którego nie ma na dysku, w tym wierszu nie ma: tworzy się go przyciskiem „Nowy plik” w odpowiednim folderze.

### Odczyt i edycja

Plik tekstowy otwiera się w edytorze kodu w miejscu listy; drzewo zostaje po lewej. Otwierają się pliki o rozmiarze **do 2 MB** ze znanym typem. Są to `php`, `html`, `htm`, `tpl`, `css`, `js`, `json`, `sql`, `xml`, `xsl`, `txt`, `md`, `ini`, `log`, a także `.htaccess`. Wszystko inne można pobrać, ale nie edytować.

Pliku z zawartością binarną edytor nie otwiera i odpowiada „Tego pliku nie można otworzyć w edytorze źródeł.” Tekst dłuższy niż 2 MB nie zostaje zapisany. Edytor odpowiada „Tekst jest dłuższy, niż to pole może pomieścić — najwyżej 2 MB.”, a wpisany tekst zostaje w oknie. Przy wyjściu z edytora z niezapisaną zmianą pojawia się pytanie „Zmiana nie została zapisana. Wyjść z edytora i ją stracić?”

> [!IMPORTANT]
> Przy otwarciu plik dostaje **wersję** — odcisk swojej zawartości. Jej pierwsze sześć znaków jest na dole edytora. Przy zapisie wersja wraca na serwer i jest porównywana pod blokadą. Jeśli w tym czasie plik zmienił ktoś inny, zapis zostaje odrzucony z komunikatem „Plik zmienił się po otwarciu, dlatego nic nie zapisano. Ponowny zapis nadpisze zmianę innego autora.” Twój tekst zostaje w edytorze. Aby nie stracić cudzej zmiany, otwórz plik ponownie i wprowadź w nim swoje zmiany.

Edycja plików z pominięciem interfejsu — przez FTP albo edytorem na dysku — w czasie pracy z nim nie jest obsługiwana: zewnętrzny program nie zakłada blokady.

Pliki bloków (dział „Bloki i banery”) i XSL mapy strony (dział „Mapa strony”) edytuje się na ich własnych ekranach. Zapisywane są tak samo, z wersją i pod tą samą blokadą.

### Nagłówek witryny: `config/header.php`

Plik jest dołączany w sekcji `<head>` każdej strony witryny, panelu nie dotyczy. Otwiera się w całości, razem z pierwszym wierszem `<?php` i zabezpieczeniem `if (!defined('FUNC_FILE')) die('Illegal file access');`: trzeba je zostawić. Zwykle dodaje się tu liczniki analityki i dodatkowe znaczniki META, na przykład:

```php
echo '<meta name="yandex-verification" content="0123456789">';
```

> [!WARNING]
> Plik jest wykonywany na każdej stronie witryny. Błąd składni w nim spowoduje błąd `HTTP 500` na całej witrynie, dlatego edytują go tylko osoby znające PHP. Zapis prosi o potwierdzenie.

### Reguły dla robotów: `public/robots.txt`

Tu są przechowywane instrukcje dla robotów wyszukiwarek. Można blokować indeksowanie sekcji serwisowych (`Disallow`), zezwalać na strony (`Allow`) i sterować parametrem `Crawl-delay`. Przycisk **„Standard”** na dole okna wstawia do edytora standardowe reguły; plik zmienia się dopiero po zapisie. Wiersz `Sitemap:` z pełnym adresem mapy strony zapisuje zadanie Harmonogramu zadań „Sitemap” po każdym zbudowaniu mapy. Zastępuje ono wiersz, który podaje `sitemap.xml`, albo go dodaje. Pozostałe wiersze zostawia w takiej postaci, w jakiej je edytowano.

### Reguły serwera: `public/.htaccess`

Główny plik konfiguracyjny serwera Apache i OpenLiteSpeed w katalogu głównym dokumentów witryny. Tu konfiguruje się kompresję, pamięć podręczną przeglądarki i bezpieczeństwo; do tego serwer musi czytać `.htaccess`, a moduł `mod_rewrite` musi być włączony. Reguły, która przekazuje do `index.php` każdy adres niebędący plikiem ani folderem, nie wolno usuwać: dzięki niej działają czytelne adresy stron (`/files/moduli`, `/forum/modul-poiska`).

Przykłady reguł dla Apache i Nginx są na końcu strony, w sekcji dla administratora serwera.

### Co jest zamknięte

Ukrycie ścieżki na liście to nie to samo, co jej zamknięcie. Te ścieżki **odmawiają przy każdej operacji**, także przy bezpośrednim żądaniu po nazwie:

| Ścieżka | Stan |
|---|---|
| `.git/` | zamknięta w całości |
| `.env`, `.env.*` | zamknięta w całości |
| `storage/sessions/` | zamknięta w całości |
| `*.part`, `*.lock` | zamknięte wszędzie, także w przesłanych plikach |
| `storage/logs/*.log` | można je czytać, pobierać i usuwać, ale nie edytować |

### Pliki krytyczne

`.htaccess` projektu, `.htaccess` i wszystkie pliki PHP bezpośrednio w katalogu głównym dokumentów oraz wszystko wewnątrz `config/` i `core/` są w pełni dostępne, zakazu nie ma. Katalog główny dokumentów to `public/`, na hostingu może się nazywać inaczej. Pliki PHP w nim to punkty wejścia, w tym panel o zmienionej nazwie. We właściwościach takiego pliku jest ostrzeżenie „Plik uczestniczy w pracy witryny: błąd w nim zatrzymuje witrynę.” Zapis zmiany i usunięcie z wachlarza proszą o potwierdzenie i ostrzegają, że witryna może się zatrzymać. Zmiana nazwy i przeniesienie nie zadają osobnego pytania, dlatego sprawdź nazwę przed kliknięciem „Wykonaj operację”. Każda operacja trafia do dziennika.

### Pobieranie

Plik systemowy jest pobierany osobną trasą, a nie bezpośrednim linkiem: przez link `index.php` zostałby **wykonany**, a nie wysłany. Plik zawsze przychodzi jako załącznik z nieprzezroczystym typem — HTML, SVG i JS nie da się otworzyć w przeglądarce z obszaru administracyjnego.

### Dziennik

Każde działanie, które coś zmienia, idzie żądaniem POST z tokenem i zapisuje wpis w `storage/logs/file.log`: kto, co, na jakiej ścieżce i z jakim wynikiem. Zawartość plików nie trafia do dziennika.

---

## 3. Motyw

Ta sama powłoka nad folderem jednego motywu, `public/templates/<motyw>`. Który motyw otworzyć, wybiera się na liście **„Motyw”** w nagłówku; bez wyboru otwiera się motyw witryny. Motyw witryny ustawia się w dziale „Konfiguracja”, na karcie „Podstawowe”, w polu „Motyw”. Części motywu edytuje „Kreator strony”, a tutaj edytuje się tylko jego pliki.

Karta pozwala tylko oglądać, pobierać i edytować: pliku motywu nie można utworzyć, zmienić jego nazwy, skopiować, przenieść, spakować ani usunąć, a bezpośrednie żądanie z pominięciem interfejsu dostanie odmowę. Edycja przebiega tak samo jak w plikach systemowych: edytor kodu, wersja pliku i odmowa przy cudzej zmianie.

### Z czego składa się motyw

* **layouts/** — wspólne układy stron.
* **pages/** — powłoki całych stron, na przykład strony głównej i strony modułu.
* **partials/** — duże części, na przykład znaczniki HTML modułów, nagłówek, menu i stopka.
* **fragments/** — drobne elementy: przyciski, pola, ikony.
* **assets/** — style (`assets/css/`), skrypty (`assets/js/`), biblioteki (`assets/vendor/`).
* **theme.json** — manifest motywu: wersja kontraktu, który motyw spełnia, i wersja samego motywu.
* **sections/** — sekcje działu „Kreator strony”: opis `<typ>.json` i szablon `<typ>.html`.
* **places.json** — części motywu wokół treści, menu i strefy bloków.
* **presets.json** — gotowe strony kreatora.

### Kiedy motyw zostaje przyjęty

Motyw można ustawić dla witryny albo wybrać w profilu tylko wtedy, gdy system go przyjął. W tym celu w folderze motywu muszą być:

* manifest `theme.json` z dwoma niepustymi ciągami: `api` — wersja kontraktu, który motyw spełnia, i `version` — wersja samego motywu;
* style `assets/css/base.css` i `assets/css/theme.css`;
* ikony: `assets/vendor/bootstrap-icons/css/bootstrap-icons.min.css` i `assets/vendor/bootstrap-icons/css/fonts/bootstrap-icons.woff2`;
* systemowe awatary `user.svg`, `guest.svg` i `deleted.svg` w `images/avatars/system/` oraz katalog `images/avatars/presets/`;
* pliki, które deklaruje każdy zainstalowany edytor: jego wygląd `assets/editors/<edytor>/skin.css` i jego szablony w `partials/`.

```json
{
    "api": "8.0",
    "version": "1.0.0"
}
```

Wartość `api` musi należeć do listy wersji kontraktu, które przyjmuje zainstalowane wydanie systemu; obecnie jest to `8.0`. Nazwa motywu to nazwa jego folderu, w manifeście jej nie ma.

Jeśli czegoś brakuje, nad plikami wybranego motywu jest żółte ostrzeżenie. Przyczyny są podane w kolejności, w jakiej się je usuwa: manifest, jego pola, wersja kontraktu, potem każdy brakujący plik lub katalog po nazwie. Brakujący plik tworzy się na karcie „System”, w folderze `public/templates/<motyw>`: karta „Motyw” nie tworzy plików.

* Motyw z ostrzeżeniem nie trafia na listy wyboru motywu w dziale „Konfiguracja”, w profilu i na wizytówce użytkownika.
* Użytkownik, który wybrał taki motyw wcześniej, widzi motyw witryny.
* Motyw witryny, którego system przestał przyjmować, jest nadal wyświetlany, a do dziennika witryny trafia wiersz `Active theme incomplete` z tymi samymi przyczynami w polu `faults`.

### Jak zbudowany jest szablon

| Zapis | Co robi |
|---|---|
| `{{ var }}` | wyświetla wartość, kodując ją |
| `{{{ var }}}` | wyświetla wartość bez kodowania, tylko dla gotowych znaczników systemu |
| `{{ _CONST }}` | wyświetla stałą językową |
| `{{ root }}` | katalog główny witryny; od niego zaczyna się każdy adres w szablonie |
| `{% if flag %}`, `{% elseif flag %}`, `{% else %}`, `{% endif %}` | warunek według obecności wartości; są `and`, `or` i `not`, porównań nie ma |
| `{% for item in items %}`, `{% endfor %}` | pętla |
| `{% include 'fragments/foo.html' %}` | wstawienie innego szablonu |
| `{# notatka #}` | notatka, nie trafia na stronę |

Szablon jest kompilowany do PHP i przechowywany w `storage/cache/templates/<motyw>/`. Po zapisaniu pliku sam buduje się od nowa, pamięci podręcznej nie trzeba czyścić.

> [!CAUTION]
> Silnik nie odcina otwierającego znacznika PHP w pliku motywu: taki kod wykona się przy wyświetlaniu strony. Błąd w szablonie zatrzyma te strony, które go wyświetlają.

Po edycji stylu lub skryptu motywu usuń `config/local.php` albo zapisz dowolne ustawienia w panelu. Odwiedzający otrzymują kopię pliku bez komentarzy, a system aktualizuje ją tylko w tym momencie.

### Motywy przy aktualizacji

Motywy `admin` i `aurora` należą do pakietu: aktualizacja z panelu (dział „Aktualizacje”) zastępuje ich pliki w całości. Dlatego dla tych dwóch motywów na karcie jest żółte ostrzeżenie.

* Zmiany w `admin` i `aurora` przy aktualizacji przepadają, dawne pliki zostają w kopii zapasowej instalacji, dopóki jest ona przechowywana. Zmienione pliki tych motywów nie zatrzymują instalacji.
* Motywów zewnętrznych — każdego innego folderu w `public/templates/` — aktualizacja nie dotyka. Jeśli nowy rdzeń oczekuje fragmentu, którego w motywie zewnętrznym nie ma, dodaje go autor motywu.
* Własny wygląd, który ma przetrwać aktualizacje, twórz jako osobny motyw, a nie przez edycję `aurora`.

---

## 4. Szablony

Dla każdego formatu załącznika ustala się własny wygląd HTML — nim edytor wyświetla wstawiony plik.

Każdy format to zwinięty blok: w nagłówku jest jego nazwa, grupa i rozmiar szablonu w wierszach i znakach. Kliknięcie nagłówka lub ikony „+” po jego prawej stronie rozwija edytor szablonu, a przeglądarka zapamiętuje wybór.

Listę bloków na tej karcie tworzy ustawienie **„Formaty załączników z szablonem wyświetlania”** karty „Konfiguracja”. Ostatni blok, **„Pełny rozmiar (size=full)”**, jest zawsze: wyświetla obraz wstawiony w pełnym rozmiarze, a nie jako miniaturę. Jest jeden dla wszystkich formatów obrazów, a miniatura dla takiego załącznika nie jest tworzona. Jeśli blok jest pusty, obraz jest wyświetlany szablonem swojego formatu.

Nad blokami ekran wymienia zmienne z objaśnieniami. W edytorze szablonu zmienną wstawia się z listy, znaczniki są sprawdzane, a „Podgląd” pokazuje szablon na próbce z motywu.

**Zmienne szablonu:**

* `[src]` — bezpośredni link do pliku;
* `[tsrc]` — link do miniatury; dopóki miniatura nie jest utworzona, wstawiany jest sam plik;
* `[width]`, `[height]` — dla obrazu jego własne wymiary odczytane z pliku. Dla pozostałych formatów są to wymiary ze znacznika wstawienia, a jeśli ich nie podał — wartości domyślne z ustawień ogólnych.
* `[twidth]` — szerokość miniatury z ustawień modułu, a przy pustym ustawieniu — domyślna szerokość załącznika;
* `[theight]` — wysokość miniatury obliczona z jej szerokości i proporcji obrazu. Dla pozostałych formatów jest to domyślna wysokość załącznika;
* `[align]` — wyrównanie (left, right, center);
* `[title]` — opis lub tytuł pliku;
* `[rel]` — atrybut grupowania obrazów dla galerii; bez własnej wartości wstawiane jest `alternate`;
* `[quot]` — podwójny cudzysłów w postaci encji HTML, aby można go było wstawić wewnątrz atrybutu.

> [!IMPORTANT]
> Zapis przebudowuje plik szablonów w całości według listy formatów. Dlatego usunięcie rozszerzenia z listy usuwa też jego szablon, a zmiana nazwy rozszerzenia zostawia nowy blok pusty i traci stary.

---

## 5. Konfiguracja

Jedna karta złożona z bloków w ramkach: dwa wspólne — „Katalog plików” i „Wyświetlanie załączników” — oraz po jednym bloku na każdy moduł. Przycisk zapisu jest jeden dla wszystkiego.

Blok modułu jest zwinięty. W jego nagłówku są nazwa modułu, katalog i podsumowanie reguły: liczba formatów, limit jednego pliku, limit miejsca i oznaczenia włączonego przesyłania. Kliknięcie nagłówka lub znaku „+” po jego prawej stronie rozwija blok, a przeglądarka zapamiętuje wybór.

Formaty zaznacza się polami wyboru zebranymi w grupy obrazów, audio, wideo, dokumentów i archiwów. Jeśli nie zaznaczono żadnego, zapisywany jest zestaw domyślny. Dla ustawienia „Formaty załączników z szablonem wyświetlania” są to `gif`, `jpg`, `jpeg`, `png`, dla modułu — `gif`, `jpeg`, `jpg`, `png`, `rar`, `zip`.

Zapis odpowiada „Zmiany zostały pomyślnie zapisane.” Odpowiedź „Wystąpił błąd podczas zapisu pliku!” oznacza, że serwer nie zdołał zapisać ustawień. Odpowiedź „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” oznacza, że poprzedni zapis został przerwany. Jeśli w czasie, gdy formularz był otwarty, lista bloków modułów się zmieniła, formularz nie zostaje zapisany. Jeśli w tym czasie typ treści zapisał ktoś inny, ekran podaje nazwę tego typu. W obu przypadkach odśwież stronę i powtórz zmianę.

### Katalog plików

* **Katalog otwierany domyślnie** — od niego zaczyna się katalog plików.

### Wyświetlanie załączników

* **Formaty załączników z szablonem wyświetlania** — dla jakich formatów karta „Szablony” pokazuje edytor.
* **Domyślna szerokość załącznika** — wstawiana w `[width]`, jeśli ani plik, ani znacznik wstawienia nie podały własnej szerokości. Służy też jako zapasowa szerokość miniatury, gdy moduł nie ma ustawionej własnej.
* **Domyślna wysokość załącznika** — wstawiana w `[height]` na tych samych warunkach. Z szablonów z pakietu używają jej wideo i PDF; obrazy są rysowane według szerokości miniatury.

### Ustawienia modułu

* **Przesyłanie przez użytkowników** i **Przesyłanie przez gości** — prawo przesyłania z edytora.
* **Dopuszczalne formaty plików** — co wolno przesyłać do katalogu modułu.
* **Rozmiar jednego pliku** — limit dla jednego pliku, w megabajtach. Wartość ułamkową pisze się z kropką: `0.5`. Z limitem porównywany jest przesłany plik, przed zmniejszeniem obrazu.
* **Maksymalna dopuszczalna szerokość i wysokość obrazu** — granice, w które obraz jest wpisywany przy przesyłaniu: większy obraz nie jest odrzucany, tylko zmniejszany do nich. Co się wtedy dzieje z plikiem, opisano niżej, w części „Obraz większy niż granice”.
* **Plików na jedno przesłanie** — ile plików okno edytora przyjmuje naraz. Katalog plików panelu wysyła pliki po jednym i to ustawienie go nie ogranicza.
* **Limit miejsca katalogu** — limit łącznego rozmiaru plików w katalogu modułu, w megabajtach.
* **Szerokość miniatury** — szerokość tworzonej miniatury.
* **Plików w oknie edytora: moderator, użytkownik, gość** — ile ostatnich plików pokazuje **okno edytora** każdej z trzech ról. Wartość `0` znosi ograniczenie.

### Obraz większy niż granice

Obraz szerszy lub wyższy niż granice reguły jest przy przesyłaniu zmniejszany do nich i zapisywany już zmniejszony. Reguła jest jedna dla każdego katalogu: dla katalogu plików, okna edytora i przesyłania z linku. Tak samo przetwarzany jest awatar: jego granice to szerokość i wysokość z ustawień działu „Użytkownicy”.

* **Proporcje są zachowane, przycinania nie ma.** Obraz jest wpisywany w obie granice: zdjęcie 6000 × 3000 przy granicach 4096 × 4096 jest zapisywane jako 4096 × 2048.
* **Format pozostaje ten sam.** Rozszerzenie i typ pliku się nie zmieniają. JPEG i WebP są zapisywane z jakością 85, AVIF — z jakością 60, PNG — bezstratnie, GIF — z paletą 256 kolorów.
* **Zdjęcie jest zapisywane takie, jakim pokazuje je przeglądarka.** Obrót, który aparat zapisał w metadanych, jest stosowany do samych pikseli, a z granicami porównywany jest już obrócony rozmiar. Pionowe zdjęcie z telefonu 4000 × 3000 przy granicach 4096 × 3200 jest zapisywane jako 2400 × 3200.
* **Metadane nie są przenoszone do zmniejszonego pliku.** Razem z nimi z pliku znikają współrzędne miejsca wykonania zdjęcia i model aparatu. Wyjątek jest jeden — profil kolorów JPEG: jest przenoszony, dlatego zdjęcie z telefonu o szerokiej gamie kolorów nie blaknie. Profil ważący ponad 64 KB i profil inny niż RGB zostają w oryginale.
* **Obraz w granicach się nie zmienia.** Jest zapisywany bajt w bajt, razem ze swoimi metadanymi.
* **Waga jest porównywana przed zmniejszeniem.** „Rozmiar jednego pliku” to limit przesyłania: zdjęcie o wadze 5 MB przy limicie 1 MB jest odrzucane, nawet jeśli po zmniejszeniu stałoby się lekkie. Limit miejsca katalogu liczy już zmniejszony plik.
* **Zmniejszony plik może ważyć więcej niż przesłany.** Tak bywa z mocno skompresowanym JPEG i z PNG o niewielu kolorach. Taki plik zostaje zapisany, nawet jeśli waży więcej niż „Rozmiar jednego pliku”.

Trzy przypadki są odrzucane komunikatem „Rozmiar przesłanej grafiki przekracza dopuszczalny!”:

* **Animacja większa niż granice** — GIF, WebP, APNG i sekwencja AVIF: zostałaby z niej jedna klatka. Animacja w granicach jest zapisywana bez zmian.
* **Obraz, dla którego brakuje pamięci PHP.** Obraz jest dekodowany w całości, a pamięć zależy od jego rozmiaru w pikselach, a nie od wagi pliku.
* **Format, który serwer odczytuje, ale nie zapisuje** — na przykład AVIF w kompilacji PHP bez kodera. Do dziennika trafia `encoder_missing`, zob. sekcja 7.

> [!IMPORTANT]
> Wszystkie limity tej sekcji dotyczą **plików zapisywanych na serwerze**. Tryb edytora „Osadź w tekście” nie zapisuje pliku, tylko koduje obraz bezpośrednio w tekście materiału. Dlatego nie dotyczą go ani lista rozszerzeń, ani rozmiar pliku, ani limit miejsca, ani wymiary obrazu. Jedyna granica osadzania jest ustalona w kodzie i opisana w sekcji 9.

> [!TIP]
> Wpis **„Wszystkie”** to reguła katalogu `uploads/all`, a nie wspólna reguła dla pozostałych. Każdy katalog podlega wpisowi swojego modułu, a moduł bez własnego wpisu nie może być celem przesyłania ani z katalogu plików, ani z edytora.

> [!IMPORTANT]
> Pozwalając gościom przesyłać pliki, upewnij się, że na liście dopuszczalnych formatów nie ma niebezpiecznych rozszerzeń i są ustawione surowe limity rozmiaru. Typ pliku jest sprawdzany po zawartości (sekcja 7), a formaty wykonywalne lub aktywne w przeglądarce są odrzucane nawet wtedy, gdy są podane w ustawieniach.

---

## 6. Obsługiwane formaty

System zna 21 formatów i tylko one mogą być zapisane na listach rozszerzeń:

* **Obrazy** — `avif`, `gif`, `jpeg`, `jpg`, `png`, `webp`
* **Audio** — `flac`, `m4a`, `mp3`, `oga`, `ogg`, `opus`, `wav`
* **Wideo** — `mp4`, `webm`
* **Dokumenty** — `pdf`
* **Archiwa** — `7z`, `gz`, `rar`, `tar`, `zip`

W konfiguracji z pakietu materiały mają otwarte wszystkie formaty. Bloki „Forum”, „Prywatne wiadomości”, „Ankiety” i „Profil” mają otwarte obrazy oraz archiwa `rar` i `zip`. Resztę włącza się ręcznie. Formatu, którego nie ma na liście, nie można zapisać w ustawieniach, a plik w nieobsługiwanym formacie jest wyświetlany jako zwykły link.

Zezwolenie na format w ustawieniach to tylko połowa warunku. Druga połowa to zawartość samego pliku i o niej jest następna sekcja.

---

## 7. Jak określany jest typ pliku

Typ jest brany z **zawartości**. Nazwa pliku i nagłówek typu przysłany przez przeglądarkę lub obcy serwer nie wpływają na decyzję. Rozszerzenie tylko deklaruje, za co plik się podaje, a sprawdzenie odpowiada, czy tak jest. Gdy się nie zgadza, plik zostaje odrzucony, nawet jeśli jego rozszerzenie jest dozwolone w ustawieniach.

Jak serwer określa typ i co zapisuje w dzienniku przy braku możliwości, opisano na końcu strony, w sekcji dla administratora serwera.

### Co musi być na serwerze

| Komponent | Do czego | Wymagany |
|---|---|---|
| `fileinfo` | preferowany detektor typu | nie, ale zalecany |
| GD | dekodowanie obrazów, ich zmniejszanie do granic reguły i tworzenie miniatur | tak, bez niego obrazy nie są przyjmowane |
| cURL | przesyłanie z linku | tak, bez niego pole linku nie działa |
| `zip` | dodatkowe potwierdzenie archiwum ZIP jego własnym czytnikiem | nie |
| `zlib` | rozpakowanie strumienia GZ przy sprawdzaniu | nie |

Żaden z opcjonalnych komponentów nie rozszerza listy formatów: bez nich te same pliki są sprawdzane przez parsowanie struktury.

### Odrzucenie pliku i brak możliwości to różne rzeczy

| Komunikat | O czym mówi |
|---|---|
| **„Nieprawidłowy format pliku!”** | chodzi o plik: zawartość nie jest tym, za co plik się podaje, albo format nie jest dozwolony w ustawieniach katalogu |
| **„Pliki tego typu nie mogą być teraz przetworzone na serwerze!”** | chodzi o serwer: brakuje potrzebnego komponentu. Inny plik tego samego typu nie pomoże — sprawę rozwiązuje instalacja komponentu |
| **„Rozmiar przesłanej grafiki przekracza dopuszczalny!”** | chodzi o rozmiar obrazu. To animacja większa niż granice reguły, obrazowi brakuje pamięci PHP albo trzeba go zmniejszyć, a serwer nie zapisuje tego formatu. Przypadki są omówione w sekcji 5, „Obraz większy niż granice” |

---

## 8. Okno edytora

Przycisk menedżera plików na pasku edytora otwiera okno z boczną szyną z czterema sekcjami:

| Sekcja | Co robi |
|---|---|
| **Prześlij na serwer** | przyjmuje plik i wstawia go jako obraz lub załącznik |
| **Adres obrazu** | wstawia adres z opisem, jest dostępna zawsze |
| **Osadź w tekście** | koduje obraz w samym tekście, zob. sekcja 9 |
| **Moje pliki** | katalog już przesłanych plików modułu |

Niedostępna sekcja nie znika: jest wyszarzona, dostaje kłódkę i wyjaśnia przyczynę. Okno otwiera się na pierwszej dostępnej sekcji.

**Co widać w sekcji „Moje pliki”** — uczestnik i gość widzą tylko swoje pliki, a moderator modułu widzi wszystkie. Gość jest rozpoznawany po tokenie swojej sesji, dlatego cudze pliki nie pokażą mu się nawet przypadkiem.

**Ile widać** — widok kompaktowy pokazuje 6 ostatnich plików. Jeśli plików jest więcej, pod nimi jest wiersz „Pokazano 6 ostatnich plików z …” z łączną liczbą. Przycisk „Otwórz cały katalog” pokazuje od razu całą listę, przewijaną bez stron. Łączna liczba jest ograniczona ustawieniem danej roli z sekcji 5.

**Ile naraz** — sekcja „Prześlij na serwer” przyjmuje nie więcej plików, niż podano w ustawieniu „Plików na jedno przesłanie”. Wybór ponad tę liczbę jest odrzucany w całości, a okno podaje nazwę ustawienia i jego liczbę.

**Działania** — wstawienie jako obraz lub załącznik, pobranie i podgląd w galerii. Moderator modułu ma też usuwanie i pakowanie do ZIP, w tym samym wachlarzu i z tymi samymi zaznaczeniami, co w panelu.

W odróżnieniu od katalogu plików tutaj obowiązuje też limit miejsca katalogu. Okno edytora publikuje pliki odwiedzających i są one wliczane do ustawienia „Limit miejsca katalogu”.

---

## 9. Osadzanie obrazów w tekście

Tryb **„Osadź w tekście”** niczego nie zapisuje na serwerze: obraz jest kodowany w base64 i w całości staje się częścią tekstu materiału. Wynikają z tego dwa skutki.

### Granica jest ustalona w kodzie, a nie w ustawieniach

Jeden osadzony obraz nie może przekraczać **64 KB** — to stała `Parser::EMBEDMAX`. Obraz ponad ten rozmiar nie jest wyświetlany: system odrzuca go przy parsowaniu tekstu. Ustawienia tej granicy nie zmieniają, za to jest ona taka sama we wszystkich modułach.

### Nie każde pole pomieści osadzony obraz

64 KB danych binarnych w base64 zajmuje około 87 KB tekstu, dlatego nie każde pole może je pomieścić. To świadomy podział.

**Pola, w których mieści się osadzony obraz** — te, w których jest przechowywany sam materiał:

| Moduł | Pole |
|---|---|
| Typy treści Node | Tekst |
| Forum | Wiadomość |
| Komentarze, Prywatne wiadomości | Tekst |
| Poczta | Tekst |

**Pola, w których się nie mieści** — krótkie opisy („Wstęp” we wszystkich modułach), podpis w profilu i zawartość bloku.

Przyczyna tkwi w tym, jak te pola są wyświetlane. Wstęp jest rysowany przez zapytanie listy: na stronie z dwudziestoma materiałami będzie ich dwadzieścia. Podpis powtarza się pod każdą wiadomością autora. Dwadzieścia osadzonych obrazów po 87 KB to prawie dwa megabajty znaczników na jednej stronie, której w dodatku nie da się normalnie zapisać w pamięci podręcznej.

> [!TIP]
> W tych polach **grafika nie jest zabroniona — zabroniony jest jeden sposób jej dostarczenia**. Prześlij obraz na serwer albo podaj link: w polu znajdzie się krótki adres, a przeglądarka pobierze obraz raz i użyje go ponownie przy wszystkich powtórzeniach.

---

## 10. Mysz i klawiatura

Oba ekrany — i katalog plików, i okno edytora — zachowują się jak menedżer plików na pulpicie.

* **Prawy przycisk** otwiera wachlarz tego obiektu, nad którym jest wskaźnik, w miejscu wskaźnika.
* **Ctrl + kliknięcie** zaznacza i odznacza jeden obiekt, **Shift + kliknięcie** — cały zakres. Kliknięcie zaznaczające nie wyprowadza z katalogu i nie zmienia obiektu, którego właściwości są pokazane po prawej.
* **Strzałki** przechodzą po obiektach, **Home** i **End** — na początek i koniec, **Space** zaznacza. **Enter** robi to samo co kliknięcie, czyli otwiera katalog w panelu administratora i wstawia obiekt w oknie edytora.
* **Przeciąganie** jest dwóch rodzajów. Plik z pulpitu upuszczony na przeglądarkę trafia do wyświetlanego katalogu. Obiekt listy upuszczony na katalog jest przenoszony — otwiera się formularz przenoszenia z już wstawionym celem.
* **Esc** zamyka okno edytora, a otwarty wachlarz przechwytuje ten klawisz wcześniej.

Krótkie zestawienie tych klawiszy otwiera znak **„i”** na końcu paska narzędzi — zarówno w katalogu plików, jak i w oknie edytora. Na ekranie dotykowym tego znaku nie ma.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Odpowiada „Pole «…» przyjmuje liczbę od … do ….”, a wszystkie ustawienia pozostają bez zmian. Puste pole dostaje wartość domyślną. Rozmiar w MB przyjmuje ułamek z dokładnością do setnych.

| Pole | Od | Do | Puste pole |
| --- | --- | --- | --- |
| Domyślna szerokość załącznika, wstawiana w [width] | 1 | 10000 | 640 |
| Domyślna wysokość załącznika, wstawiana w [height] | 1 | 10000 | 360 |
| Rozmiar jednego pliku, MB | 0,01 | 1000000 | 5 |
| Maksymalna dopuszczalna szerokość obrazu, w pikselach | 1 | 100000 | 4096 |
| Maksymalna dopuszczalna wysokość obrazu, w pikselach | 1 | 100000 | 4096 |
| Plików na jedno przesłanie | 1 | 1000 | 10 |
| Limit miejsca katalogu, MB | 0,01 | 1000000 | 512 |
| Szerokość miniatury, w pikselach | 1 | 10000 | 320 |
| Plików w oknie edytora: moderator | 0 | 1000000 | 0 |
| Plików w oknie edytora: użytkownik | 0 | 1000000 | 0 |
| Plików w oknie edytora: gość | 0 | 1000000 | 0 |

---

## Dla administratora serwera i programisty

### Adresy IPv6 przy przesyłaniu z linku

* **Lista dozwolonych adresów IPv6** — system łączy się tylko z adresami, których prefiks IANA przekazała jednemu z regionalnych rejestrów. Nieprzydzielona przestrzeń jest zarezerwowana do przyszłego użycia i połączenie z nią jest odrzucane. Lista jest dostarczana w pakiecie i aktualizowana razem z systemem.
* **Jeśli link został odrzucony bez widocznej przyczyny** — otwórz `storage/logs/file.log`. Odmowa według tej reguły jest zapisywana wierszem `Remote address refused by the address policy` razem z nazwą hosta i adresem. Adres lokalny lub prywatny w tym wierszu oznacza, że wszystko działa zgodnie z zamierzeniem.
* **Jak sprawdzić listę** — narzędzie `php tools/ipv6-registry-check.php` porównuje listę z rejestrem IANA i wypisuje brakujące prefiksy. Jest tylko w repozytorium SLAED, bo folder `tools/` nie wchodzi do archiwum wydania. Prefiks dodaje się jednym wierszem do tablicy `ALLOWSIX` pliku `core/classes/upload.php`. Samo narzędzie niczego nie zmienia, bo ta lista decyduje, dokąd serwer może się łączyć.

### Reguły serwera dla Apache i Nginx

> [!NOTE]
> **Nginx i IIS nie czytają `.htaccess`.** Na takich serwerach te reguły, w tym kierowanie błędów na stronę CMS, ustawia się w konfiguracji samego serwera. Dla Nginx dodaj do bloku `server` poniższe reguły; w dostarczonym pliku `nginx.conf.example` już są.

```nginx
fastcgi_intercept_errors off;
error_page 400 401 402 403 404 500 503 /index.php?error=$status;
error_page 502 504 /error.html;
```

Bez tego przy błędzie odwiedzający zobaczy standardową stronę serwera WWW, a nie ostylowaną stronę SLAED.

> [!IMPORTANT]
> Dyrektywa `fastcgi_intercept_errors off` jest obowiązkowa. Inaczej Nginx przechwyci odpowiedź PHP, podmieni stronę błędu na własną i usunie nagłówek `Cache-Control: no-store`, a błąd może trafić do pamięci podręcznej. Na Apache to zachowanie ustalają dyrektywy `ErrorDocument`, które już są w standardowym `.htaccess`.

* **Błędy, które zwraca PHP** (`400 401 402 403 404 500 503`), trafiają na `/index.php?error=NNN`, a stronę rysuje sam silnik. Kody są sprawdzane według listy w rdzeniu, dlatego statusu nie da się podrobić przez `?error=`.
* **Kody `502` i `504`** oznaczają, że PHP jest niedostępny, dlatego zwracają osobny plik `public/error.html`. Jest on samodzielny: style, ikony i logo są w nim osadzone, a otwiera się nawet wtedy, gdy pozostałe pliki są niedostępne.

Przykłady reguł. Reguły `RewriteRule` dodaje się **ściśle po** wierszach `RewriteEngine On` i `RewriteBase /`.

Ochrona przed hotlinkingiem, zamień `slaed\.net` na swoją domenę:

```apache
RewriteCond %{HTTP_REFERER} !^https?://(www\.)?slaed\.net/ [NC]
RewriteRule \.(jpe?g|gif|png|webp)$ - [F,L]
```

Przekierowanie z `www` i na HTTPS:

```apache
RewriteCond %{HTTP_HOST} ^www\.(.*) [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]

RewriteCond %{HTTPS} off
RewriteRule (.*) https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
```

Ukrycie wersji serwera i zakaz listowania folderów, w dowolnym miejscu pliku:

```apache
ServerSignature Off
Options All -ExecCGI -Indexes -Includes +FollowSymLinks
```

Kompresja i czasy przechowywania w pamięci podręcznej przeglądarki są już włączone w standardowym `.htaccess`, a dla Nginx są w `nginx.conf.example`. Każdy adres stylu lub skryptu, który wypisuje system, zawiera wersję swojej zawartości: `templates/aurora/assets/css/theme.css?v=0a5af6e4ae`. Taki plik przeglądarka przechowuje rok i nie pyta ponownie serwera, a zmieniony plik dostaje nowy adres. Wszystkie inne pliki statyczne są przechowywane tydzień, a potem sprawdzane z serwerem. Strony witryny nigdy nie trafiają do pamięci podręcznej.

> [!IMPORTANT]
> Wersje adresów są brane z pamięci podręcznej konfiguracji `config/local.php`. Jeśli plik motywu lub wtyczki został zastąpiony, usuń `config/local.php` albo zapisz dowolne ustawienia w panelu. Inaczej strona nadal będzie wypisywać starą wersję, a odwiedzający zostaną ze starym plikiem.

### Pamięć dla obrazów

Ile pamięci potrzebuje przesyłanie, licząc 4 MB zapasu:

| Obraz | Granice | Pamięć |
|---|---|---|
| JPEG 12 Mpx, 4032 × 3024 | 4096 × 4096, obraz w granicach | 51 MB |
| JPEG 12 Mpx, 4032 × 3024 | 1920 × 1920 | 63 MB |
| PNG 12 Mpx z przezroczystością, 4032 × 3024 | dowolne | 98 MB |
| JPEG 24 Mpx, 5712 × 4284 | 4096 × 4096 | 153 MB |
| JPEG 48 Mpx, 8064 × 6048 | 4096 × 4096 | 241 MB |

Ta pamięć musi być wolna w ramach limitu `memory_limit` ponad to, co żądanie już zajęło. Przy `memory_limit = 128M` zdjęcie 12 Mpx przechodzi, a zdjęcie 24 Mpx przy granicach 4096 × 4096 jest już odrzucane. Przy zniesionym limicie (`-1`) obliczenie jest prowadzone jak dla 128 MB. Sprawdzenie odbywa się według nagłówka pliku, przed dekodowaniem, dlatego zbyt duży obraz dostaje odmowę, a nie przerywa żądania.

### Jak serwer określa typ pliku

#### Preferowany detektor — rozszerzenie PHP `fileinfo`

Jako pierwsze plik sprawdza **`fileinfo`** — standardowe rozszerzenie PHP z bazą sygnatur. To preferowany sposób i warto mieć je zainstalowane na serwerze. Baza sygnatur zna więcej formatów, niż potrzeba temu działowi, aktualizuje się razem z bibliotekami systemowymi serwera i nie wymaga od witryny niczego własnego.

Włącza się je wierszem `extension=fileinfo` w `php.ini`. Instalację można sprawdzić w wyniku `php -m` albo na stronie `phpinfo()` — musi tam być blok `fileinfo`. W panelu administratora nie ma do tego osobnego ustawienia: system sam wybiera najlepszy dostępny sposób.

> [!IMPORTANT]
> Jeśli `fileinfo` podało typ, który nie zgadza się z deklarowanym rozszerzeniem, plik jest od razu odrzucany. W tym przypadku drugiego sposobu się nie pyta: niezgodność to odpowiedź, a nie powód do szukania innej opinii.

#### Zapasowy detektor — parsowanie struktury formatu

Gdy na serwerze nie ma `fileinfo`, gdy się nie otwiera albo nie zdołało podać typu, włącza się wbudowane parsowanie. Nie porównuje ono pierwszych bajtów z listą sygnatur. Dla każdego z 21 formatów system przechodzi jego własną strukturę i wymaga, by zgadzało się wszystko, co format musi mieć.

| Format | Co jest parsowane |
|---|---|
| Obrazy | znacznik typu w nagłówku i udane dekodowanie samych pikseli |
| `mp3` | znacznik ID3v2 według jego własnej długości, potem dwie kolejne ramki MPEG jednego formatu |
| `wav` | łańcuch bloków RIFF z obowiązkowymi `fmt ` i `data` w granicach pliku |
| `flac` | łańcuch metabloków z obowiązkowym blokiem informacji o strumieniu |
| `ogg`, `oga`, `opus` | pierwsza strona Ogg z jej sumą kontrolną i kodek Vorbis, Opus lub FLAC |
| `m4a`, `mp4` | boksy ISO BMFF: typ pliku z dopuszczalną marką i ścieżka właściwego rodzaju — dźwiękowa dla `m4a`, obrazowa dla `mp4` |
| `webm` | nagłówek EBML z typem dokumentu `webm` i następujący po nim segment |
| `pdf` | wersja w strefie nagłówka i znacznik końca dokumentu w strefie końcowej |
| `zip` | koniec katalogu centralnego, liczba wpisów i odwołania do nagłówków lokalnych |
| `rar` | znacznik generacji i łańcuch bloków w granicach pliku |
| `gz` | nagłówek każdego członu i rozpakowanie strumienia ze sprawdzeniem jego sumy kontrolnej i długości |
| `7z` | nagłówek startowy sprawdzony względem jego sumy kontrolnej i następny nagłówek sprawdzony względem jego własnej |
| `tar` | sumy kontrolne 512-bajtowych nagłówków, wyrównanie danych i dwa bloki zerowe na końcu |

Plik jest czytany porcjami i nie jest w całości wczytywany do pamięci: jego rozmiar nie wpływa na zużycie pamięci. Bardzo długie kontenery — archiwum z tysiącami członów, pofragmentowane wideo — są parsowane do ograniczonej głębokości i dodatkowo sprawdzane według końca pliku. Zadaniem parsowania jest udowodnienie formatu, a nie przeliczenie każdego członu.

### Przyczyny w dzienniku

Brakująca możliwość jest zapisywana w `storage/logs/error_file.log` wierszem `Upload capability missing on this build` z polem `reason`:

| `reason` | Co oznacza |
|---|---|
| `fileinfo_missing` | rozszerzenia `fileinfo` nie ma w kompilacji PHP — działa parsowanie struktury |
| `fileinfo_init_failed` | rozszerzenie jest, ale nie otwiera bazy sygnatur — działa parsowanie struktury |
| `decoder_missing` | GD nie ma dekodera dla tego formatu obrazu — plik zostaje odrzucony |
| `encoder_missing` | GD ma dekoder tego formatu, ale nie ma kodera — obraz większy niż granice zostaje odrzucony, obraz w granicach jest przyjmowany |
| `curl_missing` | nie ma cURL — przesyłanie z linku jest niemożliwe |

Wiersze `fileinfo_missing` i `fileinfo_init_failed` nie oznaczają odmowy przesłania: mówią, że serwer działa bez preferowanego detektora, i to powód, by go zainstalować.
