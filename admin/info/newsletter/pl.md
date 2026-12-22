# Poczta

Dział **„Poczta”** zarządza całą pocztą wychodzącą witryny. Zebrano w nim wysyłki masowe do użytkowników (aktualności projektu, aktualizacje, promocje), wspólną kolejkę wiadomości, adresy, na które poczta nie dociera, oraz transport, którym wiadomości wychodzą. Dział jest dostępny tylko dla administratora z pełnym dostępem.

Wysyłanie jest w pełni asynchroniczne. Witryna **nie wysyła wiadomości w trakcie żądania**: każda wiadomość trafia do kolejki, a dostarczaniem zajmuje się zadanie **`maildrain`**. Dlatego niedostępny serwer pocztowy nie zawiesza strony. Wysyłka też nie rozsyła wiadomości sama: **opisuje odbiorców kryterium** i porcjami dodaje wiadomości do tej samej kolejki. Dlatego duża wysyłka nie opóźnia żadnego żądania do witryny i przetrwa ponowne uruchomienie serwera — po prostu będzie kontynuowana od miejsca, w którym się zatrzymała.

> [!IMPORTANT]
> Jeśli zadanie `maildrain` jest wyłączone, wiadomości będą gromadzić się w kolejce i nigdzie nie wyjdą. Dział ostrzega o tym bezpośrednio na karcie „Kolejka”.
>
> Wiadomości wysyłki tworzy drugie zadanie, `newsletter`. Dopóki jest wyłączone, uruchomiona wysyłka pozostaje w stanie „Przygotowanie”. Ostrzega o tym karta „Strona główna”.

---

## 1. Strona główna (lista wysyłek)

Historia utworzonych wysyłek:

* **Nr** — numer wysyłki.
* **Tytuł** — temat wiadomości. Ikona „i” przed nim otwiera podpowiedź z trzech wierszy. **Data** — kiedy wysyłkę ostatnio zapisano lub uruchomiono. **Czas wykonania** — czas od uruchomienia do zakończenia. **Powód zatrzymania** jest wypełniony przy zatrzymanej wysyłce. Ręczne zatrzymanie wpisuje „Wysyłka zatrzymana ręcznie”. Przyczyny automatycznego zatrzymania omawia tabela pod listą stanów.
* **Odbiorcy** — kryterium, według którego wybierani są odbiorcy (zob. niżej). Przechowywane jest właśnie kryterium, a nie lista adresów, dlatego zasięg jest obliczany w chwili wysyłania. Słowa „Lista adresów poprzedniej wersji” widnieją przy wysyłce, która przechowuje listę adresów zamiast kryterium. Nie można jej uruchomić, panel odpowie „Błąd”. Otwórz taką wysyłkę i wybierz odbiorców samodzielnie. Formularz nie zna poprzedniego wyboru i wybiera na liście pierwszą opcję, „Wszyscy użytkownicy”, czyli także osoby wypisane. Następnie zapisz.
* **Przygotowano** — dwie liczby rozdzielone ukośnikiem. Pierwsza pokazuje, ile wiadomości już utworzono, druga — ilu odbiorców naliczyło uruchomienie. Adres, który nie przeszedł sprawdzenia, nie staje się wiadomością, dlatego pierwsza liczba bywa mniejsza od drugiej.
* **Wysłane / Odrzuceń** — ile wiadomości przyjął transport, a ile odrzucono. W kolumnie „Odrzuceń” w nawiasie stoi odsetek odrzuceń wśród przetworzonych wiadomości. Wiadomość, którą serwer odbiorcy zwrócił raportem o niedoręczeniu już po przyjęciu, przechodzi z „Wysłane” do „Odrzuceń”, a na karcie „Kolejka” zostaje oznaczona jako odrzucona, z kodem raportu.
* **Status** — stan wysyłki jako ikona, słowo — w podpowiedzi: zielony znacznik wyboru — zakończona, zegar — wysyłka w toku lub czeka na decyzję, szary przekreślony okrąg — szkic lub zatrzymana. Stany:

| Status | Co oznacza |
|---|---|
| **Szkic** | zapisana, nie uruchomiona |
| **Przygotowanie** | z grupy odbiorców powstają wiadomości |
| **Partia próbna** | wychodzi niewielka próba, pozostałe wiadomości są wstrzymane |
| **Czeka na decyzję** | partia próbna została wysłana, pozostałe wiadomości są wstrzymane do działania „Wyślij resztę odbiorców” |
| **Wysyłana** | trwa dostarczanie |
| **Zakończona** | wszystkie wiadomości są przetworzone |
| **Zatrzymana** | przerwana przez operatora albo zatrzymała się sama, gdy odsetek odrzuceń osiągnął próg, serwer pocztowy odrzucił adres nadawcy lub odbiorcy przestali istnieć |

Automatyczne zatrzymanie podaje jedną z trzech przyczyn:

| Tekst | Co oznacza |
|---|---|
| „Odsetek twardych odrzuceń osiągnął ustawiony próg” | odsetek odrzuceń osiągnął próg z karty „Konfiguracja” |
| „Serwer pocztowy odrzucił adres nadawcy” | serwer pocztowy odrzucił adres nadawcy |
| „Odbiorcy tej wysyłki już nie istnieją” | odbiorców już nie ma, na przykład usunięto grupę |

* **Opcje** — wachlarz działań wiersza, inny dla każdego stanu:
  * **Pełna edycja** — przy szkicu, a także przy zakończonej lub zatrzymanej wysyłce, która nie ma już wiadomości w kolejce.
  * **Uruchom** — przy szkicu. Potwierdzenie podaje grupę odbiorców i liczbę odbiorców.
  * **Uruchom ponownie** — przy zakończonej lub zatrzymanej wysyłce z pustą kolejką. Ten sam tekst trafia ponownie do wszystkich odbiorców, liczniki zaczynają od zera. Potwierdzenie jest takie samo.
  * **Zatrzymaj wysyłkę** — przy wysyłce w stanach „Przygotowanie”, „Partia próbna”, „Czeka na decyzję” i „Wysyłana”. Działanie wstrzymuje wszystko, czego jeszcze nie wysłano, a wysyłka zostaje zatrzymana.
  * **Wyślij resztę odbiorców** — przy wysyłce czekającej na decyzję i zatrzymanej. Działanie zdejmuje wstrzymanie ze wszystkich niewysłanych wiadomości, także z reszty partii próbnej, a wysyłka przechodzi w stan „Wysyłana”. Gdy niewysłanych wiadomości nie ma, od razu zostaje zakończona. Oba działania proszą o potwierdzenie.
  * **Skopiuj do nowej wysyłki** — przy każdej wysyłce oprócz szkicu. Działanie otwiera formularz z jej tekstem, a zapis tworzy nowy szkic.
  * Usuwanie — gdy w kolejce nie ma wiadomości tej wysyłki.

  Zatrzymanej wysyłki nie można edytować, ponownie uruchomić ani usunąć, dopóki w kolejce stoją jej wstrzymane wiadomości. Są dwie drogi. „Wyślij resztę odbiorców” wypuszcza je do dostarczenia. Aby ich nie wysyłać, usuń te wiadomości na karcie „Kolejka”. W tym celu wybierz moduł `newsletter` i status „W kolejce”, zaznacz wiadomości z tytułem tej wysyłki i usuń je.

**Filtr.** Nad tabelą jest pasek filtra: **Status** — jeden z siedmiu stanów wysyłki — i wyszukiwanie po **tytule**. Znalezione fragmenty są podświetlone, klawisz „/” ustawia kursor w polu wyszukiwania; działania na zaznaczonych wierszach obejmują ten sam warunek. Gdy nic nie spełnia warunku, lista pokazuje „Nic nie znaleziono” i proponuje przycisk „Wyczyść filtr”; gdy wysyłek nie ma wcale — „Brak informacji” z przyciskiem „Dodaj”.

**Zaznaczone.** Pole wyboru na końcu wiersza lub klawisz X na wierszu pod kursorem (kursor przesuwają klawisze J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Na dole tabeli są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, a wcześniej można je cofnąć przyciskiem „Cofnij” w powiadomieniu. Pole wyboru ma tylko wysyłka, która nie ma już wiadomości w kolejce, i tylko taką wysyłkę można usunąć. Działanie jest jedno — **Usuń**. Tak samo zaznacza się i usuwa wiadomości na karcie kolejki.

> [!NOTE]
> Zapis edytowanej zakończonej wysyłki **nie tworzy** nowego wiersza: ten sam wpis wraca do szkiców, jego liczniki są zerowane, a uruchomienie wysyła go ponownie do wszystkich odbiorców. Formularz o tym ostrzega. Aby zachować wyniki poprzedniej wysyłki, użyj działania „Skopiuj do nowej wysyłki”.

---

## 2. Dodaj (tworzenie / edycja)

* **Tytuł** — temat wiadomości, do 50 znaków.
* **Tekst** — treść wiadomości w edytorze wizualnym; pole jest na początku puste. Przy wysyłaniu tekst trafia do podstawowego szablonu pocztowego karty „Transport” w miejsce znacznika `[text]`, jak tekst każdej innej wiadomości witryny. Dlatego nie trzeba wpisywać powitania ani podpisu. Nad formularzem zapisana wysyłka jest pokazana tak, jak otrzyma ją adresat, razem z powitaniem i podpisem szablonu.
* **Wysyłkę otrzymają** — kryterium odbiorców. W każdym wierszu listy po nazwie stoi liczba użytkowników, którzy obecnie spełniają kryterium. W nowej wysyłce wybrani są subskrybenci. Konto bez adresu nie należy do odbiorców. Kryteria:
  * `Wszyscy użytkownicy` — wymuszona wysyłka do wszystkich kont, **także tych, które się wypisały**. Wybieraj ją tylko dla wiadomości, które musi otrzymać każdy.
  * `Tylko subskrybenci` — ci, którzy zaznaczyli w profilu otrzymywanie newslettera.
  * `Użytkownicy obecni w ostatnich dniach` — do odbiorców trafiają tylko subskrybenci. Liczbę dni ustawia pole **„Okno aktywności, dni”**, które pojawia się pod listą przy tym wyborze. W nowej wysyłce stoi w nim 365, najmniejsza wartość to 1. To kryterium celowo **nie** jest wybrane domyślnie, bo tylko właściciel witryny wie, czy uśpione konta to martwy balast, czy jego klienci.
  * `Grupa` i `Specjalna grupa` z nazwą grupy — również tylko subskrybenci. Do grupy specjalnej należą jej członkowie. Do zwykłej należą wszyscy, którzy mają co najmniej tyle punktów, ile ona wymaga.

  Jeśli do tych odbiorców była już wysyłka, w nawiasie stoi jej wynik: „ostatnio odrzuceń 53.1%”. Liczba nie jest przeliczana po czyszczeniu adresów i zaktualizuje się po następnej wysyłce do tych samych odbiorców.

Przycisk **„Zapisz”** zapisuje wysyłkę jako szkic: nic nie jest wysyłane, a szkic można edytować dowolnie długo. Wysyłkę rozpoczyna **„Uruchom”**: przycisk obok „Zapisz” zapisuje formularz i od razu uruchamia wysyłkę, to samo działanie jest w wachlarzu wiersza na karcie „Strona główna”. Oba proszą o potwierdzenie; liczba odbiorców jest liczona od nowa w chwili uruchomienia.

Formularz nie zapisuje wysyłki i pokazuje przyczynę nad polami, gdy tytuł lub tekst jest pusty, tekst nie mieści się w rekordzie albo nie wybrano odbiorców. Odpowiedź „Nie wybrano odbiorców albo wybór już nie istnieje” pojawia się także wtedy, gdy grupę wysyłki usunięto.

Formularz nie edytuje wysyłki w toku. Nie edytuje też zakończonej ani zatrzymanej, dopóki jej wiadomości stoją w kolejce. Formularz ostrzega: „Rozpoczęta wysyłka nie jest edytowana. Zapis utworzy nową wysyłkę z tym tekstem.” Zapis tworzy wtedy nowy szkic.

> [!NOTE]
> Do każdej wiadomości wysyłki witryna sama dodaje link **„Wypisz się z newslettera”**, osobisty dla adresu odbiorcy. Dodaje też nagłówki wypisania jednym kliknięciem (`List-Unsubscribe`), dzięki którym Gmail, Mail.ru i Yandex pokazują własny przycisk wypisania. Link otwiera stronę witryny z pytaniem i przyciskiem „Wypisz się z newslettera”, a wypisuje dopiero kliknięcie tego przycisku. Wypisanie usuwa w profilu zaznaczenie „Otrzymywać newsletter na E-Mail?” we wszystkich kontach z tym adresem. Użytkownik może je przywrócić w ustawieniach profilu. Link i nagłówki wyłącza ustawienie **„Dodawaj link rezygnacji”** na karcie „Konfiguracja”.

---

## 3. Kolejka

Wspólna kolejka poczty witryny — nie tylko wysyłek, ale też wszystkich wiadomości systemowych.

Nowe wiadomości są na górze. Wiersz zaczyna się od kolumn **Nr**, **Moduł**, **E-Mail**, **Tytuł**, **Próby** i **Data**. „Moduł” podaje rodzaj wiadomości. Wiadomość wysyłki jest oznaczona `newsletter`, testowa — `test`, pozostałe rodzaje należą do wiadomości systemowych witryny. „Próby” liczą próby wysłania, „Data” — kiedy wiadomość trafiła do kolejki.

Na końcu wiersza są **Błąd**, **Status** i **Opcje**. **Błąd** — czerwony krzyżyk, jeśli ostatnia próba zakończyła się błędem. Podpowiedź pokazuje etap, kod i tekst błędu. Bez błędu stoi szary przekreślony okrąg. **Status** jest pokazany ikoną. Zielony znacznik wyboru — przyjęte przez transport. Zegar — w kolejce lub wstrzymane. Czerwony krzyżyk — odrzucone. Obie kolumny można sortować, w nagłówku mają ikony zamiast słów.

Na górze są cztery kafelki. To **W kolejce**, **Wstrzymane**, **Przyjęte przez transport** i **Odrzucone**. „Wstrzymane” liczy wiadomości wysyłek, które nie zostały jeszcze wypuszczone, bo wysyłka jest przygotowywana, czeka na decyzję lub jest zatrzymana.

Nad listą jest filtr z dwóch pól. **Moduł** wybiera rodzaj wiadomości. **Status** wybiera jeden ze stanów „W kolejce”, „Przyjęte przez transport” i „Odrzucone”. Wstrzymane wiadomości filtr pokazuje pod „W kolejce”. W wachlarzu odrzuconej wiadomości jest działanie **„Wyślij ponownie”**. Zwraca ono wiadomość do kolejki, a liczenie prób zaczyna się od zera. Odrzucona wiadomość z hasłem (rodzaje `account` i `admins`) przechowuje swój tekst przez tyle dni, ile podano w polu „Przechowywanie dostarczonych wiadomości, dni”. Później nie można jej ponowić: panel odpowie „Zmiany zostały pomyślnie zapisane.”, a wiadomość pozostanie odrzucona.

**Co się dzieje z wiadomością.** Po błędzie tymczasowym wiadomość zostaje w kolejce i czeka na ponowną próbę. Odrzucona staje się wtedy, gdy serwer pocztowy odmówił ostatecznie albo wyczerpano próby z pola „Próby dostarczenia”. Przy wysyłaniu przez `PHP mail()` i `Sendmail` każdy błąd jest uznawany za tymczasowy, a wiadomość staje się odrzucona dopiero po wszystkich próbach. Odrzucona wiadomość pozostaje na liście, dopóki nie zostanie usunięta lub ponowiona. Jeśli serwer SMTP odrzucił połączenie lub logowanie, przebieg się zatrzymuje, a wiadomości czekają w kolejce. Taki błąd pokazuje zadanie `maildrain` w dziale „Harmonogram zadań”.

**Zaznaczone.** Pole wyboru na końcu wiersza lub klawisz X na wierszu pod kursorem (kursor przesuwają klawisze J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Na dole tabeli są „Zaznaczono: N”, wybór działania i „OK”. Działanie jest jedno — **Usuń**. Wiadomości znikają z kolejki po 10 sekundach, a wcześniej przywraca je przycisk „Cofnij” w powiadomieniu.

**Wszystkie strony.** Gdy zaznaczona jest cała strona, a stron jest więcej niż jedna, nad tabelą pojawia się propozycja **„Zaznacz wszystkie N”**, czyli wszystkie wiersze bieżącego filtra. Wybrane działanie trafia wtedy na serwer po tych samych 10 sekundach, porcjami po 100 wierszy. Wiersz nad tabelą pokazuje „Przetworzono X z N”. Przycisk „Pauza” wstrzymuje i wznawia pracę, a „Wyczyść zaznaczenie” przywraca wybór do strony. Wiersze, które pojawiły się po wyświetleniu listy, nie są objęte działaniem. Zamknięcie karty zatrzymuje pracę, a to, co już przetworzono, pozostaje.

Tutaj pojawiają się też ostrzeżenia: że zadanie `maildrain` jest wyłączone albo że kolejka od dawna nie była przetwarzana.

> [!TIP]
> Adres, który odbiorcy widzą w polu „Od”, transport i wszystkie parametry SMTP ustawia się na karcie **„Transport”**.

---

## 4. Odrzucenia

Adresy, na które wiadomości nie są dostarczane: serwer pocztowy odbiorcy ostatecznie odmówił (skrzynki nie ma, domena nie przyjmuje poczty). Odrzucenie jest liczone w dwóch przypadkach:

* serwer odpowiedział odmową bezpośrednio podczas wysyłania przez SMTP;
* serwer przyjął wiadomość, a potem przysłał **raport o niedoręczeniu** na adres zwrotów.

Tabela pokazuje adres, przyczynę słowami, liczbę odrzuceń, datę i kod ostatniego odrzucenia. Kolumna **Użytkownik** podaje właściciela adresu i prowadzi do jego profilu. Przy adresie bez właściciela stoi tam „Nie”. Znaleźć i usunąć takie konta pomaga wybór „Niedoręczalny” na liście „E-Mail” działu „Użytkownicy”. Przyczynę witryna bierze ze słów odpowiedzi serwera, a jeśli nie mówią one o skrzynce ani domenie — z kodu. Według kodu jest to „Skrzynka nie istnieje” (`5.1.1`), „Domena nie przyjmuje poczty” (`5.1.2` i `5.1.10`) i „Skrzynka wyłączona” (`5.2.1`). Kod `5.2.2` daje „Skrzynka pełna”, `5.7.x` daje „Odrzucone przez serwer”, każdy inny — „Trwały błąd”. Odpowiedź Yandexa „No such user!” z kodem `5.7.1` oznacza „Skrzynka nie istnieje”. Odpowiedź Mail.ru „user is terminated” z kodem `5.0.0` oznacza „Skrzynka wyłączona”. Odpowiedź o nadawcy, jego IP, spamie, częstotliwości wiadomości lub regułach serwera oznacza „Odrzucone przez serwer” przy dowolnym kodzie. Tak Microsoft z oznaczeniem S3150 odmawia adresowi IP serwera pocztowego, a nie skrzynce. Sam kod, na przykład `dsn 5.1.1` z raportu o niedoręczeniu, stoi w kolumnie **Błąd** jako czerwony krzyżyk i jest widoczny w podpowiedzi. Adres bez kodu odrzucenia dostaje szary przekreślony okrąg. Ikona „i” przed adresem otwiera od razu wszystko o wierszu. Widać tam przyczynę, kod, dokładną datę, liczbę odrzuceń i **odpowiedź serwera** — tekst, którym serwer pocztowy odbiorcy sam wyjaśnił odmowę.

Adres od razu przestaje otrzymywać **wysyłki**, jeśli odrzucenie dotyczy samej skrzynki: „Skrzynka nie istnieje”, „Skrzynka wyłączona”, „Domena nie przyjmuje poczty”. Pozostałe przyczyny są liczone, bo odmowa z powodu reguł serwera albo pełna skrzynka mogą minąć same. Adres wypada po tylu odrzuceniach, ile podano w polu **„Odrzuceń, zanim adres wypadnie z wysyłek masowych”**. Wiadomości serwisowe (odzyskiwanie hasła, powiadomienia) zawsze trafiają na ten adres.

Pozycja **„Przywróć”** w menu wiersza (kolumna „Opcje”) usuwa adres z listy, a wysyłki znów do niego trafiają. Robi się tak, gdy użytkownik zgłosił, że skrzynka znów działa. Następne odrzucenie zacznie liczenie od nowa.

Usunięcie konta w dziale „Użytkownicy” nie usuwa jego adresu z listy. Wysyłki pobierają adresy tylko z kont, dlatego taki wiersz na nic nie wpływa. Aby usunąć wszystkie takie wiersze naraz, wybierz w filtrze **Użytkownik** „Nie”, zaznacz pole wyboru w nagłówku, kliknij „Zaznacz wszystkie N” i zastosuj działanie „Przywróć”.

**Filtr.** Nad tabelą są trzy pola filtra. **Błąd** wybiera etap, na którym adres został odrzucony. Etap `rcpt` oznacza odrzucenie podczas wysyłania, a `dsn` — odrzucenie na podstawie raportu o niedoręczeniu. Na liście są tylko etapy, które występują w tabeli. **Użytkownik** pokazuje adresy z kontem („Tak”) albo bez niego („Nie”). **E-Mail** szuka po części adresu. Znalezione fragmenty są podświetlone, klawisz „/” ustawia kursor w polu wyszukiwania. Licznik, strony i działania na zaznaczonych wierszach obejmują ten sam warunek. Gdy nic nie spełnia warunku, lista pokazuje „Nic nie znaleziono” i proponuje przycisk „Wyczyść filtr”.

**Zaznaczone.** Pole wyboru na końcu wiersza lub klawisz X na wierszu pod kursorem (kursor przesuwają klawisze J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Na dole tabeli są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, a wcześniej można je cofnąć przyciskiem „Cofnij” w powiadomieniu. Tutaj działaniem jest **„Przywróć”** dla wszystkich zaznaczonych adresów.

**Wszystkie strony.** Gdy zaznaczona jest cała strona, a stron jest więcej niż jedna, nad tabelą pojawia się propozycja **„Zaznacz wszystkie N”**, czyli wszystkie wiersze bieżącego filtra. Wybrane działanie trafia wtedy na serwer po tych samych 10 sekundach, porcjami po 100 wierszy. Wiersz nad tabelą pokazuje „Przetworzono X z N”. Przycisk „Pauza” wstrzymuje i wznawia pracę, a „Wyczyść zaznaczenie” przywraca wybór do strony. Wiersze, które pojawiły się po wyświetleniu listy, nie są objęte działaniem. Zamknięcie karty zatrzymuje pracę, a to, co już przetworzono, pozostaje.

**Jak włączyć odbiór raportów o niedoręczeniu.** Wiadomość najpierw przyjmuje własny serwer pocztowy: przy `PHP mail()` i `Sendmail` jest to serwer hostingu, przy `SMTP` — serwer z ustawień. Odmowa serwera odbiorcy przychodzi później osobną wiadomością. Witryna sama pobiera takie wiadomości ze skrzynki pocztowej — na serwerze nie trzeba niczego konfigurować:

1. Załóż na hostingu **osobną** skrzynkę pocztową na zwroty, na przykład `bounces@twoja-domena`. Witryna usuwa z niej wszystko, co przeczytała, dlatego zwykła korespondencja nie powinna tam trafiać.
2. Na karcie **„Transport”** wpisz jej adres w polu **„Adres zwrotów”** — witryna umieści ten adres w kopercie każdej wiadomości, a raporty o niedoręczeniu będą trafiać tam.
3. Tam też wypełnij pola skrzynki: **„Serwer POP3 skrzynki zwrotów”**, port, szyfrowanie, login i hasło. Dane POP3 są w panelu hostingu lub w ustawieniach klienta pocztowego.

Potem każdy przebieg zadania `maildrain` pobiera ze skrzynki do 50 wiadomości, zalicza odrzucenia i usuwa to, co przeczytał. Wynik przebiegu i błędy skrzynki (na przykład nieprawidłowe hasło) są widoczne w dziale **„Harmonogram zadań”**.

> [!NOTE]
> Witryna ufa tylko raportowi o wiadomości, którą sama wysłała: w nagłówku `Message-ID` każdej wiadomości jest podpis powiązany z adresem odbiorcy. Fałszywy raport, raport o cudzym adresie, błąd tymczasowy ani automatyczna odpowiedź „jestem na urlopie” niczego nie zmieniają.

---

## 5. Transport

Ustawienia wiadomości wychodzących całej witryny, jeden formularz z przyciskiem „Zapisz”. Adres nadawcy, adres do odpowiedzi i adres zwrotów są sprawdzane przy zapisie. Przy błędzie w którymkolwiek z nich formularz odpowiada „Nieprawidłowy adres e-mail” i niczego nie zapisuje. Pole **„Znajdź ustawienie”** w nagłówku karty szuka po nazwach pól, klawisz „/” przenosi do niego fokus, a Ctrl+K pokazuje te same ustawienia w grupie „Ustawienia”. Pola, które ukrywa inny wybór w formularzu (na przykład ustawienia SMTP przy wysyłaniu przez PHP), nie są wyszukiwane ani sprawdzane.

Formularz składa się z pięciu okien.

**Okno „Wiadomość”:**
* **Nazwa nadawcy** — gdy puste, używana jest nazwa witryny.
* **Adres nadawcy** — gdy puste, używany jest E-Mail administratora z działu „Konfiguracja”.
* **Adres do odpowiedzi** — gdy puste, używany jest nadawca każdej wiadomości.
* **Podstawowy szablon pocztowy** — wygląd wiadomości.
  * Części szablonu rozdzielone pustym wierszem stają się akapitami wiadomości, a podział wiersza wewnątrz części pozostaje podziałem wiersza.
  * Znacznik `[text]` jest zarezerwowany: w jego miejsce wstawiany jest tekst konkretnego modułu (link aktywacyjny, link zmiany hasła, powiadomienie) i tekst wysyłki. Nie wolno go usuwać.

**Okno „Transport”:**
* **Transport** — sposób wysyłania: `PHP mail()` (wbudowana poczta PHP), `Sendmail` lub `SMTP`. Pozostałe pola tej grupy pojawiają się zależnie od wyboru.
* **Serwer SMTP**, **Port SMTP**, **Szyfrowanie**, **Uwierzytelnianie**, **Użytkownik**, **Hasło**, **Limit czasu połączenia, sekundy** — pola wysyłania przez `SMTP`.
  * **Szyfrowanie** — „Nie”, `STARTTLS` lub `SSL/TLS`. Jeśli na serwerze nie ma rozszerzenia openssl, przy polu widnieje ostrzeżenie „Brak rozszerzenia openssl, połączenia szyfrowane są niedostępne.” To samo ostrzeżenie dostaje pole „Szyfrowanie POP3”.
  * **Uwierzytelnianie** — „Tak” lub „Nie”. Przy „Tak” serwer otrzymuje nazwę z pola „Użytkownik” i hasło.
  * Pole hasła można zostawić puste — zostanie zachowane bieżące.
* **Ścieżka do Sendmail** — tylko ścieżka do programu, bez argumentów. Pole jest widoczne przy wysyłaniu przez `Sendmail`. Jeśli hosting wyłączył `proc_open`, przy polu widnieje ostrzeżenie „proc_open jest wyłączony na tym hostingu, Sendmail jest niedostępny.”
* **Wiadomość testowa** — pole adresu i przycisk **„Wyślij”**. Przycisk wysyła wiadomość próbną zapisanym transportem, ale nie zapisuje samego formularza, dlatego najpierw zapisz ustawienia. Pusty adres oznacza, że wiadomość trafi do administratora. Razem z wiadomością testową ten sam przebieg wysyła też wiadomości czekające w kolejce. Odpowiedzi panelu:
  * „Transport przyjął wiadomość testową.” — wysyłka się powiodła.
  * „Wiadomość jest w kolejce, ale ten przebieg nic nie wysłał — sprawdź limit wysyłki.” Wiadomość wyjdzie z następnym przebiegiem dostarczania.
  * „Błąd” i przyczyna po dwukropku — transport odmówił.

**Okno „Skrzynka zwrotów”:**
* **Adres zwrotów** — adres koperty (Return-Path), na który serwery pocztowe przysyłają raporty o niedoręczeniu. Gdy puste, używany jest adres nadawcy.
* **Serwer POP3 skrzynki zwrotów**, **Port POP3**, **Szyfrowanie POP3**, **Login skrzynki zwrotów** i **Hasło skrzynki zwrotów** — dostęp do skrzynki podanej w polu „Adres zwrotów”. Każdy przebieg dostarczania (zadanie `maildrain`) pobiera z niej do 50 wiadomości, zalicza odrzucenia z raportów o niedoręczeniu i usuwa to, co przeczytał. Gdy serwer jest pusty, skrzynka nie jest czytana.
  * Skrzynka musi być **osobna**: usuwane jest wszystko, co przeczytano, a nie tylko raporty.
  * Pole hasła można zostawić puste — zostanie zachowane bieżące.

**Okno „Kolejka”:**
* **Wiadomości na jedno uruchomienie** — wielkość porcji, którą przebieg dostarczania pobiera z kolejki za jednym razem. Przebieg nie kończy się na jednej porcji. Pobiera kolejne, dopóki w kolejce są wiadomości, limit minuty nie jest wyczerpany i nie minął czas przebiegu. To, ile wiadomości wyjdzie w jednym przebiegu, ogranicza następne pole, a nie to.
* **Wiadomości na minutę, 0 wyłącza limit** — ograniczenie szybkości. Gdy limit minuty jest wyczerpany, przebieg się kończy, a pozostałe wiadomości czekają na następny.
* **Próby dostarczenia** i **Odstęp przed ponowieniem, sekundy** — ile razy i w jakim odstępie próbować wysłać wiadomość, zanim zostanie uznana za odrzuconą. Po każdym niepowodzeniu odstęp się podwaja, ale nie przekracza doby.
* **Przechowywanie dostarczonych wiadomości, dni** i **Przechowywanie dostarczonych wysyłek, dni** — jak długo trzymać to, co już wysłano, zanim zostanie usunięte z kolejki. Dla wysyłek okres jest osobny i zwykle krótszy, bo ich objętość jest nieporównywalna. Odrzucone wiadomości nie są usuwane po upływie okresu.

**Okno „Sprawdzanie adresów”:**
* **Sprawdzaj adresy przed wysyłką** — składnia, wcześniejsze odrzucenia i istnienie domeny. Niedostępne sprawdzenie jest pomijane, a wiadomość i tak wychodzi.
* **Przechowywanie wyniku sprawdzenia domeny, sekundy** — jak długo pamiętać odpowiedź o domenie, aby nie pytać DNS przy każdej wiadomości.

---

## 6. Konfiguracja

Zasady bezpiecznej wysyłki. Wszystkie wartości oprócz ostatniego przełącznika to liczby.

* **Wielkość partii próbnej** — ile wiadomości wysłać najpierw, aby ocenić wynik, zanim wyjdzie cały nakład. `0` wyłącza próbę. Do próby najpierw trafia po jednym adresie z każdej domeny pocztowej, resztę dobiera się losowo. Gdy próba zostanie wysłana, wysyłka przechodzi w stan „Czeka na decyzję”. Pozostałe wiadomości wychodzą dopiero po działaniu „Wyślij resztę odbiorców” na karcie „Strona główna”.
* **Najmniejsza grupa odbiorców z partią próbną** — grupa odbiorców mniejsza od tej wielkości jest wysyłana w całości, bez próby: na małej grupie próba niczego nie pokazuje.
* **Okno oceny odrzuceń, wiadomości** — odsetek odrzuceń jest liczony z ostatnich wyników i oceniany dopiero wtedy, gdy zbierze się ich tyle.
* **Udział twardych odrzuceń zatrzymujący wysyłkę, procent** — po osiągnięciu tego odsetka wysyłka sama się zatrzymuje i przechodzi w stan „Zatrzymana”. Do odsetka wliczane są tylko odrzucenia, które serwer pocztowy zgłosił bezpośrednio podczas wysyłania, a tak dzieje się tylko przy transporcie `SMTP`. Przy wysyłaniu przez `PHP mail()` i `Sendmail` odrzucenia przychodzą później jako raporty o niedoręczeniu i nie są wliczane do odsetka, dlatego wysyłka sama się nie zatrzyma. Obserwuj kolumnę „Odrzuceń” i zatrzymuj ją ręcznie. Niewysłane wiadomości pozostają wstrzymane. Wypuszcza je działanie „Wyślij resztę odbiorców”.
* **Odrzuceń, zanim adres wypadnie z wysyłek masowych** — po tylu twardych odrzuceniach adres przestaje otrzymywać **wysyłki**. Odrzucenie, które dotyczy samej skrzynki (nie istnieje, jest wyłączona, domena nie przyjmuje poczty), wyklucza adres od razu, bez liczenia. Wiadomości transakcyjne (odzyskiwanie hasła, powiadomienia) są na taki adres wysyłane zawsze.
* **Dodawaj link rezygnacji** — „Tak”: każda wiadomość wysyłki zawiera osobisty link „Wypisz się z newslettera” i nagłówki wypisania jednym kliknięciem. „Nie”: wiadomość wychodzi bez linku i bez tych nagłówków. Link wyłącza się, gdy adres witryny, z której idzie wysyłka, jest niedostępny dla odbiorców i link się u nich nie otworzy.

> [!CAUTION]
> Zero w oknie oceny lub w progu odrzuceń czyni zasady bezsensownymi, dlatego pola są sprawdzane przy zapisie. Okno nie może być zerowe, a próg wykluczenia równy zeru wyłączyłby adres już po pierwszym odrzuceniu.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje pole i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole otrzymuje wartość domyślną, podaną w ostatniej kolumnie.

| Pole | Od | Do | Domyślnie |
| --- | --- | --- | --- |
| Wielkość partii próbnej | 0 | 1000000 | 100 |
| Najmniejsza grupa odbiorców z partią próbną | 0 | 10000000 | 500 |
| Okno oceny odrzuceń, wiadomości | 1 | 1000000 | 100 |
| Udział twardych odrzuceń zatrzymujący wysyłkę, procent | 1 | 100 | 10 |
| Odrzuceń, zanim adres wypadnie z wysyłek masowych | 1 | 100 | 2 |
| Port SMTP | 1 | 65535 | 587 |
| Limit czasu połączenia, sekundy | 1 | 600 | 10 |
| Port POP3 | 1 | 65535 | 995 |
| Wiadomości na jedno uruchomienie | 1 | 10000 | 25 |
| Wiadomości na minutę, 0 wyłącza limit | 0 | 100000 | 60 |
| Próby dostarczenia | 1 | 100 | 5 |
| Odstęp przed ponowieniem, sekundy | 1 | 86400 | 300 |
| Przechowywanie dostarczonych wiadomości, dni | 1 | 3650 | 30 |
| Przechowywanie dostarczonych wysyłek, dni | 1 | 3650 | 3 |
| Przechowywanie wyniku sprawdzenia domeny, sekundy | 60 | 31536000 | 604800 |
