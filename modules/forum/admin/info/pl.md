# Forum

Dział **„Forum”** panelu obejmuje trzy rzeczy: listę forów, przeliczanie ich liczników i ustawienia. Tematy i wiadomości moderuje się nie tutaj, lecz bezpośrednio na stronach forum na witrynie.

---

## 1. Struktura i prawa dostępu

### Tworzenie forów (sekcji)

Sekcje forum (fora i podfora) tworzy się w dziale **„Kategorie”** bloku „Administrator”. Tam też ustala się hierarchię: na przykład „Tworzenie stron WWW” → podforum „CSS i kodowanie stron”.

### Ustawianie praw dostępu

Prawa dla każdej kategorii forum ustawia się w tym samym miejscu — w dziale „Kategorie”. Każde forum ma siedem praw:
* **Mogą oglądać** — widzą forum i listę jego tematów.
* **Mogą czytać** — otwierają tematy.
* **Mogą tworzyć** — zakładają nowe tematy.
* **Mogą odpowiadać** — odpowiadają w tematach.
* **Mogą zmieniać** — edytują swoje wiadomości.
* **Mogą usuwać** — usuwają swoje wiadomości.
* **Mogą moderować** — moderują forum.

Pod listą tematów forum informuje odwiedzającego, co z tego może. Lista tematów bez prawa „Mogą oglądać” i temat bez prawa „Mogą czytać” odpowiadają błędem 403.

---

## 2. Karta „Strona główna”

Lista wszystkich forów z liczbą tematów, odpowiedzi i stanem każdego z nich, w postaci tabeli, jak inne listy panelu. Kolumny to „Nr”, „Forum”, „Tematy”, „Wiadomości” i „Status”. Ikona „i” przy nazwie forum otwiera jego opis, a lampka w kolumnie „Status” pokazuje, czy forum jest włączone. Tabelę można sortować według dowolnej kolumny, klikając nagłówek, a przełącznik widoku nad nią zmienia wygląd wierszy („Standardowy”, „Pełny”, „Kompaktowy”, „Karty”). Same fora tworzy się i edytuje w dziale „Kategorie”.

### Synchronizacja

Karta **„Synchronizacja”** nie otwiera osobnej strony. Od razu porównuje przechowywane liczby z tym, co jest naprawdę, naprawia rozbieżności i wraca na kartę „Strona główna” z wynikiem. Sprawdzane są dwie rzeczy:

* **sumy sekcji** — ile tematów i odpowiedzi jest w każdym forum, łącznie z zagnieżdżonymi, i która wiadomość jest ostatnia; pierwsza wiadomość tematu liczy się jako temat, a nie jako odpowiedź;
* **liczba odpowiedzi w temacie** — jest przechowywana razem z tematem i pokazywana na liście.

Uruchamiaj ją po przywróceniu z kopii zapasowej i po zmianach w bazie danych z pominięciem forum. Uruchamiaj ją też za każdym razem, gdy liczby tematów i wiadomości na liście forów budzą wątpliwości.

> [!NOTE]
> Synchronizacja **nie nadpisuje wszystkiego po kolei**: najpierw liczy, a zapisuje tylko to, co się rozjechało. Jeśli forum jest w porządku, informuje o tym i nie robi żadnego zapisu w bazie. Jeśli coś naprawiono — pokaże, ile sekcji i ile tematów.
>
> Odpowiedź, gdy forum jest w porządku, to „Sumy forum zgadzają się z jego tematami i wiadomościami.” Odpowiedź po naprawie to „Naprawiono. Fora: …, tematy: ….” z liczbami tego, co naprawiono.

Samo z siebie rozbieżność nie powinna powstawać. Zwykłe działania — nowy temat, odpowiedź, przeniesienie i usunięcie — same przeliczają sumy.

---

## 3. Konfiguracja

Formularz składa się z trzech okien: **Tematy i listy**, **Publikowanie** i **Przyciski użytkownika**. Ustawienia są opisane w kolejności formularza.

Okno „Tematy i listy”:

| Parametr | Opis |
|---|---|
| **Znak rozdzielający kategorie** | Znak między słowem „Forum” a nazwą sekcji w nagłówku listy podforów |
| **Liczba tematów na stronie** | Rozmiar strony listy tematów forum; w pakiecie 50. To własna liczba forum: wspólna liczba witryny na nią nie wpływa |
| **Minimalna liczba wiadomości w popularnym temacie** | Gdy temat osiągnie tę liczbę, dostaje ikonę „Popularny temat” |
| **Maksymalna dozwolona liczba znaków w słowie** | Filtr antyspamowy. Wiadomości ze słowami dłuższymi niż limit są odrzucane z odpowiedzią „Wpisałeś zbyt długie słowo!”, także przy szybkiej edycji. Zero znosi ograniczenie |
| **Wpisów na stronie serwisu** | Ile wiadomości pokazuje strona tematu. Puste pole bierze liczbę z działu „Konfiguracja” (okno „Listy i bloki na żywo”), widać ją w polu na szaro |
| **Numerów stron w paginacji serwisu** | Ile numerów stron pokazuje stronicowanie tematów i wiadomości; puste pole tak samo bierze wspólną liczbę |
| **Forum używane jako kosz** | Usunięte tematy nie są usuwane na zawsze, lecz przenoszone do wskazanego forum. Wartość „Nie” zostawia forum bez kosza i usuwanie jest nieodwracalne |
| **Sortowanie** | Kolejność wiadomości w temacie. „W porządku rosnącym” stawia na górze starsze wiadomości, „W porządku malejącym” — nowsze |

Okno „Publikowanie”:

| Parametr | Opis |
|---|---|
| **Działa, gdy w kategoriach ustawiono odpowiednie prawa.** | Tak jest podpisany wybór dla wiadomości gości. „Ze sprawdzeniem przez moderatora” ukrywa wiadomość gościa do czasu sprawdzenia, „Bez sprawdzenia przez moderatora” publikuje ją od razu. Wybór działa na forach, na których goście mają prawo „Mogą tworzyć” albo „Mogą odpowiadać” |
| **Minimalny czas między publikacjami, w sekundach** | Przerwa między dwoma nowymi tematami albo odpowiedziami z jednego adresu IP i od jednego uczestnika. W pakiecie 30 sekund. Przed upływem tego czasu formularz odpowiada „Minimalny odstęp między wiadomościami wynosi 30 sekund.” i zostaje otwarty z wpisanym tekstem. Edycja wiadomości nie czeka na przerwę. Zero znosi ograniczenie |
| **Zezwalać na publikowanie, edytowanie i usuwanie wiadomości i tematów na forum?** | Wyłączone ustawienie blokuje publikowanie, edycję i usuwanie, a razem z nimi działania moderatora na tematach. Szybka edycja jest wtedy zablokowana dla wszystkich, także dla moderatorów. Formularz nowego tematu albo odpowiedzi odpowiada „Publikowanie na forum jest wyłączone!” |
| **Aktywować formularz szybkiej odpowiedzi?** | Pokazywać/ukrywać pole odpowiedzi bezpośrednio pod listą wiadomości tematu |
| **Wyświetlać datę ostatniej edycji wiadomości?** | Pokazywać wszystkim oznaczenie czasu ostatniej edycji wiadomości. Moderatorzy widzą je zawsze |
| **Powiadamiać autorów tematów o nowych wiadomościach?** | Autor tematu dostaje wiadomość e-mail o cudzej odpowiedzi w nim, jeśli w jego profilu jest włączone „Otrzymywać powiadomienia o nowych wiadomościach w moich tematach na forum?” Na jeden temat wychodzi nie więcej niż jedna wiadomość na godzinę. O odpowiedzi, która czeka na sprawdzenie, wiadomość wychodzi po jej zatwierdzeniu |

Okno „Przyciski użytkownika” ustala pozycje menu przy autorze wiadomości:

| Parametr | Opis |
|---|---|
| **Wyświetlać przycisk prywatnej wiadomości do użytkownika?** | Pozycja „Wyślij prywatną wiadomość”. Jest widoczna, gdy na witrynie są włączone prywatne wiadomości, a autor jest zarejestrowany |
| **Wyświetlać przycisk przejścia do profilu użytkownika?** | Pozycja „Informacje osobiste” z linkiem do profilu zarejestrowanego autora |
| **Wyświetlać przycisk przejścia na stronę użytkownika?** | Pozycja „Odwiedź stronę internetową”. Jest widoczna, gdy autor podał witrynę w profilu |

Przycisk „Zapisz” zapisuje ustawienia i odpowiada „Zmiany zostały pomyślnie zapisane.” Odmowy przy zapisie:
* **„Pole «…» przyjmuje liczbę od … do ….”** Liczba spoza granic, zob. tabelę na końcu strony.
* **„Niezgodność tokena bezpieczeństwa!”** Formularz jest nieaktualny. Otwórz kartę „Konfiguracja” ponownie i zapisz jeszcze raz.
* **„Wystąpił błąd podczas zapisu pliku!”** Witryna nie mogła zapisać pliku ustawień `config/forum.php`. Sprawdź uprawnienia do niego.
* **„Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.”** Poprzedni zapis ustawień witryny został przerwany i witryna na razie nie przyjmuje nowych.

---

## 4. Moderowanie forum

Całe moderowanie odbywa się w **publicznym interfejsie** forum (nie w panelu administratora).

### Moderacja tematów

Pod listą tematów moderator ma wiersz działań z licznikiem „Zaznaczono”, listą „Akcja” i przyciskiem „OK”. Moderator zaznacza jeden albo kilka tematów, wybiera działanie i klika „OK”. Ten sam wiersz jest pod otwartym tematem i działa tylko na niego. Działania listy:
* **Zamknąć do sprawdzenia** — temat jest ukryty przed użytkownikami. Widzą go tylko moderatorzy tego forum.
* **Całkowicie zamknąć** — jest widoczny na liście, ale zamknięty do czytania i odpowiadania.
* **Otworzyć tylko do odczytu** — użytkownicy mogą czytać, ale nie odpowiadać.
* **Otworzyć do czytania i publikowania** — zwykły stan tematu.
* **Oznaczyć jako ważny** — jest wyświetlany nad zwykłymi tematami (ale pod ogłoszeniami).
* **Oznaczyć jako ogłoszenie** — jest przypięty na górze wszystkich tematów forum.
* **Usuń** — jak usuwanie wiadomości, zob. niżej.
* **Przenieś do kategorii** — przenosi temat ze wszystkimi odpowiedziami do innej sekcji forum. Sekcję wybiera się na tej samej liście.

Działanie jest wykonywane tylko na tematach tego forum, w którym otwarto listę. Przy wyłączonym ustawieniu „Zezwalać na publikowanie, edytowanie i usuwanie wiadomości i tematów na forum?” wiersz działań niczego nie zmienia.

Lista tematów jest uporządkowana według stanu, a w obrębie stanu — według czasu ostatniej wiadomości. Na górze są ogłoszenia, za nimi ważne, potem zwykłe otwarte tematy. Niżej są tematy tylko do odczytu i całkowicie zamknięte, a zamknięte do sprawdzenia są na samym końcu, na ostatnich stronach. Ikona przed nazwą tematu pokazuje jego stan, a podpisy ikon są pod listą.

### Sprawdzanie i zaplanowana publikacja

Wiadomość gościa przy wyborze „Ze sprawdzeniem przez moderatora” widzą tylko moderatorzy, z oznaczeniem „Wiadomość jest zamknięta i czeka na sprawdzenie”. Tak samo do czasu sprawdzenia są ukryte temat i odpowiedź uczestnika, któremu w dziale „Użytkownicy”, w formularzu „Pełna edycja”, włączono „Sprawdzanie wiadomości użytkownika przez moderatora?” Formularz pokazuje mu to samo ostrzeżenie. Formularz nowego tematu albo odpowiedzi pokazuje gościowi ostrzeżenie „Twoja wiadomość zostanie opublikowana dopiero po sprawdzeniu i zatwierdzeniu przez administratora.” Aby opublikować wiadomość, otwórz jej formularz „Pełna edycja” i zmień wartość w polu „Działania moderatora”:
* w odpowiedzi — „Otwórz” zamiast „Zamknij”
* w temacie — jeden z otwartych stanów z listy powyżej

W tym samym formularzu moderator widzi pole „Data publikacji”. Temat z datą w przyszłości jest ukryty przed użytkownikami do tego czasu, a moderator widzi go na liście z ikoną „Zaplanowany temat”.

### Moderacja wiadomości

Przy każdej wiadomości moderator widzi ikonę menu (Edytor) z funkcjami:
* **Szybka edycja** — edycja tekstu wiadomości bezpośrednio na stronie tematu (zob. niżej).
* **Pełna edycja** — pełny formularz edycji.
* **Usuwanie obiektu** — przed usunięciem forum prosi o potwierdzenie. Jeśli w ustawieniach ustawiono **„Forum używane jako kosz”**, temat jest przenoszony tam ze wszystkimi odpowiedziami, a odpowiedź staje się tam osobnym tematem. Usunięcie wewnątrz kosza albo bez niego jest nieodwracalne. Adres usuniętego tematu odpowiada „410 Gone”.

Autor z kontem widzi to samo menu przy swoich wiadomościach. Pozycje edycji daje mu prawo „Mogą zmieniać”, dopóki temat jest otwarty. Pozycję usuwania daje prawo „Mogą usuwać”, a stan tematu nie ma na nią wpływu.

### Szybka edycja

Tekst wiadomości zamienia się w edytor w tym samym miejscu. **„Zapisz”** (albo Ctrl+Enter) zapisuje tekst i pokazuje wynik bez przeładowania. **„Wstecz”** (albo Esc) przywraca poprzedni widok bez zapytania do serwera, a jeśli tekst jest już zmieniony — najpierw prosi o potwierdzenie.

Kto może edytować:
* **Moderator sekcji** — każdą wiadomość swojej sekcji, także w zamkniętym temacie.
* **Autor** z kontem — swoją wiadomość, jeśli jego grupa ma w sekcji prawo **„Mogą zmieniać”** (dział „Kategorie”), a temat jest otwarty. Wiadomości napisanej przez gościa nie edytuje nikt poza moderatorem.

Co jest sprawdzane przy zapisie:
* Ustawienie **„Zezwalać na publikowanie, edytowanie i usuwanie wiadomości i tematów na forum?”** musi być włączone — dotyczy to także moderatorów.
* Ograniczenie **„Maksymalna dozwolona liczba znaków w słowie”** i dopuszczalny rozmiar tekstu.
* Załączone pliki. Nowa nazwa pliku w znaczniku `[attach=…]` jest przyjmowana, jeśli plik przesłał sam autor, jeśli pisze moderator forum albo jeśli plik jest już w wiadomościach tego tematu.
* Prawo i stan tematu są sprawdzane **ponownie w chwili zapisu**. Jeśli temat zamknięto albo wiadomość przeniesiono do sekcji bez prawa do zmiany, gdy autor edytował tekst, zapis jest odrzucany.

> [!NOTE]
> Jeśli w tym czasie wiadomość zmienił ktoś inny, zapisanie nie wprowadza zmian i pyta, czy zastąpić nowy tekst Twoim. Odmowa z dowolnego powodu jest pokazywana w wyskakującym komunikacie, a edytor i wpisany tekst zostają na miejscu. Ponowne zapisanie tego samego tekstu niczego nie zmienia.

Oznaczenie czasu ostatniej edycji odświeża się od razu po zapisaniu; kto je widzi, decyduje ustawienie **„Wyświetlać datę ostatniej edycji wiadomości?”** — moderatorzy widzą je zawsze.

---

## 5. Tworzenie moderatorów

Moderatorów forum wyznacza się w trzech krokach:
1. W dziale **„Grupy”** utwórz grupę użytkowników dla moderatorów.
2. Dodaj do grupy odpowiednich użytkowników.
3. W dziale **„Kategorie”** dla wybranych forów wskaż tę grupę w polach praw moderowania.

> [!NOTE]
> Uczestnik takiej grupy zostaje moderatorem tych forów. Dostaje wiersz działań i menu wiadomości. Widzi tematy i wiadomości zamknięte do sprawdzenia oraz tematy z datą publikacji w przyszłości. Zatwierdza je i odpowiada w temacie otwartym tylko do odczytu. To samo prawo działa także poza stronami forum. Wyszukiwanie w witrynie znajduje dla niego całkowicie zamknięte tematy, a blok ostatnich tematów pokazuje ukryte. Może też ocenić taki temat i dodać go do ulubionych. Administrator z pełnym dostępem i administrator z prawem do działu „Forum” moderują wszystkie fora.

---

## 6. Strona tematu

* **Menu autora wiadomości.** Pozycja „Odpowiedz, cytując tę wiadomość” otwiera formularz odpowiedzi z cytatem. Pozycja „Odpowiedz autorowi” wstawia nazwę autora do formularza szybkiej odpowiedzi i jest widoczna, gdy ten formularz jest włączony. Pozostałe pozycje ustala okno „Przyciski użytkownika”.
* **Formularz szybkiej odpowiedzi.** Jest pod wiadomościami u tych, którzy mogą odpowiadać w temacie. Gość podaje w nim „Twoje imię”.
* **Ocena.** Temat ocenia się przy jego pierwszej wiadomości.
* **IP autora.** Przy wiadomości widzi go tylko moderator.
* **Odmowy formularza.** „Pole z tytułem/nazwą jest puste!”, „Pole z tekstem jest puste!”, „Wpisałeś zbyt długie słowo!” i „Nie podałeś swojego imienia!” Nowy temat albo odpowiedź przed upływem przerwy formularz odrzuca odpowiedzią „Minimalny odstęp między wiadomościami wynosi … sekund.” Formularz zostaje otwarty z wpisanym tekstem.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole dostaje wartość domyślną. W polach „Liczba tematów na stronie” i „Minimalna liczba wiadomości w popularnym temacie” jest to 10. W polu „Maksymalna dozwolona liczba znaków w słowie” jest to 0. W polu „Minimalny czas między publikacjami, w sekundach” jest to 30. Puste pole swojego stronicowania albo zero w nim bierze wspólną liczbę z działu „Konfiguracja”.

| Pole | Od | Do |
| --- | --- | --- |
| Liczba tematów na stronie | 1 | 1000 |
| Minimalna liczba wiadomości w popularnym temacie | 1 | 100000 |
| Maksymalna dozwolona liczba znaków w słowie | 0 | 1000 |
| Minimalny czas między publikacjami, w sekundach | 0 | 86400 |
| Wpisów na stronie serwisu | 1 | 100 |
| Numerów stron w paginacji serwisu | 1 | 20 |
