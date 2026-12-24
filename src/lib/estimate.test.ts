import { describe, expect, it } from "vitest";
import { estimatePriceRange } from "./estimate";

const subpage = { price: 0, pricePerSubpage: 1200 };
const contactForm = { price: 1600, pricePerSubpage: 0 };
const gallery = { price: 800, pricePerSubpage: 0 };
const secondLanguage = { price: 2000, pricePerSubpage: 400 };

describe("estimatePriceRange", () => {
	it.each([
		{
			name: "the smallest website starts at its card price",
			basePrice: 7900,
			pageCount: 1,
			surcharges: [subpage],
			expected: { from: 7900, to: 10500 },
		},
		{
			name: "subpages and one-off extras add up",
			basePrice: 7900,
			pageCount: 5,
			surcharges: [subpage, contactForm, gallery],
			expected: { from: 15000, to: 20000 },
		},
		{
			name: "a second language grows with the number of subpages",
			basePrice: 7900,
			pageCount: 5,
			surcharges: [subpage, secondLanguage],
			expected: { from: 16000, to: 21500 },
		},
		{
			name: "a website with bookings starts at its card price",
			basePrice: 19900,
			pageCount: 1,
			surcharges: [subpage],
			expected: { from: 19900, to: 26000 },
		},
		{
			name: "amounts already on a rounding step stay as they are",
			basePrice: 10000,
			pageCount: 1,
			surcharges: [],
			expected: { from: 10000, to: 13000 },
		},
	])("$name", ({ expected, ...input }) => {
		expect(estimatePriceRange(input)).toEqual(expected);
	});
});
