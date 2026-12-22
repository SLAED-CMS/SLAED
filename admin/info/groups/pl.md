# Grupy

Dział **„Grupy”** dzieli użytkowników witryny na grupy dwóch rodzajów. Grupy punktowe tworzą drabinę: uczestnik wspina się po niej sam, zbierając punkty za swoje działania. Do grup specjalnych uczestników przypisuje administrator, a próg punktów ich nie dotyczy.

Każda grupa ma kolor i rangę. Kolorem są zabarwione nazwa grupy i obwódka awatara. Ranga to rząd znaków pod awatarem na forum, w komentarzach, w profilu i w bloku użytkownika. Znaków jest od jednego do dziesięciu, pierwsze z nich świecą kolorem rangi, pozostałe są przygaszone.

Uczestnik należy do wszystkich stopni drabiny, których próg osiągnął. Rangę i kolor daje mu najwyższy z nich. Dopóki uczestnik ma 0 punktów, nie stoi na żadnym stopniu. Stopień z progiem 0 otrzymuje z pierwszym punktem. Jeśli uczestnik jest przypisany do grupy specjalnej, witryna pokazuje jej rangę i kolor.

Grupą można ograniczyć dostęp do modułu. Służy do tego pole „Dla użytkowników należących do grupy” modułu w dziale „Moduły”. Grupy zaznacza się też w uprawnieniach kategorii na podkarcie „Dostęp” i przy wysyłaniu materiałów Node w polach „Kto może wysyłać” i „Publikują bez sprawdzenia”. Wszędzie działa jedna reguła. Do grupy specjalnej wpuszcza członkostwo, do grupy punktowej — osiągnięty próg. Uczestnik z 0 punktów nie wchodzi do żadnej grupy punktowej, nawet z progiem 0.

Dział jest dostępny tylko dla administratora z pełnym dostępem.

---

## 1. Strona główna

Karta pokazuje dwa okna z listami takich samych stopni:

* **Drabina punktów** — grupy punktowe, rosnąco według progu.
* **Grupy specjalne** — według liczby uczestników, najpierw największe.

Pusta lista nie jest wyświetlana. Dopóki nie ma żadnej grupy, karta pokazuje pusty ekran z linkiem do formularza nowej grupy. Przycisk po prawej stronie tytułu listy odwraca kolejność. Kolejność nie jest nigdzie zapisywana, a po przeładowaniu strony lista znowu ma zwykły porządek.

### Stopień

* **Próg** — liczba punktów, od której uczestnik przechodzi do grupy. Grupa specjalna ma w tym miejscu oznaczenie „Specjalna”, a linia listy jest przerywana: takie grupy nie mają kolejności. Na wąskim ekranie z oznaczenia zostaje tylko ikona.
* **Ranga i nazwa** — ranga grupy i jej nazwa w kolorze grupy, pod nimi opis. Nazwa prowadzi do formularza grupy. Jasność koloru nazwy panel administratora dopasowuje tak, aby dała się przeczytać i w jasnym, i w ciemnym motywie; zapisany kolor się przy tym nie zmienia.
* **Uczestnicy** — link „Uczestników: N” prowadzi do listy użytkowników. Dla grupy specjalnej są to jej członkowie, dla grupy punktowej — wszyscy, którzy mają nie mniej punktów niż próg i więcej niż zero. Pasek pod linkiem pokazuje liczbę uczestników względem największej grupy. Grupa bez uczestników pokazuje „Pusto — brak uczestników”.
* **Opcje** — „Pełna edycja” i usunięcie grupy. Przed usunięciem panel administratora prosi o potwierdzenie.

Usuniętej grupy nie można przywrócić. Uczestnicy grupy specjalnej pozostają na witrynie bez niej. Jeśli grupa ograniczała dostęp do modułu, pole „Dla użytkowników należących do grupy” tego modułu wraca do wartości „Nie”. Po usunięciu panel administratora odpowiada „Obiekt został pomyślnie usunięty.” Odpowiedź „Błąd” oznacza, że grupa jest już usunięta albo baza danych nie przyjęła zapytania.

---

## 2. Dodaj

Formularz tworzy nową grupę i w nim też otwiera się istniejąca grupa do edycji. Składa się z trzech okien: **Gotowa ranga**, **Własna ranga** i **Grupa**; przy edycji nagłówek okna „Grupa” pokazuje nazwę grupy, a przyciski stoją pod ostatnim oknem.

Nowa grupa przychodzi jako kolejny stopień drabiny, a formularz jest już wypełniony:

* **Próg** — półtora raza wyższy niż najwyższy stopień, zaokrąglony w górę do wielokrotności kroku. Krok wynosi 25, dopóki najwyższy stopień jest poniżej tysiąca, i 1000, gdy ma tysiąc lub więcej. Próg jest zawsze wyższy od najwyższego stopnia co najmniej o jeden krok. Na przykład po stopniu ze 100 punktami formularz zaproponuje 150, po 40 — 75, po 1500 — 3000.
* **Ranga** — ikona i kolor najwyższego stopnia, świeci o jeden znak więcej. Jeśli tam świeciły wszystkie znaki, dochodzi jeszcze jeden, ale łącznie nie więcej niż dziesięć.
* **Kolor grupy** — następny w palecie po kolorze najwyższego stopnia.

Pozostaje nazwać grupę. Jeśli drabina jest pusta, formularz proponuje próg 0 i jedną świecącą gwiazdkę z pięciu.

### Gotowa ranga

Osiemnaście gotowych rang. Kliknięcie jednej z nich przenosi ikonę, liczbę znaków i kolor do okna „Własna ranga”, gdzie można je dopasować.

### Własna ranga

* **Ikona** — czterdzieści często używanych ikon, a pod nimi pole z przyciskiem „Wybierz ikonę”. Przycisk otwiera cały katalog Bootstrap Icons, a nazwę ikony można też wpisać ręcznie.
* **Wszystkich znaków** — od 1 do 10.
* **Świeci** — ile z nich świeci kolorem rangi, od zera do wszystkich. Pozostałe znaki tej samej ikony są pokazane przygaszonym odcieniem motywu.
* **Kolor rangi** — szesnaście próbek, „Własny kolor” i „Jak kolor grupy”. Dopóki wybrane jest „Jak kolor grupy”, ranga zmienia kolor razem z grupą.

Po prawej jest podgląd: ranga w trzech rozmiarach, w jakich pokazuje ją witryna, i dwa kafelki, „Jasny motyw” i „Ciemny motyw”. Kafelek pokazuje, jaki kontrast z jego tłem dają ranga i nazwa grupy. Jeśli choć jedna wartość jest niższa niż 3:1, pod kafelkami pojawia się ostrzeżenie. Taki kolor można zapisać, ale na jednym z teł będzie słabo widoczny.

### Grupa

* **Nazwa** — nazwa grupy widoczna na witrynie. Pole wymagane.
* **Opis** — krótki tekst pod nazwą na liście grup.
* **Kolor grupy** — czternaście próbek albo „Własny kolor”. Tym kolorem są zabarwione nazwa grupy i obwódka awatara.
* **Specjalna grupa** — czyni grupę specjalną. Pole progu jest wtedy ukryte.
* **Próg punktów** — od jakiej liczby punktów uczestnik sam przechodzi do grupy. Pod polem jest napisane, gdzie grupa stanie na drabinie, na przykład: Stanie między „Nowicjusz” (100 punktów) a „Doświadczony” (500 punktów). Progu, który ma już inny stopień, formularz nie zapisze.

Każdy rząd wyboru — gotowe rangi, ikony, próbki koloru — to jeden przystanek klawisza Tab na wybranym elemencie. Wewnątrz rzędu strzałki ← i → przesuwają o jeden element, ↑ i ↓ — o wiersz, Home i End przechodzą do pierwszego i ostatniego elementu.

Pod formularzem są przyciski „Anuluj” i „Dodaj”. Przy edycji zamiast „Dodaj” jest „Zapisz”. Po zapisaniu panel administratora wraca na kartę „Strona główna” i odpowiada „Zmiany zostały pomyślnie zapisane.”

Jeśli opuścisz zmieniony formularz przez kartę, przyciskiem „Anuluj” albo zamykając stronę, panel administratora zapyta, czy wyjść bez zapisywania.

**Odmowy formularza.** Formularz wraca z wpisanymi danymi i komunikatem.

* „Pole z tytułem/nazwą jest puste!” — nie wypełniono nazwy.
* „Kolor grupy jest nieprawidłowy: ma postać #rrggbb.” — kolor grupy przyszedł w innej postaci. Wybierz ponownie próbkę albo „Własny kolor”.
* „Ranga jest nieprawidłowa: ikona składa się z liter, cyfr i łączników, kolor ma postać #rrggbb.” — nazwa ikony wpisana ręcznie jest pusta albo zawiera niedozwolony znak. Dozwolone są tylko małe litery łacińskie, cyfry i łącznik.
* „«…» ma już ten próg (… punktów): wybierz inny.” — próg jest zajęty przez inny stopień.
* „Niezgodność tokena bezpieczeństwa!” — strona jest nieaktualna. Odśwież ją i powtórz działanie.
* „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” — najpierw przywróć konfigurację w dziale „Konfiguracja”.

> [!NOTE]
> Grupę specjalną przypisuje się użytkownikowi ręcznie, w jego profilu w module „Użytkownicy”. Tak zwykle oznacza się administratorów, moderatorów i partnerów.

---

## 3. Punkty (system naliczania)

Karta „Punkty” zarządza ogólnym systemem punktów witryny. Na górze, w oknie **Punkty**, jest przełącznik **„Aktywować liczenie punktów użytkowników?”** Przy wartości „Nie” zwykłe naliczanie się zatrzymuje, a saldo, strona zasad i kolumna punktów na liście użytkowników znikają z witryny. Rangi i koloru stopni drabiny witryna też nie pokazuje, a grupy specjalne są widoczne jak zwykle. Dostęp według stopni przy tym pozostaje. Moduł, kategoria i wysyłanie materiałów Node wpuszczają uczestnika według punktów zebranych przed wyłączeniem. Anulowanie już przyznanych nagród i ręczne korekty administratora nadal działają.

Niżej jest tabela działań, za które naliczane są punkty. Każde działanie ma trzy liczby:

* **Punkty** — nagroda za jedno zdarzenie, od 0 do 1000. Zero wyłącza nagrodę za to działanie.
* **Okres** — odcinek czasu w sekundach, w którym liczony jest limit, od 60 do 31536000. Odcinek jest liczony wstecz od bieżącej chwili, a nie od początku doby. Dobę zapisuje się jako 86400. Na przykład okres 86400 i limit 5 dają nie więcej niż pięć nagród w ciągu dowolnych 24 godzin z rzędu.
* **Limit** — ile razy jednemu użytkownikowi zalicza się to działanie w okresie, od 1 do 10000. Gdy limit się wyczerpie, działanie przechodzi jak zwykle, ale nie przynosi punktów.

Okres i liczbę nagród ustawia się parą. Albo oba są równe zeru (bez ograniczenia), albo oba są dodatnie. Zapis z niedozwoloną wartością jest odrzucany w całości, a ekran znowu pokazuje zapisane zasady. Panel administratora odpowiada wtedy „Podana wartość punktów nie jest liczbą!” Jeśli odpowiada „Wystąpił błąd podczas zapisu pliku!”, plik `config/points.php` jest zamknięty do zapisu.

Tabela ma trzynaście działań. Są to „Publikacja materiału lub tematu”, „Komentarz lub odpowiedź”, „Zaliczone wyświetlenie”, „Zaliczone pobranie”, „Zaliczone przejście do zewnętrznego linku”, „Głos w ankiecie” i „Dodanie do ulubionych”. Oprócz nich tabela zawiera „Wiadomość lub zgłoszenie”, „Polecenie strony”, „Rejestracja”, „Zaliczone logowanie”, „Potwierdzone przydatne zgłoszenie” i „Zakończone działanie moderatora”. Ręcznej korekty administratora nie ustawia się w tabeli. Jej wartość podaje administrator w formularzu użytkownika.

> [!IMPORTANT]
> **Kiedy punkty są naliczane, a kiedy anulowane**
>
> * Jedno zdarzenie jest nagradzane raz: ponowna publikacja, ponowny głos w tej samej ankiecie albo ponowne przejście do tego samego linku nie dają nowych punktów.
> * Komentarz, temat i wiadomość forum są nagradzane, gdy po raz pierwszy stają się widoczne; wpis w premoderacji czeka na zatwierdzenie. Ukrycie wpisu nie zmienia punktów, usunięcie — anuluje nagrodę.
> * „Zaliczone logowanie” przynosi punkty raz na dobę.
> * Punkty za wyświetlenie daje tylko „Zaliczone wyświetlenie” materiału. Wyświetlenie pozostałych stron witryny i wystawianie ocen nie przynoszą punktów. Goście nie dostają punktów.

---

## 4. Dziennik

Karta „Dziennik” pokazuje każde naliczenie, anulowanie i korektę, najnowsze na górze. Lista ma kolumny „Nr”, „Data”, „Użytkownik” z jego numerem, „Typ”, „Źródło”, „Punkty” i „Notatka”. W kolumnie „Źródło” są zapisane miejsce zdarzenia i jego klucz, rozdzielone ukośnikiem. Wiersze zerowania z karty „Zerowanie” działu „Użytkownicy” są oznaczone uwagą `reset`.

Filtry „Użytkownik Nr”, „Typ” i „Data” można łączyć, każdy zawęża wynik pozostałych. Wybór na liście „Typ” działa od razu. Liczbę wierszy na stronie ustawia się nad listą. Dziennik pokazuje nie więcej niż 5000 ostatnich wierszy wyniku, a starsze znajduje filtr. Wiersze dziennika nie są zmieniane ani usuwane.
