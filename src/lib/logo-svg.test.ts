import { describe, expect, it } from "vitest";
import {
	cropProtectiveZone,
	removeTitleAndAttributes,
	toLogoSymbol,
} from "./logo-svg";

const logo =
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" role="img" aria-labelledby="t">' +
	'<title id="t">Logo</title><path fill="#F5F3EE" d="M0 0Z"/>' +
	'<circle fill="#FF6A3D" cx="182" cy="-17.85" r="17.85"/></svg>';

describe("removeTitleAndAttributes", () => {
	it("removes the title, size and accessibility attributes", () => {
		const svg = removeTitleAndAttributes(logo);

		expect(svg).not.toMatch(/<title|width=|height=|role=|aria-labelledby=/);
		expect(svg).toContain('viewBox="0 0 256 256"');
	});
});

describe("cropProtectiveZone", () => {
	it("crops one dot diameter from every side of the viewBox", () => {
		expect(cropProtectiveZone(logo)).toContain(
			'viewBox="35.7 35.7 184.6 184.6"',
		);
	});

	it("throws when the viewBox is missing", () => {
		expect(() =>
			cropProtectiveZone(logo.replace(/ viewBox="[^"]+"/, "")),
		).toThrow(/viewBox/);
	});

	it("throws when the dot is missing", () => {
		expect(() =>
			cropProtectiveZone('<svg viewBox="0 0 10 10"></svg>'),
		).toThrow(/dot circle/);
	});
});

describe("toLogoSymbol", () => {
	it("wraps the cropped artwork in a symbol with the same viewBox", () => {
		const { width, height, symbol } = toLogoSymbol(logo, "logo-dark");

		expect([width, height]).toEqual([184.6, 184.6]);
		expect(symbol).toMatch(
			/^<symbol id="logo-dark" viewBox="35\.7 35\.7 184\.6 184\.6"><path/,
		);
		expect(symbol).toMatch(/<\/symbol>$/);
		expect(symbol).not.toMatch(/<title|<svg|<\/svg/);
	});
});
