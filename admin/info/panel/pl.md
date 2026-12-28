# Panel administratora

Ta strona opisuje to, co jest takie samo na wszystkich ekranach panelu administratora. To nagłówek i menu, okno „Opcje”, szybkie przejście Ctrl+K, dzwonek, koniec sesji, pływające menu, listy i formularze. Otwiera ją pozycja **Pomoc** w oknie „Opcje” i w Ctrl+K.

Jeśli SLAED CMS pomaga Ci w pracy, możesz [przyznać projektowi gwiazdkę na GitHubie](https://github.com/SLAED-CMS/SLAED).

> [!TIP]
> Prawie wszystko tutaj działa z klawiatury. Zestawienie klawiszy — na końcu strony.

---

## 1. Od czego zacząć

Panel składa się z działów. Są w menu po lewej i jako kafelki na stronie głównej, w trzech grupach:

* **Administrator** — działy samego systemu. To „Konfiguracja”, „Kreator strony”, „Bloki i banery”, „Moduły”, „Kategorie”, „Komentarze”, „Administracja”, „Grupy”, „Dodatkowe pola” i „Bezpieczeństwo”. Należą tu także „Baza danych”, „Aktualizacje”, „Harmonogram zadań”, „Poczta”, „Prywatne wiadomości”, „Ulubione”, „Oceny”, „Statystyki”, „Monitoring”, „Dzienniki”, „Menedżer plików” i „Edytor języków”.
* **Moduły** — moduły witryny, które mają własny dział w panelu, na przykład „Użytkownicy”, „Treści” i „Forum”.
* **Typy treści** — „Aktualności”, „Katalog plików”, „Pytania i odpowiedzi” i typy utworzone przez Ciebie. Pozycja otwiera listę materiałów tego typu.

W panelu pracują administratorzy dwóch rodzajów. **Administrator z pełnym dostępem** widzi wszystkie trzy grupy. **Administrator modułów** widzi tylko te moduły i typy treści, które zaznaczono mu w dziale „Administracja”. Grupy „Administrator” on nie ma.

Pierwsze kroki na nowej witrynie:

1. **Konfiguracja** — nazwa i adres witryny, język, motyw.
2. **Moduły** — które moduły witryny są włączone i kto je widzi.
3. **Treści** i **Kategorie** — typy treści i ich rubryki.
4. **Bloki i banery** oraz **Kreator strony** — co stoi w kolumnach i na stronach witryny.
5. **Bezpieczeństwo** — logowanie do panelu, blokady i ochrona przed robotami.

Każdy dział ma własną pomoc. Otwiera ją pozycja **Pomoc** w menu „…” działu albo karta „Pomoc” w jego nagłówku.

---

## 2. Nagłówek i menu

* **Logo** prowadzi na stronę główną panelu. Pierwsze naciśnięcie klawisza Tab na stronie pokazuje link „Przejdź do treści”. Pomija on nagłówek i menu.
* **Linki nagłówka** u administratora z pełnym dostępem — „Strona główna”, „Bloki i banery”, „Moduły”, „Kategorie”, „Witryna”, „Profil” i „Wyloguj się”. Administrator modułów widzi powitanie ze swoim imieniem, „Strona główna”, „Witryna”, „Profil” i „Wyloguj się”. „Witryna” i „Profil” otwierają się w nowej karcie.
* **Menu działów** po lewej zaznacza dział, w którym jesteś. Pole **Znajdź sekcję** nad menu zawęża listę w miarę wpisywania. Szuka według nazwy i klucza działu, a jeśli nic się nie znalazło, menu odpowiada „Nie znaleziono sekcji.” Kliknięcie nagłówka bloku menu zwija i rozwija blok. Liczba na pozycji to kolejka działu (nowi użytkownicy, komentarze lub materiały do sprawdzenia). Przy zerze jej nie ma.
* **Menu „…”** przy pozycji i przy kafelku strony głównej otwiera się kliknięciem lub klawiszem Enter. Jego pozycje to ikony, nazwa każdej jest w podpowiedzi pod kursorem. Administrator z pełnym dostępem widzi „Pełna edycja” (formularz modułu w dziale „Moduły”), „Konfiguracja”, „Kategorie”, „Zobacz na stronie” i „Pomoc”. Są tam też „Przypnij do pływającego menu” oraz „Dezaktywuj” albo „Aktywuj”. „Konfiguracja” i „Kategorie” są tylko przy module z ustawieniami i z kategoriami, „Zobacz na stronie” — tylko przy włączonym module witryny. Administrator modułów widzi jedno przypięcie. W postaci zamkniętej to jeden przystanek klawisza Tab, same pozycje są osiągalne dopiero po rozwinięciu. Wyłączenie modułu z menu następuje od razu, a na serwer trafia po 10 sekundach — do tego czasu cofa je „Cofnij” w powiadomieniu. Wyłączony dział panelu znika z menu i ze strony głównej, ponownie włącza się go w dziale „Moduły”.
* **Kolejność działów.** Pod kursorem w miejscu ikony pozycji pojawia się uchwyt: za niego przeciąga się dział wyżej lub niżej w jego bloku: „Administrator”, „Moduły” albo „Typy treści”. Kolejność zapisuje się od razu i obowiązuje dla Ciebie w tej przeglądarce: w menu, w kafelkach strony głównej i na liście **Wszystkie sekcje panelu** pływającego menu na witrynie. Kliknięcie uchwytu otwiera dział, tak jak kliknięcie ikony. W zwiniętym menu uchwytu nie ma.
* **Zwinięte menu.** Przycisk „Zwiń menu” obok pola **Znajdź sekcję**, klawisz `[` albo wiersz „Zwiń menu” w Ctrl+K zwijają menu do wąskiej kolumny ikon. Ponowne naciśnięcie je rozwija. W zwiniętym menu strzałki w górę i w dół przechodzą po ikonach. Stan zapisuje się dla tej przeglądarki.
* **Na telefonie** menu to wysuwany panel za przyciskiem „Menu”; dopóki jest otwarty, reszta strony jest niedostępna, Escape go zamyka.
* **Tytuł karty przeglądarki** podaje dział i otwartą kartę, na przykład „Komentarze - Moderacja - Administrator - Witryna”.

---

## 3. Opcje

Przycisk **Opcje** w nagłówku otwiera okno ustawień administratora. Każdy wiersz działa od razu, bez przeładowania; stronę przeładowuje tylko język.

* **Motyw** — jasny, systemowy (jak w systemie operacyjnym) albo ciemny.
* **Ruch** — „Wyłączone” gasi wszystkie animacje i przejścia panelu: bieg cyfr, odblask na kafelkach, światło wzdłuż ramki, kręgi od kliknięcia. Cyfry od razu przyjmują wtedy nową wartość. Jeśli w systemie włączone jest „ogranicz ruch”, panel zachowuje się tak samo bez tego ustawienia.
* **Dźwięk** — głosy panelu (sekcja 10). Domyślnie włączony.
* **Wygaszacz ekranu** — po ilu minutach bezczynności pokazać wygaszacz (sekcja 11): wyłączony, 1, 5 lub 15 minut; domyślnie 1 minuta.
* **Pływające menu** i **Menu na stronie** — czy pokazywać pływające menu (sekcja 8) w panelu i na witrynie, każde osobno. Bez pływającego menu blok „Administracja” z własnymi linkami i „Obserwacją” stoi w lewej kolumnie każdej strony panelu, a nie tylko strony głównej.
* **Położenie menu** — przy której krawędzi ekranu ustawić pływające menu. Menu można ustawić u góry, po prawej, u dołu lub po lewej. „Dowolne” pojawia się samo, gdy menu zostało przeciągnięte. Dopóki krawędź nie jest wybrana, menu stoi u dołu. Przy lewej i prawej krawędzi ustawia się pionowo.
* **Edytor** — edytor tekstu, w którym piszesz w panelu.
* **Język** — język panelu; jest tylko na witrynie wielojęzycznej.

Motyw, ruch, oba menu, zwinięte menu działów, widok i liczba wierszy list, przypięcia i kolejność działów menu są przechowywane w plikach cookie. To pamięć tej przeglądarki dla tej witryny. Działają w tej przeglądarce od pierwszego narysowania strony. Po wyczyszczeniu danych przeglądarki wracają do początkowych. Dźwięk, wygaszacz ekranu, miejsce pływającego menu i sortowanie list są przechowywane w samej przeglądarce i nie działają na innym urządzeniu. Edytor jest zapisywany na koncie administratora.

Na dole okna — link **Pomoc** do tej strony.

---

## 4. Szybkie przejście (Ctrl+K)

Ctrl+K (na Macu — Cmd+K) otwiera okno szybkiego przejścia na każdym ekranie, chyba że otwarte jest inne okno. Wpisz część nazwy, a wiersze zawężają się w miarę wpisywania. Strzałki wybierają, Enter wykonuje, Escape zamyka. To samo okno otwierają przycisk „Szybkie przejście” obok pola **Znajdź sekcję** i ikona „Szybkie przejście” pływającego menu w panelu. Jeśli nic nie pasuje, okno odpowiada „Nic nie znaleziono”.

* **Działania** — zwinięcie lub rozwinięcie menu, trzy tryby motywu, ruch, okno „Opcje”, ta pomoc.
* **Sekcje** — wszystkie działy, które są dla Ciebie otwarte.
* **Ustawienia** — tylko na stronie z polem „Znajdź ustawienie”. Takie pole jest w „Konfiguracji” i na karcie „Transport” działu „Poczta”. Jest tu każde pole formularza, wybór otwiera jego kartę i ustawia kursor w polu.

---

## 5. Dzwonek i „Wymagają uwagi”

**Dzwonek** w nagłówku pokazuje, ile łącznie czeka na decyzję. Pod kursorem lub po kliknięciu pokazuje kolejki według działów. To nowi użytkownicy, komentarze do sprawdzenia, materiały do sprawdzenia każdego typu i kolejka pomocy technicznej. Pozycja otwiera listę kolejki. W dzwonku są tylko kolejki, w których ktoś czeka, najdłuższa na górze. Gdy nikt nie czeka, dzwonek odpowiada „Brak informacji”.

Na stronie głównej te same kolejki stoją jako blok **Wymagają uwagi** w kolumnie. W bloku widać wszystkie kolejki, puste stoją na dole. Liczby odświeżają się same z odstępem „Powiadomienia” z „Konfiguracji” (domyślnie raz na minutę), także na ukrytej karcie. Dopóki karta jest ukryta, liczba nowych pozycji stoi w jej tytule w nawiasie i znika, gdy na nią wrócisz.

Komentarze widzi tylko administrator z pełnym dostępem. Administrator modułów widzi kolejki swoich modułów. Pusta kolejka na liście działu mówi „Wszystko sprawdzone: kolejka jest pusta.”

---

## 6. Koniec sesji

Sesja administratora kończy się, jeśli w panelu nie było działania dłużej niż limit bezczynności. Limit ustawia pole „Limit bezczynności sesji administratora” w dziale „Bezpieczeństwo” → „Konfiguracja” (domyślnie 60 minut); obowiązuje mniejsza z dwóch wartości: ten limit i czas życia sesji PHP.

* Działanie to każde żądanie panelu, na przykład przejście, zapis albo działanie na liście. Odpytywania dzwonka, kokpitu i okna „Obserwacja” nie przedłużają sesji, dlatego otwarta i zapomniana karta nie utrzymuje jej w nieskończoność. Przeglądanie stron witryny również nie przedłuża sesji.
* Dwie minuty przed końcem pojawia się okno **Sesja dobiega końca** z odliczaniem. Przy limicie krótszym niż cztery minuty okno pojawia się w połowie limitu. **Przedłuż sesję** zaczyna limit od nowa, **Wyloguj się** kończy ją od razu. Niezapisane zmiany formularza po zakończeniu sesji przepadną.
* Przy zerze strona przechodzi do formularza logowania. Po zalogowaniu panel otwiera ten sam dział, na którym skończyła się sesja, nawet po błędnym haśle. Odliczanie jest uzgadniane między kartami: działanie w jednej przedłuża także pozostałe.
* Formularz logowania pyta o „Nick” i „Hasło”, a przy włączonej ochronie przed robotami pokazuje także ją. Błędna nazwa lub hasło dają odpowiedź „Błędny login! Spróbuj jeszcze raz...” Po pięciu nieudanych próbach z jednego adresu dla jednej nazwy albo trzydziestu dla dowolnych nazw formularz odpowiada „Zbyt wiele nieudanych prób. Spróbuj ponownie za 15 minut.”

---

## 7. Strona główna

Na górze strony głównej są komunikaty. Administrator z pełnym dostępem widzi komunikat o nowej wersji SLAED CMS z linkami do strony wersji i do działu „Aktualizacje”. Jeśli wersja usuwa luki w zabezpieczeniach, komunikat jest czerwony. Pod nim są notatki serwera aktualizacji, każdą usuwa przycisk **Ukryj**. Niżej są „Notatki administratora” z „Konfiguracji”, widzą je wszyscy administratorzy.

Nad kafelkami modułów u administratora z pełnym dostępem stoi **kokpit** „Stan systemu”. Ma cztery pierścienie, lampkę sygnału zbiorczego, wiersz liczb i ikonę odświeżania, „chip na żywo”. Pod kursorem chip pokazuje stan „Na żywo” lub „Wstrzymano”, odstęp i czas ostatniego odświeżenia. Przycisk „Pauza” w nim zatrzymuje odświeżanie, „Wznów” je przywraca. Lampka i jej szesnaście kontroli przychodzą razem ze stroną. Pierścienie przychodzą z pierwszym odpytaniem zaraz po załadowaniu, a dalej z odstępem „Bloki na żywo panelu” (domyślnie 10 sekund), dopóki karta jest otwarta. Co oznacza każdy pierścień i każdy sygnał, wyjaśnia pomoc działu „Monitoring”.

Lampka to szklany dysk, wokół którego biegnie kometa w kolorze stanu. W środku są trzy wiersze. To znak i liczba zaliczonych kontroli z szesnastu, pasek z szesnastu kresek (po jednej na kontrolę) i słowo stanu. Słowo jest takie samo jak w wierszu nad pierścieniami. Zaliczona kontrola to krótka kreska, kontrola z uwagą staje się wysoką kreską swojego koloru; pod kursorem kreska podaje swoją kontrolę i jej wynik. Kliknięcie lampki otwiera listę uwag z linkami do działów.

Gdy odpytanie przynosi zmianę, liczba zaliczonych kontroli i kreska, która zmieniła poziom, krótko rozbłyskują, a kolor lampki płynnie przechodzi w nowy. Pauza chipa na żywo zatrzymuje kometę i bieg po kreskach: nieruchoma lampka oznacza, że liczby się nie odświeżają. Jeśli migawka serwera jest starsza niż trzy odstępy odpytywania (domyślnie 30 sekund), lampka dodatkowo blednie — liczby są nieaktualne, choć odpytywanie trwa.

| Stan | Kiedy | Lampka |
|---|---|---|
| Stan stabilny | wszystkie kontrole zaliczone | zielona, kometa biegnie spokojnie |
| Wymaga uwagi · N | są ostrzeżenia | żółta, kometa szybciej, lampka pulsuje |
| Awaria · N | jest co najmniej jedna awaria | czerwona, kometa pędzi, płyta kokpitu rozbłyskuje |
| Cisza | wszystkie kontrole zaliczone, ale w ostatniej godzinie witryna miała mniej niż 20 wyświetleń (według statystyki) | niebieska, kometa powolna, kreski leżą |

Kontrola, której zadanie jeszcze ani razu się nie uruchomiło, daje niebieską kreskę „czeka na pierwsze uruchomienie” i nie zmienia stanu lampki. Tak bywa z kopią zapasową i autotestem zaraz po instalacji.

„Cisza” nie zależy od pory dnia: zapada, gdy witryna jest pusta. Jeśli moduł statystyki nie liczy odwiedzin, ciszy nie ma.

Niżej — kafelki dwóch grup: „Administracyjne i systemowe moduły panelu” (tylko u administratora z pełnym dostępem) i „Moduły użytkowników i publiczne moduły witryny”. Kliknięcie nagłówka grupy zwija i rozwija grupę. Na kafelku są nazwa, klucz modułu i to, kto widzi moduł na witrynie: „Wszyscy odwiedzający”, „Tylko użytkownicy” albo „Tylko administratorzy”. Lampka na ikonie pokazuje, czy moduł jest włączony, jej podpowiedź to „Aktywowany” albo „Zdezaktywowany”. Pole **Znajdź sekcję** nad kafelkami zawęża je w miarę wpisywania, „…” kafelka to to samo menu co przy pozycji menu. W kolumnie — bloki „Wymagają uwagi” i „Administracja” (ten drugi opisuje pomoc działu „Bloki i banery”).

Dział modułu, którego tabele nie są zainstalowane, zamiast swojego ekranu pokazuje komunikat „Tabele tego modułu nie są zainstalowane: otwórz «Moduły» i wybierz «Instalacja tabel bazy» w wierszu modułu.”

Pod modułami witryny — blok **Typy treści witryny utworzone w module „Treści”**: „Aktualności”, „Katalog plików”, „Pytania i odpowiedzi” i typy utworzone przez Ciebie w dziale „Treści”. Taki sam blok stoi w menu po lewej po „Modułach” i jako grupa na liście **Wszystkie sekcje panelu** na witrynie. Kafelek otwiera listę materiałów typu, jego liczba to kolejka typu: materiały do sprawdzenia, a w pomocy technicznej — zgłoszenia, które czekają na odpowiedź. W „…” — edycja typu, jego kategorie, witryna, pomoc „Treści” i przypięcie. Typ włącza się i wyłącza na karcie „Typy” działu „Treści”. Administrator modułów widzi tylko typy, które moderuje.

---

## 8. Pływające menu

Wąski pływający pasek przy krawędzi ekranu, taki sam w panelu i na witrynie. Na witrynie widzi go tylko zalogowany administrator.

* **Znak SLAED** prowadzi na stronę główną panelu. Na witrynie widnieje na nim łączna liczba oczekujących we wszystkich kolejkach.
* **Ta strona w panelu** (tylko na witrynie) — edycja otwartego materiału, jeśli masz prawo go edytować, w przeciwnym razie dział materiałów jego typu albo dział modułu strony.
* **Kreator strony** (administrator z pełnym dostępem) otwiera dział „Kreator strony”.
* **Przypięte działy** — do ośmiu. Dział przypina pozycja **Przypnij do pływającego menu** w jego „…” w menu lub na kafelku strony głównej. Na witrynie przypina go gwiazdka na liście **Wszystkie sekcje panelu**. Lista przypięć jest wspólna dla panelu i witryny. „Cofnij” w powiadomieniu przywraca poprzednią listę. Przy przypiętym dziale ta sama pozycja nazywa się „Odepnij od pływającego menu”. Dziewiątego działu menu nie przyjmuje i odpowiada „Pływające menu ma już 8 sekcji. Odepnij jedną z nich, aby dodać nową.”
* **Szybkie przejście** (w panelu) otwiera okno Ctrl+K.
* **Kolejka** (na witrynie) — ikony kolejek, w których ktoś czeka, nie więcej niż cztery. Liczby są te same co przy dzwonku i odświeżają się same.
* **Wszystkie sekcje panelu** (na witrynie) — działy, które są dla Ciebie otwarte, w tych samych grupach co w menu panelu. Pole „Znajdź sekcję” zawęża listę.
* **Pierścień „Obserwacji”** (administrator z pełnym dostępem) otwiera okno „Obserwacja”. Są tam też **Własne linki** z bloku „Administracja” i **Wyloguj się**. Pierścienia nie ma, dopóki w „Konfiguracji” wyłączone są sesje odwiedzających.
* **Wizytówka administratora** (ikona z pierścieniem) — imię i rola, bieżące i poprzednie logowanie, IP, pozostały czas sesji i ustawienia samego menu. Ustawienia to położenie (poziomo lub pionowo), „Przywróć na miejsce”, powiększanie ikon pod kursorem i „Zwiń menu”.
* **Przesuwanie.** Menu przeciąga się za uchwyt w dowolne miejsce i zapamiętuje je. Z klawiatury ustaw fokus na uchwycie. Strzałki przesuwają menu (z Shift — długim krokiem), Home przywraca je do krawędzi z „Opcji”. Obok uchwytu są przyciski „Obróć menu” i „Zwiń menu”. Miejsce, położenie i zwinięcie menu na witrynie są zapamiętywane osobno od panelu.

Administrator modułów widzi w menu tylko swoje działy i ich kolejki, bez własnych linków i „Obserwacji”.

---

## 9. Listy działów

Wszystkie listy panelu są zbudowane tak samo; co robią wiersze konkretnej listy, opisuje pomoc jej działu.

* **Filtr** nad listą — pola z etykietami; lista zmienia się bez przeładowania, filtr i strona zostają w adresie, dlatego link można zapisać, a „Wstecz” przywraca poprzedni widok.
* **Widok listy** — przełącznik nad tabelą: standardowy, pełny (tekst nie jest przycinany), kompaktowy i karty. Jeden wybór dla wszystkich list panelu. Na telefonie wiersze są zawsze kartami.
* **Sortowanie** — kliknięcie lub Enter na nagłówku kolumny; wybrane sortowanie jest zapamiętywane dla każdej listy osobno.
* **Wierszy na stronie.** Zakres „Pokazano 1–25” w stronicowaniu otwiera wybór liczby wierszy. Można wybrać 10, 25, 50, 100, 250 wierszy albo własną liczbę od 5 do 1 000. Można też pokazać wszystkie wiersze na jednej stronie, dopóki w filtrze jest nie więcej niż 1 000 wierszy. Jeden wybór dla wszystkich list panelu. „Przywróć domyślne” przywraca liczbę z „Konfiguracji” („Wierszy na stronie panelu domyślnie”), jest ona oznaczona kropką. Po wyborze zostajesz na tym samym wierszu, a powiadomienie o nowej liczbie wierszy ma przycisk „Cofnij”.
* **Data** jest pokazana względnie („5 minut temu”), dokładny czas — w wyskakującej podpowiedzi pod kursorem. Ikona **i** w wierszu otwiera szczegóły wiersza.
* **Usuwanie i zmiana statusu** następują od razu, bez pytania. Wiersz znika albo lampka się przełącza, a na dole pojawia się powiadomienie z przyciskiem **Cofnij** i pierścieniem odliczania. Na serwer działanie trafia po 10 sekundach albo przy opuszczeniu strony. Jeśli serwer odmówi, wiersz wróci i pojawi się komunikat o błędzie. Pytanie pada tylko przed czymś nieodwracalnym i przed tym, co dotyczy wielu:
  * czyszczenie i usuwanie tabel bazy, instalacja i usuwanie tabel modułu;
  * usunięcie administratora, grupy, typu treści i jego pozostałości;
  * „Wyślij resztę odbiorców” i „Zatrzymaj wysyłkę” w dziale „Poczta”.
* **Zaznaczanie wierszy.** Pole wyboru na końcu wiersza, „Zaznaczono: N” i wybór działania na dole. W wyborze są działania tej listy: „Aktywuj”, „Dezaktywuj”, usuwanie albo przeniesienie. Przycisk **OK** działa, gdy zaznaczony jest co najmniej jeden wiersz. Strona zaznaczona w całości proponuje **Zaznacz wszystkie N** — działanie dla całej listy pod filtrem, porcjami, z paskiem postępu i pauzą. Porcje zaczynają się po 10 sekundach, do tego czasu działanie cofa „Cofnij”. Zamknięta karta zatrzymuje porcje.
* **Lista nie dotarła** — poprzednie wiersze zostają, a nad nimi pojawia się komunikat „Nie udało się wczytać listy: serwer nie odpowiedział. Zaznaczenia i filtry zostały zachowane.” z przyciskiem **Spróbuj ponownie**.
* **Pusta lista** odpowiada „Brak informacji”, a pod filtrem — „Nic nie znaleziono” z przyciskiem czyszczenia filtra.
* **Znak „i”.** Wartość od 16 znaków w wąskiej kolumnie otwiera się w całości po najechaniu lub ustawieniu fokusu na niebieskim znaku „i” przed nią. Krótsza wartość pokazuje pełny tekst w podpowiedzi przeglądarki.

---

## 10. Dźwięk

Krótkie głosy odpowiadają na działanie albo zdarzenie. To sukces i błąd powiadomienia, pytanie i okno końca sesji, nowość w kolejce dzwonka i „Zwycięstwo”. „Zwycięstwo” rozbrzmiewa, gdy odroczone działanie opróżniło kolejkę. Strona milczy do pierwszego dotknięcia, a ten sam głos rozbrzmiewa nie częściej niż raz na 2,5 sekundy.

Wszystkie głosy wyłącza wiersz **Dźwięk** w „Opcjach”. Poszczególne grupy (alerty, prywatne wiadomości, zwycięstwa, kolejka moderacji) włącza się w ustawieniach profilu na witrynie, część „Dźwięk”. Oba ustawienia są przechowywane w tej przeglądarce. W profilu to wiersze „Dźwięk powiadomień i pytań”, „Dźwięk wiadomości prywatnych”, „Dźwięk kolejki moderacji” i „Dźwięk opróżnionej kolejki”. Dźwięk kolejki moderacji jest początkowo wyłączony, dlatego głos nowości w kolejce dzwonka rozbrzmiewa dopiero po jego włączeniu.

---

## 11. Wygaszacz ekranu

Po wybranych w „Opcjach” minutach bez ruchu myszy, klawiszy i dotknięć panel pokazuje wygaszacz „Odrodzenie” z ikoną wersji. Każdy ruch przywraca stronę. Wygaszacz nie zaczyna się nad otwartym oknem ani na ukrytej karcie; przy wyłączonym ruchu widać tylko ikonę.

---

## 12. Formularze

Przed opuszczeniem strony z niezapisanym formularzem panel pyta „Zmiany nie zostały zapisane. Wyjść bez zapisywania?” — przy przejściu przez link i przy wysłaniu innego formularza; przy zamknięciu i odświeżeniu karty pyta przeglądarka. Pole, któremu przywrócono poprzednią wartość, nie jest uznawane za zmianę. Pola wyboru wierszy listy i filtry nie pytają.

---

## 13. Okna, kafelki i paski

„Statystyki”, „Monitoring” i podsumowania innych działów są zbudowane z tych samych części.

* **Pierścień i pasek** pokazują udział w rzeczywistym limicie. Kolor zależy od udziału: do 50% zielony, do 75% niebieski, do 95% żółty, powyżej czerwony; w OPcache odwrotnie, tam niepokoi mały udział trafień. Tam, gdzie zapełniony pasek nie jest alarmem (dziennik, kampania wysyłki, pobrana część pakietu), pasek pozostaje zielony. Wielkość bez limitu (czas generowania, zapytania, online) jest podana liczbą.
* **Liczby** są zapisywane według języka panelu: część ułamkową oddziela przecinek, w angielskim — kropka.

Gdy **Ruch** jest wyłączony (sekcja 3), okna stoją od razu, a liczby od razu pokazują wartość.

**Pomoc działu** również stoi w oknie. Nad nim biegnie szyna z nazwami jej sekcji. Kliknięcie nazwy prowadzi do sekcji, a podczas czytania szyna pozostaje na ekranie i zaznacza sekcję, która jest właśnie przed oczami. Jeśli nazwy się nie mieszczą, szynę przesuwają strzałki po bokach. Administrator z pełnym dostępem edytuje pomoc w edytorze pod nią, jeśli w „Konfiguracji” włączone jest „Aktywować edytor stron pomocy?”

---

## 14. Klawisze

Klawisze bez Ctrl działają, dopóki kursor nie stoi w polu wpisywania i nie jest otwarte okno. Na liście podpowiada je ikona „i” obok przełącznika widoku.

| Klawisze | Gdzie | Działanie |
|---|---|---|
| Ctrl+K | wszędzie | szybkie przejście |
| `[` | wszędzie oprócz telefonu | zwinięcie lub rozwinięcie menu |
| `/` | wszędzie | pole wyszukiwania filtra listy, „Znajdź ustawienie”, a gdzie ich nie ma — „Znajdź sekcję” |
| ↑ ↓ | zwinięte menu | przechodzenie po ikonach |
| J, K | lista | wiersz niżej i wyżej |
| X | lista | zaznaczenie wiersza pod kursorem |
| E | lista | edycja wiersza pod kursorem |
| ← → | lista ze stronicowaniem | poprzednia i następna strona |
| Escape | okno, panel podpowiedzi, menu na telefonie | zamknięcie |
| strzałki, Shift+strzałki, Home | uchwyt pływającego menu | przesuwanie menu, długi krok, powrót na miejsce |

---

## Dla administratora serwera i programisty

### Ruch i światło

Liczby pierścieni i wiersza biegną od poprzedniej wartości do nowej, a łuki pierścieni wypełniają się za nimi; pierwsze odpytanie prowadzi je od zera. Dopóki liczba biegnie, jest powiększona i świeci na zielono, a gdy się zatrzyma, wraca do swojego rozmiaru i koloru. Tak samo biegną liczby kolejek w menu, na kafelkach i w bloku „Wymagają uwagi”, liczby prezentacji na witrynie i procenty ankiety.

Strona otwiera się od razu w całości, bez pojawiania się kafelków. Kafelek pod kursorem jaśnieje tam, gdzie jest kursor. Pod kursorem wzdłuż ramki kokpitu, kafelka strony głównej i okna działu biegnie pasmo światła. Kliknięcie kafelka, pozycji menu, wiersza „Wymagają uwagi” i przycisku kokpitu rozchodzi się kręgiem od punktu kliknięcia; formularze i listy działów go nie dają.

**Okna** stają na miejscu po kolei, gdy trafiają na ekran, a liczby w nich biegną od zera. Kafelek z liczbami jaśnieje tam, gdzie jest kursor. Wykres rysuje się raz; przy odświeżeniu danych linie tylko się przesuwają.

Wszystko to wyłącza wiersz **Ruch** w oknie „Opcje” (sekcja 3).

### Nazwy okien formularzy

Krótki formularz ustawień stoi w oknie z nazwą. Jedyne okno karty „Konfiguracja” nazywa się **Podstawowe**. Pod kartą z własną nazwą („Dostęp”, „OAuth” w dziale „Bezpieczeństwo”) okno nazywa się tak jak karta. Formularz z kilku grup („Użytkownicy”, „Menedżer plików”) umieszcza każdą grupę we własnym oknie. Długi formularz jest podzielony na okna według treści. Tak podzielone są „Konfiguracja”, „Transport” w „Poczcie”, ustawienia działów „Bezpieczeństwo”, „Forum” i „Mapa strony” oraz użytkownik w „Użytkownikach”. Formularz grupy stoi w trzech oknach, a w „Edytorze języków” każda stała ma własne okno. Przycisk zapisu stoi pod oknami. Formularz jednego wpisu stoi w oknie z jego nazwą w liczbie pojedynczej — „Blok”, „Kategoria”, „Zadanie”, „Ankieta”. Przy edycji w nagłówku po nazwie stoi nazwa samego wpisu, przy dodawaniu nagłówek jest bez niej. Formularz jednego działania („Konserwacja” w „Bazie danych”, „Zerowanie” w „Użytkownikach”, „Import” w dziale „Treści”) bierze nazwę swojej karty. W formularzu z własnymi kartami („Kategorie”, typ w dziale „Treści”) pod każdą kartą jest własne okno z jej nazwą. Formularz z jednego edytora — kod bloku, plik mapy strony, zapytanie do bazy, pomoc działu — stoi bez okna, ponieważ edytor ma własną ramkę. Część strony z własnym działaniem („Wyślij archiwum” w „Aktualizacjach”, karta robocza zgłoszenia w dziale „Treści”) to też okno, a jego przycisk stoi w środku. Tabela nie jest umieszczana w oknie: nad nią zostaje nagłówek.
