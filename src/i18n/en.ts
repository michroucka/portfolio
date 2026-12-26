import type { Dictionary } from "./cs";

export const en: Dictionary = {
	nav: {
		services: "Services",
		projects: "Projects",
		about: "About me",
		collaboration: "Collaboration",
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
		region: "Pilsen Region · all of Czechia",
		writeMessage: "Get in touch",
		profilesHeading: "Profiles",
		privacy: "Privacy policy",
		companyId: "Company ID",
		registeredOffice: "Registered office",
		tradeRegister: "Sole trader registered in the Czech Trade Register",
		notVatPayer: "Not a VAT payer",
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
		title: "Michal Roučka – websites and apps for businesses and sole traders",
		description:
			"I design and build websites, booking systems and custom applications for businesses and sole traders in the Pilsen Region, Prague and across Czechia. Clear prices up front, first consultation free.",
	},
	hero: {
		title: "Websites and apps for businesses and sole traders",
		subtitle:
			"So customers find you, book on their own, and you have less paperwork. Based in the Pilsen Region, working across Czechia.",
		primaryCta: "Free consultation",
		secondaryCta: "Selected projects",
		desktopAlt: "Nohy v cajku on a computer: the website’s home page",
		phoneAlt: "Nohy v cajku on a phone: choosing a booking time",
	},
	booking: {
		title: "Customers book on their own",
		beats: [
			{
				lead: "Before:",
				text: "a diary, crossings-out, missing numbers.",
			},
			{ lead: "Now:", text: "every appointment in its place." },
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
		photoBy: "Photo:",
		photoCropped: "cropped",
		carpenter: {
			trade: "Carpenter",
			description: "Sample carpenter’s website on a computer and a phone",
			name: "Your workshop",
			menu: ["Work", "Workshop", "Contact"],
			headline: "Furniture to outlive you",
			text: "Solid wood kitchens, wardrobes and tables. Measured, made and fitted.",
			cta: "Book a measurement",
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
			menuTitle: "On today",
			menu: [
				{ item: "Espresso", price: "CZK 55" },
				{ item: "Cappuccino", price: "CZK 70" },
				{ item: "Flat white", price: "CZK 80" },
				{ item: "Cake of the day", price: "CZK 65" },
			],
			cta: "Book a table",
		},
	},
	services: {
		title: "Services",
		priceFrom: "from",
		calculatorCta: "Estimate your price",
		launchOffer: {
			title: "Launch offer",
			discount: "\u221215%",
			text: "The first three clients get 15% off the total price in exchange for a short testimonial and permission to show the project in my portfolio.",
		},
		priceNote: "I will give you an exact price after a free consultation.",
		somethingElse: "Need something else?",
		somethingElseLink: "Get in touch",
	},
	projects: {
		title: "Selected projects",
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
		title: "How we work together",
		intro: "You don’t need to know anything about websites. During development you keep running your business – I handle most things myself and only get in touch when I need your opinion. At the end I show you everything in plain words, so you can work with the finished website or app with ease.",
		steps: [
			{
				title: "Consultation",
				description:
					"We meet in person or online and go through how your business works, what slows you down and what you’re missing. I advise whether a website, an app or both would pay off more for you. Free and with no obligation.",
			},
			{
				title: "Proposal",
				description:
					"I write down exactly what I’ll build, how much it will cost and when it will be done. You go through the proposal at your own pace and we change whatever doesn’t suit you. I start once you approve it.",
			},
			{
				title: "Materials",
				description:
					"Send me your texts, photos and logo if you have them. I’m happy to help you with the texts based on a short chat. If you don’t have anything yet, we can also arrange a simple logo or a basic photo shoot within a reasonable distance.",
			},
			{
				title: "Development",
				description:
					"Right at the start you get a link where you can watch the website or app grow. Open it on your computer or phone and write to me about anything you’d like to be different.",
			},
			{
				title: "Launch",
				description:
					"I help you choose hosting and buy a domain, and you pay the providers directly for both. Then I launch everything, set it up for search engines and show you how to work with it all.",
			},
			{
				title: "Support",
				description:
					"I don’t disappear after launch. When something needs fixing, changing or adding, just write or call and we agree on what I’ll do and when.",
			},
		],
	},
	about: {
		title: "About me",
		text: [
			"My name is Michal Roučka, I come from the Pilsen Region and I build websites and apps for businesses and sole traders. What I enjoy most is leaving behind something that makes people’s work easier every day.",
			"It usually starts with a paper diary, a spreadsheet nobody can find their way around any more, or a phone that rings in the middle of work. I look for what a website or an app can take over for you, and I build them to be easy to use even for people who aren’t good with computers.",
			"Besides programming, I take photos and do a little graphic design, so I care not only about how a website works, but also about how it looks and whether it suits your business.",
			"On every project I first want to understand how your business works, and only then do I design a solution. We can meet in person or online, so it doesn’t matter where in the country you are.",
		],
		cta: "Want to talk about your project?",
		ctaLink: "Get in touch",
		whyMe: {
			title: "Why me",
			intro: "With AI, anyone can generate a website in a few minutes today. You notice the difference when it really has to do something, when something breaks or when it needs to change.",
			reasons: [
				{
					title: "I use AI as a tool",
					description:
						"Like almost every developer today, I use AI to work faster and try out more solutions in less time. But the decisions, the architecture and the final code always go through my hands. So when something breaks or needs to change, I know exactly where to look. I always understand the result and stand behind it.",
				},
				{
					title: "A degree in the field",
					description:
						"I have a bachelor’s degree in software engineering from the University of West Bohemia and I’m now continuing with a master’s. That’s why I don’t make things that just “seem to work at first glance” – I build them to be reliable and painless to extend in the future.",
				},
				{
					title: "Websites and larger systems",
					description:
						"I build simple websites as well as apps for daily operations: bookings with reminders, online payments, different permissions for employees or automatic monthly reports.",
					demo: {
						before: "You can try working with permissions and reports right away in the ",
						link: "live demo",
						after: " of my own app, CareTracker.",
					},
				},
				{
					title: "You deal directly with me",
					description:
						"I personally design, code and launch the website or app. You talk straight to the person working on the project – no game of telephone through a salesperson or a project manager. And if you need something after launch, you know who to call.",
				},
			],
		},
		valuesTitle: "What I stand for",
		values: [
			{
				title: "A reply within two working days",
				description:
					"I get back to you within two working days at the latest. We go through everything clearly and in plain language.",
			},
			{
				title: "No surprises on the invoice",
				description:
					"You pay exactly what we agree on up front. If you want something extra, we first agree on the price and the deadline.",
			},
			{
				title: "Everything is yours",
				description:
					"The domain and hosting are in your name, and the finished website or app belongs to you. If you ever want to continue with someone else, nothing ties you to me.",
			},
			{
				title: "You see what I’m working on",
				description:
					"You can look at the result long before it’s finished and give feedback right away. We only launch once we both know it’s right.",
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
				answer: "A .cz domain costs around CZK 200 a year and hosting for a typical website roughly CZK 1,100 to 2,000 a year, more for applications depending on their complexity. You pay the providers directly for both. Regular maintenance is optional and we agree on it separately.",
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
				answer: "I fix functional errors for free for 6 months after handover. In the first month you also get up to 5 hours of changes included in the price, as long as they stay within the agreed scope.",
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
		intro: "Pick what the website should do and see an approximate price right away. If it makes sense to you, send me your selection as an enquiry.",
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
		title: "Contact",
		intro: "Write to me using the form, send an email or just give me a call. I’ll get back to you within two working days and we’ll set up a free consultation.",
		launchOffer: {
			text: "The first three clients get 15% off.",
			link: "About the offer",
		},
		calculatorHint: {
			before: "Not sure what a website would cost? Put it together in the ",
			link: "calculator",
			after: " and send me your selection with the enquiry.",
		},
		emailLabel: "Email",
		phoneLabel: "Phone",
		form: {
			name: "Name",
			email: "Email",
			phone: "Phone",
			phoneOptional: "(optional)",
			service: "Service",
			servicePlaceholder: "Select a service…",
			serviceOther: "Something else",
			message: "Message",
			honeypot: "Don’t fill in this field",
			submit: "Send",
			sending: "Sending…",
			success:
				"Thank you, your message is on its way. I’ll get back to you within two working days.",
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
		updated: "Effective as of 28 October 2026",
		controllerTitle: "Who processes your data",
		controllerText: "I am the controller of your personal data:",
		dataTitle: "What data and why",
		dataText:
			"When you contact me through the form or by e-mail, I process your name, e-mail, phone number (if you provide it) and the text of your message. I use them only to reply to you and, if relevant, to prepare an offer.",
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
