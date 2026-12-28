# Portfolio web – návrh (design spec)

**Datum:** 2026-10-16
**Autor:** Michal Roučka
**Stav:** schváleno

---

## 1. Cíl a kontext

### Účel
Web, přes který Michal (student navazujícího magisterského studia, solo freelancer, živnost jako vedlejší činnost, okolí Plzně – malé město, které čtenáři nic neřekne, proto se na webu uvádí „okolí Plzně“) nabízí tvorbu webů
a webových aplikací malým firmám, které web nemají nebo mají zastaralý.

### Cílová skupina
Potenciální klienti – majitelé malých lokálních firem (ne recruiteři). Zajímá je výsledek
(víc zákazníků, méně administrativy, objednávky online), ne technologie.

### Hlavní akce návštěvníka
Ozvat se – kontaktní formulář, případně e-mail/telefon.

### Kritéria úspěchu
- Návštěvník do pár sekund pochopí, co Michal nabízí, pro koho a za kolik (orientačně).
- Web sám slouží jako ukázka kvality: rychlý, dobře vypadá na mobilu, dohledatelný na Googlu.
- Lighthouse ≥ 95 ve všech kategoriích (mobil).
- Plně funkční CZ i EN verze.

### Vedlejší cíl (učení)
- Naučit se stavět vícejazyčné weby (i18n) pořádně, včetně přeložených URL.
- Naučit se Astro jako nástroj pro produktovou řadu „prezentační web“
  (Next.js zůstává pro webové aplikace).

### Rozhodnutí o obsahu a značce
- **Ceny:** u každé služby orientační cena „od X Kč“ + „přesná cena po nezávazné konzultaci“.
- **Kalkulačka:** na `/kalkulacka` si návštěvník nakliká typ webu, počet stránek a doplňky a vidí přibližné rozpětí
  (součet až součet + 30 %, zaokrouhleno na 500 Kč, nikdy pod cenou na kartě služby). Cílem je víc poptávek a lépe
  popsaných, proto je výsledek vidět bez e-mailu a vede do kontaktního formuláře. Aplikace, e-shop a web nad 10 stránek
  se nepočítají, odkazují na konzultaci. Vede na ni tlačítko pod kartami služeb a odkaz v častých otázkách a u kontaktního formuláře, v navigaci ne.
- **Reference:** projekt Nohy v cajku (pedicure-web) jako case study, ne samostatná sekce recenzí. Case study je bez citátu klientky.
  Sekce „Reference“ se přidá až při 2–3 zakázkách.
- **Zaváděcí nabídka:** první tři klienti mají slevu 15 % z celkové ceny výměnou za krátkou referenci a souhlas
  s ukázkou projektu. Je menším písmem pod službami (`launchOffer` ve slovnících).
- **Návrh zdarma:** po konzultaci nebo krátkém dotazníku (doplňující otázky ve formuláři) návrh úvodní stránky zdarma, pro všechny.
- **Značka:** vystupování pod vlastním jménem + vlastní vizuální identita (monogram/logo, barvy, typografie).
- **Doména:** `michalroucka.cz` – celé jméno se dobře diktuje a `.cz` působí na české zákazníky důvěryhodněji
  než `.dev`. `michroucka.dev` se nenapojuje a nechá se vypršet.
  Pošta na vlastní doméně (`michal@michalroucka.cz`).
  Kanonická adresa je `www.michalroucka.cz` (výchozí a doporučené nastavení Vercelu: `www` jde přes `CNAME`),
  kořenová doména na ni přesměrovává.
- **Technické školní projekty** (InodeFS, Oko-Bere, …) na web nepatří.
- Patička obsahuje identifikační údaje podnikatele podle § 435 občanského zákoníku: jméno, IČO, sídlo,
  zápis v živnostenském rejstříku a údaj o DPH (`siteDetails.legal`). Služby jsou i pro
  spotřebitele, proto je na konci GDPR stránky (záměrně ne v patičce) informace o mimosoudním
  řešení sporů u ČOI s odkazem (§ 14 zákona o ochraně spotřebitele).
- Patička: logo a krátká věta, sloupec Kontakt (e-mail, telefon, „Plzeňsko a celá ČR“, odkaz na formulář),
  sloupec Profily (GitHub, LinkedIn jako ikony), pod čarou ©, ochrana osobních údajů, právní údaje
  a přepínač jazyka.

---

## 2. Struktura webu (sitemap)

```
/                         Home (one-pager)
  ├─ Hero                 – co, pro koho, CTA „Nezávazná konzultace"
  ├─ Projekty             – v navigaci jeden odkaz na všech pět částí
  │   ├─ Diář a kalendář  – scéna s Nohama v cajku, odkaz na case study a web
  │   ├─ Ukázkové weby    – truhlář, elektrikář, kavárna s názvem firmy návštěvníka
  │   ├─ Návrh zdarma     – vede do formuláře se zaškrtnutým návrhem
  │   ├─ CareTracker      – demo a case study
  │   └─ Vlastní projekty – Umai, Kire a Koku
  ├─ Služby a ceny        – 3 karty s cenou „od", hlavní je web s rezervacemi
  ├─ O mně                – fotka a tři krátké body
  ├─ Jak to probíhá       – 4 kroky
  ├─ Časté otázky         – 8 rozklikávacích otázek, není v navigaci
  └─ Kontakt              – formulář + e-mail/telefon

/projekty/[slug]          Case study
/kalkulacka               Kalkulačka přibližné ceny s kontaktním formulářem
/ochrana-osobnich-udaju   Zásady zpracování osobních údajů (GDPR)
404
```

Mimo rozsah (YAGNI): blog, samostatné stránky služeb, stránka pro vývojáře.

---

## 3. Tech stack

| Oblast | Volba |
|---|---|
| Framework | **Astro** (statický výstup + Vercel adapter pro Actions) |
| Styling | **Tailwind CSS v4** (Vite plugin), design tokeny přes `@theme` |
| Obsah | Astro **content collections** (MDX pro case studies, data collection pro služby) |
| Formulář | HTML `<form>` + **Astro Actions** |
| E-mail | **Resend** |
| Antispam | **Cloudflare Turnstile** + honeypot |
| Analytika | **Vercel Web Analytics** (bez cookies) |
| Hosting | **Vercel** (plán Pro – Hobby nepovoluje komerční použití), nasazení přes Git integraci |
| Testy | **Vitest** (unit) + kontroly při buildu |
| Kvalita | TypeScript strict, `astro check`, ESLint, Prettier (`prettier-plugin-astro`) |

Zamítnuté alternativy:
- Next.js + next-intl – zbytečně těžké pro obsahový web.
- Next.js static export – nejhorší podpora i18n a formuláře.
- Hosting na Cloudflare Workers – zdarma i pro komerční web, ale Vercel Pro je už zaplacený
  a dává pohodlnější preview deploye u PR. Při zrušení Pro by se web musel přestěhovat.

---

## 4. Architektura a i18n

### Renderování
- Všechny stránky jsou **předrenderované při buildu** (statické HTML).
- Vercel adapter je nutný pouze pro Astro Action kontaktního formuláře, která běží jako Vercel Function.

### Jazyky a URL
- `defaultLocale: "cs"`, `locales: ["cs", "en"]`, `prefixDefaultLocale: false`.
- **Přeložené segmenty URL:**

| CZ | EN |
|---|---|
| `/` | `/en/` |
| `/projekty/[slug]` | `/en/projects/[slug]` |
| `/kalkulacka` | `/en/calculator` |
| `/ochrana-osobnich-udaju` | `/en/privacy` |

- **Žádný automatický redirect** podle jazyka prohlížeče. Jazyk volí uživatel přepínačem.
- Každá stránka má `hreflang` alternativy a `x-default` → CZ verze.
- Odkazy se generují přes helpery (`getRelativeLocaleUrl` + vlastní mapa přeložených cest),
  nikdy ručně skládanými stringy.

### Mapa přeložených cest
Centrální definice, která pro každou logickou stránku určuje cestu v obou jazycích.
Používá ji přepínač jazyka, `hreflang` i generování odkazů. Pokrytá unit testy.

### Stránky jako tenké obálky
Každá logická stránka má dva page soubory (jeden na jazyk), které pouze určí jazyk
a vykreslí sdílenou komponentu stránky. Žádná duplikace obsahu ani markupu.

---

## 5. Obsahový model

| Obsah | Umístění | Formát |
|---|---|---|
| UI texty, hero, proces spolupráce, o mně, chybové hlášky | slovník na jazyk (`cs.ts`, `en.ts`) | typovaný objekt; EN musí mít stejné klíče jako CZ (vynucuje TypeScript) |
| Služby | data collection | JSON/YAML, **jeden záznam na službu s oběma jazyky** (`title: { cs, en }` apod.) |
| Case studies | content collection | **MDX, složka na jazyk, stejný název souboru** (`projects/cs/nohy-v-cajku.mdx` ↔ `projects/en/nohy-v-cajku.mdx`) |

### Schéma služby
- `title`, `description` – lokalizované (`{ cs, en }`)
- `priceFrom` – kladné celé číslo (Kč)
- `isEstimable` – jestli jde cena služby spočítat v kalkulačce (výchozí ano)
- `features` – lokalizovaný seznam toho, co služba obsahuje
- `order` – pořadí zobrazení (celé číslo)

### Schéma doplňku kalkulačky (`extras.yaml`)
- `title` – lokalizovaný název
- `price` – jednorázový příplatek (Kč), `pricePerSubpage` – příplatek za každou stránku nad první (výchozí 0)
- `order` – pořadí; záznam `subpage` je cena podstránky a v seznamu doplňků se neukazuje

### Schéma case study (frontmatter)
- `title`, `summary` (jedna věta pod nadpisem a pro vyhledávače)
- `cover` – obrázek přes `image()` (optimalizace při buildu)
- `type` – `web` | `web-app` | `app`
- `year` – rok realizace (celé číslo)
- `scope` – co vzniklo: `branding` | `website` | `booking` | `admin` | `local-seo` | `app`, popisky ve slovníku
- `tags` – technologie
- `liveUrl?`, `demoUrl?`, `repoUrl?` – jen `http(s)` URL; `demoUrl` je ukázka na vzorových datech
- `status` – `live` | `in-development` (výchozí `live`); `in-development` přidá na stránku štítek „Ve vývoji“
- `order` – celé číslo
- `testimonial?: { quote, author }`

Tělo MDX má kostru: **jak to bylo předtím → co se změnilo → jednotlivé části s krátkým textem a snímky → technologie**.
Projekt ve vývoji (CareTracker) má místo „co se změnilo“ část **kde je projekt teď** – žádné vymyšlené dopady, odkaz na demo.
Screenshoty jsou rozdělené do sekcí podle části projektu (u Nohou v cajku Web, Rezervace, Kalendář místo diáře, Logo a tiskoviny).
Text je psaný jazykem klienta; technologie jsou sekundární vrstva.
Screenshoty admin rozhraní a rezervace pouze s dummy daty; web může být z produkce.

Stránka: pod coverem je pruh s fakty (rok, co vzniklo, odkazy), štítky technologií jsou až na konci pod textem o technologiích.
Od `lg` sedí nadpisy sekcí v levé třetině a text vpravo v `max-w-prose`; obrázky a galerie jdou přes celou šířku.

### Kontrola párování
Při buildu se ověří, že každá case study existuje v obou jazycích a že se pár neliší v nelokalizovaných
polích (`cover`, `type`, `year`, `scope`, `tags`, `liveUrl`, `demoUrl`, `repoUrl`, `status`, `order`). Pokud ne, build selže
s výčtem slugů a polí.
Kontrola běží tam, kde se generují stránky case studies (`getStaticPaths`, Úkol 7 plánu);
funkce `assertProjectTranslations` (s `findMissingTranslations` a `findMismatchedFields`) je v `src/lib/projects.ts`.

---

## 6. Komponenty a styling

```
layouts/
  BaseLayout        – <head>, SEO meta, hreflang, Header, Footer
components/
  Header, Footer, LanguageSwitcher
  sections/         – Hero, BookingScene, SampleSites, DesignOffer, CareTracker, OwnProjects, Services, About, Process, Faq, Contact
  samples/          – tři ukázkové weby
  devices/          – Desktop, Phone (kreslené v CSS)
  cards/            – ServiceCard
  mdx/              – Gallery, Quote
```

- Komponenty jsou `.astro`. Žádný React ani UI knihovna.
- JavaScript na klientu pouze: kontaktní formulář (odeslání + Turnstile), mobilní menu, tečka v menu, galerie
  (lightbox), scéna s diářem, název firmy v ukázkách a odhalování obsahu při scrollu. Časté otázky jsou nativní `<details>`.
- **Česká typografie:** `src/middleware.ts` při buildu nahradí na českých stránkách mezeru za jednopísmennými slovy
  nezlomitelnou (`src/lib/czech-typography.ts`), takže předložka nezůstane na konci řádku.
- Přepínač jazyka jsou obyčejné odkazy (0 JS).
- **Vizuální identita** je hotová – viz `brand/README.md` a `brand/brand-board.html`
  (logo „mr.“, paleta Ink/Graphite/Paper/Ash/Signal, písmo Archivo ve dvou šířkách).
  Barvy a fonty budou definované jako tokeny v `@theme`.
- **Barvy:** jedna podoba bez přepínání. Základ je tmavý (Ink), na úvodní stránce se střídají barevná pole přes celou šířku
  (`data-field`, `brand/README.md` § 6).
- **Logo:** patička je tmavá, používá se `negative`; v hlavičce bere logo barvy pole pod ní.
- **Animace loga:** v hero sekci se tečka jednou po načtení promění v blikající podtržítko (kurzor)
  a vrátí se zpět; při `prefers-reduced-motion` bez animace.
- **Header:** plný pruh přes celou šířku, drží nahoře a přebírá barvy sekce, která je pod ním.
- **Příjezd obsahu při scrollu:** viz
  [`2026-12-24-contrast-bands-design.md`](2026-12-24-contrast-bands-design.md) (zbytek dokumentu nahradila přestavba úvodní stránky).

---

## 7. Kontaktní formulář

### Pole
- jméno (povinné, max. 100 znaků)
- e-mail (povinný, mezery kolem se oříznou)
- telefon (volitelný; `+` na začátku, číslice a mezery, 9–15 číslic)
- zájem o službu – select: služby z kolekce (`presentation-website`, `website-with-system`,
  `custom-application`) + `other`; přizpůsobitelný select (`appearance: base-select`), jinde nativní
- zpráva (povinná, max. 5 000 znaků)
- „Chci návrh úvodní stránky zdarma“ (zaškrtávací, posílá `yes`); po zaškrtnutí se ukážou dvě volitelná pole,
  odkaz na současný web a weby, které se líbí (každé max. 500 znaků)
- honeypot `note` (mimo obrazovku, `aria-hidden`, `tabindex="-1"`)
- doba vyplnění `elapsedMs` (skryté pole)
- Turnstile token

Pod formulářem: informace o zpracování osobních údajů s odkazem na GDPR stránku
(bez checkboxu – právní titul oprávněný zájem; ověřit při psaní textu GDPR).

### Předvyplnění z kalkulačky
Kalkulačka má kontaktní formulář na stejné stránce. „Poslat poptávku“ v něm vybere službu a do zprávy vloží
prázdný řádek, oddělovač `---` a pod něj výběr a rozpětí, aby bylo jasné, kam psát. Opakované kliknutí nahradí předchozí výběr a vlastní text návštěvníka zachová.

### Tok
1. Klientský skript odešle formulář přes `actions.contact(new FormData(form))` – stránka se
   nenačítá znovu, homepage zůstává předrenderovaná a na serveru běží jen action.
   Turnstile JS potřebuje tak jako tak, takže formulář bez JS by nefungoval ani při odeslání
   na server; bez JS je tlačítko zakázané a `<noscript>` nabídne e-mail.
2. Action `contact` (`accept: 'form'`):
   1. Zod validace vstupu
   2. antispam: honeypot + doba vyplnění (≥ 3 s) + ověření Turnstile tokenu na serveru
   3. odeslání e-mailu **Michalovi** přes Resend (prostý text), `reply-to` = e-mail zákazníka
3. Skript ukáže potvrzení, nebo chyby u polí; hodnoty v polích zůstávají, protože se stránka
   nenačítá znovu. Chyba pole zmizí, jakmile ho uživatel upraví.

### Antispam – podrobnosti
- Dobu vyplnění měří klient (`performance.now()` od načtení po odeslání) a posílá ji jako
  `elapsedMs` – server tak neporovnává hodiny návštěvníka se svými.
- Turnstile se načítá až u formuláře (`IntersectionObserver`), v režimu `interaction-only`
  (většina lidí widget nevidí) a s `refresh-expired: "auto"`. Token je jednorázový, po každém
  odeslání se widget resetuje; tlačítko funguje od načtení skriptu a zpráva odeslaná
  dřív, než je token hotový, na něj počká.

### Záměrně vynecháno
- databáze (záznamem je e-mail)
- automatická odpověď zákazníkovi (riziko zneužití formuláře k rozesílání spamu)

### Chybové stavy
| Situace | Odezva |
|---|---|
| neplatný vstup | chyba u konkrétního pole, přeložená přes slovník (mapování Zod chyb na klíče) |
| detekovaný spam | navenek úspěch (bez zpětné vazby pro bota), e-mail se neodešle |
| odmítnutý Turnstile token | „ověření vypršelo, zkuste znovu“ – nejčastěji prošlý token člověka, ne bot |
| selhání Resend / Turnstile API | obecná chyba + fallback „napište mi přímo na e-mail“ |
| Turnstile se nenačte (blokátor, výpadek) | hláška + fallback „napište mi přímo na e-mail“, tlačítko zůstane aktivní a odeslání hlášku zopakuje |

### Konfigurace
- `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY` – tajné, v proměnných prostředí Vercelu.
- Turnstile site key (`PUBLIC_TURNSTILE_SITE_KEY`) – veřejný, vkládá se při buildu.
- `CONTACT_EMAIL_TO` (příjemce) a `CONTACT_EMAIL_FROM` (odesílatel na ověřené doméně) – serverové.
- Všechny proměnné definované typově přes `astro:env` (chybějící proměnná = chyba).
- Resend vyžaduje ověřenou doménu (DNS): `michalroucka.cz`, odesílatel `web@michalroucka.cz`.
  Do ověření testování s testovací adresou Resend.

---

## 8. SEO, výkon, analytika, přístupnost

### SEO
- Na každé stránce `<title>`, `meta description`, `canonical`, `hreflang` + `x-default`.
- Open Graph: výchozí obrázek; case studies používají svůj `cover`.
- `@astrojs/sitemap` s i18n konfigurací, `robots.txt`.
- JSON-LD `ProfessionalService` (jméno, oblast působení Plzeň, Plzeňský kraj, Praha a celá ČR, kontakt).
- `site` v `astro.config` je `https://www.michalroucka.cz`.
- Mimo kód: založit Google Business Profile.

### Výkon
- Cíl Lighthouse ≥ 95 (mobil) ve všech kategoriích.
- Obrázky výhradně přes `astro:assets` (`<Image>`, `<Picture>`).
- Self-hosted fonty, `font-display: swap`. Web má dva řezy, písma diáře a ukázkových webů se stáhnou, až když jsou vidět. Žádné externí font CDN.

### Analytika
- Vercel Web Analytics (bez cookies → není potřeba cookie lišta).

### Přístupnost
- `lang` na `<html>` podle jazyka
- sémantické HTML, skip link
- formulář: `<label>` u každého pole, chyby přes `aria-describedby`, výsledek přes `aria-live`
- viditelné focus stavy, kontrast WCAG AA

### Bezpečnost
- **CSP** přes `security.csp` v Astru: každá stránka dostane `<meta>` s hashi svých inline skriptů a stylů.
  Mimo vlastní doménu povoluje jen Turnstile (`challenges.cloudflare.com`), na preview nasazeních
  (`VERCEL_ENV=preview`) navíc Vercel Toolbar. Inline `style` atributy jsou povolené (`style-src-attr 'unsafe-inline'`).
  `<meta>` CSP neumí `frame-ancestors` ani režim Report-Only.
- **Hlavičky** ve `vercel.json`: `X-Content-Type-Options`, `X-Frame-Options: DENY` (místo `frame-ancestors`),
  `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`. HSTS posílá Vercel sám.
- `npm run verify:dist` kontroluje, že každý inline skript a styl v buildu má hash v CSP své stránky.

---

## 9. Testování, nástroje, nasazení

### Testy
| Co | Jak |
|---|---|
| mapa přeložených cest / přepínač jazyka | Vitest (unit) |
| Zod schéma formuláře, honeypot, časová kontrola | Vitest (unit) |
| párování CZ ↔ EN case studies | kontrola při buildu |
| úplnost slovníku | TypeScript |

E2E testy (Playwright) zatím ne – ruční průchod preview URL před mergem.

### Nástroje
- TypeScript strict, `astro check`, ESLint, Prettier (`prettier-plugin-astro`).
- Git + GitHub repozitář.

### Nasazení
- Vercel, propojení s GitHub přes **Git integraci Vercelu**:
  push do `main` → produkce, větve/PR → preview URL.
- GitHub Actions na každém PR: `astro check`, lint, `format:check`, testy, build, `verify:dist`.

---

## 10. Otevřené body

- ~~**Doména**~~ – vyřešeno: `michalroucka.cz` (viz § 1).
- ~~**Texty**~~ – vyřešeno: sekce, case study (CZ + EN) a GDPR jsou finální; bez citátu (viz § 1).
- ~~**Ceny**~~ – vyřešeno: od 7 900 Kč (prezentační web), 19 900 Kč (web s rezervacemi), 39 900 Kč (aplikace na míru).
- ~~**IČO v patičce**~~ – vyřešeno: údaje jsou v patičce, na GDPR stránce i ve strukturovaných datech.
