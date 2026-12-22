# Edytor języków

Dział **„Edytor języków”** zmienia teksty interfejsu — komunikaty, etykiety przycisków i pól — we wszystkich językach witryny bezpośrednio z panelu administratora. Dział jest dostępny tylko dla administratora z pełnym dostępem.

---

## 1. Strona główna (Lista modułów)

Na karcie „Strona główna” jest tabela wszystkich dostępnych w systemie modułów i komponentów systemowych, które można przetłumaczyć na różne języki. Trafiają do niej rdzeń i moduły, które mają własną stronę na witrynie. Moduły są ułożone alfabetycznie według nazw systemowych.

* **Nr** — numer porządkowy. (Pod numerem 1 zawsze jest rdzeń `System`).
* **Nazwa** — publiczna nazwa modułu w języku panelu administratora.
* **Moduł** — techniczna nazwa katalogu z plikami (na przykład: `news`, `forum`). W wierszu „System” jest tu „Wszystkie”.
* **Dostęp** — kto widzi moduł na witrynie (Wszyscy odwiedzający / Tylko użytkownicy / Tylko administratorzy).
* **Status** — ikona w postaci zielonego znacznika wyboru „Aktywowany” albo szarego przekreślonego okręgu „Zdezaktywowany”. Słowo pokazuje podpowiedź, kolumna jest sortowana według stanu. Tutaj status jest tylko pokazany, zmienia się go w dziale „Moduły”.
* **Opcje** — przycisk z trzema kropkami rozwija działania:
  * `Pełna edycja: Administrator` — edycja plików językowych używanych w panelu administratora tego modułu. W wierszu „System” są to teksty całego panelu administratora.
  * `Pełna edycja: Moduł` — teksty, które widzą odwiedzający witrynę. W wierszu „System” są to wspólne teksty witryny.
  * *Jeśli jednego z przycisków nie ma, moduł nie ma odpowiednich plików językowych.*

---

## 2. Interfejs tłumaczenia

Kliknięcie edycji modułu otwiera interfejs pracy ze słownikiem stałych. Stałe są ułożone alfabetycznie według nazw i podzielone na strony, numery stron są pod ostatnią stałą. Liczbę stałych na stronie ustawia karta „Konfiguracja”. Na ostatniej stronie po wszystkich stałych są puste okna na nowe stałe, ich liczbę również ustawia karta „Konfiguracja”. Każda stała jest w osobnym oknie „Stała językowa N” z nazwą stałej w nagłówku:

1. **Stała językowa** — nazwa techniczna (na przykład `_ACCESS`) używana w kodzie PHP. Jeśli zmienisz nazwę w tym polu, edytor zapisze stałą pod nową nazwą, a stała ze starą nazwą pozostanie w plikach. Tutaj nie można usunąć stałej z pliku.
2. Dalej są pola tłumaczenia tej stałej, po jednym na każdy plik językowy w folderze tego zestawu tekstów (Niemiecki, Angielski, Francuski, Rosyjski itd.).
3. **Automatyczne tłumaczenie (przycisk OK)** — przycisk `OK` jest po prawej stronie pola każdego języka oprócz źródłowego. Język źródłowy ustawia karta „Konfiguracja”. Przycisk pobiera tekst z pola języka źródłowego, prosi o tłumaczenie i wpisuje je do pola swojego języka w miejsce tego, co tam było. Jeśli usługa nie odpowiedziała albo odpowiedziała bez tłumaczenia, przeglądarka pokazuje okno „Usługa tłumaczenia nie zwróciła tłumaczenia. Spróbuj później lub przetłumacz ręcznie.”, a pole się nie zmienia. W tekście ze znacznikami HTML każda część jest tłumaczona osobno, a część bez tłumaczenia pozostaje w języku źródłowym. O tłumaczenie prosi Twoja przeglądarka zewnętrzną usługę MyMemory, dlatego tekst stałej trafia do tej usługi. Jeśli na karcie „Konfiguracja” podano klucz API, przeglądarka przekazuje usłudze także go. Jeśli pole języka źródłowego jest puste, przycisk odpowiada „Nie wykryto tekstu do tłumaczenia!” Do plików tłumaczenie trafia dopiero po kliknięciu przycisku „Zapisz”.
4. **Zapisz** zapisuje stronę do wszystkich plików językowych modułu i ponownie otwiera tę samą stronę. Po powodzeniu panel administratora odpowiada „Zmiany zostały pomyślnie zapisane.” Puste pole nie usuwa tłumaczenia. Tekst w pliku pozostaje, a formularz wymienia takie stałe w ostrzeżeniu „Pusta wartość nie jest zapisywana, poprzedni tekst pozostaje: …”. Pozostałe pola strony są przy tym zapisane, choć odpowiedzi „Zmiany zostały pomyślnie zapisane.” nie ma. Znak nowego wiersza jest usuwany z wartości, ponieważ wartość stałej jest przechowywana w jednym wierszu. Każdy plik jest zastępowany w całości albo nie zmienia się wcale. Jeśli pliku jakiegoś języka nie udało się zapisać, ostrzeżenie podaje ten język, a pozostałe języki są zapisywane. Nad formularzem pojawia się ostrzeżenie o uprawnieniach, jeśli PHP nie może zapisywać do pliku.

Przed przejściem na inną stronę stałych kliknij „Zapisz”, ponieważ przejście przez numer strony nie zapisuje niezapisanych pól.

**Nowa stała.** Otwórz ostatnią stronę stałych i wypełnij puste okno. Wpisz nazwę stałej i jej teksty, a następnie kliknij „Zapisz”. Nazwę zapisuje się literami łacińskimi, cyframi i znakiem `_`, zwykle z `_` na początku, na przykład `_MYTEXT`. Nazwy ze spacją albo literą cyrylicy formularz nie zapisuje i nie informuje o tym. Po zapisaniu sprawdź, czy stała pojawiła się na liście. Stała trafia do plików tych języków, których pola są wypełnione, i po zapisaniu zajmuje swoje miejsce w kolejności alfabetycznej.

---

## 3. Konfiguracja

Tutaj ustawia się parametry automatyzacji tłumaczenia i wygody pracy:

* **Klucz API** — klucz usługi MyMemory, wydaje go sama usługa dla Twojego konta. Przycisk `OK` przekazuje klucz razem z tekstem i wtedy MyMemory szuka tłumaczenia również wśród tłumaczeń zapisanych na Twoim koncie MyMemory. Bez klucza przycisk też działa. Ile tekstu dziennie usługa tłumaczy bezpłatnie, decyduje MyMemory.
* **Język, z którego tłumaczyć** — język bazowy (wyjściowy) (domyślnie Rosyjski). Z niego system prosi o tłumaczenie na inne języki (Angielski, Francuski itd.).
* **Liczba nowych pól stałych językowych** — ile pustych okien na nowe stałe jest na ostatniej stronie stałych. Przy 0 pustych okien nie ma.
* **Stałych na stronie** — liczba stałych wyświetlanych na jednej stronie. Zostaw 100. Na stronie z setkami stałych jest tak wiele pól, że serwer może nie przyjąć wszystkich i część zmian strony nie zostanie zapisana.

Przycisk **„Zapisz”** zapisuje ustawienia, a panel administratora odpowiada „Zmiany zostały pomyślnie zapisane.” Jeśli pliku ustawień nie udało się zapisać, odpowiada „Wystąpił błąd podczas zapisu pliku!” albo „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.”, a ustawienia pozostają bez zmian. Jeśli liczba wyszła poza granice, podaje pole i granice i niczego nie zapisuje (zob. tabelę na końcu pomocy).

---

## 4. Pliki językowe przy aktualizacji

Aktualizacja z panelu administratora (dział „Aktualizacje”) zastępuje pliki językowe wydania w całości: rdzenia (`lang/`), panelu administratora (`admin/lang/`) i modułów z pakietu (`modules/<modul>/lang/` i `modules/<modul>/admin/lang/`). Dzięki temu poprawione tłumaczenia nowego wydania same docierają do witryny. Dlatego na stronie głównej działu i w interfejsie tłumaczenia jest żółte ostrzeżenie.

* Zmiany wprowadzone tutaj w tych plikach przy aktualizacji przepadają. Poprzednie pliki pozostają w kopii zapasowej instalacji, dopóki jest przechowywana; z niej można ręcznie przenieść zmiany.
* Zmienione pliki językowe nie trafiają na listę „Zmienione pliki” na stronie „Aktualizacje”: wydanie zastępuje je bez pytania.
* „Porównaj pliki” na stronie „Aktualizacje” pokazuje plik edytowany tutaj jako zmieniony plik z pakietu — tak ma być.
* Plików językowych modułów zewnętrznych, których nie ma w pakiecie, aktualizacja nie rusza.

> [!NOTE]
> **Jak tworzyć materiały w różnych językach?**
> Edytor języków tłumaczy tylko interfejs. Aby przygotować aktualności w całości po angielsku, otwórz dział „Kategorie”, utwórz w nim kategorię „International News” i wybierz w jej polu „Język” angielski. Pole „Język” jest w formularzu kategorii tylko na witrynie wielojęzycznej. Następnie dodaj anglojęzyczną aktualność właśnie do tej kategorii.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole otrzymuje wartość z nowej instalacji. To 5 nowych pól i 100 stałych na stronie.

| Pole | Od | Do |
| --- | --- | --- |
| Liczba nowych pól stałych językowych | 0 | 1000 |
| Stałych na stronie | 1 | 1000 |
