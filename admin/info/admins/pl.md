# Administracja

W dziale **„Administracja”** zakłada się konta osób, które logują się do panelu administratora. Administrator z pełnym dostępem widzi cały panel administratora, pozostałym dostępne są tylko moduły zaznaczone w ich profilu.

Konta administratorów są przechowywane oddzielnie od użytkowników witryny. Administrator loguje się do panelu administratora swoim nickiem i hasłem, profil użytkownika witryny nie jest mu do tego potrzebny. Dział jest dostępny tylko dla administratora z pełnym dostępem. Ma trzy karty: „Strona główna”, „Dodaj” i „Pomoc”.

Co potrafi dział:

* Tworzenie, edycja i usuwanie kont.
* Dokładne ustawianie uprawnień — od jednego modułu do pełnego dostępu do wszystkiego (pole wyboru „Pełny dostęp”).
* System automatycznego wysyłania danych dostępu (login i hasło) na e-mail nowego członka zespołu.
* Osobisty edytor treści i język powiadomień dla każdego administratora.

---

## 1. Strona główna (lista administratorów)

Na ekranie startowym jest zbiorcza tabela wszystkich administratorów zarejestrowanych w systemie.

* **Kolumny** — „Nick”, „Tytuł”, „E-Mail”, „Język”, „Dostęp” i „Opcje”. Adres w kolumnie „E-Mail” otwiera wiadomość w programie pocztowym. W kolumnie „Język” jest „Wszystkie”, jeśli administrator nie ma ustawionego języka.
* **Dostęp** — w nagłówku i w wierszach jest ikona tarczy, a słowo pokazuje podpowiedź. Fioletowa tarcza z podpowiedzią „Pełny dostęp” — administrator z pełnym dostępem. Zielona z podpowiedzią „Administrator” — jest co najmniej jedno uprawnienie. Szara z podpowiedzią „Nie” — uprawnień nie ma.
* **Szczegóły** — ikona `(i)` obok nicku po najechaniu pokazuje datę rejestracji i ostatniej wizyty.
* **Opcje** — przycisk z trzema kropkami (podpowiedź „Edytor”) rozwija dwa działania. „Pełna edycja” otwiera formularz profilu, „Usuwanie obiektu” usuwa profil bezpowrotnie.
* **Usuwanie** — panel administratora pyta „Usuń "nick"?” i po potwierdzeniu odpowiada „Obiekt został pomyślnie usunięty.” Własnego konta nie można usunąć, panel administratora odpowiada „Nie można usunąć bieżącego konta administratora.” Ostatniego administratora z pełnym dostępem też nie można usunąć, odpowiedź — „Nie można usunąć ani zdegradować ostatniego administratora z pełnym dostępem”.

---

## 2. Dodawanie i edycja

Formularz dodawania i zmiany profilu jest podzielony na bloki logiczne i zawiera zarówno pola wymagane, jak i pomocnicze.

### Podstawowe dane profilu

| Pole | Opis |
|---|---|
| **Nick** | Unikalna nazwa (login) do logowania do panelu administratora, do 25 znaków. Znaki `"`, `'`, `.`, `:`, `;`, `/` i `*` są w niej niedozwolone. Przy dodawaniu pole podpowiada nicki użytkowników witryny po wpisaniu kilku znaków. |
| **Tytuł** | Rola, specjalność albo stanowisko (na przykład: Redaktor naczelny, Moderator komentarzy, Specjalista SEO). Do 50 znaków. |
| **E-Mail** | Indywidualny adres e-mail, pole wymagane. Dwóch administratorów z jednym adresem nie da się zapisać. Na ten adres przychodzą powiadomienia i wiadomość z danymi dostępu. Panel administratora nie ma odzyskiwania hasła przez e-mail, nowe hasło ustawia w tym formularzu administrator z pełnym dostępem. |
| **Link** | Osobista strona, blog albo zasób roboczy administratora. |
| **Hasło** i **Powtórz hasło** | Ustawiane przy tworzeniu. Oba pola muszą być zgodne i nie krótsze, niż podaje ustawienie „Minimalna długość hasła” działu „Użytkownicy”. *Przy edycji profilu pole można zostawić puste, jeśli hasła nie trzeba zmieniać — stare hasło zostanie wtedy zachowane.* |

### Ustawienia techniczne i systemowe

| Pole | Opis |
|---|---|
| **Otrzymywać e-maile i powiadomienia?** | Przy „Tak” administrator dostaje wiadomości o nowych materiałach i komentarzach. Administratorowi z pełnym dostępem przychodzą one ze wszystkich modułów, pozostałym — tylko z modułów z ich uprawnień. Takich administratorów moduł kontaktowy proponuje odwiedzającemu jako odbiorców wiadomości, jeśli jest to włączone w jego ustawieniach. |
| **Edytor** | Osobisty edytor treści tego administratora (Plain Plus / Markdown / wizualny HTML), który otwiera się u niego przy publikowaniu aktualności, artykułów i innych treści. W głównej konfiguracji (dział „Konfiguracja”) nie ma wyboru edytora dla administratora, ustawia się tam tylko edytor użytkowników. Jeśli edytor nie jest wybrany, jest ustawiany automatycznie (domyślnie `plain`). Sam administrator zmienia go też w locie — w oknie „Opcje” panelu administratora, wiersz „Edytor”. |
| **Język** | Pole jest tylko wtedy, gdy na witrynie włączona jest wielojęzyczność. Ustawia wersję językową witryny, według której administrator dostaje powiadomienia i w której formularzu kontaktowym jest pokazywany. Języka panelu administratora nie ustawia się tutaj. Każdy administrator wybiera go sam w oknie „Opcje” panelu administratora, wiersz „Język”. |
| **Pełny dostęp** i **Uprawnienia** | Uprawnienia administratora, opisane w sekcji 3. |

### Edytor treści: który wybrać

Każdy administrator wybiera edytor indywidualnie w polu **„Edytor”**. Dostępnych jest pięć edytorów treści. Na liście pola mają pełne nazwy: „Plain Plus”, „TOAST UI Markdown 3”, „CodeMirror 6”, „TinyMCE 8 Community” i „CKEditor 5”.

| Edytor | Co to jest | Dla kogo |
|---|---|---|
| **Plain Plus** | Proste pole tekstowe bez dodatków; formatowanie — przez Markdown i znaczniki specjalne. | Dla tych, którzy piszą szybko albo wstawiają formatowanie ręcznie. |
| **TOAST UI** | Edytor Markdown z dwoma trybami — **Markdown** (źródło) i **HTML WYSIWYG** (wizualny); oba tryby zapisują Markdown. | Uniwersalny wybór: i wizualnie, i w źródle. |
| **CodeMirror** | Edytor tekstu źródłowego z podświetlaniem Markdown, wyszukiwaniem i zwijaniem; przechowuje Markdown, tak jak TOAST UI. | Dla tych, którzy piszą Markdown ręcznie i chcą widzieć formatowanie. |
| **TinyMCE** | Wizualny edytor WYSIWYG, przechowuje gotowy HTML. | Dla tych, którzy są przyzwyczajeni do edycji „jak w Wordzie”. |
| **CKEditor** | Wizualny edytor WYSIWYG, przechowuje gotowy HTML. | Alternatywa dla TinyMCE. |

> [!NOTE]
> Plain Plus, TOAST UI i CodeMirror zapisują tekst tak, jak został wpisany. Formatowanie Markdown i znaczniki specjalne witryna zamienia na wygląd, gdy pokazuje stronę. Znaki `<` i `>` w takim tekście są wyświetlane jako zwykłe znaki, a nie jako HTML. TinyMCE i CKEditor zapisują gotowy HTML. Pełny opis formatów przechowywania i przetwarzania — w pomocy działu „Konfiguracja”, blok „Edytory treści”.

**Surowy HTML w Plain Plus, TOAST UI i CodeMirror.** Dowolny HTML w tych trybach wstawia się parzystym znacznikiem specjalnym **usehtml**. Znacznik otwierający `[usehtml]` stawia się przed fragmentem, taki sam zamykający (z ukośnikiem przed słowem) — po nim. W TOAST UI ten znacznik wstawia przycisk „HTML” na pasku narzędzi. Obok niego przycisk „PHP” wstawia parzysty znacznik **usephp** — wykonanie kodu PHP przy wyświetlaniu. Oba znaczniki są dostępne tylko dla administratora z pełnym dostępem. U pozostałych są wycinane przy zapisie, a przyciski na pasku się nie pojawiają.

**Formatowanie dostępne w treści.** Zestaw jest jednakowy dla wszystkich edytorów, bo przetwarza go jeden parser przy wyświetlaniu: Markdown (CommonMark z rozszerzeniami GFM) i znaczniki specjalne SLAED. Emoji to zwykłe znaki tekstu.

* **Wszystkim, także odwiedzającym** — Markdown, `[hide]`, `[tabs=N]` z `[tab=…]` i `[attach=…]`
* **Administratorowi z pełnym dostępem** — jeszcze `[usehtml]`, `[usephp]` i `[block=ID]`

Znacznik `[block=ID]` wyświetla na witrynie włączony blok o tym numerze z działu „Bloki i banery”. U pozostałych autorów `[usehtml]`, `[usephp]` i `[block=ID]` są wycinane przy zapisie.

Ankietę przypisuje się do materiału polem „Ankiety” w formularzu dodawania, a wyświetla się ona jako blok nad tekstem. W dowolnym miejscu tekstu ankietę umieszcza administrator z pełnym dostępem. W tym celu wstawia znacznikiem `[block=ID]` blok głosowania.

Aby pokazać znacznik jako przykład, a nie go wykonać, ujmij go w odwrotne apostrofy — kod jest przetwarzany przed znacznikami specjalnymi.

Pełna tabela ze wszystkimi formami zapisu, parametrami i ograniczeniami — w pomocy działu „Konfiguracja”, blok „Formatowanie treści”.

**Automatyczny wybór i zmiana.** Jeśli edytor nie jest wybrany, stosowany jest `plain`. Edytor można zmienić w każdej chwili — tutaj, w profilu, albo w oknie „Opcje” panelu administratora, wiersz „Edytor”. Zmiana dotyczy tylko nowych zapisów, już zapisana treść nie jest przekształcana.

### Powiadomienie na e-mail

Nowemu administratorowi panel administratora może sam wysłać wiadomość z nickiem i hasłem.

* **Tekst wiadomości** — gotowy tekst powitania z symbolami zastępczymi `[login]` i `[pass]`. Przy wysyłaniu na ich miejsce trafiają nick i hasło z formularza. Tekst edytuje się bezpośrednio w formularzu, w prostym polu tekstowym, a formatowanie wiadomości to Markdown.
* **Kiedy używać** — przy dodawaniu nowego redaktora albo moderatora. Utwórz profil, wpisz hasło i zaznacz pole wyboru, a panel administratora wyśle wiadomość z danymi do logowania.
* **Jak włączyć** — pole wyboru „Wysłać powiadomienie na E-Mail użytkownika?” otwiera pole „Tekst wiadomości”. Po zapisaniu panel administratora odpowiada „Wiadomość na adres E-Mail użytkownika została wysłana!”
* **Adres logowania** — w gotowym tekście są tylko nick i hasło. Adres logowania do panelu administratora dopisz do tekstu sam.

> [!WARNING]
> Jeśli opcja „Wysłać powiadomienie na E-Mail użytkownika?” jest wybrana przy **edycji** istniejącego już profilu, wiadomość wychodzi tylko razem z nowym hasłem. Stare hasło jest przechowywane w bazie jako nieodwracalny skrót i nie można go wstawić w `[pass]`. Bez nowego hasła zapis przechodzi bez wiadomości.

### Zapis i odmowy

Przycisk „Zapisz” zapisuje profil, a panel administratora odpowiada „Zmiany zostały pomyślnie zapisane.” Przy odmowie formularz otwiera się ponownie z listą przyczyn. Przy dodawaniu wpisane dane zostają w polach, przy edycji pola wracają do zapisanych wartości.

| Komunikat | Przyczyna |
|---|---|
| „Wypełnij wszystkie wymagane pola!” | Nie wypełniono nicku. |
| „Login zawiera niedozwolone znaki!” | Nick zawiera niedozwolony znak. Przy pustym nicku ten komunikat jest razem z poprzednim. |
| „Użytkownik już istnieje!” | Nick jest zajęty przez innego administratora. |
| „Taki E-Mail jest już zarejestrowany!” | Adres jest zajęty przez innego administratora. |
| „Błąd, źle podany E-Mail!” | Adres nie ma postaci `email@domain.com`. |
| „Nie podałeś lub nie powtórzyłeś hasła!” | Wypełniono tylko jedno z dwóch pól hasła, a przy dodawaniu — żadnego. |
| „Wprowadzone hasła nie są identyczne!” | Hasło i jego powtórzenie się różnią. |
| „Minimalna dozwolona liczba znaków w haśle” | Hasło jest krótsze niż liczba podana w komunikacie. |
| „Nie można odebrać pełnego dostępu bieżącemu kontu administratora” | Pole wyboru „Pełny dostęp” zostało odznaczone we własnym profilu. |
| „Nie można usunąć ani zdegradować ostatniego administratora z pełnym dostępem” | Pole wyboru „Pełny dostęp” odznaczono u jedynego administratora z pełnym dostępem. |
| „Niezgodność tokena bezpieczeństwa!” | Strona jest nieaktualna. Odśwież ją i spróbuj ponownie. |
| „Błąd” | Baza danych nie przyjęła zapisu. Zapisz ponownie. |
| „Nic nie znaleziono” | Profil jest już usunięty, na przykład przez innego administratora. |

---

## 3. Uprawnienia dostępu (Permissions)

Na liście „Uprawnienia” formularza są wszystkie moduły witryny, które mają własny dział w panelu administratora. Nowy moduł (na przykład Sklep) pojawia się na liście sam, usunięty znika. Podpowiedź przy nazwie pokazuje nazwę systemową modułu.

Aby dać dostęp, po prostu zaznacz polami wyboru (checkboxami) te moduły, z którymi ma pracować pracownik. Na stronie głównej panelu administratora i w menu widzi on tylko swoje działy.

Uprawnienia działu „Treści” są na końcu listy. Pole wyboru „Typy Node i ich ustawienia” otwiera cały dział z typami, pole wyboru typu — materiały tylko tego typu. Działy systemowe panelu administratora (grupy, administratorzy, bezpieczeństwo, dzienniki i inne działy bez modułu) są dostępne tylko dla administratora z pełnym dostępem. Pozostałym administratorom odpowiadają stroną „Błąd 404”, a ich żądania do nich niczego nie zapisują.

> [!TIP]
> **Czasowe odsunięcie.** Administratorowi można na jakiś czas odebrać wszystkie działy bez usuwania profilu, na przykład na czas urlopu albo wyjaśniania sprawy. W tym celu otwórz edycję i odznacz wszystkie pola wyboru dozwolonych modułów oraz „Pełny dostęp”. Zalogować się do panelu administratora będzie mógł, ale nie zobaczy w nim żadnego działu. Aby zamknąć także samo logowanie, ustaw mu nowe hasło albo usuń profil.

### Opcja „Pełny dostęp”

Gdy to pole wyboru jest zaznaczone, wybiórcze pola wyboru modułów nie działają. Administrator dostaje dostęp do wszystkich działów panelu administratora, także systemowych, na przykład „Konfiguracja” i „Baza danych”.

---

## 4. Logowanie i sesja

Administrator otwiera adres panelu administratora, wpisuje „Nick” i „Hasło” i klika „Zaloguj się”.

* **Błędne dane** — formularz odpowiada „Błędny login! Spróbuj jeszcze raz...”
* **Limit prób** — po 5 nieudanych próbach pod jednym nickiem logowanie pod nim z tego adresu zostaje zamknięte. Po 30 nieudanych próbach pod dowolnymi nickami zamykane jest całe logowanie z tego adresu. Formularz odpowiada „Zbyt wiele nieudanych prób. Spróbuj ponownie za 15 minut.” Okres liczy się od pierwszej nieudanej próby. Udane logowanie zeruje licznik swojego nicku.
* **Captcha** — pojawia się w formularzu logowania zgodnie z ustawieniem „Captcha przy logowaniu administratora” działu „Bezpieczeństwo”. Jeśli sprawdzenie się nie powiedzie, formularz odpowiada „Sprawdzenie prawdziwego użytkownika nie powiodło się.” i prosi o ponowne wysłanie formularza.
* **Jeden adres** — sesja jest przypisana do adresu, z którego nastąpiło logowanie. Logowanie na to samo konto z innego adresu kończy już otwartą sesję.
* **Zmiana nicku lub hasła** — po niej administrator loguje się ponownie. Dotyczy to także Twojej sesji, jeśli zmieniasz własny profil.
* **Bezczynność** — sesję bez działań panel administratora kończy zgodnie z ustawieniem „Limit bezczynności sesji administratora, w minutach” działu „Bezpieczeństwo”.
* **Pierwszy administrator** — dopóki w systemie nie ma żadnego administratora, adres panelu administratora pokazuje formularz „Instalacja systemu administracji”. Tworzy on administratora z pełnym dostępem. Przełącznik „Utworzyć użytkownika?” przy „Tak” tworzy na witrynie użytkownika z tym samym nickiem i hasłem. Jeśli użytkownik z takim nickiem już jest na witrynie, jego konto jest usuwane i tworzone na nowo: awatar i pozostałe dane poprzedniego profilu nie są zachowywane. Aby zostawić istniejącego użytkownika bez zmian, wybierz „Nie”.

---

## 5. Bezpieczeństwo kont

> [!IMPORTANT]
> **Oddzielne konta.** Administratorzy i użytkownicy witryny są przechowywani oddzielnie. Formularz tego działu nie tworzy użytkownika witryny, a rejestracja na witrynie nie daje uprawnień w panelu administratora.

> [!CAUTION]
> **Podstawowa ochrona.** W module **„Bezpieczeństwo”** można ustawić „Dodatkowy login administratora” i „Dodatkowe hasło administratora”. Wtedy panel administratora pyta o nie przez autoryzację HTTP przed własnym formularzem logowania. Przekaż je każdemu nowemu administratorowi, inaczej nie dotrze on do formularza logowania.

> [!CAUTION]
> **Zmiana URL.** Jeśli plik logowania do panelu administratora został przemianowany w dziale „Bezpieczeństwo” (na przykład `admin.php` stał się `my_office.php`), poprzedniego adresu panel administratora nie otwiera. Wiadomość z danymi dostępu nie zawiera adresu logowania. Koniecznie przekaż nowy adres każdemu administratorowi osobiście.
