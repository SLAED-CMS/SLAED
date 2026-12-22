# Kontakt

Dział **„Kontakt”** konfiguruje stronę, przez którą odwiedzający pisze do administracji witryny. Wiadomość odwiedzającego trafia na skrzynkę pocztową administratora. Dział ma dwie karty: „Konfiguracja” i „Pomoc”.

---

## 1. Konfiguracja

Dwa ustawienia są w oknie „Podstawowe”. Przycisk **„Zapisz”** jest pod oknem.

| Pole | Co to jest |
|---|---|
| **Kontakt ze wszystkimi administratorami?** | „Tak” dodaje do formularza na witrynie wybór odbiorcy „Komu”. Przy „Nie” wyboru nie ma, a wiadomość trafia na adres witryny |
| **Informacje kontaktowe** | Tekst, który strona pokazuje nad formularzem. Wpisuje się tu godziny pracy, telefon, adres pocztowy |

**Kto jest w wyborze „Komu”.** Do wyboru trafiają administratorzy, którzy mają w profilu włączone „Otrzymywać e-maile i powiadomienia?” Na witrynie wielojęzycznej odwiedzający widzi administratorów swojego języka i administratorów bez języka. Jeśli takiego administratora nie ma, pola „Komu” w formularzu nie ma, a wiadomość trafia na adres witryny.

**Adres witryny.** To pole „E-Mail administratora” w ogólnych ustawieniach witryny.

**Informacje kontaktowe.** Tekst pisze się w Markdown, HTML umieszcza się wewnątrz `[usehtml]`. Znaczniki `[usehtml]`, `[usephp]` i `[block=id]` są zapisywane tylko u administratora z pełnym dostępem, u pozostałych administratorów formularz je usuwa. Tekst mieści 65 535 bajtów, to około 65 tysięcy liter łacińskich albo 32 tysięcy liter cyrylicy. Dłuższego tekstu formularz nie zapisuje i podaje limit. Gdy pole jest wypełnione, strona na witrynie nazywa się „Informacje kontaktowe”. Z pustym polem nazywa się „Kontakt”.

Po powodzeniu panel administratora odpowiada „Zmiany zostały pomyślnie zapisane.” Jeśli pliku ustawień nie udało się zapisać, odpowiada „Wystąpił błąd podczas zapisu pliku!” Odpowiedź „Operacja konfiguracji została przerwana. Nowe zapisy konfiguracji są odrzucane do czasu jej przywrócenia.” oznacza, że poprzedni zapis ustawień witryny został przerwany i witryna na razie nie przyjmuje nowych.

---

## 2. Formularz na witrynie

Odwiedzający widzi informacje kontaktowe, a pod nimi formularz.

| Pole | Co to jest |
|---|---|
| **Komu** | Wybór administratora. W wierszu jest jego nick i ranga. Pole nie zawsze jest dostępne, zob. sekcję 1 |
| **Twoje imię** | Imię nadawcy, do 25 znaków |
| **Twój E-Mail** | Adres, na który administrator odpowie |
| **Wiadomość** | Treść zgłoszenia |

Zalogowanemu użytkownikowi formularz sam wstawia imię i adres z jego profilu. Gościowi formularz pokazuje captchę, jeśli captcha jest włączona i w jej ustawieniach włączono „Chroń formularze kontaktu i polecenia”. Zalogowanego użytkownika captcha nie sprawdza. Przycisk **„Wyślij”** wysyła formularz.

---

## 3. Kontrole przy wysyłaniu

Witryna sprawdza cały formularz. Jeśli choć jedna kontrola nie przejdzie, wiadomość nie zostaje wysłana. Formularz pokazuje wszystkie odmowy naraz i zachowuje wpisany tekst w polach.

| Odpowiedź formularza | Przyczyna |
|---|---|
| „Błąd” | Kod zabezpieczający formularza się nie zgadzał. Odśwież stronę i wyślij formularz ponownie. Ta sama odpowiedź pojawia się, gdy kolejka poczty nie przyjęła wiadomości, na przykład gdy odbiorca nie ma adresu. Przyczyna jest wtedy zapisana w dzienniku `error_site.log` działu „Dzienniki”, a tekst odwiedzającego zostaje w formularzu |
| „Nie podałeś swojego imienia!” | Pole „Twoje imię” jest puste |
| „Pole z tekstem jest puste!” | Pole „Wiadomość” jest puste |
| „Tekst jest dłuższy, niż to pole może pomieścić” z podanym limitem | Wiadomość jest dłuższa niż 65 535 bajtów, to około 65 tysięcy liter łacińskich albo 32 tysięcy liter cyrylicy |
| „Błąd, źle podany E-Mail!” z wyjaśnieniem | Adres nie wygląda na adres e-mail, zaczyna się od `www.` albo zawiera spację |
| „Sprawdzenie prawdziwego użytkownika nie powiodło się. Wyślij formularz jeszcze raz, a jeśli odmowa się powtórzy, skontaktuj się z administracją projektu.” | Captcha nie została rozwiązana |

---

## 4. Wiadomość i jej dostarczenie

Gdy wiadomość trafi do kolejki poczty, strona odpowiada „Dzięki, wiadomość została wysłana!” i po 5 sekundach otwiera stronę główną witryny.

**Kto otrzymuje wiadomość.** Jeśli wybór „Komu” jest włączony, wiadomość trafia na adres e-mail z profilu wybranego administratora. Pierwsza w wyborze jest nazwa witryny. Jeśli odwiedzający nie zmienił wyboru, wiadomość trafia na adres witryny. Tam też trafia, gdy w formularzu nie ma pola „Komu”.

**Co jest w wiadomości.** Temat wiadomości składa się z nazwy witryny i słowa „Kontakt”. W treści są „Nazwa nadawcy”, „E-Mail nadawcy” i „Wiadomość”. Poniżej witryna dopisuje „Adres IP”, „Przeglądarka” i „Hash przeglądarki” odwiedzającego.

**Jak odpowiedzieć.** Wiadomość jest wysyłana z adresu witryny, a nie z adresu odwiedzającego. Adres odwiedzającego jest w wiadomości adresem do odpowiedzi. Dlatego przycisk „Odpowiedz” programu pocztowego pisze bezpośrednio do odwiedzającego.

**Jak wiadomość jest dostarczana.** Witryna nie wysyła wiadomości od razu. Umieszcza ją we wspólnej kolejce poczty z najwyższym priorytetem. Kolejkę obsługuje zadanie `maildrain`. Nieudaną wysyłkę kolejka ponawia. Stan wiadomości widać w dziale „Poczta” na karcie „Kolejka”, w kolumnie „Moduł” ma ona `contact`.

Zalogowanemu użytkownikowi wysłanie jest zaliczane w systemie punktów jako działanie „Wiadomość lub zgłoszenie”.

> [!IMPORTANT]
> Jeśli zadanie `maildrain` jest wyłączone albo się nie uruchamia, zgłoszenia odwiedzających gromadzą się w kolejce i nie docierają do administratora.

> [!TIP]
> Strumienie zgłoszeń można rozdzielić, na przykład „Pytania techniczne” kierować do jednego administratora, a „Pytania o płatności” do innego. W tym celu włącz opcję „Kontakt ze wszystkimi administratorami?” i upewnij się, że każdy administrator ma w profilu poprawny adres e-mail i włączone „Otrzymywać e-maile i powiadomienia?”
