# Oceny

Dział **„Oceny”** określa, gdzie i jak odwiedzający wystawiają oceny od 1 do 5, i pokazuje dziennik głosów. Ustawienia są na karcie **„Strona główna”**, dziennik — na karcie **„Oceny”**. Dział jest dostępny tylko dla administratora z pełnym dostępem.

> [!NOTE]
> W materiałach ocena ma postać pięciu gwiazdek. W profilach i tematach forum są to dwa przyciski. „Źle” wystawia ocenę 1, „Doskonale” — ocenę 5. Za oceny nie są przyznawane punkty. To, co przynosi punkty, ustawia się w dziale **„Grupy”**, na karcie „Punkty”.

---

## 1. Gdzie działają oceny

Na karcie „Strona główna” każdy obszar ma własny blok ustawień. Blok jest zwinięty: w nagłówku widać nazwę obszaru, odstęp i oznaczenia włączonych ustawień. Kliknięcie nagłówka lub znaku „+” po jego prawej stronie rozwija blok, a przeglądarka zapamiętuje wybór.

* **Profil** — ocena profilu użytkownika.
* **Forum** — ocena całego tematu: przyciski są tylko przy jego pierwszej wiadomości.
* **Treści - nazwa typu**, na przykład „Treści - Aktualności” — po jednym bloku na każdy typ treści.

Lista „Cel” na karcie „Oceny” nazywa obszary tymi samymi nazwami.

> [!IMPORTANT]
> Typ treści musi mieć włączoną opcję **„Ocena”** w swoich ustawieniach w dziale *„Treści”*. Gdy jest wyłączona, ten typ nie ma oceny, bez względu na ustawienia tutaj.

---

## 2. Ustawienia obszaru

1. **Ocenianie włączone** — przy `Nie` nowe głosy nie są przyjmowane. Zebrana już ocena pozostaje widoczna.
2. **Odstęp między głosowaniami, w dniach** — ile dni odwiedzający czeka, zanim ponownie oceni ten sam materiał. Przy `0` nie ma oczekiwania i może on głosować ponownie od razu. Pole przyjmuje tylko liczbę całkowitą od zera. Nie można zostawić go pustego.
3. **Ocenianie tylko w widoku szczegółowym** — przy `Tak` na listach ocena jest tylko wyświetlana, a zagłosować można na stronie samego materiału. Przy `Nie` głosować można także na listach.
4. **Ocenianie przez gości** — pozwala oceniać bez logowania się na witrynie.

Przycisk „Zapisz” jest jeden dla wszystkich bloków i zapisuje je naraz. Jeśli choć w jednym bloku odstęp jest podany błędnie, formularz niczego nie zapisuje i odpowiada „Odstęp musi być całkowitą liczbą dni, zero lub więcej.” Jeśli w czasie, gdy formularz był otwarty, typ treści dodano lub usunięto, formularz również niczego nie zapisuje. Wtedy podaje nazwę typu i prosi o odświeżenie strony i powtórzenie zmiany.

---

## 3. Kto i co może ocenić

* Użytkownika system rozpoznaje po koncie, gościa — po adresie IP. Odstęp jest liczony osobno dla każdego materiału.
* Nie można ocenić własnego profilu ani własnego materiału.
* Ocenić można tylko istniejący i opublikowany materiał.

Odmowę odwiedzający widzi w miejscu oceny:

* „Nie można ocenić: oceny są wyłączone, zamknięte dla gości albo to Twój własny materiał.” — ocenianie w obszarze jest wyłączone, dla gości ocena jest zamknięta albo autor ocenia własny materiał.
* „Twoja ocena została już uwzględniona. Ponownie ocenić można od …” — odstęp jeszcze nie minął, w komunikacie jest podana data.
* „Nie znaleziono ocenianego obiektu.” — materiału nie ma albo jest zamknięty dla tego odwiedzającego.
* „Ocenianie jest tu chwilowo niedostępne: reguła tej sekcji jest uszkodzona.” — ustawienia obszaru w pliku konfiguracji są uszkodzone. Otwórz kartę „Strona główna” i zapisz ustawienia ponownie.
* „Ocena nie została zapisana, spróbuj ponownie.” — zapis się nie powiódł.
* „To żądanie zostało już przyjęte z inną wartością.” — to samo kliknięcie dotarło dwa razy z różnymi ocenami, uwzględniona jest pierwsza.

---

## 4. Oceny

Karta **„Oceny”** pokazuje głosy, najnowsze na górze.

* **Nr** — numer głosu.
* **Data** — kiedy oddano głos.
* **Cel** — nazwa systemowa obszaru i numer materiału po znaku `#`. Dla użytkowników obszar nazywa się `account`, dla forum `forum`, dla materiałów `node.` z nazwą typu.
* **Uczestnik** — kto głosował: `u:` i numer użytkownika albo `g:` i adres IP gościa.
* **Wartość** — ocena od 1 do 5.
* **Status** — ikona: zielony znacznik wyboru przy ważnym głosie, szary przekreślony okrąg przy anulowanym. Podpowiedź po najechaniu na ikonę anulowanego głosu pokazuje słowa „Ocena została anulowana.”, datę, numer administratora po znaku `#` i powód.
* **Opcje** — menu z pozycją **„Unieważnij”**. Anulowany głos nie ma tej pozycji.

**Filtr.** Lista „Cel” wybiera obszar: „Wszystkie” albo jeden z obszarów. Wybór działa od razu. Pole „Nr” zawęża listę do jednego materiału i działa tylko razem z wybranym obszarem. Gdy nic nie spełnia warunku, lista pokazuje „Nic nie znaleziono” i proponuje przycisk „Wyczyść filtr”. Gdy nie ma żadnych głosów, pokazuje „Brak informacji”.

**Unieważnij** anuluje głos. Pozycja otwiera nad listą formularz „Unieważnij #N” z polem **„Powód unieważnienia”**. Powód jest wymagany. To zwykły tekst do 255 znaków bez znaczników HTML. Przycisk „Unieważnij” odejmuje wartość głosu od oceny materiału i odpowiada „Ocena została anulowana.” Wiersz pozostaje w dzienniku z datą, numerem administratora i powodem. Odstęp uczestnika nie jest przy tym zerowany, a ponownie ocenić będzie mógł, gdy odstęp minie.

Formularz odmawia w trzech przypadkach:

* „Żądanie oceny jest nieprawidłowe.” — powód jest pusty, dłuższy niż 255 znaków albo zawiera znaczniki.
* „Nie znaleziono ocenianego obiektu.” — głosu albo jego materiału już nie ma.
* „Ocena nie została zapisana, spróbuj ponownie.” — zapis się nie powiódł.
