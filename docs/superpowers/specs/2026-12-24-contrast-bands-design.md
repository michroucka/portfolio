# Plovoucí header a výraznější scroll – návrh

> **Nahrazeno** přestavbou úvodní stránky ([plán](../plans/2026-12-26-homepage-redesign.md)). Platí už jen plovoucí hlavička a odhalování obsahu.

Stav: schváleno a implementováno. Inspirace: gedeondrapak.com (styl, ne kopie).

## Proč

Příjezd obsahu při scrollu (16 px, 500 ms) je sotva vidět a header přes celou šířku nemá výraz. Cílem je živější
stránka při zachování značky.

## Oddělení sekcí: zůstává jedno pozadí

Homepage má jedno pozadí a sekce dělí mezery a nadpisy. Vyzkoušené a zamítnuté varianty:

| Varianta | Proč ne |
|---|---|
| Projekty a Kontakt v opačném tématu | dva úzké pruhy v jinak jednolité stránce rušily |
| Pravidelné střídání pozadí a Surface | Michal dal přednost stránce úplně bez pásů |
| Oranžový pás | proti manuálu značky (akcent patří hlavně tečce, CTA, odkazům a cenám) |

## Co se změní

### 1. Header

- Nahoře je bez pozadí, v ose obsahu. Po odscrollování o 24 px se změní v zaoblenou plovoucí lištu s odsazením od okrajů.
- Pozadí lišty je Surface aktuálního tématu, s krytím 82 %, rozmazáním a jemným stínem (bez linky), aby bylo menu čitelné i nad screenshoty.
- Kontakt je na desktopu tlačítko (`button-primary` v menší velikosti). Menu má 16 px, od 1280 px 18 px.
- U sekce, která je právě uprostřed obrazovky, je v menu tečka značky; odkaz má `aria-current="location"`.
  Mezi položkami se tečka plynule přesouvá. Na podstránkách a v hero není.
- Přepínač jazyka na desktopu ukazuje jen druhý jazyk. Mobilní menu a patička nechávají oba.
- Na mobilu platí stejná plovoucí lišta, celoobrazovkové menu se nemění.
- `--header-height` a `scroll-padding-top` musí počítat s odsazením lišty.

### 2. Scroll

- Bloky s `data-reveal`: posun 28 px, 800 ms, výraznější doběh `cubic-bezier(0.22, 1, 0.36, 1)`.
- Nadpisy `h2` sekcí vyjíždějí po slovech, rozestup 60 ms. Výřez kolem slova nesmí uříznout českou diakritiku
  a jednopísmenná slova zůstávají u následujícího slova („O mně“ je jeden celek).
- Bez rozmazání. S `prefers-reduced-motion` a bez JavaScriptu je vše vidět hned.

### 3. Drobnosti

- Označený text má barvy CTA místo výchozí modré, na samotném CTA prohozené.
- Hero má nad nadpisem víc místa: 64 px na mobilu, 96 px na tabletu, 128 px na desktopu.

## Co se nemění

Texty, pořadí sekcí, karty služeb, časová osa, patička, stránky projektů (kromě společného headeru a scrollu).
Žádná nová závislost. Nepřidáváme vlastní kurzor, fotky přes celou šířku, číslované štítky ani zaoblené karty.

## Dokumentace

`brand/README.md`: doplnit tečku v navigaci (§ 4) a pohyb při scrollu (§ 5).

## Hotovo, když

- Stránka nemá vodorovný posuvník na mobilu ani desktopu.
- Menu je čitelné nad pozadím i nad screenshoty a kotvy nekončí pod lištou.
- Tečka v menu odpovídá sekci uprostřed obrazovky i po kliknutí na odkaz.
- S omezeným pohybem se nic nehýbe, bez JavaScriptu je všechen obsah vidět.
- Projdou všechny kontroly z CI.
