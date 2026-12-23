# Střídání odstínů, plovoucí header a výraznější scroll – návrh

Stav: schváleno a implementováno. Inspirace: gedeondrapak.com (styl, ne kopie).

## Proč

Homepage má od hero po patičku jedno pozadí a sekce dělí jen mezery, takže splývají. Příjezd obsahu při scrollu
(16 px, 500 ms) je sotva vidět. Cílem je výraznější rytmus stránky při zachování značky.

## Zvažované přístupy

| Přístup | Pro | Proti |
|---|---|---|
| **Pravidelné střídání dvou odstínů** (vybráno) | sekce jsou oddělené, stránka drží jedno téma | méně výrazné než pásy |
| Kontrastní pásy v opačném tématu | nejjasnější oddělení | vyzkoušeno a zamítnuto: dva úzké pruhy v jinak jednolité stránce rušily |
| Oranžový pás | nejvýraznější | proti manuálu značky (akcent patří hlavně tečce, CTA, odkazům a cenám) |

## Co se změní

### 1. Střídání odstínů

- Bloky homepage střídají barvu pozadí a barvu ploch (Surface), vždy přes celou šířku:
  hero a Služby (pozadí) -> Projekty (Surface) -> O mně (pozadí) -> Proč já (Surface) -> Na čem si zakládám (pozadí) ->
  Spolupráce (Surface) -> Časté otázky (pozadí) -> Kontakt (Surface) -> patička (pozadí).
- „O mně“ se dělí na tři bloky, jinak by zůstalo dlouhým jednolitým kusem. Pořadí a texty se nemění.
- Služby zůstávají na pozadí, protože jejich karty mají barvu Surface.
- Patička má barvu pozadí a tenkou linku nahoře, která ji odděluje i na podstránkách.

### 2. Header

- Nahoře vypadá jako dnes. Po odscrollování o 24 px se změní v zaoblenou plovoucí lištu s odsazením od okrajů.
- Pozadí lišty je Surface aktuálního tématu, s krytím 82 % a rozmazáním, aby bylo menu čitelné i nad screenshoty.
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

Texty, pořadí sekcí, karty služeb, časová osa, stránky projektů (kromě společného headeru a scrollu).
Žádná nová závislost. Nepřidáváme vlastní kurzor, fotky přes celou šířku, číslované štítky ani zaoblené karty.

## Dokumentace

`brand/README.md`: doplnit tečku v navigaci (§ 4), pohyb při scrollu (§ 5) a střídání odstínů (§ 6).

## Hotovo, když

- Žádné dva sousední bloky nemají v žádném tématu stejné pozadí (kromě hero a Služeb), bez vodorovného posuvníku na mobilu i desktopu.
- Formulář, chybové stavy, výběr služby i Turnstile jsou na ploše Surface čitelné v obou tématech.
- Menu je čitelné nad oběma odstíny i nad screenshoty a kotvy nekončí pod lištou.
- Tečka v menu odpovídá sekci uprostřed obrazovky i po kliknutí na odkaz.
- S omezeným pohybem se nic nehýbe, bez JavaScriptu je všechen obsah vidět.
- Projdou všechny kontroly z CI.
