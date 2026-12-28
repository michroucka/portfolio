# Přestavba úvodní stránky – plán

**Stav:** směr schválený, detaily se ladí rovnou na webu. Hotové jsou všechny úkoly kromě PR na větvi `feat/homepage-redesign`.

**Cíl:** Návštěvník do pár sekund vidí, co Michal umí, místo aby o tom četl. Méně textu, velké ukázky, barevné sekce
a poctivá responzivita.

**Předloha:** [klikací návrh, verze 3](https://claude.ai/artifact/KTo3yuA6C8uCBwijJXC9q5) (soukromý). Schválený je směr,
ne každý detail. Co se proti němu mění, je níže.

**Nahrazuje:** oddíl „zůstává jedno pozadí“ v `specs/2026-12-24-contrast-bands-design.md` a oddíl Témata ve
`specs/2026-10-16-portfolio-design.md`. Barevné sekce i oranžový pás byly 24. 12. zamítnuté, 26. 12. Michal směr změnil.

## 1. Co řekli kritici

Návrh nezávisle posoudilo šest agentů v různých rolích. „Zákazníci“ srovnávali naslepo tři weby: konkurenci
(digitalomnidesign.cz), současný web a návrh. Jsou to smyšlené persony, ne data, a návrh měl víc snímků z mobilu než ostatní.

| Role | Verdikt |
|---|---|
| Truhlář, 54 let | Volal by konkurenci, hned druhému návrhu, současnému webu vůbec. Nejlepší je web se jménem firmy, ale je moc daleko. |
| Jednatelka, 18 lidí | Pořadí konkurence, návrh, současný web. Návrh chápe nejrychleji, chybí jí ukázka pro firmu s lidmi v terénu. |
| Art director | Nápad 8, typografie 7, kompozice 6, řemeslo 6, barva 5 z 10. Barvy nemají systém, druhá půlka je bez obrazu. |
| Motion designer | Diář je srozumitelný hned, proměna je jen nečitelné prolnutí a chybí v ní zákazník. |
| Copywriter | Texty jsou výrazně lepší než dnes, ale dál škrtat. Rozpory v ceně a nabídce. |
| Responzivita a přístupnost | „Jen desktop“ platí zhruba z poloviny: tablet je natažený mobil a na výšku okna se nemyslelo. |

**Na čem se shodlo víc kritiků:**

- Diář je správný nápad, prolínání rukopisu a karet působí jako chyba (art director, motion designer).
- Web se jménem firmy je silný moment (truhlář, art director). Jednatelce naopak zabírá místo.
- „Živé demo“, „koncepty“ a „CareTracker“ laikovi nic neřeknou (truhlář, copywriter).
- Dva stejné telefony a velký poukaz u Nohou v cajku nic nepřidávají (truhlář, art director, motion designer).
- „První tři klienti“ prozrazují začátečníka (truhlář, jednatelka). Truhláře ale návrh zdarma zároveň nejvíc láká.
- Oba „zákazníci“ si na poukazu všimli e-mailu `rouckova@` a došlo jim, že jde o rodinu.

**Co nepřebírám:** telefon v hero a referenci od Nohou v cajku (Michal dřív odmítl), vlastní fotku skutečného diáře jako
podmínku (hezčí, ale zdrží to; může přijít později) a scénu, kde si návštěvník rezervuje sám (možné rozšíření).

## 2. Rozhodnutí (Michal, 26. 12. 2026)

| # | Rozhodnutí | Dopad |
|---|---|---|
| R1 | Body na kartách služeb jsou to, co do služby patří a co umí zařídit, ne obsah základní ceny. Zůstávají, cena je „od“. | Chybí to jen říct: přidat nad body popisek a k ceně větu, že rozsah určuje cenu. Přesné znění schválí Michal. |
| R2 | Návrh úvodní stránky zdarma **pro všechny**, po konzultaci nebo krátkém dotazníku. | Mizí omezení na první tři klienty. Je potřeba dotazník a jasné hranice nabídky (oddíl 3). |
| R3 | Rodinný vztah k Nohám v cajku se na webu **nezmiňuje**. Michal se jím netají, ale větu o něm na webu nechce. | Případová studie zůstává čistě ukázkou projektu, bez reference a čísel. Poukaz s kontaktem na úvodní stránce není. |
| R4 | Přepínač tématu zrušit. | Základ webu je **tmavý** (Ink): hlavička, hero, podstránky a patička. Odpovídá značce i vizitkám. |

Světlá a barevná pole jsou úseky na úvodní stránce, podstránky zůstanou skoro beze změny. Riziko je podobnost s konkurencí,
která je taky tmavá, odlišit se musí oranžovou, světlými sekcemi a ukázkami.

**Vlastní projekty:** Umai (recepty), Kire (koktejlové menu, dříve Drinky) a Koku (deník espressa, od 2026-12-28) na webu budou, i s větou „Vlastní projekty, které doma opravdu používáme.“
Interní Dokumenty (nabídky a smlouvy) by dobře ukázaly aplikaci na míru, ale chtěly by snímky s vymyšlenými daty.
Weby pro jiné organizace a nabídky klientům se bez jejich souhlasu neukazují.

## 3. Cílová podoba

### Pořadí a barvy

Pole se střídají světlé a tmavé, oranžová je na začátku, uprostřed a na konci. Krémové a levandulové pole mizí.

| # | Sekce | Pole | Co je vidět |
|---|---|---|---|
| 1 | Hero | Ink, dole Signal Deep | Stolní počítač a telefon, plošná kresba |
| 2 | Diář a kalendář | švestková `#38252A` | Hlavní scéna, na konci výsledek a odkaz na web a celý příběh |
| 3 | Web se jménem firmy | Mist | Tři obory, název firmy, náhled na počítači i telefonu |
| 4 | Nabídka | Signal Deep | Návrh zdarma a odkaz na dotazník |
| 5 | CareTracker | tmavě fialová `#3F2350` | Zápis úkonu v mobilu vedle hotového výkazu, ne celá nástěnka |
| 6 | Vlastní projekty | Mist | Umai, Kire a Koku, každý ve své barvě a s vlastním logem |
| 7 | Služby a ceny | Ink | Tři služby, web s rezervacemi má největší váhu |
| 8 | O mně | Mist | Portrét a tři krátké body |
| 9 | Postup a otázky | White | Čtyři kroky, všech osm otázek |
| 10 | Kontakt | Signal Deep | Bílý formulář, tmavé tlačítko |
| 11 | Patička | Ink | Logo v negativu |

Proti návrhu je web se jménem firmy hned za diářem, protože truhlář by k němu na mobilu nedojel.
CareTracker se představí obecněji („zapíšete v terénu, výkaz se vyplní sám“), aby se v něm poznala i servisní firma.

### Zařízení kolem snímků

- **2D místo 3D** (potvrzeno). 3D z verze 3 je propracované, ale k plochým barvám webu nesedí a odvádí pozornost od ukázek.
- Vlastní kresba v SVG: stolní počítač ve stylu iMacu (tenký rámeček, brada, stojan) a telefon s výřezem ve tvaru pilulky.
  Bez loga, názvu výrobku a cizích obrázků. Vzhled jen připomíná, nekopíruje: [pravidla Applu](https://developer.apple.com/app-store/marketing/guidelines/)
  jsou k napodobeninám výrobků přísná.
- Komponenty `Desktop.astro` a `Phone.astro` společné pro hero, ukázkové weby, rezervaci i vlastní projekty. Bez naklánění a bez skriptu.

### Návrh zdarma

1. Zájemce projde konzultací, nebo vyplní krátký dotazník: co firma dělá, co má web přinést, odkaz na současný web nebo sociální sítě, co se mu líbí.
2. Michal připraví návrh úvodní stránky. Když se nelíbí, nic se neplatí.
3. Teprve pak přijde nabídka s cenou, záloha a vývoj.

Aby se nabídka dala dlouhodobě plnit, platí tyto hranice (Michal potvrdil 26. 12. 2026):

- jen vzhled úvodní stránky, jedna varianta, bez kódu a bez podstránek
- bez připomínkových kol, úpravy až po objednání
- u aplikací místo návrhu rozbor jednoho postupu ve firmě
- na webu žádný termín, dokud nebude vyzkoušené, kolik práce návrh zabere

Sleva 15 % pro první tři klienty je samostatná nabídka. Zůstane menším písmem u služeb, ne v oranžovém pruhu.

### Scéna s diářem

List diáře se **fyzicky otočí** a pod ním je hotový kalendář. Nic se neprolíná, takže je čitelný každý mezistav.

1. **Dřív:** list s kroužkovou vazbou, předtištěné dny, zápisy na linkách, škrtance, „tel.?“.
2. **Dnes:** list se při scrollu zvedne od spodní hrany a překlopí nahoru. Pod ním jsou ti samí lidé v kalendáři podle skutečné aplikace.
3. **Zákazník se objednává:** kalendář ustoupí a ztmavne, velký telefon je hlavní. Je vidět výběr 17:00, klepnutí a „Rezervace potvrzena“.
4. **Kalendář:** telefon se zmenší a odsune, hlavní je zase kalendář. Naskočí v něm nová karta a s ní oznámení „Nová rezervace“,
   které aplikace při rezervaci opravdu posílá (web push).
   Data podle skutečného snímku: Lenka Dvořáková, pátek 17:00–17:45.

| Parametr (k odladění) | Desktop | Telefon |
|---|---|---|
| Výška scény | 480svh | 480svh |
| Otočení listu | 6–32 % | 6–32 % |
| Text „Dnes“ | 28 % | 28 % |
| Objednávání v telefonu | 48 % | 48 % (panel) |
| Potvrzení | 61 % | panel zůstává |
| Termín v kalendáři | 72 % | 72 % |
| Oznámení | 81 % | 81 % |

- Otočení i kroky 3 a 4 řídí scroll, aby se objednání nedalo přehlédnout. Uvnitř kroku běží krátké animace v čase.
- Na mobilu a tabletu je potvrzení v panelu (z verze 3 vyhovuje), na mobilu jen jeden den. Oznámení se tam přidá, pokud nezakryje novou kartu.
- Každá karta ukazuje jméno a službu na všech šířkách. V úzkém sloupci se vynechá čas, ne služba.
- Statická podoba (list nad kalendářem) platí bez JavaScriptu, při `prefers-reduced-motion`
  a v okně nižším než 40 em (640 px), na telefonu než 32 em (512 px). Safari na iPhonu má s lištami jen 550–630 px.
- Pod 1024 px se list neotáčí, ale odtrhne: uvolní se u levého rohu a odjede šikmo doleva dolů. Otočený list by na mobilu zmizel uprostřed obrazovky.
- Text slibuje jen to, co je vidět. Větu „místo i kontakt“ vypustit.

### Responzivita

| Šířka | Hero | Diář | Web se jménem firmy |
|---|---|---|---|
| do 599 | nadpis na 3 řádky, web a telefon pod textem | text nahoře, jeden den | telefon na šířku, přepínač Telefon / Počítač |
| 600–899 | tlačítka vedle sebe | text nad kalendářem, 5 dní | počítač přes šířku, telefon v rohu |
| 900–1199 | nadpis na 2 řádky | dva sloupce 1 : 2 | vedle sebe, telefon aspoň 220 px |
| od 1200 | plné rozložení | plné rozložení | plné rozložení |

- Hlavička je plný pruh (původní plovoucí pilulka k novému vzhledu neseděla), který přebírá barvu sekce pod sebou včetně loga a tlačítka; mimo barevné sekce je tmavá. Na počítači jsou odkazy uprostřed, vpravo jazyk a Kontakt. Aktivní sekci značí tečka za názvem odkazu. Mobilní menu otevírá tři tečky (poslední oranžová jako v logu), které se složí do křížku. Je to panel, který se vysune z hlavičky přes ztmavenou stránku: odkazy (tečka loga za aktivní sekcí), Kontakt a jazyk. Menu přes celou obrazovku s oranžovou částí se zkusilo a zamítlo.
- Velikosti v `rem`, stránka musí obstát při 200 % textu. Kroky spolupráce na 600–1199 px 2 × 2.
- Nic podstatného se na mobilu neskrývá bez náhrady.

### Texty

Výchozí bod, konečné znění schvaluje Michal v úkolu 3.

| Místo | Text |
|---|---|
| Hero, nadpis | Weby a aplikace pro firmy a živnostníky |
| Hero, podtitul | Aby vás zákazníci našli, objednali se sami a vy měli míň papírování. Z Plzeňska pro celou ČR. |
| Diář, nadpis | Zákazníci se objednají sami |
| Diář, věty | Dřív: diář, škrtance a chybějící čísla. / Dnes: každý termín na svém místě. / Zákazník se objedná třeba večer z gauče. |
| Web se jménem firmy | Jak by mohl vypadat váš web? Vyberte obor a napište název firmy. Jsou to ukázky, ne skutečné zakázky. |
| Nabídka | Nejdřív uvidíte návrh, pak se rozhodnete. Po krátké konzultaci nebo dotazníku vám připravím návrh úvodní stránky zdarma. Nelíbí se? Nic neplatíte. |
| CareTracker | Výkaz se vyplní sám. Zapíšete práci v mobilu, měsíční výkaz vznikne sám. Moje vlastní aplikace, zatím ve vývoji. |
| O mně | Jednáte přímo se mnou. Web nebo aplikaci navrhnu, naprogramuji i spustím sám. |
| Kroky | Probereme to / Uvidíte návrh a cenu / Stavím, vy koukáte / Spustím a zaučím |

- Každá sekce mimo otázky: nadpis, nejvýš dvě krátké věty a obraz.
- Do otázek přidat „Co když onemocníte nebo skončíte?“ (odpověď musí dodat Michal) a krátkou větu o AI.
- Nevypustit podmínky: souhlas s ukázkou u slevy 15 %, cena víceprací, hosting aplikací vychází dráž, úpravy v ceně jen v domluveném rozsahu.
- První místo na Googlu před spuštěním znovu ověřit.

## 4. Úkoly

Potvrzeno: úkoly 2 až 5 a 7 na jedné větvi `feat/homepage-redesign`, úpravy se ladí na lokálním náhledu a do `main` jde jeden PR,
až bude celek hotový. Živý web tak nebude napůl předělaný. Úkoly 1 a 6 můžou jít samostatně z aktuálního `main`.
Texty vždy v `cs.ts` i `en.ts`.

### Úkol 0: Klikací návrh

- [x] Hero a jedna podstránka v tmavé i světlé verzi, aby šlo rozhodnout R4.
- [x] Upravit klikací návrh podle oddílu 3: nové pořadí a barvy, scéna s otočením listu, čtyři rozložení, nové texty.
- [x] Verze 3: služby v kalendáři, nové potvrzení rezervace, tři odlišné ukázkové weby, 3D zařízení.
- [x] Snímky v Chromiu: 320, 390, 600, 768, 1024, 1280 × 650, 1440, 1920, 844 × 390.
- [ ] Otáčení vyzkoušet na skutečném telefonu, ideálně i na levnějším Androidu.
- [x] Michal schválil směr. Další úpravy se dělají na webu, ne v klikacím návrhu.
- [ ] Doporučeno: ukázat návrh a konkurenci 3–5 lidem mimo obor. „Co ten člověk nabízí? Komu byste zavolali a proč?“

### Úkol 1: Vysvětlit ceny na kartách

**Soubory:** `ServiceCard.astro`, `src/i18n/cs.ts`, `src/i18n/en.ts`

- [x] Nad body popisek, např. „Co může zahrnovat“, a věta „Cena záleží na rozsahu, základ a příplatky ukáže kalkulačka.“
- [x] Body, ceny ani kalkulačka se nemění.

Drobnost, může jít hned a nezávisle na přestavbě.

**Poznámky k provedení:** nad body je „Co může zahrnovat“, věta pod nadpisem sekce je „Cena záleží na rozsahu a přesně ji znáte dřív, než začnu.“ Popisy služeb jsou zkrácené, body a ceny beze změny.

### Úkol 2: Jedno téma a barevná pole

**Smazat:** `ThemeScript.astro`, `ThemeToggle.astro`, `src/lib/theme.ts` a test, `scripts/verify-theme-script.mjs`

**Upravit:** `global.css`, `BaseLayout.astro`, `Footer.astro`, `Section.astro`, `logo-symbols.ts`, `Logo.astro`, `Contact.astro`
(Turnstile), `package.json` (`verify:dist`), slovníky (popisek přepínače, zmínka v ochraně údajů)

- [x] Výchozí jsou dnešní tmavé hodnoty. Tokeny `--theme-*` zůstávají a pole je jen přepíše přes `data-field="mist | white | orange"`, takže se komponenty uvnitř nemění.
- [x] Pole jde přes celou šířku okna, obsah drží osu stránky, žádný vodorovný posuvník.
- [x] Barva focusu podle pole, kontrast aspoň 3 : 1 (v návrhu na světlém vyšlo jen 2,1–2,9).
- [x] Logo v negativu na tmavém poli, plovoucí hlavička čitelná nad všemi poli.
- [x] Ověřit podstránky, 404, galerii a `theme-color`. Kontrola CSP po odebrání skriptu projde.
- [x] `brand/README.md`: § 2 (oranžová jako pole), § 6 (jedno téma). Švestková a fialová se doplní s jejich sekcemi.

Poznámky k provedení:

- Základ (Ink) nemá atribut, pole ho jen přepisují. Švestková a fialová přibudou až se sekcemi, které je použijí (úkoly 3 a 4).
- Pole přes celou šířku dělá utilita `full-bleed` (stín a `clip-path`), takže obsah zůstal v kontejneru stránky.
- Pořadí sekcí i menu je už nové: projekty jsou před službami. Oranžové pole kontaktu je i na stránce kalkulačky.
- Patička je Ink jako základ webu.

### Úkol 3: Skladba a texty

**Soubory:** `HomePage.astro`, `sections/*`, `sections.ts`, `structured-data.ts` (jen kontrola), slovníky

- [x] Nové pořadí, pole a texty podle oddílu 3. Diář zatím ve statické podobě, web se jménem firmy se přidá až v úkolu 5.
- [x] Hero: velký nadpis, pod ním podtitul s tlačítky, zařízení stojí na oranžovém pruhu.
- [x] Nadpis v hero se při příchodu na web napíše po písmenech, jen v CSS (`src/lib/typing.ts` počítá časy). Návrat z podstránky pozná skript podle `document.referrer`, do prohlížeče se nic neukládá.
- [x] CareTracker, O mně, postup a kontakt podle tabulky polí. Svislé mezery zhruba o třetinu menší než v návrhu.
- [x] Pořadí v menu odpovídá pořadí na stránce, kotvy a tečka v menu fungují.
- [x] Odkazy na případové studie a kalkulačku zůstávají.
- [x] Komponenty `Desktop.astro` a `Phone.astro` podle oddílu „Zařízení kolem snímků“. Kreslené v CSS, protože obsah obrazovky je HTML a zaoblení se škáluje s šířkou.
- [x] Obrázky přes `astro:assets` se `sizes`, přednostně se načítá jen hlavní obrázek v hero.

**Poznámky k provedení:**

- Odkaz „Projekty“ vede na obal kolem částí 2 až 6 (`#projects` v `HomePage.astro`), takže začíná diářem a tečka v menu svítí po celou dobu.
- Zmizely karty projektů, časová osa spolupráce, „Proč já“ a „Na čem si zakládám“. S kartami i příznak `featured`.
- AI je zmíněná v otázce na technologie. Na zprávy se odpovídá do 24 hodin. „Co když onemocníte nebo skončíte?“ čeká na Michalovu odpověď.

### Úkol 4: Scéna s diářem

**Nové soubory:** `sections/BookingScene.astro`, `src/lib/diary.ts` a `diary.test.ts`

- [x] Data termínů a výpočet pozic v `diary.ts`. Testy: pozice podle času, termíny se nepřekrývají, nová rezervace padne do volného místa.
- [x] Diář i kalendář se vykreslí při buildu. Čtečce se scéna popíše jednou větou, vnitřek je skrytý.
- [x] Otočení i kroky řídí malý skript podle posunutí (`getSceneState`), ne scroll timeline: funguje ve všech prohlížečích, jde i pozpátku a dá se testovat. O tom, jestli scéna běží, rozhoduje jen CSS.
- [x] Objednání: velký telefon, potvrzení, přesun pozornosti na kalendář, nová karta a oznámení. Animuje se jen `transform` a `opacity`.
- [x] Jména v kartách nejsou nikdy uříznutá a oznámení nezakrývá novou kartu.
- [x] Rukopisné písmo hostované u nás, jen potřebné znaky, s licencí.

Poznámky k provedení:

- Vzorová data ve scéně jsou česky i v anglické verzi, stejně jako snímky z aplikace.
- Přibyla čtvrtá věta („Vy dostanete upozornění a termín už máte v kalendáři.“), schvaluje Michal.
- Sekce Vybrané projekty zatím zůstává pod scénou i s kartou Nohou v cajku. Nahradí ji CareTracker a vlastní projekty.
- Trhání na levném Androidu ověřit na skutečném telefonu (úkol 7).

### Úkol 5: Web se jménem firmy

**Nové soubory:** `sections/ConceptPreview.astro`, `src/content/concepts.yaml` a schéma

- [x] Tři obory s **různým rozložením**, ne jen barvami: truhlář (velký nadpis a fotka práce), elektrikář (výzva k zavolání a přehled služeb), kavárna (název podniku přes celou fotku a lístek s cenami, **bez oblouku**, obyčejný obdélníkový lístek).
- [x] Všechny se vykreslí při buildu, JavaScript jen přepíná a vkládá název jako text (`textContent`). Bez JavaScriptu je vidět první obor a ovládání se skryje.
- [x] Název se nikam neposílá ani neukládá. Dlouhý název se zalomí.
- [x] Truhlář dostane světlou fotku hotového nábytku a text na plné ploše. Přednost mají Michalovy vlastní fotky, jinak volná licence s uvedením autora.
- [x] Fotky a písma se načtou, až když jsou potřeba.

**Poznámky k provedení:**

- `SampleSites.astro` a `components/samples/`. Texty jsou ve slovnících, ne v `concepts.yaml`: každá ukázka má jiné rozložení i jiné údaje, takže společné schéma by nic nehlídalo.
- Na telefonu se obrazovka zastaví na výběru oboru, názvu firmy a zařízeních: počítač přijede ze strany a telefon se zmenší do rohu (animace řízená posouváním jako u vlastních projektů). Bez podpory, v nízkém okně a při omezeném pohybu jsou zařízení pod sebou.
- Obor přepíná CSS (`:has()`), takže funguje i bez JavaScriptu. Skript jen vkládá název a bez něj je skryté jen pole pro název.
- Na mobilu je telefon a pod ním počítač místo přepínače Telefon / Počítač. O jedno ovládání méně.
- Autor se u fotek uvádět nemusí: [truhlář](https://www.pexels.com/photo/close-up-of-man-using-a-grinder-on-wood-5059649/) a [elektrikář](https://www.pexels.com/photo/electrician-fixing-an-opened-switchboard-257736/) jsou z Pexels (vybral Michal), káva z WordPress Photo Directory (CC0).

### Úkol 6: Dotazník k návrhu zdarma

**Soubory:** `sections/Contact.astro`, `src/actions/`, `src/lib/contact/`, slovníky včetně ochrany údajů

- [x] Rozšířit současný formulář, ne stavět druhý: při zájmu o návrh se ukážou dvě až tři nepovinné otázky navíc.
- [x] Nejdřív testy validace a obsahu e-mailu. Funguje stejná ochrana proti spamu.
- [x] Oranžový pruh vede do formuláře s předvybraným návrhem zdarma.

Pruh se smí nasadit i před dotazníkem, do té doby vede na konzultaci a text dotazník nezmiňuje.

**Poznámky k provedení:** zaškrtávací pole a dva volitelné odkazy. Co firma dělá a co má web přinést, patří do zprávy. Odkazy se do e-mailu dostanou jen se zaškrtnutým návrhem.

### Úkol 7: Dokončení

- [x] Hlavní spec: struktura stránky, témata, seznam klientského JavaScriptu. Starší spec označit jako nahrazený.
- [x] Smazat nepoužité texty, komponenty a obrázky.
- [x] Poukaz s kontaktem není na úvodní stránce (R3), případová studie se nemění.

### Úkol 8: Dolaďování podle návrhu

- [x] Z návrhu převzaté velikosti textu, tlačítka, zaoblené rohy, nadpis vlevo a úvodní text vpravo, karty služeb, časté otázky a kontakt ve dvou sloupcích.
- [x] Karty služeb mají odrážky. Web s rezervacemi je hlavní produkt, proto stojí první přes celou šířku se snímkem kalendáře. Na telefonu se karta zastaví, nadpis s cenou stojí a zbytek pod nimi odjede, když se nevejde. Po krátké pauze přes ni vyjede další zespodu.
- [x] Tři nové ukázkové weby: truhlář (Marcellus, světle šedozelená), elektrikář (Barlow Condensed, žlutá), kavárna (Gloock, fotka přes celou obrazovku).
  Název kavárny se zvětší podle délky (`getNameFit`), na telefonu stojí na ztmaveném spodku fotky.
- [x] Scéna s diářem: výška nejvýš 44 rem, text stojí uprostřed a na konci uhne jen o místo pro telefon. Každý krok včetně oznámení závisí jen na scrollu, takže ho nejde přeskočit.
- [x] Umai, Kire a Koku se na telefonu střídají při scrollu (CSS scroll-driven animace). Prohlížeče bez podpory je ukážou pod sebou.
- [x] V hero je na počítači Nohy v cajku a na telefonu CareTracker. Prohazování ukázek tlačítkem se zkusilo a zamítlo. Tečka v menu zůstává u „Jak to probíhá“ i na častých otázkách. Ceník před vlastními projekty se zkusil a zamítl, projekty mají zůstat pohromadě. Kroky spolupráce mají místo ikon tečku značky.
- [x] Fotky v ukázkách jsou z Pexels (13689950, 6933769, 41341080, 5059649, 257736), ramen na snímku Umai taky (31393444), licence nevyžaduje uvedení autora.

## 5. Hotovo, když

- `check`, `lint`, `format:check`, `test`, `build` a `verify:dist` projdou.
- Žádný vodorovný posuvník ani uříznutý text od 320 do 1920 px, při výšce 390 px a při 200 % textu.
- Celou stránku lze projít klávesnicí s viditelným focusem.
- Bez JavaScriptu a s omezeným pohybem je vidět všechen obsah.
- Chrome, Safari a Firefox, z toho Safari na skutečném iPhonu.
- Lighthouse na mobilu aspoň 95 ve všech kategoriích. Návrh ho změřený nemá, jen LCP 2,0 s a CLS 0,02 v emulaci.
- Česká i anglická verze mají stejný obsah.

## 6. Rizika

| Riziko | Co s tím |
|---|---|
| Otáčení listu se na slabším telefonu trhá | Ověřit v úkolu 0, náhradou je vysunutí nahoru |
| Přibydou fotky, písma a skript a klesne rychlost | Měřit po každém PR |
| Ukázky se jménem firmy vypadají jako skutečné zakázky | Popisek přímo u ukázky, ne jen v patičce |
| Návrhy zdarma zaberou moc času | Hranice nabídky z oddílu 3, po prvních pěti vyhodnotit |
| Dlouhá větev se rozejde s `main` | Průběžně rebase, menší úpravy mimo přestavbu držet bokem |
