import { describe, expect, it } from "vitest";
import { buildProfessionalService, serializeJsonLd } from "./structured-data";

const site = new URL("https://example.com");

describe("buildProfessionalService", () => {
	it.each([
		{
			locale: "cs",
			url: "https://example.com/",
			region: "Plzeňský kraj",
			country: "Česko",
		},
		{
			locale: "en",
			url: "https://example.com/en/",
			region: "Pilsen Region",
			country: "Czechia",
		},
	] as const)(
		"$locale: URL a oblast v jazyce stránky",
		({ locale, url, region, country }) => {
			const data = buildProfessionalService(locale, site);

			expect(data.url).toBe(url);
			expect(data.areaServed).toContainEqual({
				"@type": "AdministrativeArea",
				name: region,
			});
			expect(data.areaServed).toContainEqual({
				"@type": "Country",
				name: country,
			});
		},
	);

	it("obsahuje IČO a sídlo", () => {
		const data = buildProfessionalService("cs", site);

		expect(data.identifier.value).toBe("30416710");
		expect(data.address).toEqual({
			"@type": "PostalAddress",
			streetAddress: "Boženy Němcové 204",
			postalCode: "331 41",
			addressLocality: "Kralovice",
			addressCountry: "CZ",
		});
	});

	it("obrázek je absolutní URL ve stejném jazyce", () => {
		expect(buildProfessionalService("en", site).image).toBe(
			"https://example.com/og-default-en.png",
		);
	});
});

describe("serializeJsonLd", () => {
	it("nedovolí ukončit <script> uvnitř hodnoty", () => {
		const json = serializeJsonLd({ name: "</script><script>alert(1)" });

		expect(json).not.toContain("<");
		expect(JSON.parse(json)).toEqual({
			name: "</script><script>alert(1)",
		});
	});
});
