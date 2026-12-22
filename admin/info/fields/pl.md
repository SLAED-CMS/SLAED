# Dodatkowe pola

Dział **„Dodatkowe pola”** dodaje do formularzy witryny własne pola bez zmian w kodzie i szablonach. Jest dostępny tylko dla administratora z pełnym dostępem.

---

## 1. Karty

Każda karta ma własny zestaw pól, nie więcej niż 256 na kartę:

* **Profil** — pola profilu użytkownika.
* **Forum** — pola tematów forum.
* **Po jednej karcie na każdy typ treści** — pola materiałów tego typu, na przykład „Aktualności” albo „Pliki”.

Przycisk „Zapisz” zapisuje wszystkie karty naraz i pozostawia otwartą tę samą kartę. Po powodzeniu panel administratora odpowiada „Zmiany zostały pomyślnie zapisane.” Jeśli choć jedna definicja jest błędna, nic nie zostaje zapisane. Formularz zachowuje wpisane wartości poza polami wyboru „Usuń”: trzeba je zaznaczyć ponownie. Na górze pojawia się pierwszy błąd ze wskazaniem karty i pola. Jak go odczytać, opisuje sekcja „Komunikat o błędzie” poniżej.

> [!NOTE]
> Definicje profilu i forum są przechowywane w `config/fields.php`, definicje typu treści — w ustawieniach samego typu. Jeśli w tym czasie typ zmieniono w innym oknie, jego zapis zostanie odrzucony z komunikatem o tym. Pola profilu, forum i typów zapisanych przed nim są w tym momencie już zapisane. Odśwież stronę i powtórz zmianę odrzuconego typu.

> [!WARNING]
> Dopóki aktualizacja danych 8.0 nie zostanie wykonana, dział jest zamknięty dla zapisu i zamiast formularza pokazuje ostrzeżenie.

---

## 2. Ustawienia pola

Każde pole to zwinięty blok na całą szerokość. W jego nagłówku widać tytuł pola, typ, klucz i pozycję, a po prawej — oznaczenia „Obowiązkowo wypełnić”, „Zezwól na kilka wartości” i „Aktywne”. Kliknięcie nagłówka lub ikony „+” po jego prawej stronie rozwija wiersze bloku z etykietą po lewej i wartością po prawej, a przeglądarka zapamiętuje wybór. Ostatni blok z oznaczeniem „Dodaj” jest pusty i służy do dodania nowego pola. Niczego nie tworzy, dopóki klucz i tytuł są w nim puste. Jeden zapis dodaje na karcie jedno pole. Po zapisie z błędem bloki są pokazane rozwinięte. Pola bloku:

| Pole | Co określa |
|---|---|
| **Klucz** | Nazwa, pod którą są przechowywane wartości: mała litera łacińska, potem małe litery łacińskie, cyfry lub podkreślenie, nie dłuższa niż 32 znaki. W zapisanym polu się nie zmienia. |
| **Tytuł** | Etykieta pola w formularzu, wymagana, do 255 znaków, bez znaczników HTML i znaków `<` i `>`. Wartość zaczynająca się od podkreślenia jest odczytywana jako stała językowa. Stała musi być we wspólnym słowniku witryny `lang/`. Stałej panelu administratora formularz nie przyjmie. |
| **Opis** | Podpowiedź pod polem, do 1000 znaków. Zasady są te same co dla tytułu, ale opis można zostawić pusty. |
| **Typ** | Rodzaj pola, zob. tabelę poniżej. W zapisanym polu się nie zmienia. |
| **Wartość domyślna** | Wartość, którą formularz wstawia do nowego wpisu, dopóki pole nie jest wypełnione. Zapisane już wpisy się nie zmieniają. Musi przechodzić te same kontrole co dane wpisane przez użytkownika. Dla przełącznika to `0` lub `1`, dla listy — klucz włączonej opcji, dla kilku wartości — klucze włączonych opcji rozdzielone przecinkami. |
| **Dolna granica** i **Górna granica** | Znaczenie zależy od typu, zob. tabelę poniżej. Obie granice należą do dozwolonego zakresu. Dolna granica nie może być większa od górnej. Puste pole oznacza brak granicy. |
| **Cyfry po przecinku** | Tylko dla liczby dziesiętnej, wymagane, od 1 do 18. W innych typach zostaw to pole puste. |
| **Opcje** | Tylko dla listy. Opcja ma klucz, tytuł, pozycję i pole wyboru „Aktywne”. Lista potrzebuje co najmniej jednej opcji, łącznie do 256 opcji. W nowej opcji wypełnij wszystkie trzy pola. Klucz zapisuje się według zasad klucza pola, pozycja to liczba całkowita. Formularz za każdym razem pokazuje trzy puste wiersze na nowe opcje. Klucz zapisanej opcji się nie zmienia. Takiej opcji nie można usunąć, można ją tylko wyłączyć. Zanim wyłączysz opcję, usuń jej klucz z „Wartości domyślnej”, inaczej formularz odpowie błędem `.default`. W innych typach zostaw wiersze opcji puste. |
| **Obowiązkowo wypełnić** | Formularz nie przyjmie pustej wartości. Wyłączone pole nie może być obowiązkowe. |
| **Zezwól na kilka wartości** | Tylko dla listy. |
| **Aktywować?** | Wyłączone pole jest ukryte, ale jego wartości są zachowywane. W nowym polu jest zaznaczone. |
| **Pozycja** | Kolejność pól w formularzu, liczba całkowita. Pola o tej samej pozycji idą w kolejności alfabetycznej kluczy. Nowemu polu formularz sam proponuje następną dziesiątkę: 10, 20, 30. Dzięki temu między polami zostaje miejsce na wstawianie. |
| **Usuń** | Tylko w zapisanym polu. Pole znika z formularza. Jego wartość jest usuwana z profilu, tematu forum lub materiału, gdy ten wpis zostanie zapisany następnym razem. |

### Typy i granice

| Typ | Co oznaczają granice |
|---|---|
| **Jeden wiersz** | Liczba znaków, nie więcej niż 4096 |
| **Pole tekstowe** | Liczba znaków, nie więcej niż 262144 |
| **Lista rozwijana** | Liczba wybranych opcji, nie więcej niż 64, i tylko przy kilku wartościach |
| **Przełącznik: tak lub nie** | Brak granic |
| **Liczba całkowita** | Sama wartość |
| **Liczba dziesiętna** | Sama wartość |
| **Data: rok-miesiąc-dzień** | Sama data |
| **Data: rok-miesiąc-dzień godzina:minuty** | Sama data i godzina |
| **E-Mail** | Liczba znaków, nie więcej niż 254 |
| **Link** | Liczba znaków, nie więcej niż 2048 |

Pole typu „Link” przyjmuje pełny adres z `http://` lub `https://` albo ścieżkę od katalogu głównego witryny, która zaczyna się od `/`, na przykład `/files/moduli`. W adresie nie może być spacji.

Granica liczby znaków to liczba całkowita. Dolna granica od 0, górna od 1. W granicy liczby dziesiętnej część ułamkową oddziela kropka, a cyfr po niej może być nie więcej, niż podano w polu „Cyfry po przecinku”. Granicę daty zapisuje się jako `2026-01-31`, daty z godziną — jako `2026-01-31 18:30:00`. Dla przełącznika i listy z jedną wartością zostaw obie granice puste.

---

## 3. Komunikat o błędzie

Odmowa ma postać „Definicje zostały odrzucone, pierwszy błąd: account: field1.options.max”. Przed pierwszym dwukropkiem podana jest karta. Dla karty „Profil” to `account`, dla karty „Forum” — `forum`, dla karty typu treści — `node.` z nazwą typu. Po pierwszym dwukropku podany jest klucz pola i to, co jest w nim błędne:

| Końcówka | Co sprawdzić |
|---|---|
| tylko klucz pola | Klucz jest zapisany niezgodnie z zasadami albo powtarza się na karcie. |
| po karcie nie ma nic | W nowym polu tytuł jest wypełniony, ale klucz jest pusty. |
| `.title` | Tytuł pola lub opcji. |
| `.intro` | Opis. |
| `.sort` | Pozycja pola lub opcji. Wymagana jest liczba całkowita. |
| `.default` | Wartość domyślna nie przechodzi kontroli pola. |
| `.req` | Zaznaczono „Obowiązkowo wypełnić” w wyłączonym polu. |
| `.multi` | Zaznaczono „Zezwól na kilka wartości” w polu, które nie jest listą. |
| `.options.min`, `.options.max` | Dolna lub górna granica. |
| `.options.scale` | Cyfry po przecinku. |
| `.options.items` | Opcje. Lista ich nie ma, jest ich więcej niż 256 albo są wypełnione w innym typie. Jeśli dalej stoi klucz opcji, błąd jest w tej opcji. |
| `fields` | Na karcie jest więcej niż 256 pól. |
| `form` | Formularz nie dotarł do serwera w całości. Odśwież stronę i spróbuj ponownie. |

Inne odpowiedzi przy zapisie:

* „Typ Node … został w międzyczasie zmieniony przez inny zapis, nic nie zapisano. Odśwież stronę i powtórz zmianę.” — typ treści zmieniono w innym oknie.
* „Typ Node … odrzucił zmianę, nic nie zapisano.” — typ treści nie przyjął swoich pól.
* „Wystąpił błąd podczas zapisu pliku!” — nie udało się zapisać ustawień na serwerze.
* „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” — poprzedni zapis ustawień został przerwany.
* „Niezgodność tokena bezpieczeństwa!” — formularz jest nieaktualny. Odśwież stronę i spróbuj ponownie.
