# Szukaj

Moduł „Szukaj” robi dwie rzeczy. Odwiedzającemu daje stronę wyszukiwania w sekcjach witryny. Administratorowi pokazuje, czego szukają odwiedzający i jak często.

Sam moduł niczego nie wyszukuje. Zbiera odpowiedzi źródeł. Źródło to typ treści albo moduł, który ma własną procedurę obsługi wyszukiwania.

---

## 1. Strona główna (dziennik zapytań)

Dziennik jest pusty, dopóki analizator jest wyłączony, a w pakiecie jest wyłączony. Włącz opcję „Włączyć analizator zapytań wyszukiwania?” na karcie „Konfiguracja”, a lista zacznie się zapełniać od pierwszego zapytania odwiedzającego.

Nad listą są kafelki „Wszystkie zapytania”, „Unikalne”, „Ostatnie zapytanie”, „Najczęstsze zapytania” i „Najczęstszy moduł”. Kafelki liczą te same wpisy, które pokazuje filtr.

Lista pokazuje wpisy statystyk, najnowsze na górze. Jeden wpis to jedno zapytanie w jednej sekcji. W wierszu są kolumny „Zapytanie”, „Moduł”, „Wejścia”, „Data” i „Opcje”. „Wejścia” liczą, ile razy zapytanie wpisano. „Data” pokazuje ostatnie wpisanie. Przy zapytaniu we wszystkich sekcjach w kolumnie „Moduł” jest „Wszystkie”.

Filtr nad listą składa się z czterech pól. „Sortuj” wybiera kolumnę, „Kolejność” — rosnąco albo malejąco. „Moduł” zostawia wpisy jednej sekcji. Pole „Zapytanie” szuka w tekście zapytania.

Działania wiersza to „Pełna edycja” i „Usuwanie obiektu”.

**Formularz wpisu.** „Pełna edycja” otwiera pola „Zapytanie”, „Moduł”, „Data” i „Wejścia”. Puste zapytanie nie jest zapisywane, a panel administratora odpowiada „Pole z tytułem/nazwą jest puste!” Zapytanie dłuższe niż 255 znaków jest przycinane. Moduł wybiera się z tej samej listy co w filtrze. Moduł, który wpis już ma, zostaje do wyboru, nawet jeśli nie ma go na tej liście. Wejścia mniejsze niż jeden są zapisywane jako 1. Jeśli wpisu już nie ma, panel administratora wraca do listy z odpowiedzią „Nic nie znaleziono”.

**Zaznaczone.** Pole wyboru na końcu wiersza albo klawisz X na wierszu pod kursorem (kursor przesuwają J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Pod tabelą są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Tak samo działa lista najczęstszych zapytań. Działanie jest jedno — **Usuń**. Na liście najczęstszych zapytań usuwa frazę w całości, czyli wszystkie jej wpisy w granicach filtra.

**Wszystkie strony.** Gdy zaznaczona jest cała strona, a stron jest więcej niż jedna, nad tabelą pojawia się propozycja **„Zaznacz wszystkie N”**, czyli wszystkie wiersze bieżącego filtra. Wybrane działanie trafia wtedy na serwer po tych samych 10 sekundach, porcjami po 100 wierszy. Wiersz nad tabelą pokazuje „Przetworzono X z N”. Przycisk „Pauza” wstrzymuje i wznawia pracę, a „Wyczyść zaznaczenie” zawęża wybór z powrotem do strony. Wiersze, które pojawiły się po wyświetleniu listy, nie są zmieniane. Zamknięcie karty zatrzymuje pracę, a to, co już przetworzono, zostaje.

---

## 2. Najczęstsze zapytania

Lista składa jednakowe zapytania ze wszystkich sekcji w jeden wiersz. Widać na niej, czego odwiedzający szukają najczęściej.

* „Wejścia” — suma wejść ze wszystkich wpisów zapytania. „Moduł” i „Data” pochodzą z najnowszego wpisu.
* Lista otwiera się w kolejności malejącej liczby wejść. Filtr i kafelki są te same co na karcie głównej.
* Kliknięcie zapytania otwiera kartę główną z wpisami, które zawierają ten tekst.
* „Pełna edycja” otwiera najnowszy wpis zapytania.
* „Usuwanie obiektu” usuwa zapytanie w całości, wszystkie jego wpisy w granicach filtra.

---

## 3. Konfiguracja

Strona składa się z okna „Podstawowe” i tabeli źródeł pod nim. Przycisk „Zapisz” zapisuje i ustawienia, i zaznaczenia w tabeli.

**Podstawowe.** W oknie jest pięć pól. To „Włączyć analizator zapytań wyszukiwania?”, „Minimalna liczba znaków w zapytaniu wyszukiwania” i „Maksymalna liczba wyników z jednej sekcji”. Są tu też „Wpisów na stronie serwisu” i „Numerów stron w paginacji serwisu”. Co oznacza każde z nich, podaje tabela poniżej.

**Źródła.** Tabela pokazuje wszystkie miejsca, w których wyszukiwanie może szukać. To typy treści i aktywne moduły witryny dostępne dla wszystkich odwiedzających. W wierszu są nazwa, identyfikator, moduł i stan. Pole wyboru na końcu wiersza włącza źródło do wyszukiwania. Pole wyboru w nagłówku kolumny zaznacza albo odznacza wszystkie naraz. Wiersze bez procedury obsługi są na końcu tabeli.

| Moduł | Co to jest |
|---|---|
| Treści | Typ treści Node |
| Moduł | Moduł witryny z własną stroną |

| Stan | Co to jest |
|---|---|
| Włączone | Źródło bierze udział w wyszukiwaniu i jest na liście wyboru sekcji na stronie wyszukiwania |
| Wyłączone | Źródło umie szukać, ale nie jest włączone do wyszukiwania |
| Brak obsługi | Moduł nie ma procedury obsługi wyszukiwania. Nie ma pola wyboru i nie można go włączyć |

Przełącznik nad tabelą zostawia wiersze jednego stanu. Pokazuje wszystkie wiersze, włączone, wyłączone albo wiersze bez procedury obsługi. Wiersze tylko ukrywa. Zaznaczenia ukrytych wierszy są zapisywane razem z pozostałymi.

Moduł zamknięty dla części odwiedzających nie trafia do tabeli i nie bierze udziału w wyszukiwaniu. Wyłączony typ treści jest w tabeli, ale na witrynie nie jest przeszukiwany, dopóki typ nie zostanie włączony.

Zaznaczenie typu treści jest zapisywane w ustawieniach samego typu. Jeśli ten typ w czasie edycji zmieniono w innym oknie, jego zaznaczenie nie zostaje zapisane, a panel administratora podaje nazwę typu. Ustawienia i zaznaczenia modułów są do tego czasu już zapisane. Odśwież stronę i zaznacz typ ponownie.

**Co oznacza każde pole.**

| Parametr | Opis |
|---|---|
| **Źródła** | Moduły, w których wyszukiwanie jest dozwolone. Zaznacza się je w tabeli źródeł. Zaznaczenie typu treści jest przechowywane w ustawieniach samego typu. |
| **Minimalna liczba znaków w zapytaniu wyszukiwania** | Minimalna długość ciągu wyszukiwania. |
| **Maksymalna liczba wyników z jednej sekcji** | Więcej wyników niż ta liczba wyszukiwanie z jednej sekcji nie bierze. Wszystkie typy treści razem liczą się jako jedna sekcja. Długości zapytania ta liczba nie ogranicza. |
| **Wpisów na stronie serwisu** | Ile wyników pokazuje strona wyników wyszukiwania na witrynie. Puste pole bierze liczbę z „Konfiguracji” (okno „Listy i bloki na żywo”), widać ją w polu na szaro. |
| **Numerów stron w paginacji serwisu** | Ile numerów stron pokazuje stronicowanie wyników; puste pole tak samo bierze wspólną liczbę. |
| **Włączyć analizator zapytań wyszukiwania?** | „Tak” włącza zapisywanie zapytań odwiedzających do statystyk. Przy „Nie” dziennik i lista najczęstszych zapytań nie są uzupełniane. |

> [!WARNING]
> Wartość parametru **„Minimalna liczba znaków w zapytaniu wyszukiwania”** jest ważna dla szybkości witryny. Zapytanie z jednej lub dwóch liter zmusza witrynę do przejrzenia wszystkich wpisów i znajduje prawie wszystko po kolei. Wyszukiwanie trwa długo, a wynik jest bezużyteczny. Ustaw co najmniej 3 znaki. Ta sama liczba określa, od jakiej długości pojawiają się podpowiedzi przy wyszukiwaniu użytkownika w panelu administratora i podpowiedzi wyszukiwania materiałów.

---

## 4. Usuń

Karta usuwa wpisy statystyk. Formularz ma trzy pola.

| Pole | Co to jest |
|---|---|
| Moduł | Sekcja dla trybu „Usuń według modułu” |
| Dni | Wiek wpisów dla trybu „Usuń starsze niż”. W polu jest 30 |
| Usuń | Tryb usuwania |

| Tryb | Co jest usuwane |
|---|---|
| Usuń statystyki wyszukiwania | Wszystkie wpisy. Ten tryb jest wybrany, gdy formularz się otwiera |
| Usuń według modułu | Wpisy wybranego modułu |
| Usuń starsze niż | Wpisy, których ostatnie wpisanie jest starsze niż podana liczba dni |
| Usuń puste zapytania | Wpisy bez tekstu zapytania |

Przycisk „Usuń” najpierw prosi o potwierdzenie „Usunąć wybrane wpisy statystyk?” Usuniętych wpisów nie można przywrócić. Usuwane jest tylko to, co wskazuje wybrany tryb. Po usunięciu panel administratora odpowiada „Obiekt został pomyślnie usunięty.” Tryb „Usuń według modułu” z pozycją „Wszystkie” albo z modułem spoza listy niczego nie usuwa, a panel administratora odpowiada „Błąd”. Tak samo odpowiada tryb „Usuń starsze niż” z 0 dni.

---

## 5. Strona wyszukiwania na witrynie

Publiczne wyszukiwanie jest dostępne pod adresem: `/search`.

Formularz wyszukiwania zajmuje jeden wiersz. Są w nim wybór sekcji, pole „Szukaj” i przycisk „Szukaj”.

* Wybór sekcji otwiera się na pozycji „We wszystkich działach”. Wtedy wyszukiwanie obejmuje wszystkie włączone źródła. Pozostałe pozycje zawężają wyszukiwanie do jednego źródła.
* Pole „Szukaj” przyjmuje do 100 znaków. Zapytanie jest szukane w całości, jako jeden ciąg, w tytule i w tekście wpisów.
* Dopóki zapytanie nie jest wpisane, pod formularzem jest objaśnienie o wyszukiwaniu.
* W wierszu wyniku są sekcja i kategoria wpisu, tytuł, fragment tekstu i data. Liczba komentarzy, liczba wyświetleń i autor są pokazywane, gdy źródło je przekazuje.
* Wyniki są pogrupowane według źródeł, a nie ułożone w jeden strumień według daty. Najpierw są wyniki modułów (forum, ankiety), wewnątrz modułu najnowsze na górze. Za nimi są materiały.
* Zapytanie jest podświetlone w tytule i we fragmencie. Link wyniku przenosi zapytanie także na stronę wpisu, dlatego strona tematu forum też je u siebie podświetla.
* Moderator sekcji widzi przy wyniku menu z edycją wpisu.
* Liczbę wyników na stronie i liczbę numerów stron ustawia się w „Konfiguracji” modułu.

> [!IMPORTANT]
> Zapytanie krótsze niż najmniejsza długość nie jest wyszukiwane i nie trafia do statystyk. Strona odpowiada „Minimalna liczba znaków w zapytaniu wyszukiwania” i podaje liczbę z ustawień. Przy włączonym analizatorze każde wykonane zapytanie jest zapisywane do statystyk. Zapytania robotów wyszukiwarek do nich nie trafiają.

---

## 6. Statystyki i obciążenie

Statystyki nie przechowują każdego wpisania w osobnym wierszu. Pierwsze wpisanie zapytania w sekcji tworzy wpis z jednym wejściem. Każde kolejne wpisanie tego samego zapytania w tej samej sekcji dodaje do niego jedno wejście i aktualizuje datę. To samo zapytanie w innej sekcji dostaje własny wpis. Dzięki temu statystyki pozostają zwarte.

> [!CAUTION]
> **Kontrola obciążenia.** Wyszukiwanie porównuje zapytanie z tytułem i tekstem każdego wpisu i nie korzysta z indeksów pełnotekstowych. Na witrynie z dziesiątkami tysięcy wpisów takie wyszukiwanie obciąża bazę danych. Wtedy włączaj do wyszukiwania mniej źródeł i w porę czyść statystyki na karcie „Usuń”.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole otrzymuje wartość domyślną. To 3 w polu „Minimalna liczba znaków w zapytaniu wyszukiwania” i 500 w polu „Maksymalna liczba wyników z jednej sekcji”. Puste pole własnego stronicowania albo zero w nim bierze wspólną liczbę z „Konfiguracji”.

| Pole | Od | Do |
| --- | --- | --- |
| Minimalna liczba znaków w zapytaniu wyszukiwania | 1 | 50 |
| Maksymalna liczba wyników z jednej sekcji | 1 | 100000 |
| Wpisów na stronie serwisu | 1 | 100 |
| Numerów stron w paginacji serwisu | 1 | 20 |

---

## Dla administratora serwera i programisty

### Procedura obsługi wyszukiwania modułu

> [!NOTE]
> Ta sekcja jest napisana dla programisty modułu. Administratorowi witryny wystarczy wiedzieć jedno. Moduł bez procedury obsługi jest w tabeli źródeł ze stanem „Brak obsługi” i nie można go włączyć do wyszukiwania.

Moduł wyszukiwania nie zna żadnego modułu z nazwy. Aby moduł brał udział w wyszukiwaniu, sam dostarcza procedurę obsługi. To plik `modules/<nazwa>/search.php`. Procedury obsługi mają forum i ankiety. Typy treści przeszukuje czytnik Node, one pliku nie potrzebują.

### Co robi procedura obsługi

Plik zwraca jedną funkcję. Wyszukiwanie przekazuje jej stan zapytania i dostaje wiersze modułu.

* Ze stanu procedura obsługi bierze słowo `word` i limit liczby wierszy `lim`.
* Procedura obsługi sama decyduje, co widzi odwiedzający. Wie, które wpisy są opublikowane, które sekcje są otwarte i w jakim języku są pokazywane. Wyszukiwanie tych reguł nie zna i niczego nie dodaje.
* Słowo jest wstawiane do zapytania jako parametr. Znaki `%` i `_` są w nim poprzedzane znakiem ucieczki, tak jak w procedurze obsługi forum.

### Co zwraca wiersz

| Klucz | Co to jest |
|---|---|
| `link` | Parametry adresu wpisu dla `getSeoUrl()`. Wymagany |
| `title` | Tytuł, już zakodowany dla HTML. Wymagany |
| `time` | Data wpisu. Wymagany |
| `content` | Tekst, z którego wyszukiwanie wycina fragment |
| `safe`, `trust` | Jak parser czyta `content`. `safe` czyta tekst bezpiecznie. `trust` dodatkowo wykonuje znaczniki `[usehtml]`, `[usephp]` i `[block]`, ustawia się go tylko tam, gdzie wpisywanie tych znaczników jest sprawdzane przy zapisie |
| `edit` | Adres edycji wpisu, widzi go moderator modułu |
| `cid` | Kategoria wpisu |
| `nick`, `upath`, `user`, `post` | Autor wpisu |
| `comments`, `reads` | Liczniki komentarzy i wyświetleń |

Wiersz bez `link` i odpowiedź, która nie jest listą, wyszukiwanie pomija i zapisuje o tym informację w dzienniku witryny z nazwą modułu. Pozostałe źródła są przy tym przeszukiwane jak zwykle.

> [!IMPORTANT]
> Procedura obsługi jest uruchamiana tylko dla aktywnego modułu, dostępnego dla wszystkich odwiedzających i włączonego w tabeli źródeł. Wyszukiwanie po nazwach kolumn tabeli nie jest prowadzone, bo po nich nie da się poznać, które wpisy moduł pokazuje, a które ukrywa.
