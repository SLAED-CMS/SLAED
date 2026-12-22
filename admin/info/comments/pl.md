# Komentarze

Dział **Komentarze** to centralne narzędzie do zarządzania wszystkimi dyskusjami, które odwiedzający prowadzą pod materiałami witryny. Komentowanie obsługują profile użytkowników (`account`), ankiety (`voting`) i typy Node z włączoną funkcją komentarzy. Dział jest dostępny tylko dla administratora z pełnym dostępem.

> [!NOTE]
> Komentarz jest przechowywany tak, jak wpisał go autor, z formatowaniem Markdown. Witryna tworzy wygląd przy wyświetlaniu, a każdy podział wiersza wpisany przez autora zostaje zachowany. Wszystkie wpisy mają jeden format, dlatego zmiana edytora na witrynie nie zmienia wyglądu wcześniej napisanych wiadomości.

---

## 1. Strona główna

Lista opublikowanych komentarzy. Tabela ma kolumny „Nr”, „Komentarz”, „Moduł”, „Umieścił”, „Data”, „Status” i „Opcje”. W kolumnie „Komentarz” jest pierwsze 120 znaków tekstu bez formatowania. Nazwa modułu jest w języku panelu administratora. Komentarz do materiału pokazuje moduł i typ treści, na przykład „Treści - Aktualności”. U gościa w kolumnie „Umieścił” jest imię, które podał, albo „Gość”. Kolejność wierszy ustawia pole „Sortowanie” na karcie „Konfiguracja”.

**Filtr.** Nad tabelą są lista **Moduł** i pole **Szukaj**. Lista „Moduł” zawiera „Wszystkie” i moduły, które mają komentarze. Wybór modułu działa od razu, a wyszukiwanie uruchamia przycisk „OK”. Szukana jest część wartości w jednym z pól: „Nr”, „Komentarz”, „Umieścił”, „Moduł” albo „Adres IP”. W polu „Umieścił” sprawdzany jest zarówno nick użytkownika, jak i imię gościa. W polu „Moduł” szukana jest nazwa systemowa modułu zapisana alfabetem łacińskim, na przykład `voting`, a nie przetłumaczona nazwa. Znalezione fragmenty są podświetlone. Filtr działa na obu kartach listy. Licznik, strony i działania na zaznaczonych wierszach podlegają temu samemu warunkowi. Gdy nic nie spełnia warunku, lista pokazuje „Nic nie znaleziono” i proponuje przycisk „Wyczyść filtr”. Gdy nie ma żadnych komentarzy, pokazuje „Brak informacji”.

**Status** — ikona stanu, w nagłówku kolumny też jest ikona. Zielony znacznik wyboru oznacza, że komentarz jest aktywowany, szary przekreślony okrąg — że jest dezaktywowany. Kolumna sortuje się według stanu. Podpowiedź po najechaniu nazywa stan. Samej ikony nie można kliknąć, status zmienia się pozycją menu „…” wiersza.

**Menu „…” wiersza:**
* **Szczegółowy podgląd** — strona materiału otwarta na tej stronie dyskusji, na której jest ten komentarz.
* **Odpowiedz na stronie** — ta sama strona, od razu w formularzu odpowiedzi na ten komentarz.
* **Pełna edycja** — formularz edycji tekstu. Nad polem „Komentarz” pokazuje moduł, numer materiału, autora, datę, czas ostatniej edycji, adres IP i status. Edycja nie podlega ani limitowi czasu, ani kontrolom autora, czyli długości słowa, zakazowi linków i cenzurze. Pustego tekstu formularz nie zapisuje i odpowiada „Pole z tekstem jest puste!” Tekstu większego niż dopuszczalny rozmiar też nie zapisuje. Nie zapisuje też tekstu, do którego dodano `[attach=…]` z nazwą pliku, którego ten materiał nie ma. Znaczniki `[usehtml]`, `[usephp]` i `[block=id]` są usuwane z tekstu. Po zapisaniu komentarz dostaje oznaczenie „Zmieniono”.
* **Wszystkie komentarze autora** i **Wszystkie komentarze z tego IP** — lista zawęża się wyszukiwaniem w polu „Umieścił” albo „Adres IP”. Filtr zostaje w adresie. Tak wygodnie jest przeglądać spam z jednego źródła.
* **Aktywuj** albo **Dezaktywuj** — zależnie od karty. Komentarz przechodzi na drugą kartę, dlatego wiersz znika z listy.
* **Usuwanie obiektu** — bez pytania. Dopóki trwa odliczanie, usunięcie cofa przycisk „Cofnij”. Później nie można przywrócić komentarza z panelu.

**„Cofnij”.** Usunięcie i zmiana statusu następują od razu, bez przeładowania: wiersz znika, fokus przechodzi do następnego wiersza, a na dole pojawia się powiadomienie z przyciskiem „Cofnij” i pierścieniem odliczania. Działanie trafia na serwer po 10 sekundach; do tego czasu „Cofnij” przywraca wiersz i w bazie nic się nie zmienia. Jeśli opuścisz stronę wcześniej, działanie zostaje wysłane przy wyjściu. Jeśli serwer odmówił, wiersz wraca, a powiadomienie informuje o błędzie. Gdy wszystkie odłożone działania zostaną wysłane, lista rysuje się ponownie w tym samym miejscu, aby stronicowanie i liczniki były prawidłowe.

**Zaznaczone:**
* pola wyboru mają dla czytnika ekranu etykietę z nazwą wiersza („Komentarz 20679”), pole wyboru w nagłówku zaznacza wszystkie pokazane wiersze i pokazuje zaznaczenie częściowe;
* na dole jest licznik „Zaznaczono: N”, obok lista działań (**Aktywuj** albo **Dezaktywuj** — zależnie od karty, **Usuń**) i „OK”. „OK” jest dostępny tylko wtedy, gdy coś jest zaznaczone. Takie działanie też ma przycisk „Cofnij”;
* gdy zaznaczona jest cała strona, a stron jest więcej niż jedna, nad tabelą pojawia się propozycja **„Zaznacz wszystkie N”** — wszystkie komentarze bieżącego filtra. Wybrane działanie trafia wtedy na serwer porcjami po 100 wierszy: wiersz nad tabelą pokazuje „Przetworzono X z N”, a przycisk „Pauza” zatrzymuje pracę i ją wznawia. Każdy wiersz jest przetwarzany jak przy pojedynczym działaniu, z tymi samymi punktami i licznikami. Zamknięcie karty zatrzymuje pracę; to, co już przetworzono, zostaje.

**Klawisze** (dopóki kursor nie stoi w polu wprowadzania; wszystkie są wymienione w podpowiedzi ⓘ po lewej przy stronicowaniu):
* `J` i `K` — wiersz niżej i wyżej, wiersz dostaje obramowanie i fokus;
* `X` — zaznaczenie wiersza, `E` — otwarcie jego edycji;
* `/` — pole wyszukiwania listy, `Ctrl`+`K` — szybkie przejście, `[` — zwinięcie menu;
* strzałki w lewo i w prawo — strony.

**Widok listy** — cztery przyciski po prawej nad tabelą, między nimi przechodzi się strzałkami:
* **Standardowy** — wiersz w jednej linii, długi tekst urywa się wielokropkiem;
* **Pełny** — komentarz i moduł są zawijane w całości, wiersz rośnie razem z tekstem;
* **Kompaktowy** — wiersze są niższe, czcionka mniejsza, na ekranie mieści się więcej;
* **Karty** — siatka kart: status, numer i moduł, tekst w dwóch wierszach, autor i data.

Wybór jest zapamiętywany dla wszystkich list panelu i działa od pierwszego wyrenderowania. Na telefonie każdy wiersz jest kartą z etykietami kolumn, a gdy zaznaczysz wiersze, działanie przypina się do dolnej krawędzi ekranu.

**Sortowanie** — kliknięcie nagłówka kolumny albo przejście do niego klawiszem Tab i Enter; powtórzenie odwraca kolejność. Sortowana jest pokazana strona; wybór jest zapamiętywany w tej przeglądarce, wraca przy następnym otwarciu i jest ogłaszany czytnikowi ekranu.

**Data** jest pokazana względem chwili obecnej („9 miesięcy temu”), dokładny czas — w podpowiedzi po najechaniu. Ikona ⓘ przy komentarzu to przycisk: po najechaniu albo w fokusie pokazuje moduł, CID (numer materiału, pod którym napisano komentarz), datę i IP.

Wiersze, które przynosi filtr, karta albo strona stronicowania, pojawiają się po kolei; przy wyłączonym ruchu („Opcje” → „Ruch”) — od razu.

---

## 2. Moderacja

Komentarze wysłane do moderacji wstępnej. Dzieje się tak, gdy:
* W materiale w polu „Komentarze” wybrano „Ze sprawdzeniem przez moderatora”.
* Komentarz zostawił gość, a w polu „Zezwolić gościom na publikowanie?” wybrano „Ze sprawdzeniem przez moderatora”.
* Autor ma w formularzu użytkownika w panelu „Tak” w polu „Sprawdzanie wiadomości użytkownika przez moderatora?”

Komentarz administratora z pełnym dostępem i administratora tego modułu jest publikowany od razu.

Moderator swojego modułu widzi takie wpisy także na samej witrynie — wyblakłe; dla pozostałych odwiedzających nie istnieją.

Lista, filtr, menu wiersza i działania na zaznaczonych są tu takie same jak na karcie „Strona główna”. Zamiast „Dezaktywuj” jest „Aktywuj”. Gdy kolejka jest pusta, a filtr nie jest ustawiony, lista pokazuje „Wszystko sprawdzone: kolejka jest pusta.”

---

## 3. Konfiguracja

Wszystkie pola są w jednym oknie „Podstawowe”. Przycisk „Zapisz” zapisuje je naraz i odpowiada „Zmiany zostały pomyślnie zapisane.”

**Wyświetlanie i stronicowanie:**
* **Wpisów na stronie serwisu** — ile komentarzy **głównych** pokazywać na stronie. Odpowiedzi nie są liczone: pojawiają się razem ze swoim komentarzem głównym. Puste pole bierze liczbę z działu „Konfiguracja” (okno „Listy i bloki na żywo”), widać ją w polu na szaro.
* **Numerów stron w paginacji serwisu** — ile numerów stron pokazuje stronicowanie pod komentarzami; puste pole tak samo bierze wspólną liczbę.
* **Odpowiedzi pod jednym komentarzem** — ile odpowiedzi pokazywać od razu; pozostałe chowają się pod link „Pokaż odpowiedzi (N)”. Ogranicza to długość strony, gdy pod jedną wiadomością urosła duża dyskusja.
* Rozmiar strony i liczba numerów na liście tego działu panelu są wspólne dla wszystkich list panelu i ustawia się je w dziale „Konfiguracja”.
* **Sortowanie** — kolejność komentarzy na witrynie i na listach tego działu. „W porządku rosnącym” stawia na górze starsze, „W porządku malejącym” — nowsze.

**Limity i ochrona przed spamem:**
* **Maksymalna dozwolona liczba znaków w słowie** — sprawdzane jest **najdłuższe** słowo wiadomości, a liczone są znaki, nie bajty. Wiadomość z dłuższym słowem witryna odrzuca słowami „Wpisałeś zbyt długie słowo!” Wartość `0` znosi ograniczenie.
* **Czas edycji wiadomości przez użytkownika, w minutach** — ile czasu autor ma na szybką edycję swojego komentarza na witrynie, licząc od chwili wysłania. Przy `0` autor nie może edytować swojego komentarza.
* **Minimalny czas między publikacjami, w sekundach** — ochrona przed floodem. Witryna bierze czas ostatniego komentarza z tego samego adresu IP i do końca tego czasu nie przyjmuje nowego z tego adresu. Wartość `0` znosi ograniczenie. Autor widzi odmowę „Minimalny odstęp między wiadomościami wynosi N sekund.” Ograniczenie jest wspólne dla wszystkich, którzy piszą z jednego adresu (biuro, wspólne Wi-Fi), i dotyczy także administratorów.
* **Zezwolić gościom na publikowanie?** — „Dezaktywuj” zabrania gościom pisać, „Ze sprawdzeniem przez moderatora” wysyła ich komentarze na kartę „Moderacja”, „Bez sprawdzenia przez moderatora” publikuje od razu. Gość musi podać imię: bez niego witryna odpowiada „Nie podałeś swojego imienia!”

**Praca z linkami:**

> [!CAUTION]
> Zakazy nie dotyczą administratora z pełnym dostępem i administratorów odpowiednich modułów.

* **Zakaz publikowania linków** — „Nie” zezwala na linki. „Tylko goście” odrzuca wiadomość gościa z linkiem. „Wszyscy użytkownicy” odrzuca taką wiadomość zarówno od gościa, jak i od użytkownika. Autor widzi odmowę „Umieszczanie linków w komentarzach jest zabronione!” Zakaz znajduje adres witryny w dowolnym miejscu tekstu, nawet w bloku kodu. Jest to adres z `http://`, `https://` albo `ftp://` i adres, który zaczyna się od `www.`. Link Markdown do innej witryny zakaz znajduje, jakkolwiek go zapisano. Link do strony tej witryny zapisany od katalogu głównego, na przykład `[Aktualności](/index.php?name=news)`, przechodzi. Adresu e-mail zakaz nie rusza.

**Powiadomienia i interfejs:**
* **Powiadamiać administratorów o nowych publikacjach?** — wiadomość dostają administratorzy, którzy subskrybują powiadomienia i mają dostęp do danego modułu. Wiadomość **trafia do kolejki**, a nie jest wysyłana w trakcie żądania, dlatego odwiedzający nie czeka na serwer poczty. Dostarczaniem zajmuje się zadanie `maildrain`.
* **Wyświetlać przycisk prywatnej wiadomości do użytkownika?** — pozycja w menu autora komentarza. Jest tylko u zarejestrowanego autora i tylko przy włączonych prywatnych wiadomościach.
* **Wyświetlać przycisk przejścia do profilu użytkownika?** — pozycja jest tylko u zarejestrowanego autora.
* **Wyświetlać przycisk przejścia na stronę użytkownika?** — pozycja jest, jeśli autor podał witrynę w profilu.

---

## 4. Odpowiedzi i gałęzie dyskusji

Komentarz może być odpowiedzią na inny komentarz.

* Przycisk **„Odpowiedz”** w menu komentarza wiąże formularz z tą wiadomością; ponowne kliknięcie usuwa powiązanie i przenosi odpowiedź na najwyższy poziom. Komentarz, na który odpowiadasz, jest podświetlony.
* Odpowiedzi są wyświetlane pod swoim komentarzem głównym w kolejności napisania i z wcięciem zależnym od głębokości.
* **Głębokość jest ograniczona do 20 poziomów.** Odpowiedź na wiadomość, która jest już na maksymalnej głębokości, nie jest przyjmowana.
* Odpowiedzieć można tylko na komentarz tego samego materiału. Odwołanie do komentarza z innego materiału, usuniętego albo niewidocznego dla Ciebie jest odrzucane.
* Numeracja dotyczy wiadomości głównych — odpowiedzi jej nie mają.

**Usunięty komentarz z istniejącymi odpowiedziami** nie znika, lecz zostaje jako komunikat zastępczy z adnotacją o usunięciu — inaczej gałąź pod nim zostałaby przerwana. Gdy zostaną usunięte także wszystkie odpowiedzi, komunikat zastępczy zniknie sam.

---

## 5. Moderacja z witryny

Administrator i moderator modułu zarządzają komentarzami bezpośrednio na stronie materiału, bez wchodzenia do panelu. W menu każdego komentarza są dostępne:

* **Szybka edycja** — edytor otwiera się w miejscu tekstu (zob. następna sekcja).
* **Zamknąć do sprawdzenia** — komentarz trafia do moderacji wstępnej. Dla Ciebie pozostanie wyblakły, dla pozostałych zniknie.
* **Aktywuj** — przywraca publikację.
* **Usuwanie obiektu** — z potwierdzeniem.

Działanie odświeża **tylko ten komentarz, którego dotyczy**: strona się nie przeładowuje, lista nie rysuje się ponownie, pozycja przewinięcia zostaje zachowana.

> [!IMPORTANT]
> Usunięcie komentarza jest „miękkie”. Wpis zostaje w bazie z oznaczeniem usunięcia, znika ze wszystkich list i liczników, ale nie jest kasowany. Ponowne usunięcie niczego nie zmienia i nie przesuwa liczników drugi raz.

---

## 6. Szybka edycja

Pozycja **„Szybka edycja”** w menu komentarza zamienia jego tekst w edytor w tym samym miejscu. **„Zapisz”** (albo Ctrl+Enter) zapisuje tekst i pokazuje wynik bez przeładowania. **„Wstecz”** (albo Esc) przywraca poprzedni widok bez zapytania do serwera, a jeśli tekst jest już zmieniony — najpierw prosi o potwierdzenie.

Kto może edytować:
* **Moderator modułu** — każdy komentarz tego modułu w dowolnym czasie.
* **Autor** z kontem — swój komentarz, dopóki nie minie **„Czas edycji wiadomości przez użytkownika”** z karty „Konfiguracja”, liczony od chwili wysłania komentarza. Gość nie może edytować swojego komentarza.

Przy zapisie obowiązują te same zasady co dla autora: ograniczenie długości słowa, zakaz linków (poza moderatorami), cenzura słów (poza administratorami) i dopuszczalny rozmiar tekstu. Uprawnienie i czas są sprawdzane **ponownie w chwili zapisu**, dlatego czas, który minął w trakcie edycji, powoduje odrzucenie zapisu.

> [!NOTE]
> W tym czasie komentarz może zostać zmieniony na witrynie albo formularzem „Pełna edycja” w panelu. Wtedy zapisanie nie wprowadza zmian i pyta, czy zastąpić nowy tekst Twoim. Odmowa z dowolnego powodu jest pokazywana w wyskakującym komunikacie, a edytor i wpisany tekst zostają na miejscu. Ponowne zapisanie tego samego tekstu niczego nie zmienia.

Oznaczenie **„Zmieniono”** z czasem edycji odświeża się od razu po zapisaniu.

---

## 7. Jak zachowuje się strona

* Nowy komentarz jest dodawany do listy **jednym blokiem**, a nie przez przeładowanie całej listy. Jeśli nie trafia na otwartą stronę, pojawi się powiadomienie z linkiem do niego.
* Komentarz czekający na sprawdzenie **nigdy** nie trafia na wspólną listę — zamiast tego pojawia się komunikat o moderacji wstępnej.
* Link **„Więcej”** dopisuje następną stronę do już otwartej. Numerowane stronicowanie zostaje: nadaje stronom adresy i działa przy wyłączonym JavaScript.
* Formularz jest czyszczony **tylko po zapisanym komentarzu**. Odrzucone wysłanie zachowuje wpisany tekst.
* Ponowne wysłanie tej samej wiadomości (podwójne kliknięcie, odświeżenie strony) tworzy **jeden** wpis, a nie dwa.
* Link do konkretnego komentarza z wiadomości z powiadomieniem otwiera tę stronę dyskusji, na której on rzeczywiście się znajduje.

---

## 8. Liczniki komentarzy

Każdy materiał przechowuje liczbę komentarzy — pokazują ją kafelki i chipy bez sięgania do tabeli komentarzy. Jest odczytywana tysiące razy na każdy zapis, dlatego jest przechowywana osobno.

**Liczba nie zmienia się o jeden, lecz jest przeliczana od nowa** po każdej publikacji, ukryciu i usunięciu komentarza. Dlatego materiał, którego licznik kiedyś się rozjechał, sam wraca do porządku — już od następnego komentarza pod nim. W materiałach Node liczba jest zapisywana razem z samym komentarzem. W ankietach przeliczenie odbywa się po tym, jak strona zostanie wysłana odwiedzającemu, i nie wydłuża jego czekania.

Zostaje jeden przypadek — ankieta, pod którą od chwili rozbieżności nikt nic nie napisał. Takie znajduje **sama lista tego działu** na kartach „Strona główna” i „Moderacja”. Porównuje liczniki ankiet i przy rozbieżności pokazuje na górze ostrzeżenie „Liczniki komentarzy nie zgadzają się z dyskusjami. Materiały: N.” z przyciskiem „Napraw liczniki”. Przycisk odpowiada „Naprawione liczniki: N.” Gdy wszystko się zgadza, nic nie jest wyświetlane. Liczników materiałów Node ta kontrola nie odczytuje.

> [!NOTE]
> Rozbieżność jest pokazywana, a nie poprawiana po cichu: błędny licznik to objaw i warto go zobaczyć. Przycisk niczego nie usuwa i nie rusza punktów — tylko dopasowuje liczby do komentarzy.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole dostaje wartość nowej instalacji. Jest to 5 odpowiedzi, 100 znaków w słowie, 10 minut na edycję i 30 sekund między publikacjami. Aby wziąć wspólną liczbę z działu „Konfiguracja”, zostaw pole swojego stronicowania puste: zera przeglądarka nie przyjmie.

| Pole | Od | Do |
| --- | --- | --- |
| Wpisów na stronie serwisu | 1 | 100 |
| Numerów stron w paginacji serwisu | 1 | 20 |
| Odpowiedzi pod jednym komentarzem | 1 | 100 |
| Maksymalna dozwolona liczba znaków w słowie | 0 | 1000 |
| Czas edycji wiadomości przez użytkownika, w minutach | 0 | 525600 |
| Minimalny czas między publikacjami, w sekundach | 0 | 86400 |
