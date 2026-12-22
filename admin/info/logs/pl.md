# Dzienniki

Dział **„Dzienniki”** pokazuje, co działo się w systemie. Widać tu pliki dzienników z `storage/logs/`, wszystkie próby logowania i to, które dzienniki są prowadzone. Dział jest dostępny tylko dla administratora z pełnym dostępem.

---

## 1. Strona główna (pliki dzienników)

Każdy wiersz tabeli to jeden plik dziennika. Archiwa dzienników nie trafiają do tabeli.

* **Tytuł** — nazwa dziennika. Ikona `(i)` przed nią otwiera podpowiedź ze ścieżką do pliku.
* **Rozmiar** — rozmiar pliku z paskiem. Pasek pokazuje udział w limicie pliku z ustawień działu.
* **Data** — czas ostatniego zapisu do pliku.
* **Opcje** — przycisk z trzema kropkami rozwija działania:
  * **Pokaż** — otwiera dziennik (zob. „Podgląd dziennika”).
  * **Pobierz** — pobiera cały plik. Na początku nazwy pliku stoi dzisiejsza data.
  * **Usuwanie obiektu** — usuwa plik. Wiersz znika od razu, a działanie trafia na serwer po 10 sekundach. Do tego czasu cofa je przycisk „Cofnij” w powiadomieniu.

Usunięty dziennik system tworzy na nowo przy pierwszym nowym wpisie. Po usunięciu panel administratora odpowiada „Obiekt został pomyślnie usunięty.” Odpowiedź „Błąd” oznacza, że co najmniej jednego pliku nie udało się usunąć: już go nie ma albo serwer nie ma uprawnień do zapisu w `storage/logs/`.

**Zaznaczone.** Pole wyboru na końcu wiersza albo klawisz X na wierszu pod kursorem (kursor przesuwają J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Pod tabelą są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Działanie jest jedno — **Usuń** — i usuwa zaznaczone pliki dzienników.

Dzienniki leżą w `storage/logs/`, a nazwa pliku mówi, co jest w środku: `error_*.log` — to, czego system nie zdołał zrobić, pozostałe — to, co się wydarzyło.

| Dziennik | Plik | Co zawiera |
|---|---|---|
| Dziennik błędów dynamicznych, dziennik błędów statycznych i dziennik błędów bazy danych | `error_php.log`, `error_site.log`, `error_sql.log` | awarie programu z kontekstem żądania |
| Dziennik błędów plików | `error_file.log` | operacje na plikach, które się nie powiodły: brak dekodera, plik się nie usunął |
| Dziennik operacji na plikach | `file.log` | zdarzenia plikowe poniżej poziomu błędu, na przykład adres zewnętrzny odrzucony przez zasady przesyłania |
| Dziennik ataków, dziennik zabronionych działań | `hack.log`, `warn.log` | zatrzymane żądania i podejrzane wartości, które przeszły: wiersz podaje pole, a nie jego wartość |
| Dziennik przychodzących żądań | `request.log` | każde żądanie, dopóki jego zapis jest włączony w ustawieniach działu |
| Dziennik działań | `admin.log` | każda zmiana w panelu administratora i logowania administratorów |
| Dziennik logowań użytkowników | `user.log` | logowania do witryny |
| Dziennik OAuth | `oauth.log` | zdarzenia logowania przez Google i Microsoft: początek, błędy usługi, powiązanie i odłączenie, nowe konto |
| Dziennik zmian bazy danych | `database.log` | uruchomienia działu „Baza danych”: początek i wynik każdego bloku |
| Dziennik zmodyfikowanych plików | `filescan.log` | zmiany plików witryny wykryte przez zadanie `filescan` |
| Struktura plików | `filescan_tree.log` | migawka plików witryny, z którą porównuje następne sprawdzenie |

Każdy wpis trafia tylko do jednego pliku. Przepełniony dziennik trafia do archiwum obok siebie, `<nazwa>_<data>.log.zip` (albo `.gz`, `.bz2`, bez programu archiwizującego — `.log.bak`); „Struktura plików” jest przepisywana w całości przy każdym sprawdzeniu.

> [!NOTE]
> Dzienniki błędów, ataków, zabronionych działań i operacji na plikach zapisują kontekst żądania — adres, pola GET i POST. Wartości pól, których nazwa zawiera `pass`, `pwd`, `secret`, `token`, `key` albo `code`, są zastępowane oznaczeniem `[masked]`. Tak samo jest traktowany ciąg zapytania w adresie i w refererze. Nazwy pól zostają, więc incydent można przeanalizować na podstawie dziennika, a hasło ani jednorazowy kod do niego nie trafią. Dziennik przychodzących żądań (`request.log`) jest zapisywany tak samo. Z cookies i sesji zostają w nim tylko nazwy. Dzienniki działań, logowań, OAuth, bazy danych i zmodyfikowanych plików przechowują tylko adres IP, metodę, URL, referer i przeglądarkę żądania, bez pól formularza. Dlatego nie trafia do nich ani tekst bloku lub wiadomości, ani zrzut bazy. Hasło wpisane przy logowaniu nie jest zapisywane nigdy.

### Podgląd dziennika

„Pokaż” otwiera dziennik w tabeli, najnowsze wpisy na górze, ze stronicowaniem. Nad tabelą stoi nazwa dziennika. Kolumny zwykłego dziennika to „Data”, „Poziom”, „Wiadomość” i „Adres IP”. Długa wiadomość jest przycięta, w całości otwiera ją ikona w komórce. Filtry:

* **Poziom** — wpisy od wybranego poziomu wzwyż. Na przykład „≥ warning” pokazuje warning, error i critical. Poziomy rosnąco — debug, info, notice, warning, error, critical. Dziennik błędów plików ma na liście tylko error i critical.
* **Adres IP** — wpisy jednego adresu. Adresu wpisanego z błędem filtr nie stosuje.
* **Data od** i **Data do** — dni okresu, oba włącznie.

Jeśli żaden wpis nie spełnia warunków filtra, tabela pokazuje „Nic nie znaleziono”. Wiersz w innym formacie nie trafia do tabeli. Archiwa dziennika nie są odczytywane. „Struktura plików” otwiera się jako tekst. Tak samo otwiera się plik `.log`, którego nie ma w tabeli powyżej. Na liście stoi pod własną nazwą.

Dziennik działań pokazuje czas, poziom, administratora, moduł, działanie, obiekt, IP i wynik. Administrator jest podany nazwą i numerem konta. Działanie jest nazwane jednym ze słów „Dodaj”, „Zapisz”, „Usuń”, „Status”, „Kolejność”, a przy logowaniu jest to „Logowanie”. Pozostałe działania stoją pod nazwą systemową operacji. Wynik stoi na końcu i jest ikoną, a słowo pokazuje podpowiedź. Zielony znacznik wyboru — wykonano. Zegar — niezakończone. Czerwony krzyżyk — odrzucono. Szary przekreślony okrąg — wpis nie ma wyniku. Do wspólnych filtrów dziennik działań dodaje własne:

* **Typ** — „Działania”, „Logowania” albo „Wszystkie”. Domyślnie otwierają się działania, logowania administratorów — po wybraniu.
* **Moduł** — zmiany jednego działu panelu administratora.
* **Status** — „Wykonano”, „Odrzucono” (procedura obsługi zwróciła błąd) albo „Niezakończone” (formularz pokazano ponownie, odpowiedzi nie było); dla logowań — ich wynik.

Dziennik prowadzą wszystkie działy panelu administratora, także działy modułów zainstalowanych później. Obiekt to numer wpisu, a przy działaniu zbiorczym — pierwszy numer i liczba pozostałych; tytuł i poprzednie wartości nie są zapisywane. Zmiany poza panelem administratora — szybka edycja na witrynie, konektor API, zaplanowane zadania, instalacja i aktualizacja — tu nie trafiają.

Dziennik jest jeden dla całego panelu administratora. Działania jednego działu wybiera filtr **Moduł**. Dzienniki widzi tylko administrator z pełnym dostępem.

---

## 2. Logowania

Wszystkie próby logowania do witryny i do panelu administratora, hasłem i przez usługę zewnętrzną, są przechowywane w tabeli bazy danych, a nie tylko w pliku. Karta pokazuje je w tabeli, najnowsze na górze. Kolumny: „Data”, „Profil”, „Rola”, „Typ”, „Adres IP”, „Przeglądarka” i „Status”. Filtry:

* **Profil Nr** — numer konta.
* **Rola** — „Administrator” dla logowań do panelu administratora albo „Użytkownik” dla logowań do witryny.
* **Status** — wynik próby, jeden z trzech poniżej.
* **Typ** — sposób logowania: „Hasło” albo „Usługa zewnętrzna”.
* **Data od** i **Data do** — dni okresu, oba włącznie.

Wyniki próby:

* **Zalogowano**;
* **Błędna nazwa lub hasło**;
* **Zatrzymane przez zabezpieczenie** — captcha z limitem prób albo nieaktualny formularz odmówiły przed sprawdzeniem hasła.

W tabeli wynik stoi na końcu i jest ikoną. Zielony znacznik wyboru — zalogowano. Czerwony krzyżyk — błędna nazwa lub hasło albo zatrzymano przez ochronę. Słowo pokazuje podpowiedź. Kolumna **Rola** mówi, czy to administrator, czy użytkownik. Kolumna **Przeglądarka** podaje przeglądarkę i system, a pełny identyfikator przeglądarki pokazuje podpowiedź. Jeśli żaden wpis nie spełnia warunków filtra, tabela pokazuje „Nic nie znaleziono”.

Próba z nazwą, której nie ma, jest zapisywana bez konta i widać ją tylko tutaj. Użytkownik widzi swoje logowania w profilu, w części „Dziennik logowań”. Tabela jest prowadzona zawsze, niezależnie od przełączników dzienników; wpisy starsze niż 90 dni usuwa codzienne zadanie `cachegc`. Liczba nieudanych logowań do panelu administratora w monitoringu też pochodzi stąd.

---

## 3. Konfiguracja

Ustawienia są przechowywane w `config/security.php`.

* **Maksymalny rozmiar plików statystyki, w bajtach** — limit, po którego przekroczeniu dziennik trafia do archiwum, i pełny pasek w tabeli na karcie głównej.
* **Włączyć dziennik błędów?** — błędy PHP w `error_php.log`, błędy zapytań do bazy w `error_sql.log` i odpowiedzi witryny z błędem w `error_site.log`. Awarie poszczególnych podsystemów, na przykład mapy strony albo typów treści, trafiają do `error_site.log` także przy wyłączonym przełączniku.
* **Prowadzić statystyki ataków?** — dziennik ataków `hack.log`.
* **Prowadzić statystyki zabronionych działań?** — dziennik `warn.log`.
* **Prowadzić statystyki wszystkich napływających informacji?** — dziennik przychodzących żądań `request.log`. Szybko rośnie, dlatego włączaj go na czas analizy.
* **Prowadzić dziennik działań i logowań administratorów?** — dziennik działań `admin.log`.
* **Prowadzić statystyki logowań użytkowników?** — dziennik `user.log`.

Dzienniki błędów plików, operacji na plikach, OAuth i zmian bazy danych są prowadzone zawsze, nie mają przełącznika.

Przycisk „Zapisz” zapisuje ustawienia, a panel administratora odpowiada „Zmiany zostały pomyślnie zapisane.” Jeśli formularz jest nieaktualny, panel administratora odpowiada „Niezgodność tokena bezpieczeństwa!” Otwórz kartę jeszcze raz i spróbuj ponownie. Jeśli pliku ustawień nie udało się zapisać, panel administratora odpowiada „Wystąpił błąd podczas zapisu pliku!” Sprawdź uprawnienia do `config/security.php`. O błędnych uprawnieniach do tego pliku ostrzega też wiersz nad formularzem. Odpowiedź „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” oznacza, że przerwany zapis trzeba przywrócić. Otwórz dział „Konfiguracja” i kliknij link „Przywróć konfigurację” w takim samym ostrzeżeniu.

Czego tu nie ma: wiadomości o atakach ustawia się w dziale „Bezpieczeństwo”, dziennik zmodyfikowanych plików — w formularzu zadania `filescan` w dziale „Harmonogram zadań”. Tabeli dziennika logowań nie można wyłączyć.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole otrzymuje wartość domyślną, 1048576 bajtów (1 MB).

| Pole | Od | Do |
| --- | --- | --- |
| Maksymalny rozmiar plików statystyki, w bajtach | 1024 | 1073741824 |
