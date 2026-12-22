# Kanały RSS

Dział **„Kanały RSS”** pozwala zarządzać konfiguracją strumieni RSS witryny i dodawać do systemu kanały zewnętrznych serwisów, które użytkownicy mogą przeglądać.

---

## 1. Czym jest RSS i do czego służy

RSS to standardowy format sieciowy do przekazywania danych między witrynami a agregatorami wiadomości. Korzystanie z RSS pozwala:
* Innym witrynom i programom otrzymywać bieżące aktualności Twojej witryny.
* Twoim użytkownikom subskrybować aktualizacje w wygodnych dla nich agregatorach.

### Bezpośredni dostęp do RSS

Witryna udostępnia swoje kanały pod adresem:
```
https://twoja_witryna/index.php?go=rss
```

Własny kanał ma każdy włączony typ treści, który w ustawieniach typu na karcie „Integracje” ma zaznaczone „Kanały RSS”. Adres bez parametrów zwraca kanał modułu strony głównej. Jeśli ten moduł nie ma kanału, adres zwraca kanał pierwszego typu z kanałem. Jeśli żaden typ nie ma kanału, adres odpowiada błędem 404.

| Parametr adresu | Co to jest |
|---|---|
| `name` | Typ treści, którego kanał jest potrzebny. Typ bez kanału odpowiada błędem 404 |
| `cat` | Numer kategorii. Kanał zwraca tylko jej materiały. Niedostępna kategoria odpowiada błędem 404 |
| `num` | Liczba wpisów w kanale |

Adres z parametrami składa strona „Kanały RSS” na witrynie. Odwiedzający wybiera „Dział”, „Kategorie” i „Liczba” i klika „Pobierz link”. Gotowy adres pojawia się w polu „Kod”.

---

## 2. Zarządzanie kanałami (karta „Strona główna”)

Kanały są dwóch rodzajów i są wymienione w jednym formularzu. Rodzaj wybiera się w polu „Zastosowanie”.

| Typ | Opis |
|---|---|
| **Standardowy kanał** | Kanał Twojej witryny. Link do niego jest dodawany do technicznej części kodu stron (`<head>`), której odwiedzający nie widzi. Dzięki niemu kanał znajdują przeglądarki, wyszukiwarki i agregatory. W tym celu w „Konfiguracji” musi być włączone wyświetlanie kanałów na stronach witryny |
| **Zewnętrzny kanał** | Kanał innej witryny. Nie trafia do `<head>` stron |

Kanały obu rodzajów są na liście „Przeczytaj informacje” na stronie „Kanały RSS” witryny i w panelu użytkownika.

Każdy kanał ma własne okno „Kanał RSS” z numerem. W oknie są trzy pola: „Nazwa”, „Adres” i „Zastosowanie”. W polu „Adres” jest pełny adres kanału z `http://` lub `https://`. Przed adresem bez nich witryna dopisuje swój adres zarówno na stronie „Kanały RSS”, jak i w kodzie stron. Formularz mieści 50 kanałów. Znak `|` i znaki nowego wiersza są usuwane z nazwy i adresu przy zapisie.

Zarządzanie wierszami w formularzu:
* Aby dodać nowy kanał, kliknij **„+”** po prawej stronie nagłówka ostatniego.
* Aby usunąć niewypełniony kanał, kliknij tę samą ikonę w nagłówku **poprzedniego**.
* Aby usunąć istniejący zapisany kanał, wyczyść pola „Nazwa” i „Adres” tego wiersza albo wpisz w nie `0` i zapisz.

> [!IMPORTANT]
> Wszystkie zmiany są stosowane dopiero po kliknięciu przycisku **„Zapisz”**.

---

## 3. Konfiguracja

Cztery ustawienia są w oknie „Podstawowe”. Przycisk **„Zapisz”** jest pod oknem.

* **Minimalna liczba domyślnie** — ile wpisów zwraca kanał witryny, gdy w adresie nie ma parametru `num`. Ta sama liczba jest wybrana w polu „Liczba” na stronie „Kanały RSS”.
* **Maksymalna liczba domyślnie** — największa liczba wpisów w kanale witryny. Większa liczba w adresie jest do niej zmniejszana. Tyle samo pozycji jest w polu „Liczba” i tyle samo wpisów witryna czyta z zewnętrznego kanału. Kanał witryny nie zwraca więcej wpisów, niż pozwala limit listy w typie treści.
* Minimalna nie może być większa od maksymalnej, takiej pary formularz nie zapisuje.
* **Włączyć wyświetlanie kanałów na stronach serwisu?** — „Tak” dodaje do `<head>` każdej strony link do kanału witryny i linki do wszystkich standardowych kanałów. Czytają je przeglądarki i agregatory. Kanał witryny pochodzi z otwartego działu, a jeśli dział nie ma kanału — z modułu strony głównej.
* **Aktywować przeglądanie kanałów RSS?** — „Tak” pokazuje na stronie „Kanały RSS” i w panelu użytkownika wybór „Przeczytaj informacje” i pole „Link do RSS/XML”. Gość widzi na stronie tylko wybór. Przy „Nie” na stronie zostaje tylko formularz, który składa adres kanału witryny.

---

## 4. Czytanie kanałów na witrynie

Odwiedzający wybiera kanał na liście „Przeczytaj informacje” i klika „OK”. Użytkownik witryny może też wpisać własny adres w polu „Link do RSS/XML”, gość tego pola nie widzi. Strona pokazuje wiersz „Informacje ze strony internetowej” z nazwą witryny źródłowej oraz wpisy kanału. Nazwa witryny jest linkiem do samego kanału. Wpis ma tytuł, datę, link i tekst bez formatowania.

Kanał czyta sama witryna, dlatego adres przechodzi kontrole:

* Adres zaczyna się od `http://` lub `https://` i prowadzi na zwykły port, 80 lub 443.
* Adres prowadzi na publicznie dostępny serwer, adresy sieci wewnętrznej są odrzucane.
* Odpowiedź waży nie więcej niż 2 MB, przychodzi w ciągu 10 sekund i przechodzi nie więcej niż 3 przekierowania.

Zapytanie o kanał jest wysyłane z agentem `SLAED/<wersja> (Feed)`. Limity rozmiaru, czasu i przekierowań są w pliku `config/rss.php` pod kluczami `bytes`, `timeout` i `redirects`. W formularzu ustawień ich nie ma.

Jeśli nie udało się odczytać kanału, strona odpowiada „Istnieje problem z nagłówkami!” Wynik odczytu witryna przechowuje przez 15 minut, zarówno udany, jak i nieudany. Dlatego poprawiony kanał nie pojawia się na stronie od razu.

Z jednego adresu odwiedzającego witryna czyta nie więcej niż 3 nowe kanały z rzędu i nie więcej niż 6 na minutę. Ponad ten limit strona odpowiada tym samym komunikatem i nie czyta kanału. Kanał odczytany w ciągu ostatnich 15 minut nie jest wliczany.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Oba pola są wymagane, z pustym polem przeglądarka nie wysyła formularza.

| Pole | Od | Do |
| --- | --- | --- |
| Minimalna liczba domyślnie | 1 | 1000 |
| Maksymalna liczba domyślnie | 1 | 1000 |
