# Bezpieczeństwo

Dział **„Bezpieczeństwo”** zbiera blokady odwiedzających, ochronę logowania do panelu administratora, klucze logowania przez usługi zewnętrzne oraz ustawienia ochrony przed atakami i spamem. Dział jest dostępny tylko dla administratora z pełnym dostępem. Ma pięć kart: „Blokowanie”, „Dostęp”, „OAuth”, „Konfiguracja” i „Pomoc”. Dzienniki są zebrane w dziale „Dzienniki”, a ustawienia kopii zapasowych i sprawdzania plików są w formularzach zadań `dbbackup` i `filescan` działu „Harmonogram zadań”.

---

## 1. Blokowanie

Pierwsza karta działu. Nad tabelą — wynik autotestu (sekcja 5). Blokada zamyka odwiedzającemu całą witrynę. Zamiast strony widzi on tekst „Masz zablokowany dostęp do witryny!” Przy pierwszej odmowie obok są podane pozostały czas i powód. Dalej przeglądarka jest oznaczona plikiem cookie blokady (punkt 4), a witryna odpowiada tylko tym tekstem. Karta dzieli się na dwie listy: „Adresy IP” i „Użytkownicy”. Pod każdą tabelą jest formularz z przyciskiem „Dodaj”.

1. **Adresy IP:**
   * Można zablokować konkretny adres IP (na przykład `203.0.113.0`).
   * Można blokować całe zakresy i dostawców, używając **notacji CIDR** (na przykład `203.0.113.0/24`).
   * **Kilka adresów naraz.** W polu „Zakres IP (CIDR)” można wymienić adresy i podsieci, oddzielając je przecinkiem, spacją lub nowym wierszem. Każdy z nich staje się osobnym wpisem ze wspólnym hashem, czasem i powodem. Powtórzony adres jest zapisywany raz.
   * **Hash przeglądarki** — zawęża blokadę do jednej przeglądarki. Wpis z hashem działa tylko wtedy, gdy zgadzają się i adres, i hash, a pozostali odwiedzający z tego adresu przechodzą. Hash to odcisk ciągu User-Agent przeglądarki, zapisuje go dziennik ataków. Puste pole blokuje adres w całości.
   * **Powód blokady** — nieobowiązkowy. Puste pole otrzymuje tekst „Masz zablokowany dostęp do witryny!”
   * **Własny adres.** Adres lub zakres, który obejmuje adres, z którego teraz pracujesz w panelu, nie zostaje zapisany. Jeśli taki jest na liście, formularz nie zapisuje całej listy. Odpowiada „Blokada nie została zapisana” i podaje Twój adres. Dzięki temu nie zamkniesz witryny przed sobą. Sprawdzane są IPv4 i IPv6, pojedynczy adres i zakres.
   * **Pusty lub błędnie zapisany adres.** Formularz odpowiada „Błąd” i niczego nie zapisuje, nawet jeśli pozostałe adresy listy są poprawne.
   * Wpis z powodem „Próba włamania” dodała automatyczna blokada (sekcja 4).
2. **Użytkownicy:**
   * Blokada konkretnych uczestników według ich nicków (loginu). Pole „Nick” podpowiada użytkowników witryny po wpisaniu kilku znaków. Formularz nie sprawdza, czy taki użytkownik istnieje.
   * Blokada działa, dopóki odwiedzający jest zalogowany na witrynie pod tym nickiem.
   * Formularz wymaga podania powodu blokady.
   * Pole wyboru „Wysłać powiadomienie na E-Mail użytkownika?” otwiera pole „Tekst wiadomości”. W tekście działają symbole zastępcze `[time]` (czas do końca blokady) i `[info]` (powód). Wiadomość trafia na adres z profilu użytkownika, a formularz odpowiada „Wiadomość na adres E-Mail użytkownika została wysłana!”
3. **Czas blokady** — pole „Czas, w dniach”, takie samo dla adresu i dla użytkownika. Formularz proponuje 30 dni, a 0 również daje 30 dni. Pola nie można zostawić pustego. Po upływie czasu wpis przestaje działać. Z listy adresów znika przy następnym dodaniu adresu, ręcznym lub automatycznym. Wpis użytkownika, którego czas upłynął, pozostaje na liście, dopóki ktoś go nie usunie. Kolumna „Data” w obu tabelach pokazuje, kiedy blokada się skończy.
4. **Znacznik w przeglądarce.** Zablokowanemu odwiedzającemu witryna zapisuje w przeglądarce plik cookie na cały czas blokady. Dopóki plik cookie jest ważny, witryna odmawia tej przeglądarce z każdego adresu i pod każdym nickiem. Usunięcie wpisu z listy nie usuwa tego pliku cookie. Odwiedzający pozostaje zablokowany, dopóki nie upłynie czas albo dopóki nie wyczyści plików cookie. Nazwę pliku cookie ustawia się na karcie „Konfiguracja”. Aby zdjąć blokadę od razu, usuń wpis i zmień tam pole „Nazwa pliku cookie dla zablokowanych odwiedzających”. Dotychczasowe znaczniki przestaną działać u wszystkich zablokowanych, a wpisy list pozostaną w mocy.

**Usuwanie jednego wpisu.** W kolumnie „Opcje” menu wiersza zawiera pozycję „Usuwanie obiektu”.

**Zaznaczone.** Pole wyboru na końcu wiersza albo klawisz X na wierszu pod kursorem (kursor przesuwają J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Pod tabelą są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. W ten sposób naraz usuwa się wpisy obu list blokad. Działanie jest jedno — **Usuń**.

---

## 2. Dostęp (uwierzytelnianie HTTP)

> [!CAUTION]
> Ustawienia tej karty zamykają panel przed obcymi. Błąd w nich może zamknąć panel także dla Ciebie, dlatego sprawdzaj każdą wartość przed zapisaniem.

* **Dozwolone zakresy IP administratora (CIDR)** — adresy i podsieci, z których otwiera się panel, na przykład `198.51.100.7` albo `203.0.113.0/24`. Wpisy oddziela się przecinkiem, spacją lub znakiem nowego wiersza. Z każdego innego adresu panel się nie otwiera i odpowiada „Dostęp do tego działu z Twojego adresu IP jest zabroniony!” Jeśli choć jeden wpis nie jest adresem ani zakresem, formularz odpowiada „Błąd” i nie zapisuje żadnego pola. Listy, która nie obejmuje Twojego własnego adresu, formularz również nie zapisuje i podaje ten adres. Dzięki temu nie zamkniesz panelu przed sobą. Jeśli w tym samym formularzu zmieniają się adresy proxy, formularz sprawdza adres, który panel zobaczy po zapisaniu. Puste pole znosi ograniczenie.
* **Adresy zaufanych proxy (CIDR)** — potrzebne tylko witrynie za odwrotnym proxy lub CDN, szczegóły w sekcji 4. Adresy oddziela się przecinkiem, spacją lub znakiem nowego wiersza. Błędny wpis odrzuca cały formularz tak samo jak w polu wyżej.
* **Dodatkowy login administratora** i **Dodatkowe hasło administratora** — drugi zamek przed panelem. Gdy obie wartości są ustawione, przeglądarka przed formularzem logowania pokazuje własne okno na login i hasło. Formularz logowania SLAED otwiera się dopiero po poprawnej odpowiedzi. Przy błędnych danych przeglądarka pyta o nie ponownie, a po rezygnacji z wpisania witryna odpowiada „Błędny login! Spróbuj jeszcze raz...”

**Gdy login i hasło są ustawione,** oba pola znikają z formularza, a nad nim jest komunikat „Dodatkowy login i hasło zostały poprawnie skonfigurowane”. Witryna przechowuje je w postaci nieodwracalnej, dlatego nie może ich ponownie pokazać. Aby je zmienić lub wyłączyć, otwórz plik `config/security.php` i wpisz `'login' => ''` oraz `'password' => ''`. Następnie usuń plik `config/local.php`. To zbudowana pamięć podręczna ustawień, witryna utworzy ją od nowa. Potem pola wrócą do formularza.

**Jeśli panel zamknął się przed Tobą** z powodu zakresu adresów, na przykład po zmianie adresu przez dostawcę internetu, wpisz w tym samym pliku `'admin_ip' => ''` i również usuń `config/local.php`.

---

## 3. OAuth

Przełączniki i klucze logowania przez Google i Microsoft. Kartę, tak jak cały dział, widzi tylko administrator z pełnym dostępem, ponieważ Client Secret to hasło. Wartości są przechowywane w `config/oauth.php` i nie trafiają do dzienników. Powiązania odwiedzających i ich odłączanie pozostają w dziale „Użytkownicy”.

### Krok 1. Ustal adres powrotu (Redirect URI)

Przy konfiguracji u dostawcy potrzebny będzie dokładny adres, na który usługa odeśle odwiedzającego po zalogowaniu:

```
https://twoja-witryna/index.php?name=account&op=oauth
```

Zastąp `twoja-witryna` prawdziwą domeną. Adres musi się zgadzać **znak w znak** (protokół, domena, ścieżka) — w przeciwnym razie dostawca odmówi z błędem `redirect_uri_mismatch`. Działa tylko przez HTTPS. Ten adres celowo pozostaje w postaci `index.php?…`, a nie czytelnej ścieżki: jest zarejestrowany u dostawcy i się nie zmienia.

### Krok 2. Uzyskaj klucze u dostawcy

**Google** (console.cloud.google.com):
1. Utwórz projekt (albo otwórz istniejący).
2. „APIs & Services” → „OAuth consent screen” — wpisz nazwę witryny i e-mail, typ „External”, opublikuj.
3. „APIs & Services” → „Credentials” → „Create Credentials” → „OAuth client ID” → typ „Web application”.
4. W polu „Authorized redirect URIs” wklej adres z kroku 1 i zapisz.
5. Skopiuj wydane **Client ID** i **Client Secret**.

**Microsoft** (entra.microsoft.com lub portal.azure.com):
1. „App registrations” → „New registration”.
2. Podaj nazwę, typ kont — „Accounts in any organizational directory and personal Microsoft accounts”.
3. W „Redirect URI” wybierz platformę „Web” i wklej adres z kroku 1.
4. Po utworzeniu skopiuj **Application (client) ID** — to jest Client ID.
5. „Certificates & secrets” → „New client secret” → od razu skopiuj **wartość** sekretu (później zostaje ukryta) — to jest Client Secret.

### Krok 3. Włącz dostawcę

Na tej karcie:
1. „Aktywować autoryzację OAuth przez usługi zewnętrzne?” → **Tak**.
2. „Aktywować logowanie przez Google?” (i/lub Microsoft) → **Tak**.
3. Wklej Client ID i Client Secret w pola swojego dostawcy: „Google Client ID” i „Google Client Secret” albo „Microsoft Client ID” i „Microsoft Client Secret”. Formularz sam usuwa spacje z kluczy.
4. Kliknij „Zapisz”.

Dostawca jest uznawany za gotowego tylko przy trzech warunkach: ogólny przełącznik jest włączony, przełącznik dostawcy jest włączony, oba klucze są wypełnione. Dopóki choć jeden warunek nie jest spełniony — przycisk na witrynie się nie pokazuje.

### Krok 4. Sprawdź

Wyloguj się z konta (albo otwórz witrynę w oknie prywatnym) — w formularzu logowania pojawi się wiersz „Zaloguj się przez” z przyciskiem Google. Kliknij go, zaloguj się na swoje konto Google i upewnij się, że witryna proponuje utworzenie konta albo powiązanie istniejącego.

> [!IMPORTANT]
> Nie publikuj Client Secret i nie wysyłaj go pocztą. Po wycieku utwórz nowy sekret w konsoli dostawcy i zaktualizuj go na tej karcie.

---

## 4. Konfiguracja

Formularz składa się z trzech okien. W oknie **System** są komunikaty o błędach PHP, nazwa pliku panelu, limit bezczynności sesji i generowanie nowego klucza. W oknie **Ochrona przed atakami** są odnośniki w GET i POST, wiadomości o atakach i o zabronionych działaniach, blokowanie napastników i pliki cookie dla zablokowanych. Trzecie okno — **Captcha**. Przycisk „Zapisz” jest jeden dla wszystkich trzech okien.

Poniżej ustawienia są opisane według okien formularza, w tej kolejności, w jakiej stoją na ekranie. Na końcu opisano, co działa samo, bez ustawień.

### Okno „System”

* **Komunikaty o błędach PHP** — „Nie” ukrywa błędy PHP przed odwiedzającymi. „Zgłoś wszystkie błędy z wyjątkiem powiadomień” i „Zgłoś wszystkie błędy” wypisują je bezpośrednio na stronie. Na działającej witrynie zostaw „Nie”, ponieważ tekst błędu ujawnia ścieżki i budowę witryny.
* **Nazwa pliku panelu administratora** — wpisz nową nazwę bez końcówki `.php`, na przykład `superpanel23`. Dozwolone są małe litery łacińskie, cyfry, `_` i łącznik. Przy zapisie witryna sama zmieni nazwę pliku `public/admin.php` i otworzy panel pod nowym adresem. To ukryje panel przed automatycznymi botami skanującymi. Jeśli nazwa się nie nadaje albo plik o takiej nazwie już istnieje, formularz odpowiada „Nie zmieniono nazwy pliku. Użyj tylko a-z, 0-9, _ i łącznika oraz nazwy, której nie nosi żaden inny plik w katalogu głównym.” i nie zapisuje żadnego ustawienia. Nowy adres przekaż pozostałym administratorom.
* **Limit bezczynności sesji administratora, w minutach** — jak długo panel czeka na działanie, zanim zakończy sesję (domyślnie 60). Obowiązuje mniejsza z dwóch wartości: ta liczba i `session.gc_maxlifetime` PHP. Podpowiedź pod polem podaje obowiązujący limit. Działaniem jest każde żądanie panelu oprócz odpytywań, dlatego dzwonek, kokpit i okno „Obserwacja” nie przedłużają sesji. Dwie minuty przed końcem panel pokazuje okno z odliczaniem, przyciskiem „Przedłuż sesję” i wylogowaniem, a przy zerze otwiera logowanie. Przy limicie krótszym niż cztery minuty okno pojawia się w jego połowie. Wygasła sesja kończy się przy każdym żądaniu — zarówno panelu, jak i witryny.
* **Wygeneruj nowy klucz bezpieczeństwa** — przy „Tak” zapisanie formularza tworzy nowy wspólny sekret główny witryny. Jest przechowywany w `config/security.php`. Tym kluczem witryna podpisuje swoje formularze i wyzwania captcha, aby odróżniać je od podrobionych. Wszystkie otwarte formularze i wydane wyzwania captcha przestają być przyjmowane, dlatego strony z formularzami trzeba odświeżyć.

### Okno „Ochrona przed atakami”

* **Odnotowywać odnośniki w GET w dzienniku ataków?** i **Odnotowywać odnośniki w POST w dzienniku ataków?** — przy „Tak” odnośnik w żądaniu zostawia wiersz w dzienniku ataków. Odnośnikiem jest wartość, która zaczyna się od `http:`, `https:`, `ftp:`, `file:`, `data:` lub `//`. Żądanie przy tym przechodzi.
* **Informować o atakach przez E-Mail?** i **Informować o zabronionych działaniach przez E-Mail?** — wiadomość trafia na E-Mail administratora witryny. Oba przełączniki mają wspólny limit — nie częściej niż jedna wiadomość na godzinę. Następna wiadomość pokazuje liczbę pominiętych jako `(+N)`.
* **Blokować napastników?** (automatyczna blokada) — blokuje adres na dobę po zatrzymanym żądaniu. Wpisy, których czas upłynął, są usuwane, wpisów automatycznych jest nie więcej niż tysiąc, a ręczne nie są wypierane. Żądanie wysłane przez inną stronę jest odrzucane, ale nie blokuje odwiedzającego. Za odwrotnym proxy najpierw wypełnij adresy zaufanych proxy. Wpis pojawia się na liście „Adresy IP” z powodem „Próba włamania”, a przeglądarka otrzymuje plik cookie blokady (sekcja 1).
* **Nazwa pliku cookie dla zablokowanych odwiedzających** — nazwa pliku cookie, którym witryna oznacza przeglądarkę zablokowanego odwiedzającego. Po zmianie nazwy wydane znaczniki przestają działać, a wpisy list pozostają w mocy.

### Okno „Captcha”

* **Captcha (ALTCHA)** — ochrona przed spambotami oparta na proof-of-work, która działa na samej witrynie, bez usług zewnętrznych, CDN i Google. Pole „Dostawca captcha” ma jedną wartość, „ALTCHA”, i nie ma w nim czego wybierać. Ogólny przełącznik „Włącz captcha” przy „Nie” wyłącza ją wszędzie. Przełączniki „Chroń rejestrację”, „Chroń formularze kontaktu i polecenia” i „Chroń komentarze i formularze treści” włączają ją osobno. W tych formularzach captchę przechodzą tylko goście, zalogowanych użytkowników ona nie pyta.
* **Captcha przy logowaniu użytkownika** i **Captcha przy logowaniu administratora** — wartości „Nigdy”, „Po nieudanych próbach” i „Zawsze”. „Po nieudanych próbach” oznacza trzy nieudane logowania z jednego adresu w ciągu 15 minut. Po instalacji w obu polach jest ustawione „Po nieudanych próbach”.
* **Ostrzeżenie o katalogu** — jeśli w oknie „Captcha” jest komunikat „Katalog storage/captcha nie jest zapisywalny. ALTCHA nie może wygenerować sekretu ani weryfikować rozwiązań.”, nadaj folderowi `storage/captcha` prawa zapisu.
* **Wygląd** — jeden dla wszystkich formularzy witryny i dla logowania do panelu. **Ukryta** captcha (domyślnie) nie zajmuje miejsca w formularzu. Gość klika przycisk formularza, obok niego na czas weryfikacji pojawia się wskaźnik „Weryfikacja…”, a formularz wysyła się sam. Zwykle trwa to około sekundy, na słabym urządzeniu dłużej. **Widoczna** pokazuje w formularzu ramkę „Nie jestem robotem” z polem wyboru. Zaznaczanie go nie jest obowiązkowe, weryfikacja uruchamia się także po kliknięciu przycisku formularza. Jeśli weryfikacja się nie powiedzie, formularz wraca z komunikatem i wystarczy wysłać go ponownie.
* **Trudność i czas życia wyzwania** — trudność („Niska”, „Normalna”, „Wysoka”) określa koszt obliczeniowy dla odwiedzającego. Czas życia ogranicza ważność wydanego wyzwania. Formularza otwartego dłużej niż ten czas witryna również nie przyjmuje i gość wysyła go ponownie. Dopóki pól nie zmieniano, ustawione są „Normalna” i 600 sekund. Po 30 nieudanych weryfikacjach z jednego adresu witryna odrzuca jego formularze z captchą, dopóki nie upłynie czas życia wyzwania. Pliki pomocnicze captchy — liczniki prób i oznaczenia już rozwiązanych wyzwań — leżą w folderze `storage/captcha`.

> [!NOTE]
> **ALTCHA i Content-Security-Policy (CSP).** Captcha oblicza proof-of-work w web workerze, który jest ładowany **z Twojej własnej domeny** (`plugins/altcha/altcha-sha.js`), a nie z adresu URL `blob:`. Dlatego działa nawet przy ścisłej CSP w postaci `default-src 'self'` — **bez dodatkowych ustawień serwera**. Tylko jeśli w Twojej CSP **jawnie** ustawiono dyrektywę `worker-src`, dodaj do niej `'self'` (w przeciwnym razie przeglądarka zablokuje workera, a weryfikacja zakończy się błędem „Weryfikacja niepomyślna!”). W Nginx dyrektywy `add_header` nie są dziedziczone. Jeśli CSP jest ustawiona wewnątrz bloku `location`, zmieniaj ją właśnie tam.

### Co działa bez ustawień

* **Odczyt żądania** — żądanie zatrzymują tylko cechy, których nie ma w zwykłych danych. W GET to wyjście z folderu (`../`), znacznik `<script` i opakowania w rodzaju `php://`. Słowa `SELECT` czy `UNION`, cudzysłów, nawiasy i odnośnik niczego nie zatrzymują i tylko zostawiają wiersz w dzienniku ataków, dlatego warto przeglądać dziennik. Właściwa ochrona przed wstrzykiwaniem i podmianą danych działa dalej. To zapytania do bazy z parametrami, filtry danych wejściowych i tokeny formularzy. Zatrzymane żądanie otrzymuje stronę „Próba włamania!” Adres strony dłuższy niż 2048 znaków witryna odrzuca słowami „Zabroniona czynność!” Żądania administratora z pełnym dostępem nie są sprawdzane.
* **Limit logowania** — działa zawsze i nie zależy od captchy. Po 5 nieudanych próbach dla jednego loginu logowanie na ten login z tego adresu zostaje zamknięte. Po 30 nieudanych próbach dla wszystkich loginów zamyka się całe logowanie z tego adresu. Zakaz trwa 15 minut od pierwszej nieudanej próby, formularz odpowiada „Zbyt wiele nieudanych prób. Spróbuj ponownie za 15 minut.”

### Zaufane proxy

Pole jest na karcie „Dostęp”.

* **Adresy zaufanych proxy** — potrzebne tylko wtedy, gdy witryna stoi za odwrotnym proxy lub CDN. Bez nich wszyscy odwiedzający wyglądają jak jeden adres, a wspólny limit logowania i blokada działają na wszystkich naraz. Adresy wpisuje się na karcie z dozwolonymi zakresami administratora. Adres odwiedzającego jest odczytywany z `X-Forwarded-For` tylko wtedy, gdy żądanie przyszło od proxy z listy, dlatego nie da się go podrobić. Po zapisaniu sesja panelu się zakończy, zaloguj się ponownie. Jeśli wypełnione są również dozwolone zakresy administratora, sprawdź, czy Twój prawdziwy adres się w nich mieści, w przeciwnym razie panel się zamknie. Jeśli adres odwiedzającego przekazuje już sam serwer WWW, na przykład moduł `real_ip` w nginx, zostaw pole puste.

---

## 5. Katalog główny witryny i konfiguracja serwera

Przeglądarka ma dostęp tylko do folderu `public/`. Leżą w nim punkty wejścia `index.php`, `admin.php`, `setup.php`, pliki `robots.txt`, `error.html`, mapa strony oraz foldery `templates/` i `plugins/`. Pliki i foldery, których nazwa zaczyna się od kropki (`.htaccess` i inne), nie są wydawane przeglądarce, z wyjątkiem `.well-known/`. Cała reszta leży poza nim: kod (`core/`, `modules/`, `admin/`), ustawienia `config/`, dzienniki i kopie zapasowe bazy `storage/` oraz wszystkie przesłane pliki `uploads/`. Pliki otwartych folderów z przesłanymi plikami — awatary, `all/` i `presentation/` — otwierają się pod adresem `/uploads/...`: wydaje je `index.php`. Pliki typów treści, forum, prywatnych wiadomości, profilu i komentarzy do ankiet są wydawane tylko przez sprawdzany adres tekstu, który je wymienia. Bezpośredni adres zamkniętego folderu odpowiada 410.

Tryb, który wykrył instalator, jest zapisany w `config/global.php` pod kluczem `webroot`:

* `public` — katalog główny witryny wskazuje na `public/`. To zalecany tryb, jest bezpieczny na każdym serwerze.
* `project` — katalogiem głównym jest cały projekt, a plik `.htaccess` na poziomie projektu przekierowuje każde żądanie do `public/`. Działa to tylko na Apache i LiteSpeed z modułem `mod_rewrite`; bez modułu ten sam plik odrzuca wszystkie żądania i witryna w ogóle się nie otwiera. Ten sam plik wyłącza przekierowanie na adres z ukośnikiem (`DirectorySlash Off`), aby folder projektu — na przykład `docs/` — nie zasłaniał adresu witryny `/docs` o tej samej nazwie.

### Apache i LiteSpeed

Potrzebne są `AllowOverride All` i `mod_rewrite`; reguły są już w `public/.htaccess` i w `.htaccess` projektu. Zwykle na hostingu niczego nie trzeba konfigurować.

### Nginx

Nginx nie czyta `.htaccess`, dlatego katalog główny witryny musi wskazywać na `public/`, a adresy `/uploads/` muszą trafiać do `index.php`. Gotowy blok `server` jest dostarczany z systemem — plik `nginx.conf.example` w folderze projektu. Skopiuj go do konfiguracji witryny i popraw `server_name`, `root` i `fastcgi_pass`. Zawiera już katalog główny na `public/`, przekazywanie `/uploads/` i nieistniejących adresów do `index.php`, zakaz PHP i plików HTML motywów. Są tam również zakaz plików z kropką na początku nazwy i kierowanie błędów na firmową stronę. Przekazywanie nieistniejących adresów do `index.php` jest obowiązkowe: dzięki niemu działają czytelne adresy stron. Plik zabrania tego samego co `public/.htaccess`.

### Tani hosting

Wybierz pierwszy wariant, na który pozwala hosting:

1. **Panel hostingu pozwala ustawić katalog główny witryny** (Beget, Timeweb, ISPmanager, Plesk, cPanel dla dodatkowych domen i subdomen). Prześlij projekt, na przykład do `slaed/`, i wskaż jako katalog główny witryny `slaed/public`.
2. **Katalog główny witryny jest ustalony na stałe** (`public_html`, `www`), **serwer Apache lub LiteSpeed.** Prześlij cały projekt do katalogu głównego: `.htaccess` projektu przekieruje żądania do `public/`, a adresy w rodzaju `/config/db.php` czy `/storage/...` odpowiedzą 404.
3. **Katalog główny witryny jest ustalony na stałe, ale folder nad nim jest Twój** (klasyczny schemat cPanel `/home/<uzytkownik>/public_html`). Prześlij projekt do folderu nad katalogiem głównym, a zawartości `public/` użyj jako samego `public_html`. Wtedy `core/`, `config/`, `storage/` i `uploads/` leżą obok `public_html`, a nie w środku. Punkty wejścia znajdują projekt jako folder nad swoim, dlatego nazwa folderu katalogu głównego może być dowolna.

> [!WARNING]
> Jeśli serwer nie czyta `.htaccess` (Nginx, IIS), a katalogiem głównym jest cały projekt, dzienniki, kopie zapasowe bazy i zamknięte foldery przesłanych plików są otwarte dla każdego. Na takim serwerze bezpieczny jest tylko katalog główny na `public/`.

### Autotest

System sam sprawdza, czy z sieci dostępny jest tylko `public/`. W katalogu głównym projektu i w folderach `storage/`, `config/`, `uploads/` i `admin/info/` leży plik kontrolny `check.txt` z losową zawartością. Zadanie `selfcheck` raz na godzinę pobiera każdy z nich pod adresem witryny i porównuje odpowiedź z plikiem. Kod odpowiedzi niczego nie rozstrzyga — witryna może wydać stronę błędu z kodem 200 — rozstrzyga tylko zawartość.

* **Zamknięty** — odpowiedź nie zawiera ciągu kontrolnego.
* **Otwarty** — serwer wydał plik. Ostrzeżenie podaje adres; skieruj katalog główny witryny na `public/` albo sprawdź, czy folderu nie otwiera osobna reguła serwera (`alias`, katalog wirtualny).
* **Nie wiadomo** — witryna nie odpowiedziała. Przyczyną bywa błędny adres w ustawieniach, serwer, który nie może otworzyć sam siebie, albo zapora sieciowa. Tak samo traktowany jest folder, do którego nie udało się zapisać pliku kontrolnego. Niesprawdzony folder nigdy nie jest uznawany za zamknięty.

Strona główna panelu pokazuje ostrzeżenie tylko wtedy, gdy jest problem albo świeżego wyniku nie ma dłużej niż dobę (na przykład zatrzymał się Harmonogram zadań). Tutaj, na pierwszej karcie działu, widać także wynik „wszystko zamknięte” z datą. Na stronie głównej panelu jest to sygnał „Ochrona katalogów” ze słowami „katalog otwarty”, „niejasna odpowiedź”, „brak sprawdzenia” lub „czeka na pierwsze uruchomienie”. Brakujący plik kontrolny zadanie tworzy od nowa. Wyłączony typ treści włącza się tylko wtedy, gdy autotest w tej chwili uznaje folder `uploads/` za zamknięty.

---

## Odpowiedzi formularzy działu

* „Zmiany zostały pomyślnie zapisane.” — formularz został zapisany.
* „Niezgodność tokena bezpieczeństwa!” — strona jest nieaktualna. Odśwież ją i powtórz działanie.
* „Wystąpił błąd podczas zapisu pliku!” — witryna nie mogła zapisać pliku ustawień. Sprawdź prawa zapisu w folderze `config/`. O tym samym z wyprzedzeniem ostrzega komunikat nad formularzem.
* „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” — poprzedni zapis ustawień został przerwany. Otwórz dział „Konfiguracja” i kliknij link „Przywróć konfigurację” w takim samym ostrzeżeniu. Przywróć konfigurację i powtórz działanie.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Odpowiada „Pole «…» przyjmuje liczbę od … do ….”, a wszystkie ustawienia pozostają bez zmian. Puste pole dostaje wartość domyślną: 60 minut i 600 sekund.

| Pole | Od | Do |
| --- | --- | --- |
| Limit bezczynności sesji administratora, w minutach | 1 | 1440 |
| Czas życia wyzwania (sekundy) | 60 | 86400 |
