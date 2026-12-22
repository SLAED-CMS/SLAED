# Harmonogram zadań

Dział **„Harmonogram zadań”** wykonuje zadania witryny w tle według harmonogramu. Są to dostarczanie poczty, wysyłki, zaplanowana publikacja materiałów, sprawdzanie zewnętrznych źródeł, mapa strony, kopie zapasowe, kontrola plików i czyszczenie pamięci podręcznej. Można też dodać własne zadania — Harmonogram zadań będzie wywoływał podany adres według harmonogramu.

> [!TIP]
> Harmonogram zadań działa na dwa sposoby: przez prawdziwy Cron serwera albo jako pseudo-cron, gdy zadania uruchamiają wizyty odwiedzających. Prawdziwy Cron jest bardziej niezawodny; pseudo-cron jest potrzebny, jeśli na hostingu go nie ma. Szczegóły — w sekcji 4.

---

## 1. Strona główna (lista zadań)

Tabela wszystkich zadań posortowana według priorytetu.

* **Tytuł** — nazwa zadania. Ikona `(i)` przed nią otwiera podpowiedź. Są w niej klucz zadania, typ, stan, harmonogram, ostatnie uruchomienie, ostatnie udane uruchomienie i następne uruchomienie. Po nich następują wyzwalacz (`cron`, `pseudo` albo `manual`), czas trwania w sekundach, liczba błędów z rzędu i komunikat ostatniego uruchomienia.
* **Start** — kiedy zadanie będzie gotowe do uruchomienia według harmonogramu.
* **Priorytet** — w jakiej kolejności są wykonywane zadania gotowe do uruchomienia jednocześnie: im mniejsza liczba, tym wcześniej.
* **Wykonanie** — w nagłówku ikona zegara ze strzałką, w wierszu — ikona wyniku ostatniego uruchomienia, słowo — w podpowiedzi:
  * Szary przekreślony okrąg, `Oczekuje` — zadanie jeszcze się nie uruchamiało albo czeka na swój czas.
  * Zielony znacznik wyboru, `Tak` — ostatnie uruchomienie zakończyło się powodzeniem.
  * Czerwony krzyżyk, `Nie` — ostatnie uruchomienie zakończyło się błędem. Tekst błędu — w podpowiedzi.
  * Zegar, `Działa` — zadanie działa właśnie teraz. Dopóki się nie zakończy, nie uruchomi się drugi raz.
  * Czerwony krzyżyk, `Awaria` — proces się zakończył, nie zwalniając zadania w zwykły sposób (restart PHP-FPM, zerwanie połączenia, błąd krytyczny). Zadanie **nie pozostaje zablokowane na zawsze**, ponieważ blokada znika razem z procesem. Następne uruchomienie samo uporządkuje stan. Przycisk **Odblokuj** robi to od razu i odmówi, jeśli zadanie naprawdę jest wykonywane.
  * Szary przekreślony okrąg, `Wyłączone` — procedura obsługi zadania odmówiła pracy, ponieważ potrzebna funkcja jest wyłączona. Tak odpowiadają tworzenie kopii zapasowych, wyłączone w formularzu swojego zadania, i kontrola plików, dopóki w jej formularzu jest wyłączone pole „Prowadzić statystyki modyfikacji plików?” Tak samo odpowiadają sprawdzanie aktualizacji przy wyłączonym codziennym sprawdzaniu i zadanie modułu, dopóki moduł jest wyłączony.
* **Status** — ikona w nagłówku i w wierszu: zielony znacznik wyboru — zadanie jest włączone, szary przekreślony okrąg — wyłączone.
* **Opcje** — przycisk z trzema kropkami rozwija działania:
  * **Edytuj** — formularz zadania (sekcja 3).
  * **Uruchom** — wykonuje zadanie teraz, nie czekając na harmonogram. Pozycja jest dostępna tylko wtedy, gdy zadanie ma zezwolenie na ręczne uruchomienie. Uruchamia się także wyłączone zadanie. Po powodzeniu panel odpowiada „Zmiany zostały pomyślnie zapisane.”, w przeciwnym razie pokazuje komunikat zadania. Komunikaty zadań są po angielsku. Najczęstsze:

    | Komunikat | Co oznacza |
    |---|---|
    | `Scheduler is disabled` | Harmonogram zadań jest wyłączony parametrem `active` (sekcja 4) |
    | `Job is already running` | Zadanie jest już wykonywane, poczekaj na jego zakończenie |
    | `Database backup is disabled in the form of this job` | W formularzu zadania jest wyłączone „Automatyczne kopiowanie bazy danych?” |
    | `File scan is disabled in the form of this job` | W formularzu zadania jest wyłączone „Prowadzić statystyki modyfikacji plików?” |
    | `The daily update check is switched off` | W dziale „Aktualizacje” jest wyłączone codzienne sprawdzanie |
  * **Odblokuj** — porządkuje zadanie w stanie `Awaria`. Panel odpowiada „Blokada Harmonogramu zadań usunięta.” Jeśli zadanie działa, odpowiada „Działa” i niczego nie zmienia. Odpowiedź „Błąd: …/storage/logs/scheduler” oznacza, że witryna nie mogła zapisać stanu zadania. Nadaj PHP prawo zapisu do tego folderu i spróbuj ponownie.
  * **Usuń** — tylko przy zadaniach własnych. Systemowych nie można usunąć.

**Zaznaczone.** Pole wyboru na końcu wiersza albo klawisz X na wierszu pod kursorem (kursor przesuwają J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Na dole tabeli są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Pole wyboru mają tylko zadania własne. Działanie jest jedno — **Usuń**.

> [!WARNING]
> Nad tabelą mogą być pomarańczowe ostrzeżenia: wyłączone jest automatyczne tworzenie kopii zapasowej bazy danych albo rejestrowanie skanowania plików. Dopóki są wyłączone, zadania `dbbackup` i `filescan` nie będą działać. Link w ostrzeżeniu prowadzi do formularza tego zadania, w którym włącza się parametr (sekcja 3).

> [!NOTE]
> Lampka strony głównej pokazuje sygnał „Harmonogram zadań” na żółto, gdy włączone zadanie spóźnia się o ponad godzinę. Obok widnieje „opóźnione: N” — liczba takich zadań.

---

## 2. Zadania systemowe

Zadania systemowe są wbudowane w silnik i domyślnie włączone. Ich klucza nie można zmieniać — po nim silnik znajduje procedurę obsługi. Zadania systemowego nie można usunąć, ale można je wyłączyć, zmienić mu tytuł, harmonogram, priorytet, maksymalny czas wykonania i zezwolenie na ręczne uruchomienie.

| Zadanie | Klucz | Harmonogram | Priorytet |
|---|---|---|---|
| Newsletter | `newsletter` | co 5 minut | 1 |
| File scan | `filescan` | 03:00 | 2 |
| Sitemap | `sitemap` | 03:15 | 3 |
| Database backup | `dbbackup` | 03:30 | 4 |
| Cache cleanup | `cachegc` | 03:45 | 5 |
| Node publication | `nodepublish` | co minutę | 6 |
| Node sync | `nodesync` | co 5 minut | 7 |
| Mail delivery | `maildrain` | co 5 minut | 8 |
| Server monitor sample | `monitor` | co minutę | 9 |
| Self-check | `selfcheck` | co godzinę, w 20. minucie | 10 |
| Update check | `updatecheck` | raz na dobę, o porze własnej dla każdej witryny | 11 |

* **Newsletter** — prowadzi kampanie wysyłek: porcjami przekształca odbiorców w wiadomości, pilnuje partii próbnej i odsetka odrzuceń. Same wiadomości dostarcza `maildrain`.
* **File scan** — kontrola integralności i bezpieczeństwa plików. Działa tylko wtedy, gdy w jego formularzu jest włączone rejestrowanie. Tam też są lista wykluczeń i wiadomość o zmianach (sekcja 3). Foldery `storage` i `node_modules` kontrola pomija zawsze.
* **Sitemap** — buduje mapę strony `public/sitemap.xml`. Jeśli adresów jest więcej niż 50000, budowane są pliki `sitemap-N.xml` i `sitemap.xml` jako ich indeks. Działa tylko wtedy, gdy w dziale *„Mapa strony”* jest włączone automatyczne generowanie i aktualizowanie pliku mapy (w pakiecie jest włączone). Mapa jest budowana nie częściej niż co odstęp między aktualizacjami, ustawiony tam w godzinach. Pominięte uruchomienie zostawia na liście `Oczekuje`. Ręczne uruchomienie z panelu buduje mapę zawsze. Jeśli dla mapy nie wybrano żadnego modułu ani żadnego typu treści, zadanie odpowiada `Wyłączone` i nie rusza gotowej mapy. Do mapy trafia tylko to, co jest otwarte dla gościa. Zamknięte sekcje i tematy forum oraz materiały Node niedostępne dla gościa nie są do niej włączane. Po każdej zbudowanej mapie zadanie zapisuje w `public/robots.txt` wiersz `Sitemap:` z pełnym adresem mapy.
* **Database backup** — tworzenie kopii zapasowej bazy danych. Działa tylko wtedy, gdy w jego formularzu jest włączone automatyczne kopiowanie (sekcja 3). Szczegóły, ustawienia i przywracanie — w sekcji 6.
* **Cache cleanup** — usuwa ze `storage/cache` sparsowaną treść i skompilowane szablony, ale tylko pliki, które nie były nadpisywane dłużej niż dobę. Świeże wpisy zostają. Przy okazji zadanie usuwa wpisy o logowaniach starsze niż 90 dni. Przy wyłączonym czyszczeniu folder rośnie bez ograniczeń. Przycisk „Wyczyść” okna „Pamięć podręczna” w dziale *„Konfiguracja” → „Optymalizacja”* to inna operacja. Usuwa ona wszystko bez względu na wiek.
* **Node publication** — kończy zaplanowane publikacje Node: gdy nadeszła data publikacji materiału, przyznaje autorowi punkty za publikację. Dla odwiedzających materiał staje się widoczny według daty sam, bez tego zadania; zadanie odpowiada tylko za przyznawanie punktów, a punkty nie są przyznawane dwa razy przy powtórzeniu. W jednym uruchomieniu obsługuje nie więcej publikacji, niż podaje pole **Elementów na uruchomienie** (domyślnie 50, maksymalnie 500); pozostałe poczekają na następne uruchomienie.
* **Node sync** — sprawdza zewnętrzne źródła Node, którym nadszedł termin sprawdzenia. W jednym uruchomieniu odpytuje najwyżej tyle źródeł, ile podaje pole **Elementów na uruchomienie** (domyślnie 10, maksymalnie 50).
* **Mail delivery** — przetwarza wspólną kolejkę poczty i przekazuje wiadomości do transportu. Witryna **nie wysyła wiadomości w trakcie żądania**. Każda wiadomość najpierw trafia do kolejki, czy to rejestracja, odzyskiwanie hasła, powiadomienie, czy wysyłka. W tym samym uruchomieniu zadanie czyta skrzynkę zwrotów, jeśli w ustawieniach poczty podano jej serwer POP3.
* **Self-check** — sprawdza, czy z sieci jest dostępny tylko folder `public/`. W katalogu głównym projektu i w folderach `storage/`, `config/`, `uploads/` i `admin/info/` leży plik kontrolny `check.txt` z losową treścią. Zadanie pobiera każdy z nich przez adres witryny i porównuje odpowiedź z plikiem. Kod odpowiedzi nie ma znaczenia — decyduje tylko treść. Wynik dla każdego miejsca to „zamknięty”, „otwarty” albo „nie wiadomo”, jeśli witryna nie odpowiedziała. Przy wyniku „otwarty” albo „nie wiadomo” zadanie kończy się niepowodzeniem, a strona główna panelu i dział *„Bezpieczeństwo”* pokazują ostrzeżenie z adresami. Jeśli ostatni wynik jest starszy niż doba — na przykład Harmonogram zadań się zatrzymał — jest uznawany za brakujący, a panel ostrzega, że świeżego wyniku nie ma. Brakujący plik kontrolny zadanie tworzy od nowa.
* **Update check** — raz na dobę pyta slaed.net o nową wersję; co dokładnie jest wysyłane i jak wyłączyć sprawdzanie — w pomocy działu *„Aktualizacje”*. Minutę doby wyznacza identyfikator instalacji, dlatego każda witryna ma własną, a witryny jednego hostingu nie przychodzą do mastera jednocześnie. Instalator sam wpisuje ją do harmonogramu. Witryna skopiowana pod inny adres dostaje nowy identyfikator i nową minutę. Jeśli codzienne sprawdzanie jest wyłączone w ustawieniach działu, zadanie odpowiada „Wyłączone”, a przycisk **Szukaj aktualizacji** na stronie działu nadal działa.
* **Server monitor sample** — raz na minutę pobiera wskaźniki serwera, aby historia biegła także bez otwartego panelu. To ta sama migawka, którą czytają kokpit strony głównej, „Monitoring” i moduł „Prezentacja”. Jeśli odpytywanie panelu pobrało wskaźniki wcześniej, niż upłynął odstęp „Bloki na żywo panelu”, zadanie bierze jego migawkę. Jeśli migawka jest opóźniona względem tego odstępu o ponad minutę, zadanie kończy się błędem, ponieważ wskaźniki się nie odświeżają. Dopóki migawek nie ma, „Prezentacja” pokazuje tylko to, co jest dostępne dla strony publicznej — bez liczby rdzeni i czasu pracy serwera.

Moduł może dodać do listy własne zadania systemowe. Dopóki moduł jest wyłączony, takie zadanie odpowiada `Wyłączone`.

> [!IMPORTANT]
> Jeśli `maildrain` jest wyłączone albo się nie uruchamia, **cała wychodząca poczta witryny się zatrzymuje** i gromadzi w kolejce. Stan kolejki widać w dziale *„Poczta” → karta „Kolejka”*; transport, szybkość i ponowienia ustawia się tamże, na karcie *„Transport”*.

> [!IMPORTANT]
> Dopóki zainstalowany kod jest nowszy niż ostatni znacznik kroków bazy danych, witryna jest zamknięta, a **Harmonogram zadań milczy**. Pseudo-cron i wywołanie z Crona dostają odpowiedź 503, żadne zadanie nie startuje. Harmonogram zadań sam ożywa, gdy tylko w trybie lekkim panelu zostaną wykonane kroki bazy — szczegóły w pomocy działu *„Aktualizacje”*.

> [!IMPORTANT]
> Tak samo Harmonogram zadań **milczy przez cały czas instalacji aktualizacji** z panelu i każdego jej wycofania — dopóki istnieje plik `storage/update/client/apply.lock`. Pseudo-cron i Cron dostają 503, sam panel jest na ten czas również zamknięty, a uruchomienie rozpoczęte z pominięciem punktów wejścia samo odmawia. Gdy tylko instalacja albo wycofanie się zakończy i plik zostanie usunięty, Harmonogram zadań działa jak zwykle.

> [!NOTE]
> Ciężkie nocne zadania są celowo rozłożone w czasie, aby szły jedno po drugim, a nie jednocześnie.

---

## 3. Dodawanie i edycja

Karta **„Dodaj”** tworzy zadanie własne; pozycja **Edytuj** w menu otwiera ten sam formularz dla istniejącego.

* **Klucz zadania** — unikalna nazwa z małych liter łacińskich, na przykład `mycustomtask`, do 32 znaków. W istniejącym zadaniu pole jest zablokowane.
* **Tytuł** — nazwa zadania w tabeli, do 100 znaków.
* **Typ** — `Własny` albo `Systemowy`; jest pokazywany, ale nie da się go wybrać. Nowe zadanie jest zawsze własne.
* **Docelowy URL** — *tylko w zadaniach własnych.* Adres do 255 znaków, który Harmonogram zadań pobiera metodą GET, czekając do 15 sekund. Adres względny jest liczony od adresu głównego witryny. Odpowiedź z kodem 400 i wyższym, tak jak brak odpowiedzi, jest uznawana za błąd. Żądanie idzie z agentem `SLAED/<wersja> (Scheduler)`, a witryna SLAED go nie liczy.
* **Systemowy** — *tylko w zadaniach systemowych.* Procedura obsługi w silniku; nie można jej zmienić.
* **Harmonogram** — format Cron: `minuta godzina dzień miesiąc dzień_tygodnia`.
  * `0 2 * * *` — codziennie o 02:00;
  * `*/5 * * * *` — co 5 minut;
  * `0 3 * * 1` — w poniedziałki o 03:00.

  W polu dozwolone są liczba, `*`, lista po przecinku (`1,15`), zakres (`1-5`) i krok (`*/5`). Nazwy miesięcy i dni tygodnia nie są przyjmowane. Dzień tygodnia zapisuje się liczbą od 0 do 7, niedziela to i 0, i 7. Jeśli podano i dzień miesiąca, i dzień tygodnia, zadanie uruchamia się w każdym z nich. W formularzu nowego zadania jest `*/5 * * * *`.
* **Elementów na uruchomienie** — *tylko w `nodepublish` i `nodesync`.* Ile wpisów zadanie obsługuje w jednym uruchomieniu; wartości spoza dozwolonego zakresu formularz nie zapisze.
* **Automatyczne kopiowanie bazy danych?** i **Maksymalny wiek kopii zapasowej, w dniach** — *tylko w `dbbackup`.* Pierwsze pozwala zadaniu działać. Drugie ustala, od jakiego wieku ostatnia kopia zapala żółty sygnał „Kopia zapasowa” w lampce strony głównej (domyślnie 7). Sygnał jest żółty także przy wyłączonym kopiowaniu, a czerwony — gdy nie ma ani jednej kopii. Dopóki włączone zadanie ani razu się nie uruchomiło, sygnał zamiast czerwonego podaje „czeka na pierwsze uruchomienie”.
* **Prowadzić statystyki modyfikacji plików?**, **Lista wykluczeń do kontroli struktury plików** i **Informować o modyfikacji plików przez E-Mail?** — *tylko w `filescan`.* Pierwsze pozwala zadaniu działać. Na liście jest po jednej ścieżce względnej w wierszu. Podaj foldery (na przykład `.git/` albo `vendor/`), aby kontrola nie traciła czasu na dziesiątki tysięcy plików zależności. Do każdej ścieżki formularz sam dopisuje `/` na końcu, a wiersz z `..` odrzuca. Te wartości są przechowywane w `config/security.php`.
* **Priorytet** — kolejność wśród zadań gotowych do uruchomienia jednocześnie. Im mniejsza liczba, tym wcześniej. Każde zadanie ma **własny** priorytet, dlatego zadania z już zajętym numerem formularz nie zapisze. W formularzu nowego zadania jest 100.
* **Maks. czas wykonania, sek.** — dla większości zadań to wskazówka, a nie ograniczenie: Harmonogram zadań nie przerywa działającego zadania, ponieważ PHP nie potrafi zatrzymać cudzego procesu. Zadanie, które przekroczyło wskazówkę, wykonuje się dalej i nie pozwala uruchomić się ponownie; podpowiedź przy nazwie pokazuje wtedy czas od startu. Dla dwóch zadań pocztowych wartość działa:
  * w `maildrain` to okno przejęcia. Wiadomość przejęta przez uruchomienie, które w tym czasie się nie zakończyło, wraca do kolejki dla następnego uruchomienia. Przy uruchomieniu z wiersza poleceń to także limit czasu jednego uruchomienia.
  * w `newsletter` uruchomionym z wiersza poleceń to limit czasu jednego uruchomienia.

  Dla nowego zadania pole jest wypełniane wartością `lock_timeout` z `config/scheduler.php`.
* **Aktywować?** — pozwala wyłączyć zadanie bez usuwania go.
* **Zezwól na ręczny start** — czy pokazywać w menu pozycję **Uruchom**.

Pozostałe ustawienia wewnątrz zadania nie są pokazywane w formularzu. Na przykład to, które tabele kopiować i ile kopii przechowywać, ustawia się tylko w pliku (sekcja 6).

Formularz, który nie może zapisać zadania, pozostaje otwarty ze wszystkim, co wpisano, i podaje przyczynę u góry:

| Komunikat | Co poprawić |
|---|---|
| **„Klucz zadania to wyłącznie małe litery łacińskie.”** | w kluczu jest cyfra, wielka litera, spacja albo inny znak |
| **„Zadanie o kluczu … już istnieje”** | na karcie „Dodaj” wpisano klucz istniejącego zadania; zmienić je można tylko przez **Edytuj** na liście |
| **„Pole z tytułem/nazwą jest puste!”** | pusty tytuł |
| **„Docelowy URL zadania jest pusty lub nie jest adresem.”** | zadanie własne nie ma adresu, jest w nim spacja albo w adresie bezwzględnym nie ma hosta; adres względny zaczyna się od `/` |
| **„Harmonogram nie jest w formacie cron…”** | w harmonogramie nie ma pięciu pól albo wartość jest spoza zakresu |
| **„Elementów na uruchomienie: od 1 do …”** | limit `nodepublish` albo `nodesync` jest spoza zakresu |
| **„Priorytet … ma już zadanie …”** | numer priorytetu należy do innego zadania |

Po zapisie panel ponownie otwiera formularz tego zadania i odpowiada „Zmiany zostały pomyślnie zapisane.” Jeśli pliku ustawień nie udało się zapisać, odpowiada „Wystąpił błąd podczas zapisu pliku!” Wtedy sprawdź uprawnienia do `config/scheduler.php`, a w zadaniach `dbbackup` i `filescan` także do `config/security.php`. Odpowiedź „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” oznacza, że poprzedni zapis ustawień został przerwany. Dopóki nie zostanie przywrócony, formularz się nie zapisuje.

Usunięte zadanie własne znika razem z plikiem swojego stanu w `storage/logs/scheduler/`: zadanie dodane później pod tym samym kluczem zaczyna bez cudzej historii uruchomień.

---

## 4. Jak uruchamia się Harmonogram zadań

**W jednym wywołaniu Harmonogram zadań wykonuje wszystkie zadania, których czas nadszedł**, pojedynczo, w kolejności priorytetu, i każde nie więcej niż raz. Nowe zadanie się nie zaczyna, jeśli wywołanie zużyło już swój zapas czasu. Zapas wynosi 60 % wartości `max_execution_time` PHP, ale nie mniej niż 10 sekund. Bez ograniczenia wynosi 120 sekund. Pozostałe zadania wykona następne wywołanie. Zadanie, które w tej chwili wykonuje inny proces, jest pomijane, a wywołanie idzie dalej po liście.

Ręczne uruchomienie z panelu i wywołanie z parametrem `job` wykonują tylko jedno wskazane zadanie.

### Prawdziwy Cron

Punkt odbioru to `index.php?go=3&op=scheduler`. Przyjmuje **tylko POST**, a klucz jest przekazywany w treści żądania: klucz w adresie trafiłby do historii przeglądarki, dzienników serwera i nagłówka `Referer`.

Kolejność konfiguracji:

1. Otwórz plik `config/scheduler.php` przez FTP albo w menedżerze plików hostingu. Wpisz w parametr `token` długi losowy ciąg liter łacińskich i cyfr. To klucz, nikomu go nie pokazuj.
2. Usuń plik `config/local.php` albo zapisz dowolne ustawienia w panelu. W przeciwnym razie witryna działa według dawnych wartości, a Cron dostanie odpowiedź `denied`.
3. Dodaj wywołanie do Crona hostingu. Polecenie:

```bash
curl -sS -X POST https://example.com/index.php?go=3\&op=scheduler \
     -d "trigger=cron" \
     -d "token=TWOJ_KLUCZ"
```

Wiersz dla crontab, co minutę:

```
* * * * * curl -sS -X POST "https://example.com/index.php?go=3&op=scheduler" -d "trigger=cron" -d "token=TWOJ_KLUCZ" >/dev/null 2>&1
```

Parametr `trigger` przyjmuje dwie wartości: `cron` (wywołanie zewnętrzne ze statycznym kluczem) i `pseudo` (wywołanie ze strony witryny z kluczem sesji). Każda inna wartość, brakujący albo pusty klucz i żądanie metodą GET są odrzucane przed jakąkolwiek pracą. Parametr `job=klucz_zadania` wykonuje tylko to zadanie i tylko wtedy, gdy nadszedł jego czas.

Punkt odbioru odpowiada w formacie JSON. Pole `status` mówi, jak zakończyło się wywołanie:

| `status` | Co się stało |
|---|---|
| `denied` | żądanie zostało odrzucone, ponieważ to nie POST, `trigger` jest nieznany, klucz jest pusty albo błędny |
| `disabled` | Harmonogram zadań jest wyłączony parametrem `active` |
| `idle` | nie ma zadań gotowych do uruchomienia |
| `done` | zadania zostały wykonane, pole `jobs` wymienia każde z jego wynikiem |

Wywołanie z parametrem `job` odpowiada wynikiem jednego zadania: `success`, `failed`, `disabled`, `idle` albo `locked`, jeśli to zadanie wykonuje już inny proces. Dopóki instaluje się aktualizacja, zadanie się nie uruchamia, a jego wynik to `paused`.

Wywołanie Crona nie trafia ani do statystyk, ani do okna „Obserwacja”, ponieważ punkt odbioru odpowiada, zanim witryna policzy wizytę. Jego pracę pokazuje podpowiedź zadania, w której są ostatnie uruchomienie i wyzwalacz `cron`.

> [!IMPORTANT]
> Wywołanie linkiem (GET) z kluczem w adresie nie działa: klucz musi przychodzić metodą POST. W crontab musi być wiersz dokładnie w podanej postaci.

### Pseudo-cron

Jeśli pseudo-cron jest włączony, publiczna strona witryny po załadowaniu wysyła z przeglądarki odwiedzającego żądanie POST w tle do tego samego punktu odbioru z kluczem sesji. Takie żądanie jest wysyłane nie częściej niż raz na `trigger_cooldown` sekund i tylko wtedy, gdy jest zadanie gotowe do uruchomienia. Strony panelu administratora nie uruchamiają pseudo-crona.

Pseudo-cron wyłącza się sam, dopóki działa prawdziwy Cron. Jeśli wywołanie z `trigger=cron` wykonało zadanie nie dawniej niż `cron_timeout` sekund temu, strony niczego nie wysyłają. Gdy Cron przestanie przychodzić, po `cron_timeout` sekundach zadania znów będą uruchamiane przez wizyty. Ręczne uruchomienie z panelu i uruchomienie przez wizytę nie wpływają na to odliczanie.

> [!NOTE]
> Pseudo-cron zależy od odwiedzających: nie ma wizyt — nie ma uruchomień, a nocne zadania wykonają się przy pierwszej wizycie po swoim czasie.

### Parametry ogólne

Ustawia się je w pliku `config/scheduler.php`, na najwyższym poziomie sekcji `scheduler`:

| Parametr | Domyślnie | Znaczenie |
|---|---|---|
| `active` | `1` | `0` wyłącza Harmonogram zadań w całości: ani Cron, ani pseudo-cron, ani ręczne uruchomienie niczego nie wykonają |
| `pseudo` | `1` | `1` zezwala na pseudo-cron, `0` — uruchamianie tylko przez Cron i ręcznie |
| `token` | puste | klucz do wywołania przez Cron; dopóki jest pusty, wywołania z `trigger=cron` są odrzucane |
| `cron_timeout` | `600` | ile sekund po ostatnim wywołaniu przez Cron pseudo-cron milczy; nie mniej niż 60 |
| `trigger_cooldown` | `60` | nie częściej niż raz na tyle sekund strony witryny uruchamiają pseudo-cron; nie mniej niż 15 |
| `lock_timeout` | `1800` | wartość pola **Maks. czas wykonania** dla nowego zadania |

Witryna czyta te ustawienia ze złożonego pliku `config/local.php`. Po ręcznej edycji `config/scheduler.php` usuń `config/local.php` albo zapisz dowolne ustawienia w panelu, w przeciwnym razie Harmonogram zadań działa według dawnych wartości.

---

## 5. Wymaganie wobec serwera dla kopii zapasowych

Zrzuty bazy danych leżą w `storage/backup`. Katalog leży na poziomie projektu, poza katalogiem głównym dokumentów `public/`, dlatego serwer WWW nie wydaje go przy żadnej swojej konfiguracji.

> [!WARNING]
> Katalog główny dokumentów serwera musi wskazywać na `public/`. Jeśli hosting nie pozwala go zmienić i katalogiem głównym jest cały projekt, żądania do `public/` przekierowuje `.htaccess` na poziomie projektu. Działa to tylko w Apache i LiteSpeed z `mod_rewrite`. Bez tego modułu ten sam plik odmawia dostępu do wszystkiego.

---

## 6. Kopia zapasowa bazy danych

Zadanie `dbbackup` eksportuje **wybrane tabele** bazy danych do jednego sprawdzonego pliku. Sformułowanie jest celowe: to nie jest kopia całej bazy. Widoki, wyzwalacze, zdarzenia i procedury składowane nie są zapisywane, dlatego przywrócony zostanie dokładnie zadeklarowany zestaw tabel i nic ponad niego.

### Co się dzieje w jednym uruchomieniu

1. Sprawdzane są ustawienia, dostępność archiwizatora, katalog `storage/backup` i uprawnienia użytkownika bazy danych. Wszystko, co może się nie udać, jest sprawdzane **przed** pojawieniem się pierwszego bajtu wyjścia.
2. Dane są czytane w jednej spójnej transakcji, dlatego zrzut odzwierciedla bazę w jednym momencie, a nie „w miarę czytania”.
3. Plik jest zapisywany do tymczasowego podkatalogu, utrwalany na dysku, liczona jest jego suma kontrolna.
4. Archiwum jest rozpakowywane z powrotem i porównywane z pierwotną sumą — czyli sprawdzane jest nie „archiwum utworzone”, lecz „archiwum rozpakowuje się do tego samego”.
5. Gotowy plik jest publikowany w `storage/backup` tak, że istniejący plik **nigdy** nie jest zastępowany.
6. Stosowany jest okres przechowywania, usuwany jest tymczasowy podkatalog.

Jeśli awaria nastąpi przed publikacją, plik w ogóle się nie pojawi, a zadanie zgłosi błąd. Jeśli awaria nastąpi po publikacji (na przykład nie udało się usunąć starego archiwum), gotowa kopia zostaje na miejscu, a przyczyna trafia do komunikatu zadania. Sprawdzonej kopii zapasowej nie wyrzuca się z powodu nieudanego sprzątania.

### Nazwa pliku

```
<baza>_<RRRR-MM-DD_GG-MM-SS>_<8 znaków>.sql.zip
```

Losowe 8 znaków to ochrona przed odgadnięciem nazwy, a nie gwarancja: gwarancję daje sam sposób publikacji. Rozszerzenie `.sql` jest zawsze, a `.zip`, `.gz` albo `.bz2` jest dopisywane po nim, jeśli włączona jest kompresja.

### Ustawienia zadania

Parametry kopii zapasowej ustawia się tylko w pliku `config/scheduler.php`, w sekcji `jobs → dbbackup → settings`. Tak jak przy parametrach ogólnych, po ręcznej edycji usuń `config/local.php` albo zapisz dowolne ustawienia w panelu.

| Parametr | Domyślnie | Znaczenie |
|---|---|---|
| `include` | `*` | które tabele uwzględnić; wzorce po przecinku, `*` — dowolny ciąg znaków, `?` — jeden znak |
| `exclude` | `ipb_*` | które wykluczyć; wykluczenie jest zawsze silniejsze od uwzględnienia |
| `schemaonly` | `MRG_MyISAM,MERGE,HEAP,MEMORY` | silniki, w których zapisywana jest tylko struktura, bez wierszy |
| `compress` | `auto` | `auto`, `zip`, `gz`, `bz2` albo `none`. Wartość `auto` bierze pierwszy dostępny na serwerze, w kolejności `zip`, `gz`, `bz2`. Bez nich plik pozostaje nieskompresowany |
| `keep` | `0` | ile ostatnich kopii przechowywać; `0` — przechowywać wszystkie |
| `allow_incomplete` | `0` | czy zezwolić na niepełną kopię (zob. niżej) |

> [!IMPORTANT]
> Domyślnie `keep = 0`, czyli kopie **nie są nigdy usuwane**, a katalog rośnie każdej nocy. Ustaw na przykład `7`, aby zostawało tylko siedem ostatnich. Okres przechowywania liczy wszystkie kopie w katalogu bez względu na to, według jakiego schematu nazwano plik.

Wzorce są porównywane z pełną nazwą tabeli. We wzorcu dozwolone są litery łacińskie, cyfry i znaki `_`, `$`, `-`, `*`, `?`. Znak `^` na początku wzorca (`^ipb_*`) jest niedozwolony i odrzucany z wyraźnym komunikatem — do wykluczania tabel używaj `exclude`.

### Kiedy zadanie celowo odmówi pracy

Kopia zapasowa, która po cichu straciła część bazy, jest gorsza od braku kopii, dlatego zadanie się zatrzymuje, a nie „robi, co może”:

* Pod wzorce trafił widok, na wybranej tabeli jest wyzwalacz albo w bazie jest zdarzenie, procedura lub funkcja — ich to zadanie nie zapisuje. Na taką kopię można zezwolić parametrem `allow_incomplete = 1`. Wtedy przebieg zakończy się powodzeniem, ale wynik zostanie oznaczony jako niepełny, a pominięte obiekty zostaną wymienione z nazwy.
* Klucz obcy odwołuje się do tabeli spoza wybranego zestawu — takiej kopii nie można przywrócić do działającej bazy.
* Tabela używa silnika, dla którego spójna migawka jest niemożliwa, czyli dowolnego poza InnoDB, a ten silnik nie jest podany w `schemaonly`.
* Pod wzorce `include` i `exclude` nie trafiła żadna tabela.
* W ustawieniach zadania jest nieznany parametr albo niedozwolona wartość.
* Katalogu `storage/backup` nie można utworzyć, nie można do niego zapisywać albo jego system plików nie obsługuje twardych dowiązań.
* Użytkownikowi bazy danych brakuje uprawnień, aby **dowieść** braku obiektów (zob. niżej).
* Schemat tabel zmienił się w trakcie eksportu.
* Zażądano kompresji, której nie ma na serwerze.

### Uprawnienia użytkownika bazy danych

Pusta lista wyzwalaczy na serwerze oznacza dwie różne rzeczy: „wyzwalaczy nie ma” i „ten użytkownik ich nie widzi”. Po samej liście nie da się ich odróżnić, dlatego zadanie najpierw sprawdza uprawnienia i odmawia pracy, jeśli nie mogłoby zobaczyć obiektów.

| Co trzeba zobaczyć | Wystarczy dowolne z |
|---|---|
| tabele, kolumny, indeksy, widoki | `SELECT` na cały serwer albo na bazę |
| wyzwalacze | `TRIGGER` na cały serwer albo na bazę |
| zdarzenia | `EVENT` na cały serwer albo na bazę |
| procedury i funkcje | `SELECT` na cały serwer; albo `SHOW_ROUTINE` (MySQL 8.0.20+); albo `CREATE ROUTINE`, `ALTER ROUTINE` lub `EXECUTE` |

Zwróć uwagę: samo `SELECT` na bazę **nie wystarcza** dla wyzwalaczy, zdarzeń i procedur — serwer po cichu zwróci pustą listę. Obsługiwane są MySQL 8.0 i nowsze oraz MariaDB 10.4 i nowsze; w starszych wersjach zadanie to zgłosi i nie będzie zgadywać.

Jeśli uprawnienia nadano przez rolę, musi ona być aktywna w sesji połączenia — uprawnienia nieaktywnej roli się nie liczą.

### Jak przywrócić kopię

Rozpakuj archiwum i zastosuj plik zwykłym klientem:

```bash
unzip slaed_2026-08-03_13-41-10_a4312a12.sql.zip
mysql -u UZYTKOWNIK -p NAZWA_BAZY < dump.sql
```

Przywracać najlepiej do **pustej** bazy: plik zawiera `DROP TABLE` przed każdą tabelą i nadpisze tabele o tych samych nazwach. Zrzut sam wyłącza sprawdzanie kluczy obcych na czas ładowania i przywraca ustawienia sesji do stanu wyjściowego, dlatego kolejność tabel nie ma znaczenia.

> [!TIP]
> Kopia jest uznawana za przydatną dopiero wtedy, gdy choć raz ją przywrócono. Udany przebieg zadania potwierdza integralność pliku i zgodność sum kontrolnych, ale nie sprawdza przywracania na Twoim serwerze — zrób to raz ręcznie do osobnej bazy.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje pole i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole dostaje wartość domyślną.

| Pole | Od | Do |
| --- | --- | --- |
| Priorytet | 1 | 999 |
| Maks. czas wykonania, sek. | 60 | 86400 |
| Maksymalny wiek kopii zapasowej, w dniach | 1 | 3650 |
