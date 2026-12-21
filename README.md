# Karty pracy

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
