# Użytkownicy

W dziale **„Użytkownicy”** administrator prowadzi konta uczestników witryny i ustawia rejestrację, awatary oraz logowanie przez Google i Microsoft.

---

## 1. Zarządzanie użytkownikami (Strona główna)

Na karcie „Strona główna” jest lista wszystkich zarejestrowanych uczestników.

### Tabela uczestników

* **Kolumny** — „Nr”, „Nick”, „Adres IP”, „E-Mail”, „Rejestracja” i „Opcje”.
* **Podpowiedzi** — ikona `(i)` przed nickiem otwiera podpowiedź. Są w niej „Hash przeglądarki”, „Ostatnia wizyta”, „Specjalna grupa”, „Witryna”, „Płeć” i „Punkty” uczestnika.
* **Szybkie wyszukiwanie** — wyszukiwanie obejmuje jedno pole, a na początku wybrane jest „Nick”. Na liście „Szukaj” są jeszcze „Nr”, „E-Mail”, „Adres IP”, „Link” i „Punkty”. Wybierz pole i wpisz wartość. „Link” szuka według adresu witryny z profilu. „Punkty” pokazują tych, którzy mają nie mniej punktów niż wpisana liczba. Pozostałe pola znajdują wpis po części wartości.
* **Opcje** — kolumna „Opcje” rozwija działania wiersza. „Pełna edycja” otwiera formularz uczestnika; otwiera go też klawisz E na wierszu pod kursorem. „Powiązania OAuth” pokazuje usługi zewnętrzne powiązane z uczestnikiem. „Zablokuj adres IP” jest dostępne, gdy adres uczestnika jest znany. „Usuwanie obiektu” usuwa konto.
* **Specjalna grupa** — przy nicku uczestnika grupy specjalnej jest fioletowy chip z jej nazwą. Nick jest pokazywany w całości, a długa nazwa grupy jest ucinana wielokropkiem. Pełną nazwę widać w podpowiedzi chipa. W widoku „Pełny” i w kartach chip przenosi się w całości pod nick. Lista **„Specjalna grupa”** w filtrze pokazuje tylko jej uczestników. Wybór działa od razu i łączy się z wyszukiwaniem.
* **Poczta, wizyta, wkład i punkty** — cztery kolejne listy filtra zawężają wybór i łączą się z wyszukiwaniem i grupą specjalną. **E-Mail** z wartością „Niedoręczalny” zostawia tych, których adres jest w dziale „Poczta” na karcie „Odrzucenia”. **Ostatnia wizyta** z wyborem „Ponad rok temu”, „Ponad 5 lat temu” albo „Ponad 10 lat temu” liczy od ostatniej wizyty. U kogoś, kto ani razu nie odwiedził witryny, liczy się od daty rejestracji. „Nigdy” zostawia tych, którzy ani razu nie odwiedzili witryny. **Wkład** liczy razem komentarze, wiadomości na forum i materiały uczestnika, a jego wartości to „Nie”, „Do 5” i „Do 20”. Lista **Punkty** ma wartości „Do 100”, „Do 500” i „Do 1000”. Wybór działa od razu.
* **Blokada adresu** — w kolumnie „Adres IP” jest adres, z którego uczestnik logował się ostatnio. Działanie „Zablokuj adres IP” otwiera dział „Bezpieczeństwo” z tym adresem w formularzu blokady. Adres jest blokowany po zapisaniu tamtego formularza.

**Zaznaczone.** Pole wyboru na końcu wiersza albo klawisz X na wierszu pod kursorem (kursor przesuwają J i K) zaznacza wiersz, a pole wyboru w nagłówku — całą stronę. Na dole tabeli są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, a do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Tak samo działają karta „Nowe” i lista powiązań OAuth. Działanie jest jedno — **Usuń** — i dla każdego zaznaczonego wpisu robi to samo co usunięcie z menu wiersza.

**Wszystkie strony.** Gdy zaznaczona jest cała strona, a stron jest więcej niż jedna, nad tabelą pojawia się propozycja **„Zaznacz wszystkie N”**, czyli wszystkie wiersze bieżącego wyszukiwania. Wybrane działanie trafia wtedy na serwer po tych samych 10 sekundach, porcjami po 100 wierszy. Wiersz nad tabelą pokazuje „Przetworzono X z N”. Przycisk „Pauza” zatrzymuje i wznawia pracę, a „Wyczyść zaznaczenie” przywraca wybór do strony. Wiersze, które pojawiły się po wyświetleniu listy, nie są ruszane. Zamknięcie karty zatrzymuje pracę, a to, co już przetworzono, zostaje.

**Co znika przy usunięciu.** Konto, jego ulubione, powiązania OAuth, adres profilu i przesłany awatar. Komentarze zostają na witrynie bez nazwy autora. Prywatne wiadomości znikają z folderów usuniętego, u rozmówcy zostają. Tematy i wiadomości na forum oraz materiały uczestnika zostają na witrynie. Usunięcia nie można cofnąć. Po nim panel odpowiada „Obiekt został pomyślnie usunięty.”

**Porzucone konta.** Wybierz „Niedoręczalny” na liście „E-Mail”, „Ponad 5 lat temu” na liście „Ostatnia wizyta” i „Nie” na liście „Wkład”. Następnie zaznacz potrzebne wiersze albo cały wybór przez „Zaznacz wszystkie N” i wybierz „Usuń”.

### Edycja profilu

W formularzu „Pełna edycja” administrator zmienia dowolne dane uczestnika. Adres profilu jest budowany z nicka, na przykład `/users/eduard`, dlatego nowy nick przenosi też adres. Dawny adres na zawsze odpowiada przekierowaniem 301 na nowy i nie przechodzi na następnego właściciela tego nicka.
> [!IMPORTANT]
> Zaznaczenie **„Wysłać powiadomienie na E-Mail użytkownika?”** otwiera pole „Tekst wiadomości” z gotową wiadomością. Wiadomość wychodzi tylko razem z nowym hasłem. Przy edycji bez nowego hasła wiadomość nie wychodzi, bo nie ma czego wstawić w `[pass]`. W tekście `[login]` jest zastępowany nickiem, a `[pass]` — nowym hasłem. Po wysłaniu panel odpowiada „Wiadomość na adres E-Mail użytkownika została wysłana!”

---

## 2. Dodawanie nowego użytkownika

Na karcie **„Dodaj”** administrator sam rejestruje uczestnika. Formularz składa się z pięciu okien — **Użytkownik**, **Profil**, **Ustawienia**, **Punkty i ostrzeżenia** i **Powiadomienie**. Przy edycji nagłówek okna „Użytkownik” pokazuje nick. Wymagane są „Nick”, „E-Mail”, „Hasło” i „Powtórz hasło”. Hasło jest sprawdzane tak samo jak przy rejestracji na witrynie. Oba pola muszą być wypełnione, zgodne i nie krótsze niż liczba z ustawienia „Minimalna długość hasła” tego działu. Przy edycji puste pola hasła zostawiają dawne hasło.

W oknach są takie pola.

* **Użytkownik** — „Nick” do 25 znaków, „E-Mail”, „Hasło” i „Powtórz hasło” do 25 znaków, „Tytuł”, „Specjalna grupa” i data „Rejestracja”. Grupę specjalną tworzy się najpierw w dziale „Grupy”.
* **Profil** — „Adres strony internetowej”, „Zawód”, „Lokalizacja”, „Zainteresowania”, „Data urodzenia”, „Płeć”, dodatkowe pola profilu i „Podpis”. Pole „Aktualny obraz” z nazwą pliku awatara jest tylko u uczestnika z awatarem. Wyczyść nazwę i zapisz formularz, aby usunąć awatar.
* **Ustawienia** — „Pozwolić innym użytkownikom widzieć mój E-Mail?”, „Otrzymywać newsletter na E-Mail?”, „Motyw”, „Język” i własne menu. Pole „Język” jest tylko na witrynie wielojęzycznej.
* **Punkty i ostrzeżenia** — saldo „Punkty”, pięć pól „Ostrzeżenie” i przełącznik „Sprawdzanie wiadomości użytkownika przez moderatora?” Ostrzeżenie to krótki tekst dla uczestnika, na przykład „Flood w temacie o pogodzie”. Witryna pokazuje ostrzeżenia listą w profilu uczestnika i w podpowiedzi przy jego nazwie. Puste pole nie jest zapisywane. Znak `|` i znaczniki HTML są usuwane z tekstu.
* **Powiadomienie** — zaznaczenie „Wysłać powiadomienie na E-Mail użytkownika?” i tekst wiadomości.

Więcej o czterech z nich.

* **Własne menu** — przełącznik „Aktywować własne menu?” włącza osobiste menu uczestnika. Jego linki wpisuje się w pole „Własne menu” w Markdown. Menu jest pokazywane uczestnikowi w bocznym bloku na wszystkich stronach witryny. Przełącznik zaczyna działać po następnym zalogowaniu uczestnika na witrynie.
* **System punktów (Punkty)** — saldo jest pokazane tylko do odczytu. Zmienić je można polem „Zmiana salda, ze znakiem”. Powód trzeba wpisać obok, w polu „Powód zmiany”. W pole wpisuje się liczbę całkowitą od -1000000 do 1000000 różną od zera, na przykład `50` albo `-20`. Korekta jest zapisywana w dzienniku punktów z nazwą administratora. Oba pola są tylko przy edycji uczestnika. Plusa przed liczbą się nie stawia. Powód wpisuje się zwykłym tekstem do 255 znaków, bez formatowania. Odjąć można nie więcej, niż jest na saldzie. Zasady przyznawania i dziennik są opisane w pomocy działu „Grupy”.
* **Moderacja wiadomości** — przełącznik „Sprawdzanie wiadomości użytkownika przez moderatora?” Przy „Tak” każda publikacja uczestnika, na przykład komentarz albo temat na forum, pojawia się na witrynie dopiero po sprawdzeniu przez moderatora.
* **Motywy** — pole „Motyw” jest dostępne, gdy na karcie „Konfiguracja” jest włączone „Zezwolić na zmianę motywu?”, a witryna przyjęła więcej niż jeden motyw. Wybiera się w nim osobisty motyw uczestnika.

**Odmowy formularza.** Formularz wraca z wpisanymi danymi i komunikatem. Pola hasła są wtedy puste i hasło wpisuje się ponownie.

* „Wypełnij wszystkie wymagane pola!” — nie wypełniono nicka albo pola E-Mail.
* „Błąd, źle podany E-Mail! Proszę używać standardowego formatu (email@domain.com)” — adres jest napisany z błędem albo dłuższy niż 255 znaków.
* „Użytkownik już istnieje!” i „Taki E-Mail jest już zarejestrowany!” — nick albo adres jest zajęty przez uczestnika albo przez zgłoszenie z karty „Nowe”.
* „Login zawiera niedozwolone znaki!” — nick zawiera zabroniony znak.
* „Nie podałeś lub nie powtórzyłeś hasła!”, „Wprowadzone hasła nie są identyczne!” i „Minimalna dozwolona liczba znaków w haśle” z liczbą — hasło nie przeszło sprawdzenia.
* „Zmiana salda musi być liczbą całkowitą od -1000000 do 1000000 różną od zera i wymaga powodu.” — błędna liczba albo pusty powód.
* „Ta korekta salda została już zapisana. Sprawdź saldo; ponowne wysłanie formularza zapisze nową korektę.” — ten sam formularz wysłano drugi raz.
* „Saldo nie zostało zmienione: system punktów odrzucił korektę.” — pozostałe pola formularza są zapisane, a saldo się nie zmieniło.

---

## 3. Nowe

Na karcie są zebrane zgłoszenia rejestracji, które nie są jeszcze aktywowane. Zgłoszenie pojawia się po wypełnieniu formularza rejestracji na witrynie i czeka, aż odwiedzający otworzy link z wiadomości albo kliknie przycisk aktywacji. Dopóki nie ma zgłoszeń, karta odpowiada „Wszystko sprawdzone: kolejka jest pusta.”

Lista ma kolumny „Nr”, „Nick”, „E-Mail”, „Kod”, „Rejestracja” i „Opcje”. Wyszukiwanie obejmuje pole „Nick” albo „E-Mail”. Administrator może:
* **Aktywuj** — otwiera stronę aktywacji witryny, a zgłoszenie staje się kontem.
* **Usuwanie obiektu** w menu wiersza i **Usuń** dla zaznaczonych — usuwają zgłoszenie, na przykład rejestrację spamera. Panel odpowiada „Obiekt został pomyślnie usunięty.”

> [!IMPORTANT]
> Zgłoszenie jest ważne 24 godziny. Zgłoszenia starsze niż doba witryna usuwa przy następnej aktywacji dowolnego zgłoszenia i nie można ich już aktywować. Do usunięcia nick i E-Mail zgłoszenia są zajęte, a nowa rejestracja z nimi dostaje odmowę. Aby zwolnić je od razu, usuń zgłoszenie.

---

## 4. Konfiguracja modułu

Karta ustala zasady dla awatarów, rejestracji, logowania i profili. Ma dwa okna — „Awatar” i „Rejestracja, logowanie i profil”, a przycisk „Zapisz” jest jeden dla obu.

### Blok „Awatar”

* **Zezwolić na przesyłanie awatarów na serwer?** — pozwala uczestnikowi przesyłać własny obraz. Przy „Nie” uczestnikowi zostaje galeria gotowych awatarów, a moderator działu przesyła obraz także przy „Nie”.
* **Folder awatarów w `uploads/`** — folder na przesłane awatary, w pakiecie `avatars`. Pliki tego folderu są dostępne pod bezpośrednim adresem. Jest to nazwa jednego folderu z liter łacińskich, cyfr, `_` i `-`. Nazwa z innymi znakami nie jest zapisywana i zostaje dawny folder.
* **Dopuszczalne formaty obrazu** — rozszerzenia oddzielone przecinkami bez spacji, na przykład `jpg,jpeg,gif,png`. Przy zapisie z listy znika wszystko oprócz liter łacińskich, cyfr i przecinków. Pusta lista staje się listą `gif,jpg,jpeg,png`.
* **Rozmiar jednego pliku** — limit wagi przesłanego pliku, w megabajtach. Wartość ułamkową wpisuje się z kropką, na przykład `0.5`. Waga jest sprawdzana przed zmniejszeniem obrazu, dlatego limit 5 MB przepuszcza zwykłe zdjęcie z telefonu, a cięższy plik jest odrzucany z powodu wagi.
* **Maksymalna dopuszczalna szerokość i wysokość obrazu** — granice awatara w pikselach. Większy obraz jest zmniejszany do nich przy przesyłaniu, z zachowaniem proporcji. Animacja większa niż granice jest odrzucana. Szczegóły — w pomocy działu „Menedżer plików”, w części „Obraz większy niż granice”.
* **Limit miejsca katalogu** — limit łącznego rozmiaru plików w folderze awatarów, w megabajtach. Przesyłanie, po którym folder przekroczyłby limit, jest odrzucane komunikatem „Limit miejsca katalogu” z jego rozmiarem. Ile jest zajęte, pokazuje okno plików awatara w profilu.

**Dawny awatar jest usuwany z dysku.** Dzieje się tak, gdy uczestnik przesyła nowy awatar, wybiera gotowy z galerii albo gdy konto zostaje usunięte. Gotowe awatary motywu nie są usuwane nigdy. Zostaje też plik, który ma inny uczestnik, i obraz o starej nazwie, której nie nadała witryna.

### Blok „Rejestracja, logowanie i profil”

* **Minimalna długość hasła** — od 3 do 10 znaków. Krótsze hasło przy rejestracji i przy zmianie dostaje odmowę z tą liczbą. Hasło, które system wydaje sam, ma nie mniej niż 12 znaków.
* **Powitanie dla gości** — „Formularz logowania” umieszcza w nagłówku witryny pola nicka i hasła. „Link do logowania i rejestracji” zostawia tam jeden link „Zarejestruj się lub zaloguj”.
* **Rejestracja bez potwierdzenia na E-Mail?** — przy „Tak” witryna od razu po formularzu rejestracji pokazuje nick, hasło i przycisk „Aktywacja konta”. Przy „Nie” odwiedzający dostaje wiadomość z linkiem aktywacyjnym, który jest ważny 24 godziny. Jeśli odwiedzający nie wpisał hasła, witryna nadaje je sama.
* **Rozpoznawać użytkownika po ostatnim adresie IP?** — przy „Tak” logowanie działa tylko z adresu, z którego uczestnik się zalogował. Z innego adresu witryna go nie rozpoznaje, dopóki nie zaloguje się ponownie. Uczestnicy ze zmiennym adresem (sieć komórkowa) będą musieli często się logować.
* **Włączyć rejestrację nowych użytkowników?** — przy „Nie” strona rejestracji odpowiada „Rejestracja nowych użytkowników jest wyłączona!” Nowe konto przez Google albo Microsoft też nie jest tworzone, ale powiązanie usługi zewnętrznej z istniejącym kontem działa. Administrator także przy „Nie” dodaje uczestników na karcie „Dodaj”.
* **Zezwolić na zmianę motywu?** — przy „Tak” w ustawieniach profilu pojawia się wybór motywu spośród tych, które przyjął system.
* **Pokazywać profile tylko zarejestrowanym użytkownikom?** — przy „Tak” gość nie otwiera profili i nie widzi linków do nich. Dla uczestników i moderatorów działu profile są otwarte.
* **Potwierdzenie zasad podczas rejestracji użytkowników?** — przy „Tak” formularz rejestracji pokazuje tekst z pola „Zasady rejestracji użytkowników” i pole wyboru „Akceptuję zasady użytkowania”. Bez zaznaczenia witryna odpowiada „Musisz zaakceptować zasady i warunki użytkowania!”
* **Zabronione nazwy i Zabronione adresy E-Mail** — wartości wpisuje się po przecinku. Przy zapisie spacje są usuwane, a litery stają się małe. Rejestracja z takim nickiem albo adresem dostaje odmowę „Ta nazwa jest zabroniona!” albo „Ten adres E-Mail jest zabroniony!” Nick i adres są porównywane w całości, dlatego nie da się w ten sposób zablokować całej domeny pocztowej.

Przycisk „Zapisz” odpowiada „Zmiany zostały pomyślnie zapisane.” Odmowy przy zapisie:

* **„Pole «…» przyjmuje liczbę od … do ….”** Liczba spoza granic, zob. tabelę na końcu strony.
* **„Niezgodność tokena bezpieczeństwa!”** Formularz jest nieaktualny. Otwórz kartę „Konfiguracja” ponownie i zapisz jeszcze raz.
* **„Wystąpił błąd podczas zapisu pliku!”** Plik `config/users.php` jest zamknięty do zapisu.
* **„Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.”** Poprzedni zapis ustawień witryny został przerwany i witryna na razie nie przyjmuje nowych.

> [!NOTE]
> Liczby wpisów na stronie nie ma w tych ustawieniach. Listy witryny biorą liczbę swojego modułu albo wspólną liczbę witryny, listy panelu biorą wspólną liczbę panelu. Obie liczby ustawia się w dziale „Konfiguracja”, w oknie „Listy i bloki na żywo”.

---

## 5. Logowanie przez Google i Microsoft (OAuth)

Odwiedzający loguje się i rejestruje na witrynie jednym przyciskiem, przez swoje konto Google albo Microsoft. Witryna nie dostaje hasła do poczty, bo logowanie odbywa się przez protokół OAuth2/OIDC z PKCE. Przyciski „Zaloguj się przez…” same pojawiają się w formularzu logowania, w nagłówku witryny i w blokach, gdy włączony jest co najmniej jeden skonfigurowany dostawca.

Przełączniki i klucze dostawców ustawia tylko administrator z pełnym dostępem w dziale „Bezpieczeństwo”, na karcie „OAuth”. Tam też opisano, jak uzyskać klucze.

### Jak to wygląda dla odwiedzającego

* **Pierwsze logowanie** — po potwierdzeniu u dostawcy odwiedzający wybiera, czy **powiązać** logowanie ze swoim istniejącym kontem, czy **utworzyć nowe** konto. Do powiązania raz wpisuje login i hasło witryny. Nowe konto dostaje nazwę automatycznie i można ją zmienić. Nowe konto jest tworzone tylko wtedy, gdy rejestracja jest włączona. Zabronione nazwy i adresy z karty „Konfiguracja” działają także tutaj.
* **Kolejne logowania** — jeden przycisk i odwiedzający jest od razu na swoim koncie.
* **Konto bez hasła** — konto utworzone przez usługę zewnętrzną nie ma hasła. Uczestnik może ustawić hasło przez „Odzyskiwanie hasła”, a link do tego przyjdzie na E-Mail. E-Mail jest zapisywany tylko wtedy, gdy dostawca potwierdził jego autentyczność.
* **Zarządzanie powiązaniami** — w ustawieniach profilu, na karcie „Usługi zewnętrzne”. Widać tam, jakie usługi są powiązane, można powiązać kolejne albo odłączyć. Odłączyć ostatniego pozostałego sposobu logowania system nie pozwoli.

### Narzędzia administratora

* **Lista powiązań** — na liście użytkowników każdy wiersz ma działanie „Powiązania OAuth” (ikona klucza). Pokazuje ono powiązania użytkownika. Powiązanie usuwa „Usuwanie obiektu” w menu wiersza albo działanie „Usuń” dla zaznaczonych — każde, także ostatni sposób logowania. Takie konto nie będzie mogło się zalogować, dopóki uczestnik nie ustawi hasła przez „Odzyskiwanie hasła” albo administrator nie ustawi go w formularzu „Pełna edycja”.
* **Kolumny i wyszukiwanie listy powiązań** — kolumny „Nr” uczestnika, „Nick”, „Dostawca”, „ID” w usłudze zewnętrznej i „E-Mail”. Za nimi są „Rejestracja” z datą powiązania i „Ostatnia wizyta” z datą ostatniego logowania przez usługę. Nick prowadzi do formularza uczestnika. Wyszukiwanie obejmuje pole „Nr”, „Nick”, „E-Mail” albo „Dostawca”. Lista nie ma karty, otwiera się ją tylko z menu wiersza.
* **Usunięcie użytkownika** — jego powiązania są usuwane automatycznie.
* **Dziennik** — wszystkie zdarzenia (logowanie, utworzenie, powiązanie, odłączenie, błędy) są zapisywane w `storage/logs/oauth.log`.

---

## 6. Zerowanie

Karta zeruje punkty, ostrzeżenia i podpisy od razu u **wszystkich** uczestników. W oknie „Zerowanie” są trzy przełączniki — „Punkty”, „Podpis” i „Ostrzeżenia”. Każdy otwiera się na „Nie”, a przycisk „Zapisz” zeruje tylko to, przy czym wybrano „Tak”. Po zerowaniu panel wraca na kartę „Strona główna” z odpowiedzią „Zmiany zostały pomyślnie zapisane.”

Punkty są odejmowane korektami, które trafiają do dziennika punktów. Na dużej witrynie zerowanie punktów odbywa się częściami. Jeśli panel odpowiada „Resetowanie nie zostało zakończone. Wyślij formularz ponownie, aby kontynuować.”, ponownie wybierz „Tak” przy punktach i zapisz. To, co już odjęto, nie jest odejmowane drugi raz. Podpisy i ostrzeżenia wybrane w tym samym wysłaniu są zerowane dopiero wtedy, gdy zerowanie punktów dobiegnie końca.

> [!CAUTION]
> Zerowania nie można cofnąć. Wyzerowanych punktów, ostrzeżeń i podpisów witryna sama nie przywróci.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole dostaje wartość domyślną. Jest to 5 MB dla rozmiaru pliku, 512 MB dla limitu miejsca i 256 pikseli dla szerokości i wysokości. Rozmiar w MB przyjmuje ułamek do części setnych.

| Pole | Od | Do |
| --- | --- | --- |
| Rozmiar jednego pliku, MB | 0,01 | 1000000 |
| Maksymalna dopuszczalna szerokość obrazu, w pikselach | 1 | 10000 |
| Maksymalna dopuszczalna wysokość obrazu, w pikselach | 1 | 10000 |
| Limit miejsca katalogu, MB | 0,01 | 1000000 |
