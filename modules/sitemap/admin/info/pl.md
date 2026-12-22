# Mapa strony

Dział **„Mapa strony”** zarządza ustawieniami automatycznego generowania pliku `sitemap.xml`, który pomaga wyszukiwarkom (Google, Yandex, Bing) skuteczniej indeksować zawartość Twojej witryny.

---

## 1. Podgląd i aktualizacja (karta „Strona główna”)

Na górze są kafelki „Całkowita liczba plików”, „Całkowity rozmiar plików” i „Linki”. Pod nimi wiersz „Adres” pokazuje adres mapy dla wyszukiwarek. Dalej jest po jednym wierszu na każdy plik mapy z datą, rozmiarem i liczbą linków. Niżej jest podgląd kodu pliku `sitemap.xml`.

Przycisk **„Odśwież”** buduje mapę od razu, bez czekania na harmonogram. Po powodzeniu panel administratora odpowiada „Zmiany zostały pomyślnie zapisane.” Budowanie prowadzi zadanie `sitemap`, dlatego w niektórych przypadkach mapa nie jest przebudowywana. Wtedy nad stroną jest komunikat zadania w języku angielskim.

| Komunikat | Co się stało |
|---|---|
| `Scheduler is disabled` | Harmonogram zadań jest wyłączony |
| `An update is being installed` | Trwa instalacja aktualizacji |
| `Job is already running` | Zadanie już działa |
| `Sitemap has no modules selected, the existing map was left untouched` | W ustawieniach nie zaznaczono żadnego modułu ani żadnego typu treści. Gotowa mapa pozostaje bez zmian |
| `Sitemap storage directory is unavailable` | Nie udało się utworzyć folderu `storage/sitemap` na dane strony mapy |
| `Sitemap generation failed` | Budowanie zostało przerwane. Przyczyna jest zapisana w dzienniku witryny, rozpoczęte pliki zostały usunięte |

Według harmonogramu mapę buduje to samo zadanie. Przy każdym uruchomieniu sprawdza ustawienia. Mapa jest budowana, gdy automatyczne generowanie jest włączone, a plik `sitemap.xml` jest starszy niż ustawiony odstęp. Pusty lub brakujący plik jest uznawany za nieaktualny.

Co robi budowanie:

* zapisuje plik `sitemap.xml` w katalogu głównym witryny
* wpisuje adres mapy do `robots.txt`
* przygotowuje dane strony „Mapa strony”, jeśli jest włączona w ustawieniach

---

## 2. Szablon wyglądu (karta „Szablon”)

Szablon XSL zapewnia estetyczne wyświetlanie `sitemap.xml` dla osób, które otwierają plik bezpośrednio w przeglądarce. Dla robotów wyszukiwarek ten szablon nie ma znaczenia. Możesz go zmienić albo całkowicie wyłączyć w konfiguracji.

Kartę widzi i zapisuje tylko administrator z pełnym dostępem. Przeglądarka wykonuje szablon pod adresem witryny, dlatego jego edycja jest równoznaczna z uprawnieniem do całej witryny. Administratorowi z samym uprawnieniem do mapy strony karta się nie wyświetla, a bezpośredni adres prowadzi na kartę główną z komunikatem „Dostęp zabroniony”.

Plik `storage/sitemap/sitemap.xsl` jest zapisywany z wersją. Jeśli zmieniono go, gdy edytor był otwarty, zapis jest odrzucany, a Twój tekst zostaje w formularzu. Panel administratora odpowiada „Plik zmienił się po otwarciu, dlatego nic nie zapisano. Ponowny zapis nadpisze zmianę innego autora.” Pusty szablon nie jest zapisywany. Panel administratora odpowiada „Pole z tekstem jest puste!”, a plik pozostaje bez zmian.

Szablon jest dołączany do mapy podczas jej budowania. W tym celu ustawienie XSL musi być włączone, a plik szablonu musi istnieć. Po zmianie ustawienia kliknij „Odśwież” na karcie głównej.

---

## 3. Konfiguracja

Formularz składa się z pięciu okien:

* **Zawartość** — moduły, typy treści i to, jakie linki zapisywać w mapie.
* **Plik mapy** — automatyczne generowanie i jego odstęp, szablon XSL, mapa na witrynie i liczba stron kategorii w niej.
* **Częstotliwość aktualizacji**, **Priorytet** i **Data zmiany** — po cztery pola: dla strony głównej, modułów, kategorii i publikacji.

| Parametr | Opis |
|---|---|
| **Moduły** | Zaznacz moduły, których strony mają trafiać do mapy. Forum dodaje tematy otwarte dla gości. Ankiety dodają te ankiety, które pokazuje ich strona, a moduł `account` — profile użytkowników. Pozostałe moduły dodają tylko adres swojej strony |
| **Treści** | Zaznacz typy treści, które mają trafiać do mapy. Zaznaczenie jest przechowywane w ustawieniach samego typu. Wyłączony typ nie trafia do mapy |
| **Generować link do strony głównej?**, **Generować linki do modułów?**, **Generować linki do kategorii?**, **Generować linki do publikacji?** | Jakie adresy zapisywać w pliku mapy. Razem z modułami do pliku trafiają osobne strony witryny, którym nie zabroniono indeksowania |
| **Częstotliwość aktualizacji** | Wskazówka dla wyszukiwarek, jak często strona się zmienia (atrybut opcjonalny). Ustawia się ją osobno dla strony głównej, modułów, kategorii i publikacji. Przy „Nie” atrybut nie jest zapisywany w pliku |
| **Priorytet** | Ważność stron w systemie indeksowania. Zalecana skala: Strona główna → `1.0`, Działy → `0.9`, Kategorie → `0.8`, Publikacje → `0.7`. Przy `0` atrybut nie jest zapisywany w pliku |
| **Czas między aktualizacjami pliku mapy, w godzinach** | Jak często system automatycznie generuje plik od nowa |
| **Automatyczne generowanie i aktualizacja pliku mapy?** | „Tak” pozwala zadaniu przebudowywać mapę według harmonogramu. Przy „Nie” mapę buduje tylko przycisk „Odśwież” |
| **Podać datę ostatniej zmiany** strony głównej, modułów, kategorii lub publikacji | Czy dodawać atrybut `lastmod` do URL (opcjonalny). Dla strony głównej, modułów i kategorii to dzień budowania mapy. Dla materiału to dzień jego ostatniej edycji, dla tematu forum i ankiety — dzień publikacji, dla profilu użytkownika — dzień ostatniej wizyty |
| **Używać szablonu XSL dla pliku mapy?** | Czy dołączać szablon wizualny z karty „Szablon” |
| **Tworzyć zwykłą mapę strony do przeglądania w serwisie?** | Budować dane strony „Mapa strony”. Należą do niej działy, ich kategorie i najnowsze strony każdej kategorii. Stronę pokazuje moduł `sitemap`, włącz go w dziale „Moduły”. Przy „Nie” dane strony nie są aktualizowane, a pokazuje ona to, co zebrano przy ostatnim budowaniu z „Tak” |
| **Stron kategorii w mapie na stronie** | Ile najnowszych stron pokazywać w każdej kategorii. Pozostałe dopisuje link „Więcej” bezpośrednio na stronie mapy, po 50 wierszy na kliknięcie. Domyślnie 5 |

Zaznaczenie typu treści jest zapisywane w ustawieniach samego typu. Jeśli w czasie edycji ten typ zmieniono w innym oknie, jego zaznaczenie nie jest zapisywane, a panel administratora podaje nazwę typu. Pozostałe ustawienia są w tym momencie już zapisane. Odśwież stronę i zaznacz typ ponownie.

---

## 4. Strona „Mapa strony” na witrynie

Strona pokazuje działy witryny w oknach. W oknie działu są jego kategorie. Kategoria rozwija się po kliknięciu i pokazuje swoje najnowsze strony, pozostałe dopisuje link „Więcej”. Strony bez kategorii są w oknie od razu.

W nagłówku strony są liczby działów, kategorii i stron oraz czas ostatniego budowania. Przycisk „Rozwiń” rozwija wszystkie kategorie naraz, „Zwiń” je zamyka. Pole „Szukaj” zostawia na stronie działy, kategorie i strony, których nazwa zawiera wpisany tekst. Dopóki dane strony nie są zebrane, zamiast okien jest pusty ekran.

---

## 5. Konfiguracja robots.txt

Budowanie mapy samo wpisuje do `public/robots.txt` wiersz z adresem mapy:

```
Sitemap: https://twoja_witryna/sitemap.xml
```

Jeśli wiersz `Sitemap:` dla pliku `sitemap.xml` w `robots.txt` już istnieje, budowanie zastępuje go bieżącym adresem. W przeciwnym razie wiersz jest dopisywany na końcu pliku.

Plik `robots.txt` można edytować w dziale **„Menedżer plików”** → karta **„System”**, link `public/robots.txt`.

---

## 6. Co trafia do mapy

> [!IMPORTANT]
> Linki w mapie strony są generowane **tylko dla modułów aktywnych do przeglądania przez wszystkich odwiedzających**. Sprawdź ustawienia widoczności modułów w dziale „Moduły”. Kategorie zamknięte dla gości nie trafiają do mapy.

Na witrynie wielojęzycznej do mapy trafiają kategorie głównego języka witryny i kategorie bez języka. Materiały w kategoriach innych języków nie trafiają do mapy.

> [!NOTE]
> **Techniczne ograniczenia formatu.** Jeden plik mapy mieści 50 000 adresów. Gdy adresów jest więcej, budowanie dzieli mapę na pliki `sitemap-1.xml`, `sitemap-2.xml` i tak dalej, a `sitemap.xml` staje się ich spisem. Część o rozmiarze od 10 MB jest kompresowana do `.gz`, jeśli serwer to obsługuje.

---

## Granice pól liczbowych

Pole liczbowe ustawień przyjmuje tylko liczbę w swoich granicach. Tekstu, minusa ani liczby spoza granic formularz nie zapisuje. Podaje nazwę pola i jego granice, a wszystkie ustawienia pozostają bez zmian. Puste pole otrzymuje wartość domyślną. To 1 godzina w polu „Czas między aktualizacjami pliku mapy, w godzinach” i 5 w polu „Stron kategorii w mapie na stronie”.

| Pole | Od | Do |
| --- | --- | --- |
| Czas między aktualizacjami pliku mapy, w godzinach | 1 | 8760 |
| Stron kategorii w mapie na stronie | 1 | 1000 |
