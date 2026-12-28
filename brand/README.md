# Michal Roučka – manuál značky

Vizuální přehled: [`brand-board.html`](brand-board.html)

**Poziční věta:** Pro firmy a živnostníky z Plzeňska a celé ČR je Michal Roučka vývojář, který jim postaví web i aplikaci
na míru – srozumitelně, osobně a se spolehlivostí, jakou čekají od profesionála.

**Přívlastky:** spolehlivý · moderní · přátelský · profesionální, ale osobní

## 1. Logo

**Myšlenka:** ligatura „mr“, kde m a r sdílí jednu nohu (jeden člověk, celý projekt), a tečka – „domluveno,
hotovo“. Tečka je vepsaná pod rameno r se stejnou mezerou ke kmeni.

| Soubor | Použití |
|---|---|
| `logo/mr-symbol-negative.svg` | symbol na tmavém pozadí (web) |
| `logo/mr-symbol-positive.svg` | symbol na světlém pozadí, tisk |
| `logo/mr-horizontal-*.svg` | hlavička webu, e-mailový podpis |
| `logo/mr-stacked-*.svg` | čtvercové formáty, vizitka, sociální sítě |
| `logo/*-mono.svg` | jednobarevné verze (tečka bez akcentu) |
| `logo/mr-favicon.svg`, `web/*` | favicon, ikony, `site.webmanifest`, `head-snippet.html` |
| `motion/frame-*.svg` | storyboard animace tečka → kurzor |
| `og/og-default-*.svg` | výchozí náhled pro sociální sítě 1200 × 630 (logo + `hero.title` ze slovníku); generuje je `node brand/og/build-og-image.mjs` i s `public/og-default-*.png`, potřebuje `source/fonts/Archivo.ttf` |

**Negativ ≠ přebarvený pozitiv.** Světlé tvary na tmavém působí tučněji (iradiace), proto má negativ
tenčí řez písmen (Archivo wght 770 místo 800). Tečka má v obou verzích 44 % x-výšky – barevná tečka
opticky vystupuje, takže větší by na pozitivu působila těžce. Na tmavém pozadí vždy `negative`,
na světlém vždy `positive`.

- **Ochranná zóna:** 1 × průměr tečky na všech stranách.
- **Minimální velikost:** symbol 16 px (použij favicon soubor), horizontální lockup 120 px šířky.

## 2. Barvy

| Název | HEX | RGB | Role | Kontrast |
|---|---|---|---|---|
| Ink | `#0E0F11` | 14 15 17 | základ webu, text na světlém poli | 17,3 : 1 s Paper |
| Graphite | `#1B1D21` | 27 29 33 | plochy a karty na tmavém | Paper na ní 15,2 : 1 |
| Paper | `#F5F3EE` | 245 243 238 | světlá v logu a tisku, text na tmavém | 17,3 : 1 s Ink |
| Ash | `#A09F99` | 160 159 153 | vedlejší text na tmavém | 7,2 : 1 na Ink |
| Ash Deep | `#64635E` | 100 99 94 | vedlejší text na Paper v tisku | 5,4 : 1 na Paper |
| Signal | `#FF6A3D` | 255 106 61 | akcent na tmavém: tečka, CTA, odkazy, ceny | 6,7 : 1 na Ink |
| Signal Deep | `#C2410C` | 194 65 12 | akcent na světlém, oranžové pole webu | 4,7 : 1 na Paper · White na ní 5,2 : 1 |
| Signal Light | `#FF7F57` | 255 127 87 | hover akcentu na tmavém (CTA) | Ink na ní 7,7 : 1 |
| Signal Dark | `#9A3412` | 154 52 18 | hover akcentu na světlém (CTA) | White na ní 7,3 : 1 |
| Mist | `#F3F4F4` | 243 244 244 | světlé pole webu | Ink 17,4 : 1 · Slate 5,8 : 1 · Signal Deep 4,7 : 1 |
| White | `#FFFFFF` | 255 255 255 | bílé pole webu, plochy na Mist, text na oranžové | Ink 19,2 : 1 · Slate 6,4 : 1 · Signal Deep 5,2 : 1 |
| Slate | `#5C5F63` | 92 95 99 | vedlejší text na světlých polích webu | 5,8 : 1 na Mist |
| Line | `#2A2D32` | 42 45 50 | oddělovače a okraje karet na tmavém | dekorativní |
| Line Light | `#D9DBDC` | 217 219 220 | oddělovače a okraje karet na světlém | dekorativní |

**Plochy:** karta je o krok blíž ke světlu než pozadí (Ink -> Graphite, Mist -> White). Odlišuje ji jen odstín, okraj nemá.
**Web a tisk:** světlá pole webu mají neutrální Mist místo teplého Paper. Paper zůstává v logu a v tisku.
**Okraje formulářových polí** musí mít kontrast ≥ 3 : 1 (WCAG 1.4.11) – použij Ash (na tmavém) / Slate (na světlém), ne Line.

Tlačítko CTA: na tmavém pozadí Signal, text Ink (6,7 : 1); na světlém pozadí Signal Deep, text White (5,2 : 1) – Ink na Signal Deep má jen 3,7 : 1, nepoužívat.
Hover CTA jen posune odstín akcentu, text zůstává: na tmavém Signal Light (zesvětlí), na světlém Signal Dark (ztmaví).
Na oranžovém poli (Signal Deep) je text i akcent bílý a hlavní tlačítko také bílé, další oranžová by na něm nebyla vidět.
Signal na Paper (2,6 : 1) **nepoužívat** – na světlém vždy Signal Deep.

**Tvar tlačítek:** plná pilulka bez okraje, výška 52 px (v hlavičce 44 px), Archivo 700 v šířce 118. Vedlejší tlačítko má jemnou výplň
o krok od pozadí, ne obrys. Na barevných polích je hlavní tlačítko bílé, v bílé kartě formuláře tmavé (Ink).
**Rohy:** karty a fotky 14–26 px podle šířky okna, položky otázek 12 px, formulářová pole 10 px. Hranaté zůstávají jen celé barevné pruhy a papírový diář.

Akcent mimo tečku nesou jen CTA, odkazy v textu, ceny a tečky u kroků spolupráce. Akcentem jsou i odrážky seznamů a označený text
(stejná dvojice barev jako CTA, na samotném CTA prohozená).
Pro tisk nech CMYK/Pantone převést a nátiskovat v tiskárně.

## 3. Typografie

- **Nadpisy:** Archivo, šířka 125 (Expanded), váha 700–800
- **Text:** Archivo, šířka 100, váha 400–600
- Jeden variabilní soubor (osy `wdth`, `wght`), licence SIL Open Font License – volné i pro logo a komerční použití.
- Velikosti plynule rostou se šířkou okna a mají pevné role (px mobil -> široký desktop): hlavní nadpis 32 -> 80, nadpis sekce 28 -> 56,
  cena 28 -> 44, nadpis karty 21 -> 29, úvodní text 18 -> 24, základ 17 -> 18, drobný text (spodek patičky, poznámka pod formulářem) 15. Nadpisy mají prostrkání -0,02 až -0,03 em.
- Fallback `system-ui, sans-serif`.
- Logo je převedené do křivek – nikdy ho nepsat písmem.

## 4. Prvek značky: tečka

Kulatá tečka v barvě Signal (Signal Deep na světlém) na konci hlavních nadpisů („Weby a aplikace pro firmy a živnostníky.“).
Ne znak `.` z písma (ten je v Archivu hranatý), ale samostatný kulatý prvek o průměru ~0,23 em sedící na účaří. Jen u nadpisů,
které jsou celou větou, a nejvýš jednou na obrazovku.

Druhé místo tečky je navigace: malá tečka (5 px) za odkazem, na jeho účaří, označuje sekci, která je právě uprostřed obrazovky.

## 5. Pohyb: tečka → kurzor

1. 0–280 ms: tečka se roztáhne a zploští (ease-out)
2. podtržítko na účaří (šířka 46 % x-výšky) bliká v rytmu ~530 ms
3. po 3 bliknutích se vrátí do tečky

- Jen na tečce hlavního nadpisu v hero sekci, jednou po načtení.
- Při příchodu na web se nadpis nejdřív napíše písmeno po písmenu (asi 2,5 s) a podtržítko jde za textem. Pak třikrát
  blikne a stáhne se do tečky. Při návratu na úvodní stránku z podstránky se nepíše, animuje se jen tečka.
- Během psaní se postaví zbytek první obrazovky: podtitul (0,3 s), tlačítka (0,45 s), oranžový pruh (0,75 s), počítač
  (0,9 s) a telefon (1,15 s). Nabídka na dopsání nadpisu nikdy nečeká.
- `prefers-reduced-motion: reduce` → bez animace, statická tečka.
- Klidový stav loga je vždy „mr.“, nikdy „mr_“.

**Obsah při scrollu:** bloky přijedou o 28 px za 800 ms, nadpisy sekcí vyjíždějí po slovech s rozestupem 60 ms, obojí
s křivkou `cubic-bezier(0.22, 1, 0.36, 1)`. Bez rozmazání; při `prefers-reduced-motion: reduce` je vše hned na místě.

## 6. Pole webu

Web má jednu podobu bez přepínání. Základ je tmavý (Ink): hero, podstránky a patička. Na úvodní stránce se s ním
střídají barevná pole přes celou šířku okna: Mist, White a jako důraz Signal Deep. Oranžové pole nikdy nesousedí s dalším oranžovým.
Švestková `#38252A` je barva projektu Nohy v cajku a patří jen k jeho scéně s rezervací, stejně jako rukopisné písmo Caveat v diáři.
Fialová `#3F2350` patří jen k sekci o CareTrackeru, zelená `#2F5240`, růžová `#F9A3C0` a hnědá `#3E281D` jen ke kartám Umai, Kire a Koku.
Karty nesou loga aplikací. Umai a Koku mají barvy ze svých zdrojů, logo Kire je na růžové kartě tmavě modré `#1A2039`.
Ukázkové weby (truhlář, elektrikář, kavárna) mají vlastní barvy a písma, protože představují cizí značky. Mimo ně se nepoužívají.
Hlavička (plný pruh přes celou šířku) přebírá barvy pole, které je právě pod ní; mimo pole je tmavá.

## 7. Nedělat

Nedeformovat a neotáčet · nebarvit písmena akcentem (akcent patří jen tečce) · nepřidávat stíny, obrysy,
přechody · nepřestavovat lockup · nepoužívat pozitiv na tmavém pozadí ani naopak.

## 8. Poznámky

- Ochrannou známku jsem neověřoval. Před větší investicí (tisk, polep) projdi rešerši (ÚPV, EUIPO, reverse image search).
- Zdrojová geometrie: ligatura je z písma Archivo (OFL), r sedí přesně na poslední nohu m, tečka je konstrukčně odvozená z vnitřního tvaru r.
