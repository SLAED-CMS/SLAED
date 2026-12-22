# Prywatne wiadomości

Dział **„Prywatne wiadomości”** zarządza wewnętrzną pocztą witryny, w której zarejestrowani użytkownicy korespondują ze sobą. Administrator może przeglądać całą korespondencję, usuwać pojedyncze wiadomości i ustawiać zasady, według których poczta działa w panelu użytkownika. Dział jest dostępny tylko dla administratora z pełnym dostępem.

---

## 1. Strona główna (lista wiadomości)

Wspólna tabela wszystkich wiadomości z bazy, najnowsze na górze. Przejście między stronami i usunięcie wiadomości odświeżają tylko samą tabelę, strona panelu administratora się nie przeładowuje.

### Zawartość tabeli

* **Nr** — identyfikator wiadomości w bazie.
* **Tytuł** — temat wiadomości. Niebieska ikona **`(i)`** przed tematem rozwija wyskakujące okienko z pełnym tekstem wiadomości — nie trzeba czytać korespondencji „od środka” każdej wiadomości. Pod tekstem w okienku są status wiadomości i adres IP, z którego ją wysłano. Okienko otwiera się po najechaniu kursorem i przy fokusie klawiatury (Tab).
* **Nadawca** i **Odbiorca** — nicki w postaci linków do profili. Jeśli konta nie ma już w bazie, w komórce jest „*Gość*”.
* **Data** — kiedy wiadomość wysłano, względem chwili obecnej („2 dni temu”). Dokładny czas widać po najechaniu.
* **Status** — ikona jednego z pięciu stanów wiadomości, w nagłówku kolumny też jest ikona. Kolumnę można sortować według stanu. Nazwę stanu pokazuje podpowiedź po najechaniu i wiersz „Status” w wyskakującym okienku wiadomości:
  * **Nieprzeczytana wiadomość** (zegar) — dostarczona, odbiorca jeszcze jej nie otworzył.
  * **Przeczytana wiadomość** (zielony znacznik wyboru) — odbiorca otworzył wiadomość.
  * **Zapisana wiadomość** (zielony znacznik wyboru) — odbiorca przeniósł wiadomość do folderu „Zapisane”.
  * **Usunięte przez odbiorcę** / **Usunięte przez nadawcę** (szary przekreślony okrąg) — jedna ze stron usunęła wiadomość u siebie, a u drugiej ona została. Te same statusy dostają wiadomości usuniętego konta: u rozmówcy zostają.
* **Opcje** — menu z jedynym działaniem „Usuwanie obiektu”. Wiersz znika od razu, a usunięcie trafia na serwer po 10 sekundach. Do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Po usunięciu panel administratora odpowiada „Obiekt został pomyślnie usunięty.” Jeśli wiadomości już nie ma, odpowiada „Błąd”.

### Sortowanie i stronicowanie

Nagłówki wszystkich kolumn oprócz „Opcje” są klikalne i sortują **wiersze bieżącej strony** — to szybkie przestawienie już wczytanej listy, a nie nowe zapytanie do całej bazy. Serwer zawsze podaje wiersze w kolejności „Najpierw nowe”. Liczbę wierszy na stronie i liczbę przycisków stronicowania ustawiają wspólne ustawienia panelu administratora („Konfiguracja”, okno „Listy i bloki na żywo”) i wybór liczby wierszy przy stronicowaniu.

> [!CAUTION]
> Usunięcie z panelu administratora fizycznie kasuje wiadomość z bazy — od razu u obu uczestników korespondencji, i u nadawcy, i u odbiorcy. Usuwanie przez użytkownika działa inaczej. Ukrywa wiadomość tylko u tej strony, która ją usunęła. Dlatego takie wiadomości zostają na tej liście ze statusem „Usunięte przez odbiorcę” albo „Usunięte przez nadawcę”.

**Filtr.** Nad tabelą jest pasek filtra. Są w nim **Status** (nieprzeczytane, przeczytane, zapisane, usunięte przez odbiorcę, usunięte przez nadawcę) i **Szukaj**. Gdzie szukać, wybiera się na liście obok pola. Do wyboru są „Nr”, „Tytuł”, „Nadawca”, „Odbiorca” albo „Adres IP”. Na początku wybrany jest „Tytuł”. Wyszukiwanie znajduje też część słowa, a z długiego zapytania bierze pierwsze 64 znaki. Znalezione fragmenty są podświetlone, klawisz „/” ustawia kursor w polu wyszukiwania. Licznik, strony i działania na zaznaczonych wierszach działają według tego samego warunku. Gdy nic nie spełnia warunku, lista pokazuje „Nic nie znaleziono” i proponuje przycisk „Wyczyść filtr”.

**Zaznaczone.** Pole wyboru na końcu wiersza albo klawisz X na wierszu pod kursorem (kursor przesuwają J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Pod tabelą są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Działanie jest jedno — **Usuń** — i kasuje zaznaczone wiadomości u obu uczestników korespondencji.

**Wszystkie strony.** Gdy zaznaczona jest cała strona, a stron jest więcej niż jedna, nad tabelą pojawia się propozycja **„Zaznacz wszystkie N”**, czyli wszystkie wiersze bieżącego filtra. Wybrane działanie trafia wtedy na serwer po tych samych 10 sekundach, porcjami po 100 wierszy. Wiersz nad tabelą pokazuje „Przetworzono X z N”. Przycisk „Pauza” wstrzymuje i wznawia pracę, a „Wyczyść zaznaczenie” zawęża wybór z powrotem do strony. Wiersze, które pojawiły się po wyświetleniu listy, nie są zmieniane. Zamknięcie karty zatrzymuje pracę, a to, co już przetworzono, zostaje.

> [!NOTE]
> Wątek korespondencji widać po temacie: odpowiadając, użytkownik dostaje tytuł z przedrostkiem `Odpowiedź: `, przekazując dalej — z przedrostkiem `Przekazane: `.

---

## 2. Konfiguracja

Zasady, według których poczta działa w panelu użytkownika, i rozmiar jej stron. Wszystkie ustawienia są w jednym oknie „Podstawowe” i zapisuje je przycisk „Zapisz”. Panel administratora odpowiada „Zmiany zostały pomyślnie zapisane.” Jeśli pliku ustawień nie udało się zapisać, odpowiada „Wystąpił błąd podczas zapisu pliku!”

### Wyświetlanie list

* **Wpisów na stronie serwisu** — rozmiar strony w poczcie użytkownika. Puste pole bierze liczbę z „Konfiguracji” (okno „Listy i bloki na żywo”), widać ją w polu na szaro.
* **Numerów stron w paginacji serwisu** — ile przycisków z cyframi pokazuje stronicowanie poczty, zanim lista zostanie skrócona wielokropkiem (`1 2 3 4 5 … 30`). W pakiecie *5*: poczta jest wąska i wspólna liczba się w niej nie mieści.
* Rozmiar strony i liczba numerów na karcie „Strona główna” tego działu są wspólne dla wszystkich list panelu administratora i ustawia się je w „Konfiguracji”.

### Zasady wysyłania

* **Maksymalna dozwolona liczba znaków w słowie** — chroni układ strony przed niełamliwymi „tasiemcami”. Wiadomość, w której tekście choć jedno słowo jest dłuższe niż limit, nie zostaje przyjęta do wysłania. Tytułu wiadomości ta kontrola nie czyta. Długość jest liczona w znakach, a nie w bajtach, dlatego cyrylica i łacina są mierzone jednakowo. Domyślnie *100*.
* **Minimalny czas między publikacjami, w sekundach** — przerwa między dwiema wiadomościami jednego nadawcy, ochrona przed masowymi wysyłkami. Domyślnie *60*; obowiązującą wartość użytkownik widzi w podpowiedzi formularza wysyłania — „Odstęp 60 sek.”
* **Zabronić wysyłania wiadomości do siebie?** — przy `Tak` wiadomość na własne konto jest odrzucana i „Przychodzących” nie można używać jako osobistego notatnika.

### Pojemność folderów

* **Maksymalna liczba przychodzących wiadomości** — ile wiadomości mieści folder „Przychodzące” jednego użytkownika (domyślnie *250*). Gdy folder jest pełny, nowe wiadomości do tego użytkownika nie są dostarczane: nadawca dostaje odmowę z wyjaśnieniem, a właściciel skrzynki — propozycję usunięcia starych wiadomości.
* **Maksymalna liczba zapisanych wiadomości** — ta sama pojemność dla folderu „Zapisane” (domyślnie *250*). Limit jest sprawdzany w chwili, gdy użytkownik przenosi wiadomość do tego folderu. Gdy nie ma miejsca, wiadomości nie są przenoszone, a użytkownik widzi „Osiągnięto limit 250 zapisanych wiadomości!” z radą, by usunąć stare.

> [!IMPORTANT]
> Pola z podpisem „Podaj wartość «0», aby znieść wszystkie ograniczenia.” rozumieją zero jednakowo — jako **brak ograniczenia**, a nie jako zakaz. Zero w pojemności folderu wyłącza kontrolę przepełnienia, a użytkownik widzi na pierścieniu napis „Bez ograniczeń”. Zero w odstępie wysyłania usuwa przerwę. Zero w długości słowa wyłącza kontrolę długości. Folder „Wychodzące” nigdy nie jest ograniczony — jego pojemności się nie ustawia.

### Powiadomienia i wygląd

* **Powiadamiać użytkowników o nowych wiadomościach?** — przy `Tak` o nowej wiadomości dodatkowo wychodzi wiadomość e-mail na adres odbiorcy. Powiadomienie jest wysyłane tylko wtedy, gdy sam odbiorca włączył w profilu usługę „Otrzymywać powiadomienia o nowych prywatnych wiadomościach?” — ustawienie globalne jej nie zastępuje.
* **Wyświetlać przycisk przejścia do profilu użytkownika?** — pokazuje przy czytaniu wiadomości przycisk przejścia do profilu rozmówcy.
* **Wyświetlać przycisk przejścia na stronę użytkownika?** — pokazuje przycisk przejścia na witrynę, którą rozmówca podał w profilu. Przycisk pojawia się tylko wtedy, gdy witryna w profilu jest wypełniona.
* **Aktywować prywatne wiadomości?** — ogólny wyłącznik. Przy `Nie` poczta jest wyłączona na całej witrynie: znikają strona w panelu użytkownika, pozycja w nawigacji i przyciski „Wyślij prywatną wiadomość” w profilach, komentarzach i na forum.

---

## 3. Jak dział wygląda u użytkownika

Strona poczty w panelu użytkownika to `Profil → Prywatne wiadomości`. Znajomość jej budowy pomaga czytać zgłoszenia do pomocy technicznej.

### Półki i przydziały

Nad pocztą jest pasek z czterech kafelków. To **Przychodzące**, **Wychodzące**, **Zapisane** i działanie **Napisz**. Każdy kafelek ma pierścień zapełnienia folderu i podpis w postaci „240 z 250”. Gdy folder jest zapełniony w ponad 95 %, do podpisu dochodzi „Wolne 10”. Foldery bez limitu mają pełny pierścień z podpisem „Bez ograniczeń”. Kolor pierścienia zmienia się w miarę zapełniania — od spokojnego do alarmującego. Na „Przychodzących” i „Zapisanych” są liczniki nieprzeczytanych. Razem dają tę samą liczbę co licznik w nawigacji panelu użytkownika.

### Dwie kolumny

Po lewej jest lista wiadomości, po prawej — obszar czytania. Otwarta wiadomość nie zastępuje listy: pozycja przewijania, wiadomości zaznaczone polami wyboru i bieżący wynik filtrowania zostają zachowane. Na wąskich ekranach kolumny są pokazywane po kolei, z przyciskiem „Do listy”. Wiadomość przychodząca jest oznaczana jako przeczytana w chwili otwarcia.

### Wyszukiwanie, filtry, sortowanie

Nad listą jest pasek z wyszukiwaniem po temacie, tekście i autorze, chipami filtrów i sortowaniem. Chipy „Wszystkie”, „Nieprzeczytane”, „Przeczytane”, „Z ostatniego tygodnia” (wiadomości z ostatnich 7 dni) i „Starsze niż miesiąc” (starsze niż 30 dni) są takie same w każdym folderze. Sortowanie może być „Najpierw nowe”, „Najpierw stare”, „Najpierw nieprzeczytane” albo „Wg rozmówcy”. Liczba przy każdym chipie pokazuje, ile wiadomości znalazłoby się według tego warunku w bieżącym folderze. Przy prawej krawędzi paska filtrów jest licznik „Pokazano 1–25”, a przy aktywnym filtrowaniu — „Znaleziono N z M”. Pod listą jest stronicowanie z wierszem „1 z 2 · Pokazano 1–25 · Razem 33” i pasek działań zbiorczych.

### Działania zbiorcze i talia fokusu

Wiadomości zaznacza się polami wyboru i stosuje się do nich jedno z działań. W „Przychodzących” są to „Oznacz jako przeczytane”, „Oznacz jako nieprzeczytane”, „Zapisz” i „Usuń”. W „Zapisanych” zamiast „Zapisz” jest „Usuń z zapisanych”. W „Wychodzących” jest tylko „Usuń”. Jeśli żadna wiadomość nie jest zaznaczona, strona odpowiada „Wybierz wiadomości, których dotyczy akcja.” Działanie przywraca użytkownika na tę samą stronę z tym samym wyszukiwaniem, filtrem i sortowaniem.

Dopóki użytkownik ma nieprzeczytane wiadomości, nad listą „Przychodzących” jest „Fokus” — talia sześciu ostatnich nieprzeczytanych wiadomości, licząc także zapisane. Każda wiadomość talii ma działania „Pokaż”, „Odpowiedź”, „Oznacz jako przeczytane”, „Zapisz” albo „Usuń z zapisanych” i „Usuń”. Gdy nieprzeczytanych nie ma, talia nie jest wyświetlana. Nagłówek talii ma chip z licznikiem nieprzeczytanych i zwija talię kliknięciem. Stan jest zapamiętywany w przeglądarce, tak jak przy półkach ulubionych.

### Powiadomienia

Wszystkie powiadomienia strony — odmowa działania, raport z wysyłki, przepełnienie folderu — są wyświetlane w jednym miejscu pod talią fokusu, a nie wewnątrz kolumn. To miejsce jest przerysowywane w całości przy każdym działaniu, dlatego stare powiadomienie nie przetrwa następnego.

### Wysyłanie, odpowiedź i przekazywanie

Formularz wysyłania otwiera się w prawej kolumnie. Pole odbiorcy podpowiada nazwy w trakcie wpisywania. Gdy nazwa dokładnie pasuje do konta, pole pokazuje wizytówkę odbiorcy ze stanem jego skrzynki. Stan może brzmieć „W skrzynce jest miejsce”, „Skrzynka prawie pełna” albo „Skrzynka pełna”. „Skrzynka prawie pełna” oznacza, że folder przychodzących odbiorcy jest zapełniony w ponad 75 %. Dokładnych liczb cudzej skrzynki wizytówka nie ujawnia. Obok są podpowiedzi o obowiązujących ograniczeniach odstępu wysyłania, długości nazwy i długości tytułu. Przyciski „Odpowiedź” i „Przekaż dalej” otwierają ten sam formularz z już wstawionymi danymi, przycisk „Wyczyść” opróżnia wszystkie trzy pola.

Po wysłaniu użytkownik widzi „Wiadomość do użytkownika … została pomyślnie wysłana.” Odmowa podaje przyczynę:

* „Nie podano nazwy odbiorcy! Wpisz pełną nazwę użytkownika lub wybierz go z listy.” — pole odbiorcy jest puste.
* „Nie znaleziono odbiorcy o podanej nazwie! Sprawdź wprowadzoną nazwę użytkownika i spróbuj ponownie.” — nie ma konta o takiej nazwie.
* „Zabronione wysyłanie wiadomości do siebie!” — włączony jest zakaz pisania do siebie.
* „Pole z tytułem/nazwą jest puste!” i „Pole z tekstem jest puste!” — pusty tytuł albo tekst.
* „Wpisałeś zbyt długie słowo!” — słowo w tekście jest dłuższe niż limit z ustawień.
* „Minimalny odstęp między wiadomościami wynosi 60 sekund.” — przerwa po poprzedniej wiadomości jeszcze nie minęła. Liczba pochodzi z ustawień.
* „Nie można wysłać wiadomości do użytkownika …, ponieważ jego skrzynka odbiorcza jest pełna.” — skrzynka odbiorcy jest pełna.

> [!TIP]
> Bezpośredni link w postaci `/account/privat/123` otwiera konkretną wiadomość — właśnie taki link zawierają powiadomienia e-mail. Cudza wiadomość pod takim linkiem się nie otworzy: użytkownik widzi pusty obszar czytania.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole otrzymuje wartość domyślną. Aby wziąć wspólną liczbę z „Konfiguracji”, zostaw pole swojego stronicowania puste: zera przeglądarka nie przyjmie.

| Pole | Od | Do |
| --- | --- | --- |
| Wpisów na stronie serwisu | 1 | 100 |
| Numerów stron w paginacji serwisu | 1 | 20 |
| Maksymalna dozwolona liczba znaków w słowie | 0 | 1000 |
| Minimalny czas między publikacjami, w sekundach | 0 | 86400 |
| Maksymalna liczba przychodzących wiadomości | 0 | 100000 |
| Maksymalna liczba zapisanych wiadomości | 0 | 100000 |
