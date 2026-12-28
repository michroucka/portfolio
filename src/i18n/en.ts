import type { Dictionary } from "./cs";

export const en: Dictionary = {
	nav: {
		services: "Services",
		projects: "Projects",
		about: "About me",
		collaboration: "How it works",
		contact: "Contact",
	},
	header: {
		menuOpen: "Open menu",
		menuClose: "Close menu",
		navigation: "Main navigation",
		menu: "Menu",
	},
	footer: {
		tagline:
			"Websites and applications for businesses and sole traders in the Pilsen Region and across Czechia.",
		contactHeading: "Contact",
		region: "Pilsen Region and all of Czechia",
		writeMessage: "Get in touch",
		rightsReserved: "All rights reserved.",
		privacy: "Privacy policy",
		companyId: "Company ID",
		registeredOffice: "Registered office",
		tradeRegister: "Sole trader registered in the Czech Trade Register",
		notVatPayer: "I am not a VAT payer",
		vatPayer: "VAT payer",
	},
	serviceArea: {
		region: "Pilsen Region",
		prague: "Prague",
		country: "Czechia",
	},
	layout: {
		skipToMain: "Skip to content",
	},
	home: {
		title: "Websites and apps for small firms in Czechia – Michal Roučka",
		description:
			"Websites, booking systems and custom apps for businesses and sole traders. Guide prices up front, first consultation free.",
	},
	hero: {
		title: "Websites and apps for businesses and sole traders",
		subtitle:
			"So customers find you, book on their own, and you have less paperwork. Based in the Pilsen Region, working across Czechia.",
		primaryCta: "Free consultation",
		secondaryCta: "Selected projects",
		desktopAlt: "Nohy v cajku case study: the homepage on a computer",
		phoneAlt: "CareTracker case study: the task overview on a phone",
	},
	booking: {
		title: "Customers book on their own",
		beats: [
			{
				lead: "Before:",
				text: "a diary, crossings-out, missing numbers.",
			},
			{
				lead: "Now:",
				text: "every appointment in its place and everything in one app.",
			},
			{
				lead: "Customers",
				text: "book whenever it suits them, even from the sofa.",
			},
			{
				lead: "You",
				text: "get a notification and the booking is already in the calendar.",
			},
		],
		sceneDescription:
			"A page of a handwritten paper diary turns over and a tidy weekly calendar appears under it. A customer picks Friday at 5 p.m. on her phone, the booking is confirmed and it appears in the calendar. Sample data in Czech.",
		projectTitle: "Nohy v cajku: website, bookings, logo and gift vouchers",
		projectText:
			"Booking without signing up and a text reminder on the day of the visit.",
		liveCta: "Open the website",
		storyCta: "The full story",
	},
	samples: {
		title: "What could your website look like?",
		lead: "Pick a trade and type your business name. These are samples, not real projects.",
		tradeLabel: "Trade",
		nameLabel: "Business name",
		namePlaceholder: "Your business name",
		carpenter: {
			trade: "Carpenter",
			description: "Sample carpenter’s website on a computer and a phone",
			name: "Your workshop",
			menu: ["Work", "Workshop", "Contact"],
			headline: "Furniture to outlive you",
			text: "Solid wood kitchens, wardrobes and tables. Measured, made and fitted.",
			cta: "Book an appointment",
			works: { kitchen: "Oak kitchen", dining: "Dining table" },
		},
		electrician: {
			trade: "Electrician",
			description:
				"Sample electrician’s website on a computer and a phone",
			name: "Your electrician",
			hours: "Mon to Fri, 7 to 5",
			headline: "Fuses keep blowing?",
			cta: "Call now",
			services: [
				{ title: "Faults", text: "No light, tripping breaker" },
				{ title: "Inspections", text: "Flats, houses, shops" },
				{ title: "Wiring", text: "New builds and renovations" },
			],
		},
		cafe: {
			trade: "Café",
			description: "Sample café website on a computer and a phone",
			name: "Your café",
			tagline: "Fresh coffee from 7:30",
			links: ["Menu", "About", "Find us"],
			menu: [
				{ item: "Espresso", price: "CZK\u00a055" },
				{ item: "Cappuccino", price: "CZK\u00a070" },
				{ item: "Flat white", price: "CZK\u00a080" },
				{ item: "Cake of the day", price: "CZK\u00a065" },
			],
			cta: "Book a table",
		},
	},
	designOffer: {
		title: "See the design first, then decide",
		text: "After a short consultation or questionnaire, I’ll design your homepage for free. Don’t like it? You pay nothing.",
		cta: "Get a free design",
	},
	careTracker: {
		title: "Reports that fill themselves in",
		text: "Log the work on your phone and the monthly report comes from the same data.",
		note: "CareTracker is my own app for home care services, still in development.",
		demoCta: "Try the demo",
		storyCta: "How it’s being made",
		overviewAlt: "Overview of completed care tasks in CareTracker",
		phoneAlt: "CareTracker on a phone",
	},
	ownProjects: {
		title: "I built these for myself",
		lead: "My own projects that we really use at home.",
		umai: {
			name: "Umai",
			text: "Recipes that adjust to the number of servings. With a shopping list and step-by-step cooking.",
			alt: "Umai on a phone: a ramen recipe with a photo and adjustable servings",
		},
		kire: {
			name: "Kire",
			text: "A cocktail menu for your phone or for print. 38 drinks to pick by what you’re in the mood for.",
			alt: "Kire on a phone: choosing a drink by its alcohol",
		},
		koku: {
			name: "Koku",
			text: "A diary for homemade espresso. It remembers the grind, dose and time, and suggests what to change next.",
			alt: "Koku on a phone: the last espresso with its grind size, dose and time",
		},
	},
	services: {
		title: "Services and prices",
		lead: "The price depends on the scope, and you know it exactly before I start.",
		priceFrom: "from",
		featuresTitle: "What it can include",
		calendarAlt: "The booking calendar in the Nohy v cajku admin app",
		calculatorCta: "Estimate your price",
		launchOffer:
			"The first three clients get 15% off for a short testimonial and a place in my portfolio.",
	},
	projects: {
		types: {
			web: "Website",
			"web-app": "Website and app",
			app: "Application",
		},
		scope: {
			branding: "Logo and visual identity",
			website: "Website",
			booking: "Booking system",
			admin: "Admin app",
			"local-seo": "Google and Firmy.cz listings",
			app: "Web application",
		},
		inDevelopment: "In development",
	},
	projectPage: {
		factsLabel: "About the project",
		yearLabel: "Year",
		scopeLabel: "What was built",
		tagsLabel: "Technologies used",
		linksLabel: "Links",
		liveLink: "Website",
		demoLink: "Demo",
		repoLink: "Source code",
		ctaTitle: "Want something similar?",
		ctaText:
			"Tell me what your business needs. The first consultation is free and non-binding.",
		ctaLink: "Free consultation",
	},
	gallery: {
		label: "Enlarged image",
		close: "Close",
		previous: "Previous image",
		next: "Next image",
	},
	process: {
		title: "How it works",
		steps: [
			{
				title: "We talk it through",
				text: "In person or online, for free. You tell me what slows you down.",
			},
			{
				title: "You get a design and a price",
				text: "I start once you approve both.",
			},
			{
				title: "You keep working, I build",
				text: "You run your business and I take care of the website. You can follow the progress at a link any time.",
			},
			{
				title: "I launch it and show you around",
				text: "I show you how to use your website or app.",
			},
		],
	},
	about: {
		title: "You deal directly with me",
		text: "I’m Michal Roučka from the Pilsen Region. I design, code and launch your website or app myself.",
		reasons: [
			{
				title: "I studied this",
				text: "Software engineering at the University of West Bohemia.",
			},
			{
				title: "No surprises on the invoice",
				text: "Something extra? We agree on the price first.",
			},
			{
				title: "Everything is yours",
				text: "The domain and hosting are in your name, and the website is yours once it’s paid for.",
			},
		],
		photoAlt: "Portrait of Michal Roučka",
	},
	faq: {
		title: "FAQ",
		items: [
			{
				question: "How much will it cost?",
				answer: "A business website starts at {presentation-website}, a website with bookings at {website-with-system} and an application at {custom-application}. It depends on the scope. You get the exact price in the proposal, before I start.",
				showsCalculatorHint: true,
			},
			{
				question: "How long does it take?",
				answer: "A business website usually takes 2 to 4 weeks, a website with bookings 1 to 2 months and an application 2 months or more. That counts from the moment I have the texts and photos. You’ll find the exact deadline in the proposal.",
			},
			{
				question: "What will I pay after launch?",
				answer: "A .cz domain costs around CZK\u00a0200 a year and hosting for a typical website roughly CZK\u00a01,100 to 2,000 a year, more for applications and websites with bookings, depending on their complexity. You pay the providers directly for both. Ongoing maintenance is optional and agreed separately.",
			},
			{
				question: "When do I pay?",
				answer: "A third of the price up front, the rest before launch. For larger projects, the payment can be split into more parts.",
			},
			{
				question: "Can I change the content myself?",
				answer: "Yes, if we agree on it in advance. I’ll set up a simple way to edit it and show you how it works. Or just send me the changes and I’ll work them in for you. For larger changes, I’ll give you a price in advance.",
			},
			{
				question: "I already have a website. Can you redo it?",
				answer: "Usually, yes. It often pays off to build it again and keep the texts, photos and domain. Send me a link and I’ll tell you what makes sense.",
			},
			{
				question: "What if something doesn’t work or I don’t like it?",
				answer: "If something breaks, I’ll fix it free of charge for 6 months after handover. In the first month you also get up to 5 hours of changes included in the price, as long as they stay within the agreed scope.",
			},
			{
				question: "What technologies do you use?",
				answer: "I build on a modern technology stack, mainly React and TypeScript, which keeps websites fast and secure. I use AI as a tool, but the decisions and the final code always go through my hands, and I stand behind them.",
			},
		],
	},
	calculator: {
		hint: {
			before: "You can estimate the price with the ",
			link: "calculator",
			after: ".",
		},
		title: "How much will your website cost?",
		metaTitle: "Website price calculator",
		description:
			"Pick what your website should do and see an approximate price right away. No sign-up and no email needed.",
		intro: "Pick what the website should do and see an approximate price right away. If it looks right, send me your selection as an enquiry.",
		typeLegend: "What you need",
		pageCount: "Number of pages",
		pageCountHint:
			"One page holds about five parts, such as an introduction, services, prices, about you and contact. For more than ten pages or an online shop, I’ll give you a price after a consultation.",
		extrasLegend: "What else the website should do",
		perSubpage: "for each additional page",
		included:
			"The price always includes a custom design, easy use on phones and computers, fast loading, basic search engine setup, contact details, a map and opening hours.",
		consultationOnly:
			"The price of an application depends on what exactly it should solve, so there is no honest way to calculate it in advance. We’ll go through it together in a free consultation.",
		resultLabel: "Approximate price",
		rangeNote:
			"The upper figure includes a {reserve}% reserve for things that only come up during the consultation.",
		sendInquiry: "Send an enquiry",
		arrangeConsultation: "Arrange a consultation",
		notes: [
			"I will give you an exact price after a free consultation.",
			"The 15% launch discount for the first three clients is not included here.",
			"You pay for the domain and hosting separately, directly to the providers.",
		],
		priceListTitle: "Price list",
		summary: {
			heading: "Selection from the calculator",
			type: "Type",
			extras: "Extras",
		},
	},
	contact: {
		title: "Tell me what your business needs",
		lead: "I’ll get back to you within 24 hours. The first consultation is free.",
		calculatorHint: {
			before: "Not sure what a website would cost? Put it together in the ",
			link: "calculator",
			after: " and send me your selection with the enquiry.",
		},
		calculatorSelection: "Your calculator selection is in the message.",
		emailLabel: "Email",
		phoneLabel: "Phone",
		form: {
			name: "Name",
			email: "Email",
			phone: "Phone",
			optional: "(optional)",
			service: "Service",
			servicePlaceholder: "Select a service…",
			serviceOther: "Something else",
			message: "Message",
			wantsDesign: "I’d like a free homepage design",
			currentWebsite: "Link to your website or social media",
			likedWebsites: "Websites you like",
			honeypot: "Don’t fill in this field",
			submit: "Send",
			sending: "Sending…",
			success:
				"Thank you, your message is on its way. I’ll get back to you within 24 hours.",
			privacyBefore:
				"I only use the details from this form to reply to your message. More in the ",
			privacyLink: "privacy policy",
			privacyAfter: ".",
			noScript:
				"The form requires JavaScript, which is turned off in your browser. Please email me directly:",
			verificationUnavailable:
				"The spam protection could not be loaded (perhaps because of an ad blocker). Please email me directly:",
			errors: {
				required: "Please fill in this field.",
				invalidEmail: "Please enter a valid email address.",
				invalidPhone: "Please enter a valid phone number.",
				invalidService: "Please select a service.",
				tooLong: "The text is too long.",
				verificationFailed:
					"The verification has expired. Please try sending the form again.",
				unavailable:
					"Your message could not be sent. Please email me directly:",
			},
		},
	},
	privacy: {
		title: "Privacy policy",
		description:
			"What personal data I process when you contact me, why, for how long and what your rights are.",
		updated: "Effective as of 28 December 2026",
		controllerTitle: "Who processes your data",
		controllerText: "I am the controller of your personal data:",
		dataTitle: "What data and why",
		dataText:
			"When you contact me through the form or by e-mail, I process your name, e-mail, phone number (if you provide it), the text of your message and any links you add to it. I use them only to reply to you and, if relevant, to prepare an offer.",
		legalBasisText:
			"The legal basis is my legitimate interest in answering your enquiry (Art. 6(1)(f) GDPR). If we agree to work together, it is entering into and performing a contract (Art. 6(1)(b) GDPR).",
		retentionTitle: "For how long",
		retentionText:
			"I keep your message for no longer than one year after our last contact. If we sign a contract, I keep the data for as long as the law requires (e.g. accounting and tax rules).",
		recipientsTitle: "Who has access to the data",
		recipientsIntro:
			"I do not sell your data or share it for marketing. It is processed only by these services I use to run the website:",
		recipients: [
			{
				name: "Vercel",
				purpose: "website hosting and anonymous visitor statistics",
			},
			{
				name: "Cloudflare Turnstile",
				purpose: "spam protection for the form",
			},
			{ name: "Resend", purpose: "delivery of messages from the form" },
			{ name: "Google (Gmail)", purpose: "e-mail inbox" },
		],
		transferText:
			"These services may also process data in the USA, under the EU–US Data Privacy Framework or the EU Standard Contractual Clauses.",
		cookiesTitle: "Cookies",
		cookiesText:
			"This website does not use cookies for tracking or advertising. Visits are measured anonymously without cookies.",
		rightsTitle: "Your rights",
		rightsText:
			"You have the right to access your data, have it corrected or erased, restrict its processing, receive it in a portable format and object to its processing. Just contact me at",
		complaintBefore:
			"If you believe I handle your data unlawfully, you can lodge a complaint with the ",
		complaintLink: "Czech Office for Personal Data Protection",
		complaintAfter: ".",
		disputesTitle: "Resolving disputes",
		disputesBefore:
			"If you are a consumer and we cannot agree, you can settle the dispute out of court with the Czech Trade Inspection Authority: ",
		disputesLink: "coi.gov.cz",
		disputesAfter: ".",
	},
	languageSwitcher: {
		label: "Language",
	},
	notFound: {
		title: "Page not found",
		description: "Sorry, the page you are looking for doesn’t exist.",
		linkHome: "Return to home page",
	},
};
