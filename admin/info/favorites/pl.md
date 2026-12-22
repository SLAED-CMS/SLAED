# Ulubione

Dział **„Ulubione”** zbiera zakładki, które użytkownicy dodają gwiazdką „Dodaj do ulubionych” przy materiałach i tematach forum. Swoje zakładki użytkownik widzi w panelu użytkownika na stronie „Ulubione”. Lista tego działu pokazuje zakładki wszystkich użytkowników: widać z niej, które materiały interesują odwiedzających. Tutaj też ustawia się limity tej funkcji. Dział jest dostępny tylko dla administratora z pełnym dostępem.

---

## 1. Strona główna

Ten sam materiał może występować na liście kilka razy, jeśli dodali go różni użytkownicy. Wpisy są ułożone od najnowszych do najstarszych.

* **Nr** — numer wpisu.
* **Tytuł** — nazwa zapisanej publikacji zwykłym tekstem; długa nazwa jest obcięta, pełną widać po najechaniu.
* **Moduł** — „Forum” albo moduł i typ treści, na przykład „Treści - Aktualności”.
* **Umieścił** — nick użytkownika, który dodał zakładkę; jeśli użytkownika nie ma, w komórce jest „Gość”.
* **Data** — kiedy zakładka została dodana; dokładny czas widać po najechaniu. Jeśli czas zakładki nie został zapisany, komórka jest pusta.
* **Opcje** — przycisk `…`: **„Szczegółowy podgląd”** otwiera stronę materiału na witrynie, **„Usuwanie obiektu”** usuwa zakładkę.

> [!CAUTION]
> Usunięcie od razu zdejmuje wiersz z listy, a na serwer trafia po 10 sekundach, do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Potem zakładka zostaje usunięta z bazy i znika z panelu użytkownika.

**Filtr.** Nad tabelą są **Moduł** („Wszystkie”, forum i typy treści, które mają zakładki) oraz **Szukaj** według numeru wpisu („Nr”) albo nicku („Umieścił”), na początku wybrane jest „Umieścił”. Wybór modułu działa od razu, wyszukiwanie — po kliknięciu przycisku „OK”. Wyszukiwanie dopasowuje część numeru albo nicku. Znalezione fragmenty są podświetlone, a klawisz „/” ustawia kursor w polu wyszukiwania. Licznik, strony i działania na zaznaczonych wierszach korzystają z tego samego warunku. Gdy nic nie spełnia warunku, lista pokazuje „Nic nie znaleziono” i proponuje przycisk „Wyczyść filtr”. Gdy nie ma żadnych zakładek, pokazuje „Brak informacji”.

**Zaznaczone.** Pole wyboru na końcu wiersza albo klawisz X na wierszu pod kursorem (kursor przesuwają J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Pod tabelą są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Działanie jest jedno — **Usuń**.

**Wszystkie strony.** Gdy zaznaczona jest cała strona, a stron jest więcej niż jedna, nad tabelą pojawia się propozycja **„Zaznacz wszystkie N”**, czyli wszystkie wiersze bieżącego filtra. Wybrane działanie trafia wtedy na serwer po tych samych 10 sekundach, porcjami po 100 wierszy. Wiersz nad tabelą pokazuje „Przetworzono X z N”. Przycisk „Pauza” wstrzymuje i wznawia pracę, a „Wyczyść zaznaczenie” zawęża wybór z powrotem do strony. Wiersze, które pojawiły się po wyświetleniu listy, nie są objęte działaniem. Zamknięcie karty zatrzymuje pracę, a to, co już przetworzono, pozostaje.

> [!TIP]
> Kliknięcie nagłówka kolumny „Tytuł” porządkuje wiersze bieżącej strony: takie same nazwy stają obok siebie i widać, co zapisuje się najczęściej. Do 1000 zakładek na jednej stronie pokazuje wybór „Wszystkie” w chipie liczby wierszy przy stronicowaniu.

---

## 2. Konfiguracja

Na karcie są dwa pola w oknie „Podstawowe”: „Maksymalna dopuszczalna liczba” i „Aktywować ulubione?” Przycisk „Zapisz” zapisuje oba, a panel administratora odpowiada „Zmiany zostały pomyślnie zapisane.”

* Strona ulubionych w panelu użytkownika nie ma stronicowania: wszystkie zakładki leżą na półkach, po jednej na moduł. Rozmiar strony i liczba numerów stron listy ulubionych w panelu administratora są wspólne dla wszystkich list panelu administratora i ustawia się je w „Konfiguracji” (okno „Listy i bloki na żywo”).
* **Maksymalna dopuszczalna liczba** — limit zakładek jednego użytkownika. Gdy zostanie osiągnięty, gwiazdka nie dodaje nowej zakładki, a jej podpowiedź mówi „Osiągnięto już limit N ulubionych”. Jeśli obniżysz limit poniżej liczby już dodanych zakładek, zakładki użytkowników nie są usuwane: nowych nie można dodać, dopóki użytkownik nie usunie nadmiarowych.
* Zakładki dodają tylko zalogowani użytkownicy. Typ treści musi mieć włączoną opcję „Ulubione” w swoich ustawieniach w dziale „Treści”.

> [!IMPORTANT]
> **Aktywować ulubione?** — ogólny przełącznik. Jeśli wybierzesz „Nie”, gwiazdka „Dodaj do ulubionych” jest ukryta i wyłączona na całej witrynie, zarówno w typach treści, jak i na forum. Strona „Ulubione” i jej pozycja w panelu użytkownika też są ukryte. Zapisane zakładki pozostają w bazie i na liście tego działu.

---

## 3. Jak to wygląda u użytkownika

Strona zakładek w panelu użytkownika to `Profil → Ulubione`. Znajomość jej budowy pomaga zrozumieć zgłoszenia do pomocy technicznej.

* **Lampki.** Nad zakładkami są cztery kafelki. To przydział „N z M” z podpisem „Wolne N z M” oraz liczba modułów z listą ich nazw. Dwa kolejne kafelki to moduł z największą liczbą zakładek i data ostatniej zakładki z jej tytułem. Gdy limit zostanie osiągnięty, kafelek przydziału zmienia barwę na ostrzegawczą.
* **Wyszukiwanie i półki.** Kafelek wyszukiwania zawiera pole, licznik znalezionych i chipy modułów; wybór chipa albo wpisanie tekstu w pole zawęża półki bez przeładowania strony. Wyszukiwanie obejmuje tytuły i nazwy modułów, dopasowanie jest podświetlane. Niżej jest po jednej półce na moduł, w kolejności malejącej liczby zakładek; półka zwija się kliknięciem jej nagłówka i zapamiętuje stan w przeglądarce. Wiersz zakładki prowadzi do materiału i ma przyciski „Pokaż” i „Usuń”.
* **Pusta lista.** Gdy nie ma zakładek albo usunięto ostatnią, w miejscu półek zostaje komunikat zastępczy „Brak informacji”. Jeśli wyszukiwaniu lub modułowi nie odpowiada żadna zakładka, zostaje komunikat zastępczy „Nic nie znaleziono” z przyciskiem „Wyczyść filtr”.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole „Maksymalna dopuszczalna liczba” otrzymuje wartość z nowej instalacji, 500 zakładek.

| Pole | Od | Do |
| --- | --- | --- |
| Maksymalna dopuszczalna liczba | 1 | 100000 |
