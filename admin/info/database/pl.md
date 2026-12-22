# Baza danych

Dział **Baza danych** pokazuje tabele bazy witryny, sprawdza je i optymalizuje oraz wykonuje zapytania SQL. Dział jest dostępny tylko dla administratora z pełnym dostępem.

> [!WARNING]
> Dział jest przeznaczony dla doświadczonego administratora. Czyszczenie i usuwanie tabeli na karcie „Strona główna” oraz zapytania na karcie „Zapytanie” są nieodwracalne i mogą usunąć wszystkie dane witryny. Przed takimi działaniami zrób kopię zapasową bazy. Tworzy ją zadanie „Database backup” działu „Harmonogram zadań”, szczegóły — w sekcji 6 jego pomocy.

---

## 1. Strona główna

Karta pokazuje wszystkie tabele bazy danych witryny na jednej liście bez podziału na strony. Nad nią są kafelki z podsumowaniem: „Tabel”, „Wierszy”, „Całkowity rozmiar” i „Nadmiar”.
**Kolumny:**
* **Nr** — numer porządkowy wiersza.
* **Tabela** — nazwa systemowa (na przykład `port_users`).
* **Typ** — silnik tabeli, zwykle `InnoDB`.
* **Metoda porównywania napisów** — reguła porównywania i sortowania napisów (collation), na przykład `utf8mb4_unicode_520_ci`.
* **Wierszy** — dokładna liczba rekordów. Panel administratora przelicza każdą tabelę przy otwarciu karty.
* **Data** — czas utworzenia.
* **Rozmiar** — miejsce zajmowane przez dane i indeksy tabeli.
* **Nadmiar** — „Wolne miejsce” (Data Free). W silnikach takich jak MyISAM mogą się tu gromadzić pozostałości usuniętych wierszy, a niezerowa wartość jest wyróżniona na czerwono. `InnoDB` trzyma takie miejsce dla nowych wierszy: wartość jest pokazana zwykłym kolorem, a zero jest przygaszone.
* **Opcje** — przycisk z trzema kropkami (podpowiedź „Edytor”). Najechanie na niego otwiera menu z dwoma nieodwracalnymi działaniami:
  * **Wyczyść (TRUNCATE)** — całkowicie usuwa wszystkie dane w tabeli i zeruje liczniki ID (zostaje pusta struktura).
  * **Usunięcie obiektu (DROP)** — fizycznie i na zawsze usuwa wybraną tabelę z bazy danych.

  Obie pozycje proszą o potwierdzenie z nazwą tabeli. Po wyczyszczeniu panel administratora odpowiada „Dane zostały pomyślnie wyczyszczone.”, po usunięciu — „Obiekt został pomyślnie usunięty.” Jeśli tabeli już nie ma albo serwer odrzucił polecenie, odpowiedź brzmi „Błąd”.

Zaraz po uruchomieniu na karcie **Konserwacja** lista otwiera się jeden raz z podsumowaniem nad kafelkami i z dwiema kolumnami zamiast **Opcji**: **Status** (ikona) i **Wynik** (tekst). Podsumowanie podaje wykonane działania i liczbę tabel, po optymalizacji — ile miejsca zwolniono oraz całkowity rozmiar przed i po, a następnie ile tabel otrzymało każdy wynik. Jest zielone, a jeśli choć jedna tabela jest uszkodzona albo zakończyła się błędem — czerwone. Kolumna **Wynik** jest sortowana według zwolnionego miejsca.

---

## 2. Konserwacja

Karta pokazuje objaśnienie i formularz z dwoma przełącznikami — **Sprawdzenie** i **Optymalizacja**, oba domyślnie na „Nie”. Przycisk **Wykonaj operację** uruchamia wybrane działanie od razu dla wszystkich tabel bazy i wraca na kartę **Strona główna** z odpowiedzią „Zmiany zostały pomyślnie zapisane.” i podsumowaniem. Jeśli oba przełączniki są ustawione na „Nie”, panel administratora zostaje na karcie i odpowiada „Wybierz działanie: sprawdzenie lub optymalizację.”

* **Sprawdzenie** jest wykonywane jako pierwsze: `CHECK TABLE` każdej tabeli. Uszkodzoną tabelę `MyISAM` lub `Aria` od razu naprawia poleceniem `REPAIR TABLE`. Tabeli `InnoDB` polecenie `REPAIR TABLE` nie naprawia (serwer odpowiada „OK”, nic nie robiąc), dlatego uszkodzona tabela `InnoDB` jest tylko oznaczana: przywraca się ją z kopii zapasowej.
* **Optymalizacja** (`ANALYZE TABLE` i `OPTIMIZE TABLE`) przebudowuje tabele i aktualizuje wewnętrzne dane statystyczne; tabela `InnoDB` jest przy tym tworzona od nowa w całości, a w kolumnie **Data** pojawia się czas optymalizacji. Miejsce tabeli (dane, indeksy i wolne miejsce) jest mierzone przed i po. Uszkodzonej tabeli ani tabeli, której nie udało się naprawić, optymalizacja nie rusza.

Odpowiedź serwera panel administratora czyta wiersz po wierszu: błąd w wierszu odpowiedzi jest traktowany jako błąd, nawet jeśli samo polecenie się wykonało.

Wyniki:
* **Sprawna** — sprawdzenie nie wykryło uszkodzeń. Razem z optymalizacją to słowo nie powtarza się w kolumnie, liczy je podsumowanie.
* **Naprawiona** — tabela `MyISAM` lub `Aria` była uszkodzona i została naprawiona; po tym słowie podane jest, co wykryło sprawdzenie.
* **Uszkodzona** — uszkodzona tabela `InnoDB` z tekstem serwera.
* **−16 KB** i podobne — optymalizacja zwolniła tyle miejsca. Podsumowanie liczy takie tabele w wierszu „Zoptymalizowana”.
* **Nie wymaga** — po przebudowie tabela się nie zmniejszyła.
* **Błąd** — serwer odrzucił polecenie; tekst serwera jest podany po tym słowie.

> [!TIP]
> Tabele `InnoDB` nie wymagają regularnej optymalizacji. Warto ją uruchamiać po dużych zmianach (na przykład po masowym usunięciu rekordów). Sprawdzenie jest bezpieczne w każdej chwili: tylko czyta tabele i naprawia wyłącznie uszkodzone `MyISAM` i `Aria`.

---

## 3. Zapytanie

Karta wykonuje zapytania SQL i całe zrzuty bezpośrednio z panelu administratora, bez phpMyAdmin.

**Symbole zastępcze:**
W tekście zapytania można wpisywać symbole zastępcze zamiast prawdziwych nazw. Panel administratora podmienia je na wartości witryny przed parsowaniem i wykonaniem:
* `{prefix}` — prefiks tabel witryny (na przykład `port`).
* `{engine}` — silnik tabel z ustawień bazy (na przykład `InnoDB`).
* `{charset}` — kodowanie z ustawień bazy (na przykład `utf8mb4`).
* `{collate}` — metoda porównywania napisów z ustawień bazy (na przykład `utf8mb4_unicode_520_ci`).

**Przyciski działań:**
* **Sprawdź parsowanie** — pokazuje, na jakie bloki panel administratora podzieli tekst, i niczego nie wykonuje. To sprawdzenie nie szuka błędów SQL, dlatego każdy blok otrzymuje status „OK”.
* **Wykonaj operację** — wykonuje bloki po kolei.

**Jak panel administratora dzieli tekst.** Blok to jedno polecenie do średnika. Panel administratora rozumie ciągi w cudzysłowach, komentarze `--`, `#` i `/* */` oraz polecenie `DELIMITER`. Blok złożony z samych komentarzy jest pomijany. Niezamknięty cudzysłów lub niezamknięty komentarz `/*` zatrzymuje parsowanie. Panel administratora odpowiada wtedy `Unclosed quoted string in SQL input` lub `Unclosed block comment in SQL input` i niczego nie wykonuje.

**Wynik.** Nad formularzem pojawia się podsumowanie. Zawiera ono „Zapytanie do bazy danych” z nazwą bazy, „Tryb” („Sprawdzenie” albo „Wykonanie”), „Bloki”, „OK”, „Błędy” i „Status”. Pod nim jest tabela bloków z kolumnami „Nr”, „Typ”, „Tabela”, „Zapytanie” i „Status”. W kolumnie „Typ” jest pierwsze słowo polecenia (`SELECT`, `UPDATE`, `CREATE`…). W kolumnie „Tabela” jest tabela, na której działa polecenie, albo „Nie”, jeśli panel administratora jej nie rozpoznał. Długie zapytanie w kolumnie „Zapytanie” jest obcięte do 160 znaków, ale wykonuje się w całości. Blok z błędem ma w statusie kod i tekst błędu serwera. Wierszy zwróconych przez `SELECT` karta nie pokazuje. Widać tylko status bloku. Tekst zapytania zostaje w polu.

> [!CAUTION]
> Wykonanie zatrzymuje się na pierwszym bloku z błędem, podsumowanie podaje jego numer w wierszu „Blok zatrzymania”. Bloki przed nim są już wykonane i nie są cofane, bloki po nim nie zostały uruchomione.

Pustego zapytania żaden z przycisków nie wykonuje, a panel administratora odpowiada „Pole z tekstem jest puste!” Jeśli w tym czasie trwa inne uruchomienie zapytań, odpowiedź brzmi „Inne uruchomienie zapytań już trwa: poczekaj na jego koniec i uruchom zapytania ponownie.” Każde wykonanie i każdy jego blok są zapisywane w dzienniku `database.log`. Otwiera się go w dziale „Dzienniki” pod nazwą „Dziennik zmian bazy danych”.

### Przykłady zapytań

**1. Usuwanie nieaktywnych użytkowników (którzy nie logowali się od określonej daty):**
```sql
DELETE FROM `{prefix}_users` WHERE lastvis < "2020-02-29 18:15:00";
```

**2. Usuwanie spambotów według adresu IP ostatniej wizyty:**
```sql
DELETE FROM `{prefix}_users` WHERE ip = "193.201.225.104";
```

**3. Usuwanie „martwych kont” (zarejestrowali się, ale ani razu się nie zalogowali):**
```sql
DELETE FROM `{prefix}_users` WHERE lastvis IS NULL;
```

---

## Dla administratora serwera i programisty

System SLAED CMS korzysta z nowoczesnej warstwy abstrakcji bazy danych opartej na **PDO (PHP Data Objects)**. Główna logika jest zaimplementowana w klasie `Database` (`core/classes/pdo.php`).

### Przygotowane zapytania

Do ochrony przed wstrzykiwaniem SQL służy mechanizm przygotowanych zapytań (Prepared Statements). System obsługuje dwa rodzaje symboli zastępczych w metodzie `getSqlQuery()`:

* **Nazwane symbole zastępcze (`:name`):**
  ```php
  $db->getSqlQuery('SELECT * FROM '.PREFIX_DB.'_users WHERE id = :id', ['id' => 1]);
  ```
* **Pozycyjne symbole zastępcze (`?`):**
  ```php
  $db->getSqlQuery('SELECT * FROM '.PREFIX_DB.'_users WHERE id = ?', [1]);
  ```

Metoda `getSqlQuery()` nie podmienia symbolu zastępczego `{prefix}`. Rozumieją go karta „Zapytanie” i pliki SQL instalacji. W kodzie prefiks podaje stała `PREFIX_DB`.

### Wartości parametrów

Wartości parametrów trafiają na serwer oddzielnie od tekstu zapytania, dlatego nie mogą zmienić samego zapytania. Na potrzeby dziennika i debugowania system składa pełny tekst zapytania i zapisuje w nim wartości tak:
* **NULL** → SQL `NULL`.
* **Boolean** → `1` lub `0`.
* **Integer / Float** → liczba bez zmian.
* **String** → ciąg w cudzysłowie przez `PDO::quote()`, dane binarne — w zapisie szesnastkowym `0x…`.

### Błędy i dziennik

* **Kod błędu** — gdy zapytanie się nie powiedzie, baza zwraca kod SQLSTATE i tekst błędu (`PDOException`).
* **Dziennik błędów** — jeśli w dziale „Dzienniki” na karcie „Konfiguracja” włączono „Włączyć dziennik błędów?”, każde błędne zapytanie trafia do dziennika. Wpis przechowuje czas wykonania, typ zapytania, kod i tekst błędu oraz pełny tekst zapytania.
* **Pełny tekst zapytania** — na potrzeby debugowania system wstawia wartości parametrów do tekstu zapytania SQL. Takie zapytanie można skopiować i sprawdzić ręcznie.

### Czas zapytań

* **Pomiar** — witryna mierzy czas każdego zapytania z dokładnością do mikrosekund.
* **Podświetlenie** — w trybie debugowania lista zapytań strony podświetla na czerwono zapytania dłuższe niż 0,01 sekundy, a pozostałe na zielono.
