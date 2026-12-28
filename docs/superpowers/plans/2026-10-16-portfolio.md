# Portfolio web – implementační plán

> **Režim provedení:** od 24. 10. 2026 implementuje Claude, Michal dělá review. Mentor režim (kostry a rady místo implementace) jen na vyžádání (`/mentor`).
> Plán záměrně neobsahuje kód: u každého kroku je *co* a *kde*, u testů *co ověřují*. Signatury v TS nebo kostry
> testů doplní Claude na vyžádání. Kroky používají checkboxy (`- [ ]`) pro sledování postupu.

**Cíl:** Dvojjazyčný (CZ/EN) prezentační web, přes který Michal nabízí tvorbu webů a aplikací malým firmám.

**Architektura:** Astro se statickým předrenderováním všech stránek; jediná serverová část je Astro Action kontaktního
formuláře běžící jako Vercel Function. i18n přes vestavěný routing Astra + vlastní mapu přeložených cest. Obsah
v content collections, UI texty ve typovaných slovnících.

**Tech stack:** Astro, `@astrojs/vercel`, `@astrojs/mdx`, `@astrojs/sitemap`, Tailwind CSS v4 (Vite plugin),
Zod (`astro/zod`), Resend, Cloudflare Turnstile, Vitest, ESLint, Prettier + `prettier-plugin-astro`.

**Spec:** `docs/superpowers/specs/2026-10-16-portfolio-design.md`
**Issues:** úkoly 5–11 a otevřené body jsou GitHub issues `michroucka/portfolio`, texty v `docs/superpowers/issues.md`
**Značka:** `brand/README.md`, `brand/brand-board.html`

## Globální omezení

- `defaultLocale: "cs"`, `locales: ["cs", "en"]`, `prefixDefaultLocale: false`; žádný automatický redirect podle jazyka.
- Přeložené cesty: `/` ↔ `/en/`, `/projekty/[slug]` ↔ `/en/projects/[slug]`, `/ochrana-osobnich-udaju` ↔ `/en/privacy`.
- Odkazy nikdy ručně skládanými stringy – vždy přes mapu cest / `getRelativeLocaleUrl`.
- Komponenty `.astro`, žádný React ani UI knihovna. Klientský JS jen: kontaktní formulář (odeslání + Turnstile), mobilní menu, přepínač tématu, galerie (lightbox), časová osa spolupráce a odhalování obsahu při scrollu.
- Barvy jen z palety: Ink `#0E0F11`, Graphite `#1B1D21`, Paper `#F5F3EE`, Ash `#A09F99`, Ash Deep `#64635E`,
  Signal `#FF6A3D`, Signal Deep `#C2410C`, Signal Light `#FF7F57` / Signal Dark `#9A3412` (hover CTA), Mist `#F3F4F4` (pozadí světlého), White `#FFFFFF` (plocha ve světlém),
  Slate `#5C5F63` (vedlejší text ve světlém), Line `#2A2D32` / Line Light `#D9DBDC` (okraje). Paper a Ash Deep patří
  ve světlém jen do loga a tisku. Signal na světlém se nepoužívá. Okraje formulářových polí Ash / Slate (≥ 3 : 1).
- Písmo: Archivo (variabilní, osy `wdth`, `wght`), self-hosted, `font-display: swap`; nadpisy `wdth` 125, text `wdth` 100.
- Téma: výchozí tmavé, světlé podle `prefers-color-scheme`, ruční přepínač v patičce.
- Logo: tmavé téma → `brand/logo/*-negative.svg`, světlé → `*-positive.svg`.
- Obrázky jen přes `astro:assets`. Lighthouse ≥ 95 (mobil) ve všech kategoriích.
- TypeScript strict; `astro check`, lint a testy musí projít před každým commitem do `main`.

## Na co se zaměřit při review (není pokryto „šťastnou cestou“)

1. **Odeslání formuláře bez JS / bez Turnstile tokenu** → uživatel uvidí srozumitelnou chybu s odkazem na e-mail, ne pád ani prázdnou stránku. *(test v Úkolu 8)*
2. **Bliknutí špatného tématu při načtení** (uživatel má světlý systém nebo ručně zvolené světlé téma) → stránka se rovnou vykreslí ve správném tématu. *(test v Úkolu 2 + ruční kontrola)*
3. **Lomítko na konci URL** (`/en` vs `/en/`, `/projekty/x` vs `/projekty/x/`) → jedna kanonická podoba; canonical, hreflang i odkazy z mapy cest ji používají shodně. *(test v Úkolu 3)*
4. **Vstup s diakritikou, mezerami a velkými písmeny** (`  Jiří Šťastný `, `Jana@Example.CZ`) → po chybě jiného pole se hodnoty vrátí do formuláře beze změny; e-mail projde validací po oříznutí mezer. *(test v Úkolu 8)*
5. **Selhání Resend API** (síť, neplatný klíč) → obecná chyba + fallback „napište mi přímo na e-mail“, žádný únik detailu chyby do HTML. *(test v Úkolu 8)*

---

### Úkol 1: Repozitář, kostra projektu a nástroje

**Stav:** hotovo – PR #1

**Soubory:** vytvořit kostru Astra v kořeni `portfolio/`, `.gitignore`, `.prettierrc`, `eslint.config.js`,
`vitest.config.ts`, `.github/workflows/ci.yml`.

- [x] `git init`, první commit se stávajícím `docs/` a `brand/` (předtím zkontroluj `.gitignore` – `.DS_Store`, `.idea/`, `node_modules/`, `dist/`, `.vercel/`, `.env*`).
- [x] Vytvoř Astro projekt (`npm create astro@latest`, šablona „minimal“, TypeScript **strict**) do existující složky.
- [x] Přidej integrace `@astrojs/mdx`, `@astrojs/sitemap` a Tailwind v4 přes `npx astro add` (Tailwind se v Astru přidává jako Vite plugin). Docs: https://docs.astro.build/en/guides/styling/#tailwind
- [x] Nastav Prettier + `prettier-plugin-astro`, ESLint s `eslint-plugin-astro`.
- [x] Nastav Vitest přes `getViteConfig` z `astro/config` (https://docs.astro.build/en/guides/testing/#vitest). Napiš jeden triviální test, ať vidíš, že běh funguje.
- [x] Skripty v `package.json`: `dev`, `build`, `preview`, `check` (`astro check`), `lint`, `format`, `test`.
- [x] CI workflow: na každý PR spustit `check`, `lint`, `test`, `build`.
- [x] **Ověření:** `npm run check && npm run lint && npm test && npm run build` projde.
- [x] Commit: `chore: scaffold Astro project with tooling and CI`

### Úkol 2: Design tokeny, písmo a témata

**Stav:** hotovo – PR #3 (plocha a okraje pro světlé téma: PR #2)

**Soubory:** `src/styles/global.css`, `public/fonts/` (Archivo woff2 + `OFL.txt`), `src/lib/theme.ts`,
`src/lib/theme.test.ts`, `src/components/ThemeScript.astro`, `src/components/ThemeToggle.astro`.

**Produkuje:** CSS tokeny barev a písma pro obě témata; funkci, která z uloženého výběru a systémové preference určí téma;
přepínač tématu.

- [x] Test `theme.test.ts` – funkce pro určení tématu:
  - bez uložené volby a se systémovou preferencí tmavou → `dark`
  - bez uložené volby a se systémovou preferencí světlou → `light`
  - uložená volba `dark` přebije světlý systém → `dark` (a obráceně)
  - neplatná uložená hodnota (např. `"blue"`) se ignoruje → rozhoduje systém
- [x] Spusť test, ověř, že selže.
- [x] Implementuj funkci v `src/lib/theme.ts` (vstup: uložená hodnota nebo nic + boolean „systém chce světlé“; výstup: `"dark" | "light"`).
- [x] Test projde.
- [x] Tokeny v `global.css` přes `@theme` (https://tailwindcss.com/docs/theme): sémantické názvy (pozadí, plocha, text, text vedlejší, akcent), hodnoty pro tmavé téma jako výchozí, přepsání pro světlé přes atribut na `<html>` (např. `data-theme="light"`). Hodnoty viz `brand/README.md` § 2.
- [x] `@font-face` pro Archivo z `public/fonts/` s rozsahy os `wdth 62 125` a `wght 100 900`, `font-display: swap`. Zvaž subset na latin + latin-ext.
- [x] `ThemeScript.astro`: malý **inline** skript v `<head>`, který před prvním vykreslením nastaví atribut tématu (jinak hrozí bliknutí – viz Review bod 2). Musí používat stejnou logiku jako `theme.ts`.
- [x] `ThemeToggle.astro`: tlačítko (s přístupným popiskem v obou jazycích), které přepne téma a uloží volbu do `localStorage` (obal do `try/catch`).
- [x] **Ověření:** dočasná testovací stránka – přepni systém na světlý, obnov stránku: žádné bliknutí tmavé; přepínač funguje a přežije reload.
- [x] Commit: `feat: design tokens, self-hosted Archivo and theme switching`

### Úkol 3: i18n jádro – konfigurace, slovníky, mapa cest

**Stav:** hotovo – PR #4

**Soubory:** `astro.config.mjs`, `src/i18n/cs.ts`, `src/i18n/en.ts`, `src/i18n/index.ts`, `src/i18n/routes.ts`,
`src/i18n/routes.test.ts`.

**Produkuje:**
- typ jazyka (`"cs" | "en"`) a seznam jazyků,
- funkci, která vrátí slovník pro jazyk,
- mapu logických stránek (`home`, `project`, `privacy`) → cesta v každém jazyce,
- funkci „cesta pro stránku v jazyce“ (stránka, jazyk, volitelné parametry jako `slug`) → řetězec,
- funkci „alternativy“ (stránka, parametry) → cesta pro každý jazyk; ji používá přepínač jazyka i `hreflang`.

- [x] V `astro.config.mjs` nastav `i18n` podle Globálních omezení a `trailingSlash` na jednu hodnotu (rozhodni `always` nebo `never` a drž se jí – Review bod 3). `site` zatím placeholder.
- [x] `cs.ts` jako zdroj pravdy; `en.ts` typově vázaný na tvar `cs.ts`, aby chybějící klíč byl chyba TypeScriptu. Zatím jen klíče pro navigaci a patičku.
- [x] Testy `routes.test.ts`:
  - `home` → `/` (cs) a `/en/` (en)
  - `project` se slugem `nohy-v-cajku` → `/projekty/nohy-v-cajku/` a `/en/projects/nohy-v-cajku/` (koncové lomítko podle tvé volby)
  - `privacy` → `/ochrana-osobnich-udaju/` a `/en/privacy/`
  - alternativy pro `project` vrátí obě cesty se stejným slugem
  - `project` bez slugu → vyhodí chybu (ne tichý řetězec `undefined`)
  - každá vrácená cesta končí lomítkem podle zvolené konvence (Review bod 3)
- [x] Spusť testy, ověř, že selžou.
- [x] Implementuj `routes.ts` (pro výchozí jazyk můžeš stavět na `getRelativeLocaleUrl` z `astro:i18n`; vlastní mapa řeší přeložené segmenty).
- [x] Testy projdou, `astro check` projde.
- [x] Commit: `feat: i18n config, typed dictionaries and translated route map`

### Úkol 4: Layout, hlavička, patička, SEO hlava, 404

**Stav:** hotovo – PR #5

**Soubory:** `src/layouts/BaseLayout.astro`, `src/components/Seo.astro`, `src/components/Header.astro`,
`src/components/LanguageSwitcher.astro`, `src/components/Logo.astro`, `src/components/Footer.astro`,
`src/pages/index.astro`, `src/pages/en/index.astro`, `src/pages/404.astro`, `src/components/pages/HomePage.astro`.

**Konzumuje:** tokeny a `ThemeScript`/`ThemeToggle` (Úkol 2), slovníky a mapu cest (Úkol 3).

- [x] `BaseLayout` přijímá jazyk, titulek, popis, logickou stránku + parametry (kvůli alternativám) a volitelný OG obrázek. Nastaví `lang` na `<html>`, vloží `ThemeScript`, skip link „Přeskočit na obsah“, `Header`, `<main id="…">`, `Footer`.
- [x] `Seo.astro`: `<title>`, `meta description`, `canonical`, `hreflang` pro oba jazyky + `x-default` → CZ, Open Graph (`og:title`, `og:description`, `og:image`, `og:locale`). Docs: https://developers.google.com/search/docs/specialty/international/localized-versions
- [x] `Logo.astro`: inline SVG z `brand/logo/` – negativ pro tmavé, pozitiv pro světlé téma (přepínání přes CSS podle atributu tématu, ne přes JS). Přístupný název „Michal Roučka“.
- [x] `LanguageSwitcher`: obyčejné odkazy z funkce alternativ, aktuální jazyk označený `aria-current`.
- [x] `Header`: logo (odkaz na home v aktuálním jazyce), navigace na sekce homepage (kotvy), přepínač jazyka, mobilní menu (`<details>` nebo malý skript).
- [x] `Footer`: kontakt, odkaz na GDPR stránku, `ThemeToggle`, místo pro IČO (zatím skryté / prázdné).
- [x] Tenké stránky `index.astro` a `en/index.astro` – jen určí jazyk a vykreslí `HomePage` (zatím jen nadpis).
- [x] `404.astro` – jednoduchá dvojjazyčná stránka s odkazem domů v obou jazycích.
- [x] Favicon a ikony: zkopíruj `brand/web/*` do `public/` a obsah `head-snippet.html` vlož do layoutu.
- [x] **Ověření:** `npm run build`, v `dist/` zkontroluj u `/` i `/en/`: správné `lang`, canonical a hreflang ukazují na sebe navzájem, přepínač vede na protějšek. Klávesnicí projdi hlavičku (viditelný focus, skip link funguje).
- [x] Commit: `feat: base layout with SEO head, header, footer and 404`

**Poznámky k provedení** (větev `feat/layout`):

- *Rozhodnutí:*
  - Mobilní menu je `<dialog>` přes celou obrazovku (`showModal()` – fokus zůstane v menu, Escape zavře). Zavírací animace přes `transition-behavior: allow-discrete` na `display`/`overlay`; poloha a layout dialogu proto nesmí záviset na `[open]` (`fixed inset-0`, `flex-col` napořád, jen `open:flex`). Odkazy v menu naskakují postupně (`--index` + `transition-delay` jen při otevírání).
  - Ikona menu `MenuIcon.astro` je vlastní (dvě hranaté čáry, spodní kratší), morf do křížku jen přes CSS uvnitř otevřeného dialogu.
  - Přepínač jazyka: zkratky „CS · EN“ (ne vlajky), autonyma v `languageNames` (`i18n/index.ts`). Je v hlavičce (desktop, oddělený svislou čárou), v mobilním menu i v patičce. Bez `page` (404) se nevykreslí.
  - `page` je v `BaseLayout`/`Seo`/`Header`/`Footer` volitelné – bez něj žádný canonical/hreflang/`og:url`, přidá se `noindex`. Využívá 404.
  - Logo: `viewBox` oříznutý o ochrannou zónu (zarovnání s layoutem), ochrannou zónu drží odsazení `pageContainer`.
  - Rok v © je napevno (`siteDetails.launchYear`) – v © se píše rok prvního zveřejnění, nemusí se aktualizovat.
- *Nad rámec plánu:*
  - `src/lib/site.ts` – údaje o webu (e-mail, telefon, IČO, rok) a `pageContainer` (sdílený sloupec obsahu: `max-w-7xl` + vodorovný okraj; v úkolu 6 nahradil `pagePaddingX`).
  - Navigace v hlavičce se ukazuje od `lg` (1024 px), pod tím je hamburger: na `md` se nevešla (EN „About me“ se zalamoval, přepínač jazyka vyjel z obrazovky). Na `lg` má `text-base`, od `xl` `text-lg`.
  - Hlavička je `sticky` (větev `feat/sticky-header`): přes celou šířku, progresivní blur (4 vrstvy `backdrop-filter` s ubývajícím rozmazáním a maskou + postupně slábnoucí tónování, 4 rem pod hlavičku) – žádný okraj. Výška řádku hlavičky je token `--header-height` (4,75 rem): je to `min-height` hlavičky a používá ho `scroll-padding-top` na `html`, aby kotvy nezajely pod lištu. Auto-hide (schování při scrollu dolů) zatím ne: potřeboval by klientský JS. Blur jsem později odstranil, hlavička má plné pozadí (větev `feat/deslop-homepage`).
  - Typografická škála z manuálu (`--text-*` v `@theme`, výchozí velikosti Tailwindu vypnuté) – využije Úkol 6.
  - Utilita `link-underline` (podtržení přijede zleva, odjede doprava) pro navigaci, patičku a přepínač jazyka.
  - Logo v hlavičce je bez animace: hover efekt (tečka → blikající kurzor) byl odebrán (větev `feat/home-header-tweaks`), animace tečky zůstává jen pro hero (Úkol 9).
  - Patička přestavěná (větev `feat/404-and-footer`): logo a věta, sloupce Kontakt a Profily (`ProfileLinks` + ikony GitHub/LinkedIn ze `siteDetails.profiles`), pod čarou © a ochrana osobních údajů, právní údaje ze `siteDetails.legal` (skryté, dokud je #17 otevřené) a přepínače. Na mobilu je Kontakt s Profily vedle sebe ve flex řádku, od `lg` se obal rozpustí (`contents`) do třísloupcové mřížky. Logo v hlavičce je na mobilu `w-56`. Telefonní odkaz skládá sdílené `telHref()`. 404 má u odkazů zpět šipku (`icons/Arrow.astro` se směrem).

### Úkol 5: Content collections – služby a case studies

**Issue:** #7 · **Milestone:** Obsah a stránky

**Soubory:** `src/content.config.ts`, `src/content/services.yaml` (nebo JSON), `src/content/projects/cs/nohy-v-cajku.mdx`,
`src/content/projects/en/nohy-v-cajku.mdx`, `src/assets/projects/…` (cover a screenshoty), `src/lib/projects.ts`,
`src/lib/projects.test.ts`.

**Produkuje:** kolekce `services` a `projects`; funkci, která z kolekce vrátí projekty pro jazyk seřazené podle `order`
(volitelně jen `featured`); funkci, která ze seznamu záznamů najde slugy chybějící v některém jazyce.

- [x] Schéma `services` přesně podle spec § 5 (lokalizované `title`, `description`, `features`; `priceFrom` číslo; `order`). Pro jeden soubor s více záznamy použij `file()` loader. Docs: https://docs.astro.build/en/guides/content-collections/#built-in-loaders
- [x] Schéma `projects` podle spec § 5 (`cover` přes `image()`, `type` jako enum `web | web-app | app`, volitelné `liveUrl`, `demoUrl`, `repoUrl`, `testimonial`; `status` s výchozím `live`). `glob()` loader nad `projects/**/*.mdx`.
- [x] Testy `projects.test.ts` (na ručně sestavených záznamech, ne na skutečné kolekci):
  - z id `cs/nohy-v-cajku` se správně odvodí jazyk `cs` a slug `nohy-v-cajku`
  - pár `cs/x` + `en/x` → žádné chybějící slugy
  - jen `cs/x` → hlásí `x` jako chybějící v `en`
  - řazení podle `order` vzestupně; filtr `featured` vrátí jen označené
- [x] Spusť testy, selžou → implementuj `projects.ts` → projdou.
- [x] Kontrola párování při buildu: zavolej funkci hledání chybějících slugů tam, kde se generují stránky case studies (Úkol 7) a při nálezu vyhoď chybu s výčtem slugů.
- [x] Naplň `services.yaml` třemi službami (ceny zatím placeholder – spec § 10) a jednu case study v obou jazycích s kostrou problém → řešení → výsledek → screenshoty → technologie (texty mohou být zatím pracovní).
- [x] **Ověření:** `astro check` + `npm test` projdou; dočasně smaž EN soubor → build spadne se srozumitelnou hláškou; vrať zpět.
- [x] Commit: `feat: content collections for services and case studies`

**Poznámky k provedení** (větev `feat/content`):

- *Rozhodnutí:*
  - Lokalizované pole přes `z.record(z.enum(locales), …)` – v Zodu 4 vyžaduje všechny klíče, takže nový jazyk shodí build u každého chybějícího překladu.
  - `priceFrom` je kladné celé číslo, `order` celé číslo (spec § 5 upravena). `featured` má výchozí `false`, `liveUrl`/`demoUrl`/`repoUrl` validuje `z.url({ protocol: /^https?$/ })` – samotné `z.url()` pustí i `javascript:` nebo překlep `htps:`.
  - `parseProjectId` vyhodí chybu při neznámém jazyku, chybějícím jazyku nebo slugu i při víc než dvou segmentech (`cs/blog/x` – podsložka by jinak tiše vytvořila kolizi slugů). Hláška obsahuje celé id.
  - `getProjectsForLocale` určuje jazyk přes `parseProjectId` (pravidla pro id na jednom místě) a nemutuje vstup (`toSorted`).
  - Služby: prezentační web / web s rezervacemi / aplikace na míru (shodně se selectem formuláře, spec § 7). Ceny placeholder.
  - Case study bez `testimonial` (spec § 1: sekce Reference až při 2–3 zakázkách). Online rezervace a SMS jsou popsané jako spuštěné, ověří se v Úkolu 11.
  - Screenshoty adminu převzaté z `pedicure-web/docs/screenshots` (vzorová data). Cover je zatím `calendar.png`, nahradí ho screenshot veřejného webu (`home.png`, 1280×960 @2x) spolu s `home-phone.png` a `booking.png`.
- *Přesunuto do Úkolu 7:* kontrola párování při buildu a ověření „smaž EN soubor → build spadne“ – bez stránek case studies není kde `findMissingTranslations` volat.

### Úkol 6: Sekce homepage

**Issue:** #8 · **Milestone:** Obsah a stránky

**Soubory:** `src/components/sections/{Hero,Services,FeaturedProjects,Process,About,Contact}.astro`,
`src/components/cards/{ServiceCard,ProjectCard}.astro`, `src/components/pages/HomePage.astro`, doplnění slovníků.

**Konzumuje:** kolekce a pomocné funkce (Úkol 5), mapu cest (Úkol 3).

- [x] Komponenta pro **kulatou tečku značky** (`src/components/BrandDot.astro`): ne znak `.` z písma (ten je hranatý), ale prvek s kulatým tvarem v barvě akcentu, průměr ~0,23 em, přesně na účaří (`brand/README.md` § 4). Pro čtečky obrazovky musí věta pořád končit tečkou – rozmysli, jak (vizuálně skrytý text vs. `aria-hidden`).
- [x] `Hero`: nadpis jako celá věta zakončená `BrandDot`, podnadpis, CTA „Nezávazná konzultace“ (kotva na kontakt) a vedlejší CTA „Ukázky práce“.
- [x] `Services` + `ServiceCard`: data z kolekce, cena formátovaná podle jazyka (`Intl.NumberFormat`, „od 15 000 Kč“ / „from CZK 15,000“), věta „přesná cena po nezávazné konzultaci“. Pod kartami řádek „Potřebujete něco jiného? Pojďme se pobavit.“ s odkazem na kontakt – text ze slovníku, ne čtvrtý záznam v kolekci (nemá cenu ani `features`, rozbil by schéma). Čtvrtou kartu zamítnuto: překrývala by se s „Aplikací na míru“ a 3 + 1 se hůř skládá do mřížky.
- [x] `FeaturedProjects` + `ProjectCard`: jen `featured`, seřazené; cover přes `<Image>`; odkaz z mapy cest; štítek `type`.
- [x] `Process`: 6 kroků ze slovníku (konzultace → návrh → podklady → vývoj → spuštění → podpora).
- [x] `About`: krátký text, fotka přes `<Image>`, okolí Plzně.
- [x] `Contact`: zatím jen sekce s nadpisem a e-mailem/telefonem; formulář přijde v Úkolu 8.
- [x] Každá sekce má `id` pro kotvy z hlavičky a nadpis `<h2>`; na stránce je jediný `<h1>` (v Hero).
- [x] **Ověření:** obě jazykové verze homepage na mobilu (375 px) i desktopu, obě témata; žádný text natvrdo mimo slovník (zkontroluj EN verzi, jestli v ní nezůstala čeština).
- [x] Commit: `feat: homepage sections`

**Poznámky k provedení** (větev `feat/homepage`):

- *Rozhodnutí:*
  - `formatPrice` (`src/lib/price.ts`) formátuje přes `Intl.NumberFormat` s holým `cs` / `en` a výchozím `currencyDisplay`: angličtina nemá pro korunu symbol, takže vypíše „CZK“, kdežto `"code"` by v češtině ukázal „CZK“ místo „Kč“. V EN zůstávají koruny – fakturuje se v Kč a EN verze cílí na cizince podnikající v ČR.
  - Cena i s předponou „od“ / „from“ je ve `whitespace-nowrap`: nezlomitelné mezery z Intl nepokryjí mezeru za předponou ze šablony.
  - `BrandDot` obaluje poslední slovo nadpisu (slot + `whitespace-nowrap`), aby tečka nezůstala sama na novém řádku; čtečky dostanou `sr-only` tečku. Nadpis se dělí přes `splitLastWord` (`src/lib/text.ts`), takže slovník drží celou větu; nezlomitelná mezera není hranice slova.
  - `Section.astro` sjednocuje `<section id>` (typ `Section` ze `sections.ts`), `<h2>` a `aria-labelledby`. Šířka 125 a váha nadpisů jsou v `@layer base`, velikosti zůstávají v markupu.
  - Tlačítka jako utility `button` / `button-primary` / `button-secondary` v `global.css` (fungují na `<a>` i `<button>` pro úkol 8). Obrys sekundárního je Ash / Ash Deep – Line má na Ink jen ~1,4 : 1.
  - Karta projektu: odkazem je jen nadpis, `::after` ho roztáhne přes kartu. Cover má `alt=""`, název je hned vedle.
  - Obsah je omezený na `max-w-7xl` (1280 px): `pagePaddingX` nahradil `pageContainer` (`mx-auto w-full max-w-7xl px-6`) v hlavičce, mobilním menu, `<main>` i patičce. Okraj patičky zůstává přes celou šířku, kontejner je vnitřní `div`.
  - Fotka v About je `src/assets/about/portrait.jpg` (1600 px, zmenšený originál), texty sekcí byly pracovní, finální jsou z #15.
  - Kroky spolupráce tvoří časovou osu: od čísla vede čára k dalšímu číslu – na mobilu svisle po levém okraji, od `md` vodorovně ve dvou řadách po třech (šest v jedné řadě nechá textům málo místa). Čára na konci řady vybledne a další řada začíná krátkým náběhem v okraji stránky, takže osa působí souvisle. Poslední krok čáru nemá (větev `feat/branding-and-materials`).
  - Časovou osu jsem později předělal na svislou s ikonami: na mobilu čára po levém okraji, od `md` uprostřed a kroky se střídají vlevo a vpravo. Čára se při scrollu vybarvuje akcentem až do středu obrazovky a dosažené kroky (ikona, číslo, spojka) se obarví; při scrollu zpět se zase odbarví. Kroky jsou na kartách stejné výšky, takže ikony mají stejné rozestupy. Bez JavaScriptu a s `prefers-reduced-motion` je osa celá vybarvená. Odkazy na kotvy na stejné stránce scrollují plynule, skok na kotvu z jiné stránky zůstává okamžitý (větev `feat/process-timeline`).
  - Výplň čáry časové osy řídí CSS scroll-driven animace (`view-timeline` s insetem 50 % = střed obrazovky), takže na mobilu nezaostává za prstem; skript už jen obarvuje dosažené kroky. Prohlížeče bez `animation-timeline` (Firefox, Safari < 26) plní čáru skriptem jako dřív. Animace je zapsaná v longhands: minifikátor v buildu jinak spojí `animation` + `animation-timeline` do zkratky, kterou Chrome i Safari zahodí; hlídá to `scripts/verify-scroll-timelines.mjs` v `npm run verify:dist` (větev `feat/scroll-reveal`).
  - Číslování a karty jsem nakonec zrušil. Zůstala vybarvující se osa s ikonami vlevo od textu. Od `lg` je vlevo nadpis a pod ním krátký úvod (`intro` v `Section.astro`), vpravo osa, která začíná ve výšce úvodu.
  - Odhalování při scrollu: prvky s `data-reveal` (nadpisy sekcí, karty, bloky About, kroky časové osy, časté otázky, kontakt) při prvním vjetí do obrazovky jednou najedou – průhlednost + posun o 1 rem, 500 ms ease-out; co vjede najednou, naskakuje po 80 ms (nejvýš 4 kroky). Spouští je `IntersectionObserver` v `BaseLayout.astro`. Skryté jsou jen s atributem `data-reveal-ready`, který skript nastaví na `<html>`, takže když se JS nenačte, obsah je vidět; co je při načtení už na obrazovce, se neanimuje (bliklo by to). Skrývá se jen na `screen` (tisk ukáže vše), fokus z klávesnice prvek odhalí taky a s `prefers-reduced-motion` je bez animace. Na časové ose najíždí jen text, ikona zůstává na místě. Hero zůstává bez efektu (větev `feat/scroll-reveal`).
  - Pozadí hero (větev `feat/hero-grid`): mřížka čtyřcípých hvězd s rovnými hranami (buňka 4 rem, jedna hvězda na levém okraji obsahu). SVG je jen maska, barva je token Line (`#2A2D32` / `#DDD9D0`), takže se přepíná s tématem. Mizí ke všem okrajům a pod textem, na mobilu je slabší. Prohnutá hvězda ✦ zamítnuta – čte se jako ikona AI. Pravá strana hero zůstává pro velkou značku z úkolu 9. Mřížku jsem později odstranil (větev `feat/deslop-homepage`).
- *Otevřené:* odkaz z karty projektu vede na stránku case study, která vznikne až v úkolu 7.

### Úkol 7: Stránky case studies a MDX komponenty

**Issue:** #9 · **Milestone:** Obsah a stránky

**Soubory:** `src/pages/projekty/[slug].astro`, `src/pages/en/projects/[slug].astro`,
`src/components/pages/ProjectPage.astro`, `src/components/mdx/{Gallery,Quote}.astro`.

**Konzumuje:** kolekci `projects` a funkce z Úkolu 5, mapu cest z Úkolu 3.

- [x] Obě page obálky generují `getStaticPaths` jen z projektů svého jazyka a před tím spustí kontrolu párování (Úkol 5).
- [x] `ProjectPage`: titulek, typ, cover, tělo MDX (předej MDX komponenty `Gallery` a `Quote`), štítky technologií, odkazy `liveUrl`/`demoUrl`/`repoUrl` pokud existují, štítek „Ve vývoji“ u `status: in-development`, `testimonial` pokud existuje, CTA na kontakt.
- [x] SEO: titulek a popis z frontmatteru, `og:image` = cover, alternativy přes mapu cest s parametrem `slug`.
- [x] `Gallery`: mřížka obrázků přes `<Image>` s povinným `alt`. `Quote`: `<figure>` + `<blockquote>` + `<figcaption>`.
- [x] **Ověření:** `/projekty/nohy-v-cajku/` a `/en/projects/nohy-v-cajku/` se vyrenderují, přepínač jazyka mezi nimi funguje, hreflang ukazuje na protějšek.
- [x] Commit: `feat: case study pages with MDX components`

**Převzato z review Úkolu 5** (nálezy, které patří sem):

- [x] **Shoda nelokalizovaných polí:** `cover`, `type`, `tags`, `liveUrl`, `demoUrl`, `repoUrl`, `status`, `featured` a `order` jsou v CS i EN souboru zvlášť a nic nehlídá, že se shodují. Ke kontrole párování přidej kontrolu, že se pár v těchto polích neliší (jinak build selže s výčtem slugů a polí). Alternativa: tato pole brát jen z výchozího jazyka – rozhodni před implementací.
- [x] **Unikátní `order`:** při shodě rozhoduje pořadí načtení souborů, takže se pořadí může lišit mezi jazyky nebo stroji. Buď kontrola unikátnosti při buildu, nebo druhé řadicí kritérium (slug) v `getProjectsForLocale` + test.
- [x] **Testy `findMissingTranslations`:** doplnit víc chybějících slugů najednou, chybějící slugy v obou jazycích (`cs` bez `a`, `en` bez `b`) a prázdný vstup – na úplném výčtu stojí chybová hláška buildu.
- [x] **Cover vs. screenshoty:** cover `calendar.png` je zároveň v sekci Screenshoty, na stránce projektu se zobrazí dvakrát. Až přijde `home.png` (viz Úkol 5), zmizí to samo; jinak cover v `ProjectPage` nezobrazuj nebo ho vyřaď ze sekce Screenshoty.

**Poznámky k provedení** (větev `feat/case-studies`):

- *Rozhodnutí:*
  - Nelokalizovaná pole zůstávají v obou souborech a hlídá je `findMismatchedFields`; `assertProjectTranslations` hlásí chybějící překlady i rozdílná pole najednou. Pole a tagy se porovnávají jako JSON, takže záleží i na pořadí (zobrazuje se).
  - Shodné `order` řadí `getProjectsForLocale` podle slugu.
  - Nová sdílená pole `year` a `scope` (enum, popisky ve slovníku `projects.scope`) plní pruh s fakty pod coverem: Rok · Co vzniklo · Odkazy. Na mobilu dva sloupce, „Co vzniklo“ přes dva řádky, aby odkazy byly pod rokem. Zkoušený aside vedle textu zamítnut.
  - Prázdná pravá polovina vedle `max-w-prose`: od `lg` jsou `h2` jako float v levé třetině, text vpravo. Grid zamítnut – vysoký nadpis roztahoval řádek a dělal díry. Galerie kvůli `clear` používá `pt-8` místo `mt-8` (margin se při clearance ztratí); margin na nadpisu by posouval další sekci.
  - `text-wrap: pretty` pro odstavce a seznamy, `balance` pro nadpisy (base vrstva, celý web).
  - Lightbox: obrázek je v centrujícím obalu s `max-h-full max-w-full`, takže klik vedle obrázku dialog zavře. Zavírací tlačítko má statickou `CloseIcon` – morfující `MenuIcon` se při fade-out vracel do hamburgeru.
  - Galerie se čtyřmi obrázky má od `md` čtyři sloupce, jinak tři.
  - Cover je úvodní stránka webu (`screens/web-home.png`). Stejný snímek je záměrně i první v galerii Web – v galerii jde zvětšit v lightboxu a patří k ostatním snímkům webu. Web je focený z produkce, rezervace a admin lokálně proti dev databázi se vzorovými daty (budoucí týden, aby rezervace nebyly ztlumené jako proběhlé).
  - Sekce Branding: logo, ikona webu, vizitka, dárkový poukaz (exporty v `src/assets/projects/nohy-v-cajku/branding/`, zdrojové soubory mimo repo).
- *Doplněno s CareTrackerem* (větev `feat/caretracker-project`):
  - Vlastní produkt ve vývoji, ne zakázka: místo sekce Výsledek je Stav, bez vymyšlených dopadů. Nové sdílené pole `status` (`live` | `in-development`, výchozí `live`) přidá na kartu i stránku štítek „Ve vývoji“.
  - Nové sdílené pole `demoUrl` vedle `liveUrl`, aby projekt mohl mít web i demo. Popisky odkazů zkrácené na Web / Demo / Zdrojový kód.
  - Nová hodnota `scope`: `app` (Webová aplikace).
  - Náhled na kartě je 16:10 místo 4:3 – stejný poměr jako titulní screenshoty, takže se nic neořezává. Galerie zůstávají 4:3 s `object-contain` kvůli snímkům z mobilu.
  - Branding CareTrackeru je nafocený z brand boardu v repu aplikace, web z lokální kopie `caretracker-web`.


### Úkol 8: Kontaktní formulář (Astro Action)

**Issue:** #10 · **Milestone:** Kontaktní formulář

**Soubory:** `src/actions/index.ts`, `src/lib/contact/schema.ts`, `src/lib/contact/spam.ts`,
`src/lib/contact/turnstile.ts`, `src/lib/contact/mail.ts`, testy `src/lib/contact/*.test.ts`,
`src/components/sections/Contact.astro`, `astro.config.mjs` (adapter + `env.schema`).

**Produkuje:** Zod schéma formuláře; funkci kontroly spamu (honeypot + časová kontrola); funkci ověření Turnstile tokenu;
funkci sestavení a odeslání e-mailu; action `contact`; mapování chyb na klíče slovníku.

- [x] Přidej `@astrojs/vercel` adapter. Stránky zůstávají předrenderované; homepage s formulářem musí umět zobrazit výsledek akce – nastuduj, jak se v Astru čte výsledek form action (`Astro.getActionResult`) a co to znamená pro prerender té stránky. Docs: https://docs.astro.build/en/guides/actions/#call-actions-from-an-html-form-action – **tohle si spolu projdeme před implementací.**
- [x] `env.schema` v configu: `RESEND_API_KEY` a `TURNSTILE_SECRET_KEY` jako server secret, Turnstile site key jako public client proměnná, cílová adresa e-mailu jako server proměnná. Docs: https://docs.astro.build/en/guides/environment-variables/#type-safe-environment-variables
- [x] Testy `schema.test.ts`:
  - platný vstup projde; telefon může chybět
  - prázdné jméno / e-mail / zpráva → chyba u konkrétního pole
  - neplatný e-mail → chyba u pole e-mail
  - `"  Jana@Example.CZ "` projde (oříznutí mezer) – Review bod 4
  - `service` mimo povolené hodnoty (`presentation`, `web-system`, `custom-app`, `other`) → chyba
  - příliš dlouhá zpráva (zvol limit, např. 5 000 znaků) → chyba
- [x] Testy `spam.test.ts`:
  - vyplněný honeypot → spam
  - odesláno dřív než 3 s od zobrazení formuláře → spam
  - chybějící nebo nečíselný časový údaj → spam
  - prázdný honeypot a 10 s → není spam
- [x] Testy `turnstile.test.ts` (s podvrženým `fetch`):
  - odpověď `success: true` → ověřeno
  - `success: false` → neověřeno
  - chybějící token → neověřeno **bez** volání sítě – Review bod 1
  - síťová chyba → rozlišitelná od „neověřeno“ (vede na obecnou chybu, ne na tichý úspěch)
- [x] Testy `mail.test.ts` (s podvrženým Resend klientem):
  - e-mail jde na cílovou adresu, `reply-to` = e-mail zákazníka, předmět obsahuje jméno a službu
  - chyba Resend → funkce vrátí neúspěch bez detailu chyby určeného pro uživatele – Review bod 5
- [x] Každá sada: spusť → selže → implementuj → projde.
- [x] Action `contact` (`accept: 'form'`): validace → spam (navenek úspěch, nic se neodešle) → Turnstile → e-mail. Chybové stavy přesně podle spec § 7.
- [x] `Contact.astro`: `<form method="POST" action={actions.contact}>`, `<label>` u každého pole, honeypot skrytý pro lidi i čtečky, skryté pole s časem zobrazení, Turnstile widget; po chybě vrácené hodnoty v polích (Review bod 4), chyby u polí přes `aria-describedby`, výsledek v oblasti s `aria-live`; pod formulářem věta s odkazem na GDPR stránku.
- [x] Překlad chyb: Zod kódy → klíče ve slovnících obou jazyků.
- [x] **Ověření:** lokálně s testovacími klíči Turnstile (https://developers.cloudflare.com/turnstile/troubleshooting/testing/) a testovacím odesílatelem Resend: úspěch, chyba validace (hodnoty zůstanou), vypnutý JS (srozumitelná chyba + e-mail).
- [x] Commit: `feat: contact form with validation, spam protection and email delivery`

**Poznámky k provedení** (větev `feat/contact-form`):

- *Rozhodnutí:*
  - Odeslání přes klientský skript (`actions.contact()`), ne přes vykreslení na serveru: homepage zůstává předrenderovaná a Turnstile JS stejně potřebuje, takže formulář bez JS by nefungoval ani tak. Bez JS je tlačítko zakázané a `<noscript>` nabídne e-mail (Review bod 1). Hodnoty po chybě zůstávají samy, protože se stránka nenačítá (Review bod 4).
  - Dobu vyplnění měří klient (`elapsedMs`, `performance.now()`), ne čas zobrazení: server neporovnává hodiny návštěvníka se svými.
  - Služby ve schématu = id z kolekce (`presentation-website`, `website-with-system`, `custom-application`) + `other`, ne hodnoty z plánu – `<select>` se plní přímo z kolekce.
  - Telefon se kontroluje (`+` na začátku, číslice a mezery, 9–15 číslic), jméno má limit 100 znaků.
  - Turnstile vrací `verified` / `rejected` / `unavailable` s 5s timeoutem; action mapuje `rejected` → `FORBIDDEN` („ověření vypršelo, zkuste znovu“), výpadek Turnstile → `SERVICE_UNAVAILABLE`, selhání Resend → `INTERNAL_SERVER_ERROR` (obojí obecná chyba s e-mailem).
  - E-mail je prostý text (vstup návštěvníka se nedostane do HTML), předmět „Poptávka z webu: jméno – služba“; česky přímo v kódu, ne ve slovníku – čte ho jen Michal.
  - Turnstile: líné načtení (`IntersectionObserver`), `interaction-only`, `refresh-expired: "auto"`, reset po každém odeslání. Mezera nad tlačítkem jen při zobrazené výzvě (`before-interactive-callback` → `data-interactive`): skrytý widget vykresluje prvek s nulovou výškou.
  - Jedna hláška na pole (první chyba vyhrává); e-mail a služba mají jednu hlášku pro prázdnou i neplatnou hodnotu, protože Zod pro obě vrací stejný kód. Chyba pole zmizí při jeho úpravě (`input` na formuláři); klientská validace není – Zod by šel do bundlu.
- *Nad rámec plánu:*
  - `src/lib/contact/errors.ts` – mapování Zod issues a kódů `ActionError` na klíče slovníku, s testy.
  - `src/lib/contact/messages.ts` – texty pro klientský skript jako inline JSON (`<` escapované jako `\u003c`, aby `</script>` v textu neukončil element), s testy.
  - Proměnná `CONTACT_EMAIL_FROM` (odesílatel); `.env.example` s testovacími klíči; CI build dostává testovací `PUBLIC_TURNSTILE_SITE_KEY`.
  - Utility `contact-form-field`, `contact-form-label`, `contact-form-error`, `contact-select` (přizpůsobitelný select s animovanou šipkou a seznamem); stav `disabled` v utilitě `button`.
  - `.vercel/` v ignorovaných souborech ESLintu (výstup buildu s Vercel adapterem).

### Úkol 9: Animace loga v hero

**Issue:** #11 · **Milestone:** Dokončení a spuštění

**Soubory:** `src/components/sections/Hero.astro` (nebo samostatná `HeroMark.astro`), CSS v komponentě.

- [x] Velká značka „mr.“ v hero jako inline SVG, kde tečka je samostatný element, který jde animovat.
- [x] *(Připraveno v Úkolu 4: `@keyframes dot-cursor` a třída `animate-dot-cursor` v `global.css` – tečka jako `<rect>` s `--dot`/`--baseline`, převod kruhu viz `dotToRect` v `Logo.astro`. V hero ji stačí spustit po načtení.)*
- [x] Animace podle `brand/README.md` § 5: 0–280 ms tečka → podtržítko (ease-out), blikání ~530 ms, 3 bliknutí, návrat do tečky. Jednou po načtení. Nastuduj CSS `@keyframes` a animovatelné vlastnosti SVG (u `<rect>` jdou animovat `width`, `height`, `rx` přes CSS v moderních prohlížečích; alternativa je `transform: scale`). **Než začneš, projdeme koncept spolu.**
- [x] `@media (prefers-reduced-motion: reduce)` → žádná animace, statická tečka.
- [x] Klidový stav je vždy tečka (i když animace neproběhne nebo se přeruší).
- [x] **Ověření:** v DevTools zapni emulaci reduced motion → bez animace; v obou tématech odpovídá barva tečky (Signal / Signal Deep).
- [x] Commit: `feat: hero logo dot-to-cursor animation`

**Poznámky k provedení** (větev `feat/hero-logo-animation`):

- *Rozhodnutí:*
  - Samostatná `HeroMark.astro` se symbolem `mr.` vpravo od textu, jen od `md`. Na telefonu je skrytá, aby CTA zůstalo nahoře, takže tam animace není.
  - `HeroMark.astro` jsem později odstranil, logo se v hero opakovalo. Vpravo (na telefonu pod CTA) jsou CareTracker na notebooku a úvodní stránka Nohou v cajku na telefonu (`components/devices/`) a animace běží na tečce nadpisu (`BrandDot animated`): čistě v CSS, jednou po načtení se zpožděním 600 ms, bez hoveru a bez skriptu. **Následující body o `HeroMark` (jedno SVG, `data-dot-cursor`, hover, viewBox) jsou jen historie**, `dotToRect` ani `fitViewBoxToCenteredMark` už v kódu nejsou.
  - Jedno SVG pro obě témata: barvy přepisuje CSS (písmena `--color-foreground`, tečka `--color-accent`), nevykreslují se dvě kopie jako v `Logo.astro`. Značka je `aria-hidden`: obsah nese `<h1>`, logo s popiskem je v hlavičce.
  - Animaci spouští skript atributem `data-dot-cursor` (po načtení se zpožděním 600 ms, jen když je značka vidět a není zapnutý reduced motion), CSS ji pustí jen s tímto atributem uvnitř `@media (prefers-reduced-motion: no-preference)`. Bez JS i bez animace drží tečku atributy `<rect>`, takže klidový stav je vždy „mr.“.
  - Po načtení proběhne jednou, pak znovu při najetí myší (volitelný hover z manuálu značky). Interval zamítnutý: manuál chce jedno přehrání a opakované blikání delší než 5 s by podle WCAG 2.2.2 potřebovalo ovládání pauzy.
  - Hover nastaví stejný atribut bez zpoždění; běžící animaci nerestartuje, takže odjetí myši kurzor neusekne. Po `animationend` / `animationcancel` se atribut odebere. Čistě CSS animace (ani reference přes `getAnimations()`) nestačila: `hidden md:block` ji při přechodu přes `md` zruší a po zobrazení spustí znovu, a stránka načtená pod `md` by hover neměla vůbec.
  - Plynulost: `@keyframes dot-cursor` z Úkolu 4 měly společný mezisnímek (frame 2, 140 ms) s vlastním `ease-out` pro oba úseky, takže se pohyb uprostřed proměny zastavil a výška se zhoupla (0,6 → 0,63). Teď má každá vlastnost jednu křivku: výška se zploští za 140 ms a drží, šířka a ostré rohy dorazí v 280 ms, návrat je jeden úsek `ease-out`. Mezitvar je dál zaoblené zploštění, jen nesedí přesně na rozměry frame 2 ze storyboardu.
  - Symbol má jinou ochrannou zónu než horizontální logo (vycentrovaný na čtverci 256), proto se viewBox počítá z jeho `translate` (`fitViewBoxToCenteredMark`), ne přes `cropProtectiveZone`. Kurzor je širší než tečka a přesahuje viewBox doprava; `padding-inline-end: 14.3%` mu vyhrazuje místo uvnitř layoutu.
- *Nad rámec plánu:* SVG helpery z `Logo.astro` přesunuté do `src/lib/logo-svg.ts` s testy, aby je sdílely obě komponenty.

### Úkol 10: GDPR stránka, sitemap, robots, strukturovaná data

**Issue:** #12 · **Milestone:** Dokončení a spuštění

**Soubory:** `src/pages/ochrana-osobnich-udaju.astro`, `src/pages/en/privacy.astro`, `src/components/pages/PrivacyPage.astro`,
`src/pages/robots.txt.ts`, `src/components/JsonLd.astro`, výchozí OG obrázky `public/og-default-{cs,en}.png`, `astro.config.mjs` (sitemap i18n).

- [x] GDPR stránka v obou jazycích (text je otevřený bod spec § 10 – zatím kostra: správce, účel, právní titul, doba uchování, práva subjektu, kontakt).
- [x] Sitemap s i18n volbou, aby obsahovala jazykové alternativy. Docs: https://docs.astro.build/en/guides/integrations-guide/sitemap/#i18n
- [x] `robots.txt` s odkazem na sitemap.
- [x] JSON-LD `ProfessionalService` (jméno, oblast Plzeň a okolí, kontakt, URL) na homepage obou jazyků.
- [x] Výchozí OG obrázek 1200 × 630 v barvách značky (můžeš vyjít z brand boardu).
- [x] **Ověření:** `dist/client/sitemap-index.xml` obsahuje všechny stránky obou jazyků s `xhtml:link` alternativami; JSON-LD projde https://validator.schema.org/.
- [x] Commit: `feat: privacy page, sitemap, robots and structured data`

**Poznámky k provedení** (větev `feat/privacy-seo`):

- *Rozhodnutí:*
  - `robots.txt` je endpoint `src/pages/robots.txt.ts`, ne soubor v `public/`: adresa sitemapy se skládá z `site`, takže po vyřešení domény (#14) se opraví sama.
  - Volba `i18n` u `@astrojs/sitemap` páruje jazyky jen podle prefixu (`/x/` ↔ `/en/x/`) a přeložené cesty (`/ochrana-osobnich-udaju/` ↔ `/en/privacy/`, `/projekty/…` ↔ `/en/projects/…`) by zůstaly bez alternativ. Místo ní `serialize` s `getSitemapLinks` (`src/lib/sitemap.ts`), která alternativy bere z mapy cest přes nové `matchPath` – stejné `hreflang` včetně `x-default` jako v `Seo.astro`. 404 sitemapa vynechává sama.
  - GDPR stránka záměrně stručná: správce, údaje a právní titul, doba uchování, příjemci (Vercel, Cloudflare Turnstile, Resend, Gmail) s předáním do USA, cookies, práva a stížnost u ÚOOÚ. Texty ve slovnících (`privacy`), typografie sdílí utilitu `case-study`. Finální znění je potvrzené v #15 (doba uchování, seznam zpracovatelů po spuštění Web Analytics a domény).
  - JSON-LD skládá `buildProfessionalService` (`src/lib/structured-data.ts`), `JsonLd.astro` ho vloží přes nový slot `head` v `BaseLayout`, jen na homepage. IČO a sídlo bere ze `siteDetails.legal` (doplněno v #17). `<` se escapuje, aby hodnota nemohla ukončit `<script>`.
  - OG obrázek pro každý jazyk: horizontální negativní logo na Ink a pod ním tlumený podnadpis (Ash) z `hero.title`. Skript `brand/og/build-og-image.mjs` text převede do křivek přes `fontkit` z `brand/source/fonts/Archivo.ttf` (sharp neumí načíst woff2, vykreslil by náhradní písmo), uloží SVG zdroje do `brand/og/` a PNG do `public/`. `BaseLayout` použije obrázek v jazyce stránky, když stránka nemá vlastní.
- *Ověření JSON-LD v https://validator.schema.org/ je ruční krok* – výstup z `dist/client/index.html`.

### Úkol 11: Nasazení na Vercel a finální kontrola

**Issue:** #13 · **Milestone:** Dokončení a spuštění

**Soubory:** úprava `astro.config.mjs` (Web Analytics v adaptéru), případně `vercel.json`, pokud bude potřeba.

- [x] Projdi https://docs.astro.build/en/guides/deploy/vercel/ a založ projekt na Vercelu (tým s plánem Pro).
- [x] Propoj GitHub repo přes Git integraci Vercelu: `main` → produkce, větve → preview.
- [x] Nastav proměnné prostředí a secrets ve Vercelu (Production i Preview).
- [x] Zapni Vercel Web Analytics (v projektu i v adaptéru: https://docs.astro.build/en/guides/integrations-guide/vercel/#webanalytics).
- [x] Preview chrání Deployment Protection – pro Lighthouse proti preview URL buď měř přihlášený v prohlížeči, nebo použij bypass.
- [x] **Ověření na preview URL:** Lighthouse (mobil) ≥ 95 ve všech kategoriích na `/`, `/en/` a jedné case study; formulář odešle e-mail; obě témata; přepínač jazyka na všech stránkách; 404.
- [x] **Pravdivost obsahu:** case study Nohy v cajku popisuje online rezervace a SMS připomínky jako spuštěné (psáno dopředu v Úkolu 5). Před spuštěním ověř, že na pedikurakralovice.cz opravdu běží, jinak text uprav. Zkontroluj taky ceny služeb (placeholder) a cover (`home.png` místo `calendar.png`). GDPR stránka (Úkol 10) uvádí anonymní měření návštěvnosti přes Vercel – pokud Web Analytics nezapneš, odeber větu z `privacy.cookiesText` a účel u Vercelu v `privacy.recipients` (cs i en).
- [x] Commit + PR → merge do `main`.

**Poznámky k provedení** (větev `feat/vercel-deploy`):

- *Rozhodnutí:*
  - Web Analytics zapnuté v adaptéru (`webAnalytics: { enabled: true }`). Adaptér vloží do každé stránky malý inline stub a odložený `/_vercel/insights/script.js`; `@vercel/analytics` přichází jako jeho závislost, nic se nedoinstalovává. Mimo Vercel (lokální `preview`) skript vrátí 404 a nic nesbírá.
  - Nasazení samo `vercel.json` nepotřebuje: preset Astro, výstup `.vercel/output` i verzi Node (z `engines`) si Vercel vezme sám. Po spuštění (větev `chore/security-headers`) do něj přibyly bezpečnostní hlavičky a do `astro.config.mjs` CSP přes `security.csp`, viz spec § 8 Bezpečnost. Region funkce zůstává v nastavení Vercelu, ne ve `vercel.json`. Hlavičky jsou vidět až na nasazení (`curl -I`), lokální build je neobsahuje.
  - Doména (#14) je `michalroucka.cz`, `site` je `https://www.michalroucka.cz`: Vercel dal `www` jako primární doménu a kořenovou přesměrovává na ni (`www` jde přes `CNAME`, kořenová doména jen přes `A`), takže kód se přizpůsobil jemu. Canonical, sitemapa, `robots.txt` a OG proto i na preview (`*.vercel.app`) míří na produkční doménu – záměrně, preview se nemá indexovat. `michroucka.dev` se nenapojuje a nechá se vypršet. Pošta běží u externího poskytovatele na kořenové doméně. V Resend je ověřená celá `michalroucka.cz` (region eu-west-1), jeho záznamy leží na subdoméně `send`, takže se s poštou nepletou, a odesílatel může být `web@michalroucka.cz`.
- *Ruční kroky na Vercelu* (projekt, Git integrace, proměnné prostředí, zapnutí Web Analytics v projektu, kontrola na preview URL) dělá Michal; Turnstile klíče musí povolovat hostname `*.vercel.app`, Resend před ověřením domény posílá jen z `onboarding@resend.dev` na adresu účtu. Integraci Resend z Vercel Marketplace nepoužívat – vytvořila by druhý Resend účet s vlastním klíčem.
- *Nastavení ve Vercelu mimo repo:* Function Region `fra1` (formulář volá Resend v eu-west-1 a data zůstanou v EU), pravidlo ve Firewallu `Form Rate Limit` (rate limit na odeslání formuláře podle IP; v kódu rate limit není, protože by potřeboval úložiště) a limit útrat.
- *Ukázkové IČO a sídlo* z `siteDetails.legal` odstraněné (`legal: undefined`), protože web už běží na produkční doméně. Skutečné údaje doplnilo #17 a blok se od té doby zobrazuje vždy; informace o mimosoudním řešení sporů (ČOI) je na konci GDPR stránky.
- *Ověření* proběhlo na produkci (`https://www.michalroucka.cz`), ne na preview URL. Lighthouse 12.8 (mobil): `/` 97 / 100 / 100 / 100, `/en/` 99 / 100 / 100 / 100, case study 97 / 100 / 100 / 100. Česká homepage má CLS 0,102 (posun `#services`, `/en/` má 0) – vědomě neřešeno, dokud nebudou data od skutečných návštěvníků. Adresa bez www má výkon 89 kvůli přesměrování. Formulář včetně rate limitu, témata, jazyky, 404, Analytics, JSON-LD (validator.schema.org) a sitemapa prošly; obsah case study odpovídá skutečnosti.
- *Safari na iOS* (PR #33): menu a galerie po otevření fokusují samotný dialog, jinak Safari kreslí focus ring kolem loga / křížku; `::backdrop` v barvě pozadí zakrývá pruh pod `h-dvh` dialogem u plovoucí lišty. Customizable select v Safari nefunguje (`base-select` nepodporuje), zůstává nativní výběr bez animace.

---

## Mimo tento plán (blokováno otevřenými body spec § 10)

- Doména (a s ní `site`, ověření domény v Resend, produkční e-mail) – #14, hotovo
- Finální texty (sekce, case study, GDPR) – #15, hotovo
- Ceny služeb – #16, hotovo
- IČO v patičce – #17, hotovo
