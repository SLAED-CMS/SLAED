# Ankiety

W dziale **„Ankiety”** tworzy się głosowania dla odwiedzających witrynę. Ankieta ma własną stronę albo jest przypisana do materiału tego typu treści, który ma włączoną możliwość „Ankiety”.

---

## 1. Strona główna (lista ankiet)

Na karcie głównej jest lista wszystkich ankiet, najnowsze na górze. Kolumny — „Nr”, „Tytuł”, na witrynie wielojęzycznej „Język”, „Moduł”, „Koniec”, „Status” i „Opcje”.
* **Koniec** — kiedy ankieta się zamyka, licząc od bieżącej chwili, na przykład „za 3 dni” albo „2 miesiące temu”. Dokładny czas widać po najechaniu. Datę publikacji i typ ankiety pokazuje podpowiedź „i” przy tytule.
* **Status** — lampka świeci, dopóki trwa głosowanie, czyli między datą publikacji a datą zakończenia.
* **Szczegółowy podgląd** — otwiera stronę ankiety na witrynie. Przycisk ma tylko ankieta bez modułu, w której głosowanie trwa teraz. Nie ma go ankieta, która jeszcze się nie zaczęła, zakończona ani przypisana do modułu.
* **Pełna edycja** — otwiera ten sam formularz co karta „Dodaj”. Formularz tylko zapisuje ankietę, a usuwa się ją z listy. Nad formularzem są bieżące wyniki głosowania.
* **Usuwanie obiektu** — usuwa ankietę ze wszystkimi głosami i komentarzami. Wiersz znika od razu, a usunięcie trafia na serwer po 10 sekundach. Do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Adres usuniętej ankiety odpowiada „410 Gone”.

**Filtr.** Nad tabelą jest pasek filtra:
* **Moduł** — „Nie” pokazuje ankiety bez modułu, dalej są moduły, do których przypisane są ankiety. Typ treści jest nazwany modułem i typem, „Treści - Aktualności”.
* **Status** — stan ankiety według jej dat publikacji i zakończenia: „Trwa głosowanie”, „Głosowanie jeszcze się nie rozpoczęło” albo „Głosowanie zakończone”. Ustawienie „Po upływie” nie ma na niego wpływu.
* **Język** — na witrynie wielojęzycznej. Pokazuje ankiety wybranego języka razem z ankietami dla wszystkich języków.
* **Tytuł** — wyszukiwanie po tytule ankiety.

Znalezione fragmenty są podświetlone, klawisz „/” ustawia kursor w polu wyszukiwania. Licznik, strony i działania na zaznaczonych wierszach działają według tego samego warunku. Gdy nic nie spełnia warunku, lista pokazuje „Nic nie znaleziono” i proponuje przycisk „Wyczyść filtr”. Gdy ankiet nie ma wcale, lista pokazuje „Brak informacji” i proponuje przycisk „Dodaj”.

**Zaznaczone.** Pole wyboru na końcu wiersza albo klawisz X na wierszu pod kursorem (kursor przesuwają J i K) zaznacza wiersz, pole wyboru w nagłówku — całą stronę. Pod tabelą są „Zaznaczono: N”, wybór działania i „OK”. Działanie trafia na serwer po 10 sekundach, do tego czasu cofa je przycisk „Cofnij” w powiadomieniu. Działanie jest jedno — **Usuń** — i usuwa ankiety ze wszystkimi głosami. Po usunięciu lista odpowiada „Obiekt został pomyślnie usunięty.” Odpowiedź „Błąd” oznacza, że co najmniej jednej ankiety nie udało się usunąć.

**Wszystkie strony.** Gdy zaznaczona jest cała strona, a stron jest więcej niż jedna, nad tabelą pojawia się propozycja **„Zaznacz wszystkie N”**, czyli wszystkie wiersze bieżącego filtra. Wybrane działanie trafia wtedy na serwer po tych samych 10 sekundach, porcjami po 100 wierszy. Wiersz nad tabelą pokazuje „Przetworzono X z N”. Przycisk „Pauza” wstrzymuje i wznawia pracę, a „Wyczyść zaznaczenie” zawęża wybór z powrotem do strony. Wiersze, które pojawiły się po wyświetleniu listy, nie są zmieniane. Zamknięcie karty zatrzymuje pracę, a to, co już przetworzono, zostaje.

---

## 2. Tworzenie ankiety (karta „Dodaj”)

Formularz zawiera szczegółowe ustawienia:

* **Tytuł / Pytanie** — tekst pytania, do 255 znaków. Bez niego formularz się nie zapisuje i odpowiada „Pole z tytułem/nazwą jest puste!”
* **Adres** — część ścieżki po `/voting/` w ankiecie bez modułu. Puste pole bierze adres z tytułu. Poprzedni adres na zawsze odpowiada przekierowaniem 301 na nowy. Ankieta przypisana do modułu nie ma własnej strony ani adresu.
* **Moduł** — typ treści, który ma włączoną możliwość „Ankiety”. Aby przypiąć ankietę do materiału, otwórz formularz materiału i wpisz w pole „Ankiety” numer ankiety z kolumny „Nr”. Ankieta jest pokazywana na stronie materiału. Wartość „Nie” zostawia ankietę bez modułu, z własną stroną w części „Ankiety” witryny.
* **Data publikacji** i **Data zakończenia** — między nimi trwa głosowanie. Przed datą publikacji ankiety na witrynie nie ma. W nowym formularzu data publikacji jest równa bieżącemu czasowi, a data zakończenia jest ustawiona 30 dni później.
* **Język** — wersja językowa witryny, w której pokazywana jest ankieta. Pole jest na witrynie wielojęzycznej.
* **Komentarze** — „Dezaktywuj” zamyka dyskusję ankiety, „Ze sprawdzeniem przez moderatora” i „Bez sprawdzenia przez moderatora” ją otwierają. Ankieta przypisana do modułu ma komentarze zawsze wyłączone.
* **Zezwolić na wybór kilku opcji?** — przy „Tak” odwiedzający zaznacza kilka odpowiedzi polami wyboru, a nie jedną przyciskiem opcji.
* **Typ** — „Otwarta ankieta” pokazuje wyniki każdemu, kto zagłosował, a po zakończeniu pokazuje je wszystkim. „Zamknięta ankieta” nie pokazuje wyników na witrynie. Ten, kto zagłosował, czyta „Dziękujemy za udział w ankiecie! Ta ankieta jest zamknięta, wyniki są dostępne wyłącznie administracji projektu.” Wyniki zamkniętej ankiety widać w panelu administratora nad formularzem jej edycji. Zamknięta ankieta jest zawsze zapisywana z zachowaniem „Dezaktywować ankietę”.
* **Po upływie** — co dzieje się z ankietą po dacie zakończenia:
  * „Dezaktywować ankietę” — ankieta znika z witryny.
  * „Wyłączyć głosowanie” — ankieta pozostaje widoczna, ale przestaje przyjmować nowe głosy.
* **Odpowiedzi** — każda odpowiedź jest w swoim oknie „Odpowiedź” pod oknem „Ankieta”. Kliknij „+” po prawej stronie nagłówka ostatniej odpowiedzi, aby dodać następną. Ich liczbę ustala karta „Konfiguracja”. Początkową liczbę głosów ustawia pole „Głosów” w oknie odpowiedzi. Odpowiedź z pustym tekstem nie jest zapisywana. Tak też odpowiedź się usuwa: wyczyść jej tekst i zapisz ankietę, a odpowiedź zniknie razem ze swoimi głosami. Znak `|` w tekście odpowiedzi jest zastępowany przez `/`.

Przycisk „Zapisz” zapisuje ankietę i wraca do listy z odpowiedzią „Zmiany zostały pomyślnie zapisane.” Odpowiedź „Błąd” oznacza, że ankieta nie została zapisana. Odpowiedź „Niezgodność tokena bezpieczeństwa!” oznacza, że formularz jest nieaktualny i trzeba go otworzyć ponownie.

### Jak głosuje odwiedzający

Odwiedzający zaznacza odpowiedź i klika „Głosuj”. Potem widzi wyniki otwartej ankiety albo podziękowanie zamkniętej. Głos jest zapamiętywany według pliku cookie, adresu IP i konta na czas z pola „Odstęp między głosowaniami, w dniach”. Dlatego z jednego adresu IP, na przykład z jednego biura, ankieta przyjmuje jeden głos. Odmowy głosowania:
* **„Nie podałeś swojego wariantu odpowiedzi!”** Nie zaznaczono żadnej odpowiedzi.
* **„Twój głos nie został przyjęty! Już głosowałeś w tej ankiecie.”** Głos tego odwiedzającego jest już uwzględniony.

Strona „Ankiety” na witrynie wymienia ankiety bez modułu, których data publikacji już nadeszła. Zakończona ankieta zostaje na liście tylko z zachowaniem „Wyłączyć głosowanie”.

---

## 3. Konfiguracja

* **Odstęp między głosowaniami, w dniach** — ile dni witryna pamięta głos odwiedzającego. Dopóki ten czas nie minie, odwiedzający widzi zamiast formularza wyniki, a przy zamkniętej ankiecie podziękowanie, i drugi raz zagłosować nie może. W pakiecie 30 dni.
* **Wpisów na stronie serwisu** — ile ankiet pokazuje strona listy ankiet na witrynie. Puste pole bierze liczbę z „Konfiguracji” (okno „Listy i bloki na żywo”), a ta liczba jest widoczna w polu na szaro.
* **Numerów stron w paginacji serwisu** — ile numerów stron pokazuje stronicowanie listy ankiet. Puste pole tak samo bierze wspólną liczbę.
* **Liczba możliwych odpowiedzi** — ile odpowiedzi można dodać w formularzu ankiety. W pakiecie 25. Ankieta, która ma już więcej odpowiedzi niż ta liczba, pokazuje w formularzu wszystkie swoje odpowiedzi.
* **Wyświetlać w bloku ankiet** — którą ankietę pokazuje blok `blocks/voting.php`. Aby blok pojawił się na witrynie, dodaj go i włącz w dziale **„Bloki i banery”**. Blok pokazuje jedną ankietę bez modułu:
  * „Ostatnia aktywna” — najnowsza z tych, w których trwa głosowanie.
  * „Ostatnia zakończona” — najnowsza z zakończonych.
  * „Losowa aktywna” — losowa z tych, w których trwa głosowanie.
  * „Losowa zakończona” — losowa z zakończonych.

  Zakończona ankieta trafia do bloku tylko z zachowaniem „Wyłączyć głosowanie”. Gdy pasującej ankiety nie ma, blok ankiety nie pokazuje.

Przycisk „Zapisz” zapisuje ustawienia i odpowiada „Zmiany zostały pomyślnie zapisane.” Odmowy przy zapisie:
* **„Pole «…» przyjmuje liczbę od … do ….”** Liczba spoza granic, zob. tabelę poniżej.
* **„Niezgodność tokena bezpieczeństwa!”** Formularz jest nieaktualny. Otwórz kartę „Konfiguracja” ponownie i zapisz jeszcze raz.
* **„Wystąpił błąd podczas zapisu pliku!”** Witryna nie mogła zapisać pliku ustawień `config/voting.php`. Sprawdź uprawnienia do niego.
* **„Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.”** Poprzedni zapis ustawień witryny się urwał i nowych witryna na razie nie przyjmuje.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole otrzymuje wartość domyślną: 1 w polu „Odstęp między głosowaniami, w dniach” i 10 w polu „Liczba możliwych odpowiedzi”. Puste pole własnego stronicowania albo zero w nim bierze wspólną liczbę z „Konfiguracji”.

| Pole | Od | Do |
| --- | --- | --- |
| Odstęp między głosowaniami, w dniach | 1 | 3650 |
| Wpisów na stronie serwisu | 1 | 100 |
| Numerów stron w paginacji serwisu | 1 | 20 |
| Liczba możliwych odpowiedzi | 1 | 100 |
