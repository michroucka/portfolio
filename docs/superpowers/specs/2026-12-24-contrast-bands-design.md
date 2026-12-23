# Kontrastní pásy, plovoucí header a výraznější scroll – návrh

Stav: schváleno a implementováno. Inspirace: gedeondrapak.com (styl, ne kopie).

## Proč

Homepage má od hero po patičku jedno pozadí a sekce dělí jen mezery, takže splývají. Příjezd obsahu při scrollu
(16 px, 500 ms) je sotva vidět. Cílem je výraznější rytmus stránky při zachování značky.

## Zvažované přístupy

| Přístup | Pro | Proti |
|---|---|---|
| **Kontrastní pásy** (vybráno) | nejjasnější oddělení, využije obě hotová témata | stránka je výraznější |
| Jemný odstín (Surface) | klidnější | bílé karty služeb by na bílém pásu zanikly |
| Oranžový pás | nejvýraznější | proti manuálu značky (akcent patří hlavně tečce, CTA, odkazům a cenám) |

## Co se změní

### 1. Pásy

- Sekce Projekty a Kontakt mají opačné téma než stránka: ve světlém tmavé, v tmavém světlé. Pozadí jde přes celou šířku,
  obsah zůstává v dnešním kontejneru.
- `Section.astro` dostane volbu, která nastaví `data-band="contrast"`. Tokeny v `global.css` se pro pás přepnou jen v CSS,
  takže přepínač tématu funguje bez další logiky a bez JavaScriptu platí výchozí tmavé téma se světlými pásy.
- Pás přepíná i `color-scheme`, aby formulář a výběr služby odpovídaly pásu.
- Ověření Turnstile v kontaktním formuláři dnes bere téma celé stránky (`Contact.astro`), v pásu musí brát opačné.

### 2. Header

- Nahoře vypadá jako dnes. Po odscrollování o 24 px se změní v zaoblenou plovoucí lištu s odsazením od okrajů.
- Pozadí lišty je Surface aktuálního tématu, s krytím 82 % a rozmazáním, aby bylo menu čitelné nad oběma druhy pásů.
- Kontakt je na desktopu tlačítko (`button-primary` v menší velikosti).
- U sekce, která je právě uprostřed obrazovky, je v menu tečka značky; odkaz má `aria-current="location"`.
  Mezi položkami se tečka plynule přesouvá. Na podstránkách a v hero není.
- Přepínač jazyka na desktopu ukazuje jen druhý jazyk. Mobilní menu a patička nechávají oba.
- Na mobilu platí stejná plovoucí lišta, celoobrazovkové menu se nemění.
- `--header-height` a `scroll-padding-top` musí počítat s odsazením lišty.

### 3. Scroll

- Bloky s `data-reveal`: posun 28 px, 800 ms, výraznější doběh `cubic-bezier(0.22, 1, 0.36, 1)`.
- Nadpisy `h2` sekcí vyjíždějí po slovech, rozestup 60 ms. Výřez kolem slova nesmí uříznout českou diakritiku
  a jednopísmenná slova zůstávají u následujícího slova („O mně“ je jeden celek).
- Bez rozmazání. S `prefers-reduced-motion` a bez JavaScriptu je vše vidět hned.

## Co se nemění

Texty, pořadí sekcí, karty služeb, časová osa, patička, stránky projektů (kromě společného headeru a scrollu).
Žádná nová závislost. Nepřidáváme vlastní kurzor, fotky přes celou šířku, číslované štítky ani zaoblené karty.

## Dokumentace

`brand/README.md`: doplnit tečku v navigaci (§ 4), pohyb při scrollu (§ 5) a pásy s opačným tématem (§ 6).

## Hotovo, když

- Projekty a Kontakt mají v obou tématech opačné barvy přes celou šířku, bez vodorovného posuvníku na mobilu i desktopu.
- Formulář, chybové stavy, výběr služby i Turnstile jsou v pásu čitelné v obou tématech.
- Menu je čitelné nad světlým i tmavým pásem a kotvy nekončí pod lištou.
- Tečka v menu odpovídá sekci uprostřed obrazovky i po kliknutí na odkaz.
- S omezeným pohybem se nic nehýbe, bez JavaScriptu je všechen obsah vidět.
- Projdou všechny kontroly z CI.
