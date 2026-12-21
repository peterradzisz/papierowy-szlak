# Papierowy Szlak

**Jak znaleźć ćwiczenie dla dziecka w wieku 4–10 lat?** Wybierz wiek, kategorię i temat. Wiek podpowiada, od czego zacząć. Poziom możesz zmienić osobno dla każdej kategorii.

**[Pobierz interaktywną makietę katalogu](https://github.com/peterradzisz/papierowy-szlak/raw/refs/heads/main/docs/katalog.html)** · [Zobacz wszystkie 42 tematy](docs/wybor-cwiczen-4-10.md#katalog-pilotażowy) · [Przejdź do generatora A4](#generator-kart-a4)

Otwórz pobrany plik `katalog.html` w przeglądarce. Działa offline. W makiecie każdy temat ma jedno zadanie z odpowiedziami do wyboru. Poniżej możesz wypróbować trzy przykłady bez pobierania pliku.

<details>
<summary><strong>5 lat · Czytanie · Dziecko już czyta samodzielnie</strong></summary>

Wybierz **5 → Czytanie → Czyta samodzielnie**. Pojawi się temat „Kolejność wydarzeń”.

„Iga zjadła jabłko. Potem pobiegła do parku. Tam spotkała Olka”. Co zrobiła tuż przed spotkaniem?

<details>
<summary>Sprawdź odpowiedź</summary>

Pobiegła do parku. Przełącz teraz kategorię na **Matematyka**. Nadal zobaczysz „Razem do dziesięciu”.

</details>
</details>

<details>
<summary><strong>8 lat · Codzienność · Reszta w sklepie</strong></summary>

Wybierz **8 → Codzienność → Reszta w sklepie**. Płacisz 20 zł za zakupy warte 13 zł. Ile reszty otrzymasz?

<details>
<summary>Sprawdź odpowiedź</summary>

7 zł. Sprawdźcie razem, czy 13 zł i 7 zł daje 20 zł.

</details>
</details>

<details>
<summary><strong>10 lat · Matematyka · Budżet wycieczki</strong></summary>

Wybierz **10 → Matematyka → Budżet wycieczki**. Kupujesz dwa bilety po 24 zł i dwa po 16 zł. Ile zostanie ze 100 zł?

<details>
<summary>Sprawdź odpowiedź</summary>

Bilety kosztują 48 zł + 32 zł = 80 zł. Zostanie 20 zł.

</details>
</details>

[![Podgląd katalogu. Kliknij, aby pobrać makietę HTML.](docs/katalog.png)](https://github.com/peterradzisz/papierowy-szlak/raw/refs/heads/main/docs/katalog.html)

## Generator kart A4

[Pobierz projekt ZIP](https://github.com/peterradzisz/papierowy-szlak/archive/refs/heads/main.zip). Katalog jest propozycją nawigacji. Do drukowania służy osobny generator w pliku `index.html`.

Bezpłatny generator kart A4 do nauki liczenia i pisania po polsku lub angielsku. Działa lokalnie, bez konta i połączenia z internetem.

## Jak wydrukować ćwiczenia

1. Rozpakuj cały folder i otwórz **index.html** w przeglądarce.
2. Wybierz cały zestaw lub jedną kartę. Ustaw zakres liczb do 10, 20, 50 lub 100.
3. Zostaw przykładowe wyrazy albo wpisz własne. Na stronie zmieści się osiem wierszy. Możesz powtórzyć jedno imię w każdym wierszu.
4. Jeśli chcesz sprawdzić wyniki, zaznacz **Dodaj klucz odpowiedzi**. Rozwiązania znajdziesz na końcu wydruku.
5. Wybierz **Drukuj lub zapisz PDF**. Ustaw papier A4, orientację pionową, skalę 100% i wyłącz nagłówki oraz stopki przeglądarki.

W pełnym zestawie są trzy strony dla dziecka i opcjonalnie dwie strony odpowiedzi. Przy druku dwustronnym wydrukuj rozwiązania osobno. Numer zestawu i zakres liczb pozwalają odtworzyć zadania matematyczne w tej samej wersji generatora. Własne wyrazy nie są zapisywane przez aplikację.

| Karta | Ćwiczenia |
| --- | --- |
| Dodawanie i odejmowanie | 12 działań i 6 zadań z brakującą liczbą |
| Porównania i ciągi | 9 porównań i 8 ciągów o stałej różnicy |
| Pisanie po śladzie | Wzór, jasny tekst do poprawienia i miejsce na samodzielny zapis |

## English

Extract the complete folder and open **index.html**. Switch to English, choose a sheet or the whole pack and print to A4 at 100%. The answer key is optional. Print it separately when printing double-sided. No account, external requests or build step are needed. The worksheet preview and printout use the same SVG pages.

## Development

Use Node.js 20 or newer to run `node --test`. No dependencies are required. The generator is in `practice.js`. Interface text, printable SVG templates and original mountain artwork are in `app.js`. To check print layout, test both languages, the 0–100 range, all pages with and without keys, a single sheet and Polish diacritics in the handwriting view.

## Autorzy i licencje / Credits and licences

Dziękujemy autorom [WD80/mathsheets](https://github.com/WD80/mathsheets), [sphars/math-sheets](https://github.com/sphars/math-sheets) i [wongpinter/inktrace](https://github.com/wongpinter/inktrace). Wykorzystaliśmy wybrane fragmenty kodu tych projektów.

Original code and illustration are released under [MIT](LICENSE). Keep the [upstream MIT notices](licenses/) with the adapted code. Playwrite PL is separately licensed under the [SIL Open Font License 1.1](fonts/OFL.txt). See [CREDITS.md](CREDITS.md) for revisions, changes and licence details.
