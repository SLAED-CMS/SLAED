# Moduły

Dział **„Moduły”** to menedżer aplikacji Twojego CMS. Odpowiada za globalne zarządzanie wszystkimi podłączonymi modułami systemowymi i własnymi (działami witryny). Stąd kontrolujesz, które funkcje witryny działają, kto ma do nich dostęp i jak wokół nich składa się wygląd (bloki boczne). Dział jest dostępny tylko dla administratora z pełnym dostępem.

> [!TIP]
> **Automatyczne skanowanie:** SLAED CMS to otwarty system o architekturze modułowej. Jeśli pobierzesz zewnętrzny moduł albo napiszesz własny, wystarczy skopiować cały jego folder do katalogu `modules/` na serwerze. Następnie otwórz ten dział. System sam znajdzie folder, zapisze moduł w rejestrze modułów i poinformuje o tym nad listą. Nowe moduły treści są rejestrowane w stanie **nieaktywnym** — trzeba je włączyć ręcznie (zob. pole „Status”). Jeśli folder modułu zostanie usunięty z serwera, system tak samo automatycznie wyrejestruje moduł.

To, co wykryło sprawdzenie, podają powiadomienia nad listą:

* **„Znaleziono nowe moduły”** — wymienione moduły zostały zapisane w rejestrze. Moduł witryny jest zapisywany jako wyłączony, dział panelu administratora — jako włączony.
* **„Usunięte moduły”** — wymienionych modułów nie ma na serwerze, a ich wpisy zostały usunięte z rejestru razem z ustawieniami.
* **„Znaleziono zduplikowane moduły”** — dział panelu administratora i folder modułu mają tę samą nazwę. Zmień nazwę jednego z nich.
* **„Wystąpił błąd podczas zapisu pliku!”** — nie udało się zapisać rejestru modułów, a znalezione zmiany zostaną pokazane ponownie przy następnym wejściu.
* **„Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.”** — poprzedni zapis ustawień został przerwany, rejestr nie został zapisany. Najpierw przywróć konfigurację w dziale „Konfiguracja”.

---

## 1. Strona główna (Lista modułów)

Na karcie „Strona główna” jest rejestr wszystkich działających modułów.
Lista **„Typ”** na górnym pasku wybiera, co pokazywać. **„Wszystkie”** pokazuje wszystkie moduły. **„Użytkownicy”** zostawia tylko moduły treści witryny, **„Administracja”** — tylko działy panelu administratora. Na liście najpierw są działy panelu administratora, potem moduły witryny, a w każdej części — według nazwy systemowej.

### Kolumny listy

* **Nr** — numer porządkowy wiersza.
* **Nazwa** — zlokalizowany tytuł modułu (ze stałej językowej) z ikoną typu. Ikona „człowiek z kołem zębatym” oznacza dział panelu administratora, ikona „ludzie” — moduł treści witryny. Ikona `(i)` przed nazwą stoi przy module ukrytym w bloku modułów. Jej podpowiedź mówi „Niewidoczny w bloku modułów”.
* **Moduł** — nazwa systemowa modułu (nazwa jego folderu).
* **Dostęp** — kto widzi moduł: „Wszyscy odwiedzający”, „Tylko użytkownicy” albo „Tylko administratorzy”.
* **Grupa** — grupa, dla której moduł jest otwarty, albo „Nie”.
* **Status** — czy moduł jest włączony, czy zdezaktywowany.
* **Opcje** — przycisk z trzema kropkami rozwija działania (zob. niżej).

### Opcje (działania)

W kolumnie **„Opcje”** przycisk z trzema kropkami przy każdym module rozwija działania. Podstawowe działania:

* **Pełna edycja** — przejście do formularza elastycznych ustawień wybranego modułu (zob. sekcję 2 niżej).
* **Aktywuj / Dezaktywuj** — szybki globalny przełącznik statusu modułu bezpośrednio z listy. Ikona w kolumnie „Status” zmienia się od razu, na dole pojawia się powiadomienie z „Cofnij”, a zapis jest wysyłany po 10 sekundach. Samej ikony nie można kliknąć.

Ten sam przełącznik jest w menu „…” każdego działu w menu bocznym panelu administratora i na kafelkach strony głównej. Tam działa od razu i bez pytania: lampka gaśnie, dział blednie, na dole pojawia się powiadomienie z „Cofnij”. Zapis do rejestru modułów jest wysyłany po 10 sekundach (albo przy opuszczeniu strony); do tego czasu „Cofnij” przywraca wszystko do poprzedniego stanu.

Wyłączony dział panelu administratora znika ze strony głównej panelu administratora, z menu bocznego i pływającego menu oraz z szybkiego przejścia Ctrl+K. Pod swoim adresem nadal otwiera się dla administratora z pełnym dostępem, a ponownie włącza się go na tej liście. Działu „Moduły” nie można wyłączyć, dlatego nie ma on przełącznika. Pola „Kto może zobaczyć?” i „Dla użytkowników należących do grupy” nie są potrzebne działowi panelu administratora, to ustawienia modułów witryny.

Ważne jest rozróżnienie dwóch poziomów. Sam **rejestr modułów** (które moduły są zainstalowane i ich ustawienia) system przechowuje we własnym pliku ustawień `config/modules.php`, a nie w bazie danych. Ale wiele modułów treści (na przykład „Aktualności”, „Formularz zamówienia” albo „Forum”) przechowuje swoje materiały we **własnych tabelach** bazy danych. Do zarządzania tymi tabelami innych modułów w menu „Opcje” pojawiają się dodatkowe działania:

* **Instalacja tabel bazy** — tworzy tabele modułu w bazie danych. Działanie jest dostępne tylko wtedy, gdy moduł nie ma jeszcze tabel.
* **Usuwanie tabel bazy** — nieodwracalne usunięcie tabel modułu z bazy danych ze wszystkimi zapisanymi w nich informacjami. Działanie zajmuje miejsce instalacji, gdy tabele już istnieją.
* **Aktualizacja tabel bazy** — dostosowuje tabele do nowej wersji modułu. Działanie jest dostępne w module, który dostarcza taką aktualizację.

Każde z trzech działań najpierw prosi o potwierdzenie. Po wykonaniu nad listą pojawia się raport. Podaje działanie i moduł oraz wyświetla po jednym wierszu na każdy krok: „Tabela: nazwa - OK” albo „Tabela: nazwa - Błąd”. Jedna tabela może występować w kilku wierszach. „Błąd” bez nazwy oznacza, że w folderze modułu nie ma pliku instalacyjnego.

Dopóki tabele takiego modułu nie są zainstalowane, jego dział w panelu administratora się nie otwiera. Na każdej jego stronie, także w pomocy, jest podpowiedź „Tabele tego modułu nie są zainstalowane” z nazwą potrzebnego działania.

---

## 2. Formularz edycji modułu

Przez menu **„Opcje”** → **„Pełna edycja”** otwiera się formularz elastycznych ustawień dowolnego wybranego modułu. Możesz nadpisać następujące parametry:

1. **Język** — stała językowa (na przykład `_NEWS`), która służy jako zlokalizowany tytuł tego modułu na całej witrynie (w menu, w nawigacji).
2. **Ikona** — ikona modułu z zestawu Bootstrap Icons, wyświetlana w systemowych blokach administracyjnych i menu. Ikonę wybiera się przyciskiem **„Wybierz ikonę”** (okno modalne z wyszukiwaniem w całym zestawie). Jest przechowywana jako nazwa klasy (na przykład `newspaper` albo `puzzle`), a nie jako przesyłany plik. Jeśli nazwa nie zostanie rozpoznana, używana jest domyślna ikona `puzzle`.
3. **Status** — globalny przełącznik `Tak / Nie`. Adres wyłączonego modułu odpowiada odwiedzającym błędem 404. Administrator z pełnym dostępem i administrator z uprawnieniem do tego modułu otwierają go także wtedy, gdy jest wyłączony.
4. **Kto może zobaczyć?** — globalne uprawnienia dostępu do modułu:
   * *Wszyscy odwiedzający* — dział jest w pełni otwarty.
   * *Tylko użytkownicy* — dział jest zamknięty dla gości (wymaga zalogowania). Gość widzi w jego miejscu zaproszenie do rejestracji.
   * *Tylko administratorzy* — dział jest całkowicie ukryty na witrynie i służy do celów wewnętrznych. Dział otwierają administrator z pełnym dostępem i administrator z uprawnieniem do tego modułu. Pozostali widzą komunikat „Przepraszamy, ale ta część naszej strony jest tylko dla administratorów.”
5. **Dla użytkowników należących do grupy** — jeśli wyżej wybrano „Tylko użytkownicy”, tutaj można otworzyć moduł tylko dla jednej grupy. Do grupy specjalnej użytkownik musi należeć. Grupę punktową przechodzi ten, kto zebrał co najmniej tyle punktów, ile wymaga grupa. Pozostałym witryna odpowiada „Moduł ten jest dostępny tylko dla grupy użytkowników” i podaje grupę. „Nie” otwiera moduł dla wszystkich użytkowników. Przy innej wartości pola „Kto może zobaczyć?” grupa nie jest zapisywana.
6. **Bloki boczne** i **Bloki środkowe** — dwie osobne listy, które sterują wyświetlaniem bloków na wszystkich stronach tego modułu. Na liście bloków bocznych można wybrać „Lewe i prawe”, „Tylko lewe”, „Tylko prawe” albo „Wyłączone”. Na liście bloków środkowych można wybrać „Górne i dolne”, „Tylko górne”, „Tylko dolne” albo „Wyłączone”. W ten sposób można poszerzyć obszar roboczy. Na przykład w module **Forum** wygodnie jest wyłączyć bloki boczne, żeby nie zwężały jego szerokości. Te dwie listy działają także na stronie modułu w kreatorze strony, ponieważ nie ma ona własnych kolumn.
7. **Pokazywać w bloku modułów?** — przełącznik `Tak / Nie`, który wskazuje systemowemu blokowi `blocks/modules.php`, czy wyświetlać bezpośredni link do tego działu na liście modułów witryny. Odwiedzającym blok nie pokazuje wyłączonego modułu ani modułu „Tylko administratorzy”, niezależnie od wartości. Administratorowi z uprawnieniem do modułu blok pokazuje je pod główną listą, w grupach „Nieaktywne moduły” i „Administracja”. Tam też, w grupie „Niewidoczne moduły”, są moduły z wartością „Nie”.

Przycisk **„Zapisz”** zapisuje formularz i wraca do listy z tym samym filtrem „Typ”. Panel administratora odpowiada:

* „Zmiany zostały pomyślnie zapisane.” — ustawienia zostały zapisane.
* „Wystąpił błąd podczas zapisu pliku!” — nie udało się zapisać rejestru modułów, ustawienia modułu pozostały bez zmian.
* „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” — poprzedni zapis ustawień został przerwany i nic nie zostało zapisane.
* „Niezgodność tokena bezpieczeństwa!” — formularz jest nieaktualny. Odśwież stronę i spróbuj ponownie.
