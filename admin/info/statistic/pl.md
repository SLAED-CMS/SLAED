# Statystyki

Dział **„Statystyki”** to wbudowana analityka internetowa bez zewnętrznych skryptów. Pokazuje odwiedzalność witryny, jakość odbiorców i źródła ruchu. Wszystko jest liczone z plików licznika w `storage/counter`, baza danych nie jest obciążana. Dział jest dostępny tylko dla administratora z pełnym dostępem.

---

## 1. Strona główna

Strona pokazuje jeden miesiąc. Najpierw jest otwarty bieżący, inny wybiera się na trzy sposoby:

* lista **„Pokaż statystyki za”** nad kartami;
* strzałki **‹ ›** w nagłówku kokpitu, przechodzą one po miesiącach, które mają dane;
* kliknięcie słupka w oknie **„Archiwum statystyk”**.

Miesiąc otwiera się na miejscu, adres strony się zmienia, a przycisk przeglądarki „Wstecz” przywraca poprzedni miesiąc.

Jeśli nad stroną jest ostrzeżenie „… nie ma odpowiednich uprawnień do zapisu na serwerze.” z folderem `storage/counter`, licznik nie może zapisywać swoich plików i statystyki się nie uzupełniają. Nadaj prawo zapisu do tego folderu użytkownikowi, z którego uprawnieniami działa PHP.

### Kokpit

* **Cztery paski** są liczone za miesiąc. **Ludzie** — udział wejść ludzi wśród wszystkich wejść. **Z telefonu** — udział telefonów wśród ludzi. **Powrócili** — udział powracających wśród sesji. **Z wyszukiwarki** — udział wyszukiwarek wśród początków sesji. Najedź kursorem na pasek, aby zobaczyć liczby, z których się składa.
* **Tarcza doby** w centrum: każda godzina ma własny promień, jego długość to liczba wejść, a punkt na zewnątrz — średni czas generowania strony w tej godzinie. W środku są godzina szczytu i wejścia za dobę, pod kursorem — dane godziny.
* **Która doba jest pokazana.** W bieżącym miesiącu przełącznik **Teraz / Wczoraj** wybiera trwającą albo ostatnią pełną dobę. W miesiącu archiwalnym pokazana jest jego ostatnia doba. Kliknięcie dnia na wykresie albo wiersza tabeli dni pokazuje ten dzień, krzyżyk usuwa wybór.
* **Tempo godziny** — słowo w wierszu stanu, dopóki tarcza pokazuje trwającą godzinę. Wejścia z ostatnich 60 minut są porównywane z normą. Norma to średnia tej samej godziny w tym samym dniu tygodnia z czterech tygodni. Mniej niż 20 wejść na godzinę — **Cisza**. Poniżej połowy normy — **Poniżej normy**. Do 1,3 normy — **Stan stabilny**. Do dwóch norm — **Powyżej normy**. Więcej niż dwie normy — **Skok**. Przy słowach „Poniżej normy”, „Powyżej normy” i „Skok” jest mnożnik ze znakiem „×”. Pokazuje on, ile razy godzina różni się od normy. Norma mniejsza niż 20 wejść na godzinę jest zbyt mała do porównania, taka godzina jest uznawana za zwykłą.
* **Wiersz liczb** pod paskami: średni czas generowania, zapytania i pamięć jednej strony, użytkownicy za miesiąc i odsłony za cały czas.

Ikona po prawej w nagłówku kokpitu pokazuje odświeżanie na żywo bieżącego miesiąca. Tam też można je wstrzymać. Odstęp wyznacza ustawienie „Bloki na żywo panelu” w oknie „Listy i bloki na żywo” działu „Konfiguracja”. Domyślnie to 10 sekund, dozwolone od 10 do 300. Taka sama ikona jest w nagłówku okien „Statystyka / ruch strony” i „Wejścia według godzin”. Każda z nich wstrzymuje swoje okno, a ikona kokpitu — kokpit i wszystkie okna bez własnej ikony. Odpytywanie trwa, dopóki choć jedna z trzech nie jest wstrzymana. Wybór dnia albo trybu „Teraz / Wczoraj” odświeża całą stronę także przy pauzie. Żądania odświeżania nie przedłużają sesji i nie trafiają do statystyk.

### Archiwum statystyk

Cała historia w jednym rzędzie: słupek to miesiąc, jego wysokość — średnia dzienna liczba unikalnych odwiedzających, dlatego bieżący miesiąc i luty nie są zaniżone. Kolorem oznaczono wybrany i bieżący miesiąc, linią przerywaną — miesiąc bez pliku archiwum. Pod kursorem widać podsumowanie miesiąca.

### Ruch strony

W oknie są cztery kafelki **Unikalne**, **Wejścia**, **Strona główna** i **Odbiorcy**. Procent pod liczbą porównuje miesiąc z tymi samymi dniami poprzedniego miesiąca, a ikona po prawej pokazuje stan. Zielona strzałka w górę oznacza wzrost, czerwona strzałka w dół oznacza spadek. Niebieska strzałka w prawo oznacza, że zmian nie ma, a szara kreska — że nie ma z czym porównać. Zmiana w granicach 1 % jest uznawana za „bez zmian”. Gdy nie ma z czym porównać, zamiast procentu widnieje „Brak informacji”. Niżej są słupki unikalnych odwiedzających według dni. Weekendy są na osi oznaczone na czerwono, bieżący dzień — linią przerywaną.

### Źródła, kraje, przeglądarki, systemy, urządzenia

Paski pokazują udział i liczbę wejść. Wejścia botów nie są liczone w oknie „Kraje”, a w oknach „Przeglądarki” i „Systemy” są zebrane w wierszu „Bot”. W oknach „Kraje” i „Przeglądarki” widać do sześciu wierszy, reszta jest zebrana w wierszu „Inne”. **Źródła** są liczone raz na sesję, według jej pierwszego wejścia, a przejścia wewnątrz witryny ich nie zmieniają. Źródeł jest pięć: „Bezpośrednie”, „Wyszukiwarki”, „Sieci społecznościowe”, „SI” i „Strony”. „Bezpośrednie” to wejście bez linku z innej witryny. Nazwa kraju zależy od rozszerzenia PHP `intl`. Bez niego wyświetlany jest kod kraju. Jeśli w wierszu widnieje „Brak informacji”, licznik nie zapisywał takich danych za ten miesiąc.

### Wejścia według godzin

Wykres rytmu witryny. **24 godz.** — wejścia, czas generowania i zapytania przeciętnej strony według godzin wybranej doby; **7 dni** i **30 dni** — wejścia, unikalni odwiedzający i roboty indeksujące według dni do tej doby. Ikony pod wykresem przełączają widok: obszary albo słupki.

### Tydzień według godzin

Średnia liczba wejść dla każdej godziny każdego dnia tygodnia, sześć stopni koloru od cichej godziny do gorącej. Trwająca doba nie wchodzi do obliczeń.

### Sesje

Nowi i powracający odwiedzający, głębokość przeglądania i czas trwania sesji. Każda sesja jest liczona raz. **Nowi** — pierwsza sesja przeglądarki w witrynie. **Powracający** — przeglądarka ma już plik cookie licznika z poprzedniej sesji, jest on przechowywany przez rok. Głębokość i czas trwania pokazują, do którego stopnia doszła sesja. Dopóki odwiedzający porusza się po witrynie, jego sesja przechodzi na kolejny stopień. Sesja zaczyna się od nowa, jeśli odwiedzający nie otwierał stron przez 30 minut. Roboty nie są wliczane do sesji.

### Strony wejścia i skąd przychodzą odwiedzający

Liczone są początki sesji z linków z innych witryn. **Skąd przychodzą odwiedzający** — witryny, z których przyszli, ich suma jest równa sumie wyszukiwarek, sieci społecznościowych, usług SI i witryn w oknie „Źródła”. Adres IP zamiast nazwy witryny nie jest uznawany za witrynę, takie wejście trafia do wiersza „Bezpośrednie”. **Strony wejścia** — strony, na które przyszli. Znaczniki reklam i podświetlania słów (`utm_*`, `gclid`, `word` i podobne) w adresie nie są uwzględniane, dlatego jedna strona jest liczona raz.

Na dobę przechowywanych jest 10 witryn i 20 stron. Nowy adres wypiera najrzadszy, a wyparty trafia do wiersza „Inne”, dlatego nagły napływ przypadkowych adresów nie zajmuje miejsca częstych. Każde z dwóch okien pokazuje do dziesięciu wierszy za miesiąc, reszta również jest zebrana w wierszu „Inne”. Dziennika poszczególnych odwiedzających, ich IP i tekstu zapytania w dziale nie ma.

### Boty

Pasek u góry dzieli wizyty botów na typy **SI**, **Wyszukiwarki**, **SEO**, **Sieci społecznościowe** (podglądy linków) i **Inne**. Niżej są same boty według nazw, do dziesięciu wierszy za miesiąc. Liczona jest każda wizyta, na dobę przechowywanych jest 20 nazw według tej samej zasady wypierania. Bot spoza list jest liczony w typie „Inne” pod nazwą ze swojego user-agent, dlatego udział SI nie obejmuje nieznanych botów. Wizyta bez nagłówka `Accept-Language` jest uznawana za skrypt i pokazywana jako `No Accept-Language`, ponieważ przeglądarka wysyła ten nagłówek prawie zawsze. Wizyta przez HTTPS z agentem Chrome 80, Firefox 90, Safari 16.4 lub nowszym, ale bez nagłówka `Sec-Fetch-Mode`, jest pokazywana jako `No Sec-Fetch`. Te przeglądarki wysyłają go z każdym żądaniem przez HTTPS, a skrypt pod ich nazwą zwykle nie. Żądania samego systemu z agentem `SLAED/`, na przykład jego autotest, nie trafiają ani do statystyk, ani do okna „Obserwacja”. Dział tylko liczy boty i nie zabrania im wchodzić. Zakazy ustawia się w `robots.txt`.

### Tabela dni

Pod oknami jest tabela według dni miesiąca — zwykła lista panelu w jednym widoku: kolumny sortuje się kliknięciem nagłówka, a wybrane sortowanie jest zapamiętywane. Data jest pokazana bez roku: miesiąc podaje nagłówek kokpitu. Przy dzisiejszym dniu zamiast dnia tygodnia widnieje na zielono „Dzisiaj”. Pierwszy wiersz to suma za miesiąc, przy sortowaniu pozostaje pierwszy. Największa wartość kolumny jest wyróżniona. Kliknięcie dnia pokazuje go na tarczy, tak jak słupek wykresu. Na wąskim ekranie tabela przewija się w poziomie wewnątrz swojego bloku.

* **Unikalne** — różne adresy IP w ciągu dnia, razem z robotami.
* **Wejścia** — wszystkie załadowane strony.
* **Strona główna** — wejścia na stronę główną.
* **Strony odsyłające** — odwiedzający, którzy przyszli z linku z innych witryn.
* **Roboty indeksujące** — roboty wszystkich typów, nie tylko wyszukiwarek. Każdy adres robota jest liczony raz na dzień.
* **Odbiorcy** — odwiedzający, którzy przyszli sami: unikalni bez wejść ze stron odsyłających i bez robotów indeksujących.
* **Zalogowani** — zarejestrowani użytkownicy, którzy otworzyli witrynę zalogowani na swoje konto. Są liczeni tylko wtedy, gdy w dziale „Konfiguracja”, w oknie „Sesje i cookies”, jest włączone „Aktywować sesje odwiedzających?”
* **Czas** (generowania), **Zapytania** (SQL), **Pamięć** — obciążenie przeciętnej strony w ciągu dnia. Odpytywania panelu w tle nie są wliczane. Dzień, dla którego obciążenie nie zostało zapisane, ma kreskę.

> [!TIP]
> Wejść jest zwykle kilka razy więcej niż unikalnych odwiedzających, ponieważ jeden odwiedzający otwiera kilka stron. Jeśli te liczby są bliskie, odwiedzający najczęściej wychodzą z pierwszej strony.

---

## 2. Konfiguracja

Wszystkie ustawienia są w jednym oknie „Podstawowe” i zapisuje się je przyciskiem „Zapisz”. Panel odpowiada „Zmiany zostały pomyślnie zapisane.” Jeśli pliku ustawień nie udało się zapisać, odpowiada „Wystąpił błąd podczas zapisu pliku!” Jeśli strona jest nieaktualna, panel odpowiada „Niezgodność tokena bezpieczeństwa!”: otwórz kartę od nowa i spróbuj ponownie. Odpowiedź „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” oznacza, że najpierw trzeba przywrócić konfigurację w dziale „Konfiguracja”.

* **Aktywować statystyki?** — ogólny przełącznik zbierania statystyk. Jeśli korzystasz z zewnętrznej analityki, możesz go wyłączyć: pliki licznika przestaną się uzupełniać, a już zebrane dane pozostaną na tej stronie.
* **Boty SI**, **Boty wyszukiwarek**, **Boty SEO**, **Boty sieci społecznościowych** i **Inne boty** — pięć pól, po jednym na typ. Jeden wpis w wierszu w postaci `ciąg z user-agent=Nazwa`, na przykład `GPTBot=OpenAI GPTBot`. Nazwę można pominąć, wtedy pokazywany jest sam ciąg. Wielkość liter nie ma znaczenia. Przecinek rozdziela wpisy tak samo jak nowy wiersz, dlatego nie może go być w nazwie. Pola są sprawdzane po kolei od góry do dołu, a bot dostaje typ i nazwę pierwszego pasującego wpisu. Wpis jest potrzebny dla typu i zrozumiałej nazwy. Bot ze słowem `bot`, `crawl`, `spider` i podobnymi w user-agent jest rozpoznawany także bez wpisu, tak jak skrypt w rodzaju `curl` czy `python`. Bez wpisu są one liczone w typie „Inne”. Krótkie ciągi są niebezpieczne, ponieważ pasują do zwykłych przeglądarek. Te same listy rozpoznają boty w sekcji „Teraz online” bloku „Informacje użytkownika” i przy automatycznym wyborze języka.
* **Lista witryn wyszukiwarek**, **Lista sieci społecznościowych** i **Lista usług SI** — jeden wpis w wierszu, według nich wizyta trafia do okna „Źródła”. Wpis bez kropki pasuje do całej części domeny: `google` to i `google.fr`, i `google.com.hk`. Wpis z kropką pasuje do końca domeny: `ya.ru`. Najpierw sprawdzane są usługi SI, dlatego `gemini.google.com` nie jest liczony jako wyszukiwarka. Potem sprawdzane są wyszukiwarki, po nich sieci społecznościowe. Wszystko inne jest liczone jako przejście z innych witryn. Przedrostki `www.` i `m.` adresu przejścia są odrzucane, dlatego wpis pisze się bez nich. Wpisy są zapisywane małymi literami, powtórzenia są usuwane, a przecinek rozdziela wpisy tak samo jak nowy wiersz.

Przy aktualizacji systemu do list botów dodawane są nowe wpisy z pakietu, dlatego bot usunięty albo przeniesiony do innego typu wróci na dawne miejsce. Listy witryn aktualizacja nie zmienia.

Listy z pakietu zebrano z otwartych źródeł: [crawler-user-agents](https://github.com/monperrus/crawler-user-agents) i [ai.robots.txt](https://github.com/ai-robots-txt/ai.robots.txt) (MIT), [searchengine-and-social-list](https://github.com/matomo-org/searchengine-and-social-list) (CC0).
