// Source of truth for the dictionary shape – en.ts must match it key by key.
export const cs = {
	nav: {
		services: "Služby",
		projects: "Projekty",
		about: "O mně",
		collaboration: "Spolupráce",
		contact: "Kontakt",
	},
	header: {
		menuOpen: "Otevřít menu",
		menuClose: "Zavřít menu",
		navigation: "Hlavní navigace",
		menu: "Menu",
	},
	footer: {
		tagline:
			"Weby a aplikace pro firmy a živnostníky z Plzeňska a celé ČR.",
		contactHeading: "Kontakt",
		region: "Plzeňsko · celá ČR",
		writeMessage: "Napište mi",
		profilesHeading: "Profily",
		privacy: "Ochrana osobních údajů",
		companyId: "IČO",
		registeredOffice: "Sídlo",
		tradeRegister: "Fyzická osoba zapsaná v živnostenském rejstříku",
		notVatPayer: "Neplátce DPH",
		vatPayer: "Plátce DPH",
	},
	serviceArea: {
		region: "Plzeňský kraj",
		prague: "Praha",
		country: "Česko",
	},
	layout: {
		skipToMain: "Přeskočit na obsah",
	},
	home: {
		title: "Michal Roučka – weby a aplikace pro firmy a živnostníky",
		description:
			"Navrhuji a stavím weby, rezervační systémy a aplikace na míru pro firmy a živnostníky z Plzeňska, Prahy i celé ČR. Orientační ceny předem, první konzultace zdarma.",
	},
	hero: {
		title: "Weby a aplikace pro firmy a živnostníky",
		subtitle:
			"Aby vás zákazníci našli, objednali se sami a vy měli míň papírování. Z\u00a0Plzeňska pro celou ČR.",
		primaryCta: "Nezávazná konzultace",
		secondaryCta: "Ukázky práce",
		desktopAlt: "Nohy v cajku na počítači: úvodní stránka webu",
		phoneAlt: "Nohy v cajku na telefonu: výběr času rezervace",
	},
	booking: {
		title: "Zákazníci se objednají sami",
		beats: [
			{ lead: "Dřív:", text: "diář, škrtance a chybějící čísla." },
			{ lead: "Dnes:", text: "každý termín na svém místě." },
			{
				lead: "Zákazník",
				text: "se objedná třeba večer z\u00a0gauče.",
			},
			{
				lead: "Vy",
				text: "dostanete upozornění a termín už máte v\u00a0kalendáři.",
			},
		],
		sceneDescription:
			"List popsaného papírového diáře se otočí a pod ním je přehledný týdenní kalendář. Zákaznice si v telefonu vybere pátek v 17 hodin, rezervace se potvrdí a termín se objeví v kalendáři. Vzorová data.",
		projectTitle: "Nohy v\u00a0cajku: web, rezervace, logo i\u00a0poukazy",
		projectText:
			"Objednání bez registrace a\u00a0SMS připomínka v\u00a0den návštěvy.",
		liveCta: "Otevřít web",
		storyCta: "Celý příběh",
	},
	samples: {
		title: "Jak by vypadal váš web?",
		lead: "Vyberte obor a\u00a0napište název firmy. Jsou to ukázky, ne skutečné zakázky.",
		tradeLabel: "Obor",
		nameLabel: "Název firmy",
		namePlaceholder: "Název vaší firmy",
		photoBy: "Foto:",
		photoCropped: "oříznuto",
		carpenter: {
			trade: "Truhlář",
			description: "Ukázka webu pro truhláře na počítači a na telefonu",
			name: "Vaše truhlářství",
			menu: ["Realizace", "O dílně", "Kontakt"],
			headline: "Nábytek, který vás přežije",
			text: "Kuchyně, skříně a stoly z masivu. Zaměřím, vyrobím a namontuji.",
			cta: "Domluvit zaměření",
		},
		electrician: {
			trade: "Elektrikář",
			description:
				"Ukázka webu pro elektrikáře na počítači a na telefonu",
			name: "Váš elektrikář",
			hours: "Po až pá, 7 až 17",
			headline: "Vypadávají pojistky?",
			cta: "Zavolat hned",
			services: [
				{ title: "Poruchy", text: "Nesvítí, vyhazuje jistič" },
				{ title: "Revize", text: "Byty, domy, provozovny" },
				{ title: "Rozvody", text: "Novostavby i rekonstrukce" },
			],
		},
		cafe: {
			trade: "Kavárna",
			description: "Ukázka webu pro kavárnu na počítači a na telefonu",
			name: "Vaše kavárna",
			tagline: "Od půl osmé voní káva",
			menuTitle: "Dnes nabízíme",
			menu: [
				{ item: "Espresso", price: "55 Kč" },
				{ item: "Cappuccino", price: "70 Kč" },
				{ item: "Flat white", price: "80 Kč" },
				{ item: "Koláč dne", price: "65 Kč" },
			],
			cta: "Rezervovat stůl",
		},
	},
	services: {
		title: "Služby",
		priceFrom: "od",
		calculatorCta: "Spočítat přibližnou cenu",
		priceNote: "Přesnou cenu vám řeknu po nezávazné konzultaci.",
		launchOffer: {
			title: "Zaváděcí nabídka",
			discount: "\u221215\u00a0%",
			text: "První tři klienti získají slevu 15\u00a0% z celkové ceny výměnou za krátkou referenci a souhlas s ukázkou projektu v mém portfoliu.",
		},
		somethingElse: "Potřebujete něco jiného?",
		somethingElseLink: "Napište mi",
	},
	projects: {
		title: "Vybrané projekty",
		types: {
			web: "Web",
			"web-app": "Web s aplikací",
			app: "Aplikace",
		},
		scope: {
			branding: "Logo a vizuální identita",
			website: "Web",
			booking: "Rezervační systém",
			admin: "Administrace",
			"local-seo": "Profil na Googlu a Firmy.cz",
			app: "Webová aplikace",
		},
		inDevelopment: "Ve vývoji",
	},
	projectPage: {
		factsLabel: "O projektu",
		yearLabel: "Rok",
		scopeLabel: "Co vzniklo",
		tagsLabel: "Použité technologie",
		linksLabel: "Odkazy",
		liveLink: "Web",
		demoLink: "Demo",
		repoLink: "Zdrojový kód",
		ctaTitle: "Chcete něco podobného?",
		ctaText:
			"Napište mi, co vaše firma potřebuje. První konzultace je nezávazná a zdarma.",
		ctaLink: "Nezávazná konzultace",
	},
	gallery: {
		label: "Zvětšený obrázek",
		close: "Zavřít",
		previous: "Předchozí obrázek",
		next: "Další obrázek",
	},
	process: {
		title: "Jak spolupráce probíhá",
		intro: "Nemusíte webům rozumět. Během vývoje se dál věnujete své firmě – většinu věcí zařídím sám a ozvu se, jen když budu potřebovat váš názor. Nakonec vám všechno srozumitelně ukážu, abyste s hotovým webem nebo aplikací uměli v klidu pracovat.",
		steps: [
			{
				title: "Konzultace",
				description:
					"Sejdeme se osobně nebo online a projdeme, jak vaše firma funguje, co vás zdržuje a co vám chybí. Poradím, jestli se vám víc vyplatí web, aplikace, nebo obojí. Nezávazně a zdarma.",
			},
			{
				title: "Návrh",
				description:
					"Sepíšu, co přesně postavím, kolik to bude stát a kdy to bude hotové. Nabídku si v klidu projdete, a co vám nebude sedět, upravíme. Začínám, až ji schválíte.",
			},
			{
				title: "Podklady",
				description:
					"Pošlete mi texty, fotky a logo, pokud je máte. S texty vám rád pomůžu na základě krátkého rozhovoru. Pokud zatím nemáte vůbec nic, dá se po domluvě vyřešit i jednoduché logo nebo základní focení v rozumné vzdálenosti.",
			},
			{
				title: "Vývoj",
				description:
					"Hned na začátku dostanete odkaz, na kterém uvidíte, jak web nebo aplikace roste. Otevřete si ho na počítači i na mobilu a napíšete mi, co byste chtěli jinak.",
			},
			{
				title: "Spuštění",
				description:
					"Pomůžu vám vybrat hosting a koupit doménu, obojí platíte přímo poskytovateli. Pak všechno spustím, nastavím pro vyhledávače a ukážu vám, jak se vším pracovat.",
			},
			{
				title: "Podpora",
				description:
					"Po spuštění nezmizím. Když bude potřeba něco opravit, upravit nebo přidat, stačí napsat nebo zavolat a domluvíme se, co a kdy udělám.",
			},
		],
	},
	about: {
		title: "O mně",
		text: [
			"Jmenuji se Michal Roučka, pocházím z Plzeňska a stavím weby a aplikace pro firmy a živnostníky. Nejvíc mě baví, když po mně zůstane něco, co lidem každý den ulehčuje práci.",
			"Většinou to začíná papírovým diářem, tabulkou, ve které se už nikdo nevyzná, nebo telefonem, který zvoní uprostřed práce. Hledám, co z toho za vás může převzít web nebo aplikace, a stavím je tak, aby se s nimi dobře pracovalo i lidem, kteří na počítače moc nejsou.",
			"Kromě programování fotím a okrajově se věnuji i grafice, takže mi záleží nejen na tom, jak web funguje, ale i na tom, jak vypadá a jestli sedí k vaší firmě.",
			"U každé zakázky chci nejdřív pochopit, jak vaše firma funguje, a teprve potom navrhuji řešení. Sejdeme se osobně nebo online, takže nezáleží na tom, odkud z republiky jste.",
		],
		cta: "Chcete probrat svůj projekt?",
		ctaLink: "Napište mi",
		whyMe: {
			title: "Proč já",
			intro: "Web dnes s pomocí AI vygeneruje za pár minut kdokoli. Rozdíl poznáte ve chvíli, kdy má něco opravdu umět, něco se pokazí nebo je potřeba ho změnit.",
			reasons: [
				{
					title: "AI používám jako nástroj",
					description:
						"Jako skoro každému vývojáři dnes mi AI pomáhá pracovat rychleji a ověřit víc řešení v kratším čase. Rozhodnutí, architektura i finální kód ale vždy prochází mýma rukama. Když se pak něco pokazí nebo je potřeba změna, vím přesně, kam sáhnout. Výsledku vždy rozumím a ručím za něj.",
				},
				{
					title: "Vzdělání v oboru",
					description:
						"Vystudoval jsem softwarové inženýrství na Západočeské univerzitě a nyní pokračuji v magisterském studiu. Díky tomu nedělám věci jen „aby na první pohled fungovaly“ – stavím je tak, aby byly spolehlivé a daly se do budoucna bezbolestně rozšiřovat.",
				},
				{
					title: "Weby i větší systémy",
					description:
						"Postavím jednoduchý web i aplikaci pro každodenní provoz: rezervace s připomínkami, online platby, různá oprávnění pro zaměstnance nebo automatické měsíční výkazy.",
					demo: {
						before: "Práci s oprávněními i výkazy si můžete rovnou vyzkoušet v ",
						link: "živém demu",
						after: " mojí aplikace CareTracker.",
					},
				},
				{
					title: "Jednáte přímo se mnou",
					description:
						"Web i aplikaci osobně navrhnu, naprogramuji a spustím. Mluvíte tak rovnou s tím, kdo na projektu pracuje – bez tiché pošty přes obchodníka nebo projekťáka. A když budete něco potřebovat i po spuštění, víte, komu zavolat.",
				},
			],
		},
		valuesTitle: "Na čem si zakládám",
		values: [
			{
				title: "Odpověď do dvou pracovních dnů",
				description:
					"Na zprávu se ozvu nejpozději do dvou pracovních dnů. Všechno probereme jasně a srozumitelně.",
			},
			{
				title: "Žádné překvapení na faktuře",
				description:
					"Zaplatíte přesně tolik, na kolika se předem domluvíme. Pokud budete chtít něco navíc, nejdřív se domluvíme na ceně a termínu.",
			},
			{
				title: "Všechno patří vám",
				description:
					"Doména i hosting jsou na vaše jméno a hotový web nebo aplikace patří vám. Kdybyste někdy chtěli pokračovat s někým jiným, nic vás u mě nedrží.",
			},
			{
				title: "Průběžně vidíte, na čem pracuji",
				description:
					"Na výsledek se můžete podívat dávno před dokončením a rovnou ho připomínkovat. Spouštíme až ve chvíli, kdy oba víme, že je to ono.",
			},
		],
		photoAlt: "Portrét Michala Roučky",
	},
	faq: {
		title: "Časté otázky",
		items: [
			{
				question: "Kolik to bude stát?",
				answer: "Prezentační web začíná na {presentation-website}, web s rezervacemi na {website-with-system} a aplikace na {custom-application}. Záleží na rozsahu. Přesnou cenu dostanete v nabídce, ještě než začnu.",
				showsCalculatorHint: true,
			},
			{
				question: "Jak dlouho to trvá?",
				answer: "Prezentační web obvykle 2 až 4 týdny, web s rezervacemi 1 až 2 měsíce a aplikace od 2 měsíců. Počítá se to od chvíle, kdy mám texty a fotky. Přesný termín najdete v nabídce.",
			},
			{
				question: "Kolik budu platit po spuštění?",
				answer: "Doména .cz stojí kolem 200 Kč ročně a hosting pro běžný web zhruba 1 100 až 2 000 Kč ročně, u aplikací podle náročnosti víc. Obojí platíte přímo poskytovateli. Pravidelná údržba je dobrovolná a domluvíme se na ní zvlášť.",
			},
			{
				question: "Kdy se platí?",
				answer: "Třetinu ceny předem, zbytek před spuštěním. U větších projektů lze platbu rozdělit na víc částí.",
			},
			{
				question: "Můžu si obsah měnit sám?",
				answer: "Ano, když se na tom předem domluvíme. Připravím vám jednoduchou správu a ukážu, jak funguje. Nebo mi změny prostě pošlete a zapracuji je za vás. Větší úpravy vám předem nacením.",
			},
			{
				question: "Už web mám. Dá se předělat?",
				answer: "Většinou ano. Často se vyplatí postavit ho znovu a převzít texty, fotky i doménu. Pošlete mi odkaz a řeknu vám, co dává smysl.",
			},
			{
				question:
					"Co když něco nebude fungovat nebo se mi nebude líbit?",
				answer: "Funkční chyby opravuji 6 měsíců od předání zdarma. První měsíc máte navíc až 5 hodin úprav v ceně, pokud nejdou nad domluvený rozsah.",
			},
		],
	},
	calculator: {
		hint: {
			before: "Přibližnou cenu si můžete spočítat pomocí ",
			link: "kalkulačky",
			after: ".",
		},
		title: "Kolik bude stát váš web?",
		metaTitle: "Kalkulačka ceny webu",
		description:
			"Naklikejte si, co má váš web umět, a hned uvidíte přibližnou cenu. Bez registrace a bez zadávání e-mailu.",
		intro: "Naklikejte si, co má web umět, a hned uvidíte přibližnou cenu. Když vám bude dávat smysl, pošlete mi výběr rovnou jako poptávku.",
		typeLegend: "Co potřebujete",
		pageCount: "Počet stránek",
		pageCountHint:
			"Na jednu stránku se vejde asi pět částí, třeba úvod, služby, ceník, o vás a kontakt. Víc než deset stránek nebo e-shop nacením po konzultaci.",
		extrasLegend: "Co má web umět navíc",
		perSubpage: "za každou další stránku",
		included:
			"V ceně je vždy design na míru, ovládání na mobilu i počítači, rychlé načítání, základní nastavení pro vyhledávače, kontakty, mapa a otevírací doba.",
		consultationOnly:
			"U aplikace záleží na tom, co přesně má řešit, takže ji nejde poctivě spočítat dopředu. Projdeme to spolu na konzultaci, která je nezávazná a zdarma.",
		resultLabel: "Přibližná cena",
		sendInquiry: "Poslat poptávku",
		arrangeConsultation: "Domluvit konzultaci",
		notes: [
			"Přesnou cenu vám řeknu po nezávazné konzultaci.",
			"Zaváděcí sleva 15\u00a0% pro první tři klienty tu není započítaná.",
			"Doména a hosting se platí zvlášť, přímo poskytovateli.",
		],
		priceListTitle: "Ceník",
		summary: {
			heading: "Výběr z kalkulačky",
			type: "Typ",
			extras: "Navíc",
		},
	},
	contact: {
		title: "Kontakt",
		intro: "Napište mi přes formulář, pošlete e-mail nebo rovnou zavolejte. Ozvu se do dvou pracovních dnů a domluvíme si nezávaznou konzultaci.",
		launchOffer: {
			text: "První tři klienti získají slevu 15\u00a0%.",
			link: "Víc o nabídce",
		},
		calculatorHint: {
			before: "Nevíte, kolik by web stál? Naklikejte si ho v ",
			link: "kalkulačce",
			after: " a výběr mi pošlete rovnou s poptávkou.",
		},
		emailLabel: "E-mail",
		phoneLabel: "Telefon",
		form: {
			name: "Jméno",
			email: "E-mail",
			phone: "Telefon",
			phoneOptional: "(volitelné)",
			service: "Služba",
			servicePlaceholder: "Vyberte službu…",
			serviceOther: "Něco jiného",
			message: "Zpráva",
			honeypot: "Toto pole nevyplňujte",
			submit: "Odeslat",
			sending: "Odesílám…",
			success: "Děkuji, zpráva odešla. Ozvu se do dvou pracovních dnů.",
			privacyBefore:
				"Údaje z formuláře použiju jen k odpovědi na vaši zprávu. Víc v ",
			privacyLink: "zásadách ochrany osobních údajů",
			privacyAfter: ".",
			noScript:
				"Formulář vyžaduje JavaScript, který máte vypnutý. Napište mi prosím přímo na e-mail:",
			verificationUnavailable:
				"Nepodařilo se načíst ochranu proti spamu (např. kvůli blokátoru reklam). Napište mi prosím přímo na e-mail:",
			errors: {
				required: "Vyplňte prosím toto pole.",
				invalidEmail: "Zadejte platný e-mail.",
				invalidPhone: "Zadejte platné telefonní číslo.",
				invalidService: "Vyberte službu.",
				tooLong: "Text je příliš dlouhý.",
				verificationFailed:
					"Ověření vypršelo. Zkuste formulář odeslat znovu.",
				unavailable:
					"Zprávu se nepodařilo odeslat. Napište mi prosím přímo na e-mail:",
			},
		},
	},
	privacy: {
		title: "Ochrana osobních údajů",
		description:
			"Jaké osobní údaje zpracovávám, když mi napíšete, proč, jak dlouho a jaká máte práva.",
		updated: "Platné od 28. 10. 2026",
		controllerTitle: "Kdo údaje zpracovává",
		controllerText: "Správcem osobních údajů jsem já:",
		dataTitle: "Jaké údaje a proč",
		dataText:
			"Když mi napíšete přes formulář nebo e-mailem, zpracovávám vaše jméno, e-mail, telefon (pokud ho uvedete) a text zprávy. Použiju je jen k tomu, abych vám odpověděl a případně připravil nabídku.",
		legalBasisText:
			"Právním základem je můj oprávněný zájem odpovědět na váš dotaz (čl. 6 odst. 1 písm. f GDPR). Pokud se domluvíme na spolupráci, jde o jednání o smlouvě a její plnění (čl. 6 odst. 1 písm. b GDPR).",
		retentionTitle: "Jak dlouho",
		retentionText:
			"Zprávu uchovávám nejdéle rok od naší poslední komunikace. Pokud spolu uzavřeme smlouvu, uchovávám údaje po dobu, kterou vyžadují zákony (např. účetní a daňové).",
		recipientsTitle: "Kdo k údajům má přístup",
		recipientsIntro:
			"Údaje nikomu neprodávám ani nepředávám k marketingu. Zpracovávají je jen tyto služby, které pro provoz webu používám:",
		recipients: [
			{
				name: "Vercel",
				purpose: "provoz webu a anonymní měření návštěvnosti",
			},
			{
				name: "Cloudflare Turnstile",
				purpose: "ochrana formuláře proti spamu",
			},
			{ name: "Resend", purpose: "doručení zprávy z formuláře" },
			{ name: "Google (Gmail)", purpose: "e-mailová schránka" },
		],
		transferText:
			"Tyto služby mohou údaje zpracovávat i v USA, a to na základě rámce EU–USA pro ochranu osobních údajů nebo standardních smluvních doložek EU.",
		cookiesTitle: "Cookies",
		cookiesText:
			"Web nepoužívá cookies ke sledování ani k reklamě. Návštěvnost měřím anonymně bez cookies.",
		rightsTitle: "Vaše práva",
		rightsText:
			"Máte právo na přístup ke svým údajům, jejich opravu nebo výmaz, omezení zpracování a přenositelnost a můžete vznést námitku proti zpracování. Stačí mi napsat na",
		complaintBefore:
			"Pokud si myslíte, že s údaji nakládám v rozporu se zákonem, můžete podat stížnost u ",
		complaintLink: "Úřadu pro ochranu osobních údajů",
		complaintAfter: ".",
	},
	languageSwitcher: {
		label: "Jazyk",
	},
	notFound: {
		title: "Stránka nenalezena",
		description: "Omlouvám se, ale stránka, kterou hledáte, neexistuje.",
		linkHome: "Vrátit se na domovskou stránku",
	},
};

export type Dictionary = typeof cs;
