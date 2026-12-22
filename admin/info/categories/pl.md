# Kategorie

Moduł **Kategorie** to uniwersalne narzędzie do tworzenia gałęzi tematycznych (działów) o nieograniczonej głębokości zagnieżdżenia. System kategorii służy do porządkowania informacji w Forum i w tych typach treści, w których włączono opcję „Kategorie”. Dział jest dostępny tylko dla administratora z pełnym dostępem.

---

## 1. Wybór modułu

W prawej górnej części interfejsu jest lista rozwijana **„Moduł”**. Domyślnie wybrana jest pozycja **„Wszystkie moduły”** — lista pokazuje kategorie wszystkich modułów pogrupowane według modułów. Kategorie materiałów są nazwane modułem i typem — „Treści - Aktualności”, pozostałe — nazwą modułu. Wybór konkretnego modułu ogranicza listę do jednej grupy. Przed dodawaniem, edycją lub sortowaniem kategorii upewnij się, że pracujesz z właściwym modułem.

Na kartach „Dodaj”, „Podkategoria” i „Edytuj” tej listy nie ma pozycji „Wszystkie moduły”. Wybór modułu wraca tam na kartę „Strona główna” z listą jego kategorii. Jeśli na karcie „Strona główna” wybrano „Wszystkie moduły”, te trzy karty otwierają się dla forum.

---

## 2. Strona główna

Wyświetla listę kategorii pogrupowaną według modułów. Nagłówek każdej grupy jest klikalny: kliknięcie zwija lub rozwija kategorie modułu (ikony strzałek po prawej pokazują stan; wybór jest zapamiętywany w przeglądarce). W grupie kategorie są pokazane jako drzewo: podkategorie są wyświetlane z wcięciem i gałęzią `└` pod swoim rodzicem.

**Kolumny tabeli:**
* **Nr** — ID kategorii w bazie danych.
* **Kategoria** — nazwa. Ikona `i` obok pokazuje wyskakującą pomoc: opis, liczbę podkategorii i język.
* **Materiały** — licznik materiałów w kategorii.
* **Pozycja** — kolejność wyświetlania w grupie: uchwyt do przeciągania i numer.
* **Ikona** — ikona kategorii (albo `Nie`).
* **Status** — ikona stanu, w nagłówku kolumny — ikona zamiast słowa: zielony znacznik wyboru — kategoria jest aktywna, szary przekreślony okrąg — wyłączona; słowo pokazuje podpowiedź. Status przełącza się przez wachlarz „Opcje”.
* **Opcje** — przycisk z trzema kropkami i podpowiedzią „Edytor”. Rozwija wachlarz działań nad wierszem:
  * **Pełna edycja** — formularz kategorii (karta „Edytuj”).
  * **Dezaktywuj** albo **Aktywuj** — wyłączyć albo włączyć kategorię.
  * **Usuwanie obiektu** — usunąć kategorię. Przycisk jest tylko przy kategorii bez materiałów i bez podkategorii. Nie ma go też przy kategoriach typu treści, jeśli nie udało się odczytać licznika materiałów tego typu.

Zmiana statusu i usunięcie są widoczne w tabeli od razu, a na serwer trafiają po 10 sekundach. Do tego czasu działanie cofa przycisk „Cofnij” w powiadomieniu. Jeśli serwer odmówił, wiersz wraca do poprzedniego wyglądu, a powiadomienie o tym informuje.

Dopóki nie ma kategorii, zamiast tabeli jest napis „Brak informacji” i przycisk „Dodaj”.

**Zmiana kolejności** — przytrzymaj uchwyt w kolumnie „Pozycja” i przeciągnij kategorię w nowe miejsce. Przeciąganie działa tylko wśród kategorii o tym samym rodzicu w obrębie ich modułu; podkategorie przenoszą się razem z rodzicem automatycznie. Niedozwolony cel jest podświetlany na czerwono. Nowa kolejność jest zapisywana od razu, bez przeładowania strony, a zapisany wiersz rozbłyskuje na zielono.

Przycisk **„Sortowanie”** w podpowiedzi nad tabelą ponownie numeruje pozycje kategorii według ich bieżącej kolejności. Działa dla wybranego modułu, a przy „Wszystkie moduły” — dla każdego modułu. Kliknij go, jeśli numery w kolumnie „Pozycja” się pomieszały.

> [!CAUTION]
> Tablica informacyjna na stronie ostrzega: **Nie można usunąć kategorii, dopóki zawiera materiały modułu lub ma podkategorie.** Aby usunąć kategorię główną, najpierw ją opróżnij albo przenieś materiały do innej gałęzi.

> [!NOTE]
> Podkategorię przenosi się pod innego rodzica nie przeciąganiem, lecz przez pole „Kategoria” w pełnej edycji (zob. kartę „Edytuj”).

---

## 3. Dodaj

Formularz tworzenia nowej kategorii głównej. Ustawienia są podzielone na trzy wewnętrzne podkarty:

**Podkarta „Kategoria”**
* **Aktywować?** — natychmiastowa publikacja (Tak/Nie). W nowym formularzu wybrane jest „Nie”, dlatego kategoria jest tworzona jako wyłączona, dopóki nie wybierzesz „Tak”.
* **Tytuł** — nazwa rubryki, wymagana, do 100 znaków. Można wpisać stałą językową, na przykład `_FORUM`.
* **Adres** — ostatnie słowo adresu kategorii: litery łacińskie, cyfry i łącznik, na przykład `moduli`. Pełny adres powstaje sam: `/files/moduli` albo `/forum/obshchie-voprosy`. W nowej kategorii puste pole daje adres z tytułu. Przy edycji puste pole pozostawia bieżący adres. Jeśli adres jest zajęty, dodawany jest do niego numer, na przykład `-2` albo `-3`. Nowy adres zastępuje poprzedni. Poprzedni na stałe przekierowuje odwiedzających i wyszukiwarki na nowy (odpowiedź 301). Adres usuniętej kategorii odpowiada „strona usunięta” (odpowiedź 410), a nowa kategoria go nie otrzyma. Przy edycji podpowiedź pod polem pokazuje pełną ścieżkę.
* **Opis** — blok tekstu z opisem gałęzi (wyświetlany w nagłówku działu na witrynie).
* **Ikona** — nazwa ikony. Wpisz ją w pole albo wybierz przyciskiem „Wybierz ikonę”. Nazwa składa się z liter łacińskich, cyfr i łącznika. Inna nazwa nie jest zapisywana, a kategoria pozostaje bez ikony.
* **Moduł** — przypisanie tworzonego elementu do konkretnego modułu systemu.
* **Język** — lokalizacja językowa rubryki. Pole jest tylko na witrynie wielojęzycznej. Pozycja „Wszystkie” nie przypisuje kategorii do jednego języka.

**Podkarta „Dostęp”**
Każde uprawnienie ustawia się listą pól wyboru: „Wszystkie”, „Użytkownicy”, grupy witryny i „Administrator”. Kilka zaznaczeń działa tylko dla grup. Jeśli razem z grupami zaznaczono inną pozycję, zapisywana jest tylko ona. Jeśli nic nie zaznaczono, oglądać i czytać mogą wszyscy. Wartości domyślne uprawnień forum są podane niżej.
* **Mogą oglądać** — widzieć tytuł kategorii na wspólnych listach (na przykład na stronie głównej forum).
* **Mogą czytać** — wchodzić do kategorii i przeglądać teksty (wiadomości, aktualności).

**Podkarta „Forum”**
> [!IMPORTANT]
> Ustawienia na tej karcie są przeznaczone **TYLKO dla modułu „Forum”**. Przy tworzeniu kategorii dla innych modułów system ignoruje te pola.
> Tutaj grupy otrzymują uprawnienia do:
> * Tworzenia nowych tematów (`Mogą tworzyć`).
> * Publikowania odpowiedzi (`Mogą odpowiadać`).
> * Zmieniania własnych wiadomości (`Mogą zmieniać`) — pełnym formularzem i szybką edycją na stronie tematu, dopóki temat jest otwarty; uprawnienie jest sprawdzane według kategorii, w której wiadomość jest przechowywana.
> * Usuwania własnych wiadomości (`Mogą usuwać`).
> * Moderowania w tej kategorii (`Mogą moderować`).
>
> Jeśli nic nie zaznaczono, tworzyć tematy i odpowiadać mogą wszyscy, a zmieniać, usuwać i moderować — tylko administrator. Na listach „Mogą zmieniać” i „Mogą usuwać” nie ma pozycji „Wszystkie”. Na liście „Mogą moderować” są tylko grupy specjalne i „Administrator”.

---

## 4. Podkategoria

Interfejs tej karty powtarza proces dodawania kategorii głównej z jednym kluczowym dodatkiem:
Na pierwszej podkarcie dochodzi wymagane pole **Kategoria**. Trzeba w nim wybrać element nadrzędny (kategorię albo inną podkategorię), do którego zostanie przypięty nowy wpis.

Lista rodziców pochodzi z modułu wybranego u góry strony. Dlatego w polu **Moduł** formularza zostaw ten sam moduł.

Jeśli moduł nie ma jeszcze kategorii, zamiast formularza jest komunikat „Nie znaleziono żadnej kategorii dla modułu…”. Najpierw utwórz kategorię główną na karcie „Dodaj”.

> [!WARNING]
> Podporządkowanie powstaje na etapie tworzenia. Od razu zdecyduj, co dodajesz — kategorię czy podkategorię. Rodzica podkategorii można zmienić w trybie pełnej edycji. Kategorii głównej nie można zmienić w podkategorię, a podkategorii nie można zmienić w kategorię główną.

---

## 5. Edytuj

Aby edytować, najpierw wybierz właściwą kategorię/podkategorię z listy rozwijanej i kliknij przycisk „Edytuj”. Ten sam formularz otwiera działanie „Pełna edycja” na liście na karcie „Strona główna”. Otworzy się interfejs podobny do strony tworzenia (podzielony na te same trzy podkarty). Zmiany zapisuje przycisk „Zapisz”.

Jeśli moduł nie ma jeszcze kategorii, zamiast listy jest ten sam komunikat „Nie znaleziono żadnej kategorii dla modułu…”.

> [!TIP]
> Przy edycji podkategorii pole „Kategoria” zmienia jej rodzica. W ten sposób podkategoria ze wszystkimi tematami i materiałami przenosi się z jednej gałęzi do innej bez utraty danych. Kategoria główna nie ma tego pola.

Przycisk **Dodaj** na karcie „Dodaj” zapisuje kategorię i otwiera listę jej modułu. Nowa kategoria staje na końcu. Odpowiedzi panelu administratora są takie same jak przy zapisie.

**Odpowiedzi panelu administratora przy zapisie** (Node oznacza w nich moduł „Treści”):
* „Zmiany zostały pomyślnie zapisane.” — kategoria została zapisana.
* „Pole z tytułem/nazwą jest puste!” — wypełnij pole „Tytuł”.
* „Kategorii nie można umieścić pod nią samą ani pod jedną z jej podkategorii, nic nie zapisano.” — wybierz w polu „Kategoria” innego rodzica.
* „Typ Node … odrzucił zmianę, nic nie zapisano.” — typ treści nie przyjął danych formularza. Tak samo odpowiada na przeniesienie do innego modułu kategorii, która ma materiały lub podkategorie.
* „Typ Node … został w międzyczasie zmieniony przez inny zapis, nic nie zapisano. Odśwież stronę i powtórz zmianę.” — ktoś zapisał typ w tym samym czasie co Ty.
* „Wystąpił błąd podczas zapisu pliku!” albo „Błąd” — serwer nie mógł zapisać zmiany, kategoria pozostała bez zmian.
* „Niezgodność tokena bezpieczeństwa!” — formularz jest nieaktualny. Odśwież stronę i spróbuj ponownie.
